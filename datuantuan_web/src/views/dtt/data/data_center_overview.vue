<template>
  <div class="dc-page">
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

      <div v-if="activeModule === 'overview'" class="dc-sub-bar">
        <div class="core-left">
          <span class="core-accent" />
          <span class="core-title">核心数据</span>
          <template v-if="overviewPeriod === '今日'">
            <span class="core-meta">更新时间：{{ updatedAt || '暂无' }}</span>
            <button type="button" class="refresh-btn" @click="loadCurrentModule">刷新</button>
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

    <div v-if="loadError" class="dc-status-banner error">{{ loadError }}</div>
    <div v-else-if="loading" class="dc-status-banner">正在加载真实统计数据…</div>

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
          <LineChart :labels="chartLabels" :series="overviewSeries1" :empty-text="chartEmptyText" />
        </div>

        <div class="dc-panel-right">
          <div class="donut-title">收入分析</div>
          <DonutChart :segments="incomeDonutSegments" :empty-text="chartEmptyText" />
          <div class="donut-legend">
            <span v-for="seg in incomeDonutSegments" :key="seg.label" class="donut-legend-item">
              <i :style="{ background: seg.color }" />{{ seg.label }} {{ formatDonutValue(seg) }}
            </span>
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
          <LineChart :labels="chartLabels" :series="overviewSeries2" :empty-text="chartEmptyText" />
        </div>

        <div class="dc-panel-right">
          <div class="donut-title">新老用户分析</div>
          <DonutChart :segments="userDonutSegments" :empty-text="chartEmptyText" />
          <div class="donut-legend">
            <span v-for="seg in userDonutSegments" :key="seg.label" class="donut-legend-item">
              <i :style="{ background: seg.color }" />{{ seg.label }} {{ formatDonutValue(seg, false) }}
            </span>
          </div>
        </div>
      </div>
    </template>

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

      <template v-if="businessSubTab === '退款原因'">
        <el-table :data="refundReasons" border class="dc-table" empty-text="暂无数据">
          <el-table-column prop="rank" label="排名" width="80" />
          <el-table-column prop="reason" label="退款原因" min-width="240" />
          <el-table-column prop="refundAmount" label="退款金额（元）" sortable min-width="150" />
          <el-table-column prop="refundAmountRatio" label="退款金额占比" min-width="140" />
          <el-table-column prop="refundOrders" label="退款订单数" min-width="130" />
          <el-table-column prop="refundOrdersRatio" label="退款订单数占比" min-width="140" />
        </el-table>
      </template>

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
          </div>
        </div>

        <div class="chart-legend">
          <span class="legend-square" />
          <span>{{ currentBusinessMetricObj?.label }}</span>
        </div>
        <LineChart :labels="chartLabels" :series="currentBusinessMetricObj?.series || []" :empty-text="chartEmptyText" wide />
      </template>
    </div>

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

        <template v-if="customerSubTab === '用户画像'">
          <div class="portrait-block">
            <div class="portrait-title">性别分布</div>
            <div class="empty-block">暂无</div>
            <el-table :data="genderRows" border class="dc-table" empty-text="暂无数据">
              <el-table-column prop="label" label="性别" min-width="90" />
              <el-table-column prop="count" label="用户人数(人)" min-width="110" />
              <el-table-column prop="countRatio" label="用户人数占比" min-width="110" />
              <el-table-column prop="amount" label="消费总额" min-width="110" />
              <el-table-column prop="amountRatio" label="消费总额占比" min-width="110" />
            </el-table>
          </div>

          <div class="portrait-block portrait-block-sep">
            <div class="portrait-title">年龄分布</div>
            <div class="empty-block">暂无</div>
            <el-table :data="ageRows" border class="dc-table" empty-text="暂无数据">
              <el-table-column prop="label" label="年龄" min-width="100" />
              <el-table-column prop="count" label="用户人数(人)" min-width="110" />
              <el-table-column prop="countRatio" label="用户人数占比" min-width="110" />
              <el-table-column prop="amount" label="消费总额" min-width="110" />
              <el-table-column prop="amountRatio" label="消费总额占比" min-width="110" />
            </el-table>
          </div>
        </template>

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
            </div>
          </div>

          <div class="chart-legend">
            <span class="legend-square" />
            <span>{{ currentCustomerMetricObj?.label }}</span>
          </div>
          <LineChart :labels="chartLabels" :series="currentCustomerMetricObj?.series || []" :empty-text="chartEmptyText" wide />
        </template>
      </div>
    </template>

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
            @keyup.enter="applyGoodsKeyword"
          />
          <el-button type="primary" @click="applyGoodsKeyword">查询</el-button>
        </div>
      </div>

      <template v-if="goodsSubTab === '团购数据'">
        <el-table :data="groupDataRows" border class="dc-table" empty-text="暂无数据">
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

      <template v-else>
        <el-table :data="goodsDataRows" border class="dc-table" empty-text="暂无数据">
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
        <div class="table-count-footer">共有 {{ goodsDataRows.length }} 条</div>
      </template>
    </div>

    <div v-else-if="activeModule === 'fulfill'" class="dc-card-full">
      <div class="fulfill-head">
        <span class="fulfill-title">履约数据</span>
        <button type="button" class="guide-link-btn" @click="fulfillGuideVisible = true">提升指南</button>
      </div>
      <div class="fulfill-date-row">
        <span class="core-meta">当前统计数据时间: {{ fulfillRangeText }}</span>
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
            <span>{{ fulfillView.expressPendingShip }}</span>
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
            <span>{{ fulfillView.expressShipRate }}</span>
          </div>
        </div>
        <div class="fulfill-stat">
          <div class="fulfill-stat-label">
            待收货订单数
            <el-tooltip content="已发货但团员尚未确认收货的快递订单数" placement="top">
              <el-icon class="metric-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="fulfill-stat-val"><span>{{ fulfillView.expressPendingReceive }}</span></div>
        </div>
        <div class="fulfill-stat">
          <div class="fulfill-stat-label">
            订单收货率
            <el-tooltip content="已确认收货订单占已发货订单的比例" placement="top">
              <el-icon class="metric-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="fulfill-stat-val"><span>{{ fulfillView.expressReceiveRate }}</span></div>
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
          <div class="fulfill-stat-val"><span>{{ fulfillView.pickupPendingReceive }}</span></div>
        </div>
        <div class="fulfill-stat">
          <div class="fulfill-stat-label">
            订单收货率
            <el-tooltip content="同城配送、顾客自提、无需物流订单的确认收货比例" placement="top">
              <el-icon class="metric-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="fulfill-stat-val"><span>{{ fulfillView.pickupReceiveRate }}</span></div>
        </div>
      </div>
    </div>

    <template v-else-if="activeModule === 'marketing'">
      <div class="dc-panel">
        <div class="dc-panel-left">
          <div class="mkt-spend-label">
            <span>营销活动支出</span>
            <el-tooltip content="统计周期内各类营销优惠活动产生的总支出金额" placement="top">
              <el-icon class="metric-q"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="mkt-spend-val">{{ marketingSpendText }}</div>
          <LineChart :labels="chartLabels" :series="marketingSpendSeries" :empty-text="chartEmptyText" />
        </div>

        <div class="dc-panel-right">
          <div class="donut-title mkt-donut-title">会员折扣/满减优惠/优惠券支出</div>
          <DonutChart :segments="marketingDonutSegments" :empty-text="chartEmptyText" />
          <div class="donut-legend mkt-donut-legend">
            <span v-for="seg in marketingDonutSegments" :key="seg.label" class="donut-legend-item">
              <i :style="{ background: seg.color }" />{{ seg.label }} {{ formatDonutValue(seg) }}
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
        <LineChart
          :labels="chartLabels"
          :series="marketingMetrics.find(m => m.key === marketingActiveMetric)?.series || []"
          :empty-text="chartEmptyText"
          wide
        />
      </div>
    </template>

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
import { computed, defineComponent, h, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { QuestionFilled } from '@element-plus/icons-vue'
import { fetchDataCenterStats } from '@/api/dtt/realApi'
import { fenToYuanText } from '@/api/dtt/money'
import {
  chinaDateRangeDaysAgo,
  chinaMonthRange,
  chinaYesterday,
  formatChinaDate,
  formatChinaDateTime
} from '@/utils/dttFormat'

type ModuleKey = 'overview' | 'business' | 'customer' | 'goods' | 'fulfill' | 'marketing'

interface MetricCard {
  key: string
  label: string
  value: string
  tip: string
  series?: number[]
}

interface DonutSeg {
  label: string
  color: string
  value: number
  money?: boolean
}

const MISSING = '暂无'
const FAIL = '加载失败'

const LineChart = defineComponent({
  name: 'LineChart',
  props: {
    labels: { type: Array as () => string[], default: () => [] },
    series: { type: Array as () => number[], default: () => [] },
    emptyText: { type: String, default: '暂无' },
    wide: { type: Boolean, default: false }
  },
  setup(props) {
    return () => {
      if (!props.series.length || !props.labels.length) {
        return h('div', { class: 'empty-block' }, props.emptyText)
      }
      const width = props.wide ? 1120 : 760
      const height = props.wide ? 300 : 220
      const startX = props.wide ? 60 : 46
      const endX = props.wide ? 1080 : 740
      const topY = 20
      const bottomY = props.wide ? 252 : 186
      const max = Math.max(...props.series, 0)
      const scaleMax = max > 0 ? max : 1
      const spanX = (endX - startX) / Math.max(props.series.length - 1, 1)
      const spanY = bottomY - topY
      const points = props.series.map((v, idx) => ({
        x: startX + idx * spanX,
        y: bottomY - (v / scaleMax) * spanY
      }))
      const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
      const ticks = [1, 0.75, 0.5, 0.25, 0].map(r => {
        const v = scaleMax * r
        return Number.isInteger(v) ? String(v) : v.toFixed(2)
      })
      const labelStep = Math.max(1, Math.ceil(props.labels.length / 6))
      const shortLabel = (label: string) => (/^\d{4}-\d{2}-\d{2}$/.test(label) ? label.slice(5) : label)
      return h('div', { class: 'line-chart-wrap' }, [
        h('svg', { viewBox: `0 0 ${width} ${height}`, class: 'line-chart-svg' }, [
          ...ticks.map((tick, idx) => [
            h('text', { x: startX - 8, y: topY + 4 + idx * (spanY / 4), 'text-anchor': 'end', fill: '#8c8c8c', 'font-size': 11 }, tick),
            h('line', { x1: startX, y1: topY + idx * (spanY / 4), x2: endX, y2: topY + idx * (spanY / 4), stroke: '#f0f2f5', 'stroke-width': 1 })
          ]).flat(),
          h('path', { d: path, fill: 'none', stroke: 'var(--el-color-primary)', 'stroke-width': 2 }),
          ...points.map((pt, idx) => [
            h('circle', { cx: pt.x, cy: pt.y, r: 3, fill: '#fff', stroke: 'var(--el-color-primary)', 'stroke-width': 1.8 }),
            idx % labelStep === 0 || (idx === points.length - 1 && (points.length - 1) % labelStep > 1)
              ? h('text', { x: pt.x, y: height - 14, 'text-anchor': 'middle', fill: '#8c8c8c', 'font-size': 11 }, shortLabel(props.labels[idx]))
              : null
          ]).flat()
        ])
      ])
    }
  }
})

const DonutChart = defineComponent({
  name: 'DonutChart',
  props: {
    segments: { type: Array as () => DonutSeg[], default: () => [] },
    emptyText: { type: String, default: '暂无' }
  },
  setup(props) {
    return () => {
      const total = props.segments.reduce((s, seg) => s + Math.max(0, Number(seg.value) || 0), 0)
      if (total <= 0) {
        return h('div', { class: 'empty-block donut-empty' }, props.emptyText)
      }
      const radius = 76
      const circ = 2 * Math.PI * radius
      let offset = 0
      const circles = props.segments
        .filter(seg => seg.value > 0)
        .map(seg => {
          const len = (seg.value / total) * circ
          const node = h('circle', {
            cx: 110,
            cy: 110,
            r: radius,
            fill: 'none',
            stroke: seg.color,
            'stroke-width': 34,
            'stroke-dasharray': `${len} ${circ - len}`,
            'stroke-dashoffset': String(-offset),
            transform: 'rotate(-90 110 110)'
          })
          offset += len
          return node
        })
      return h('svg', { viewBox: '0 0 220 220', class: 'donut-svg' }, [
        ...circles,
        h('circle', { cx: 110, cy: 110, r: 59, fill: '#fff' })
      ])
    }
  }
})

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

const today = formatChinaDate()
const activeModule = ref<ModuleKey>(parseQueryModule())
const loading = ref(false)
const loadError = ref('')
const stats = ref<Record<string, any> | null>(null)
const updatedAt = ref('')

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

const overviewPeriod = ref('今日')
const stdPeriod = ref('日')
const goodsPeriod = ref('日')
const portraitPeriod = ref('累计')
const singleDay = ref(today)
const selectedMonth = ref(today.slice(0, 7))
const fulfillMonth = ref(today.slice(0, 7))
const customDateRange = ref<string[]>(chinaDateRangeDaysAgo(6))

function rangeText(start?: string, end?: string) {
  if (!start || !end) return MISSING
  return `${start} ~ ${end}`
}

const overviewRange = computed(() => resolveOverviewRange())
const overviewRangeText = computed(() => rangeText(overviewRange.value.startDate, overviewRange.value.endDate))
const standardRange = computed(() => resolveStandardRange())
const standardRangeText = computed(() => rangeText(standardRange.value.startDate, standardRange.value.endDate))
const goodsRange = computed(() => resolveGoodsRange())
const goodsRangeText = computed(() => rangeText(goodsRange.value.startDate, goodsRange.value.endDate))
const portraitRange = computed(() => resolvePortraitRange())
const portraitRangeText = computed(() => {
  if (portraitPeriod.value === '累计') return '从首次开团截至昨日'
  return rangeText(portraitRange.value.startDate, portraitRange.value.endDate)
})
const fulfillRangeText = computed(() => {
  const [startDate, endDate] = chinaMonthRange(fulfillMonth.value)
  return rangeText(startDate, endDate)
})

function resolveOverviewRange(): { startDate: string; endDate: string } {
  if (overviewPeriod.value === '今日') return { startDate: formatChinaDate(), endDate: formatChinaDate() }
  if (overviewPeriod.value === '昨日') {
    const d = chinaYesterday()
    return { startDate: d, endDate: d }
  }
  if (overviewPeriod.value === '日') return { startDate: singleDay.value, endDate: singleDay.value }
  if (overviewPeriod.value === '月') {
    const [startDate, endDate] = chinaMonthRange(selectedMonth.value)
    return { startDate, endDate }
  }
  return {
    startDate: customDateRange.value[0] || chinaDateRangeDaysAgo(6)[0],
    endDate: customDateRange.value[1] || chinaDateRangeDaysAgo(6)[1]
  }
}

function resolveStandardRange(): { startDate: string; endDate: string } {
  if (stdPeriod.value === '日') return { startDate: singleDay.value, endDate: singleDay.value }
  if (stdPeriod.value === '月') {
    const [startDate, endDate] = chinaMonthRange(selectedMonth.value)
    return { startDate, endDate }
  }
  return {
    startDate: customDateRange.value[0] || chinaDateRangeDaysAgo(6)[0],
    endDate: customDateRange.value[1] || chinaDateRangeDaysAgo(6)[1]
  }
}

function resolveGoodsRange(): { startDate: string; endDate: string } {
  if (goodsPeriod.value === '今日') return { startDate: formatChinaDate(), endDate: formatChinaDate() }
  if (goodsPeriod.value === '月') {
    const [startDate, endDate] = chinaMonthRange(selectedMonth.value)
    return { startDate, endDate }
  }
  return { startDate: singleDay.value, endDate: singleDay.value }
}

function resolvePortraitRange(): { startDate: string; endDate: string } {
  if (portraitPeriod.value === '昨天') {
    const d = chinaYesterday()
    return { startDate: d, endDate: d }
  }
  if (portraitPeriod.value === '近7天') {
    const [startDate, endDate] = chinaDateRangeDaysAgo(6)
    return { startDate, endDate }
  }
  if (portraitPeriod.value === '近30天') {
    const [startDate, endDate] = chinaDateRangeDaysAgo(29)
    return { startDate, endDate }
  }
  return { startDate: '2000-01-01', endDate: chinaYesterday() }
}

function currentRange() {
  if (activeModule.value === 'overview') return resolveOverviewRange()
  if (activeModule.value === 'goods') return resolveGoodsRange()
  if (activeModule.value === 'fulfill') {
    const [startDate, endDate] = chinaMonthRange(fulfillMonth.value)
    return { startDate, endDate }
  }
  if (activeModule.value === 'customer' && customerSubTab.value === '用户画像') return resolvePortraitRange()
  return resolveStandardRange()
}

function displayValue(ok: boolean, value: string) {
  if (loadError.value) return FAIL
  if (!ok) return MISSING
  return value
}

function fenText(ok: boolean, fen: unknown) {
  return displayValue(ok, fenToYuanText(fen ?? 0))
}

function countText(ok: boolean, value: unknown) {
  return displayValue(ok, String(Number(value ?? 0)))
}

function rateText(ok: boolean, value: unknown) {
  if (!ok || loadError.value) return displayValue(ok, '')
  return `${(Number(value || 0) * 100).toFixed(0)}%`
}

const hasStats = computed(() => Boolean(stats.value) && !loadError.value)
const chartLabels = computed(() => (stats.value?.overview?.series?.labels as string[]) || [])
const chartEmptyText = computed(() => (loadError.value ? FAIL : MISSING))

const overviewMetric1 = ref('totalIncome')
const overviewMetric2 = ref('orderUsers')
const overviewSection1Metrics = computed<MetricCard[]>(() => {
  const o = stats.value?.overview
  return [
    { key: 'totalIncome', label: '总收入', value: fenText(hasStats.value, o?.totalIncomeFen), tip: '统计周期内自卖收入、帮卖收入与佣金收入之和' },
    { key: 'orderAmount', label: '总订单金额', value: fenText(hasStats.value, o?.orderAmountFen), tip: '统计周期内所有已支付订单的总金额' },
    { key: 'orderCount', label: '总订单数', value: countText(hasStats.value, o?.orderCount), tip: '统计周期内已支付的有效订单总数' },
    { key: 'refundAmount', label: '退款金额', value: fenText(hasStats.value, o?.refundAmountFen), tip: '统计周期内已成功退款的总金额' }
  ]
})
const overviewSection2Metrics = computed<MetricCard[]>(() => {
  const o = stats.value?.overview
  return [
    { key: 'orderUsers', label: '总下单人数', value: countText(hasStats.value, o?.orderUsers), tip: '统计周期内至少支付一笔订单的去重用户数' },
    { key: 'uv', label: '总浏览人数', value: countText(hasStats.value, o?.uv), tip: '统计周期内访问团购页面的去重用户数' },
    { key: 'pv', label: '总浏览次数', value: countText(hasStats.value, o?.pv), tip: '统计周期内团购页面被访问的总次数' },
    { key: 'newUsers', label: '下单新用户', value: countText(hasStats.value, o?.newUsers), tip: '首次在本团长处完成下单的新用户数' }
  ]
})

function seriesOf(path: string[], money = false): number[] {
  if (!hasStats.value) return []
  let cur: any = stats.value
  for (const key of path) cur = cur?.[key]
  if (!Array.isArray(cur)) return []
  return cur.map((v: unknown) => {
    const n = Number(v) || 0
    return money ? Math.round(n) / 100 : n
  })
}

function moneySeries(values: unknown): number[] {
  if (!Array.isArray(values) || !hasStats.value) return []
  return values.map((v: unknown) => Math.round(Number(v) || 0) / 100)
}

const overviewSeries1 = computed(() => {
  const map: Record<string, string> = {
    totalIncome: 'totalIncomeFen',
    orderAmount: 'orderAmountFen',
    orderCount: 'orderCount',
    refundAmount: 'refundAmountFen'
  }
  const key = map[overviewMetric1.value] || 'totalIncomeFen'
  return seriesOf(['overview', 'series', key], key !== 'orderCount')
})
const overviewSeries2 = computed(() => {
  const map: Record<string, string> = {
    orderUsers: 'orderUsers',
    uv: 'uv',
    pv: 'pv',
    newUsers: 'newUsers'
  }
  return seriesOf(['overview', 'series', map[overviewMetric2.value] || 'orderUsers'])
})

const incomeDonutSegments = computed<DonutSeg[]>(() => {
  const b = stats.value?.overview?.incomeBreakdown || {}
  return [
    { label: '自卖收入', color: '#1f77b4', value: Number(b.selfSellFen || 0), money: true },
    { label: '帮卖收入', color: '#19a974', value: Number(b.helpSellFen || 0), money: true },
    { label: '佣金收入', color: '#16b3ac', value: Number(b.commissionFen || 0), money: true }
  ]
})
const userDonutSegments = computed<DonutSeg[]>(() => {
  const b = stats.value?.overview?.userBreakdown || {}
  return [
    { label: '新用户', color: '#1f77b4', value: Number(b.newUsers || 0) },
    { label: '老用户', color: '#19a974', value: Number(b.oldUsers || 0) }
  ]
})

function formatDonutValue(seg: DonutSeg, money = Boolean(seg.money)) {
  if (!hasStats.value) return loadError.value ? FAIL : MISSING
  return money ? `¥${fenToYuanText(seg.value)}` : String(seg.value)
}

const businessSubTabs = ['订单数据', '收入数据', '支出数据', '自提点数据', '退款原因']
const businessSubTab = ref('订单数据')
const businessActiveMetric = ref('orderAmount')
const currentBusinessMetrics = computed<MetricCard[]>(() => {
  const b = stats.value?.business
  const series = b?.series || {}
  const maps: Record<string, MetricCard[]> = {
    订单数据: [
      { key: 'orderAmount', label: '总订单金额', value: fenText(hasStats.value, b?.orderAmountFen), tip: '统计周期内支付成功的总订单金额', series: moneySeries(series.orderAmountFen) },
      { key: 'orderCount', label: '总订单数', value: countText(hasStats.value, b?.orderCount), tip: '统计周期内支付成功的订单数', series: series.orderCount },
      { key: 'refundAmount', label: '退款金额', value: fenText(hasStats.value, b?.refundAmountFen), tip: '统计周期内成功退款的金额', series: moneySeries(series.refundAmountFen) },
      { key: 'refundOrders', label: '退款订单数', value: countText(hasStats.value, b?.refundOrders), tip: '统计周期内退款成功的订单数', series: series.refundOrders },
      { key: 'avgPrice', label: '客单价', value: fenText(hasStats.value, b?.avgPriceFen), tip: '总订单金额除以总下单人数', series: moneySeries(series.avgPriceFen) }
    ],
    收入数据: [
      { key: 'totalIncome', label: '总收入', value: fenText(hasStats.value, b?.totalIncomeFen), tip: '扣除退款后的净收入', series: moneySeries(series.totalIncomeFen) },
      { key: 'newUserIncome', label: '新用户收入', value: fenText(hasStats.value, b?.newUserIncomeFen), tip: '来自新用户的净收入金额', series: moneySeries(series.totalIncomeFen) },
      { key: 'oldUserIncome', label: '老用户收入', value: fenText(hasStats.value, b?.oldUserIncomeFen), tip: '来自老用户的净收入金额', series: moneySeries(series.totalIncomeFen) }
    ],
    支出数据: [
      { key: 'totalSpend', label: '总支出', value: fenText(hasStats.value, b?.totalSpendFen), tip: '统计周期内产生的技术服务费等总支出', series: moneySeries(series.totalSpendFen) },
      { key: 'serviceFee', label: '服务费', value: fenText(hasStats.value, b?.serviceFeeFen), tip: '平台技术服务费', series: moneySeries(series.serviceFeeFen) }
    ],
    自提点数据: [
      { key: 'pickupCount', label: '自提点数量', value: countText(hasStats.value, b?.pickupCount), tip: '当前生效的自提点总数', series: series.pickupCount },
      { key: 'pickupAmount', label: '自提点订单金额', value: fenText(hasStats.value, b?.pickupAmountFen), tip: '自提点核销订单总金额', series: moneySeries(series.pickupAmountFen) },
      { key: 'pickupOrders', label: '自提点订单数', value: countText(hasStats.value, b?.pickupOrders), tip: '自提点订单总数', series: series.pickupOrders },
      { key: 'pickupIncome', label: '自提点收入', value: fenText(hasStats.value, b?.pickupIncomeFen), tip: '自提点相关净收入', series: moneySeries(series.pickupIncomeFen) }
    ]
  }
  return maps[businessSubTab.value] || []
})
const currentBusinessMetricObj = computed(
  () => currentBusinessMetrics.value.find(m => m.key === businessActiveMetric.value) || currentBusinessMetrics.value[0]
)
function selectBusinessSubTab(st: string) {
  businessSubTab.value = st
  const list = currentBusinessMetrics.value
  if (list.length > 0) businessActiveMetric.value = list[0].key
}

const refundReasons = computed(() => {
  const rows = stats.value?.business?.refundReasons
  if (!Array.isArray(rows)) return []
  return rows.map((row: any) => ({
    rank: row.rank,
    reason: row.reason,
    refundAmount: row.refundAmountYuan,
    refundAmountRatio: row.refundAmountRatio,
    refundOrders: row.refundOrders,
    refundOrdersRatio: row.refundOrdersRatio
  }))
})

const customerSubTabs = ['下单用户', '用户行为', '用户分析', '用户属性', '用户画像']
const customerSubTab = ref('下单用户')
const customerActiveMetric = ref('totalOrderUsers')
const currentCustomerMetrics = computed<MetricCard[]>(() => {
  const c = stats.value?.customer
  const series = c?.series || {}
  const maps: Record<string, MetricCard[]> = {
    下单用户: [
      { key: 'totalOrderUsers', label: '总下单人数', value: countText(hasStats.value, c?.totalOrderUsers), tip: '统计周期内成功下单的去重人数', series: series.totalOrderUsers }
    ],
    用户行为: [
      { key: 'uv', label: '总浏览人数', value: countText(hasStats.value, c?.uv), tip: '访问活动页的去重人数', series: series.uv },
      { key: 'pv', label: '总浏览次数', value: countText(hasStats.value, c?.pv), tip: '活动页被访问的总次数', series: series.pv },
      { key: 'sharers', label: '有分享的团员数', value: countText(hasStats.value, c?.sharers), tip: '转发分享活动的团员人数', series: series.sharers },
      { key: 'totalSubs', label: '累计订阅人数', value: countText(hasStats.value, c?.totalSubs), tip: '累计订阅开团提醒的人数', series: series.totalSubs },
      { key: 'newSubs', label: '新增订阅人数', value: countText(hasStats.value, c?.newSubs), tip: '统计周期内新增订阅的人数', series: series.newSubs }
    ],
    用户分析: [
      { key: 'newBuyers', label: '下单新用户', value: countText(hasStats.value, c?.newBuyers), tip: '首次下单的新用户数', series: series.newBuyers },
      { key: 'oldBuyers', label: '下单老用户', value: countText(hasStats.value, c?.oldBuyers), tip: '复购下单的老用户数', series: series.totalOrderUsers },
      { key: 'returnBuyers', label: '回流下单用户', value: countText(hasStats.value, c?.returnBuyers), tip: '沉默后再次下单的回流用户数', series: series.totalOrderUsers },
      { key: 'silentUsers', label: '累计沉默用户', value: countText(hasStats.value, c?.silentUsers), tip: '长期未再下单的累计用户数', series: series.totalOrderUsers }
    ],
    用户属性: [
      { key: 'totalMembers', label: '团员总人数', value: countText(hasStats.value, c?.totalMembers), tip: '截至统计日累计团员总数', series: series.newMembers },
      { key: 'newMembers', label: '新增团员人数', value: countText(hasStats.value, c?.newMembers), tip: '统计周期内新增的团员人数', series: series.newMembers },
      { key: 'vipTotal', label: '会员总人数', value: countText(hasStats.value, c?.vipTotal), tip: '当前有效会员总数', series: series.newMembers },
      { key: 'nonVipTotal', label: '非会员人数', value: countText(hasStats.value, c?.nonVipTotal), tip: '非会员团员人数', series: series.newMembers },
      { key: 'newVip', label: '新增会员人数', value: countText(hasStats.value, c?.newVip), tip: '统计周期内新增会员人数', series: series.newMembers },
      { key: 'upgradeVip', label: '会员升级人数', value: displayValue(false, ''), tip: '统计周期内等级提升的会员人数' }
    ]
  }
  return maps[customerSubTab.value] || []
})
const currentCustomerMetricObj = computed(
  () => currentCustomerMetrics.value.find(m => m.key === customerActiveMetric.value) || currentCustomerMetrics.value[0]
)
function selectCustomerSubTab(st: string) {
  customerSubTab.value = st
  const list = currentCustomerMetrics.value
  if (list.length > 0) customerActiveMetric.value = list[0].key
}

const genderRows = computed(() => [])
const ageRows = computed(() => [])

const goodsSubTab = ref('团购数据')
const goodsKeyword = ref('')
const appliedGoodsKeyword = ref('')
const groupDataRows = computed(() => {
  const rows = stats.value?.goods?.groups
  if (!Array.isArray(rows)) return []
  return rows.map((row: any) => ({
    name: row.name,
    thumbText: String(row.name || '团').slice(0, 1),
    views: row.views,
    joiners: row.joiners,
    conversion: row.conversion,
    payAmountText: `￥${row.payAmountYuan}`,
    orderCount: row.orderCount,
    refundAmountText: `￥${row.refundAmountYuan}`
  }))
})
const goodsDataRows = computed(() => {
  const rows = stats.value?.goods?.products
  if (!Array.isArray(rows)) return []
  return rows.map((row: any) => ({
    name: row.name,
    thumbText: String(row.name || '商').slice(0, 1),
    sales: row.sales,
    payAmount: row.payAmountYuan,
    refundAmount: row.refundAmountYuan
  }))
})
function applyGoodsKeyword() {
  appliedGoodsKeyword.value = goodsKeyword.value.trim()
  loadCurrentModule()
}

const fulfillGuideVisible = ref(false)
const fulfillView = computed(() => {
  const f = stats.value?.fulfill
  const ok = hasStats.value
  return {
    expressPendingShip: countText(ok, f?.express?.pendingShipCount),
    expressShipRate: rateText(ok, f?.express?.shipRate),
    expressPendingReceive: countText(ok, f?.express?.pendingReceiveCount),
    expressReceiveRate: rateText(ok, f?.express?.receiveRate),
    pickupPendingReceive: countText(ok, f?.pickup?.pendingReceiveCount),
    pickupReceiveRate: rateText(ok, f?.pickup?.receiveRate)
  }
})

const marketingActiveMetric = ref('vipDiscount')
const marketingSpendText = computed(() => fenText(hasStats.value, stats.value?.marketing?.spendFen))
const marketingSpendSeries = computed(() => seriesOf(['marketing', 'series', 'spendFen'], true))
const marketingDonutSegments = computed<DonutSeg[]>(() => {
  const rows = stats.value?.marketing?.breakdown
  const colors = ['#10b981', '#f59e0b', '#6366f1']
  if (!Array.isArray(rows)) return []
  return rows.map((row: any, idx: number) => ({
    label: row.label,
    color: colors[idx % colors.length],
    value: Number(row.amountFen || 0),
    money: true
  }))
})
const marketingMetrics = computed<MetricCard[]>(() => {
  const m = stats.value?.marketing
  const series = m?.series || {}
  return [
    { key: 'vipDiscount', label: '会员折扣', value: fenText(hasStats.value, m?.memberDiscountFen), tip: '会员折扣产生的优惠总额', series: moneySeries(series.memberDiscountFen) },
    { key: 'vipOrders', label: '会员订单数', value: countText(hasStats.value, m?.vipOrders), tip: '使用会员权益的订单数', series: series.vipOrders },
    { key: 'vipOrderAmount', label: '会员订单金额', value: fenText(hasStats.value, m?.vipOrderAmountFen), tip: '会员订单总金额', series: moneySeries(series.vipOrderAmountFen) },
    { key: 'vipIncome', label: '会员收入', value: fenText(hasStats.value, m?.vipIncomeFen), tip: '会员订单带来的净收入', series: moneySeries(series.vipIncomeFen) },
    { key: 'newFirstDiscount', label: '新人首单优惠', value: displayValue(false, ''), tip: '新人首单优惠支出' },
    { key: 'fullReduction', label: '满减优惠', value: fenText(hasStats.value, m?.fullReductionFen), tip: '满减活动优惠支出', series: moneySeries(series.fullReductionFen) },
    { key: 'pointsDiscount', label: '积分优惠', value: displayValue(false, ''), tip: '积分抵扣优惠支出' },
    { key: 'wheelDiscount', label: '转盘优惠', value: displayValue(false, ''), tip: '大转盘活动优惠支出' },
    { key: 'boostDiscount', label: '助力优惠', value: displayValue(false, ''), tip: '助力活动优惠支出' },
    { key: 'multiDiscount', label: '多件多折', value: displayValue(false, ''), tip: '多件多折活动优惠支出' }
  ]
})
const mktStripRef = ref<HTMLElement | null>(null)
function scrollMarketingStrip() {
  if (mktStripRef.value) {
    mktStripRef.value.scrollBy({ left: 320, behavior: 'smooth' })
  }
}

async function loadCurrentModule() {
  loading.value = true
  loadError.value = ''
  try {
    const range = currentRange()
    const result = await fetchDataCenterStats({
      ...range,
      keyword: appliedGoodsKeyword.value || undefined
    })
    stats.value = result
    updatedAt.value = formatChinaDateTime()
  } catch (err: any) {
    stats.value = null
    loadError.value = err?.message || '加载统计失败'
    ElMessage.error(loadError.value)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadCurrentModule()
})

watch(
  [
    activeModule,
    overviewPeriod,
    stdPeriod,
    goodsPeriod,
    portraitPeriod,
    customerSubTab,
    goodsSubTab,
    singleDay,
    selectedMonth,
    customDateRange,
    fulfillMonth
  ],
  () => {
    loadCurrentModule()
  },
  { deep: true }
)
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

.dc-status-banner {
  background: #fff;
  border: 1px solid #f0f2f5;
  border-radius: 4px;
  padding: 10px 16px;
  font-size: 13px;
  color: #8c8c8c;
}

.dc-status-banner.error {
  color: #cf1322;
  border-color: #ffccc7;
  background: #fff2f0;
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

.empty-block {
  min-height: 88px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8c8c8c;
  font-size: 13px;
  background: #fafafa;
  border: 1px dashed #e5e7eb;
  border-radius: 4px;
  margin-bottom: 12px;
}

.donut-empty {
  width: 220px;
  height: 220px;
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
