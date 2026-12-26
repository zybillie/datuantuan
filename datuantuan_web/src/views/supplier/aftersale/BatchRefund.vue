<template>
  <div class="sup-page">
    <!-- 顶部高危操作提示条 -->
    <div class="warn-banner">
      <el-icon class="warn-icon"><WarningFilled /></el-icon>
      <div class="warn-lines">
        <div>1.批量退款属高危操作，一旦处理成功，退款无法撤回，请谨慎操作。</div>
        <div>2.已经退过款的订单不支持再次批量退款。</div>
      </div>
    </div>

    <!-- 筛选区 -->
    <div class="sup-card">
      <div class="filter-row">
        <div class="filter-item">
          <label>团长</label>
          <el-select v-model="filters.leader" filterable placeholder="全部" style="width: 170px">
            <el-option label="全部" value="全部" />
            <el-option label="没有更多了" value="__none__" disabled />
          </el-select>
        </div>
        <div class="filter-item">
          <label>商品</label>
          <el-input v-model="filters.goods" placeholder="请输入商品" style="width: 185px" clearable />
        </div>
        <div class="filter-item">
          <label>订单状态</label>
          <el-select v-model="filters.orderStatus" placeholder="全部" style="width: 165px">
            <el-option label="全部" value="全部" />
            <el-option label="待发货" value="待发货" />
            <el-option label="已发货" value="已发货" />
          </el-select>
        </div>
        <div class="filter-item">
          <label>创单时间</label>
          <el-select v-model="filters.timeType" style="width: 102px">
            <el-option label="创单时间" value="创单时间" />
            <el-option label="支付时间" value="支付时间" />
          </el-select>
          <el-select v-model="filters.timePreset" style="width: 96px">
            <el-option v-for="o in TIME_PRESETS" :key="o" :label="o" :value="o" />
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

      <div class="filter-row filter-row-second">
        <div class="filter-item">
          <label>订单编号</label>
          <el-input v-model="filters.orderSn" placeholder="请输入订单编号" style="width: 185px" clearable />
        </div>
        <div class="filter-actions">
          <el-button type="primary" color="#2d68f2" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </div>
      </div>
    </div>

    <div v-if="unavailable" class="sup-card refund-unavailable">批量退款暂不可用</div>

    <!-- Tab + 列表 -->
    <div class="sup-card">
      <div class="status-tabs">
        <button
          v-for="tab in TABS"
          :key="tab"
          type="button"
          class="status-tab"
          :class="{ active: activeTab === tab }"
          @click="handleTabChange(tab)"
        >
          {{ tab }}
        </button>
      </div>

      <div class="toolbar-right">
        <el-button type="primary" color="#2d68f2" @click="handleBatchRefund">批量退款</el-button>
      </div>

      <el-table
        v-loading="loading"
        :data="rows"
        border
        :empty-text="unavailable ? '批量退款暂不可用' : (loadError ? '加载失败' : '暂无数据')"
        class="sup-table"
        header-cell-class-name="sup-th"
        @selection-change="onSelectionChange"
      >
        <el-table-column type="selection" width="42" />
        <el-table-column prop="orderInfo" label="活动/所属团长/订单号" min-width="190" />
        <el-table-column prop="goodsInfo" label="商品信息" min-width="180" />
        <el-table-column prop="refundInfo" label="退款信息" min-width="130" />
        <el-table-column prop="orderAmount" label="订单金额" width="110" />
        <el-table-column prop="createTime" label="创单时间" width="120" />
        <el-table-column prop="payTime" label="支付时间" width="120" />
        <el-table-column prop="logisticsInfo" label="物流信息" width="115" />
        <el-table-column prop="orderStatus" label="订单状态" width="100" />
        <el-table-column prop="remark" label="备注" width="100" />
      </el-table>

      <div class="sup-pagination">
        <span>共有 {{ unavailable || loadError ? '-' : total }} 条</span>
        <span class="page-size-label">每页</span>
        <el-select v-model="pageSize" size="small" style="width: 66px" @change="handleSearch">
          <el-option :value="10" label="10" />
          <el-option :value="20" label="20" />
          <el-option :value="50" label="50" />
          <el-option :value="100" label="100" />
        </el-select>
        <span>条</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { WarningFilled } from '@element-plus/icons-vue'
import { queryBatchRefundOrders, submitSupplierBatchRefund } from '@/api/supplierTrackB'

const TABS = ['全部', '待退款']
const TIME_PRESETS = ['全部', '今天', '昨天', '近3天', '近7天', '自定义']

const activeTab = ref('全部')
const loading = ref(false)
const loadError = ref('')
const unavailable = ref(false)
const rows = ref<any[]>([])
const selectedRows = ref<any[]>([])
const total = ref(0)
const pageSize = ref(20)

const createDefaultFilters = () => ({
  leader: '全部',
  goods: '',
  orderStatus: '全部',
  timeType: '创单时间',
  timePreset: '全部',
  timeRange: [] as string[],
  orderSn: ''
})

const filters = reactive(createDefaultFilters())

function presetRange(preset: string): string[] {
  const fmt = (d: Date) => {
    const pad = (n: number) => String(n).padStart(2, '0')
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
  }
  const end = new Date()
  const start = new Date()
  if (preset === '今天') return [fmt(end), fmt(end)]
  if (preset === '昨天') {
    start.setDate(end.getDate() - 1)
    return [fmt(start), fmt(start)]
  }
  if (preset === '近3天') {
    start.setDate(end.getDate() - 2)
    return [fmt(start), fmt(end)]
  }
  if (preset === '近7天') {
    start.setDate(end.getDate() - 6)
    return [fmt(start), fmt(end)]
  }
  return []
}

const loadData = async () => {
  loading.value = true
  loadError.value = ''
  unavailable.value = false
  try {
    const timeRange = filters.timePreset === '自定义' || filters.timePreset === '全部'
      ? filters.timeRange
      : presetRange(filters.timePreset)
    const res = await queryBatchRefundOrders({
      tab: activeTab.value,
      pageSize: pageSize.value,
      ...filters,
      timeRange
    })
    rows.value = res.result.list || []
    total.value = res.result.total || 0
    selectedRows.value = []
  } catch (err: any) {
    rows.value = []
    total.value = 0
    selectedRows.value = []
    loadError.value = err?.message || '批量退款暂不可用'
    unavailable.value = true
    ElMessage.error(loadError.value)
  } finally {
    loading.value = false
  }
}

const handleTabChange = (tab: string) => {
  activeTab.value = tab
  loadData()
}

const handleSearch = () => loadData()

const handleReset = () => {
  Object.assign(filters, createDefaultFilters())
  loadData()
}

const onSelectionChange = (selection: any[]) => {
  selectedRows.value = selection
}

const handleBatchRefund = async () => {
  if (unavailable.value || loadError.value) {
    ElMessage.error(loadError.value || '批量退款暂不可用')
    return
  }
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先勾选需要退款的订单')
    return
  }
  try {
    await submitSupplierBatchRefund(selectedRows.value.map((row) => row.id))
    ElMessage.success('批量退款已提交')
    await loadData()
  } catch (err: any) {
    ElMessage.error(err?.message || '批量退款暂不可用')
  }
}

onMounted(loadData)
</script>

<style scoped lang="scss">
.sup-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.warn-banner {
  background: #fffbe6;
  border: 1px solid #ffe58f;
  border-radius: 4px;
  padding: 10px 14px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  color: #333;
  line-height: 1.7;

  .warn-icon {
    color: #faad14;
    font-size: 16px;
    margin-top: 3px;
  }
}

.sup-card {
  background: #fff;
  border-radius: 4px;
  padding: 16px 18px;
}

.refund-unavailable {
  color: #e64a3b;
  font-size: 13px;
}

.filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 18px;
}

.filter-row-second {
  margin-top: 12px;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 8px;

  label {
    font-size: 13px;
    color: #333;
    white-space: nowrap;
  }
}

.filter-actions {
  display: flex;
  gap: 8px;
}

.status-tabs {
  display: flex;
  gap: 24px;
  border-bottom: 1px solid #ebedf0;
  margin-bottom: 12px;
}

.status-tab {
  background: transparent;
  border: none;
  padding: 4px 2px 12px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  border-bottom: 2px solid transparent;

  &.active {
    color: #2d68f2;
    font-weight: 500;
    border-bottom-color: #2d68f2;
  }
}

.toolbar-right {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 12px;
  padding-right: 56px;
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
</style>
