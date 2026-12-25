<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">财务对账与佣金</h1>
                <p class="platform-page-desc">有效对账额 = 订单金额 − 退款金额。已入账收入 = 自卖金额 + 帮卖金额 − 帮卖佣金 − 推荐佣金 − 退款金额 − 手续费 − 团长专属佣金。</p>
            </div>
        </div>
        <div class="platform-card">
            <PlatformState :loading="summaryLoading" :error="summaryError" @retry="loadSummary">
                <div class="formula-grid">
                    <div>订单金额：{{ yuanText(summary.orderAmountFen) }}</div>
                    <div>退款金额：{{ yuanText(summary.refundAmountFen) }}</div>
                    <div>有效对账额：{{ yuanText(summary.effectiveAmountFen) }}</div>
                    <div>已入账收入：{{ yuanText(summary.bookedIncomeFen) }}</div>
                    <div>自卖金额：{{ yuanText(summary.selfAmountFen) }}</div>
                    <div>帮卖金额：{{ yuanText(summary.resellAmountFen) }}</div>
                    <div>帮卖佣金：{{ yuanText(summary.resellCommissionFen) }}</div>
                    <div>推荐佣金：{{ yuanText(summary.referralCommissionFen) }}</div>
                    <div>专属佣金：{{ yuanText(summary.exclusiveCommissionFen) }}</div>
                    <div>手续费：{{ yuanText(summary.feeFen) }}</div>
                </div>
            </PlatformState>
        </div>
        <div class="platform-card">
            <el-tabs v-model="tab">
                <el-tab-pane label="资金流水" name="ledgers" />
                <el-tab-pane label="佣金流水" name="commissions" />
            </el-tabs>
            <PlatformState
                v-if="tab === 'ledgers'"
                :loading="ledgerLoading"
                :error="ledgerError"
                :empty="!ledgers.length"
                empty-text="暂无资金流水"
                @retry="loadLedgers"
            >
                <el-table :data="ledgers" border>
                    <el-table-column prop="bizType" label="业务类型" width="140" />
                    <el-table-column prop="bizId" label="业务单号" width="160" />
                    <el-table-column prop="userName" label="账户" width="140" />
                    <el-table-column label="金额" width="120">
                        <template #default="{ row }">{{ yuanText(row.amountFen) }}</template>
                    </el-table-column>
                    <el-table-column prop="remark" label="备注" min-width="180" />
                    <el-table-column prop="createdAt" label="时间" width="170" />
                </el-table>
            </PlatformState>
            <PlatformState
                v-else
                :loading="commissionLoading"
                :error="commissionError"
                :empty="!commissions.length"
                empty-text="暂无佣金流水"
                @retry="loadCommissions"
            >
                <el-table :data="commissions" border>
                    <el-table-column prop="orderId" label="订单" width="120" />
                    <el-table-column label="佣金类型" width="150">
                        <template #default="{ row }">{{ kindText(row.commissionKind) }}</template>
                    </el-table-column>
                    <el-table-column prop="beneficiaryName" label="受益人" width="140" />
                    <el-table-column label="金额" width="110">
                        <template #default="{ row }">{{ yuanText(row.amountFen) }}</template>
                    </el-table-column>
                    <el-table-column prop="payoutMode" label="发放方式" width="110" />
                    <el-table-column prop="status" label="状态" width="110" />
                    <el-table-column label="退款类型" width="150">
                        <template #default="{ row }">{{ refundText(row.refundType) }}</template>
                    </el-table-column>
                    <el-table-column prop="clawbackStatus" label="回退状态" width="140" />
                    <el-table-column label="操作" width="120">
                        <template #default="{ row }">
                            <el-button link type="danger" @click="clawback(row)">佣金回退</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </PlatformState>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import {
    clawbackCommission,
    fetchCommissionRecords,
    fetchFinanceLedgers,
    fetchFinanceSummary,
    yuanText,
} from '@/api/platform'
import type { CommissionRecord, FinanceLedger, FinanceSummary } from '@/api/platform/types'

const emptySummary: FinanceSummary = {
    orderAmountFen: 0,
    refundAmountFen: 0,
    effectiveAmountFen: 0,
    selfAmountFen: 0,
    resellAmountFen: 0,
    resellCommissionFen: 0,
    referralCommissionFen: 0,
    exclusiveCommissionFen: 0,
    feeFen: 0,
    bookedIncomeFen: 0,
}

const tab = ref('ledgers')
const summary = ref<FinanceSummary>(emptySummary)
const summaryLoading = ref(false)
const summaryError = ref('')
const ledgers = ref<FinanceLedger[]>([])
const ledgerLoading = ref(false)
const ledgerError = ref('')
const commissions = ref<CommissionRecord[]>([])
const commissionLoading = ref(false)
const commissionError = ref('')

function kindText(kind: string) {
    if (kind === 'free_pricing_diff') return '自由定价差价'
    if (kind === 'exclusive_bonus') return '专属佣金'
    if (kind === 'referral_bonus') return '推荐团长奖励'
    return '基础固定佣金'
}

function refundText(type: string) {
    if (type === 'cancel_and_refund') return '取消商品并退款'
    if (type === 'refund_only') return '仅退款仍需发货'
    return type || '—'
}

async function loadSummary() {
    summaryLoading.value = true
    summaryError.value = ''
    try {
        summary.value = await fetchFinanceSummary()
    } catch (err) {
        summary.value = emptySummary
        summaryError.value = errorMessage(err, '财务汇总接口未连通')
    } finally {
        summaryLoading.value = false
    }
}

async function loadLedgers() {
    ledgerLoading.value = true
    ledgerError.value = ''
    try {
        const result = await fetchFinanceLedgers({ page: 1, pageSize: 50 })
        ledgers.value = result.list
    } catch (err) {
        ledgers.value = []
        ledgerError.value = errorMessage(err, '资金流水接口未连通')
    } finally {
        ledgerLoading.value = false
    }
}

async function loadCommissions() {
    commissionLoading.value = true
    commissionError.value = ''
    try {
        const result = await fetchCommissionRecords({ page: 1, pageSize: 50 })
        commissions.value = result.list
    } catch (err) {
        commissions.value = []
        commissionError.value = errorMessage(err, '佣金流水接口未连通')
    } finally {
        commissionLoading.value = false
    }
}

async function clawback(row: CommissionRecord) {
    try {
        await clawbackCommission(row.id)
        ElMessage.success('佣金回退已提交')
        await loadCommissions()
    } catch (err) {
        const msg = errorMessage(err, '佣金回退失败')
        ElMessage.error(msg.includes('余额') ? msg : `${msg}。若帮卖团长余额不足，无法扣回佣金。`)
    }
}

onMounted(() => {
    void loadSummary()
    void loadLedgers()
    void loadCommissions()
})
</script>

<style scoped>
.formula-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 10px;
    font-size: 13px;
}
</style>
