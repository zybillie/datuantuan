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
        @click="switchModule(m)"
      >
        {{ m }}
      </button>
    </div>

    <!-- 核心数据头部条 -->
    <div class="dc-core-bar">
      <div class="core-left">
        <span class="core-accent" />
        <span class="core-title">{{ currentTabConfig.sectionHeading }}</span>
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

    <!-- 区块 1：核心指标 + 趋势折线图（左） | 构成分析环形图（右） -->
    <div class="dc-panel">
      <div class="dc-panel-left">
        <div class="metric-row">
          <div
            v-for="item in currentTabConfig.section1.metrics"
            :key="item.key"
            class="metric-card"
            :class="{ active: activeMetric1 === item.key }"
            @click="activeMetric1 = item.key"
          >
            <div class="metric-label">
              <span>{{ item.label }}</span>
              <el-tooltip :content="item.tip" placement="top">
                <el-icon class="metric-q"><QuestionFilled /></el-icon>
              </el-tooltip>
            </div>
            <div class="metric-value">{{ formatMetricVal(item) }}</div>
          </div>
        </div>

        <div class="chart-legend">
          <span class="legend-square" />
          <span>{{ currentMetric1Label }}</span>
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
        <div class="donut-title">{{ currentTabConfig.section1.donutTitle }}</div>
        <svg viewBox="0 0 220 220" class="donut-svg">
          <circle
            v-for="(seg, idx) in donutSegments(currentTabConfig.section1.donutItems)"
            :key="idx"
            cx="110"
            cy="110"
            r="72"
            fill="none"
            :stroke="seg.color"
            stroke-width="34"
            :stroke-dasharray="seg.dashArray"
            :stroke-dashoffset="seg.dashOffset"
            transform="rotate(-90 110 110)"
          />
        </svg>
        <div class="donut-legend">
          <span v-for="item in currentTabConfig.section1.donutItems" :key="item.label" class="donut-legend-item">
            <i :style="{ background: item.color }" />{{ item.label }}
          </span>
        </div>
      </div>
    </div>

    <!-- 区块 2：次级核心指标 + 趋势折线图（左） | 细分构成环形图（右） -->
    <div class="dc-panel">
      <div class="dc-panel-left">
        <div class="metric-row">
          <div
            v-for="item in currentTabConfig.section2.metrics"
            :key="item.key"
            class="metric-card"
            :class="{ active: activeMetric2 === item.key }"
            @click="activeMetric2 = item.key"
          >
            <div class="metric-label">
              <span>{{ item.label }}</span>
              <el-tooltip :content="item.tip" placement="top">
                <el-icon class="metric-q"><QuestionFilled /></el-icon>
              </el-tooltip>
            </div>
            <div class="metric-value">{{ formatMetricVal(item) }}</div>
          </div>
        </div>

        <div class="chart-legend">
          <span class="legend-square" />
          <span>{{ currentMetric2Label }}</span>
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
        <div class="donut-title">{{ currentTabConfig.section2.donutTitle }}</div>
        <svg viewBox="0 0 220 220" class="donut-svg">
          <circle
            v-for="(seg, idx) in donutSegments(currentTabConfig.section2.donutItems)"
            :key="idx"
            cx="110"
            cy="110"
            r="72"
            fill="none"
            :stroke="seg.color"
            stroke-width="34"
            :stroke-dasharray="seg.dashArray"
            :stroke-dashoffset="seg.dashOffset"
            transform="rotate(-90 110 110)"
          />
        </svg>
        <div class="donut-legend">
          <span v-for="item in currentTabConfig.section2.donutItems" :key="item.label" class="donut-legend-item">
            <i :style="{ background: item.color }" />{{ item.label }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { QuestionFilled } from '@element-plus/icons-vue'

interface MetricDef {
  key: string
  label: string
  value: string
  intValue?: string
  tip: string
}

interface DonutItem {
  label: string
  color: string
  weight: number
}

interface TabConfig {
  sectionHeading: string
  section1: {
    metrics: MetricDef[]
    donutTitle: string
    donutItems: DonutItem[]
  }
  section2: {
    metrics: MetricDef[]
    donutTitle: string
    donutItems: DonutItem[]
  }
}

const moduleTabs = ['概况', '交易', '用户', '团购', '履约', '营销'] as const
type ModuleTab = (typeof moduleTabs)[number]

const TAB_CONFIGS: Record<ModuleTab, TabConfig> = {
  概况: {
    sectionHeading: '核心数据',
    section1: {
      metrics: [
        { key: 'totalIncome', label: '总收入', value: '0.00', intValue: '0', tip: '统计周期内团长自卖、帮卖与佣金总收入' },
        { key: 'totalOrderAmount', label: '总订单金额', value: '0.00', intValue: '0', tip: '统计周期内成功支付的订单总金额' },
        { key: 'totalOrderCount', label: '总订单数', value: '0', tip: '统计周期内成功支付的订单笔数' },
        { key: 'refundAmount', label: '退款金额', value: '0.00', intValue: '0', tip: '统计周期内已退款成功的金额' }
      ],
      donutTitle: '收入分析',
      donutItems: [
        { label: '自卖收入', color: '#2299EE', weight: 1 },
        { label: '帮卖收入', color: '#28C79B', weight: 1 },
        { label: '佣金收入', color: '#18D8D2', weight: 1 }
      ]
    },
    section2: {
      metrics: [
        { key: 'orderUsers', label: '总下单人数', value: '0', tip: '统计周期内成功下单的去重用户数' },
        { key: 'viewUsers', label: '总浏览人数', value: '0', tip: '统计周期内访问团购/店铺的去重人数' },
        { key: 'viewCount', label: '总浏览次数', value: '0', tip: '统计周期内团购/店铺总浏览次数' },
        { key: 'newOrderUsers', label: '下单新用户', value: '0', tip: '统计周期内首次下单的团员数' }
      ],
      donutTitle: '新老用户分析',
      donutItems: [
        { label: '新用户', color: '#2299EE', weight: 1 },
        { label: '老用户', color: '#28C79B', weight: 1 }
      ]
    }
  },
  交易: {
    sectionHeading: '交易数据',
    section1: {
      metrics: [
        { key: 'payAmount', label: '支付订单金额', value: '0.00', intValue: '0', tip: '统计周期内支付成功的订单实付总金额' },
        { key: 'payOrders', label: '支付订单数', value: '0', tip: '统计周期内完成支付的有效订单数' },
        { key: 'avgOrderPrice', label: '客单价', value: '0.00', intValue: '0', tip: '支付订单金额 / 支付订单人数' },
        { key: 'payConversion', label: '支付转化率', value: '0.00%', tip: '支付人数 / 浏览人数' }
      ],
      donutTitle: '交易渠道构成',
      donutItems: [
        { label: '团购成交', color: '#2299EE', weight: 4 },
        { label: '店铺成交', color: '#28C79B', weight: 3 },
        { label: '帮卖成交', color: '#F59E0B', weight: 3 }
      ]
    },
    section2: {
      metrics: [
        { key: 'refundOrders', label: '退款订单数', value: '0', tip: '统计周期内完成退款的订单笔数' },
        { key: 'refundMoney', label: '成功退款金额', value: '0.00', intValue: '0', tip: '统计周期内退还给团员的金额汇总' },
        { key: 'refundRate', label: '订单退款率', value: '0.00%', tip: '退款订单数 / 支付订单数' },
        { key: 'netGmv', label: '净交易额', value: '0.00', intValue: '0', tip: '支付订单金额减去成功退款金额' }
      ],
      donutTitle: '退款原因分布',
      donutItems: [
        { label: '团员取消', color: '#2299EE', weight: 5 },
        { label: '售后退款', color: '#28C79B', weight: 3 },
        { label: '缺货退款', color: '#18D8D2', weight: 2 }
      ]
    }
  },
  用户: {
    sectionHeading: '用户数据',
    section1: {
      metrics: [
        { key: 'newMembers', label: '新增团员数', value: '0', tip: '统计周期内新关注或首次下单的团员数' },
        { key: 'activeMembers', label: '活跃团员数', value: '0', tip: '统计周期内产生访问或下单行为的团员数' },
        { key: 'repeatBuyers', label: '复购团员数', value: '0', tip: '统计周期内下单2次及以上的团员数' },
        { key: 'memberRetention', label: '团员复购率', value: '0.00%', tip: '复购团员数 / 下单团员总数' }
      ],
      donutTitle: '新老客成交占比',
      donutItems: [
        { label: '新客成交', color: '#2299EE', weight: 4 },
        { label: '老客成交', color: '#28C79B', weight: 6 }
      ]
    },
    section2: {
      metrics: [
        { key: 'shareUsers', label: '分享裂变人数', value: '0', tip: '转发团购链接或海报的去重人数' },
        { key: 'groupJoinUsers', label: '进群转化人数', value: '0', tip: '通过团购入口加入社群的新增人数' },
        { key: 'vipUsers', label: '会员人数', value: '0', tip: '当前有效的团长店铺会员总数' },
        { key: 'avgFreq', label: '人均下单频次', value: '0.00', tip: '总订单数 / 下单去重人数' }
      ],
      donutTitle: '用户来源渠道',
      donutItems: [
        { label: '微信群分享', color: '#2299EE', weight: 5 },
        { label: '小程序搜索', color: '#28C79B', weight: 3 },
        { label: '朋友圈海报', color: '#18D8D2', weight: 2 }
      ]
    }
  },
  团购: {
    sectionHeading: '团购数据',
    section1: {
      metrics: [
        { key: 'liveGroups', label: '在售团购数', value: '2', tip: '当前处于进行中的团购活动数量' },
        { key: 'createdGroups', label: '新开团次数', value: '0', tip: '统计周期内新发布的团购活动数' },
        { key: 'avgGroupGmv', label: '团均成交额', value: '0.00', intValue: '0', tip: '统计周期内单个团购平均成交金额' },
        { key: 'activeGroupRate', label: '动销团购率', value: '0.00%', tip: '有成交的团购数 / 在售团购总数' }
      ],
      donutTitle: '团购类型分布',
      donutItems: [
        { label: '普通团购', color: '#2299EE', weight: 5 },
        { label: '帮卖团购', color: '#28C79B', weight: 3 },
        { label: '预售团购', color: '#18D8D2', weight: 2 }
      ]
    },
    section2: {
      metrics: [
        { key: 'onSaleGoods', label: '在售商品数', value: '5', tip: '当前店铺及商品库在售商品数' },
        { key: 'soldGoods', label: '动销商品数', value: '0', tip: '统计周期内产生支付订单的商品数' },
        { key: 'cartAdds', label: '商品加购次数', value: '0', tip: '团员将商品加入购物车的总次数' },
        { key: 'topGoodsRatio', label: '爆品成交占比', value: '0.00%', tip: 'Top3 商品成交额占总成交额比例' }
      ],
      donutTitle: '热销品类占比',
      donutItems: [
        { label: '时令鲜果', color: '#2299EE', weight: 4 },
        { label: '粮油日用', color: '#28C79B', weight: 4 },
        { label: '肉禽蛋奶', color: '#F59E0B', weight: 2 }
      ]
    }
  },
  履约: {
    sectionHeading: '履约数据',
    section1: {
      metrics: [
        { key: 'pendingShip', label: '待发货订单数', value: '0', tip: '已支付待揽收发货的订单数' },
        { key: 'shippedOrders', label: '已发货订单数', value: '0', tip: '统计周期内已完成发货的订单数' },
        { key: 'ship24hRate', label: '24h发货率', value: '0.00%', tip: '24小时内完成发货的订单占比' },
        { key: 'verifyRate', label: '自提核销率', value: '0.00%', tip: '已完成自提核销的订单占比' }
      ],
      donutTitle: '履约方式分布',
      donutItems: [
        { label: '快递发货', color: '#2299EE', weight: 5 },
        { label: '自提点核销', color: '#28C79B', weight: 3 },
        { label: '同城配送', color: '#18D8D2', weight: 2 }
      ]
    },
    section2: {
      metrics: [
        { key: 'signedOrders', label: '已签收订单数', value: '0', tip: '物流轨迹显示已签收的订单数' },
        { key: 'abnormalPkg', label: '异常包裹数', value: '0', tip: '停滞、破损或退回的异常包裹数' },
        { key: 'aftersaleCount', label: '售后工单数', value: '0', tip: '统计周期内发起的售后申请总数' },
        { key: 'aftersaleDoneRate', label: '售后完结率', value: '0.00%', tip: '已处理完成的售后工单占比' }
      ],
      donutTitle: '物流时效分布',
      donutItems: [
        { label: '当日达', color: '#2299EE', weight: 3 },
        { label: '次日达', color: '#28C79B', weight: 5 },
        { label: '隔日达', color: '#18D8D2', weight: 2 }
      ]
    }
  },
  营销: {
    sectionHeading: '营销数据',
    section1: {
      metrics: [
        { key: 'promoGmv', label: '活动引导成交额', value: '0.00', intValue: '0', tip: '通过满减、秒杀、优惠券引导产生的成交额' },
        { key: 'couponUsed', label: '优惠券核销数', value: '0', tip: '统计周期内实际抵扣使用的优惠券张数' },
        { key: 'seckillOrders', label: '秒杀订单数', value: '0', tip: '参与限时秒杀活动支付成功的订单数' },
        { key: 'promoRoi', label: '营销投入产出比', value: '0.00', tip: '活动引导成交额 / 营销补贴成本' }
      ],
      donutTitle: '营销工具贡献',
      donutItems: [
        { label: '满减优惠', color: '#2299EE', weight: 4 },
        { label: '限时秒杀', color: '#28C79B', weight: 4 },
        { label: '积分兑换', color: '#F59E0B', weight: 2 }
      ]
    },
    section2: {
      metrics: [
        { key: 'fissionNew', label: '裂变拉新人数', value: '0', tip: '由老团员分享活动带来的新注册人数' },
        { key: 'groupBuySuccess', label: '拼团成团数', value: '0', tip: '统计周期内达到成团条件的拼团数' },
        { key: 'vipPromoOrders', label: '会员专享订单', value: '0', tip: '使用会员专享价或会员券成交的订单数' },
        { key: 'couponRepeatRate', label: '券后复购率', value: '0.00%', tip: '核销优惠券后30日内再次下单的用户占比' }
      ],
      donutTitle: '促销参与人群',
      donutItems: [
        { label: '普通团员', color: '#2299EE', weight: 5 },
        { label: '会员团员', color: '#28C79B', weight: 3 },
        { label: '新注册团员', color: '#18D8D2', weight: 2 }
      ]
    }
  }
}

const activeModule = ref<ModuleTab>('概况')
const periodOptions = ['昨日', '今日', '日', '月', '自定义']
const activePeriod = ref('今日')
const singleDay = ref('2026-12-22')
const selectedMonth = ref('2026-12')
const customDateRange = ref<string[]>(['2026-12-16', '2026-12-22'])
const updatedAt = ref('2026-12-22 19:31:47')

const currentTabConfig = computed(() => TAB_CONFIGS[activeModule.value])
const activeMetric1 = ref('totalIncome')
const activeMetric2 = ref('orderUsers')

function switchModule(m: ModuleTab) {
  activeModule.value = m
  activeMetric1.value = TAB_CONFIGS[m].section1.metrics[0].key
  activeMetric2.value = TAB_CONFIGS[m].section2.metrics[0].key
}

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

function formatMetricVal(item: MetricDef) {
  if (isZeroIntPeriod.value && item.intValue != null) return item.intValue
  return item.value
}

const currentMetric1Label = computed(
  () => currentTabConfig.value.section1.metrics.find(m => m.key === activeMetric1.value)?.label || currentTabConfig.value.section1.metrics[0].label
)
const currentMetric2Label = computed(
  () => currentTabConfig.value.section2.metrics.find(m => m.key === activeMetric2.value)?.label || currentTabConfig.value.section2.metrics[0].label
)

function donutSegments(items: DonutItem[]) {
  const circumference = 2 * Math.PI * 72
  const gap = 3
  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0) || 1
  let offset = 0
  return items.map(item => {
    const len = Math.max(4, (circumference * item.weight) / totalWeight - gap)
    const seg = {
      color: item.color,
      dashArray: `${len.toFixed(1)} ${(circumference - len).toFixed(1)}`,
      dashOffset: (-offset).toFixed(1)
    }
    offset += (circumference * item.weight) / totalWeight
    return seg
  })
}

function refreshData() {
  const now = new Date()
  updatedAt.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`
  ElMessage.success(`${activeModule.value}数据已刷新`)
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
