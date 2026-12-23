import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const WEB_ROOT = path.resolve(__dirname, '..')
const DEFAULT_SPEC_DIR = 'C:\\Users\\imgiv\\ktt-local-run\\ktt-spec'
const OUT_DIR = path.join(WEB_ROOT, 'src', 'ktt-specs')

// Noise / telemetry / heartbeat / global boilerplate APIs to strip
const NOISE_API_PATTERNS = [
  /^\/api\/pmm\//i,
  /^\/api\/server\/_stm$/i,
  /^\/api\/cmt\/cmtc_h5$/i,
  /^\/api\/apollo\/v3\/user\/me$/i,
  /^\/api\/ktt_gateway\/common\/cloud_storage\/scene_value\/get$/i,
  /^\/api\/ktt_gateway\/user\/info\/personal_center$/i,
  /^\/api\/ktt_gateway\/user_permission\/query_permission_after_proxy$/i,
  /^\/api\/ktt_gateway\/pc\/toast\/query$/i
]

const ROW_ACTION_KEYWORDS = new Set([
  '修改', '编辑', '复制', '删除', '置顶', '下架', '上架', '设置秒杀',
  '详情', '查看详情', '备注', '去申诉', '编辑商品', '发货', '退款',
  '核销', '查看', '操作日志', '下载', '取消', '停用', '启用', '审核',
  '同意', '拒绝', '撤销', '恢复', '彻底删除', '移出', '解绑', '绑定'
])

const QUERY_RESET_BUTTONS = new Set(['查询', '重置', '搜索'])

function isNoiseApi(apiPath) {
  return NOISE_API_PATTERNS.some((re) => re.test(apiPath || ''))
}

function cleanTableColumns(rawHeaders = []) {
  if (!Array.isArray(rawHeaders) || rawHeaders.length === 0) return []
  const trimmed = rawHeaders.map((h) => String(h || '').trim()).filter(Boolean)
  if (trimmed.length === 0) return []

  // First item in ktt-spec is often the full concatenated header row
  let list = trimmed
  if (trimmed.length > 1) {
    const first = trimmed[0]
    const restJoin = trimmed.slice(1).join(' ')
    if (first === restJoin || (first.includes(' ') && trimmed.slice(1).every((h) => first.includes(h)))) {
      list = trimmed.slice(1)
    }
  }

  // Deduplicate while preserving order
  const seen = new Set()
  const unique = []
  for (const label of list) {
    if (!seen.has(label)) {
      seen.add(label)
      unique.push(label)
    }
  }

  return unique.map((label, idx) => {
    if (label === '序号') {
      return { prop: '_index', label, type: 'index', width: 64 }
    }
    if (label === '操作') {
      return { prop: '_actions', label, fixed: 'right', minWidth: 160 }
    }
    return {
      prop: `col_${idx}`,
      label,
      minWidth: label.length >= 6 ? 150 : 120
    }
  })
}

function classifyButtons(rawButtons = []) {
  const unique = []
  const seen = new Set()
  for (const b of rawButtons || []) {
    const text = String(b || '').trim()
    if (!text || seen.has(text)) continue
    seen.add(text)
    unique.push(text)
  }

  const hasQueryReset = unique.some((b) => QUERY_RESET_BUTTONS.has(b))
  const toolbarButtons = []
  const rowActions = []

  for (const btn of unique) {
    if (QUERY_RESET_BUTTONS.has(btn)) continue
    if (ROW_ACTION_KEYWORDS.has(btn)) {
      rowActions.push(btn)
    } else {
      toolbarButtons.push(btn)
    }
  }

  return { hasQueryReset, toolbarButtons, rowActions, rawActionButtons: unique }
}

function extractFilterLabelsFromPreview(preview = '') {
  if (!preview) return []
  const lines = preview.split(/\r?\n/).map((s) => s.trim()).filter(Boolean)
  const stopIdx = lines.findIndex((l) => l === '查询重置' || l === '查询' || l.includes('\t'))
  const candidateLines = stopIdx > 0 ? lines.slice(1, stopIdx) : lines.slice(1, 15)
  const ignored = new Set([
    '全部', '待发货', '超过72小时未发货', '即将逾期发货', '已逾期发货',
    '快速筛选', '分类管理', '手动添加商品', '从商品库导入', '扫码进店',
    '编辑店铺信息', '一键开团', '批量移动分类', '批量编辑', '回收站'
  ])
  return candidateLines
    .map((l) => l.replace(/[：:]$/, '').trim())
    .filter((l) => l.length >= 2 && l.length <= 12 && !ignored.has(l) && !/[¥￥0-9]/.test(l))
}

function buildFilters(rawFilters = [], preview = '') {
  const inferredLabels = extractFilterLabelsFromPreview(preview)
  let labelCursor = 0
  return (rawFilters || []).map((f, idx) => {
    const placeholder = String(f.placeholder || '').trim()
    let label = String(f.label || '').trim()
    if (!label && labelCursor < inferredLabels.length) {
      label = inferredLabels[labelCursor++]
    }
    if (!label) {
      label = placeholder ? placeholder.replace(/^请(输入|选择)/, '').slice(0, 8) : `筛选${idx + 1}`
    }

    let type = 'input'
    if (placeholder.includes('~') || label.includes('时间') || label.includes('日期')) {
      type = 'dateRange'
    } else if (f.readonly || placeholder.startsWith('请选择') || label.includes('状态') || label.includes('类型') || label.includes('分类')) {
      type = 'select'
    }

    return {
      key: `filter_${idx}`,
      label,
      type,
      placeholder: placeholder || (type === 'dateRange' ? '开始时间 ~ 结束时间' : type === 'select' ? `请选择${label}` : `请输入${label}`),
      readonly: Boolean(f.readonly),
      required: Boolean(f.required),
      options: []
    }
  })
}

function buildFormFields(rawFields = []) {
  return (rawFields || []).map((f, idx) => ({
    key: `field_${idx}`,
    label: String(f.label || '').trim() || `字段${idx + 1}`,
    type: f.tag === 'textarea' ? 'textarea' : f.type === 'checkbox' ? 'switch' : 'input',
    placeholder: String(f.placeholder || '').trim(),
    required: Boolean(f.required),
    readonly: Boolean(f.readonly)
  }))
}

function cleanApis(rawApiJson) {
  const list = rawApiJson?.apis || []
  const dedup = new Map()
  for (const a of list) {
    if (!a?.path || isNoiseApi(a.path)) continue
    const sig = `${a.method || 'GET'} ${a.path}`
    if (!dedup.has(sig)) {
      dedup.set(sig, {
        method: a.method || 'GET',
        path: a.path,
        queryKeys: a.query_keys || [],
        requestBodyKeys: a.request_body_keys || [],
        status: a.status ?? 200,
        responseSchema: a.response_schema || {}
      })
    }
  }
  return Array.from(dedup.values())
}

function parseReadmeIndex(readmePath) {
  const text = fs.readFileSync(readmePath, 'utf8')
  const rows = []
  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith('|')) continue
    const cells = line.split('|').slice(1, -1).map((c) => c.trim())
    if (cells.length < 8 || !/^\d+$/.test(cells[0])) continue
    const order = Number(cells[0])
    const moduleName = cells[1]
    const subModule = cells[2] === '-' ? '' : cells[2]
    const route = cells[3].replace(/`/g, '')
    const pageMatch = cells[6].match(/pages\/([a-zA-Z0-9_-]+)\.json/)
    const screenshotMatch = cells[7].match(/screenshots\/([a-zA-Z0-9_-]+\.png)/)
    if (!pageMatch) continue
    rows.push({
      order,
      module: moduleName,
      subModule,
      route,
      key: pageMatch[1],
      screenshot: screenshotMatch ? `screenshots/${screenshotMatch[1]}` : null
    })
  }
  return rows
}

function main() {
  const args = process.argv.slice(2)
  const srcIdx = args.indexOf('--src')
  const specDir = srcIdx >= 0 && args[srcIdx + 1] ? args[srcIdx + 1] : DEFAULT_SPEC_DIR

  const readmePath = path.join(specDir, 'README.md')
  const pagesDir = path.join(specDir, 'pages')
  const apisDir = path.join(specDir, 'apis')

  if (!fs.existsSync(pagesDir)) {
    console.error(`[build-ktt-specs] Source pages dir not found: ${pagesDir}`)
    process.exit(1)
  }

  fs.mkdirSync(OUT_DIR, { recursive: true })

  const readmeRows = fs.existsSync(readmePath) ? parseReadmeIndex(readmePath) : []
  const rowMap = new Map(readmeRows.map((r) => [r.key, r]))

  // Include all json files in pagesDir, ordered by README index first
  const allPageFiles = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.json'))
  const orderedKeys = [
    ...readmeRows.map((r) => r.key).filter((k) => allPageFiles.includes(`${k}.json`)),
    ...allPageFiles.map((f) => f.replace(/\.json$/, '')).filter((k) => !rowMap.has(k))
  ]

  const indexEntries = []
  let listCount = 0
  let formCount = 0

  for (const key of orderedKeys) {
    const pageJson = JSON.parse(fs.readFileSync(path.join(pagesDir, `${key}.json`), 'utf8'))
    const apiFile = path.join(apisDir, `${key}.json`)
    const apiJson = fs.existsSync(apiFile) ? JSON.parse(fs.readFileSync(apiFile, 'utf8')) : { apis: [] }
    const readmeRow = rowMap.get(key)

    const outPath = path.join(OUT_DIR, `${key}.json`)
    let preservedDialogs = []
    if (fs.existsSync(outPath)) {
      try {
        const existing = JSON.parse(fs.readFileSync(outPath, 'utf8'))
        if (Array.isArray(existing.dialogs)) preservedDialogs = existing.dialogs
      } catch {
        // ignore
      }
    }

    const tableColumns = cleanTableColumns(pageJson.table_headers || [])
    const { hasQueryReset, toolbarButtons, rowActions, rawActionButtons } = classifyButtons(pageJson.action_buttons || [])
    const filters = buildFilters(pageJson.filters || [], pageJson.main_text_preview || '')
    const formFields = buildFormFields(pageJson.form_fields || [])
    const apis = cleanApis(apiJson)
    const pageType = tableColumns.length > 0 ? 'list' : 'form'
    if (pageType === 'list') listCount++
    else formCount++

    const moduleName = readmeRow?.module || pageJson.module || key
    const subModule = readmeRow?.subModule || pageJson.sub_module || ''
    const title = subModule || moduleName
    const route = readmeRow?.route || pageJson.configured_path || `/${key}`

    const candidateShot = readmeRow?.screenshot || `screenshots/${key}.png`
    const screenshot = fs.existsSync(path.join(specDir, candidateShot)) ? candidateShot : null

    const spec = {
      key,
      module: moduleName,
      subModule,
      title,
      route,
      pageType,
      tabs: Array.isArray(pageJson.tabs) ? pageJson.tabs : [],
      filters,
      toolbarButtons,
      tableColumns,
      rowActions,
      formFields,
      apis,
      dialogs: preservedDialogs,
      screenshot,
      meta: {
        hasQueryReset,
        rawActionButtons,
        mainTextPreview: String(pageJson.main_text_preview || '').slice(0, 1200)
      }
    }

    fs.writeFileSync(outPath, JSON.stringify(spec, null, 2) + '\n', 'utf8')

    indexEntries.push({
      key,
      module: moduleName,
      subModule,
      title,
      route,
      pageType,
      tabCount: spec.tabs.length,
      filterCount: spec.filters.length,
      toolbarButtonCount: spec.toolbarButtons.length,
      columnCount: spec.tableColumns.length,
      rowActionCount: spec.rowActions.length,
      apiCount: spec.apis.length,
      dialogCount: spec.dialogs.length,
      screenshot
    })
  }

  const indexData = {
    generatedAt: new Date().toISOString(),
    sourceDir: specDir,
    totalPages: indexEntries.length,
    listPages: listCount,
    formPages: formCount,
    pages: indexEntries
  }

  fs.writeFileSync(path.join(OUT_DIR, 'index.json'), JSON.stringify(indexData, null, 2) + '\n', 'utf8')
  console.log(`[build-ktt-specs] Generated ${indexEntries.length} specs (${listCount} list, ${formCount} form) -> ${OUT_DIR}`)
}

main()