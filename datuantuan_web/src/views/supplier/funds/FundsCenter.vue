<template>
  <div class="sup-page">
    <div v-if="loadError" class="sup-card funds-error">加载失败：{{ loadError }}</div>

    <!-- 顶部资金概览双卡片 -->
    <div class="funds-top-grid">
      <div class="funds-summary-card">
        <div class="card-head">
          <span class="card-label">总金额<span class="unit">（元）</span></span>
          <a
            class="detail-link"
            href="/supplier/funds"
          >
            明细
          </a>
        </div>
        <div class="amount-row">
          <span class="amount-num">{{ totalBalanceYuan }}</span>
          <span class="withdrawable-text">可提现余额：{{ withdrawableYuan }}</span>
        </div>
        <div class="card-tip">
          <el-icon><InfoFilled /></el-icon>
          <span>资金到账时间预计有1分钟延迟，请耐心等待</span>
        </div>
      </div>

      <div class="funds-summary-card">
        <div class="card-head">
          <span class="card-label">
            资金限制
            <el-tooltip content="账户因售后或风控暂时限制提现的资金" placement="top">
              <el-icon class="q-icon"><QuestionFilled /></el-icon>
            </el-tooltip>
          </span>
        </div>
        <div class="amount-row">
          <span class="amount-num">{{ limitedBalanceYuan }}</span>
        </div>
        <div class="card-tip">
          <el-icon><InfoFilled /></el-icon>
          <span>请前往小程序查看详情</span>
        </div>
      </div>
    </div>

    <!-- 主白卡片：收支明细 / 提现记录 -->
    <div class="sup-card">
      <div class="status-tabs">
        <button
          v-for="tab in TABS"
          :key="tab"
          type="button"
          class="status-tab"
          :class="{ active: activeTab === tab }"
          @click="handleTabChange(tab)"
        >
          {{ tab }}
        </button>
      </div>

      <!-- Tab 1: 收支明细 -->
      <template v-if="activeTab === '收支明细'">
        <div class="funds-filters">
          <div class="filter-row">
            <div class="filter-item">
              <label>时间</label>
              <el-date-picker
                v-model="filters.timeRange"
                type="daterange"
                range-separator="~"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                value-format="YYYY-MM-DD"
                style="width: 260px"
              />
            </div>
            <div class="filter-item">
              <label>结算单号</label>
              <el-input v-model="filters.settleSn" placeholder="请输入结算单号" style="width: 200px" clearable />
            </div>
          </div>

          <div class="filter-row">
            <div class="filter-item">
              <label>财务类型</label>
              <el-checkbox-group v-model="filters.financeTypes">
                <el-checkbox v-for="t in FINANCE_TYPES" :key="t" :label="t">{{ t }}</el-checkbox>
              </el-checkbox-group>
            </div>
            <div class="filter-item">
              <label>团长名称</label>
              <el-select v-model="filters.leaderName" placeholder="请输入团长名称" filterable clearable style="width: 190px" no-data-text="无结果">
                <el-option v-for="o in []" :key="o" :label="o" :value="o" />
              </el-select>
            </div>
            <div class="filter-actions">
              <el-button type="primary" color="#2d68f2" @click="handleSearch">查询</el-button>
              <el-button @click="handleReset">重置</el-button>
              <el-button @click="handleExport">导出</el-button>
            </div>
          </div>
        </div>

        <!-- 4 项收支汇总条 -->
        <div class="kpi-strip">
          <div class="kpi-item">
            <div class="kpi-title">收入金额(元)</div>
            <div class="kpi-val income">+{{ overview.total_income_amount }}</div>
          </div>
          <div class="kpi-item">
            <div class="kpi-title">收入笔数</div>
            <div class="kpi-val">{{ overview.total_income_num }}</div>
          </div>
          <div class="kpi-item">
            <div class="kpi-title">支出金额(元)</div>
            <div class="kpi-val">-{{ overview.total_outcome_amount }}</div>
          </div>
          <div class="kpi-item">
            <div class="kpi-title">支出笔数</div>
            <div class="kpi-val">{{ overview.total_outcome_num }}</div>
          </div>
        </div>

        <el-table
          v-loading="loading"
          :data="flowRows"
          border
          empty-text="暂无数据"
          header-cell-class-name="sup-th"
        >
          <el-table-column prop="entryTime" label="入账时间" sortable min-width="150" />
          <el-table-column prop="settleSn" label="结算单号" min-width="160" />
          <el-table-column prop="financeType" label="财务类型" width="130" />
          <el-table-column prop="leaderName" label="团长名称" min-width="150" />
          <el-table-column prop="amount" label="收支金额(元)" width="140" />
          <el-table-column prop="remark" label="备注" min-width="150" />
        </el-table>

        <div class="sup-pagination">
          <span>共有 {{ flowTotal }} 条</span>
          <span class="page-size-label">每页</span>
          <el-select v-model="pageSize" size="small" style="width: 66px" @change="handleSearch">
            <el-option :value="10" label="10" />
            <el-option :value="20" label="20" />
            <el-option :value="50" label="50" />
            <el-option :value="100" label="100" />
          </el-select>
          <span>条</span>
        </div>

        <!-- 常见问题 -->
        <div class="faq-box">
          <div class="faq-heading">常见问题</div>
          <div class="faq-item">
            <div class="faq-q">1. 账户收支查询规则是什么？</div>
            <div class="faq-a">账户收支可以实时查询货款账户收支情况，最长可支持查询时间跨度为31天，最多可支持查询50万条明细</div>
          </div>
          <div class="faq-item">
            <div class="faq-q">2. 账单导出规则是什么？</div>
            <div class="faq-a">货款明细账单导出最大支持100万条，每次自定义导出的时间间隔至少10分钟。日汇总及月汇总账单暂不支持导出。</div>
          </div>
        </div>
      </template>

      <!-- Tab 2: 提现记录 -->
      <template v-else>
        <div class="withdraw-subbar">
          <div class="withdraw-seg">
            <button
              type="button"
              class="withdraw-seg-btn"
              :class="{ active: withdrawChannel === 'wechat' }"
              @click="handleWithdrawChannel('wechat')"
            >
              提现至微信零钱
            </button>
            <button
              type="button"
              class="withdraw-seg-btn"
              :class="{ active: withdrawChannel === 'bank' }"
              @click="handleWithdrawChannel('bank')"
            >
              提现至银行卡
            </button>
          </div>
          <el-tooltip content="提现至微信零钱一般实时到账，提现至银行卡一般1-3个工作日到账" placement="top">
            <span class="withdraw-tip">
              提现到账时间说明
              <el-icon><QuestionFilled /></el-icon>
            </span>
          </el-tooltip>
        </div>

        <el-table
          v-loading="loading"
          :data="withdrawRows"
          border
          empty-text="暂无数据"
          header-cell-class-name="sup-th"
        >
          <el-table-column prop="withdrawTime" label="提现时间" min-width="200" />
          <el-table-column prop="withdrawAmount" label="提现金额（元）" min-width="180" />
          <el-table-column prop="withdrawStatus" label="提现状态" min-width="180" />
        </el-table>

        <div class="sup-pagination">
          <span>共有 {{ withdrawTotal }} 条</span>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { InfoFilled, QuestionFilled } from '@element-plus/icons-vue'
import {
  fetchFundsOverview,
  fetchSupplierUserInfo,
  queryFundsFlow,
  queryWithdrawList,
  submitFinanceWithdraw
} from '@/api/supplierTrackB'

const TABS = ['收支明细', '提现记录']
const FINANCE_TYPES = ['交易收入', '技术服务费', '退款', '退服务费', '其他']

const activeTab = ref('收支明细')
const withdrawChannel = ref<'wechat' | 'bank'>('wechat')
const handleWithdrawChannel = (ch: 'wechat' | 'bank') => {
  withdrawChannel.value = ch
  loadWithdraw()
}
const loading = ref(false)
const pageSize = ref(10)
const loadError = ref('')
const balanceReady = ref(false)

const userBalance = reactive({
  available: 0,
  withdrawable: 0,
  limited: 0
})

const totalBalanceYuan = computed(() => (balanceReady.value ? (userBalance.available / 100).toFixed(2) : '-'))
const withdrawableYuan = computed(() => (balanceReady.value ? (userBalance.withdrawable / 100).toFixed(2) : '-'))
const limitedBalanceYuan = computed(() =>
  balanceReady.value ? (userBalance.limited / 100).toFixed(2) : '-'
)

const overview = reactive({
  total_income_amount: 0,
  total_income_num: 0,
  total_outcome_amount: 0,
  total_outcome_num: 0
})

const flowRows = ref<any[]>([])
const flowTotal = ref(0)
const withdrawRows = ref<any[]>([])
const withdrawTotal = ref(0)

const createDefaultFilters = () => ({
  timeRange: [] as string[],
  settleSn: '',
  financeTypes: ['交易收入'],
  leaderName: ''
})

const filters = reactive(createDefaultFilters())

const loadData = async () => {
  loading.value = true
  loadError.value = ''
  try {
    const [uRes, ovRes, flowRes, wRes] = await Promise.all([
      fetchSupplierUserInfo(),
      fetchFundsOverview(filters),
      queryFundsFlow({ ...filters, pageSize: pageSize.value }),
      queryWithdrawList({ pageSize: pageSize.value })
    ])
    userBalance.available = Number(uRes.available_balance || 0)
    userBalance.withdrawable = Number(uRes.withdrawable_amt || 0)
    userBalance.limited = Number(uRes.limited_balance || 0)
    balanceReady.value = true
    Object.assign(overview, ovRes.result)
    flowRows.value = flowRes.result.fund_flow_list || []
    flowTotal.value = flowRes.result.total || 0
    withdrawRows.value = wRes.result.wx_withdraw_vos || []
    withdrawTotal.value = wRes.result.total || 0
  } catch (err: any) {
    balanceReady.value = false
    userBalance.available = 0
    userBalance.withdrawable = 0
    userBalance.limited = 0
    overview.total_income_amount = 0
    overview.total_income_num = 0
    overview.total_outcome_amount = 0
    overview.total_outcome_num = 0
    flowRows.value = []
    flowTotal.value = 0
    withdrawRows.value = []
    withdrawTotal.value = 0
    loadError.value = err?.message || '加载资金数据失败'
    ElMessage.error(loadError.value)
  } finally {
    loading.value = false
  }
}

const submitWithdraw = async (amountYuan: number) => {
  try {
    await submitFinanceWithdraw(amountYuan)
    await loadData()
    ElMessage.success('提现申请已提交')
  } catch (err: any) {
    ElMessage.error(err?.message || '提现失败')
  }
}

const handleTabChange = (tab: string) => {
  activeTab.value = tab
}

const handleSearch = () => loadData()

const handleReset = () => {
  Object.assign(filters, createDefaultFilters())
  loadData()
}

const handleExport = async () => {
  try {
    const flowRes = await queryFundsFlow({ ...filters, pageSize: 1000 })
    const list = flowRes.result.fund_flow_list || []
    if (list.length === 0) {
      ElMessage.warning('无数据可导出')
      return
    }
    const header = ['入账时间', '结算单号', '财务类型', '团长名称', '收支金额(元)', '备注']
    const lines = [
      header.join(','),
      ...list.map((row: any) =>
        [row.entryTime, row.settleSn, row.financeType, row.leaderName, row.amount, row.remark]
          .map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`)
          .join(',')
      )
    ]
    const blob = new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `supplier-funds-${Date.now()}.csv`
    link.click()
    URL.revokeObjectURL(url)
    ElMessage.success('导出完成')
  } catch (err: any) {
    ElMessage.error(err?.message || '导出失败')
  }
}

onMounted(loadData)
</script>

<style scoped lang="scss">
.sup-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.funds-error {
  color: #e64a3b;
  font-size: 13px;
}

.funds-top-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.funds-summary-card {
  background: #fff;
  border-radius: 4px;
  padding: 18px 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.card-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.card-label {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  display: inline-flex;
  align-items: center;
  gap: 4px;

  .unit {
    font-size: 12px;
    font-weight: 400;
    color: #606266;
  }

  .q-icon {
    color: #9ca3af;
    font-size: 14px;
  }
}

.detail-link {
  font-size: 12px;
  color: #2d68f2;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

.amount-row {
  display: flex;
  align-items: baseline;
  gap: 14px;
}

.amount-num {
  font-size: 28px;
  font-weight: 600;
  color: #ff6a29;
  line-height: 1.1;
}

.withdrawable-text {
  font-size: 13px;
  color: #333;
}

.card-tip {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: #9ca3af;
}

.sup-card {
  background: #fff;
  border-radius: 4px;
  padding: 16px 20px 22px;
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

.funds-filters {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 16px;
}

.filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 22px;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 10px;

  > label {
    width: 58px;
    text-align: right;
    font-size: 13px;
    color: #333;
    flex-shrink: 0;
  }
}

.filter-actions {
  display: flex;
  gap: 8px;
}

.kpi-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border: 1px solid #f0f0f0;
  border-radius: 4px;
  padding: 16px 0;
  margin-bottom: 16px;
  background: #fff;
}

.kpi-item {
  text-align: center;
  border-right: 1px solid #f0f0f0;

  &:last-child {
    border-right: none;
  }
}

.kpi-title {
  font-size: 12px;
  color: #606266;
  margin-bottom: 8px;
}

.kpi-val {
  font-size: 18px;
  font-weight: 600;
  color: #333;

  &.income {
    color: #ff6a29;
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

.faq-box {
  margin-top: 20px;
  padding-top: 14px;
  border-top: 1px solid #f0f0f0;
}

.faq-heading {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
}

.faq-item {
  margin-bottom: 10px;

  &:last-child {
    margin-bottom: 0;
  }
}

.faq-q {
  font-size: 12px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.faq-a {
  font-size: 12px;
  color: #606266;
  line-height: 1.6;
}
.withdraw-subbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.withdraw-seg {
  display: inline-flex;
}

.withdraw-seg-btn {
  padding: 6px 14px;
  font-size: 13px;
  background: #fff;
  color: #333;
  border: 1px solid #dcdfe6;
  cursor: pointer;
  margin-right: -1px;

  &:first-child {
    border-radius: 3px 0 0 3px;
  }

  &:last-child {
    border-radius: 0 3px 3px 0;
  }

  &.active {
    border-color: #2d68f2;
    color: #2d68f2;
    position: relative;
    z-index: 1;
  }
}

.withdraw-tip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #9ca3af;
  cursor: pointer;
}
</style>
