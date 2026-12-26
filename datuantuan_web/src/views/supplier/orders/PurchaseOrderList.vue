<template>
  <div class="sup-page">
    <!-- 顶部黄色公告条 -->
    <div class="notice-banner">
      <el-icon class="notice-icon"><WarningFilled /></el-icon>
      <span>通知：用户真实手机号将改为"中间4位数字打码"的形式，同时新增"虚拟手机号"</span>
      <a class="notice-link" href="javascript:void(0)" @click="phoneNoticeVisible = true">前往查看</a>
    </div>

    <!-- 主白卡片：顶部 Tab + 结算单状态子 Tab + 快速筛选 + 14项筛选项 -->
    <div class="sup-card">
      <div class="top-underline-tabs">
        <div class="top-underline-tab active">采购订单</div>
      </div>

      <div class="sub-card-tabs">
        <button
          v-for="tab in SETTLE_TABS"
          :key="tab.value"
          type="button"
          class="sub-card-tab"
          :class="{ active: settleTab === tab.value }"
          @click="handleSettleTabChange(tab.value)"
        >
          <span>{{ tab.label }}</span>
          <el-tooltip v-if="tab.tip" :content="tab.tip" placement="top">
            <el-icon class="tab-tip-icon"><QuestionFilled /></el-icon>
          </el-tooltip>
        </button>
      </div>

      <!-- 快速筛选 -->
      <div class="quick-filter-bar">
        <span class="quick-label">快速筛选</span>
        <button
          v-for="q in QUICK_FILTERS"
          :key="q"
          type="button"
          class="quick-pill"
          :class="{ active: quickFilter === q }"
          @click="handleQuickFilter(q)"
        >
          {{ q }}
        </button>
      </div>

      <!-- 筛选表单（严格对齐 4 列顺序与 placeholder） -->
      <div class="filter-grid">
        <div class="filter-item">
          <label>订单编号</label>
          <el-input v-model="filters.orderSn" placeholder="请输入订单编号" clearable />
        </div>
        <div class="filter-item">
          <label>发货状态</label>
          <div class="split-select">
            <el-select v-model="filters.shipStatus" style="width: 48%">
              <el-option v-for="o in SHIP_STATUS_OPTS" :key="o" :label="o" :value="o" />
            </el-select>
            <el-select v-model="filters.shipSubStatus" placeholder="全部" style="width: 50%" no-data-text="无结果">
              <el-option v-for="o in []" :key="o" :label="o" :value="o" />
            </el-select>
          </div>
        </div>
        <div class="filter-item">
          <label>物流异常类型</label>
          <el-select v-model="filters.logisticsAbnormal" multiple collapse-tags placeholder="全部">
            <el-option v-for="o in LOGISTICS_ABNORMAL_OPTS" :key="o" :label="o" :value="o" />
          </el-select>
        </div>
        <div class="filter-item">
          <label>售后状态</label>
          <el-select v-model="filters.aftersaleStatus">
            <el-option v-for="o in AFTERSALE_STATUS_OPTS" :key="o" :label="o" :value="o" />
          </el-select>
        </div>

        <div class="filter-item">
          <label>备注</label>
          <el-select v-model="filters.remarkType">
            <el-option v-for="o in REMARK_TYPE_OPTS" :key="o" :label="o" :value="o" />
          </el-select>
        </div>
        <div class="filter-item">
          <label>团长</label>
          <el-select v-model="filters.leader" filterable placeholder="全部">
            <el-option label="全部" value="全部" />
            <el-option label="没有更多了" value="__none__" disabled />
          </el-select>
        </div>
        <div class="filter-item">
          <label>活动名称</label>
          <el-select v-model="filters.activityName" placeholder="全部团购" no-data-text="无结果">
            <el-option v-for="o in []" :key="o" :label="o" :value="o" />
          </el-select>
        </div>
        <div class="filter-item">
          <label>采购订单关闭状态</label>
          <el-select v-model="filters.closeStatus">
            <el-option v-for="o in CLOSE_STATUS_OPTS" :key="o" :label="o" :value="o" />
          </el-select>
        </div>

        <div class="filter-item">
          <label>搜索</label>
          <el-input v-model="filters.keyword" placeholder="请输入手机号/商品" clearable />
        </div>
        <div class="filter-item">
          <label>结算单号</label>
          <el-input v-model="filters.settleSn" placeholder="请输入结算单号" clearable />
        </div>
        <div class="filter-item">
          <label>支付状态</label>
          <el-select v-model="filters.payStatus">
            <el-option v-for="o in PAY_STATUS_OPTS" :key="o" :label="o" :value="o" />
          </el-select>
        </div>
        <div class="filter-item">
          <label>快递单号</label>
          <el-input v-model="filters.trackingNo" placeholder="查询多个单号请用空格或逗号隔开" clearable />
        </div>

        <div class="filter-item">
          <label>结算方式</label>
          <el-select v-model="filters.settleMethod">
            <el-option v-for="o in SETTLE_METHOD_OPTS" :key="o" :label="o" :value="o" />
          </el-select>
        </div>
        <div class="filter-item filter-item-time">
          <label>时间</label>
          <div class="time-group">
            <el-select v-model="filters.timeType" style="width: 114px; flex-shrink: 0">
              <el-option v-for="o in TIME_TYPE_OPTS" :key="o" :label="o" :value="o" />
            </el-select>
            <el-select v-model="filters.timePreset" style="width: 96px">
              <el-option v-for="o in TIME_PRESET_OPTS" :key="o" :label="o" :value="o" />
            </el-select>
            <el-date-picker
              v-model="filters.timeRange"
              type="daterange"
              range-separator="~"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              value-format="YYYY-MM-DD"
              style="width: 220px"
            />
          </div>
        </div>
        <div class="filter-actions">
          <el-button type="primary" color="#2d68f2" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </div>
      </div>
    </div>

    <!-- 列表卡片 -->
    <div class="sup-card table-card">
      <div class="table-toolbar">
        <div class="table-count">已筛选{{ total }}个订单</div>
        <div class="table-btns">
          <el-button @click="openPrintPage">打印电子面单</el-button>
          <el-button v-if="settleTab === 'pending'" @click="handleBatchAction('批量关闭订单')">批量关闭订单</el-button>
          <el-button @click="handleBatchAction('批量修改备注')">批量修改备注</el-button>
          <el-button @click="handleBatchAction('批量导出订单')">批量导出订单</el-button>
          <el-button type="primary" color="#2d68f2" @click="handleBatchShip">批量发货</el-button>
        </div>
      </div>

      <el-table
        ref="tableRef"
        v-loading="loading"
        :data="rows"
        border
        :empty-text="loadError ? '加载失败' : '暂无数据'"
        class="sup-table"
        header-cell-class-name="sup-th"
        @selection-change="onSelectionChange"
      >
        <el-table-column type="selection" width="38" />
        <el-table-column prop="leaderOrderInfo" label="团长信息/活动/订单号" min-width="155" />
        <el-table-column prop="groupNoWechat" label="跟团号/微信名" min-width="102" />
        <el-table-column prop="goodsInfo" label="商品信息" min-width="135" />
        <el-table-column prop="orderAmount" label="订单金额" width="82" />
        <el-table-column prop="pushTime" label="推单时间" width="86" />
        <el-table-column prop="payTime" label="支付时间" width="86" />
        <el-table-column prop="logisticsInfo" label="物流信息" width="86" />
        <el-table-column prop="orderStatus" label="订单状态" width="80" />
        <el-table-column prop="payStatus" label="支付状态" width="80" />
        <el-table-column prop="remark" label="备注" width="68" />
        <el-table-column label="操作" width="64" />
      </el-table>

      <div class="sup-pagination">
        <span>共有 {{ total }} 条</span>
        <span class="page-size-label">每页</span>
        <el-select v-model="pageSize" size="small" style="width: 66px" @change="handleSearch">
          <el-option :value="20" label="20" />
          <el-option :value="50" label="50" />
          <el-option :value="100" label="100" />
        </el-select>
        <span>条</span>
      </div>
    </div>

    <!-- 公告「前往查看」弹窗（对齐 purchase_order_list__main_popup_前往查看.png） -->
    <el-dialog v-model="phoneNoticeVisible" width="540px" :show-close="true" class="phone-notice-dialog">
      <template #header>
        <div class="phone-notice-header">
          <span class="shield-icon">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
              <path d="M12 2L4 5.5v6c0 5 3.4 9.6 8 10.5 4.6-.9 8-5.5 8-10.5v-6L12 2z" fill="#22c55e" />
              <circle cx="12" cy="9.5" r="2.2" fill="#fff" />
              <path d="M8.5 16c.5-2 1.8-3 3.5-3s3 1 3.5 3" stroke="#fff" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </span>
          <span class="phone-notice-title">用户手机号打码及新增虚拟号通知</span>
        </div>
      </template>
      <div class="phone-notice-body">
        <p class="pn-salutation">尊敬的团长：</p>
        <p>您好！为保护消费者信息安全，维护消费者权益，根据相关法律法规要求，将对批量发货/导出订单功能导出的表格，及ERP用户通过API接口获取的用户手机号码进行调整。具体调整如下：</p>
        <p class="pn-strong">1. 针对"团长及供货商通过批量发货/订单导出等功能"导出的订单表格，<span class="pn-orange">2026年3月26日后逐步调整：</span></p>
        <p class="pn-orange">a. 表格增加虚拟手机号新字段。</p>
        <p>b. 表格内用户真实手机号码，将进行脱敏处理，显示为"中间4位数字打码"的形式（例如：138****1234）。</p>
        <p class="pn-strong">2. 针对"ERP通过API接口"拉取的信息，<span class="pn-orange">2026年4月8日后逐步调整：</span></p>
        <p class="pn-orange">a. 订单相关API接口将增加虚拟手机号新字段。</p>
        <p>b. 用户真实手机号将进行脱敏处理，仅显示为"中间4位数字打码"的形式（例如：138****1234）</p>
        <p>为了不影响您正常的业务沟通，后续您可通过虚拟手机号电话联系团员提货、告知团员快递到达收货点等。"虚拟手机号"使用方法如下：</p>
        <p><span class="pn-strong">1. 直接联系团员：</span>直接拨打虚拟号，听到语音提示<span class="pn-orange">输入姓名/地址后的4位分机号</span></p>
        <p><span class="pn-strong">2. 发货：请务必复制完整的收件人信息</span><span class="pn-orange">[含中括号及4位数字]</span>，示例：</p>
        <p>收件人：张三<span class="pn-orange">[2948]</span></p>
        <p>手机号：16700000000</p>
        <p>联系地址：北京市朝阳区百子湾路000号<span class="pn-orange">[2948]</span></p>
        <p><span class="pn-strong">3. 拦截快递/核对快递：</span>若快递网点要求提供收件人联系方式，请直接<span class="pn-orange">提供虚拟号</span></p>
        <p>如对虚拟号使用方法存在疑问，可点击查看 <a href="javascript:void(0)" class="pn-link" @click="phoneNoticeVisible = false">虚拟号使用教程</a>。</p>
        <p>同时，如果您有使用ERP，建议您联系您的ERP供应商在2026年4月8日前做好功能改造。</p>
        <p>感谢您的配合与支持！</p>
      </div>
      <template #footer>
        <div class="phone-notice-footer">
          <el-button type="primary" color="#2d68f2" @click="phoneNoticeVisible = false">知道了</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog v-model="shipDialogVisible" title="批量发货" width="460px">
      <el-form label-width="88px">
        <el-form-item label="快递公司">
          <el-input v-model="shipForm.expressCompany" placeholder="请输入快递公司" />
        </el-form-item>
        <el-form-item label="运单号">
          <el-input v-model="shipForm.expressNo" placeholder="请输入运单号" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="shipDialogVisible = false">取消</el-button>
        <el-button type="primary" color="#2d68f2" :loading="shipping" @click="confirmBatchShip">确认发货</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { WarningFilled, QuestionFilled } from '@element-plus/icons-vue'
import { queryPurchaseOrderList } from '@/api/supplierTrackB'

const SETTLE_TABS = [
  { value: 'all', label: '全部', tip: '' },
  { value: 'pending', label: '待生成结算单', tip: '已推单但尚未生成结算单的采购订单' },
  { value: 'generated', label: '已生成结算单', tip: '已归入结算单的采购订单' }
]

const QUICK_FILTERS = ['全部', '待发货', '已支付待发货', '待供货商处理售后', '待供货商关单']
const SHIP_STATUS_OPTS = ['全部', '待发货', '部分发货', '已发货']
const LOGISTICS_ABNORMAL_OPTS = ['全选', '揽收超时', '物流停滞', '派签异常']
const AFTERSALE_STATUS_OPTS = ['全部', '售后中', '已退款', '已关闭', '未发起售后']
const REMARK_TYPE_OPTS = ['全部', '团员备注', '团长备注', '供货商备注']
const CLOSE_STATUS_OPTS = ['全部', '未关闭', '已关闭', '待供货商关单']
const PAY_STATUS_OPTS = ['全部', '已支付', '未支付']
const SETTLE_METHOD_OPTS = ['全部', '先支付后发货', '先发货后支付']
const TIME_TYPE_OPTS = ['推单时间', '创单时间', '支付时间']
const TIME_PRESET_OPTS = ['全部', '今天', '昨天', '近3天', '近7天', '自定义']

const route = useRoute()
const settleTab = ref('all')
const quickFilter = ref('全部')
const loading = ref(false)
const loadError = ref('')
const rows = ref<any[]>([])
const selectedRows = ref<any[]>([])
const tableRef = ref<{ clearSelection: () => void; toggleRowSelection: (row: any, selected?: boolean) => void } | null>(null)
const total = ref(0)
const pageSize = ref(20)
const phoneNoticeVisible = ref(false)
const shipDialogVisible = ref(false)
const shipping = ref(false)
const shipForm = reactive({
  expressCompany: '',
  expressNo: '',
})

const createDefaultFilters = () => ({
  orderSn: '',
  shipStatus: '全部',
  shipSubStatus: '',
  logisticsAbnormal: [] as string[],
  aftersaleStatus: '全部',
  remarkType: '全部',
  leader: '全部',
  activityName: '',
  closeStatus: '全部',
  keyword: '',
  settleSn: '',
  payStatus: '全部',
  trackingNo: '',
  settleMethod: '全部',
  timeType: '推单时间',
  timePreset: '全部',
  timeRange: [] as string[]
})

const filters = reactive(createDefaultFilters())

const loadData = async () => {
  loading.value = true
  loadError.value = ''
  try {
    const res = await queryPurchaseOrderList({
      settleTab: settleTab.value,
      quickFilter: quickFilter.value,
      pageSize: pageSize.value,
      ...filters
    })
    rows.value = res.result.order_list || []
    total.value = res.result.total || 0
  } catch (err: any) {
    rows.value = []
    total.value = 0
    loadError.value = err?.message || '加载采购订单失败'
    ElMessage.error(loadError.value)
  } finally {
    loading.value = false
  }
}

const handleSettleTabChange = (val: string) => {
  settleTab.value = val
  loadData()
}

const handleQuickFilter = (val: string) => {
  quickFilter.value = val
  loadData()
}

const handleSearch = () => {
  loadData()
}

const handleReset = () => {
  Object.assign(filters, createDefaultFilters())
  quickFilter.value = '全部'
  loadData()
}

const openPrintPage = () => {
  window.open('/supplier/print/supplier/pendingOrder', '_blank', 'noopener,noreferrer')
}

const onSelectionChange = (selection: any[]) => {
  selectedRows.value = selection
}

const handleBatchAction = (name: string) => {
  if (rows.value.length === 0) {
    ElMessage.warning(`暂无可操作订单，无法执行「${name}」`)
    return
  }
  ElMessage.error(`「${name}」失败：当前没有可用的真实操作接口`)
}

const handleBatchShip = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择需要发货的订单')
    return
  }
  shipForm.expressCompany = ''
  shipForm.expressNo = ''
  shipDialogVisible.value = true
}

async function restoreSelection(orderIds: Array<string | number>) {
  const keep = new Set(orderIds.map((id) => String(id)))
  await nextTick()
  tableRef.value?.clearSelection()
  for (const row of rows.value) {
    if (keep.has(String(row.id))) tableRef.value?.toggleRowSelection(row, true)
  }
}

const confirmBatchShip = async () => {
  const expressCompany = shipForm.expressCompany.trim()
  const expressNo = shipForm.expressNo.trim()
  if (!expressCompany || !expressNo) {
    ElMessage.error('快递公司和运单号不能为空')
    return
  }
  shipping.value = true
  const { shipSupplierPurchaseOrder } = await import('@/api/dtt/remainingOps')
  const failures: string[] = []
  const failedIds: Array<string | number> = []
  const shippedIds: string[] = []
  try {
    for (const row of selectedRows.value) {
      const orderId = row.id
      const label = String(row.purchaseOrderSn || orderId)
      try {
        const result = await shipSupplierPurchaseOrder(orderId, { expressCompany, expressNo })
        if (Number(result?.status) !== 30) {
          failures.push(`${label} 未确认发货`)
          failedIds.push(orderId)
          continue
        }
        shippedIds.push(label)
      } catch (err: any) {
        failures.push(`${label}：${err?.message || '发货失败'}`)
        failedIds.push(orderId)
      }
    }
    await loadData()
    if (failedIds.length) {
      await restoreSelection(failedIds)
      const shippedText = shippedIds.length ? `已发货 ${shippedIds.length} 单（${shippedIds.join('、')}）。` : ''
      ElMessage.error(`${shippedText}发货失败 ${failures.length} 单。${failures.join('；')}`)
    } else if (shippedIds.length > 0) {
      ElMessage.success(`已发货 ${shippedIds.length} 单`)
      shipDialogVisible.value = false
    } else {
      ElMessage.error('发货失败')
    }
  } finally {
    shipping.value = false
  }
}

function applyHomeTab(tab: unknown) {
  const key = String(tab || '')
  quickFilter.value = '全部'
  filters.payStatus = '全部'
  if (key === 'wait_pay') filters.payStatus = '未支付'
  else if (key === 'wait_ship') quickFilter.value = '待发货'
  else if (key === 'aftersale') quickFilter.value = '待供货商处理售后'
  else if (key === 'wait_close') quickFilter.value = '待供货商关单'
}

onMounted(() => {
  applyHomeTab(route.query.tab)
  loadData()
})

watch(
  () => route.query.tab,
  (tab) => {
    applyHomeTab(tab)
    loadData()
  },
)
</script>

<style scoped lang="scss">
.sup-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.notice-banner {
  background: #fffbe6;
  border: 1px solid #ffe58f;
  border-radius: 4px;
  padding: 9px 14px;
  font-size: 13px;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;

  .notice-icon {
    color: #faad14;
    font-size: 16px;
  }

  .notice-link {
    color: #2d68f2;
    text-decoration: none;
    margin-left: 4px;

    &:hover {
      text-decoration: underline;
    }
  }
}

.sup-card {
  background: #fff;
  border-radius: 4px;
  padding: 14px 18px 18px;
}

.top-underline-tabs {
  border-bottom: 1px solid #ebedf0;
  margin-bottom: 14px;
  display: flex;
  gap: 24px;
}

.top-underline-tab {
  padding-bottom: 10px;
  font-size: 14px;
  font-weight: 500;
  color: #2d68f2;
  border-bottom: 2px solid #2d68f2;
}

.sub-card-tabs {
  display: flex;
  margin-bottom: 14px;
  border-bottom: 1px solid #ebedf0;
}

.sub-card-tab {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 7px 16px;
  font-size: 13px;
  color: #333;
  background: #fafafa;
  border: 1px solid #e5e7eb;
  border-bottom: none;
  margin-right: -1px;
  cursor: pointer;

  &.active {
    background: #fff;
    color: #2d68f2;
    font-weight: 500;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -1px;
      height: 1px;
      background: #fff;
    }
  }

  .tab-tip-icon {
    font-size: 13px;
    color: #9ca3af;
  }
}

.quick-filter-bar {
  background: #f7f8fa;
  padding: 10px 14px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;

  .quick-label {
    font-size: 13px;
    color: #606266;
    margin-right: 4px;
  }

  .quick-pill {
    padding: 5px 14px;
    font-size: 13px;
    border: 1px solid #dcdfe6;
    background: #fff;
    color: #333;
    border-radius: 2px;
    cursor: pointer;

    &.active {
      border-color: #2d68f2;
      color: #2d68f2;
    }
  }
}

.filter-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px 12px;
  align-items: center;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 6px;

  > label {
    font-size: 12px;
    color: #333;
    white-space: nowrap;
    flex-shrink: 0;
    min-width: 56px;
    text-align: right;
  }

  :deep(.el-input),
  :deep(.el-select) {
    flex: 1;
    width: 100%;
  }
}

.split-select {
  flex: 1;
  display: flex;
  gap: 4px;
}

.filter-item-time {
  grid-column: span 2;
}

.time-group {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 6px;
}

.filter-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.table-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.table-count {
  font-size: 13px;
  color: #606266;
}

.table-btns {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sup-table {
  width: 100%;
}

:deep(.sup-th) {
  background: #fafafa !important;
  color: #333;
  font-weight: 500;
  font-size: 12px;
}

.sup-pagination {
  margin-top: 14px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #606266;

  .page-size-label {
    margin-left: 8px;
  }
}

.dialog-notice-p {
  font-size: 13px;
  line-height: 1.7;
  color: #333;
  margin: 0;
}
.phone-notice-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.phone-notice-title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
}

.phone-notice-body {
  font-size: 13px;
  color: #333;
  line-height: 1.75;

  p {
    margin: 0 0 6px;
  }

  .pn-salutation {
    font-weight: 600;
  }

  .pn-strong {
    font-weight: 600;
  }

  .pn-orange {
    color: #f97316;
  }

  .pn-link {
    color: #2d68f2;
    text-decoration: none;
  }
}

.phone-notice-footer {
  display: flex;
  justify-content: center;
}
</style>
