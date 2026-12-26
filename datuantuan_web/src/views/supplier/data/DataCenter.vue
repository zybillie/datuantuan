<template>
  <div class="sup-page">
    <!-- 顶部 Tab + 筛选区 -->
    <div class="sup-card">
      <div class="status-tabs">
        <button
          v-for="tab in TABS"
          :key="tab.key"
          type="button"
          class="status-tab"
          :class="{ active: activeTab === tab.key }"
          @click="handleTabChange(tab.key)"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- 销售数据筛选 -->
      <div v-if="activeTab === 'sales'" class="filter-row">
        <div class="filter-item">
          <label>团长</label>
          <el-select v-model="salesFilter.leader" filterable placeholder="全部" style="width: 195px">
            <el-option label="全部" value="全部" />
            <el-option label="没有更多了" value="__none__" disabled />
          </el-select>
        </div>
        <div class="filter-item">
          <label>时间</label>
          <el-select v-model="salesFilter.time" style="width: 195px">
            <el-option v-for="o in TIME_OPTS" :key="o" :label="o" :value="o" />
          </el-select>
        </div>
        <div class="filter-actions">
          <el-button type="primary" color="#2d68f2" @click="loadActiveTab">查询</el-button>
          <el-button @click="resetSales">重置</el-button>
        </div>
      </div>

      <!-- 商品数据筛选 -->
      <div v-else-if="activeTab === 'goods'" class="filter-row">
        <div class="filter-item">
          <label>团长</label>
          <el-select v-model="goodsFilter.leader" filterable placeholder="全部" style="width: 185px">
            <el-option label="全部" value="全部" />
            <el-option label="没有更多了" value="__none__" disabled />
          </el-select>
        </div>
        <div class="filter-item">
          <label>团购活动</label>
          <el-select v-model="goodsFilter.activity" placeholder="全部" style="width: 185px" no-data-text="无结果">
            <el-option label="全部" value="全部" />
          </el-select>
        </div>
        <div class="filter-item">
          <label>商品</label>
          <el-select v-model="goodsFilter.goods" placeholder="全部" style="width: 185px" no-data-text="无结果">
            <el-option label="全部" value="全部" />
          </el-select>
        </div>
        <div class="filter-actions">
          <el-button type="primary" color="#2d68f2" @click="loadActiveTab">查询</el-button>
          <el-button @click="resetGoods">重置</el-button>
        </div>
      </div>

      <!-- 未支付数据筛选 -->
      <div v-else-if="activeTab === 'unpay'" class="filter-row">
        <div class="filter-item">
          <label>团长</label>
          <el-select v-model="unpayFilter.leader" filterable placeholder="全部" style="width: 195px">
            <el-option label="全部" value="全部" />
            <el-option label="没有更多了" value="__none__" disabled />
          </el-select>
        </div>
        <div class="filter-actions">
          <el-button type="primary" color="#2d68f2" @click="loadActiveTab">查询</el-button>
          <el-button @click="resetUnpay">重置</el-button>
        </div>
      </div>

      <!-- 售后明细筛选 -->
      <div v-else class="filter-row">
        <div class="filter-item">
          <label>团长</label>
          <el-select v-model="aftersaleFilter.leader" filterable placeholder="全部" style="width: 165px">
            <el-option label="全部" value="全部" />
            <el-option label="没有更多了" value="__none__" disabled />
          </el-select>
        </div>
        <div class="filter-item">
          <label>采购订单号</label>
          <el-input v-model="aftersaleFilter.orderSn" placeholder="请输入采购订单号" style="width: 170px" clearable />
        </div>
        <div class="filter-item">
          <label>结算单号</label>
          <el-input v-model="aftersaleFilter.settleSn" placeholder="请输入结算单号" style="width: 170px" clearable />
        </div>
        <div class="filter-item">
          <label>服务消费单号</label>
          <el-input v-model="aftersaleFilter.serviceSn" placeholder="请输入服务消费单号" style="width: 170px" clearable />
        </div>
        <div class="filter-item">
          <label>时间</label>
          <el-select v-model="aftersaleFilter.timePreset" style="width: 96px">
            <el-option v-for="o in AFTERSALE_TIME_PRESETS" :key="o" :label="o" :value="o" />
          </el-select>
          <el-date-picker
            v-model="aftersaleFilter.timeRange"
            type="daterange"
            range-separator="~"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            value-format="YYYY-MM-DD"
            style="width: 230px"
          />
        </div>
        <div class="filter-actions">
          <el-button type="primary" color="#2d68f2" @click="loadActiveTab">查询</el-button>
          <el-button @click="resetAftersale">重置</el-button>
        </div>
      </div>
    </div>

    <div v-if="unavailable" class="sup-card data-unavailable">数据暂不可用</div>

    <!-- 列表卡片 -->
    <div class="sup-card">
      <!-- 销售数据 -->
      <template v-if="activeTab === 'sales'">
        <div class="table-meta-bar">
          <span>已筛选{{ unavailable ? '-' : total }}条</span>
          <el-checkbox v-model="hideSummary" border size="small">不显示合计值</el-checkbox>
          <span class="update-time">数据更新时间：{{ updatedAtText }}</span>
        </div>

        <el-table v-loading="loading" :data="rows" border :empty-text="unavailable ? '数据暂不可用' : '暂无数据'" header-cell-class-name="sup-th">
          <el-table-column prop="index" label="序号" width="68" />
          <el-table-column prop="leader" label="团长" min-width="130" />
          <el-table-column prop="pushedCount" sortable min-width="130">
            <template #header>
              <span class="th-2line"><span>采购订单数 <el-icon class="th-q"><QuestionFilled /></el-icon></span><span class="th-sub">(已推单)</span></span>
            </template>
          </el-table-column>
          <el-table-column prop="paidCount" sortable min-width="130">
            <template #header>
              <span class="th-2line"><span>采购订单数 <el-icon class="th-q"><QuestionFilled /></el-icon></span><span class="th-sub">(已支付)</span></span>
            </template>
          </el-table-column>
          <el-table-column prop="paidAmount" sortable min-width="140">
            <template #header>
              <span class="th-2line"><span>采购订单金额 <el-icon class="th-q"><QuestionFilled /></el-icon></span><span class="th-sub">(已支付)</span></span>
            </template>
          </el-table-column>
          <el-table-column prop="refundAmount" sortable min-width="140">
            <template #header>
              <span class="th-2line"><span>采购订单金额 <el-icon class="th-q"><QuestionFilled /></el-icon></span><span class="th-sub">(已退款)</span></span>
            </template>
          </el-table-column>
          <el-table-column prop="refundCount" sortable width="115">
            <template #header>
              <span class="th-inline">退款笔数 <el-icon class="th-q"><QuestionFilled /></el-icon></span>
            </template>
          </el-table-column>
          <el-table-column prop="settleCreated" sortable min-width="125">
            <template #header>
              <span class="th-2line"><span>结算单数 <el-icon class="th-q"><QuestionFilled /></el-icon></span><span class="th-sub">(已创单)</span></span>
            </template>
          </el-table-column>
          <el-table-column prop="settlePaid" sortable min-width="125">
            <template #header>
              <span class="th-2line"><span>结算单数 <el-icon class="th-q"><QuestionFilled /></el-icon></span><span class="th-sub">(已支付)</span></span>
            </template>
          </el-table-column>
        </el-table>
      </template>

      <!-- 商品数据 -->
      <template v-else-if="activeTab === 'goods'">
        <div class="table-meta-bar">
          <span>已筛选{{ unavailable ? '-' : total }}条</span>
          <span class="update-time">数据更新时间：{{ updatedAtText }}</span>
        </div>

        <el-table v-loading="loading" :data="rows" border :empty-text="unavailable ? '数据暂不可用' : '暂无数据'" header-cell-class-name="sup-th">
          <el-table-column prop="index" label="序号" width="80" />
          <el-table-column prop="goodsName" label="商品名称" min-width="220" />
          <el-table-column prop="leader" label="团长" min-width="150" />
          <el-table-column prop="salesCount" sortable width="150">
            <template #header><span class="th-inline">销售数量 <el-icon class="th-q"><QuestionFilled /></el-icon></span></template>
          </el-table-column>
          <el-table-column prop="salesAmount" sortable width="150">
            <template #header><span class="th-inline">销售金额 <el-icon class="th-q"><QuestionFilled /></el-icon></span></template>
          </el-table-column>
          <el-table-column prop="refundAmount" sortable width="150">
            <template #header><span class="th-inline">退款金额 <el-icon class="th-q"><QuestionFilled /></el-icon></span></template>
          </el-table-column>
        </el-table>
      </template>

      <!-- 未支付数据 -->
      <template v-else-if="activeTab === 'unpay'">
        <div class="table-meta-bar">
          <span class="update-time">数据更新时间：{{ updatedAtText }}</span>
        </div>
        <div class="unpay-warn">
          <el-icon class="warn-icon"><WarningFilled /></el-icon>
          <span>为避免产生货款损失，建议您对已支付的采购订单进行发货。如您坚持对未支付的采购订单先行发货，请确保已与团长签订相关法律协议！</span>
        </div>

        <el-table v-loading="loading" :data="rows" border :empty-text="unavailable ? '数据暂不可用' : '暂无数据'" header-cell-class-name="sup-th">
          <el-table-column prop="index" label="序号" width="70" />
          <el-table-column prop="leader" label="团长" min-width="130" />
          <el-table-column prop="unpaidCount" label="未支付采购订单数" min-width="140" />
          <el-table-column prop="unpaidAmount" label="未支付采购订单金额" min-width="150" />
          <el-table-column prop="unpaidShippedCount" label="未支付且已发货采购订单数" min-width="175" />
          <el-table-column prop="unpaidShippedAmount" label="未支付且已发货采购订单金额" min-width="185" />
          <el-table-column min-width="220">
            <template #header>
              <span>未支付且未设置供货价的采购订单数 </span>
              <a class="inline-link" href="javascript:void(0)" @click="ElMessage.info('请前往渠道商品页设置供货价')">去设置</a>
            </template>
            <template #default="{ row }">{{ unavailable ? '-' : (row.unpricedCount ?? '-') }}</template>
          </el-table-column>
        </el-table>
      </template>

      <!-- 售后明细 -->
      <template v-else>
        <div class="aftersale-meta-bar">
          <div class="refund-summary">
            <span>退款总金额：￥{{ unavailable ? '-' : refundTotalYuan }}</span>
            <span>退款总笔数：{{ unavailable ? '-' : total }}</span>
          </div>
          <el-button type="primary" color="#2d68f2" @click="exportAftersales">导出售后明细</el-button>
        </div>

        <el-table v-loading="loading" :data="rows" border :empty-text="unavailable ? '数据暂不可用' : '暂无数据'" header-cell-class-name="sup-th">
          <el-table-column prop="refundTime" label="退款时间" min-width="160" />
          <el-table-column prop="orderSn" label="采购订单号" min-width="180" />
          <el-table-column prop="refundAmount" label="退款金额" width="140" />
          <el-table-column prop="settleSn" label="结算单号" min-width="180" />
          <el-table-column prop="leader" label="团长" min-width="150" />
        </el-table>
      </template>

      <div class="sup-pagination">
        <span>共有 {{ unavailable ? '-' : total }} 条</span>
        <span class="page-size-label">每页</span>
        <el-select v-model="pageSize" size="small" style="width: 66px" @change="loadActiveTab">
          <el-option :value="10" label="10" />
          <el-option :value="20" label="20" />
          <el-option :value="25" label="25" />
          <el-option :value="30" label="30" />
          <el-option :value="40" label="40" />
        </el-select>
        <span>条</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { QuestionFilled, WarningFilled } from '@element-plus/icons-vue'
import {
  queryDataCenterAftersales,
  queryDataCenterGoods,
  queryDataCenterOverview,
  queryDataCenterUnpay
} from '@/api/supplierTrackB'

const TABS = [
  { key: 'sales', label: '销售数据', hash: '' },
  { key: 'goods', label: '商品数据', hash: '#2' },
  { key: 'unpay', label: '未支付数据', hash: '#4' },
  { key: 'aftersale', label: '售后明细', hash: '#3' }
] as const

type TabKey = typeof TABS[number]['key']

const AFTERSALE_TIME_PRESETS = ['全部', '今日', '昨日', '近7天', '近30天']
const TIME_OPTS = ['昨日', '近3天', '近7天', '本月', '自然月']

const activeTab = ref<TabKey>('sales')
const loading = ref(false)
const rows = ref<any[]>([])
const total = ref(0)
const totalRefundAmount = ref(0)
const pageSize = ref(10)
const hideSummary = ref(true)
const unavailable = ref(false)
const updatedAt = ref('')

const refundTotalYuan = computed(() => (totalRefundAmount.value / 100).toFixed(2))
const updatedAtText = computed(() => (unavailable.value || !updatedAt.value ? '暂不可用' : updatedAt.value))

const salesFilter = reactive({ leader: '全部', time: '昨日' })
const goodsFilter = reactive({ leader: '全部', activity: '全部', goods: '全部' })
const unpayFilter = reactive({ leader: '全部' })
const aftersaleFilter = reactive({
  leader: '全部',
  orderSn: '',
  settleSn: '',
  serviceSn: '',
  timePreset: '全部',
  timeRange: [] as string[]
})

const loadActiveTab = async () => {
  loading.value = true
  unavailable.value = false
  try {
    let res: any
    if (activeTab.value === 'sales') {
      res = await queryDataCenterOverview({ ...salesFilter, pageSize: pageSize.value })
    } else if (activeTab.value === 'goods') {
      res = await queryDataCenterGoods({ ...goodsFilter, pageSize: pageSize.value })
    } else if (activeTab.value === 'unpay') {
      res = await queryDataCenterUnpay({ ...unpayFilter, pageSize: pageSize.value })
    } else {
      res = await queryDataCenterAftersales({ ...aftersaleFilter, pageSize: pageSize.value })
      totalRefundAmount.value = res.result.total_refund_amount || 0
    }
    rows.value = res.result.records || []
    total.value = res.result.total || 0
    updatedAt.value = String(res.result.updated_at || '')
  } catch (err: any) {
    rows.value = []
    total.value = 0
    totalRefundAmount.value = 0
    updatedAt.value = ''
    unavailable.value = true
    ElMessage.error(err?.message || '数据暂不可用')
  } finally {
    loading.value = false
  }
}

const exportAftersales = async () => {
  try {
    const res = await queryDataCenterAftersales({ ...aftersaleFilter, pageSize: 1000 })
    const records = res.result.records || []
    if (!records.length) {
      ElMessage.warning('暂无售后明细可导出')
      return
    }
    const header = ['退款时间', '采购订单号', '退款金额', '结算单号', '团长']
    const lines = [
      header.join(','),
      ...records.map((row: any) =>
        [row.refundTime, row.orderSn, row.refundAmount, row.settleSn, row.leader]
          .map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`)
          .join(',')
      )
    ]
    const blob = new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `supplier-aftersales-${Date.now()}.csv`
    link.click()
    URL.revokeObjectURL(url)
  } catch (err: any) {
    ElMessage.error(err?.message || '数据暂不可用')
  }
}

const handleTabChange = (key: TabKey) => {
  activeTab.value = key
  pageSize.value = key === 'unpay' ? 25 : 10
  const found = TABS.find(t => t.key === key)
  if (found && typeof window !== 'undefined') {
    window.history.replaceState(null, '', window.location.pathname + found.hash)
  }
  loadActiveTab()
}

const resetSales = () => {
  salesFilter.leader = '全部'
  salesFilter.time = '昨日'
  loadActiveTab()
}

const resetGoods = () => {
  goodsFilter.leader = '全部'
  goodsFilter.activity = '全部'
  goodsFilter.goods = '全部'
  loadActiveTab()
}

const resetUnpay = () => {
  unpayFilter.leader = '全部'
  loadActiveTab()
}

const resetAftersale = () => {
  aftersaleFilter.leader = '全部'
  aftersaleFilter.orderSn = ''
  aftersaleFilter.settleSn = ''
  aftersaleFilter.serviceSn = ''
  aftersaleFilter.timePreset = '全部'
  aftersaleFilter.timeRange = []
  loadActiveTab()
}

onMounted(() => {
  const hash = window.location.hash
  if (hash === '#2') activeTab.value = 'goods'
  else if (hash === '#4') activeTab.value = 'unpay'
  else if (hash === '#3') activeTab.value = 'aftersale'
  loadActiveTab()
})
</script>

<style scoped lang="scss">
.sup-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sup-card {
  background: #fff;
  border-radius: 4px;
  padding: 16px 20px;
}

.data-unavailable {
  color: #e64a3b;
  font-size: 13px;
}

.status-tabs {
  display: flex;
  gap: 24px;
  border-bottom: 1px solid #ebedf0;
  margin-bottom: 16px;
}

.status-tab {
  background: transparent;
  border: none;
  padding: 4px 2px 12px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  border-bottom: 2px solid transparent;

  &.active {
    color: #2d68f2;
    font-weight: 500;
    border-bottom-color: #2d68f2;
  }
}

.filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 18px;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 8px;

  label {
    font-size: 13px;
    color: #333;
    white-space: nowrap;
  }
}

.filter-actions {
  display: flex;
  gap: 8px;
}

.table-meta-bar {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 13px;
  color: #606266;
  margin-bottom: 12px;

  .update-time {
    color: #606266;
  }
}

.unpay-warn {
  background: #fffbe6;
  border: 1px solid #ffe58f;
  border-radius: 4px;
  padding: 9px 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #333;
  margin-bottom: 12px;

  .warn-icon {
    color: #faad14;
    font-size: 15px;
  }
}

.aftersale-meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.refund-summary {
  display: flex;
  gap: 20px;
  font-size: 13px;
  color: #333;
  font-weight: 500;
}

.inline-link {
  color: #2d68f2;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

:deep(.sup-th) {
  background: #fafafa !important;
  color: #333;
  font-weight: 500;
  font-size: 12px;
}

.sup-pagination {
  margin-top: 14px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #606266;

  .page-size-label {
    margin-left: 8px;
  }
}
.th-2line {
  display: inline-flex;
  flex-direction: column;
  line-height: 1.35;
  vertical-align: middle;

  .th-sub {
    font-size: 11px;
    color: #606266;
    font-weight: 400;
  }
}

.th-inline {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

.th-q {
  font-size: 12px;
  color: #9ca3af;
  vertical-align: -1px;
}
</style>
