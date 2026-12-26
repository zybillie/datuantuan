<template>
  <div class="report-page">
    <div class="ktt-card report-container">
      <div class="report-row-card" @click="router.push('/data/report_form/report_group')">
        <div class="report-row-left">
          <svg viewBox="0 0 36 36" class="report-icon">
            <circle cx="15" cy="12" r="5" fill="none" stroke="#F59E0B" stroke-width="1.8" />
            <path d="M6 28 C6 22 10 19 15 19 C20 19 24 22 24 28" fill="none" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round" />
            <line x1="25" y1="12" x2="31" y2="12" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round" />
            <line x1="25" y1="17" x2="31" y2="17" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round" />
            <line x1="25" y1="22" x2="30" y2="22" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          <div class="report-text">
            <div class="report-title">团经营数据报表</div>
            <div class="report-desc">
              团长可下载查看每个团的卖货总数据和新客数据，还可按照团长、自提点、物流方式等维度进行汇总
            </div>
          </div>
        </div>
        <el-icon class="report-arrow"><ArrowRight /></el-icon>
      </div>

      <div class="report-table-card">
        <div class="table-toolbar">
          <div class="table-toolbar-left">
            <span class="table-title">各团经营数据</span>
            <span class="table-meta">{{ tableMeta }}</span>
          </div>
          <div class="table-toolbar-right">
            <el-button :loading="loading" @click="loadReportRows">刷新</el-button>
            <el-button type="primary" :disabled="loading || Boolean(loadError)" @click="exportReport">导出报表</el-button>
          </div>
        </div>

        <el-alert
          v-if="loadError"
          type="error"
          :closable="false"
          show-icon
          :title="loadError"
          class="report-alert"
        />

        <div class="report-table-wrap">
          <el-table
            v-loading="loading"
            :data="pagedRows"
            border
            class="report-table"
            empty-text="暂无团经营数据"
          >
            <el-table-column prop="activityName" label="活动名称" min-width="148" show-overflow-tooltip />
            <el-table-column prop="totalCustomers" label="全部客户人数" min-width="78" />
            <el-table-column prop="totalPayAmount" label="全部客户支付金额" min-width="96" />
            <el-table-column prop="totalPayOrders" label="全部客户支付订单数" min-width="96" />
            <el-table-column prop="totalRefundAmount" label="全部客户退款金额" min-width="96" />
            <el-table-column prop="newCustomers" label="新客户人数" min-width="72" />
            <el-table-column prop="newPayOrders" label="新客户支付订单数" min-width="96" />
            <el-table-column prop="newFirstPayAmount" label="新客户首单支付金额" min-width="108" />
            <el-table-column prop="newFirstRefundAmount" label="新客户首单退款金额" min-width="108" />
          </el-table>
        </div>

        <div class="pager-bar">
          <el-button :disabled="page <= 1" @click="page -= 1">上一页</el-button>
          <span class="pager-text">第 {{ page }} 页 / 共 {{ totalPages }} 页</span>
          <el-button type="primary" :disabled="page >= totalPages" @click="page += 1">下一页</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { apiRequest } from '@/api/dtt/request'
import { fenToYuanText } from '@/api/dtt/money'
import { exportCsvRows } from '@/api/dtt/logisticsSupply'

interface ReportRow {
  activityId: string
  activityName: string
  totalCustomers: number
  totalPayAmount: string
  totalPayOrders: number
  totalRefundAmount: string
  newCustomers: number
  newPayOrders: number
  newFirstPayAmount: string
  newFirstRefundAmount: string
}

interface ActivityLite {
  id: string
  title: string
}

interface OrderLite {
  id: number
  activityId: string
  activityTitle: string
  buyerId: string
  status: number
  paidAmountFen: number
  refundAmountFen: number
  createdAt: string
}

const router = useRouter()
const loading = ref(false)
const loadError = ref('')
const loaded = ref(false)
const page = ref(1)
const pageSize = 10
const rows = ref<ReportRow[]>([])

const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize
  return rows.value.slice(start, start + pageSize)
})

const totalPages = computed(() => Math.max(1, Math.ceil(rows.value.length / pageSize)))

const tableMeta = computed(() => {
  if (loading.value) return '正在加载真实团购与订单数据'
  if (loadError.value) return '加载失败，未使用本地写死数据'
  if (!loaded.value) return ''
  return `共 ${rows.value.length} 个团`
})

function pickList(result: unknown): Record<string, any>[] {
  if (Array.isArray(result)) return result as Record<string, any>[]
  if (result && typeof result === 'object' && Array.isArray((result as { list?: unknown }).list)) {
    return (result as { list: Record<string, any>[] }).list
  }
  return []
}

async function fetchAllPages(url: string): Promise<Record<string, any>[]> {
  const all: Record<string, any>[] = []
  let pageNo = 1
  while (pageNo <= 50) {
    const result = await apiRequest<Record<string, any>>({
      url,
      method: 'GET',
      params: { page: pageNo, pageSize: 100 },
    })
    const list = pickList(result)
    all.push(...list)
    const total = Number(result?.total ?? all.length)
    if (!list.length || all.length >= total || list.length < 100) break
    pageNo += 1
  }
  return all
}

function isPaidOrder(status: number): boolean {
  return status !== 10 && status !== 50
}

function moneyText(fen: number): string {
  return `¥${fenToYuanText(fen)}`
}

function buildReportRows(activities: ActivityLite[], orders: OrderLite[]): ReportRow[] {
  const paidOrders = orders
    .filter(order => isPaidOrder(order.status))
    .slice()
    .sort((a, b) => {
      const timeCmp = a.createdAt.localeCompare(b.createdAt)
      return timeCmp !== 0 ? timeCmp : a.id - b.id
    })

  const firstPaidByBuyer = new Map<string, OrderLite>()
  for (const order of paidOrders) {
    if (!order.buyerId || firstPaidByBuyer.has(order.buyerId)) continue
    firstPaidByBuyer.set(order.buyerId, order)
  }

  const titleById = new Map<string, string>()
  for (const activity of activities) {
    titleById.set(activity.id, activity.title)
  }
  for (const order of orders) {
    if (order.activityId && order.activityTitle && !titleById.has(order.activityId)) {
      titleById.set(order.activityId, order.activityTitle)
    }
  }

  const activityIds = new Set<string>()
  for (const activity of activities) activityIds.add(activity.id)
  for (const order of paidOrders) {
    if (order.activityId) activityIds.add(order.activityId)
  }

  const grouped = new Map<string, OrderLite[]>()
  for (const order of paidOrders) {
    const key = order.activityId || '0'
    const list = grouped.get(key) || []
    list.push(order)
    grouped.set(key, list)
  }

  return [...activityIds]
    .sort((a, b) => Number(b) - Number(a) || a.localeCompare(b))
    .map(activityId => {
      const activityOrders = grouped.get(activityId) || []
      const buyers = new Set(activityOrders.map(order => order.buyerId).filter(Boolean))
      const newOrders = activityOrders.filter(order => firstPaidByBuyer.get(order.buyerId)?.id === order.id)
      const newBuyers = new Set(newOrders.map(order => order.buyerId).filter(Boolean))
      const payFen = activityOrders.reduce((sum, order) => sum + order.paidAmountFen, 0)
      const refundFen = activityOrders.reduce((sum, order) => sum + order.refundAmountFen, 0)
      const newPayFen = newOrders.reduce((sum, order) => sum + order.paidAmountFen, 0)
      const newRefundFen = newOrders.reduce((sum, order) => sum + order.refundAmountFen, 0)
      return {
        activityId,
        activityName: titleById.get(activityId) || `团购活动 #${activityId}`,
        totalCustomers: buyers.size,
        totalPayAmount: moneyText(payFen),
        totalPayOrders: activityOrders.length,
        totalRefundAmount: moneyText(refundFen),
        newCustomers: newBuyers.size,
        newPayOrders: newOrders.length,
        newFirstPayAmount: moneyText(newPayFen),
        newFirstRefundAmount: moneyText(newRefundFen),
      }
    })
}

async function loadReportRows() {
  loading.value = true
  loadError.value = ''
  try {
    const [activityRows, orderRows] = await Promise.all([
      fetchAllPages('/api/activities'),
      fetchAllPages('/api/orders'),
    ])
    const activities: ActivityLite[] = activityRows.map(row => ({
      id: String(row.id ?? ''),
      title: String(row.title || `团购活动 #${row.id}`),
    })).filter(item => item.id)
    const orders: OrderLite[] = orderRows.map(row => ({
      id: Number(row.id || 0),
      activityId: String(row.activity_id || row.activityId || ''),
      activityTitle: String(row.activity_title || row.activityTitle || ''),
      buyerId: String(row.buyer_id || row.buyerId || ''),
      status: Number(row.status || 0),
      paidAmountFen: Number(row.paid_amount_fen ?? row.paidAmountFen ?? 0),
      refundAmountFen: Number(row.refund_amount_fen ?? row.refundAmountFen ?? 0),
      createdAt: String(row.paid_at || row.created_at || row.createdAt || ''),
    }))
    rows.value = buildReportRows(activities, orders)
    loaded.value = true
    page.value = 1
  } catch (err) {
    rows.value = []
    loaded.value = false
    loadError.value = err instanceof Error && err.message ? err.message : '团经营数据加载失败，请稍后重试'
  } finally {
    loading.value = false
  }
}

function exportReport() {
  if (loading.value) {
    ElMessage.warning('报表数据仍在加载，请稍后再导出')
    return
  }
  if (loadError.value || !loaded.value) {
    ElMessage.error(loadError.value || '报表数据尚未加载成功，无法导出')
    return
  }
  if (!rows.value.length) {
    ElMessage.warning('暂无团经营数据可导出')
    return
  }
  try {
    exportCsvRows(
      '团经营数据报表.csv',
      [
        '活动名称',
        '全部客户人数',
        '全部客户支付金额',
        '全部客户支付订单数',
        '全部客户退款金额',
        '新客户人数',
        '新客户支付订单数',
        '新客户首单支付金额',
        '新客户首单退款金额',
      ],
      rows.value.map(row => [
        row.activityName,
        row.totalCustomers,
        row.totalPayAmount,
        row.totalPayOrders,
        row.totalRefundAmount,
        row.newCustomers,
        row.newPayOrders,
        row.newFirstPayAmount,
        row.newFirstRefundAmount,
      ]),
    )
    ElMessage.success(`已导出 ${rows.value.length} 个团的经营数据`)
  } catch (err) {
    ElMessage.error(err instanceof Error && err.message ? err.message : '报表导出失败')
  }
}

onMounted(() => {
  void loadReportRows()
})
</script>

<style scoped lang="scss">
.report-page {
  display: flex;
  flex-direction: column;
}

.ktt-card {
  background: #fff;
  border-radius: 4px;
  padding: 20px 72px 20px 24px;
  border: 1px solid #f0f2f5;
  min-height: calc(100vh - 104px);
}

.report-row-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px;
  border: 1px solid #f0f2f5;
  border-radius: 4px;
  cursor: pointer;
  transition: border-color 0.15s;

  &:hover {
    border-color: var(--el-color-primary);
  }
}

.report-row-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.report-icon {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
}

.report-title {
  font-size: 14px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 4px;
}

.report-desc {
  font-size: 12px;
  color: #8c8c8c;
  line-height: 1.5;
}

.report-arrow {
  color: #8c8c8c;
  font-size: 14px;
}

.report-table-card {
  margin-top: 18px;
}

.table-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.table-toolbar-left {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.table-title {
  font-size: 14px;
  font-weight: 600;
  color: #1f2329;
}

.table-meta {
  font-size: 12px;
  color: #8c8c8c;
}

.table-toolbar-right {
  display: flex;
  gap: 10px;
}

.report-alert {
  margin-bottom: 12px;
}

.report-table-wrap {
  width: 100%;
  overflow-x: auto;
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
    line-height: 1.35;
    white-space: normal;
  }
}

.pager-bar {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
}

.pager-text {
  font-size: 12px;
  color: #8c8c8c;
}
</style>
