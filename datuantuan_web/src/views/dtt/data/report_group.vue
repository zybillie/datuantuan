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

      <el-table :data="pagedRows" border class="report-table" empty-text="暂无数据">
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
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { formatChinaDate, formatChinaDateTimeMinute, formatChinaMonth } from '@/utils/dttFormat'

interface ReportRow {
  activityName: string
  dimensionName: string
  totalCustomers: number
  totalPayAmount: string
  totalPayOrders: number
  totalRefundAmount: string
  newCustomers: number
  newPayOrders: number
  newFirstPayAmount: string
  newFirstRefundAmount: string
}

const activityOptions = [
  { label: '(店铺) 我的好货', value: '我的好货' },
  { label: '取快递 方便', value: '取快递 方便' }
]

const filters = reactive({
  activityName: '我的好货',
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

const leaderRows: ReportRow[] = [
  {
    activityName: '我的好货',
    dimensionName: '赢在运气',
    totalCustomers: 1,
    totalPayAmount: '¥1',
    totalPayOrders: 1,
    totalRefundAmount: '¥0',
    newCustomers: 1,
    newPayOrders: 1,
    newFirstPayAmount: '¥1',
    newFirstRefundAmount: '¥0'
  },
  {
    activityName: '取快递 方便',
    dimensionName: '鲜果邻里严选',
    totalCustomers: 1,
    totalPayAmount: '¥1',
    totalPayOrders: 1,
    totalRefundAmount: '¥0',
    newCustomers: 1,
    newPayOrders: 1,
    newFirstPayAmount: '¥1',
    newFirstRefundAmount: '¥0'
  }
]

const logisticsRows: ReportRow[] = [
  {
    activityName: '我的好货',
    dimensionName: '快递物流',
    totalCustomers: 1,
    totalPayAmount: '¥1',
    totalPayOrders: 1,
    totalRefundAmount: '¥0',
    newCustomers: 1,
    newPayOrders: 1,
    newFirstPayAmount: '¥1',
    newFirstRefundAmount: '¥0'
  },
  {
    activityName: '取快递 方便',
    dimensionName: '快递物流',
    totalCustomers: 1,
    totalPayAmount: '¥1',
    totalPayOrders: 1,
    totalRefundAmount: '¥0',
    newCustomers: 1,
    newPayOrders: 1,
    newFirstPayAmount: '¥1',
    newFirstRefundAmount: '¥0'
  }
]

const filteredRows = computed(() => {
  const src = applied.dimension === 'leader' ? leaderRows : logisticsRows
  return src.filter(r => !applied.activityName || r.activityName === applied.activityName)
})

const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize
  return filteredRows.value.slice(start, start + pageSize)
})

const hasNextPage = computed(() => page.value * pageSize < filteredRows.value.length)

function applySearch() {
  Object.assign(applied, filters)
  page.value = 1
}

function nextPage() {
  if (hasNextPage.value) {
    page.value += 1
  }
}

function exportReport() {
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
  ElMessage.success('报表已导出并记录至已生成报表')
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


