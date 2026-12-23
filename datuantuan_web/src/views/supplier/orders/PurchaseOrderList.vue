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
            <el-select v-model="filters.timeType" style="width: 105px">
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
          <el-button type="primary" color="#2d68f2" @click="handleBatchAction('批量发货')">批量发货</el-button>
        </div>
      </div>

      <el-table
        v-loading="loading"
        :data="rows"
        border
        empty-text="暂无数据"
        class="sup-table"
        header-cell-class-name="sup-th"
      >
        <el-table-column type="selection" width="42" />
        <el-table-column prop="leaderOrderInfo" label="团长信息/活动/订单号" min-width="180" />
        <el-table-column prop="groupNoWechat" label="跟团号/微信名" min-width="120" />
        <el-table-column prop="goodsInfo" label="商品信息" min-width="170" />
        <el-table-column prop="orderAmount" label="订单金额" width="100" />
        <el-table-column prop="pushTime" label="推单时间" width="110" />
        <el-table-column prop="payTime" label="支付时间" width="110" />
        <el-table-column prop="logisticsInfo" label="物流信息" width="110" />
        <el-table-column prop="orderStatus" label="订单状态" width="95" />
        <el-table-column prop="payStatus" label="支付状态" width="95" />
        <el-table-column prop="remark" label="备注" width="90" />
        <el-table-column label="操作" width="80" />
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

    <!-- 公告「前往查看」弹窗 -->
    <el-dialog v-model="phoneNoticeVisible" title="虚拟手机号升级通知" width="480px">
      <p class="dialog-notice-p">
        为保障消费者隐私安全，用户真实手机号将调整为「中间4位数字打码」展示，同时系统新增「虚拟手机号」供发货与联系使用。
      </p>
      <template #footer>
        <el-button type="primary" color="#2d68f2" @click="phoneNoticeVisible = false">知道了</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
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

const settleTab = ref('all')
const quickFilter = ref('全部')
const loading = ref(false)
const rows = ref<any[]>([])
const total = ref(0)
const pageSize = ref(20)
const phoneNoticeVisible = ref(false)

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
  try {
    const res = await queryPurchaseOrderList({
      settleTab: settleTab.value,
      quickFilter: quickFilter.value,
      pageSize: pageSize.value,
      ...filters
    })
    rows.value = res.result.order_list || []
    total.value = res.result.total || 0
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

const handleBatchAction = (name: string) => {
  if (rows.value.length === 0) {
    ElMessage.warning(`暂无可操作订单，无法执行「${name}」`)
    return
  }
  ElMessage.info(`已触发「${name}」`)
}

onMounted(loadData)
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
  gap: 12px 16px;
  align-items: center;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 8px;

  label {
    width: 78px;
    flex-shrink: 0;
    text-align: right;
    font-size: 12px;
    color: #333;
    line-height: 1.3;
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
</style>
