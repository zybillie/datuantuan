<template>
  <div class="dc-page">
    <!-- 顶部 6 个业务模块页签 -->
    <div class="dc-tabs-card">
      <button
        v-for="m in moduleTabs"
        :key="m"
        type="button"
        class="dc-tab-item"
        :class="{ active: activeModule === m }"
        @click="activeModule = m"
      >
        {{ m }}
      </button>
    </div>

    <!-- 核心数据头部条 -->
    <div class="dc-core-bar">
      <div class="core-left">
        <span class="core-accent" />
        <span class="core-title">核心数据</span>
        <template v-if="activePeriod === '今日'">
          <span class="core-meta">更新时间：{{ updatedAt }}</span>
          <button type="button" class="refresh-btn" @click="refreshData">刷新</button>
        </template>
        <template v-else>
          <span class="core-meta">当前统计数据时间：{{ statRangeText }}</span>
        </template>
      </div>

      <div class="core-right">
        <button
          v-for="p in periodOptions"
          :key="p"
          type="button"
          class="period-btn"
          :class="{ active: activePeriod === p }"
          @click="activePeriod = p"
        >
          {{ p }}
        </button>
        <el-date-picker
          v-if="activePeriod === '日'"
          v-model="singleDay"
          type="date"
          size="small"
          value-format="YYYY-MM-DD"
          style="width: 140px"
        />
        <el-date-picker
          v-else-if="activePeriod === '月'"
          v-model="selectedMonth"
          type="month"
          size="small"
          value-format="YYYY-MM"
          style="width: 140px"
        />
        <el-date-picker
          v-else-if="activePeriod === '自定义'"
          v-model="customDateRange"
          type="daterange"
          size="small"
          range-separator="~"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="YYYY-MM-DD"
          style="width: 230px"
        />
      </div>
    </div>

    <!-- 区块 1：交易指标 + 折线图（左） | 收入分析环形图（右） -->
    <div class="dc-panel">
      <div class="dc-panel-left">
        <div class="metric-row">
          <div
            v-for="item in tradeMetrics"
            :key="item.key"
            class="metric-card"
            :class="{ active: activeTradeMetric === item.key }"
            @click="activeTradeMetric = item.key"
          >
            <div class="metric-label">
              <span>{{ item.label }}</span>
              <el-tooltip :content="item.tip" placement="top">
                <el-icon class="metric-q"><QuestionFilled /></el-icon>
              </el-tooltip>
            </div>
            <div class="metric-value">{{ item.value }}</div>
          </div>
        </div>

        <div class="chart-legend">
          <span class="legend-square" />
          <span>{{ currentTradeMetricLabel }}</span>
        </div>

        <div class="line-chart-wrap">
          <svg viewBox="0 0 760 220" class="line-chart-svg">
            <g v-for="(tick, idx) in yTicks" :key="tick">
              <text x="34" :y="20 + idx * 34" text-anchor="end" fill="#8c8c8c" font-size="11">{{ tick }}</text>
              <line x1="44" :y1="16 + idx * 34" x2="745" :y2="16 + idx * 34" stroke="#f0f2f5" stroke-width="1" />
            </g>
            <line x1="44" y1="186" x2="745" y2="186" stroke="var(--el-color-primary)" stroke-width="1.5" />
            <g v-for="(lbl, idx) in xAxisLabels" :key="lbl">
              <circle
                :cx="44 + (idx * 700) / Math.max(1, xAxisLabels.length - 1)"
                cy="186"
                r="2.5"
                fill="#fff"
                stroke="var(--el-color-primary)"
                stroke-width="1.5"
              />
              <text
                :x="44 + (idx * 700) / Math.max(1, xAxisLabels.length - 1)"
                y="204"
                text-anchor="middle"
                fill="#8c8c8c"
                font-size="10"
              >
                {{ lbl }}
              </text>
            </g>
          </svg>
        </div>
      </div>

      <div class="dc-panel-right">
        <div class="donut-title">收入分析</div>
        <svg viewBox="0 0 220 220" class="donut-svg">
          <circle cx="110" cy="110" r="72" fill="none" stroke="#2299EE" stroke-width="34" stroke-dasharray="148 304" stroke-dashoffset="0" transform="rotate(-90 110 110)" />
          <circle cx="110" cy="110" r="72" fill="none" stroke="#28C79B" stroke-width="34" stroke-dasharray="148 304" stroke-dashoffset="-152" transform="rotate(-90 110 110)" />
          <circle cx="110" cy="110" r="72" fill="none" stroke="#18D8D2" stroke-width="34" stroke-dasharray="148 304" stroke-dashoffset="-304" transform="rotate(-90 110 110)" />
        </svg>
        <div class="donut-legend">
          <span class="donut-legend-item"><i style="background: #2299EE" />自卖收入</span>
          <span class="donut-legend-item"><i style="background: #28C79B" />帮卖收入</span>
          <span class="donut-legend-item"><i style="background: #18D8D2" />佣金收入</span>
        </div>
      </div>
    </div>

    <!-- 区块 2：用户指标 + 折线图（左） | 新老用户分析环形图（右） -->
    <div class="dc-panel">
      <div class="dc-panel-left">
        <div class="metric-row">
          <div
            v-for="item in userMetrics"
            :key="item.key"
            class="metric-card"
            :class="{ active: activeUserMetric === item.key }"
            @click="activeUserMetric = item.key"
          >
            <div class="metric-label">
              <span>{{ item.label }}</span>
              <el-tooltip :content="item.tip" placement="top">
                <el-icon class="metric-q"><QuestionFilled /></el-icon>
              </el-tooltip>
            </div>
            <div class="metric-value">{{ item.value }}</div>
          </div>
        </div>

        <div class="chart-legend">
          <span class="legend-square" />
          <span>{{ currentUserMetricLabel }}</span>
        </div>

        <div class="line-chart-wrap">
          <svg viewBox="0 0 760 220" class="line-chart-svg">
            <g v-for="(tick, idx) in yTicks" :key="tick">
              <text x="34" :y="20 + idx * 34" text-anchor="end" fill="#8c8c8c" font-size="11">{{ tick }}</text>
              <line x1="44" :y1="16 + idx * 34" x2="745" :y2="16 + idx * 34" stroke="#f0f2f5" stroke-width="1" />
            </g>
            <line x1="44" y1="186" x2="745" y2="186" stroke="var(--el-color-primary)" stroke-width="1.5" />
            <g v-for="(lbl, idx) in xAxisLabels" :key="lbl">
              <circle
                :cx="44 + (idx * 700) / Math.max(1, xAxisLabels.length - 1)"
                cy="186"
                r="2.5"
                fill="#fff"
                stroke="var(--el-color-primary)"
                stroke-width="1.5"
              />
              <text
                :x="44 + (idx * 700) / Math.max(1, xAxisLabels.length - 1)"
                y="204"
                text-anchor="middle"
                fill="#8c8c8c"
                font-size="10"
              >
                {{ lbl }}
              </text>
            </g>
          </svg>
        </div>
      </div>

      <div class="dc-panel-right">
        <div class="donut-title">新老用户分析</div>
        <svg viewBox="0 0 220 220" class="donut-svg">
          <circle cx="110" cy="110" r="72" fill="none" stroke="#2299EE" stroke-width="34" stroke-dasharray="222 230" stroke-dashoffset="0" transform="rotate(-90 110 110)" />
          <circle cx="110" cy="110" r="72" fill="none" stroke="#28C79B" stroke-width="34" stroke-dasharray="222 230" stroke-dashoffset="-226" transform="rotate(-90 110 110)" />
        </svg>
        <div class="donut-legend">
          <span class="donut-legend-item"><i style="background: #2299EE" />新用户</span>
          <span class="donut-legend-item"><i style="background: #28C79B" />老用户</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { QuestionFilled } from '@element-plus/icons-vue'

const moduleTabs = ['概况', '交易', '用户', '团购', '履约', '营销']
const activeModule = ref('概况')
const periodOptions = ['昨日', '今日', '日', '月', '自定义']
const activePeriod = ref('今日')
const singleDay = ref('2026-12-22')
const selectedMonth = ref('2026-12')
const customDateRange = ref<string[]>(['2026-12-16', '2026-12-22'])
const updatedAt = ref('2026-12-22 19:31:47')

const yTicks = ['1', '0.8', '0.6', '0.4', '0.2', '0']

const statRangeText = computed(() => {
  if (activePeriod.value === '昨日') return '2026-12-22 ~ 2026-12-22'
  if (activePeriod.value === '日') return `${singleDay.value} ~ ${singleDay.value}`
  if (activePeriod.value === '月') return `${selectedMonth.value}-01 ~ ${selectedMonth.value}-22`
  if (activePeriod.value === '自定义' && customDateRange.value?.length === 2) {
    return `${customDateRange.value[0]} ~ ${customDateRange.value[1]}`
  }
  return '2026-12-16 ~ 2026-12-22'
})

const xAxisLabels = computed(() => {
  if (activePeriod.value === '月') {
    return ['2026-12-01', '2026-12-04', '2026-12-07', '2026-12-10', '2026-12-13', '2026-12-16', '2026-12-19', '2026-12-22']
  }
  if (activePeriod.value === '自定义') {
    return ['2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20', '2026-12-21', '2026-12-22']
  }
  return Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'))
})

const isZeroIntPeriod = computed(() => activePeriod.value === '月' || activePeriod.value === '自定义')

const tradeMetrics = computed(() => [
  { key: 'totalIncome', label: '总收入', value: isZeroIntPeriod.value ? '0' : '0.00', tip: '统计周期内团长自卖、帮卖与佣金总收入' },
  { key: 'totalOrderAmount', label: '总订单金额', value: isZeroIntPeriod.value ? '0' : '0.00', tip: '统计周期内成功支付的订单总金额' },
  { key: 'totalOrderCount', label: '总订单数', value: '0', tip: '统计周期内成功支付的订单笔数' },
  { key: 'refundAmount', label: '退款金额', value: isZeroIntPeriod.value ? '0' : '0.00', tip: '统计周期内已退款成功的金额' }
])

const userMetrics = [
  { key: 'orderUsers', label: '总下单人数', value: '0', tip: '统计周期内成功下单的去重用户数' },
  { key: 'viewUsers', label: '总浏览人数', value: '0', tip: '统计周期内访问团购/店铺的去重人数' },
  { key: 'viewCount', label: '总浏览次数', value: '0', tip: '统计周期内团购/店铺总浏览次数' },
  { key: 'newOrderUsers', label: '下单新用户', value: '0', tip: '统计周期内首次下单的团员数' }
]

const activeTradeMetric = ref('totalIncome')
const activeUserMetric = ref('orderUsers')

const currentTradeMetricLabel = computed(
  () => tradeMetrics.value.find(m => m.key === activeTradeMetric.value)?.label || '总收入'
)
const currentUserMetricLabel = computed(
  () => userMetrics.find(m => m.key === activeUserMetric.value)?.label || '总下单人数'
)

function refreshData() {
  const now = new Date()
  updatedAt.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`
  ElMessage.success('核心数据已刷新')
}
</script>

<style scoped lang="scss">
.dc-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dc-tabs-card {
  background: #fff;
  padding: 0 24px;
  border-radius: 4px;
  border: 1px solid #f0f2f5;
  display: flex;
  align-items: center;
  gap: 28px;
}

.dc-tab-item {
  height: 46px;
  line-height: 46px;
  border: none;
  background: transparent;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  padding: 0 4px;

  &.active {
    color: var(--el-color-primary);
    border-bottom-color: var(--el-color-primary);
    font-weight: 500;
  }
}

.dc-core-bar {
  background: #fff;
  padding: 14px 24px;
  border-radius: 4px;
  border: 1px solid #f0f2f5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.core-left,
.core-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.core-accent {
  width: 3px;
  height: 15px;
  border-radius: 2px;
  background: var(--el-color-primary);
}

.core-title {
  font-size: 15px;
  font-weight: 600;
  color: #1f2329;
}

.core-meta {
  font-size: 12px;
  color: #8c8c8c;
  margin-left: 6px;
}

.refresh-btn {
  border: none;
  background: transparent;
  color: var(--el-color-primary);
  font-size: 12px;
  cursor: pointer;
  padding: 0;
}

.period-btn {
  height: 28px;
  min-width: 52px;
  padding: 0 12px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background: #fff;
  color: #333;
  font-size: 12px;
  cursor: pointer;

  &.active {
    border-color: var(--el-color-primary);
    color: var(--el-color-primary);
  }
}

.dc-panel {
  background: #fff;
  border-radius: 4px;
  border: 1px solid #f0f2f5;
  padding: 20px 24px;
  display: grid;
  grid-template-columns: minmax(0, 1.9fr) minmax(260px, 1fr);
  gap: 24px;
  align-items: start;
}

.metric-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.metric-card {
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 14px 16px;
  background: #fff;
  cursor: pointer;
  transition: all 0.15s;

  &.active {
    background: var(--el-color-primary);
    border-color: var(--el-color-primary);
    color: #fff;

    .metric-label,
    .metric-q,
    .metric-value {
      color: #fff;
    }
  }
}

.metric-label {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #595959;
}

.metric-q {
  font-size: 13px;
  color: #bfbfbf;
}

.metric-value {
  margin-top: 8px;
  font-size: 22px;
  font-weight: 600;
  color: #1f2329;
}

.chart-legend {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 18px 0 8px 16px;
  font-size: 12px;
  color: #595959;
}

.legend-square {
  width: 8px;
  height: 8px;
  background: var(--el-color-primary);
  display: inline-block;
}

.line-chart-wrap {
  width: 100%;
}

.line-chart-svg {
  width: 100%;
  height: auto;
  display: block;
}

.dc-panel-right {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 6px;
}

.donut-title {
  font-size: 15px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 18px;
}

.donut-svg {
  width: 220px;
  height: 220px;
}

.donut-legend {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 16px;
  font-size: 12px;
  color: #595959;
}

.donut-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  i {
    width: 14px;
    height: 8px;
    border-radius: 2px;
    display: inline-block;
  }
}
</style>
