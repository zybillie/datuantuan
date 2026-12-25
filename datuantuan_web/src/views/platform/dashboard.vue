<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">经营概览</h1>
                <p class="platform-page-desc">汇总全平台 GMV、团购、供货/帮卖团长、待审商品与风控待办，数据来自平台经营概览接口。</p>
            </div>
            <el-button @click="reload">刷新</el-button>
        </div>
        <PlatformState :loading="loading" :error="error" @retry="reload">
            <div class="metric-grid">
                <div v-for="item in metrics" :key="item.label" class="platform-card metric-card" @click="item.to && router.push(item.to)">
                    <div class="metric-label">{{ item.label }}</div>
                    <div class="metric-value">{{ item.value }}</div>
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
import { useRouter } from 'vue-router'
import PlatformState from '@/components/platform/PlatformState.vue'
import { usePlatformQuery } from '@/composables/usePlatformQuery'
import { fetchDashboardSummary, yuanText } from '@/api/platform'
import type { DashboardSummary } from '@/api/platform/types'

const emptySummary: DashboardSummary = {
    gmvFen: 0,
    selfGmvFen: 0,
    resellGmvFen: 0,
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

const metrics = computed(() => [
    { label: '平台 GMV', value: yuanText(data.value.gmvFen), to: '/platform/finance' },
    { label: '自卖 GMV', value: yuanText(data.value.selfGmvFen), to: '/platform/finance' },
    { label: '帮卖 GMV', value: yuanText(data.value.resellGmvFen), to: '/platform/captains/resell' },
    { label: '团购数', value: String(data.value.activityCount), to: '/platform/activities' },
    { label: '供货团长', value: String(data.value.supplyCaptainCount), to: '/platform/captains/supply' },
    { label: '帮卖团长', value: String(data.value.resellCaptainCount), to: '/platform/captains/resell' },
    { label: '待审核商品', value: String(data.value.pendingGoodsCount), to: '/platform/goods' },
    { label: '待处理风控', value: String(data.value.pendingRiskCount), to: '/platform/risk' },
    { label: '待结算单', value: String(data.value.pendingSettlementCount), to: '/platform/suppliers/settlements' },
    { label: '待处理售后', value: String(data.value.pendingAftersaleCount), to: '/platform/risk' },
])

const links = [
    { path: '/platform/goods', title: '商品审核' },
    { path: '/platform/fulfillment/verifications', title: '商品核销' },
    { path: '/platform/captains/supply', title: '赋能开关' },
    { path: '/platform/settings', title: '系统设置' },
]

onMounted(() => {
    void reload()
})
</script>

<style scoped>
.metric-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 12px;
}
.metric-card {
    cursor: pointer;
}
.metric-label {
    color: #86909c;
    font-size: 13px;
}
.metric-value {
    margin-top: 8px;
    font-size: 22px;
    font-weight: 700;
}
.quick-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}
</style>
