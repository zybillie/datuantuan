<template>
  <div class="group-funds-page">
    <div class="breadcrumb-bar">
      <el-button link @click="router.push('/groups')">团购管理</el-button>
      <span>&gt;</span>
      <span class="current">团购数据统计</span>
    </div>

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
                <div class="b-value">+{{ grossIncome }}</div>
              </div>
              <div class="breakdown-item">
                <div class="b-label">退款金额(元)</div>
                <div class="b-value">+0.00</div>
              </div>
              <div class="breakdown-item">
                <div class="b-label">服务费0.6%(元)</div>
                <div class="b-value">+{{ serviceFee }}</div>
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
              <el-button link type="primary" @click="router.push({ path: '/orders/order_list', query: { activity_no: activity.id } })">
                查看详情
              </el-button>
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
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getGroupList } from '@/api/dtt/coreData'

const route = useRoute()
const router = useRouter()
const activeTab = ref('funds')

const groups = getGroupList()
const activity = computed(() => {
  const actNo = String(route.query.actNo || '')
  return (
    groups.find((g) => g.id === actNo) ||
    groups[0] || {
      id: actNo || 'act_default',
      title: '取快递 方便',
      orderCount: 1,
      gmv: 1,
      viewCount: 1
    }
  )
})

const grossIncome = computed(() => Number(activity.value.gmv || 0).toFixed(2))
const serviceFee = computed(() => (Number(activity.value.gmv || 0) * 0.006).toFixed(2))
const netIncome = computed(() => Math.max(0, Number(activity.value.gmv || 0) - Number(serviceFee.value)).toFixed(2))
const conversionRate = computed(() => {
  if (!activity.value.viewCount) return '0%'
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
