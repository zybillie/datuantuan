<template>
  <div class="print-platform">
    <!-- 顶部绿色导航条（供货商打单平台独立页，无左侧深色栏） -->
    <header class="print-header">
      <div class="print-header-left">
        <span class="print-logo">
          <svg viewBox="0 0 32 32" width="24" height="24" fill="none">
            <rect width="32" height="32" rx="6" fill="#fff" />
            <path d="M16 24s-7-4.4-7-9.6a4 4 0 0 1 7-2.6 4 4 0 0 1 7 2.6c0 5.2-7 9.6-7 9.6Z" fill="#00c250" />
            <path d="M16 21.8s-4.4-2.9-4.4-6.3a2.5 2.5 0 0 1 4.4-1.6 2.5 2.5 0 0 1 4.4 1.6c0 3.4-4.4 6.3-4.4 6.3Z" fill="#ffd43b" />
          </svg>
        </span>
        <span class="print-brand">大团团</span>
        <span class="print-subtitle">供货商打单平台</span>
      </div>

      <div class="print-header-right">
        <a class="print-nav-item" :class="{ active: activeTab === 'pendingOrder' }" href="javascript:void(0)" @click.prevent="switchTab('pendingOrder')">订单打印</a>
        <span class="print-nav-sep">|</span>
        <a class="print-nav-item" :class="{ active: activeTab === 'expressTemplate' }" href="javascript:void(0)" @click.prevent="switchTab('expressTemplate')">快递模板设置</a>
        <span class="print-nav-sep">|</span>
        <a
          class="print-nav-item"
          :class="{ active: activeTab === 'accountSetting' }"
          href="javascript:void(0)"
          @click.prevent="switchTab('accountSetting')"
        >
          电子面单账号设置
        </a>
        <div class="print-user">
          <span class="print-avatar">
            <el-icon><UserFilled /></el-icon>
          </span>
          <span>{{ userNickname }}</span>
        </div>
      </div>
    </header>

    <div class="print-body">
      <!-- 顶部 4 条黄色提示条 -->
      <div class="print-warn-card">
        <div v-if="activeTab !== 'accountSetting'" class="print-warn-row">
          <el-icon class="warn-dot"><WarningFilled /></el-icon>
          <span>您还未绑定电子面单账号，请绑定电子面单账号</span>
          <a
            class="print-green-link"
            href="javascript:void(0)"
            @click.prevent="switchTab('accountSetting')"
          >
            去设置
          </a>
        </div>
        <div class="print-warn-row">
          <el-icon class="warn-dot"><WarningFilled /></el-icon>
          <span>您还未设置快递模板，打印快递单功能暂时不可用</span>
          <a class="print-green-link" href="javascript:void(0)" @click="switchTab('expressTemplate')">去设置</a>
        </div>
        <div class="print-warn-row">
          <el-icon class="warn-dot"><WarningFilled /></el-icon>
          <span>您还未开启/下载大团团打印组件，请打开后重试</span>
          <a class="print-green-link" href="javascript:void(0)" @click="componentTipVisible = true">还没下载？点击去下载</a>
        </div>
        <div class="print-warn-row">
          <el-icon class="warn-dot"><WarningFilled /></el-icon>
          <span>无法识别到大团团打印组件</span>
          <a class="print-green-link" href="javascript:void(0)" @click="componentTipVisible = true">如何解决? 查看教程</a>
        </div>
      </div>

      <!-- 订单打印主视图 -->
      <template v-if="activeTab === 'pendingOrder'">
      <div v-if="unavailable" class="print-card print-unavailable">打单数据暂不可用</div>
      <!-- 3 列筛选卡片 -->
      <div class="print-card">
        <div class="print-filter-grid">
          <div class="pf-item">
            <label>团长</label>
            <el-select v-model="filters.leader" placeholder="请选择" clearable no-data-text="暂无数据">
              <el-option v-for="o in []" :key="o" :label="o" :value="o" />
            </el-select>
          </div>
          <div class="pf-item">
            <label>打印状态</label>
            <el-select v-model="filters.printStatus">
              <el-option label="未打印" value="未打印" />
              <el-option label="已打印" value="已打印" />
              <el-option label="全部" value="全部" />
            </el-select>
          </div>
          <div class="pf-item">
            <label>发货状态</label>
            <el-select v-model="filters.shipStatus">
              <el-option label="未发货" value="未发货" />
              <el-option label="已发货" value="已发货" />
              <el-option label="全部" value="全部" />
            </el-select>
          </div>

          <div class="pf-item">
            <label>支付状态</label>
            <el-select v-model="filters.payStatus" placeholder="请选择" clearable>
              <el-option label="全部" value="全部" />
              <el-option label="已支付" value="已支付" />
              <el-option label="未支付" value="未支付" />
            </el-select>
          </div>
          <div class="pf-item pf-item-span2">
            <div class="pf-time-row">
              <el-select v-model="filters.timeType" style="width: 105px">
                <el-option label="下单时间" value="下单时间" />
                <el-option label="支付时间" value="支付时间" />
              </el-select>
              <el-date-picker
                v-model="filters.startDate"
                type="datetime"
                placeholder="请选择日期"
                value-format="YYYY-MM-DD HH:mm:ss"
                style="flex: 1"
              />
              <span class="time-dash">-</span>
              <el-date-picker
                v-model="filters.endDate"
                type="datetime"
                placeholder="请选择日期"
                value-format="YYYY-MM-DD HH:mm:ss"
                style="flex: 1"
              />
              <el-select v-model="filters.datePreset" style="width: 118px">
                <el-option label="最近3天" value="最近3天" />
                <el-option label="今天" value="今天" />
                <el-option label="昨天" value="昨天" />
                <el-option label="最近7天" value="最近7天" />
                <el-option label="自定义" value="自定义" />
              </el-select>
            </div>
          </div>

          <div class="pf-item">
            <label>快递单号</label>
            <el-input v-model="filters.trackingNo" placeholder="请输入" clearable />
          </div>
          <div class="pf-item">
            <label>订单备注</label>
            <el-select v-model="filters.orderRemark" placeholder="请选择" clearable>
              <el-option label="全部" value="全部" />
              <el-option label="有供应商/团长/团员备注" value="有供应商/团长/团员备注" />
              <el-option label="无备注" value="无备注" />
            </el-select>
          </div>
          <div class="pf-item">
            <label>商品名称</label>
            <el-input v-model="filters.goodsName" placeholder="请输入" clearable />
          </div>

          <div class="pf-item">
            <label>微信昵称</label>
            <el-input v-model="filters.wechatName" placeholder="请输入" clearable />
          </div>
          <div class="pf-item">
            <label>姓名</label>
            <el-input v-model="filters.receiverName" placeholder="请输入" clearable />
          </div>
          <div class="pf-item">
            <label>手机号</label>
            <el-input v-model="filters.phone" placeholder="请输入" clearable />
          </div>

          <div class="pf-item">
            <label>省份</label>
            <el-select v-model="filters.province" placeholder="请选择" clearable filterable>
              <el-option v-for="p in CHINA_PROVINCES" :key="p" :label="p" :value="p" />
            </el-select>
          </div>
          <div class="pf-actions">
            <el-button type="success" color="#00b84d" @click="handleSearch">查 询</el-button>
            <el-button @click="handleReset">重 置</el-button>
          </div>
        </div>
      </div>

      <!-- 打印模式 & 列表卡片 -->
      <div class="print-card">
        <div class="print-mode-bar">
          <div class="mode-left">
            <el-radio-group v-model="printMode">
              <el-radio-button label="按订单打印" />
              <el-radio-button label="按商品打印" />
            </el-radio-group>
            <el-tooltip content="按订单打印将按单生成面单；按商品打印可按商品维度汇总打单" placement="top">
              <el-icon class="tip-icon"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>

          <div class="mode-right">
            <span class="sort-label">订单排序</span>
            <el-select v-model="sortBy" placeholder="请选择排序方式" style="width: 170px">
              <el-option label="按下单时间排序" value="按下单时间排序" />
              <el-option label="按支付时间排序" value="按支付时间排序" />
              <el-option label="按商品数量排序" value="按商品数量排序" />
              <el-option label="按订单金额排序" value="按订单金额排序" />
            </el-select>
            <button
              type="button"
              class="sort-dir-btn"
              :title="sortDir === 'desc' ? '降序' : '升序'"
              @click="sortDir = sortDir === 'desc' ? 'asc' : 'desc'"
            >
              <span class="sort-caret up" :class="{ active: sortDir === 'asc' }">▲</span>
              <span class="sort-caret down" :class="{ active: sortDir === 'desc' }">▼</span>
            </button>
          </div>
        </div>

        <div class="merge-bar">
          <el-checkbox v-model="mergePrint">合并打印</el-checkbox>
          <el-tooltip content="同收件人同地址订单可合并打印同一张快递面单" placement="top">
            <el-icon class="tip-icon"><QuestionFilled /></el-icon>
          </el-tooltip>
          <el-checkbox v-model="onlyMergeable" style="margin-left: 16px">仅展示可合并订单</el-checkbox>
        </div>

        <el-table
          v-loading="loading"
          :data="rows"
          border
          :empty-text="unavailable ? '打单数据暂不可用' : '暂无数据'"
          header-cell-class-name="print-th"
          @selection-change="onSelectionChange"
        >
          <el-table-column type="selection" width="42" />
          <el-table-column prop="receiverInfo" label="收件信息" min-width="180" />
          <el-table-column prop="activityName" label="活动名称" min-width="140" />
          <el-table-column prop="groupInfo" label="团信息" min-width="110" />
          <el-table-column prop="goodsInfo" label="商品信息" min-width="150" />
          <el-table-column prop="orderAmount" label="订单金额" width="100" />
          <el-table-column prop="orderTime" label="下单时间" width="115" />
          <el-table-column prop="payTime" label="支付时间" width="115" />
          <el-table-column prop="sellerRemark" label="卖家备注" width="110" />
          <el-table-column label="操作" width="85" />
        </el-table>
      </div>
      </template>

      <!-- 快递模板设置视图（严格对齐 04_supplier_快递模板设置.png） -->
      <div v-else-if="activeTab === 'expressTemplate'" class="print-card subview-card">
        <div class="tpl-top-bar">
          <el-button disabled plain>新增快递公司</el-button>
        </div>
        <div class="tpl-empty-box">
          <div class="tpl-empty-icon">+</div>
          <div class="tpl-empty-title">暂未添加任何快递公司~</div>
          <div class="tpl-empty-sub">点击左上角“新增快递公司”按钮新增</div>
        </div>
      </div>

      <!-- 电子面单账号设置视图（严格对齐 04_supplier_电子面单账号设置.png） -->
      <div v-else-if="activeTab === 'accountSetting'" class="print-card subview-card account-card">
        <div class="account-title">电子面单账号</div>
        <div class="account-desc">您尚未绑定电子面单账号</div>
        <div class="account-actions">
          <el-button type="success" color="#00b84d" @click="openExternalWb">前去绑定</el-button>
        </div>
      </div>
    </div>

    <!-- 底部固定操作条 -->
    <footer v-if="activeTab === 'pendingOrder'" class="print-footer">
      <div class="footer-left">已选择{{ selectedCount }}单</div>
      <div class="footer-right">
        <span class="tpl-label">选择打印模板</span>
        <el-select v-model="selectedTemplate" placeholder="请选择" style="width: 185px" no-data-text="暂无可用模板，请先设置打印模板">
          <el-option v-for="t in templates" :key="t.id" :label="t.name" :value="t.id" />
        </el-select>
        <el-button type="success" color="#00b84d" @click="handlePrint">打印快递单</el-button>
      </div>
    </footer>

    <el-dialog v-model="componentTipVisible" title="大团团打印组件提示" width="460px">
      <p style="margin: 0; font-size: 13px; line-height: 1.7; color: #333">
        未检测到本地运行中的大团团打印组件。请安装并启动大团团打印组件后刷新本页面重试。
      </p>
      <template #footer>
        <el-button type="success" color="#00b84d" @click="componentTipVisible = false">知道了</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { UserFilled, WarningFilled, QuestionFilled } from '@element-plus/icons-vue'
import {
  fetchPrintTemplateList,
  fetchPrintUserInfo,
  queryPrintOrderList
} from '@/api/supplierTrackB'
import { CHINA_PROVINCES } from '@/mock/supplierTrackB/apiFixtures'

const route = useRoute()
const router = useRouter()
type PrintTab = 'pendingOrder' | 'expressTemplate' | 'accountSetting'
const activeTab = computed<PrintTab>(() => {
  const t = route.meta?.printTab
  if (t === 'expressTemplate' || t === 'accountSetting') return t
  if (route.path.endsWith('/expressTemplate')) return 'expressTemplate'
  if (route.path.endsWith('/accountSetting')) return 'accountSetting'
  return 'pendingOrder'
})
const switchTab = (tab: PrintTab) => {
  const map: Record<PrintTab, string> = {
    pendingOrder: '/supplier/print/supplier/pendingOrder',
    expressTemplate: '/supplier/print/supplier/expressTemplate',
    accountSetting: '/supplier/print/supplier/accountSetting'
  }
  if (route.path !== map[tab]) {
    router.push(map[tab])
  }
}
const userNickname = ref('')
const loading = ref(false)
const unavailable = ref(false)
const rows = ref<any[]>([])
const templates = ref<any[]>([])
const selectedRows = ref<any[]>([])
const selectedCount = computed(() => selectedRows.value.length)
const selectedTemplate = ref('')
const printMode = ref('按订单打印')
const sortBy = ref('')
const sortDir = ref<'asc' | 'desc'>('desc')
const mergePrint = ref(false)
const onlyMergeable = ref(false)
const componentTipVisible = ref(false)

function formatDateTime(d: Date, endOfDay = false) {
  const pad = (n: number) => String(n).padStart(2, '0')
  const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
  return endOfDay ? `${date} 23:59:59` : `${date} 00:00:00`
}

function recentRange(days: number) {
  const end = new Date()
  const start = new Date()
  start.setDate(end.getDate() - (days - 1))
  return { startDate: formatDateTime(start), endDate: formatDateTime(end, true) }
}

const createDefaultFilters = () => {
  const range = recentRange(3)
  return {
    leader: '',
    printStatus: '未打印',
    shipStatus: '未发货',
    payStatus: '',
    timeType: '下单时间',
    startDate: range.startDate,
    endDate: range.endDate,
    datePreset: '最近3天',
    trackingNo: '',
    orderRemark: '',
    goodsName: '',
    wechatName: '',
    receiverName: '',
    phone: '',
    province: ''
  }
}

const filters = reactive(createDefaultFilters())

watch(
  () => filters.datePreset,
  (preset) => {
    if (preset === '今天') Object.assign(filters, recentRange(1), { datePreset: preset })
    else if (preset === '昨天') {
      const day = new Date()
      day.setDate(day.getDate() - 1)
      filters.startDate = formatDateTime(day)
      filters.endDate = formatDateTime(day, true)
    } else if (preset === '最近3天') Object.assign(filters, recentRange(3), { datePreset: preset })
    else if (preset === '最近7天') Object.assign(filters, recentRange(7), { datePreset: preset })
  },
)

const loadData = async () => {
  loading.value = true
  unavailable.value = false
  try {
    const uRes = await fetchPrintUserInfo()
    userNickname.value = uRes.result?.nickname || ''
  } catch (err: any) {
    userNickname.value = ''
    ElMessage.error(err?.message || '加载当前供货商信息失败')
  }
  try {
    const [tRes, oRes] = await Promise.all([
      fetchPrintTemplateList(),
      queryPrintOrderList(filters)
    ])
    templates.value = Array.isArray(tRes.result) ? tRes.result : []
    rows.value = oRes.result?.list || []
    selectedRows.value = []
  } catch (err: any) {
    templates.value = []
    rows.value = []
    selectedRows.value = []
    unavailable.value = true
    ElMessage.error(err?.message || '打单数据暂不可用')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => loadData()

const handleReset = () => {
  Object.assign(filters, createDefaultFilters())
  loadData()
}

const onSelectionChange = (selection: any[]) => {
  selectedRows.value = selection
}

const handlePrint = () => {
  if (unavailable.value) {
    ElMessage.error('打单数据暂不可用')
    return
  }
  if (selectedCount.value === 0) {
    ElMessage.warning('请先选择需要打印的订单')
    return
  }
  ElMessage.info('请先绑定电子面单账号并开启大团团打印组件')
}

const openExternalWb = () => {
  switchTab('accountSetting')
}

onMounted(loadData)
</script>

<style scoped lang="scss">
.print-platform {
  min-height: 100vh;
  background: #f5f6f8;
  display: flex;
  flex-direction: column;
  padding-bottom: 64px;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.print-header {
  height: 52px;
  background: #00c250;
  color: #fff;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.print-header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.print-brand {
  font-size: 18px;
  font-weight: 700;
}

.print-subtitle {
  font-size: 14px;
  opacity: 0.95;
  margin-left: 4px;
}

.print-header-right {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 13px;
}

.print-nav-item {
  color: rgba(255, 255, 255, 0.92);
  text-decoration: none;
  cursor: pointer;

  &.active,
  &:hover {
    color: #fff;
    font-weight: 600;
  }
}

.print-nav-sep {
  opacity: 0.45;
}

.print-user {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: 10px;
}

.print-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  color: #00c250;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.print-body {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.print-warn-card {
  background: #fffbe6;
  border: 1px solid #ffe58f;
  border-radius: 4px;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: #333;
}

.print-warn-row {
  display: flex;
  align-items: center;
  gap: 8px;

  .warn-dot {
    color: #faad14;
    font-size: 15px;
  }
}

.print-green-link {
  color: #00b84d;
  text-decoration: none;
  margin-left: 6px;

  &:hover {
    text-decoration: underline;
  }
}

.print-card {
  background: #fff;
  border-radius: 4px;
  padding: 16px 20px;
}

.print-unavailable {
  color: #e64a3b;
  font-size: 13px;
}

.print-filter-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px 24px;
  align-items: center;
}

.pf-item {
  display: flex;
  align-items: center;
  gap: 10px;

  label {
    width: 68px;
    text-align: right;
    font-size: 13px;
    color: #333;
    flex-shrink: 0;
  }

  :deep(.el-input),
  :deep(.el-select) {
    flex: 1;
    width: 100%;
  }
}

.pf-item-span2 {
  grid-column: span 2;
}

.pf-time-row {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 6px;
}

.time-dash {
  color: #9ca3af;
}

.pf-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-left: 78px;
}

.print-mode-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.mode-left,
.mode-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sort-label {
  font-size: 13px;
  color: #333;
}

.tip-icon {
  color: #9ca3af;
  font-size: 15px;
  cursor: pointer;
}

.merge-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
}

:deep(.print-th) {
  background: #fafafa !important;
  color: #333;
  font-weight: 500;
  font-size: 12px;
}

.print-footer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: 54px;
  background: #fff;
  border-top: 1px solid #e5e7eb;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 30;
}

.footer-left {
  font-size: 14px;
  color: #333;
}

.footer-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.tpl-label {
  font-size: 13px;
  color: #333;
}
.sort-dir-btn {
  width: 24px;
  height: 30px;
  border: 1px solid #dcdfe6;
  border-radius: 3px;
  background: #fff;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  cursor: pointer;
  padding: 0;

  .sort-caret {
    font-size: 7px;
    line-height: 1;
    color: #c0c4cc;

    &.active {
      color: #2d68f2;
    }
  }
}

.subview-card {
  min-height: 460px;
}

.tpl-top-bar {
  margin-bottom: 16px;
}

.tpl-empty-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 96px 0 110px;
}

.tpl-empty-icon {
  width: 54px;
  height: 62px;
  border: 2px solid #dbeafe;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #bfdbfe;
  font-size: 26px;
  margin-bottom: 16px;
}

.tpl-empty-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 6px;
}

.tpl-empty-sub {
  font-size: 12px;
  color: #8c8c8c;
}

.account-card {
  padding: 24px 28px;
}

.account-title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 12px;
}

.account-desc {
  font-size: 13px;
  color: #595959;
  margin-bottom: 16px;
}

.account-actions {
  display: flex;
  align-items: center;
}
</style>

