<template>
  <div class="sup-home">
    <section v-if="loadError" class="sup-card">
      <div class="sup-card-head">
        <span class="sup-card-title">加载失败</span>
      </div>
      <p class="sup-home-error">{{ loadError }}</p>
    </section>

    <!-- 订单情况 -->
    <section v-else class="sup-card">
      <div class="sup-card-head">
        <span class="sup-card-title">订单情况</span>
        <span class="sup-card-warn">注：大团团渠道所有订单必须严格保证【无痕发货】</span>
      </div>
      <div class="sup-order-grid">
        <div class="sup-order-group">
          <div class="sup-order-badge" @click="router.push('/supplier/purchase_order_list')">
            <el-icon :size="20" color="#3a7afe"><Document /></el-icon>
            <span>采购订单</span>
          </div>
          <div class="sup-metric-row">
            <div class="sup-metric" @click="router.push({ path: '/supplier/purchase_order_list', query: { tab: 'wait_pay' } })">
              <div class="sup-metric-label">待支付</div>
              <div class="sup-metric-val">{{ parentOrder.wait_pay_num }}</div>
            </div>
            <div class="sup-metric" @click="router.push({ path: '/supplier/purchase_order_list', query: { tab: 'wait_ship' } })">
              <div class="sup-metric-label">待发货</div>
              <div class="sup-metric-val">{{ parentOrder.wait_ship_count }}</div>
            </div>
            <div class="sup-metric" @click="router.push({ path: '/supplier/purchase_order_list', query: { tab: 'aftersale' } })">
              <div class="sup-metric-label">待供货商处理售后</div>
              <div class="sup-metric-val">{{ parentOrder.wait_supplier_handle_num }}</div>
            </div>
            <div class="sup-metric" @click="router.push({ path: '/supplier/purchase_order_list', query: { tab: 'wait_close' } })">
              <div class="sup-metric-label">
                待供货商关单
                <el-tooltip content="团长申请关闭采购单且等待供货商确认的数量" placement="top">
                  <el-icon class="sup-help-icon"><QuestionFilled /></el-icon>
                </el-tooltip>
              </div>
              <div class="sup-metric-val">{{ parentOrder.wait_supplier_handle_close_num }}</div>
            </div>
          </div>
        </div>

        <div class="sup-order-group sup-order-group-right">
          <div class="sup-order-badge" @click="router.push('/supplier/purchase_pay_list')">
            <el-icon :size="20" color="#3a7afe"><Tickets /></el-icon>
            <span>结算单</span>
          </div>
          <div class="sup-metric-row">
            <div class="sup-metric" @click="router.push({ path: '/supplier/purchase_pay_list', query: { tab: 'wait_confirm' } })">
              <div class="sup-metric-label">待确认</div>
              <div class="sup-metric-val sup-val-dash sup-val-red">{{ settleWaitConfirm }}</div>
            </div>
            <div class="sup-metric" @click="router.push({ path: '/supplier/purchase_pay_list', query: { tab: 'wait_pay' } })">
              <div class="sup-metric-label">待支付</div>
              <div class="sup-metric-val sup-val-dash">{{ settleWaitPay }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 主要数据 -->
    <section v-if="!loadError" class="sup-card">
      <div class="sup-card-head sup-head-between">
        <div>
          <span class="sup-card-title">主要数据</span>
          <span class="sup-card-sub">以下数据项默认展示昨日总值</span>
        </div>
        <a href="javascript:;" class="sup-link" @click.prevent="router.push('/supplier/data_center')">查看更多</a>
      </div>
      <div class="sup-data-row">
        <div v-for="item in majorMetrics" :key="item.label" class="sup-data-item">
          <div class="sup-metric-label">{{ item.label }}</div>
          <div class="sup-metric-val sup-val-dash">{{ item.value }}</div>
        </div>
      </div>
    </section>

    <!-- 底部两栏：品牌资质认证引导 + 帮助中心 -->
    <div class="sup-bottom-grid">
      <section class="sup-brand-promo">
        <div class="sup-promo-icon">
          <el-icon :size="30" color="#fff"><Medal /></el-icon>
        </div>
        <h3 class="sup-promo-title">
          为竭力保障大团团供货生态的安全稳定性,<br />
          请尽快完成“品牌资质认证”
        </h3>
        <p class="sup-promo-desc">
          对于完成认证的供货商，大团团将给予以下特权，包括但不限于：<br />
          1. 获得品牌认证身份；2. 提现额度申请享受快速审核通道，助力经营。
        </p>
        <p class="sup-promo-note">
          *2024年1月1日起未完成的供货商，<span class="sup-promo-highlight">采购订单保护期将延长至30天</span>
        </p>
        <button
          type="button"
          class="sup-promo-btn"
          @click="router.push('/supplier/identity/brand_list')"
        >
          去认证品牌
        </button>
      </section>

      <section class="sup-card sup-help-card">
        <div class="sup-card-head sup-head-between">
          <span class="sup-card-title">帮助中心</span>
          <a
            :href="helpUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="sup-link"
          >查看更多</a>
        </div>

        <div class="sup-faq-tabs">
          <button
            v-for="tab in faqTabs"
            :key="tab.name"
            type="button"
            class="sup-faq-tab"
            :class="{ active: activeFaqTab === tab.name }"
            @click="activeFaqTab = tab.name"
          >
            {{ tab.name }}
          </button>
        </div>

        <div class="sup-faq-body">
          <a
            v-for="(question, idx) in currentFaqItems"
            :key="question"
            :href="helpUrl(question)"
            target="_blank"
            rel="noopener noreferrer"
            class="sup-faq-row"
          >
            <span class="sup-faq-num">{{ idx + 1 }}</span>
            <span class="sup-faq-text">{{ question }}</span>
          </a>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { HOME_FAQ_TABS } from '@/api/supplier/trackAData'
import { fetchSupplierPurchaseOrders } from '@/api/dtt/remainingOps'
import { fetchSupplierSettlements } from '@/api/dtt/realApi'
import { fenToYuanText } from '@/api/dtt/money'
import { chinaDateRangeDaysAgo, formatChinaDate } from '@/utils/dttFormat'

const router = useRouter()

const loadError = ref('')
const parentOrder = reactive({
  wait_pay_num: '-' as string | number,
  wait_ship_count: '-' as string | number,
  wait_supplier_handle_close_num: '-' as string | number,
  wait_supplier_handle_num: '-' as string | number,
})
const settleWaitConfirm = ref<string | number>('-')
const settleWaitPay = ref<string | number>('-')
const faqTabs = HOME_FAQ_TABS
const activeFaqTab = ref(faqTabs[0]?.name || '招商/入驻')

const majorMetrics = ref([
  { label: '采购单数(已推单)', value: '-' },
  { label: '采购单数(已支付)', value: '-' },
  { label: '采购单金额(已支付)', value: '-' },
  { label: '采购单金额(已退款)', value: '-' },
  { label: '退款笔数', value: '-' },
])

const currentFaqItems = computed(() => {
  const found = faqTabs.find((t) => t.name === activeFaqTab.value)
  return found ? found.items : []
})

function helpUrl(question?: string) {
  return router.resolve({
    path: '/supplier/help_center/investmentPromotion',
    query: question ? { tab: activeFaqTab.value, q: question } : { tab: activeFaqTab.value },
  }).href
}

function yesterdayYmd() {
  return chinaDateRangeDaysAgo(1)[0]
}

function parseUtcDateTime(raw: unknown): Date | null {
  const text = String(raw || '').trim()
  if (!text) return null
  if (/Z$/i.test(text) || /[+-]\d{2}:?\d{2}$/.test(text)) {
    const dated = new Date(text)
    return Number.isNaN(dated.getTime()) ? null : dated
  }
  const normalized = text.includes('T') ? text : text.replace(' ', 'T')
  const dated = new Date(`${normalized}Z`)
  return Number.isNaN(dated.getTime()) ? null : dated
}

function orderChinaDay(row: { createdAt?: string }) {
  const dated = parseUtcDateTime(row.createdAt)
  return dated ? formatChinaDate(dated) : ''
}

function isPaidPurchaseOrder(row: { status?: number; refundAmountFen?: number }) {
  const status = Number(row.status)
  if (status === 10) return false
  if (status === 50 && Number(row.refundAmountFen || 0) <= 0) return false
  return true
}

async function fetchAllSupplierPurchaseOrders() {
  const first = await fetchSupplierPurchaseOrders({ page: 1, pageSize: 100 })
  const list = [...(first.list || [])]
  const total = Number(first.total || list.length)
  const pages = Math.max(1, Math.ceil(total / 100))
  for (let page = 2; page <= pages; page += 1) {
    const next = await fetchSupplierPurchaseOrders({ page, pageSize: 100 })
    list.push(...(next.list || []))
  }
  return list
}

async function loadHomeOverview() {
  loadError.value = ''
  try {
    const [orderList, settlements] = await Promise.all([
      fetchAllSupplierPurchaseOrders(),
      fetchSupplierSettlements({ page: 1, pageSize: 100 }),
    ])
    parentOrder.wait_pay_num = orderList.filter((row) => Number(row.status) === 10).length
    parentOrder.wait_ship_count = orderList.filter((row) => Number(row.status) === 20).length
    parentOrder.wait_supplier_handle_num = '-'
    parentOrder.wait_supplier_handle_close_num = '-'
    const settleList = settlements.list || []
    settleWaitConfirm.value = settleList.filter((row) => {
      const settleStatus = String(row.settle_status || row.settleStatus || '').trim()
      return !settleStatus && Number(row.status) !== 1 && Number(row.status) !== 2
    }).length
    settleWaitPay.value = settleList.filter((row) => {
      const settleStatus = String(row.settle_status || row.settleStatus || '').trim()
      if (settleStatus === 'frozen' || settleStatus === 'settled') return false
      return settleStatus === 'pending' || Number(row.status) === 1
    }).length
    const yesterday = yesterdayYmd()
    const yesterdayOrders = orderList.filter((row) => orderChinaDay(row) === yesterday)
    const paidOrders = yesterdayOrders.filter((row) => isPaidPurchaseOrder(row))
    const refundFen = yesterdayOrders.reduce((sum, row) => sum + Number(row.refundAmountFen || 0), 0)
    const paidFen = paidOrders.reduce((sum, row) => sum + Number(row.supplyAmountFen || 0), 0)
    majorMetrics.value = [
      { label: '采购单数(已推单)', value: String(yesterdayOrders.length) },
      { label: '采购单数(已支付)', value: String(paidOrders.length) },
      { label: '采购单金额(已支付)', value: fenToYuanText(paidFen) },
      { label: '采购单金额(已退款)', value: fenToYuanText(refundFen) },
      { label: '退款笔数', value: String(yesterdayOrders.filter((row) => Number(row.refundAmountFen || 0) > 0 || Number(row.status) === 60).length) },
    ]
  } catch (err: any) {
    loadError.value = err?.message || '加载首页数据失败'
    parentOrder.wait_pay_num = '-'
    parentOrder.wait_ship_count = '-'
    parentOrder.wait_supplier_handle_num = '-'
    parentOrder.wait_supplier_handle_close_num = '-'
    settleWaitConfirm.value = '-'
    settleWaitPay.value = '-'
    majorMetrics.value = majorMetrics.value.map((item) => ({ ...item, value: '-' }))
  }
}

onMounted(() => {
  void loadHomeOverview()
})
</script>

<style scoped>
.sup-home {
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.sup-home-error {
  margin: 14px 0 0;
  color: #e64a3b;
  font-size: 13px;
}

.sup-card {
  background: #fff;
  border-radius: 4px;
  padding: 16px 20px;
}

.sup-card-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 14px;
  border-bottom: 1px solid #f0f1f4;
}

.sup-head-between {
  justify-content: space-between;
}

.sup-card-title {
  font-size: 14px;
  font-weight: 600;
  color: #222;
}

.sup-card-warn {
  font-size: 12px;
  color: #e64a3b;
}

.sup-card-sub {
  margin-left: 8px;
  font-size: 12px;
  color: #999;
}

.sup-link {
  color: #3a7afe;
  font-size: 12px;
  text-decoration: none;
}

.sup-link:hover {
  text-decoration: underline;
}

.sup-order-grid {
  display: flex;
  align-items: center;
  padding-top: 16px;
  gap: 24px;
}

.sup-order-group {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1.5;
}

.sup-order-group-right {
  flex: 1;
  border-left: 1px solid #f0f1f4;
  padding-left: 24px;
}

.sup-order-badge {
  width: 68px;
  height: 60px;
  border-radius: 6px;
  background: #f2f7ff;
  color: #3a7afe;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 12px;
  flex-shrink: 0;
  cursor: pointer;
}

.sup-metric-row {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
  gap: 12px;
}

.sup-metric {
  cursor: pointer;
}

.sup-metric-label {
  font-size: 12px;
  color: #666;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 6px;
}

.sup-help-icon {
  color: #bbb;
  font-size: 13px;
}

.sup-metric-val {
  font-size: 20px;
  font-weight: 600;
  color: #222;
}

.sup-val-dash {
  color: #555;
}

.sup-val-red {
  color: #e64a3b;
}

.sup-data-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
  padding-top: 16px;
}

.sup-bottom-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.sup-brand-promo {
  background: linear-gradient(155deg, #fff1e6 0%, #fffaf5 55%, #fff6ee 100%);
  border-radius: 4px;
  padding: 44px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 390px;
}

.sup-promo-icon {
  width: 52px;
  height: 52px;
  border-radius: 10px;
  background: linear-gradient(135deg, #ff9955 0%, #ff6b2b 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
}

.sup-promo-title {
  margin: 0 0 14px;
  font-size: 16px;
  font-weight: 600;
  color: #222;
  line-height: 1.6;
}

.sup-promo-desc {
  margin: 0 0 10px;
  font-size: 12px;
  color: #666;
  line-height: 1.8;
}

.sup-promo-note {
  margin: 0 0 22px;
  font-size: 12px;
  color: #666;
}

.sup-promo-highlight {
  color: #ff6b2b;
  text-decoration: underline;
}

.sup-promo-btn {
  border: none;
  background: #ff6b2b;
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  padding: 9px 28px;
  border-radius: 4px;
  cursor: pointer;
}

.sup-promo-btn:hover {
  background: #f05a1a;
}

.sup-help-card {
  display: flex;
  flex-direction: column;
}

.sup-faq-tabs {
  display: inline-flex;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
  margin: 14px 0 12px;
  align-self: flex-start;
}

.sup-faq-tab {
  border: none;
  border-right: 1px solid #dcdfe6;
  background: #fff;
  color: #555;
  padding: 6px 14px;
  font-size: 12px;
  cursor: pointer;
}

.sup-faq-tab:last-child {
  border-right: none;
}

.sup-faq-tab.active {
  background: #eef4ff;
  color: #3a7afe;
  font-weight: 500;
}

.sup-faq-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sup-faq-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  text-decoration: none;
  color: #333;
  font-size: 12px;
  line-height: 1.5;
}

.sup-faq-row:hover .sup-faq-text {
  color: #3a7afe;
}

.sup-faq-num {
  width: 18px;
  height: 18px;
  border-radius: 3px;
  background: #edf3ff;
  color: #3a7afe;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  flex-shrink: 0;
}
</style>
