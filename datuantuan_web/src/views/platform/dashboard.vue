<template>
    <div class="platform-page dashboard-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">经营概览</h1>
                <p class="platform-page-desc">
                    汇总全平台成交、团购、团长与待办。毛额为已支付实付合计（含退款），净额为毛额减退款。团购数按团购活动条数统计，不含订单数。
                </p>
            </div>
            <el-button @click="reload">刷新</el-button>
        </div>
        <PlatformState :loading="loading" :error="error" @retry="reload">
            <div class="metric-grid">
                <div
                    v-for="item in metrics"
                    :key="item.label"
                    class="platform-card metric-card"
                    :class="{ 'is-static': !item.to && !item.notice }"
                    @click="openMetric(item)"
                >
                    <div class="metric-label">{{ item.label }}</div>
                    <div class="metric-value">{{ item.value }}</div>
                    <div v-if="item.hint" class="metric-hint">{{ item.hint }}</div>
                </div>
            </div>
            <div class="platform-card">
                <div class="platform-toolbar">
                    <strong>快捷入口</strong>
                </div>
                <div class="quick-grid">
                    <el-button v-for="link in links" :key="link.path" @click="router.push(link.path)">{{ link.title }}</el-button>
                </div>
            </div>
        </PlatformState>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter, type RouteLocationRaw } from 'vue-router'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { usePlatformQuery } from '@/composables/usePlatformQuery'
import { fetchDashboardSummary, yuanText } from '@/api/platform'
import type { DashboardSummary } from '@/api/platform/types'

interface MetricCard {
    label: string
    value: string
    hint?: string
    to?: RouteLocationRaw
    notice?: string
}

const emptySummary: DashboardSummary = {
    gmvFen: 0,
    netGmvFen: 0,
    selfGmvFen: 0,
    selfNetGmvFen: 0,
    resellGmvFen: 0,
    resellNetGmvFen: 0,
    paidOrderCount: 0,
    activityCount: 0,
    supplyCaptainCount: 0,
    resellCaptainCount: 0,
    pendingGoodsCount: 0,
    pendingCaptainCount: 0,
    pendingRiskCount: 0,
    pendingSettlementCount: 0,
    lowStockCount: 0,
    pendingAftersaleCount: 0,
}

const router = useRouter()
const { loading, error, data, reload } = usePlatformQuery(fetchDashboardSummary, emptySummary)

const metrics = computed<MetricCard[]>(() => [
    {
        label: '平台GMV毛额（含退款）',
        value: yuanText(data.value.gmvFen),
        hint: '已支付订单实付合计，未扣减退款',
        to: '/platform/finance',
    },
    {
        label: '平台净 GMV',
        value: yuanText(data.value.netGmvFen),
        hint: '毛额减去退款后的净成交额',
        to: '/platform/finance',
    },
    {
        label: '自卖GMV毛额（含退款）',
        value: yuanText(data.value.selfGmvFen),
        hint: '自卖订单实付合计，未扣减退款',
        to: '/platform/finance',
    },
    {
        label: '自卖净 GMV',
        value: yuanText(data.value.selfNetGmvFen),
        hint: '自卖毛额减去退款',
        to: '/platform/finance',
    },
    {
        label: '帮卖GMV毛额（含退款）',
        value: yuanText(data.value.resellGmvFen),
        hint: '帮卖订单实付合计，未扣减退款',
        to: { path: '/platform/captains/resell', query: { view: 'captains' } },
    },
    {
        label: '帮卖净 GMV',
        value: yuanText(data.value.resellNetGmvFen),
        hint: '帮卖毛额减去退款',
        to: { path: '/platform/captains/resell', query: { view: 'captains' } },
    },
    {
        label: '团购数',
        value: String(data.value.activityCount),
        hint: '与团购列表总数一致',
        to: '/platform/activities',
    },
    {
        label: '已支付订单数',
        value: String(data.value.paidOrderCount),
        hint: '已支付订单笔数，不是团购数',
        to: '/platform/finance',
    },
    { label: '供货团长', value: String(data.value.supplyCaptainCount), to: '/platform/captains/supply' },
    {
        label: '帮卖团长',
        value: String(data.value.resellCaptainCount),
        hint: '已开通帮卖资格的团长人数',
        to: { path: '/platform/captains/resell', query: { view: 'captains' } },
    },
    {
        label: '待审核商品',
        value: String(data.value.pendingGoodsCount),
        to: { path: '/platform/goods', query: { tab: 'pending' } },
    },
    {
        label: '待处理风控',
        value: String(data.value.pendingRiskCount),
        hint: '待处理与处理中的风控记录',
        to: { path: '/platform/risk', query: { todo: 'pending' } },
    },
    {
        label: '待结算单',
        value: String(data.value.pendingSettlementCount),
        to: { path: '/platform/suppliers/settlements', query: { status: 'pending' } },
    },
    {
        label: '待处理售后',
        value: String(data.value.pendingAftersaleCount),
        hint: '平台暂无售后列表页，无法跳转查看明细',
        notice: '平台暂无售后列表页，待处理售后无法跳转到对应明细。',
    },
])

const links = [
    { path: '/platform/goods', title: '商品审核' },
    { path: '/platform/fulfillment/verifications', title: '商品核销' },
    { path: '/platform/captains/supply', title: '赋能开关' },
    { path: '/platform/settings', title: '系统设置' },
]

function openMetric(item: MetricCard) {
    if (item.notice) {
        ElMessage.info(item.notice)
        return
    }
    if (item.to) void router.push(item.to)
}

onMounted(() => {
    void reload()
})
</script>

<style scoped>
.dashboard-page {
    min-width: 0;
    width: 100%;
}
.metric-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(196px, 1fr));
    gap: 12px;
    width: 100%;
}
.metric-card {
    cursor: pointer;
    min-width: 0;
    overflow: visible;
}
.metric-card.is-static {
    cursor: default;
}
.metric-label {
    color: #86909c;
    font-size: 13px;
    line-height: 1.5;
    overflow-wrap: anywhere;
}
.metric-value {
    margin-top: 8px;
    font-size: 22px;
    font-weight: 700;
    line-height: 1.3;
    word-break: break-all;
}
.metric-hint {
    margin-top: 6px;
    color: #86909c;
    font-size: 12px;
    line-height: 1.5;
    overflow-wrap: anywhere;
}
.quick-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}
</style>
