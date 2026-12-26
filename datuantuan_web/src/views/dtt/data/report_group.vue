<template>
  <div class="report-group-page">
    <!-- 顶部筛选卡片（严格对齐 02_report_subpage.png） -->
    <div class="ktt-card filter-card">
      <div class="filter-bar">
        <div class="filter-item">
          <span class="filter-label">活动名称</span>
          <el-select v-model="filters.activityName" placeholder="请选择" style="width: 210px">
            <el-option v-for="act in activityOptions" :key="act.value" :label="act.label" :value="act.value" />
          </el-select>
        </div>

        <div class="filter-item">
          <span class="filter-label">数据统计维度</span>
          <el-select v-model="filters.dimension" style="width: 190px">
            <el-option label="按团长汇总" value="leader" />
            <el-option label="按物流类型汇总" value="logistics" />
          </el-select>
        </div>

        <div class="filter-item">
          <span class="filter-label">数据时间</span>
          <el-select v-model="filters.timeType" style="width: 108px">
            <el-option label="按天查询" value="day" />
            <el-option label="按月查询" value="month" />
          </el-select>
          <el-date-picker
            v-if="filters.timeType === 'day'"
            v-model="filters.dateValue"
            type="date"
            value-format="YYYY-MM-DD"
            :clearable="false"
            style="width: 210px"
          />
          <el-date-picker
            v-else
            v-model="filters.monthValue"
            type="month"
            value-format="YYYY-MM"
            :clearable="false"
            style="width: 210px"
          />
        </div>

        <el-button type="primary" @click="applySearch">查询</el-button>
      </div>
    </div>

    <!-- 数据表格卡片 -->
    <div class="ktt-card table-card">
      <div class="table-toolbar">
        <el-button plain type="primary" @click="generatedVisible = true">查看已生成报表</el-button>
        <el-button type="primary" @click="exportReport">导出报表</el-button>
      </div>

      <el-alert v-if="loadError" :title="loadError" type="error" show-icon :closable="false" style="margin-bottom: 12px" />
      <el-table :data="pagedRows" border class="report-table" :empty-text="loadError || '暂无数据'">
        <el-table-column prop="activityName" label="活动名称" min-width="110" />
        <el-table-column
          prop="dimensionName"
          :label="applied.dimension === 'leader' ? '团长' : '物流类型'"
          min-width="100"
        />
        <el-table-column prop="totalCustomers" label="全部客户人数" min-width="110" />
        <el-table-column prop="totalPayAmount" label="全部客户支付金额" min-width="108" />
        <el-table-column prop="totalPayOrders" label="全部客户支付订单数" min-width="118" />
        <el-table-column prop="totalRefundAmount" label="全部客户退款金额" min-width="108" />
        <el-table-column prop="newCustomers" label="新客户人数" min-width="76" />
        <el-table-column prop="newPayOrders" label="新客户支付订单数" min-width="108" />
        <el-table-column prop="newFirstPayAmount" label="新客户首单支付金额" min-width="118" />
        <el-table-column prop="newFirstRefundAmount" label="新客户首单退款金额" min-width="118" />
      </el-table>

      <div class="pager-bar">
        <el-button v-if="page > 1" @click="page -= 1">上一页</el-button>
        <el-button type="primary" :disabled="!hasNextPage" @click="nextPage">下一页</el-button>
      </div>
    </div>

    <!-- 查看已生成报表弹窗 -->
    <el-dialog v-model="generatedVisible" title="已生成报表" width="640px">
      <el-table :data="generatedReports" border empty-text="暂无已生成报表">
        <el-table-column prop="createdAt" label="生成时间" width="165" />
        <el-table-column prop="name" label="报表名称" min-width="220" />
        <el-table-column prop="status" label="状态" width="90" align="center" />
      </el-table>
      <template #footer>
        <el-button type="primary" @click="generatedVisible = false">知道了</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { formatChinaDate, formatChinaDateTimeMinute, formatChinaMonth } from '@/utils/dttFormat'
import { fetchOrders, type OrderRecord } from '@/api/dtt/orders'

interface ReportRow {
  activityName: string
  dimensionName: string
  totalCustomers: number
  totalPayAmount: string
  totalPayOrders: number
  totalRefundAmount: string
  newCustomers: number | string
  newPayOrders: number | string
  newFirstPayAmount: string
  newFirstRefundAmount: string
}

const filters = reactive({
  activityName: '',
  dimension: 'leader' as 'leader' | 'logistics',
  timeType: 'day' as 'day' | 'month',
  dateValue: formatChinaDate(),
  monthValue: formatChinaMonth()
})

const applied = reactive({ ...filters })
const page = ref(1)
const pageSize = 10
const generatedVisible = ref(false)
const generatedReports = ref<Array<{ createdAt: string; name: string; status: string }>>([])
const loadError = ref('')
const orders = ref<OrderRecord[]>([])

const activityOptions = computed(() =>
  Array.from(new Set(orders.value.map(item => item.activityTitle).filter(Boolean))).map(name => ({
    label: name,
    value: name
  }))
)

function moneyText(amount: number) {
  return `¥${amount.toFixed(2)}`
}

function inAppliedRange(orderTime: string) {
  if (applied.timeType === 'day' && applied.dateValue) {
    return orderTime.startsWith(applied.dateValue)
  }
  if (applied.timeType === 'month' && applied.monthValue) {
    return orderTime.startsWith(applied.monthValue)
  }
  return true
}

function aggregateRows(dimension: 'leader' | 'logistics'): ReportRow[] {
  const buckets = new Map<string, {
    activityName: string
    dimensionName: string
    customers: Set<string>
    payAmount: number
    payOrders: number
    refundAmount: number
  }>()
  for (const order of orders.value) {
    if (applied.activityName && order.activityTitle !== applied.activityName) continue
    if (!inAppliedRange(order.orderTime || '')) continue
    if (order.orderStatus === '已取消') continue
    const dimensionName = dimension === 'leader' ? (order.ownerName || '未填写团长') : (order.logisticsType || '未填写物流')
    const key = `${order.activityTitle}|${dimensionName}`
    const bucket = buckets.get(key) || {
      activityName: order.activityTitle || '未命名活动',
      dimensionName,
      customers: new Set<string>(),
      payAmount: 0,
      payOrders: 0,
      refundAmount: 0
    }
    bucket.customers.add(order.nickname || order.receiverPhone || order.id)
    bucket.payAmount += Number(order.amount || 0)
    bucket.payOrders += 1
    bucket.refundAmount += Number(order.refundAmount || 0)
    buckets.set(key, bucket)
  }
  return Array.from(buckets.values()).map(bucket => ({
    activityName: bucket.activityName,
    dimensionName: bucket.dimensionName,
    totalCustomers: bucket.customers.size,
    totalPayAmount: moneyText(bucket.payAmount),
    totalPayOrders: bucket.payOrders,
    totalRefundAmount: moneyText(bucket.refundAmount),
    newCustomers: '--',
    newPayOrders: '--',
    newFirstPayAmount: '--',
    newFirstRefundAmount: '--'
  }))
}

const filteredRows = computed(() => aggregateRows(applied.dimension))

const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize
  return filteredRows.value.slice(start, start + pageSize)
})

const hasNextPage = computed(() => page.value * pageSize < filteredRows.value.length)

async function loadReportOrders() {
  try {
    const res = await fetchOrders('group')
    orders.value = res.data || []
    loadError.value = ''
  } catch (err: any) {
    orders.value = []
    loadError.value = err?.message || '加载团经营报表失败'
    ElMessage.error(loadError.value)
  }
}

function applySearch() {
  Object.assign(applied, filters)
  page.value = 1
}

onMounted(() => {
  void loadReportOrders()
})

function nextPage() {
  if (hasNextPage.value) {
    page.value += 1
  }
}

function exportReport() {
  if (loadError.value) {
    ElMessage.error('报表数据加载失败，无法导出')
    return
  }
  const dimText = applied.dimension === 'leader' ? '按团长汇总' : '按物流类型汇总'
  const dateText = applied.timeType === 'day' ? applied.dateValue : applied.monthValue
  const now = formatChinaDateTimeMinute()
  generatedReports.value.unshift({
    createdAt: now,
    name: `团经营数据报表_${applied.activityName}_${dimText}_${dateText}.csv`,
    status: '已生成'
  })
  const headers = [
    '活动名称',
    applied.dimension === 'leader' ? '团长' : '物流类型',
    '全部客户人数',
    '全部客户支付金额',
    '全部客户支付订单数',
    '全部客户退款金额',
    '新客户人数',
    '新客户支付订单数',
    '新客户首单支付金额',
    '新客户首单退款金额'
  ]
  const lines = [
    headers.join(','),
    ...filteredRows.value.map(r =>
      [
        r.activityName,
        r.dimensionName,
        r.totalCustomers,
        r.totalPayAmount,
        r.totalPayOrders,
        r.totalRefundAmount,
        r.newCustomers,
        r.newPayOrders,
        r.newFirstPayAmount,
        r.newFirstRefundAmount
      ].join(',')
    )
  ]
  const blob = new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `团经营数据报表_${dateText}.csv`
  a.click()
  URL.revokeObjectURL(url)
  ElMessage.success('报表已导出')
}
</script>

<style scoped lang="scss">
.report-group-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ktt-card {
  background: #fff;
  border-radius: 4px;
  border: 1px solid #f0f2f5;
  padding: 18px 22px;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}

.filter-item {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.filter-label {
  font-size: 13px;
  color: #333;
  white-space: nowrap;
}

.table-card {
  min-height: calc(100vh - 196px);
}

.table-toolbar {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-bottom: 14px;
}

.report-table {
  width: 100%;
  font-size: 12px;
  :deep(th.el-table__cell) {
    background: #fafafa;
    color: #595959;
    font-weight: 500;
    padding: 8px 0;
  }
  :deep(.cell) {
    padding: 0 6px;
    white-space: nowrap;
  }
}

.pager-bar {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 14px;
}
</style>


