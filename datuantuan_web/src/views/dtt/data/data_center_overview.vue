<template>
  <div class="dtt-page">
    <el-card shadow="never">
      <div class="top-bar">
        <h2 class="page-title">数据中心</h2>
        <el-tabs v-model="activeModule" class="module-tabs">
          <el-tab-pane v-for="m in moduleTabs" :key="m" :label="m" :name="m" />
        </el-tabs>
      </div>

      <div class="section-head">
        <div class="section-left">
          <span class="section-title">核心数据</span>
          <span class="update-time">更新时间：{{ updatedAt }}</span>
          <el-button link type="primary" @click="refreshData">刷新</el-button>
        </div>
        <div class="section-right">
          <el-button-group>
            <el-button
              v-for="p in periodOptions"
              :key="p"
              :type="activePeriod === p ? 'primary' : 'default'"
              size="small"
              @click="activePeriod = p"
            >
              {{ p }}
            </el-button>
          </el-button-group>
          <el-date-picker
            v-if="activePeriod === '自定义'"
            v-model="customDateRange"
            type="daterange"
            size="small"
            range-separator="~"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 240px; margin-left: 8px"
          />
        </div>
      </div>

      <!-- 交易核心指标卡（4项） -->
      <div class="metric-grid">
        <div
          v-for="item in tradeMetrics"
          :key="item.key"
          class="metric-card"
          :class="{ active: activeTradeMetric === item.key }"
          @click="activeTradeMetric = item.key"
        >
          <div class="metric-label">{{ item.label }}</div>
          <div class="metric-value">{{ item.value }}</div>
        </div>
      </div>

      <div class="trend-box">
        <div class="trend-title">{{ currentTradeMetricLabel }}趋势（{{ activePeriod }}）</div>
        <div class="trend-axis">
          <div class="trend-line" />
          <div class="trend-labels">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>23:59</span>
          </div>
        </div>
      </div>

      <!-- 用户与流量核心指标卡（4项） -->
      <div class="metric-grid" style="margin-top: 20px">
        <div
          v-for="item in userMetrics"
          :key="item.key"
          class="metric-card"
          :class="{ active: activeUserMetric === item.key }"
          @click="activeUserMetric = item.key"
        >
          <div class="metric-label">{{ item.label }}</div>
          <div class="metric-value">{{ item.value }}</div>
        </div>
      </div>

      <div class="trend-box">
        <div class="trend-title">{{ currentUserMetricLabel }}趋势（{{ activePeriod }}）</div>
        <div class="trend-axis">
          <div class="trend-line" />
          <div class="trend-labels">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>23:59</span>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'

const moduleTabs = ['概况', '交易', '用户', '团购', '履约', '营销']
const activeModule = ref('概况')
const periodOptions = ['昨日', '今日', '日', '月', '自定义']
const activePeriod = ref('今日')
const customDateRange = ref<string[]>([])
const updatedAt = ref('2026-12-23 10:30:00')

const tradeMetrics = [
  { key: 'totalIncome', label: '总收入', value: '0.00' },
  { key: 'totalOrderAmount', label: '总订单金额', value: '0.00' },
  { key: 'totalOrderCount', label: '总订单数', value: '0' },
  { key: 'refundAmount', label: '退款金额', value: '0.00' }
]
const activeTradeMetric = ref('totalIncome')
const currentTradeMetricLabel = computed(
  () => tradeMetrics.find((m) => m.key === activeTradeMetric.value)?.label || '总收入'
)

const userMetrics = [
  { key: 'orderUsers', label: '总下单人数', value: '0' },
  { key: 'uv', label: '总浏览人数', value: '0' },
  { key: 'pv', label: '总浏览次数', value: '0' },
  { key: 'newOrderUsers', label: '下单新用户', value: '0' }
]
const activeUserMetric = ref('orderUsers')
const currentUserMetricLabel = computed(
  () => userMetrics.find((m) => m.key === activeUserMetric.value)?.label || '总下单人数'
)

function refreshData() {
  const now = new Date()
  updatedAt.value = now.toISOString().slice(0, 19).replace('T', ' ')
  ElMessage.success('核心数据已刷新')
}
</script>

<style scoped lang="scss">
.top-bar {
  display: flex;
  align-items: center;
  gap: 24px;
  border-bottom: 1px solid #ebeef5;
  margin-bottom: 16px;
}
.page-title {
  margin: 0 0 10px;
  font-size: 18px;
  font-weight: 600;
  color: #111827;
}
.module-tabs {
  :deep(.el-tabs__header) {
    margin: 0;
  }
  :deep(.el-tabs__nav-wrap::after) {
    display: none;
  }
}
.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}
.section-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
}
.update-time {
  font-size: 12px;
  color: #9ca3af;
}
.section-right {
  display: flex;
  align-items: center;
}
.metric-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}
.metric-card {
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  padding: 14px 16px;
  cursor: pointer;
  transition: all 0.15s;
  background: #fff;
  &:hover {
    border-color: #fca5a5;
  }
  &.active {
    border-color: #e02e24;
    background: #fff5f5;
  }
}
.metric-label {
  font-size: 13px;
  color: #4b5563;
}
.metric-value {
  margin-top: 8px;
  font-size: 24px;
  font-weight: 700;
  color: #111827;
}
.trend-box {
  margin-top: 12px;
  border: 1px solid #f0f2f5;
  border-radius: 6px;
  padding: 16px;
  background: #fafafa;
}
.trend-title {
  font-size: 13px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 24px;
}
.trend-axis {
  padding: 28px 8px 0;
}
.trend-line {
  height: 2px;
  background: #e02e24;
  opacity: 0.55;
  margin-bottom: 10px;
}
.trend-labels {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #9ca3af;
}
</style>
