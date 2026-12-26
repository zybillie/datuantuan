<template>
  <div class="dc-page">
    <!-- 顶部 6 个业务模块页签 -->
    <div class="dc-tabs-card">
      <div class="dc-tabs-row">
        <button
          v-for="m in moduleTabs"
          :key="m.key"
          type="button"
          class="dc-tab-item"
          :class="{ active: activeModule === m.key }"
          @click="switchModule(m.key)"
        >
          {{ m.label }}
        </button>
      </div>

      <!-- 概况 Tab 头部条（与原站 overview 对齐） -->
      <div v-if="activeModule === 'overview'" class="dc-sub-bar">
        <div class="core-left">
          <span class="core-accent" />
          <span class="core-title">核心数据</span>
          <template v-if="overviewPeriod === '今日'">
            <span class="core-meta">更新时间：{{ updatedAt }}</span>
            <button type="button" class="refresh-btn" @click="refreshData">刷新</button>
          </template>
          <template v-else>
            <span class="core-meta">当前统计数据时间：{{ overviewRangeText }}</span>
          </template>
        </div>
        <div class="core-right">
          <button
            v-for="p in ['昨日', '今日', '日', '月', '自定义']"
            :key="p"
            type="button"
            class="period-btn"
            :class="{ active: overviewPeriod === p }"
            @click="overviewPeriod = p"
          >
            {{ p }}
          </button>
          <el-date-picker
            v-if="overviewPeriod === '日'"
            v-model="singleDay"
            type="date"
            size="small"
            value-format="YYYY-MM-DD"
            style="width: 140px"
          />
          <el-date-picker
            v-else-if="overviewPeriod === '月'"
            v-model="selectedMonth"
            type="month"
            size="small"
            value-format="YYYY-MM"
            style="width: 140px"
          />
          <el-date-picker
            v-else-if="overviewPeriod === '自定义'"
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

      <!-- 交易 / 营销 Tab 顶部时间栏（日 / 月 / 自定义 + 日期） -->
      <div v-else-if="activeModule === 'business' || activeModule === 'marketing'" class="dc-sub-bar">
        <div class="core-left">
          <span class="core-meta">当前统计数据时间：{{ standardRangeText }}</span>
        </div>
        <div class="core-right">
          <button
            v-for="p in ['日', '月', '自定义']"
            :key="p"
            type="button"
            class="period-btn"
            :class="{ active: stdPeriod === p }"
            @click="stdPeriod = p"
          >
            {{ p }}
          </button>
          <el-date-picker
            v-if="stdPeriod === '日'"
            v-model="singleDay"
            type="date"
            size="small"
            value-format="YYYY-MM-DD"
            style="width: 145px"
          />
          <el-date-picker
            v-else-if="stdPeriod === '月'"
            v-model="selectedMonth"
            type="month"
            size="small"
            value-format="YYYY-MM"
            style="width: 145px"
          />
          <el-date-picker
            v-else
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

      <!-- 用户 Tab 顶部时间栏（用户画像切换为 累计/昨天/近7天/近30天） -->
      <div v-else-if="activeModule === 'customer'" class="dc-sub-bar">
        <template v-if="customerSubTab === '用户画像'">
          <div class="core-left">
            <span class="core-meta">当前统计数据时间：{{ portraitRangeText }}</span>
          </div>
          <div class="core-right">
            <button
              v-for="p in ['累计', '昨天', '近7天', '近30天']"
              :key="p"
              type="button"
              class="period-btn"
              :class="{ active: portraitPeriod === p }"
              @click="portraitPeriod = p"
            >
              {{ p }}
            </button>
          </div>
        </template>
        <template v-else>
          <div class="core-left">
            <span class="core-meta">当前统计数据时间：{{ standardRangeText }}</span>
          </div>
          <div class="core-right">
            <button
              v-for="p in ['日', '月', '自定义']"
              :key="p"
              type="button"
              class="period-btn"
              :class="{ active: stdPeriod === p }"
              @click="stdPeriod = p"
            >
              {{ p }}
            </button>
            <el-date-picker
              v-if="stdPeriod === '日'"
              v-model="singleDay"
              type="date"
              size="small"
              value-format="YYYY-MM-DD"
              style="width: 145px"
            />
            <el-date-picker
              v-else-if="stdPeriod === '月'"
              v-model="selectedMonth"
              type="month"
              size="small"
              value-format="YYYY-MM"
              style="width: 145px"
            />
            <el-date-picker
              v-else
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
        </template>
      </div>

      <!-- 团购 Tab 顶部时间栏（日 / 月 / 今日 + 日期） -->
      <div v-else-if="activeModule === 'goods'" class="dc-sub-bar">
        <div class="core-left">
          <span class="core-meta">当前统计数据时间：{{ goodsRangeText }}</span>
        </div>
        <div class="core-right">
          <button
            v-for="p in ['日', '月', '今日']"
            :key="p"
            type="button"
            class="period-btn"
            :class="{ active: goodsPeriod === p }"
            @click="goodsPeriod = p"
          >
            {{ p }}
          </button>
          <el-date-picker
            v-if="goodsPeriod === '月'"
            v-model="selectedMonth"
            type="month"
            size="small"
            value-format="YYYY-MM"
            style="width: 145px"
          />
          <el-date-picker
            v-else
            v-model="singleDay"
            type="date"
            size="small"
            value-format="YYYY-MM-DD"
            style="width: 145px"
          />
        </div>
      </div>
    </div>

    <!-- ==================== 1. 概况 Tab ==================== -->
    <template v-if="activeModule === 'overview'">
      <div class="dc-panel">
        <div class="dc-panel-left">
          <div class="metric-row">
            <div
              v-for="item in overviewSection1Metrics"
              :key="item.key"
              class="metric-card"
              :class="{ active: overviewMetric1 === item.key }"
              @click="overviewMetric1 = item.key"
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
            <span>{{ overviewSection1Metrics.find(m => m.key === overviewMetric1)?.label }}</span>
          </div>

          <div class="line-chart-wrap">
            <svg viewBox="0 0 760 220" class="line-chart-svg">
              <g v-for="(tick, idx) in ['1', '0.8', '0.6', '0.4', '0.2', '0']" :key="tick">
                <text x="34" :y="20 + idx * 34" text-anchor="end" fill="#8c8c8c" font-size="11">{{ tick }}</text>
                <line x1="46" :y1="16 + idx * 34" x2="740" :y2="16 + idx * 34" stroke="#f0f2f5" stroke-width="1" />
              </g>
              <line x1="46" y1="186" x2="740" y2="186" stroke="var(--el-color-primary)" stroke-width="1.8" />
              <g v-for="(x, idx) in hourlyTicks" :key="x">
                <circle :cx="46 + idx * 86.75" cy="186" r="2.5" fill="#fff" stroke="var(--el-color-primary)" stroke-width="1.5" />
                <text :x="46 + idx * 86.75" y="206" text-anchor="middle" fill="#8c8c8c" font-size="11">{{ x }}</text>
              </g>
            </svg>
          </div>
        </div>

        <div class="dc-panel-right">
          <div class="donut-title">收入分析</div>
          <svg viewBox="0 0 220 220" class="donut-svg">
            <circle cx="110" cy="110" r="76" fill="none" stroke="#1f77b4" stroke-width="34" stroke-dasharray="159.17 318.35" stroke-dashoffset="0" transform="rotate(-90 110 110)" />
            <circle cx="110" cy="110" r="76" fill="none" stroke="#19a974" stroke-width="34" stroke-dasharray="159.17 318.35" stroke-dashoffset="-159.17" transform="rotate(-90 110 110)" />
            <circle cx="110" cy="110" r="76" fill="none" stroke="#16b3ac" stroke-width="34" stroke-dasharray="159.17 318.35" stroke-dashoffset="-318.34" transform="rotate(-90 110 110)" />
            <circle cx="110" cy="110" r="59" fill="#fff" />
          </svg>
          <div class="donut-legend">
            <span class="donut-legend-item"><i style="background: #1f77b4" />自卖收入</span>
            <span class="donut-legend-item"><i style="background: #19a974" />帮卖收入</span>
            <span class="donut-legend-item"><i style="background: #16b3ac" />佣金收入</span>
          </div>
        </div>
      </div>

      <div class="dc-panel">
        <div class="dc-panel-left">
          <div class="metric-row">
            <div
              v-for="item in overviewSection2Metrics"
              :key="item.key"
              class="metric-card"
              :class="{ active: overviewMetric2 === item.key }"
              @click="overviewMetric2 = item.key"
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
            <span>{{ overviewSection2Metrics.find(m => m.key === overviewMetric2)?.label }}</span>
          </div>

          <div class="line-chart-wrap">
            <svg viewBox="0 0 760 220" class="line-chart-svg">
              <g v-for="(tick, idx) in ['1', '0.8', '0.6', '0.4', '0.2', '0']" :key="tick">
                <text x="34" :y="20 + idx * 34" text-anchor="end" fill="#8c8c8c" font-size="11">{{ tick }}</text>
                <line x1="46" :y1="16 + idx * 34" x2="740" :y2="16 + idx * 34" stroke="#f0f2f5" stroke-width="1" />
              </g>
              <line x1="46" y1="186" x2="740" y2="186" stroke="var(--el-color-primary)" stroke-width="1.8" />
              <g v-for="(x, idx) in hourlyTicks" :key="x">
                <circle :cx="46 + idx * 86.75" cy="186" r="2.5" fill="#fff" stroke="var(--el-color-primary)" stroke-width="1.5" />
                <text :x="46 + idx * 86.75" y="206" text-anchor="middle" fill="#8c8c8c" font-size="11">{{ x }}</text>
              </g>
            </svg>
          </div>
        </div>

        <div class="dc-panel-right">
          <div class="donut-title">新老用户分析</div>
          <svg viewBox="0 0 220 220" class="donut-svg">
            <circle cx="110" cy="110" r="76" fill="none" stroke="#1f77b4" stroke-width="34" stroke-dasharray="238.76 238.76" stroke-dashoffset="0" transform="rotate(-90 110 110)" />
            <circle cx="110" cy="110" r="76" fill="none" stroke="#19a974" stroke-width="34" stroke-dasharray="238.76 238.76" stroke-dashoffset="-238.76" transform="rotate(-90 110 110)" />
            <circle cx="110" cy="110" r="59" fill="#fff" />
          </svg>
          <div class="donut-legend">
            <span class="donut-legend-item"><i style="background: #1f77b4" />新用户</span>
            <span class="donut-legend-item"><i style="background: #19a974" />老用户</span>
          </div>
        </div>
      </div>
    </template>

    <!-- ==================== 2. 交易 Tab ==================== -->
    <div v-else-if="activeModule === 'business'" class="dc-card-full">
      <div class="subtab-group">
        <button
          v-for="st in businessSubTabs"
          :key="st"
          type="button"
          class="subtab-btn"
          :class="{ active: businessSubTab === st }"
          @click="selectBusinessSubTab(st)"
        >
          {{ st }}
        </button>
      </div>

      <!-- 退款原因 6 列表格（严格对齐 03_dc_business_退款原因.png） -->
      <template v-if="businessSubTab === '退款原因'">
        <el-table :data="refundReasons" border class="dc-table">
          <el-table-column prop="rank" label="排名" width="80" />
          <el-table-column prop="reason" label="退款原因" min-width="240" />
          <el-table-column prop="refundAmount" label="退款金额（元）" sortable min-width="150" />
          <el-table-column prop="refundAmountRatio" label="退款金额占比" min-width="140" />
          <el-table-column prop="refundOrders" label="退款订单数" min-width="130" />
          <el-table-column prop="refundOrdersRatio" label="退款订单数占比" min-width="140" />
        </el-table>
      </template>

      <!-- 订单数据 / 收入数据 / 支出数据 / 自提点数据：指标卡 + 7日折线图 -->
      <template v-else>
        <div class="metric-strip">
          <div
            v-for="m in currentBusinessMetrics"
            :key="m.key"
            class="metric-card"
            :class="{ active: businessActiveMetric === m.key }"
            @click="businessActiveMetric = m.key"
          >
            <div class="metric-label">
              <span>{{ m.label }}</span>
              <el-tooltip :content="m.tip" placement="top">
                <el-icon class="metric-q"><QuestionFilled /></el-icon>
              </el-tooltip>
            </div>
            <div class="metric-value">{{ m.value }}</div>
            <div v-if="m.sub" class="metric-sub">{{ m.sub }}</div>
          </div>
        </div>

        <div class="chart-legend">
          <span class="legend-square" />
          <span>{{ currentBusinessMetricObj?.label }}</span>
        </div>

        <div class="line-chart-wrap">
          <svg viewBox="0 0 1120 300" class="line-chart-svg">
            <g v-for="(tick, idx) in buildYTicks(currentBusinessMetricObj?.series || [0,0,0,0,0,0,0])" :key="idx">
              <text x="48" :y="24 + idx * 58" text-anchor="end" fill="#8c8c8c" font-size="11">{{ tick }}</text>
              <line x1="60" :y1="20 + idx * 58" x2="1080" :y2="20 + idx * 58" stroke="#f0f2f5" stroke-width="1" />
            </g>
            <path :d="buildSeriesPath(currentBusinessMetricObj?.series || [0,0,0,0,0,0,0], 1120, 252, 60, 1080, 20)" fill="none" stroke="var(--el-color-primary)" stroke-width="2" />
            <g v-for="(pt, idx) in buildSeriesPoints(currentBusinessMetricObj?.series || [0,0,0,0,0,0,0], 252, 60, 1080, 20)" :key="idx">
              <circle :cx="pt.x" :cy="pt.y" r="3" fill="#fff" stroke="var(--el-color-primary)" stroke-width="1.8" />
              <text :x="pt.x" y="278" text-anchor="middle" fill="#8c8c8c" font-size="11">{{ weekDates[idx] }}</text>
            </g>
          </svg>
        </div>
      </template>
    </div>

    <!-- ==================== 3. 用户 Tab ==================== -->
    <template v-else-if="activeModule === 'customer'">
      <div class="dc-card-full">
        <div class="subtab-group">
          <button
            v-for="st in customerSubTabs"
            :key="st"
            type="button"
            class="subtab-btn"
            :class="{ active: customerSubTab === st }"
            @click="selectCustomerSubTab(st)"
          >
            {{ st }}
          </button>
        </div>

        <!-- 用户画像：性别分布 + 年龄分布（严格对齐 03_dc_customer_用户画像.png） -->
        <template v-if="customerSubTab === '用户画像'">
          <div class="portrait-block">
            <div class="portrait-title">性别分布</div>
            <div class="portrait-grid">
              <div class="portrait-chart">
                <svg viewBox="0 0 200 200" class="portrait-donut">
                  <circle cx="100" cy="100" r="68" fill="none" stroke="#1890ff" stroke-width="34" />
                  <circle cx="100" cy="100" r="51" fill="#fff" />
                </svg>
                <div class="portrait-legend">
                  <span><i style="background: #1890ff" />男</span>
                  <span><i style="background: #19a974" />女</span>
                  <span><i style="background: #f97316" />未知</span>
                </div>
              </div>
              <el-table :data="genderRows" border class="dc-table">
                <el-table-column prop="label" label="性别" min-width="90" />
                <el-table-column prop="count" label="用户人数(人)" min-width="110" />
                <el-table-column prop="countRatio" label="用户人数占比" min-width="110" />
                <el-table-column prop="amount" label="消费总额" min-width="110" />
                <el-table-column prop="amountRatio" label="消费总额占比" min-width="110" />
              </el-table>
            </div>
          </div>

          <div class="portrait-block portrait-block-sep">
            <div class="portrait-title">年龄分布</div>
            <div class="portrait-grid">
              <div class="portrait-chart">
                <svg viewBox="0 0 200 200" class="portrait-donut">
                  <circle cx="100" cy="100" r="68" fill="none" stroke="#a855a7" stroke-width="34" />
                  <circle cx="100" cy="100" r="51" fill="#fff" />
                </svg>
                <div class="portrait-legend">
                  <span><i style="background: #1890ff" />19岁及以下</span>
                  <span><i style="background: #19a974" />20~29岁</span>
                  <span><i style="background: #f97316" />30~39岁</span>
                  <span><i style="background: #eab308" />40~49岁</span>
                  <span><i style="background: #ec4899" />50岁以上</span>
                  <span><i style="background: #a855a7" />未知</span>
                </div>
              </div>
              <el-table :data="ageRows" border class="dc-table">
                <el-table-column prop="label" label="年龄" min-width="100" />
                <el-table-column prop="count" label="用户人数(人)" min-width="110" />
                <el-table-column prop="countRatio" label="用户人数占比" min-width="110" />
                <el-table-column prop="amount" label="消费总额" min-width="110" />
                <el-table-column prop="amountRatio" label="消费总额占比" min-width="110" />
              </el-table>
            </div>
          </div>
        </template>

        <!-- 下单用户 / 用户行为 / 用户分析 / 用户属性 -->
        <template v-else>
          <div class="metric-strip">
            <div
              v-for="m in currentCustomerMetrics"
              :key="m.key"
              class="metric-card"
              :class="{ active: customerActiveMetric === m.key }"
              @click="customerActiveMetric = m.key"
            >
              <div class="metric-label">
                <span>{{ m.label }}</span>
                <el-tooltip :content="m.tip" placement="top">
                  <el-icon class="metric-q"><QuestionFilled /></el-icon>
                </el-tooltip>
              </div>
              <div class="metric-value">{{ m.value }}</div>
              <div v-if="m.sub" class="metric-sub">{{ m.sub }}</div>
            </div>
          </div>

          <div class="chart-legend">
            <span class="legend-square" />
            <span>{{ currentCustomerMetricObj?.label }}</span>
          </div>

          <div class="line-chart-wrap">
            <svg viewBox="0 0 1120 300" class="line-chart-svg">
              <g v-for="(tick, idx) in buildYTicks(currentCustomerMetricObj?.series || [0,0,0,0,0,0,0])" :key="idx">
                <text x="48" :y="24 + idx * 58" text-anchor="end" fill="#8c8c8c" font-size="11">{{ tick }}</text>
                <line x1="60" :y1="20 + idx * 58" x2="1080" :y2="20 + idx * 58" stroke="#f0f2f5" stroke-width="1" />
              </g>
              <path :d="buildSeriesPath(currentCustomerMetricObj?.series || [0,0,0,0,0,0,0], 1120, 252, 60, 1080, 20)" fill="none" stroke="var(--el-color-primary)" stroke-width="2" />
              <g v-for="(pt, idx) in buildSeriesPoints(currentCustomerMetricObj?.series || [0,0,0,0,0,0,0], 252, 60, 1080, 20)" :key="idx">
                <circle :cx="pt.x" :cy="pt.y" r="3" fill="#fff" stroke="var(--el-color-primary)" stroke-width="1.8" />
                <text :x="pt.x" y="278" text-anchor="middle" fill="#8c8c8c" font-size="11">{{ weekDates[idx] }}</text>
              </g>
            </svg>
          </div>
        </template>
      </div>
    </template>

    <!-- ==================== 4. 团购 Tab ==================== -->
    <div v-else-if="activeModule === 'goods'" class="dc-card-full">
      <div class="goods-toolbar">
        <div class="subtab-group" style="margin-bottom: 0">
          <button
            v-for="st in ['团购数据', '商品数据']"
            :key="st"
            type="button"
            class="subtab-btn"
            :class="{ active: goodsSubTab === st }"
            @click="goodsSubTab = st"
          >
            {{ st }}
          </button>
        </div>

        <div v-if="goodsSubTab === '商品数据'" class="goods-search">
          <el-input
            v-model="goodsKeyword"
            placeholder="请输入商品名称关键词"
            clearable
            style="width: 240px"
            @keyup.enter="appliedGoodsKeyword = goodsKeyword.trim()"
          />
          <el-button type="primary" @click="appliedGoodsKeyword = goodsKeyword.trim()">查询</el-button>
        </div>
      </div>

      <!-- 团购数据 8 列表格（严格对齐 03_dc_tab_3_团购.png） -->
      <template v-if="goodsSubTab === '团购数据'">
        <el-table :data="groupDataRows" border class="dc-table">
          <el-table-column label="团购名称" min-width="220">
            <template #default="{ row }">
              <div class="thumb-cell">
                <div class="thumb-box">{{ row.thumbText }}</div>
                <span>{{ row.name }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="views" label="浏览人数" sortable width="115" />
          <el-table-column prop="joiners" label="跟团人数" sortable width="115" />
          <el-table-column prop="conversion" label="下单转化率" width="115" />
          <el-table-column prop="payAmountText" label="支付金额" sortable width="115" />
          <el-table-column prop="orderCount" label="订单数" sortable width="105" />
          <el-table-column prop="refundAmountText" label="退款金额" sortable width="115" />
          <el-table-column label="操作" width="100">
            <template #default>
              <button type="button" class="blue-link-btn" @click="router.push('/groups')">查看详情</button>
            </template>
          </el-table-column>
        </el-table>
        <div class="table-count-footer">共有 {{ groupDataRows.length }} 条</div>
      </template>

      <!-- 商品数据 4 列表格（严格对齐 03_dc_goods_商品数据.png） -->
      <template v-else>
        <el-table :data="filteredGoodsRows" border class="dc-table" empty-text="暂无数据">
          <el-table-column label="商品名称" min-width="320">
            <template #default="{ row }">
              <div class="thumb-cell">
                <div class="thumb-box">{{ row.thumbText }}</div>
                <span>{{ row.name }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="sales" label="销量" sortable min-width="140" />
          <el-table-column prop="payAmount" label="支付金额(元)" sortable min-width="160" />
          <el-table-column prop="refundAmount" label="退款金额(元)" sortable min-width="160" />
        </el-table>
        <div class="table-count-footer">共有 {{ filteredGoodsRows.length }} 条</div>
      </template>
    </div>

    <!-- ==================== 5. 履约 Tab ==================== -->
    <div v-else-if="activeModule === 'fulfill'" class="dc-card-full">
      <div class="fulfill-head">
        <span class="fulfill-title">履约数据</span>
        <button type="button" class="guide-link-btn" @click="fulfillGuideVisible = true">提升指南</button>
      </div>
      <div class="fulfill-date-row">
        <span class="core-meta">当前统计数据时间:</span>
        <el-date-picker
          v-model="fulfillMonth"
          type="month"
          size="small"
          value-format="YYYY-MM"
          :clearable="false"
          style="width: 170px"
        />
      </div>

      <div class="fulfill-section-title">快递订单</div>
      <div class="fulfill-box">
        <div class="fulfill-stat">
          <div class="fulfill-stat-label">
            待发货订单数
            <el-tooltip content="当前周期内待发货的快递订单数" placement="top">
              <el-icon class="metric-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="fulfill-stat-val">
            <span>2</span>
            <button type="button" class="blue-link-btn" @click="router.push('/orders/order_list')">去发货</button>
          </div>
        </div>
        <div class="fulfill-stat">
          <div class="fulfill-stat-label">
            订单发货率
            <el-tooltip content="已发货订单占应发货订单的比例" placement="top">
              <el-icon class="metric-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="fulfill-stat-val">
            <span>0%</span>
            <button type="button" class="warn-link-btn" @click="fulfillGuideVisible = true">较低 &gt;</button>
          </div>
        </div>
        <div class="fulfill-stat">
          <div class="fulfill-stat-label">
            待收货订单数
            <el-tooltip content="已发货但团员尚未确认收货的快递订单数" placement="top">
              <el-icon class="metric-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="fulfill-stat-val"><span>0</span></div>
        </div>
        <div class="fulfill-stat">
          <div class="fulfill-stat-label">
            订单收货率
            <el-tooltip content="已确认收货订单占已发货订单的比例" placement="top">
              <el-icon class="metric-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="fulfill-stat-val"><span>0%</span></div>
        </div>
      </div>

      <div class="fulfill-section-title">同城配送/顾客自提/无需物流订单</div>
      <div class="fulfill-box">
        <div class="fulfill-stat">
          <div class="fulfill-stat-label">
            待收货订单数
            <el-tooltip content="同城配送、顾客自提、无需物流订单中待确认收货的数量" placement="top">
              <el-icon class="metric-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="fulfill-stat-val"><span>0</span></div>
        </div>
        <div class="fulfill-stat">
          <div class="fulfill-stat-label">
            订单收货率
            <el-tooltip content="同城配送、顾客自提、无需物流订单的确认收货比例" placement="top">
              <el-icon class="metric-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="fulfill-stat-val"><span>0%</span></div>
        </div>
      </div>
    </div>

    <!-- ==================== 6. 营销 Tab ==================== -->
    <template v-else-if="activeModule === 'marketing'">
      <div class="dc-panel">
        <div class="dc-panel-left">
          <div class="mkt-spend-label">
            <span>营销活动支出</span>
            <el-tooltip content="统计周期内各类营销优惠活动产生的总支出金额" placement="top">
              <el-icon class="metric-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="mkt-spend-val">0</div>

          <div class="line-chart-wrap">
            <svg viewBox="0 0 760 220" class="line-chart-svg">
              <g v-for="(tick, idx) in ['1', '0.8', '0.6', '0.4', '0.2', '0']" :key="tick">
                <text x="34" :y="20 + idx * 34" text-anchor="end" fill="#8c8c8c" font-size="11">{{ tick }}</text>
                <line x1="46" :y1="16 + idx * 34" x2="740" :y2="16 + idx * 34" stroke="#f0f2f5" stroke-width="1" />
              </g>
              <line x1="46" y1="186" x2="740" y2="186" stroke="var(--el-color-primary)" stroke-width="1.8" />
              <g v-for="(d, idx) in weekDates" :key="d">
                <circle :cx="46 + idx * 115.6" cy="186" r="2.5" fill="#fff" stroke="var(--el-color-primary)" stroke-width="1.5" />
                <text :x="46 + idx * 115.6" y="206" text-anchor="middle" fill="#8c8c8c" font-size="11">{{ d }}</text>
              </g>
            </svg>
          </div>
        </div>

        <div class="dc-panel-right">
          <div class="donut-title mkt-donut-title">会员折扣/满减优惠/积分优惠/转盘优惠/助力优惠/新人首单优惠/多件多折支出</div>
          <svg viewBox="0 0 220 220" class="donut-svg">
            <circle v-for="(seg, idx) in marketingDonutSegments" :key="seg.label" cx="110" cy="110" r="76" fill="none" :stroke="seg.color" stroke-width="34" :stroke-dasharray="`${68.2} ${477.52 - 68.2}`" :stroke-dashoffset="`${-idx * 68.2}`" transform="rotate(-90 110 110)" />
            <circle cx="110" cy="110" r="59" fill="#fff" />
          </svg>
          <div class="donut-legend mkt-donut-legend">
            <span v-for="seg in marketingDonutSegments" :key="seg.label" class="donut-legend-item">
              <i :style="{ background: seg.color }" />{{ seg.label }}
            </span>
          </div>
        </div>
      </div>

      <div class="dc-card-full">
        <div class="mkt-strip-wrap">
          <div ref="mktStripRef" class="mkt-metric-strip">
            <div
              v-for="m in marketingMetrics"
              :key="m.key"
              class="metric-card mkt-card-item"
              :class="{ active: marketingActiveMetric === m.key }"
              @click="marketingActiveMetric = m.key"
            >
              <div class="metric-label">
                <span>{{ m.label }}</span>
                <el-tooltip :content="m.tip" placement="top">
                  <el-icon class="metric-q"><QuestionFilled /></el-icon>
                </el-tooltip>
              </div>
              <div class="metric-value">{{ m.value }}</div>
            </div>
          </div>
          <button type="button" class="strip-scroll-btn" @click="scrollMarketingStrip">&gt;</button>
        </div>

        <div class="chart-legend">
          <span class="legend-square" />
          <span>{{ marketingMetrics.find(m => m.key === marketingActiveMetric)?.label }}</span>
        </div>

        <div class="line-chart-wrap">
          <svg viewBox="0 0 1120 220" class="line-chart-svg">
            <g v-for="(tick, idx) in ['1', '0.8', '0.6', '0.4', '0.2', '0']" :key="tick">
              <text x="38" :y="20 + idx * 34" text-anchor="end" fill="#8c8c8c" font-size="11">{{ tick }}</text>
              <line x1="50" :y1="16 + idx * 34" x2="1080" :y2="16 + idx * 34" stroke="#f0f2f5" stroke-width="1" />
            </g>
            <line x1="50" y1="186" x2="1080" y2="186" stroke="var(--el-color-primary)" stroke-width="1.8" />
            <g v-for="(d, idx) in weekDates" :key="d">
              <circle :cx="50 + idx * 171.6" cy="186" r="2.5" fill="#fff" stroke="var(--el-color-primary)" stroke-width="1.5" />
              <text :x="50 + idx * 171.6" y="206" text-anchor="middle" fill="#8c8c8c" font-size="11">{{ d }}</text>
            </g>
          </svg>
        </div>
      </div>
    </template>

    <!-- 履约信誉提升指南弹窗（严格对齐 03_dc_tab_4_履约 文案） -->
    <el-dialog v-model="fulfillGuideVisible" title="履约信誉提升指南" width="580px">
      <div class="guide-dialog-body">
        <p class="guide-intro">提高订单发货率和收货率，可以有效建立团长履约信誉，在参与官方活动、资金提现保障等方面更有优势哦~</p>
        <h4>开团环节</h4>
        <p>请根据实际经营选择正确的物流配送方式</p>
        <ul>
          <li>快递：需及时上传物流单号</li>
          <li>同城配送：团长自行配货，需引导团员及时收货</li>
          <li>顾客自提：团员自行取货，需引导团员及时收货</li>
          <li>无需物流：适合虚拟类商品，需引导用户及时收货</li>
        </ul>
        <h4>引导团员确认收货</h4>
        <p>方式1：打开大团团，在“我购买的订单”中，操作“确认收货”</p>
        <p>方式2：团员有待收货订单时，打开大团团会有弹窗提示，在弹窗中勾选商品，选择“已收到货”并提交</p>
        <p>方式3：团长操作商品核销后，会通过大团团公众号向团员发送“订单完成通知”，引导团员搜索关注“大团团服务”或“大团团+”公众号，收到消息后及时点击“确认收货”</p>
        <p>方式4：同城配送/顾客自提/无需物流类型的订单，团员取货时，通过扫团长的活动核销码核销订单，即完成确认收货</p>
      </div>
      <template #footer>
        <el-button type="primary" @click="fulfillGuideVisible = false">知道了</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { QuestionFilled } from '@element-plus/icons-vue'
import { fetchStatsOverview } from '@/api/dtt/realApi'
import { fenToYuanText } from '@/api/dtt/money'
import { chinaDateRangeDaysAgo, chinaLastNDates, chinaMonthDateRange, formatChinaDate, formatChinaDateTime, formatChinaMonth } from '@/utils/dttFormat'

type ModuleKey = 'overview' | 'business' | 'customer' | 'goods' | 'fulfill' | 'marketing'

interface MetricCard {
  key: string
  label: string
  value: string
  tip: string
  sub?: string
  series?: number[]
}

const route = useRoute()
const router = useRouter()

const moduleTabs: Array<{ key: ModuleKey; label: string }> = [
  { key: 'overview', label: '概况' },
  { key: 'business', label: '交易' },
  { key: 'customer', label: '用户' },
  { key: 'goods', label: '团购' },
  { key: 'fulfill', label: '履约' },
  { key: 'marketing', label: '营销' }
]

const validKeys = new Set<ModuleKey>(['overview', 'business', 'customer', 'goods', 'fulfill', 'marketing'])

function parseQueryModule(): ModuleKey {
  const q = String(route.query.dataType || 'overview') as ModuleKey
  return validKeys.has(q) ? q : 'overview'
}

const activeModule = ref<ModuleKey>(parseQueryModule())

watch(
  () => route.query.dataType,
  () => {
    activeModule.value = parseQueryModule()
  }
)

function switchModule(key: ModuleKey) {
  activeModule.value = key
  router.replace({ path: route.path, query: { ...route.query, dataType: key } })
}

// 通用时间状态
const updatedAt = ref(formatChinaDateTime())
const overviewPeriod = ref('今日')
const stdPeriod = ref('日')
const goodsPeriod = ref('日')
const portraitPeriod = ref('累计')
const singleDay = ref(chinaDateRangeDaysAgo(1)[0])
const selectedMonth = ref(formatChinaMonth())
const fulfillMonth = ref(formatChinaMonth())
const customDateRange = ref<string[]>(chinaDateRangeDaysAgo(6))

function fallbackCustomRange(): [string, string] {
  const fallback = chinaDateRangeDaysAgo(6)
  return [customDateRange.value[0] || fallback[0], customDateRange.value[1] || fallback[1]]
}

const overviewRangeText = computed(() => {
  if (overviewPeriod.value === '昨日') {
    const [d] = chinaDateRangeDaysAgo(1)
    return `${d} ~ ${d}`
  }
  if (overviewPeriod.value === '今日') {
    const d = formatChinaDate()
    return `${d} ~ ${d}`
  }
  if (overviewPeriod.value === '日') return `${singleDay.value} ~ ${singleDay.value}`
  if (overviewPeriod.value === '月') {
    const [start, end] = chinaMonthDateRange(selectedMonth.value)
    return `${start} ~ ${end}`
  }
  const [start, end] = fallbackCustomRange()
  return `${start} ~ ${end}`
})

const standardRangeText = computed(() => {
  if (stdPeriod.value === '日') return `${singleDay.value} ~ ${singleDay.value}`
  if (stdPeriod.value === '月') {
    const [start, end] = chinaMonthDateRange(selectedMonth.value)
    return `${start} ~ ${end}`
  }
  const [start, end] = fallbackCustomRange()
  return `${start} ~ ${end}`
})

const goodsRangeText = computed(() => {
  if (goodsPeriod.value === '今日') {
    const d = formatChinaDate()
    return `${d} ~ ${d}`
  }
  if (goodsPeriod.value === '月') {
    const [start, end] = chinaMonthDateRange(selectedMonth.value)
    return `${start} ~ ${end}`
  }
  return `${singleDay.value} ~ ${singleDay.value}`
})

const portraitRangeText = computed(() => {
  if (portraitPeriod.value === '累计') return '从首次开团截至昨日'
  if (portraitPeriod.value === '昨天') {
    const [d] = chinaDateRangeDaysAgo(1)
    return `${d} ~ ${d}`
  }
  if (portraitPeriod.value === '近7天') {
    const [start, end] = chinaDateRangeDaysAgo(6)
    return `${start} ~ ${end}`
  }
  const [start, end] = chinaDateRangeDaysAgo(29)
  return `${start} ~ ${end}`
})

function resolveOverviewRange(): { startDate?: string; endDate?: string } {
  if (overviewPeriod.value === '今日') {
    const d = formatChinaDate()
    return { startDate: d, endDate: d }
  }
  if (overviewPeriod.value === '昨日') {
    const [d] = chinaDateRangeDaysAgo(1)
    return { startDate: d, endDate: d }
  }
  if (overviewPeriod.value === '日') return { startDate: singleDay.value, endDate: singleDay.value }
  if (overviewPeriod.value === '月') {
    const [startDate, endDate] = chinaMonthDateRange(selectedMonth.value)
    return { startDate, endDate }
  }
  return { startDate: customDateRange.value[0], endDate: customDateRange.value[1] }
}

async function refreshData() {
  updatedAt.value = formatChinaDateTime()
  try {
    const stats = await fetchStatsOverview(resolveOverviewRange())
    const orders = stats.orders || {}
    overviewSection1Metrics.value = [
      { key: 'totalIncome', label: '总收入', value: fenToYuanText(stats.finance?.totalIncomeFen ?? orders.netRevenueFen), tip: '统计周期内自卖收入、帮卖收入与佣金收入之和' },
      { key: 'orderAmount', label: '总订单金额', value: orders.gmvYuan || fenToYuanText(orders.gmvFen), tip: '统计周期内所有已支付订单的总金额' },
      { key: 'orderCount', label: '总订单数', value: String(orders.totalOrders ?? 0), tip: '统计周期内已支付的有效订单总数' },
      { key: 'refundAmount', label: '退款金额', value: orders.refundAmountYuan || fenToYuanText(orders.refundAmountFen), tip: '统计周期内已成功退款的总金额' }
    ]
    overviewSection2Metrics.value = [
      { key: 'orderUsers', label: '总下单人数', value: String(orders.buyerCount ?? 0), tip: '统计周期内至少支付一笔订单的去重用户数' },
      { key: 'uv', label: '总浏览人数', value: '0', tip: '统计周期内访问团购页面的去重用户数' },
      { key: 'pv', label: '总浏览次数', value: '0', tip: '统计周期内团购页面被访问的总次数' },
      { key: 'newUsers', label: '下单新用户', value: String(orders.buyerCount ?? 0), tip: '首次在本团长处完成下单的新用户数' }
    ]
    ElMessage.success('核心数据已刷新')
  } catch (err: any) {
    ElMessage.error(err?.message || '加载统计失败')
  }
}

onMounted(() => {
  refreshData()
})

watch([overviewPeriod, singleDay, selectedMonth, customDateRange], () => {
  refreshData()
})

const hourlyTicks = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '24:00']
const weekDates = chinaLastNDates(7)

// 1. 概况数据
const overviewMetric1 = ref('totalIncome')
const overviewMetric2 = ref('orderUsers')
const overviewSection1Metrics = ref<MetricCard[]>([
  { key: 'totalIncome', label: '总收入', value: '0.00', tip: '统计周期内自卖收入、帮卖收入与佣金收入之和' },
  { key: 'orderAmount', label: '总订单金额', value: '0.00', tip: '统计周期内所有已支付订单的总金额' },
  { key: 'orderCount', label: '总订单数', value: '0', tip: '统计周期内已支付的有效订单总数' },
  { key: 'refundAmount', label: '退款金额', value: '0.00', tip: '统计周期内已成功退款的总金额' }
])
const overviewSection2Metrics = ref<MetricCard[]>([
  { key: 'orderUsers', label: '总下单人数', value: '0', tip: '统计周期内至少支付一笔订单的去重用户数' },
  { key: 'uv', label: '总浏览人数', value: '0', tip: '统计周期内访问团购页面的去重用户数' },
  { key: 'pv', label: '总浏览次数', value: '0', tip: '统计周期内团购页面被访问的总次数' },
  { key: 'newUsers', label: '下单新用户', value: '0', tip: '首次在本团长处完成下单的新用户数' }
])

// 2. 交易 Tab
const businessSubTabs = ['订单数据', '收入数据', '支出数据', '自提点数据', '退款原因']
const businessSubTab = ref('订单数据')
const businessMetricsMap: Record<string, MetricCard[]> = {
  订单数据: [
    { key: 'orderAmount', label: '总订单金额', value: '2', tip: '统计周期内支付成功的总订单金额', series: [0, 0, 0, 0, 0, 0, 2] },
    { key: 'orderCount', label: '总订单数', value: '2', tip: '统计周期内支付成功的订单数', series: [0, 0, 0, 0, 0, 0, 2] },
    { key: 'refundAmount', label: '退款金额', value: '0', tip: '统计周期内成功退款的金额', series: [0, 0, 0, 0, 0, 0, 0] },
    { key: 'refundOrders', label: '退款订单数', value: '0', tip: '统计周期内退款成功的订单数', series: [0, 0, 0, 0, 0, 0, 0] },
    { key: 'avgPrice', label: '客单价', value: '1.00', sub: '12月23日数据', tip: '总订单金额除以总下单人数', series: [0, 0, 0, 0, 0, 0, 1] }
  ],
  收入数据: [
    { key: 'totalIncome', label: '总收入', value: '1.98', tip: '扣除平台技术服务费后的净收入', series: [0, 0, 0, 0, 0, 0, 1.98] },
    { key: 'newUserIncome', label: '新用户收入', value: '1.98', tip: '来自新用户的净收入金额', series: [0, 0, 0, 0, 0, 0, 1.98] },
    { key: 'oldUserIncome', label: '老用户收入', value: '0', tip: '来自老用户的净收入金额', series: [0, 0, 0, 0, 0, 0, 0] }
  ],
  支出数据: [
    { key: 'totalSpend', label: '总支出', value: '0.02', tip: '统计周期内产生的技术服务费等总支出', series: [0, 0, 0, 0, 0, 0, 0.02] },
    { key: 'serviceFee', label: '服务费', value: '0.02', tip: '平台技术服务费', series: [0, 0, 0, 0, 0, 0, 0.02] }
  ],
  自提点数据: [
    { key: 'pickupCount', label: '自提点数量', value: '0', tip: '当前生效的自提点总数', series: [0, 0, 0, 0, 0, 0, 0] },
    { key: 'pickupAmount', label: '自提点订单金额', value: '0', tip: '自提点核销订单总金额', series: [0, 0, 0, 0, 0, 0, 0] },
    { key: 'pickupOrders', label: '自提点订单数', value: '0', tip: '自提点订单总数', series: [0, 0, 0, 0, 0, 0, 0] },
    { key: 'pickupIncome', label: '自提点收入', value: '0', tip: '自提点相关净收入', series: [0, 0, 0, 0, 0, 0, 0] }
  ]
}
const businessActiveMetric = ref('orderAmount')
const currentBusinessMetrics = computed(() => businessMetricsMap[businessSubTab.value] || [])
const currentBusinessMetricObj = computed(
  () => currentBusinessMetrics.value.find(m => m.key === businessActiveMetric.value) || currentBusinessMetrics.value[0]
)
function selectBusinessSubTab(st: string) {
  businessSubTab.value = st
  const list = businessMetricsMap[st]
  if (list && list.length > 0) businessActiveMetric.value = list[0].key
}

const refundReasons = [
  '大小尺寸与商品描述不符',
  '其他',
  '多拍、错拍、不想要',
  '质量问题',
  '没时间去拿',
  '团长缺货',
  '团长未发货',
  '材质、面料与商品描述不符',
  '颜色、款式、图案与描述不符',
  '不喜欢、效果不好',
  '收到商品少件、破损或污渍',
  '做工粗糙、有瑕疵',
  '功能故障',
  '商家发错货',
  '假冒品牌'
].map((reason, idx) => ({
  rank: idx + 1,
  reason,
  refundAmount: 0,
  refundAmountRatio: '0%',
  refundOrders: 0,
  refundOrdersRatio: '0%'
}))

// 3. 用户 Tab
const customerSubTabs = ['下单用户', '用户行为', '用户分析', '用户属性', '用户画像']
const customerSubTab = ref('下单用户')
const customerMetricsMap: Record<string, MetricCard[]> = {
  下单用户: [
    { key: 'totalOrderUsers', label: '总下单人数', value: '2', tip: '统计周期内成功下单的去重人数', series: [0, 0, 0, 0, 0, 0, 2] }
  ],
  用户行为: [
    { key: 'uv', label: '总浏览人数', value: '3', tip: '访问活动页的去重人数', series: [0, 0, 0, 0, 0, 1, 3] },
    { key: 'pv', label: '总浏览次数', value: '4', tip: '活动页被访问的总次数', series: [0, 0, 0, 0, 0, 1, 4] },
    { key: 'sharers', label: '有分享的团员数', value: '0', tip: '转发分享活动的团员人数', series: [0, 0, 0, 0, 0, 0, 0] },
    { key: 'totalSubs', label: '累计订阅人数', value: '1', sub: '12月23日数据', tip: '累计订阅开团提醒的人数', series: [0, 0, 0, 0, 0, 0, 1] },
    { key: 'newSubs', label: '新增订阅人数', value: '1', tip: '统计周期内新增订阅的人数', series: [0, 0, 0, 0, 0, 0, 1] }
  ],
  用户分析: [
    { key: 'newBuyers', label: '下单新用户', value: '2', tip: '首次下单的新用户数', series: [0, 0, 0, 0, 0, 0, 2] },
    { key: 'oldBuyers', label: '下单老用户', value: '0', tip: '复购下单的老用户数', series: [0, 0, 0, 0, 0, 0, 0] },
    { key: 'returnBuyers', label: '回流下单用户', value: '0', tip: '沉默后再次下单的回流用户数', series: [0, 0, 0, 0, 0, 0, 0] },
    { key: 'silentUsers', label: '累计沉默用户', value: '0', sub: '12月23日数据', tip: '长期未再下单的累计用户数', series: [0, 0, 0, 0, 0, 0, 0] }
  ],
  用户属性: [
    { key: 'totalMembers', label: '团员总人数', value: '3', sub: '12月23日数据', tip: '截至统计日累计团员总数', series: [1, 1, 1, 1, 1, 1, 3] },
    { key: 'newMembers', label: '新增团员人数', value: '2', tip: '统计周期内新增的团员人数', series: [0, 0, 0, 0, 0, 0, 2] },
    { key: 'vipTotal', label: '会员总人数', value: '0', sub: '12月23日数据', tip: '当前有效会员总数', series: [0, 0, 0, 0, 0, 0, 0] },
    { key: 'nonVipTotal', label: '非会员人数', value: '3', sub: '12月23日数据', tip: '非会员团员人数', series: [1, 1, 1, 1, 1, 1, 3] },
    { key: 'newVip', label: '新增会员人数', value: '0', tip: '统计周期内新增会员人数', series: [0, 0, 0, 0, 0, 0, 0] },
    { key: 'upgradeVip', label: '会员升级人数', value: '0', tip: '统计周期内等级提升的会员人数', series: [0, 0, 0, 0, 0, 0, 0] }
  ]
}
const customerActiveMetric = ref('totalOrderUsers')
const currentCustomerMetrics = computed(() => customerMetricsMap[customerSubTab.value] || [])
const currentCustomerMetricObj = computed(
  () => currentCustomerMetrics.value.find(m => m.key === customerActiveMetric.value) || currentCustomerMetrics.value[0]
)
function selectCustomerSubTab(st: string) {
  customerSubTab.value = st
  const list = customerMetricsMap[st]
  if (list && list.length > 0) customerActiveMetric.value = list[0].key
}

const genderRows = [
  { label: '男', count: 2, countRatio: '100.00%', amount: '¥2.00', amountRatio: '100.00%' },
  { label: '女', count: 0, countRatio: '0.00%', amount: '¥0.00', amountRatio: '0.00%' },
  { label: '未知', count: 0, countRatio: '0.00%', amount: '¥0.00', amountRatio: '0.00%' }
]
const ageRows = [
  { label: '19岁及以下', count: 0, countRatio: '0.00%', amount: '¥0.00', amountRatio: '0.00%' },
  { label: '20~29岁', count: 0, countRatio: '0.00%', amount: '¥0.00', amountRatio: '0.00%' },
  { label: '30~39岁', count: 0, countRatio: '0.00%', amount: '¥0.00', amountRatio: '0.00%' },
  { label: '40~49岁', count: 0, countRatio: '0.00%', amount: '¥0.00', amountRatio: '0.00%' },
  { label: '50岁以上', count: 0, countRatio: '0.00%', amount: '¥0.00', amountRatio: '0.00%' },
  { label: '未知', count: 2, countRatio: '100.00%', amount: '¥2.00', amountRatio: '100.00%' }
]

// 4. 团购 Tab
const goodsSubTab = ref('团购数据')
const goodsKeyword = ref('')
const appliedGoodsKeyword = ref('')
const groupDataRows = [
  { name: '取快递 方便', thumbText: '快', views: 2, joiners: 1, conversion: '50%', payAmountText: '￥1', orderCount: 1, refundAmountText: '￥0' },
  { name: '我的好货', thumbText: '店', views: 0, joiners: 1, conversion: '-', payAmountText: '￥1', orderCount: 1, refundAmountText: '￥0' }
]
const goodsDataRows = [
  { name: '邻里代取快递服务', thumbText: '快', sales: 1, payAmount: 1, refundAmount: 0 },
  { name: '邻里代取快递服务', thumbText: '快', sales: 1, payAmount: 1, refundAmount: 0 }
]
const filteredGoodsRows = computed(() => {
  if (!appliedGoodsKeyword.value) return goodsDataRows
  return goodsDataRows.filter(r => r.name.includes(appliedGoodsKeyword.value))
})

// 5. 履约 Tab
const fulfillGuideVisible = ref(false)

// 6. 营销 Tab
const marketingDonutSegments = [
  { label: '会员折扣', color: '#10b981' },
  { label: '满减优惠', color: '#f59e0b' },
  { label: '积分优惠', color: '#6366f1' },
  { label: '转盘优惠', color: '#ef4444' },
  { label: '助力优惠', color: '#a855a7' },
  { label: '新人首单优惠', color: '#eab308' },
  { label: '多件多折', color: '#ec4899' }
]
const marketingMetrics: MetricCard[] = [
  { key: 'vipDiscount', label: '会员折扣', value: '0', tip: '会员折扣产生的优惠总额' },
  { key: 'vipOrders', label: '会员订单数', value: '0', tip: '使用会员权益的订单数' },
  { key: 'vipOrderAmount', label: '会员订单金额', value: '0', tip: '会员订单总金额' },
  { key: 'vipIncome', label: '会员收入', value: '0', tip: '会员订单带来的净收入' },
  { key: 'newFirstDiscount', label: '新人首单优惠', value: '0', tip: '新人首单优惠支出' },
  { key: 'fullReduction', label: '满减优惠', value: '0', tip: '满减活动优惠支出' },
  { key: 'pointsDiscount', label: '积分优惠', value: '0', tip: '积分抵扣优惠支出' },
  { key: 'wheelDiscount', label: '转盘优惠', value: '0', tip: '大转盘活动优惠支出' },
  { key: 'boostDiscount', label: '助力优惠', value: '0', tip: '助力活动优惠支出' },
  { key: 'multiDiscount', label: '多件多折', value: '0', tip: '多件多折活动优惠支出' }
]
const marketingActiveMetric = ref('vipDiscount')
const mktStripRef = ref<HTMLElement | null>(null)
function scrollMarketingStrip() {
  if (mktStripRef.value) {
    mktStripRef.value.scrollBy({ left: 320, behavior: 'smooth' })
  }
}

// 折线图辅助函数
function getMaxVal(series: number[]) {
  const m = Math.max(...series, 0)
  return m > 0 ? m : 1
}
function buildYTicks(series: number[]) {
  const max = getMaxVal(series)
  const step = max / 4
  const fmt = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(max < 0.1 ? 3 : 2).replace(/\.?0+$/, ''))
  return [fmt(max), fmt(step * 3), fmt(step * 2), fmt(step), '0']
}
function buildSeriesPoints(series: number[], bottomY: number, startX: number, endX: number, topY: number) {
  const max = getMaxVal(series)
  const spanX = (endX - startX) / Math.max(series.length - 1, 1)
  const spanY = bottomY - topY
  return series.map((v, idx) => ({
    x: startX + idx * spanX,
    y: bottomY - (v / max) * spanY
  }))
}
function buildSeriesPath(series: number[], _w: number, bottomY: number, startX: number, endX: number, topY: number) {
  const pts = buildSeriesPoints(series, bottomY, startX, endX, topY)
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
}
</script>

<style scoped lang="scss">
.dc-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dc-tabs-card {
  background: #fff;
  border-radius: 4px;
  border: 1px solid #f0f2f5;
  padding: 0 22px;
}

.dc-tabs-row {
  display: flex;
  align-items: center;
  gap: 28px;
  height: 48px;
  border-bottom: 1px solid #f0f2f5;
}

.dc-tab-item {
  position: relative;
  height: 48px;
  border: none;
  background: transparent;
  font-size: 14px;
  color: #595959;
  cursor: pointer;
  padding: 0 2px;

  &:hover {
    color: var(--el-color-primary);
  }

  &.active {
    color: var(--el-color-primary);
    font-weight: 600;
    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: var(--el-color-primary);
    }
  }
}

.dc-sub-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  gap: 12px;
  flex-wrap: wrap;
}

.core-left,
.core-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.core-accent {
  width: 3px;
  height: 14px;
  background: var(--el-color-primary);
  border-radius: 2px;
}

.core-title {
  font-size: 14px;
  font-weight: 600;
  color: #1f2329;
}

.core-meta {
  font-size: 12px;
  color: #8c8c8c;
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
  min-width: 56px;
  height: 28px;
  padding: 0 12px;
  border: 1px solid #d9d9d9;
  border-radius: 2px;
  background: #fff;
  color: #595959;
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
  padding: 20px 22px;
  display: grid;
  grid-template-columns: 1.65fr 1fr;
  gap: 24px;
}

.dc-card-full {
  background: #fff;
  border-radius: 4px;
  border: 1px solid #f0f2f5;
  padding: 20px 22px;
}

.subtab-group {
  display: inline-flex;
  margin-bottom: 18px;
}

.subtab-btn {
  height: 30px;
  padding: 0 16px;
  border: 1px solid #d9d9d9;
  margin-left: -1px;
  background: #fff;
  color: #595959;
  font-size: 12px;
  cursor: pointer;

  &:first-child {
    margin-left: 0;
    border-radius: 2px 0 0 2px;
  }
  &:last-child {
    border-radius: 0 2px 2px 0;
  }
  &.active {
    position: relative;
    z-index: 1;
    border-color: var(--el-color-primary);
    color: var(--el-color-primary);
  }
}

.metric-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.metric-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.metric-card {
  min-width: 150px;
  min-height: 92px;
  border: 1px solid #e5e7eb;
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
    .metric-value,
    .metric-sub {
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

.metric-sub {
  margin-top: 4px;
  font-size: 11px;
  color: #8c8c8c;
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
  text-align: center;
}

.mkt-donut-title {
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  max-width: 340px;
}

.donut-svg {
  width: 220px;
  height: 220px;
}

.donut-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px 16px;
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

.dc-table {
  font-size: 12px;
  :deep(th.el-table__cell) {
    background: #fafafa;
    color: #595959;
    font-weight: 500;
  }
}

.portrait-block {
  padding: 6px 0 18px;
}

.portrait-block-sep {
  border-top: 1px solid #f0f2f5;
  padding-top: 22px;
}

.portrait-title {
  font-size: 14px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 14px;
}

.portrait-grid {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 24px;
  align-items: center;
}

.portrait-chart {
  display: flex;
  align-items: center;
  gap: 20px;
}

.portrait-donut {
  width: 160px;
  height: 160px;
  flex-shrink: 0;
}

.portrait-legend {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
  color: #595959;
  span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  i {
    width: 8px;
    height: 8px;
    border-radius: 2px;
    display: inline-block;
  }
}

.goods-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 12px;
}

.goods-search {
  display: flex;
  align-items: center;
  gap: 10px;
}

.thumb-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.thumb-box {
  width: 38px;
  height: 38px;
  border-radius: 4px;
  background: #f5f7fa;
  border: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  color: #8c8c8c;
  flex-shrink: 0;
}

.blue-link-btn {
  border: none;
  background: transparent;
  color: #2563eb;
  font-size: 12px;
  cursor: pointer;
  padding: 0;
  &:hover {
    text-decoration: underline;
  }
}

.warn-link-btn {
  border: none;
  background: transparent;
  color: #ef4444;
  font-size: 12px;
  cursor: pointer;
  padding: 0;
}

.table-count-footer {
  text-align: right;
  margin-top: 12px;
  font-size: 12px;
  color: #8c8c8c;
}

.fulfill-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.fulfill-title {
  font-size: 15px;
  font-weight: 600;
  color: #1f2329;
}

.guide-link-btn {
  border: none;
  background: transparent;
  color: var(--el-color-primary);
  font-size: 12px;
  cursor: pointer;
  padding: 0;
}

.fulfill-date-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.fulfill-section-title {
  font-size: 13px;
  font-weight: 600;
  color: #1f2329;
  margin: 16px 0 10px;
}

.fulfill-box {
  border: 1px solid #f0f2f5;
  border-radius: 4px;
  padding: 18px 24px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.fulfill-stat-label {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #8c8c8c;
  margin-bottom: 8px;
}

.fulfill-stat-val {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 20px;
  font-weight: 600;
  color: #1f2329;
}

.mkt-spend-label {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 600;
  color: #1f2329;
}

.mkt-spend-val {
  font-size: 22px;
  font-weight: 600;
  color: #f97316;
  margin: 8px 0 10px;
}

.mkt-strip-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.mkt-metric-strip {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-right: 40px;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
}

.mkt-card-item {
  flex: 0 0 132px;
  min-width: 132px;
  min-height: 76px;
  padding: 12px 14px;
}

.strip-scroll-btn {
  position: absolute;
  right: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid #d9d9d9;
  background: #fff;
  color: #595959;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.guide-dialog-body {
  font-size: 13px;
  color: #333;
  line-height: 1.7;
  h4 {
    margin: 14px 0 6px;
    font-size: 14px;
    color: #1f2329;
  }
  p {
    margin: 4px 0;
  }
  ul {
    margin: 4px 0 8px 18px;
    padding: 0;
  }
}
</style>
