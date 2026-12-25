<template>
  <div class="sup-home">
    <!-- 订单情况 -->
    <section class="sup-card">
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
              <div class="sup-metric-val sup-val-dash sup-val-red">-</div>
            </div>
            <div class="sup-metric" @click="router.push({ path: '/supplier/purchase_pay_list', query: { tab: 'wait_pay' } })">
              <div class="sup-metric-label">待支付</div>
              <div class="sup-metric-val sup-val-dash">-</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 主要数据 -->
    <section class="sup-card">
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
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { HOME_OVERVIEW_DATA, HOME_FAQ_TABS } from '@/api/supplier/trackAData'

const router = useRouter()

const parentOrder = HOME_OVERVIEW_DATA.parent_order_overview_data
const faqTabs = HOME_FAQ_TABS
const activeFaqTab = ref(faqTabs[0]?.name || '招商/入驻')

const majorMetrics = [
  { label: '采购单数(已推单)', value: '-' },
  { label: '采购单数(已支付)', value: '-' },
  { label: '采购单金额(已支付)', value: '-' },
  { label: '采购单金额(已退款)', value: '-' },
  { label: '退款笔数', value: '-' },
]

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
</script>

<style scoped>
.sup-home {
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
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
