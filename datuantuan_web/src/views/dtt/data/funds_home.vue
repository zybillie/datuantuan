<template>
  <!-- 独立全屏二级页：对账中心（资产明细）或 发票管理（无左侧菜单、无资金中心顶栏，严格对齐 data_funds_home__1 / __2） -->
  <div v-if="subView === 'bills' || subView === 'invoice'" class="finance-subpage-fullscreen">
    <div class="finance-topbar">
      <div class="finance-topbar-left">
        <div class="finance-logo">
          <span class="logo-dot">团</span>
          <span>大团团</span>
        </div>
        <button
          type="button"
          class="finance-nav-link"
          :class="{ active: subView === 'bills' }"
          @click="subView = 'bills'"
        >
          对账中心
        </button>
        <button
          type="button"
          class="finance-nav-link"
          :class="{ active: subView === 'invoice' }"
          @click="subView = 'invoice'"
        >
          发票管理
        </button>
        <button type="button" class="finance-nav-link" @click="ElMessage.info('请前往小程序端绑定银行卡')">
          银行卡管理
          <span class="unbind-badge">未绑卡</span>
        </button>
      </div>
      <div class="finance-topbar-right">
        <button type="button" class="back-link" @click="subView = 'home'">返回大团团</button>
        <span class="top-sep">|</span>
        <button type="button" class="back-link" @click="subView = 'home'">退出</button>
      </div>
    </div>

    <!-- 对账中心 -->
    <div v-if="subView === 'bills'" class="finance-body">
      <div class="finance-heading">对账中心</div>
      <div class="finance-tab-bar">
        <span class="finance-tab active">货款账户</span>
      </div>
      <div class="finance-panel">
        <div class="bills-filter-box">
          <div class="bills-filter-row">
            <span class="filter-label">日期选择</span>
            <el-input
              v-model="billsQuery.dateRangeText"
              placeholder="开始日期 - 结束日期"
              style="width: 310px"
            >
              <template #suffix>
                <el-icon><Calendar /></el-icon>
              </template>
            </el-input>
            <el-button type="primary" @click="queryBills">查询</el-button>
            <el-button @click="resetBillsQuery">重置</el-button>
            <button type="button" class="link-btn" @click="showAdvancedBills = !showAdvancedBills">
              {{ showAdvancedBills ? '收起高级选项 ▲' : '展开高级选项 ⌄' }}
            </button>
          </div>
          <div v-if="showAdvancedBills" class="bills-filter-row" style="margin-top: 12px">
            <span class="filter-label">商户订单号</span>
            <el-input v-model="billsQuery.orderNo" placeholder="请输入商户订单号" clearable style="width: 220px" />
            <span class="filter-label">账务类型</span>
            <el-select v-model="billsQuery.bizType" style="width: 150px">
              <el-option label="全部" value="全部" />
              <el-option label="订单入账" value="订单入账" />
              <el-option label="退款扣回" value="退款扣回" />
              <el-option label="提现" value="提现" />
            </el-select>
          </div>
        </div>

        <div class="bills-kpi-strip">
          <div class="bills-kpi">
            <div class="bills-kpi-label">收入金额（元）</div>
            <div class="bills-kpi-val">{{ incomeAmountText }}</div>
          </div>
          <div class="bills-kpi">
            <div class="bills-kpi-label">收入笔数（笔）</div>
            <div class="bills-kpi-val">{{ incomeCount }}</div>
          </div>
          <div class="bills-kpi">
            <div class="bills-kpi-label">支出金额（元）</div>
            <div class="bills-kpi-val">{{ expenseAmountText }}</div>
          </div>
          <div class="bills-kpi">
            <div class="bills-kpi-label">支出笔数（笔）</div>
            <div class="bills-kpi-val">{{ expenseCount }}</div>
          </div>
        </div>

        <el-alert v-if="financeError" type="error" :closable="false" show-icon :title="financeError" style="margin-bottom: 12px" />
        <el-table :data="filteredLedgerRows" border :empty-text="financeError || '暂无数据'">
          <el-table-column prop="entryTime" label="入账时间" min-width="160" />
          <el-table-column prop="orderNo" label="商户订单号" min-width="180" />
          <el-table-column prop="bizType" label="账务类型" min-width="120" />
          <el-table-column prop="amount" label="收支金额（元）" min-width="140" />
          <el-table-column prop="remark" label="备注" min-width="140" />
        </el-table>
      </div>
    </div>

    <!-- 发票管理 -->
    <div v-else class="finance-body">
      <div class="finance-heading">发票管理</div>
      <div class="finance-tab-bar invoice-tab-bar">
        <div class="tab-left">
          <button
            type="button"
            class="finance-tab"
            :class="{ active: invoiceTab === 'apply' }"
            @click="invoiceTab = 'apply'"
          >
            申请发票
          </button>
          <button
            type="button"
            class="finance-tab"
            :class="{ active: invoiceTab === 'history' }"
            @click="invoiceTab = 'history'"
          >
            申请记录
          </button>
        </div>
        <div class="tab-right">
          <button type="button" class="link-btn" @click="ElMessage.info('当前账户暂未配置开票主体信息')">开票信息管理</button>
          <button type="button" class="link-btn" @click="ElMessage.info('每月10号自动生成上月业务账单，可申请电子发票')">发票常见问题</button>
        </div>
      </div>

      <div class="invoice-info-box">
        <p>1. 账单生成。每月10号系统会自动生成上月相关业务账单，选择账单即可申请开具发票。</p>
        <p>2. 账单合并。相同业务类型的账单可以合并开票，不同业务类型的账单不可合并开票。</p>
        <p>3. 发票拆分。开票金额过大会拆分成多张发票，总金额不变。</p>
        <p>4. 账单过期。账单会于次年5月31日24点后过期，过期的账单将无法开票。例：2016-2的账单将于2017-5-31后过期，无法开票。</p>
        <p>5. 若某月金额为负数，则会和后续月份合并为正数后开具发票。</p>
        <p>6. 自收到合规、完整的开票申请之日起，原则上在1个工作日以内完成数电票开具。如遇特殊场景，不同情景可能处理时间不同，具体以实际处理进度为准。</p>
      </div>

      <div class="invoice-empty-card">
        <el-empty description="暂无账单可申请发票" />
      </div>
    </div>
  </div>

  <!-- 主页面：/data/funds_home（严格对齐 data_funds_home.png） -->
  <div v-else class="funds-page">
    <el-alert v-if="financeError" type="error" :closable="false" show-icon :title="financeError" />
    <!-- 顶部黄色提示条 -->
    <div class="funds-alert">
      <el-icon><WarningFilled /></el-icon>
      <span>暂不支持提现，请前往小程序提现</span>
    </div>

    <!-- 中间两张汇总卡 -->
    <div class="summary-grid">
      <div class="ktt-card summary-card">
        <div class="card-title-row">
          <span class="card-title">总金额<small>（元）</small></span>
          <div class="card-links">
            <button type="button" class="link-btn" @click="subView = 'bills'">资产明细</button>
            <span class="link-sep">|</span>
            <button type="button" class="link-btn" @click="subView = 'invoice'">发票管理</button>
          </div>
        </div>
        <div class="amount-row">
          <span class="big-num">{{ balanceText }}</span>
          <span class="avail-text">可提现余额：<strong>{{ balanceText }}</strong></span>
        </div>
        <div class="hint-line">
          <el-icon><InfoFilled /></el-icon>
          <span>资金到账时间预计有1分钟延迟，请耐心等待</span>
        </div>
      </div>

      <div class="ktt-card summary-card">
        <div class="card-title-row">
          <span class="card-title">资金限制</span>
          <button type="button" class="link-btn" @click="limitDrawerVisible = true">资金明细</button>
        </div>
        <div class="amount-row">
          <span class="big-num">{{ frozenText }}</span>
        </div>
        <div class="hint-line">
          <el-icon><InfoFilled /></el-icon>
          <span>请前往小程序查看详情</span>
        </div>
      </div>
    </div>

    <!-- 底部两栏：左提现记录表 + 右扫码查看提现说明 -->
    <div class="bottom-grid">
      <div class="ktt-card withdraw-card">
        <div class="tab-group">
          <button
            type="button"
            class="tab-btn"
            :class="{ active: withdrawTab === 'wechat' }"
            @click="withdrawTab = 'wechat'"
          >
            提现至微信零钱
          </button>
          <button
            type="button"
            class="tab-btn"
            :class="{ active: withdrawTab === 'bank' }"
            @click="withdrawTab = 'bank'"
          >
            提现至银行卡
          </button>
        </div>

        <el-table :data="withdrawRows" border :empty-text="financeError || '暂无数据'">
          <el-table-column prop="withdrawTime" label="提现时间" min-width="200" />
          <el-table-column prop="amount" label="提现金额（元）" min-width="180" />
          <el-table-column prop="status" label="提现状态" min-width="160" />
        </el-table>

        <div class="ktt-pagination">
          <span>共有 {{ withdrawRows.length }} 条</span>
          <span class="page-size-wrap">
            每页
            <el-select v-model="pageSize" size="small" style="width: 68px">
              <el-option :value="20" label="20" />
              <el-option :value="50" label="50" />
              <el-option :value="100" label="100" />
            </el-select>
            条
          </span>
        </div>
      </div>

      <div class="ktt-card qr-card">
        <div class="qr-title">扫码查看提现说明</div>
        <img :src="MINI_QR_SVG" alt="扫码查看提现说明" class="qr-img" />
      </div>
    </div>

    <!-- 资金明细右侧抽屉（严格对齐 data_funds_home__3_9db087.png：空白内容区，无多余插画和文案） -->
    <el-drawer v-model="limitDrawerVisible" title="资金明细" size="480px">
      <el-alert v-if="freezeError" type="error" :closable="false" show-icon :title="freezeError" style="margin-bottom: 12px" />
      <el-table :data="freezeRows" border :empty-text="freezeError || '暂无冻结记录'">
        <el-table-column prop="orderSn" label="订单号" min-width="160" />
        <el-table-column prop="amount" label="冻结金额（元）" min-width="120" />
        <el-table-column prop="status" label="状态" min-width="100" />
        <el-table-column prop="unlockDueAt" label="预计解冻" min-width="140" />
      </el-table>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Calendar, InfoFilled, WarningFilled } from '@element-plus/icons-vue'
import { MINI_QR_SVG } from '@/api/dtt/coreData'
import { applyFinanceWithdraw, fetchFinanceFreezeRecords, fetchFinanceLedgers, fetchFinanceSummary, fetchFinanceWithdraws } from '@/api/dtt/realApi'
import { fenToYuanText } from '@/api/dtt/money'
import { formatApiDateTime } from '@/api/dtt/membershipPoints'
import { chinaTodayDateTimeRange } from '@/utils/dttFormat'

function todayBillsDateRangeText() {
  const [start, end] = chinaTodayDateTimeRange()
  return `${start} ~ ${end}`
}

function billsDateRangeTextFromTimes(times: string[]) {
  const dates = times
    .map(time => formatApiDateTime(time))
    .filter(time => time && time !== '--')
    .map(time => time.slice(0, 10))
    .sort()
  if (!dates.length) return todayBillsDateRangeText()
  return `${dates[0]} 00:00:00 ~ ${dates[dates.length - 1]} 23:59:59`
}

const subView = ref<'home' | 'bills' | 'invoice'>('home')
const withdrawTab = ref<'wechat' | 'bank'>('wechat')
const withdrawRows = ref<Array<{ withdrawTime: string; amount: string; status: string }>>([])
const balanceText = ref('--')
const frozenText = ref('--')
const financeError = ref('')
const freezeError = ref('')
const freezeRows = ref<Array<{ orderSn: string; amount: string; status: string; unlockDueAt: string }>>([])
const ledgerRows = ref<Array<{ entryTime: string; orderNo: string; bizType: string; amount: string; amountFen: number; remark: string }>>([])

const BIZ_TYPE_TEXT: Record<string, string> = {
  order_income: '订单入账',
  tech_service_fee: '技术服务费',
  refund_deduct: '退款扣回',
  withdraw: '提现'
}

const FREEZE_STATUS_TEXT: Record<string, string> = {
  frozen: '冻结中',
  settleable: '可结算',
  settled: '已结算',
  reversed: '已冲回'
}

async function loadFinance() {
  try {
    const [summary, ledgers, withdraws] = await Promise.all([
      fetchFinanceSummary(),
      fetchFinanceLedgers({ page: 1, pageSize: 100 }),
      fetchFinanceWithdraws({ page: 1, pageSize: 100 })
    ])
    const balanceFen = Number(summary.availableBalanceFen ?? summary.available_balance_fen)
    balanceText.value = Number.isFinite(balanceFen)
      ? fenToYuanText(balanceFen)
      : (summary.availableBalanceYuan || '0.00')
    const frozenFen = Number(summary.frozen_balance_fen ?? summary.frozenBalanceFen)
    frozenText.value = Number.isFinite(frozenFen) ? fenToYuanText(frozenFen) : '--'
    const list = ledgers.list || []
    ledgerRows.value = list.map((row: any) => ({
      entryTime: formatApiDateTime(row.created_at),
      orderNo: String(row.biz_id || ''),
      bizType: BIZ_TYPE_TEXT[String(row.biz_type)] || String(row.biz_type || ''),
      amount: fenToYuanText(row.amount_fen),
      amountFen: Number(row.amount_fen || 0),
      remark: String(row.remark || '')
    }))
    ledgerDefaultDateRangeText.value = billsDateRangeTextFromTimes(list.map((row: any) => String(row.created_at || '')))
    billsQuery.dateRangeText = ledgerDefaultDateRangeText.value
    withdrawRows.value = (withdraws.list || []).map((row: any) => ({
      withdrawTime: String(row.created_at || ''),
      amount: fenToYuanText(row.amount_fen),
      status: Number(row.status) === 2 ? '已到账' : Number(row.status) === 3 ? '已驳回' : '处理中'
    }))
    financeError.value = ''
  } catch (err: any) {
    balanceText.value = '--'
    frozenText.value = '--'
    ledgerRows.value = []
    withdrawRows.value = []
    financeError.value = err?.message || '加载资金数据失败'
    ElMessage.error(financeError.value)
  }
}

const incomeCount = computed(() => filteredLedgerRows.value.filter((row) => row.amountFen > 0).length)
const expenseCount = computed(() => filteredLedgerRows.value.filter((row) => row.amountFen < 0).length)
const incomeAmountText = computed(() => financeError.value ? '--' : fenToYuanText(filteredLedgerRows.value.filter((row) => row.amountFen > 0).reduce((sum, row) => sum + row.amountFen, 0)))
const expenseAmountText = computed(() => financeError.value ? '--' : fenToYuanText(Math.abs(filteredLedgerRows.value.filter((row) => row.amountFen < 0).reduce((sum, row) => sum + row.amountFen, 0))))

async function loadFreezeRecords() {
  try {
    const page = await fetchFinanceFreezeRecords({ page: 1, pageSize: 100 })
    freezeRows.value = (page.list || []).map((row: any) => ({
      orderSn: String(row.order_sn || row.orderSn || ''),
      amount: fenToYuanText(row.amount_fen ?? row.amountFen),
      status: FREEZE_STATUS_TEXT[String(row.status || '')] || String(row.status || ''),
      unlockDueAt: String(row.unlock_due_at || row.unlockDueAt || '--')
    }))
    freezeError.value = ''
  } catch (err: any) {
    freezeRows.value = []
    freezeError.value = err?.message || '加载冻结记录失败'
    ElMessage.error(freezeError.value)
  }
}

async function queryBills() {
  await loadFinance()
  if (!financeError.value) ElMessage.success('已刷新对账明细')
}

async function submitWithdraw(amountYuan: number) {
  const fen = Math.round(Number(amountYuan) * 100)
  if (!Number.isFinite(fen) || fen <= 0) {
    ElMessage.warning('提现金额必须大于 0')
    return
  }
  try {
    await applyFinanceWithdraw(fen / 100)
    await loadFinance()
    ElMessage.success('提现申请已提交')
  } catch (err: any) {
    ElMessage.error(err?.message || '提现失败')
  }
}

onMounted(() => {
  loadFinance()
})
const pageSize = ref(20)
const limitDrawerVisible = ref(false)
const showAdvancedBills = ref(false)
const invoiceTab = ref<'apply' | 'history'>('apply')

const billsQuery = reactive({
  dateRangeText: todayBillsDateRangeText(),
  orderNo: '',
  bizType: '全部'
})
const ledgerDefaultDateRangeText = ref(todayBillsDateRangeText())

const filteredLedgerRows = computed(() => {
  return ledgerRows.value.filter((row) => {
    if (billsQuery.orderNo && !row.orderNo.includes(billsQuery.orderNo.trim())) return false
    if (billsQuery.bizType !== '全部' && row.bizType !== billsQuery.bizType) return false
    const range = billsQuery.dateRangeText.split('~').map((part) => part.trim()).filter(Boolean)
    if (range.length === 2 && row.entryTime) {
      if (row.entryTime < range[0] || row.entryTime > range[1]) return false
    }
    return true
  })
})

function resetBillsQuery() {
  billsQuery.dateRangeText = ledgerDefaultDateRangeText.value
  billsQuery.orderNo = ''
  billsQuery.bizType = '全部'
  void loadFinance()
}

watch(limitDrawerVisible, (visible) => {
  if (visible) void loadFreezeRecords()
})
</script>

<style scoped lang="scss">
.funds-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.funds-alert {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: #fffbeb;
  border: 1px solid #fde68a;
  border-radius: 4px;
  font-size: 13px;
  color: #333;
  .el-icon {
    color: #f59e0b;
    font-size: 16px;
  }
}

.ktt-card {
  background: #fff;
  border-radius: 4px;
  padding: 20px 24px;
  border: 1px solid #f0f2f5;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.card-title-row {
  display: flex;
  align-items: center;
  gap: 14px;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #1f2329;
  small {
    font-weight: 400;
    color: #595959;
    font-size: 12px;
  }
}

.card-links {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.link-sep {
  color: #d9d9d9;
  font-size: 12px;
}

.link-btn {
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

.amount-row {
  display: flex;
  align-items: baseline;
  gap: 18px;
  margin: 16px 0 10px;
}

.big-num {
  font-size: 28px;
  font-weight: 600;
  color: #e02e24;
  line-height: 1;
}

.avail-text {
  font-size: 13px;
  color: #333;
}

.hint-line {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: #8c8c8c;
}

.bottom-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 14px;
  align-items: stretch;
}

.withdraw-card {
  min-height: 400px;
}

.tab-group {
  display: inline-flex;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 14px;
}

.tab-btn {
  height: 32px;
  padding: 0 14px;
  border: none;
  border-right: 1px solid #dcdfe6;
  background: #fff;
  color: #333;
  font-size: 13px;
  cursor: pointer;
  &:last-child {
    border-right: none;
  }
  &.active {
    color: var(--el-color-primary);
    box-shadow: inset 0 0 0 1px var(--el-color-primary);
    font-weight: 500;
  }
}

.ktt-pagination {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 14px;
  font-size: 13px;
  color: #595959;
}

.page-size-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.qr-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding-top: 28px;
}

.qr-title {
  font-size: 15px;
  font-weight: 500;
  color: #1f2329;
  margin-bottom: 20px;
}

.qr-img {
  width: 210px;
  height: 210px;
}

.drawer-empty-bar {
  height: 44px;
  background: #f5f7fa;
  border-radius: 4px;
}

/* 独立全屏对账中心 / 发票管理二级页（无左侧菜单和资金中心顶栏） */
.finance-subpage-fullscreen {
  position: fixed;
  inset: 0;
  z-index: 2000;
  overflow-y: auto;
  background: #f5f7fa;
}

.finance-topbar {
  height: 56px;
  background: #fff;
  border-bottom: 1px solid #eceef2;
  padding: 0 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.finance-topbar-left,
.finance-topbar-right {
  display: flex;
  align-items: center;
  gap: 28px;
}

.finance-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 700;
  color: #1f2329;
}

.logo-dot {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: var(--el-color-primary);
  color: #fff;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.finance-nav-link {
  position: relative;
  border: none;
  background: transparent;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  padding: 4px 0;
  &.active {
    color: var(--el-color-primary);
    font-weight: 600;
  }
}

.unbind-badge {
  margin-left: 4px;
  padding: 1px 6px;
  border-radius: 10px;
  background: #ef4444;
  color: #fff;
  font-size: 10px;
}

.back-link {
  border: none;
  background: transparent;
  color: #595959;
  font-size: 13px;
  cursor: pointer;
  &:hover {
    color: var(--el-color-primary);
  }
}

.top-sep {
  color: #d9d9d9;
}

.finance-body {
  max-width: 1120px;
  margin: 0 auto;
  padding: 24px 16px 40px;
}

.finance-heading {
  font-size: 18px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 16px;
}

.finance-tab-bar {
  background: #fff;
  padding: 0 24px;
  border-bottom: 1px solid #f0f2f5;
  display: flex;
  align-items: center;
}

.invoice-tab-bar {
  justify-content: space-between;
}

.tab-left,
.tab-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.finance-tab {
  height: 44px;
  line-height: 44px;
  border: none;
  background: transparent;
  font-size: 14px;
  color: #595959;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  &.active {
    color: var(--el-color-primary);
    border-bottom-color: var(--el-color-primary);
    font-weight: 500;
  }
}

.finance-panel {
  background: #fff;
  padding: 20px 24px;
  margin-top: 12px;
}

.bills-filter-box {
  background: #fafafa;
  padding: 16px 20px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.bills-filter-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.filter-label {
  font-size: 13px;
  color: #333;
}

.bills-kpi-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border: 1px solid #f0f2f5;
  border-radius: 4px;
  padding: 18px 20px;
  margin-bottom: 16px;
}

.bills-kpi-label {
  font-size: 13px;
  color: #595959;
  margin-bottom: 8px;
}

.bills-kpi-val {
  font-size: 24px;
  font-weight: 600;
  color: #1f2329;
}

.invoice-info-box {
  margin-top: 12px;
  background: #eef8ff;
  border: 1px solid #bae6fd;
  border-radius: 4px;
  padding: 14px 18px;
  font-size: 12px;
  line-height: 1.8;
  color: #334155;
  p {
    margin: 0;
  }
}

.invoice-empty-card {
  margin-top: 12px;
  background: #fff;
  padding: 40px 20px;
}
</style>
