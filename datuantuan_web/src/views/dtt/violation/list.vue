<template>
  <div class="violation-page">
    <!-- 顶部 3 行筛选卡片（严格对齐 violation_list.png） -->
    <div class="ktt-card filter-card">
      <div class="filter-grid">
        <!-- 第 1 行 -->
        <div class="filter-cell">
          <span class="filter-label">处罚对象</span>
          <el-select v-model="query.targetType" placeholder="请选择" clearable style="width: 185px">
            <el-option label="商品" value="商品" />
            <el-option label="店铺" value="店铺" />
            <el-option label="团购" value="团购" />
          </el-select>
        </div>
        <div class="filter-cell">
          <span class="filter-label">团购名称</span>
          <el-select v-model="query.groupName" placeholder="请选择" clearable filterable no-data-text="无结果" style="width: 185px">
            <el-option v-for="name in groupNameOptions" :key="name" :label="name" :value="name" />
          </el-select>
        </div>
        <div class="filter-cell">
          <span class="filter-label">商品名称</span>
          <el-input v-model="query.goodsName" placeholder="请输入" clearable style="width: 185px" />
        </div>

        <!-- 第 2 行 -->
        <div class="filter-cell">
          <span class="filter-label">商品ID</span>
          <el-input v-model="query.goodsId" placeholder="请输入" clearable style="width: 185px" />
        </div>
        <div class="filter-cell">
          <span class="filter-label">限制开始时间</span>
          <el-date-picker
            v-model="query.startTime"
            type="date"
            placeholder="请选择"
            value-format="YYYY/MM/DD"
            style="width: 185px"
          />
        </div>
        <div class="filter-cell">
          <span class="filter-label">限制结束时间</span>
          <el-date-picker
            v-model="query.endTime"
            type="date"
            placeholder="请选择"
            value-format="YYYY/MM/DD"
            style="width: 185px"
          />
        </div>

        <!-- 第 3 行 -->
        <div class="filter-cell">
          <span class="filter-label">处罚状态</span>
          <el-select v-model="query.status" placeholder="请选择" clearable style="width: 185px">
            <el-option v-for="st in statusOptions" :key="st" :label="st" :value="st" />
          </el-select>
        </div>
        <div class="filter-cell filter-actions">
          <el-button type="primary" :loading="loading" @click="applyQuery">查询</el-button>
          <el-button :disabled="loading" @click="resetQuery">重置</el-button>
        </div>
      </div>
    </div>

    <!-- 底部表格卡片 -->
    <div class="ktt-card table-card">
      <!-- 8 个状态页签按钮组 -->
      <div class="tab-group">
        <button
          v-for="tab in tabs"
          :key="tab"
          type="button"
          class="tab-btn"
          :class="{ active: activeTab === tab }"
          @click="changeTab(tab)"
        >
          {{ tab }}
        </button>
      </div>

      <!-- 12 列表格（1440px 与 1920px 均全列可见、表头单行不折行） -->
      <el-table v-loading="loading" :data="pagedViolations" border class="ktt-table violation-table" empty-text="暂无数据">
        <el-table-column prop="violationNo" label="违规编号" width="96" />
        <el-table-column prop="targetType" label="处罚对象" width="68" align="center" />
        <el-table-column label="团购名称" width="76">
          <template #default="{ row }">
            <button
              v-if="row.groupName && row.groupName !== '--'"
              type="button"
              class="link-btn"
              @click="router.push('/mall')"
            >
              {{ row.groupName }}
            </button>
            <span v-else>--</span>
          </template>
        </el-table-column>
        <el-table-column min-width="124">
          <template #header>
            <span class="th-help">
              商品名称
              <el-tooltip content="涉及违规的具体商品名称" placement="top">
                <el-icon class="help-icon"><QuestionFilled /></el-icon>
              </el-tooltip>
            </span>
          </template>
          <template #default="{ row }">{{ row.goodsName }}</template>
        </el-table-column>
        <el-table-column prop="goodsId" label="商品ID" width="108" />
        <el-table-column width="82">
          <template #header>
            <span class="th-help">
              处罚内容
              <el-tooltip content="平台针对该违规采取的限制措施" placement="top">
                <el-icon class="help-icon"><QuestionFilled /></el-icon>
              </el-tooltip>
            </span>
          </template>
          <template #default="{ row }">{{ row.punishContent }}</template>
        </el-table-column>
        <el-table-column prop="violationType" label="违规类型" min-width="120" />
        <el-table-column prop="suggestion" label="整改建议" width="68" />
        <el-table-column prop="limitStartTime" label="限制开始时间" width="96" />
        <el-table-column prop="limitEndTime" label="限制结束时间" width="96" />
        <el-table-column label="处罚状态" width="72">
          <template #default="{ row }">
            <span :class="['status-text', statusClass(row.status)]">{{ row.status }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="72">
          <template #default="{ row }">
            <div class="row-actions-vertical">
              <button type="button" class="link-btn" @click="openAppeal(row)">去申诉</button>
              <button type="button" class="link-btn" @click="editGoods(row)">编辑商品</button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- 底部分页 -->
      <div class="ktt-pagination">
        <span>共有 {{ displayTotal }} 条</span>
        <span class="page-size-wrap">
          每页
          <el-select v-model="pageSize" size="small" style="width: 68px" @change="onPageSizeChange">
            <el-option :value="20" label="20" />
            <el-option :value="50" label="50" />
            <el-option :value="100" label="100" />
          </el-select>
          条
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { QuestionFilled } from '@element-plus/icons-vue'
import { fetchViolationsPage } from '@/api/dtt/remainingOps'

interface ViolationListRow {
  id: string
  violationNo: string
  targetType: string
  groupName: string
  goodsName: string
  goodsId: string
  punishContent: string
  violationType: string
  suggestion: string
  limitStartTime: string
  limitEndTime: string
  status: string
  statusCode: number
}

const STATUS_TEXT: Record<number, string> = {
  1: '待申诉',
  2: '处理中',
  3: '申诉成功',
  4: '申诉失败'
}

const TAB_STATUS: Record<string, number | undefined> = {
  全部: undefined,
  待申诉: 1,
  处理中: 2,
  申诉成功: 3,
  申诉失败: 4
}

const FILTER_STATUS: Record<string, number | undefined> = {
  待申诉: 1,
  处理中: 2,
  申诉成功: 3,
  申诉失败: 4
}

const router = useRouter()
const list = ref<ViolationListRow[]>([])
const total = ref(0)
const loading = ref(false)

const tabs = ['全部', '待申诉', '待完善资料', '处理中', '申诉成功', '申诉失败', '确认违规', '超时未申诉']
const statusOptions = ['待申诉', '处理中', '申诉成功', '申诉失败']
const activeTab = ref('全部')

const query = reactive({
  targetType: '',
  groupName: '',
  goodsName: '',
  goodsId: '',
  startTime: '',
  endTime: '',
  status: ''
})
const applied = reactive({ ...query })

const page = ref(1)
const pageSize = ref(20)

function displayText(value: unknown): string {
  const text = String(value ?? '').trim()
  return text || '--'
}

function formatDisplayTime(raw: unknown): string {
  const text = String(raw || '').trim()
  if (!text) return '--'
  return text.replace(/-/g, '/').replace('T', ' ').slice(0, 19)
}

function pickGoodsId(row: Record<string, any>): string {
  const raw = row.goodsId ?? row.goods_id ?? row.goodsID
  const text = String(raw ?? '').trim()
  if (!text || text === '0') return ''
  return text
}

function mapViolationListRow(row: Record<string, any>): ViolationListRow {
  const statusCode = Number(row.status ?? 1)
  const goodsId = pickGoodsId(row)
  const goodsName = displayText(row.goodsName || row.goods_name || row.title)
  return {
    id: String(row.id ?? ''),
    violationNo: String(row.violationSn || row.violation_sn || row.id || ''),
    targetType: displayText(row.targetType || row.target_type),
    groupName: displayText(row.activityTitle || row.activity_title || row.groupName || row.group_name),
    goodsName,
    goodsId: goodsId || '--',
    punishContent: displayText(row.penalty),
    violationType: displayText(row.type),
    suggestion: displayText(row.reason),
    limitStartTime: formatDisplayTime(row.startTime || row.start_time || row.createdAt || row.created_at),
    limitEndTime: formatDisplayTime(row.endTime || row.end_time || row.realEndTime || row.real_end_time),
    status: STATUS_TEXT[statusCode] || displayText(row.status),
    statusCode
  }
}

function needsLocalFilter() {
  return Boolean(
    applied.targetType ||
      applied.groupName ||
      applied.goodsId ||
      applied.startTime ||
      applied.endTime ||
      ['待完善资料', '确认违规', '超时未申诉'].includes(activeTab.value)
  )
}

const filteredViolations = computed(() => {
  return list.value.filter(item => {
    if (activeTab.value !== '全部') {
      if (TAB_STATUS[activeTab.value] !== undefined) {
        if (item.statusCode !== TAB_STATUS[activeTab.value]) return false
      } else if (item.status !== activeTab.value) {
        return false
      }
    }
    if (applied.targetType && item.targetType !== applied.targetType) return false
    if (applied.groupName && item.groupName !== applied.groupName) return false
    if (applied.goodsName && !item.goodsName.includes(applied.goodsName) && !item.violationNo.includes(applied.goodsName)) {
      return false
    }
    if (applied.goodsId && item.goodsId !== applied.goodsId) return false
    if (applied.startTime && !item.limitStartTime.startsWith(applied.startTime)) return false
    if (applied.endTime && (item.limitEndTime === '--' || !item.limitEndTime.startsWith(applied.endTime))) return false
    if (applied.status && item.status !== applied.status) return false
    return true
  })
})

const pagedViolations = computed(() => {
  if (!needsLocalFilter()) return filteredViolations.value
  const start = (page.value - 1) * pageSize.value
  return filteredViolations.value.slice(start, start + pageSize.value)
})

const displayTotal = computed(() => (needsLocalFilter() ? filteredViolations.value.length : total.value))

const groupNameOptions = computed(() => {
  return Array.from(new Set(list.value.map(item => item.groupName).filter(name => name && name !== '--')))
})

function resolveQueryStatus(): number | undefined {
  if (TAB_STATUS[activeTab.value] !== undefined) return TAB_STATUS[activeTab.value]
  if (applied.status) return FILTER_STATUS[applied.status]
  return undefined
}

function resolveKeyword(): string {
  return [applied.goodsName, applied.goodsId, applied.groupName].map(item => item.trim()).filter(Boolean).join(' ')
}

async function loadList() {
  loading.value = true
  try {
    const local = needsLocalFilter()
    const params: Record<string, unknown> = {
      page: local ? 1 : page.value,
      pageSize: local ? 100 : pageSize.value
    }
    const status = resolveQueryStatus()
    const keyword = resolveKeyword()
    if (status !== undefined) params.status = status
    if (keyword) params.keyword = keyword
    const result = await fetchViolationsPage(params)
    list.value = (result.rawList || []).map(mapViolationListRow)
    total.value = Number(result.total || 0)
  } catch (err: any) {
    list.value = []
    total.value = 0
    ElMessage.error(err?.message || '加载违规记录失败')
  } finally {
    loading.value = false
  }
}

function applyQuery() {
  Object.assign(applied, {
    ...query,
    groupName: query.groupName.trim(),
    goodsName: query.goodsName.trim(),
    goodsId: query.goodsId.trim()
  })
  page.value = 1
  void loadList()
}

function resetQuery() {
  query.targetType = ''
  query.groupName = ''
  query.goodsName = ''
  query.goodsId = ''
  query.startTime = ''
  query.endTime = ''
  query.status = ''
  applyQuery()
}

function changeTab(tab: string) {
  activeTab.value = tab
  page.value = 1
  void loadList()
}

function onPageSizeChange() {
  page.value = 1
  void loadList()
}

function statusClass(status: string) {
  if (status === '待申诉') return 'is-warn'
  if (status === '申诉成功') return 'is-ok'
  return 'is-muted'
}

function openAppeal(row: ViolationListRow) {
  if (!row.violationNo) {
    ElMessage.error('违规记录不存在')
    return
  }
  router.push({ path: '/violation/detail', query: { violation_appeal_id: row.violationNo } })
}

function editGoods(row: ViolationListRow) {
  const goodsId = String(row.goodsId || '').trim()
  if (!goodsId || goodsId === '--') {
    ElMessage.error('该违规记录未关联商品，无法编辑商品')
    return
  }
  router.push({ path: '/goods_list', query: { editGoodsId: goodsId } })
}

onMounted(() => {
  void loadList()
})
</script>

<style scoped lang="scss">
.violation-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-right: 64px;
}

.ktt-card {
  background: #fff;
  border-radius: 4px;
  padding: 18px 18px;
  border: 1px solid #f0f2f5;
}

.filter-grid {
  display: grid;
  grid-template-columns: repeat(3, max-content);
  row-gap: 14px;
  column-gap: 24px;
  align-items: center;
}

.filter-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-label {
  width: 84px;
  text-align: right;
  font-size: 13px;
  color: #333;
  white-space: nowrap;
}

.filter-actions {
  padding-left: 16px;
}

.tab-group {
  display: inline-flex;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 16px;
}

.tab-btn {
  height: 32px;
  padding: 0 14px;
  border: none;
  border-right: 1px solid #dcdfe6;
  background: #fff;
  color: #333;
  font-size: 13px;
  cursor: pointer;

  &:last-child {
    border-right: none;
  }

  &.active {
    color: var(--el-color-primary);
    box-shadow: inset 0 0 0 1px var(--el-color-primary);
    background: #fff;
    font-weight: 500;
  }
}

.violation-table {
  font-size: 12px;

  :deep(.el-table__cell) {
    padding: 8px 0;
  }

  :deep(.cell) {
    padding: 0 6px;
    line-height: 1.45;
  }

  :deep(th.el-table__cell .cell) {
    white-space: nowrap;
    font-size: 12px;
    padding: 0 5px;
  }
}

.th-help {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  white-space: nowrap;
}

.help-icon {
  color: #8c8c8c;
  font-size: 12px;
  flex-shrink: 0;
}

.status-text {
  font-size: 12px;
  white-space: nowrap;
  &.is-warn {
    color: #f97316;
  }
  &.is-ok {
    color: #16a34a;
  }
  &.is-muted {
    color: #6b7280;
  }
}

.row-actions-vertical {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
}

.link-btn {
  border: none;
  background: transparent;
  color: #2563eb;
  font-size: 12px;
  cursor: pointer;
  padding: 0;
  white-space: nowrap;
  &:hover {
    text-decoration: underline;
  }
}

.ktt-pagination {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 14px;
  font-size: 13px;
  color: #595959;
}

.page-size-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
</style>
