<template>
  <div class="group-funds-page">
    <el-empty v-if="loadError" :description="loadError" />
    <el-empty v-else-if="!activity" description="暂无团购数据" />
    <template v-else>
      <div class="activity-banner">
        <span class="banner-icon">团</span>
        <span class="banner-name">{{ activity.title }}</span>
      </div>

      <el-card shadow="never">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="资金中心" name="funds">
            <div class="section-box">
              <div class="section-title">收入分析</div>
              <div class="net-income-row">
                <span class="net-label">已入账收入(元)</span>
                <span class="net-value">{{ netIncome }}</span>
              </div>
              <div class="breakdown-grid">
                <div class="breakdown-item">
                  <div class="b-label">总收入(元)</div>
                  <div class="b-value">{{ ledgerReady ? '+' + grossIncome : '--' }}</div>
                </div>
                <div class="breakdown-item">
                  <div class="b-label">退款金额(元)</div>
                  <div class="b-value">{{ refundAmount }}</div>
                </div>
                <div class="breakdown-item">
                  <div class="b-label">服务费(元)</div>
                  <div class="b-value">{{ serviceFee }}</div>
                </div>
              </div>
            </div>

            <el-divider />

            <div class="section-box">
              <div class="section-title">订单数据</div>
              <div class="order-summary-row">
                <div>
                  <span class="order-label">跟团订单数</span>
                  <span class="order-count">{{ activity.orderCount }}</span>
                </div>
              </div>
            </div>
          </el-tab-pane>

          <el-tab-pane label="用户数据" name="users">
            <div class="user-kpi-grid">
              <div class="user-kpi">
                <div class="b-label">已浏览人数</div>
                <div class="b-value">{{ activity.viewCount }}</div>
              </div>
              <div class="user-kpi">
                <div class="b-label">已跟团人数</div>
                <div class="b-value">{{ activity.orderCount }}</div>
              </div>
              <div class="user-kpi">
                <div class="b-label">转化率</div>
                <div class="b-value">{{ conversionRate }}</div>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getGroupList, loadGroupList, type DttGroupActivity } from '@/api/dtt/coreData'
import { fetchFinanceLedgers, fetchOrdersPage } from '@/api/dtt/realApi'
import { fenToYuanText } from '@/api/dtt/money'

const route = useRoute()
const activeTab = ref('funds')
const loadError = ref('')

const groups = ref<DttGroupActivity[]>(getGroupList())
const ledgerReady = ref(false)
const incomeFen = ref(0)
const refundFen = ref(0)
const feeFen = ref(0)

onMounted(async () => {
  try {
    groups.value = await loadGroupList()
    loadError.value = ''
    await loadActivityLedgers()
  } catch (err: any) {
    groups.value = []
    ledgerReady.value = false
    loadError.value = err?.message || '加载团购统计失败'
    ElMessage.error(loadError.value)
  }
})
const activity = computed(() => {
  const actNo = String(route.query.actNo || '')
  if (actNo) return groups.value.find((g) => g.id === actNo) || null
  return groups.value[0] || null
})

async function loadActivityLedgers() {
  const current = activity.value
  if (!current) {
    ledgerReady.value = false
    return
  }
  const [ordersPage, ledgers] = await Promise.all([
    fetchOrdersPage({ page: 1, pageSize: 100, activityId: current.id }),
    fetchFinanceLedgers({ page: 1, pageSize: 100 })
  ])
  const orderSns = new Set((ordersPage.list || []).map((row) => String(row.orderNo || '')).filter(Boolean))
  if (orderSns.size === 0 && (current.orderCount > 0 || current.gmv > 0)) {
    ledgerReady.value = false
    ElMessage.error('未读到该团购的订单，无法按账本汇总收入')
    return
  }
  const related = (ledgers.list || []).filter((row: any) => orderSns.has(String(row.biz_id || '')))
  incomeFen.value = related
    .filter((row: any) => String(row.biz_type) === 'order_income')
    .reduce((sum: number, row: any) => sum + Number(row.amount_fen || 0), 0)
  refundFen.value = Math.abs(related
    .filter((row: any) => String(row.biz_type) === 'refund_deduct')
    .reduce((sum: number, row: any) => sum + Number(row.amount_fen || 0), 0))
  feeFen.value = Math.abs(related
    .filter((row: any) => String(row.biz_type) === 'tech_service_fee')
    .reduce((sum: number, row: any) => sum + Number(row.amount_fen || 0), 0))
  ledgerReady.value = true
}

const grossIncome = computed(() => (ledgerReady.value ? fenToYuanText(incomeFen.value) : '--'))
const refundAmount = computed(() => (ledgerReady.value ? fenToYuanText(refundFen.value) : '--'))
const serviceFee = computed(() => (ledgerReady.value ? fenToYuanText(feeFen.value) : '--'))
const netIncome = computed(() => (ledgerReady.value ? fenToYuanText(incomeFen.value - refundFen.value - feeFen.value) : '--'))
const conversionRate = computed(() => {
  if (!activity.value?.viewCount) return '0%'
  return `${Math.min(100, Math.round((activity.value.orderCount / activity.value.viewCount) * 100))}%`
})
</script>

<style scoped lang="scss">
.group-funds-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.breadcrumb-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #6b7280;
  .current {
    color: #111827;
    font-weight: 600;
  }
}
.activity-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #111827;
}
.banner-icon {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  background: #e5e7eb;
  color: #4b5563;
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 16px;
}
.net-income-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 20px;
}
.net-label {
  font-size: 13px;
  color: #6b7280;
}
.net-value {
  font-size: 28px;
  font-weight: 700;
  color: #ef4444;
}
.breakdown-grid,
.user-kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(140px, 220px));
  gap: 20px;
}
.b-label {
  font-size: 12px;
  color: #9ca3af;
}
.b-value {
  margin-top: 6px;
  font-size: 22px;
  font-weight: 700;
  color: #111827;
}
.order-summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.order-label {
  font-size: 13px;
  color: #6b7280;
  margin-right: 12px;
}
.order-count {
  font-size: 24px;
  font-weight: 700;
  color: #111827;
}
</style>
