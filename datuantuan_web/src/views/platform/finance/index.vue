<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">财务对账与佣金</h1>
                <p class="platform-page-desc">有效对账额 = 订单金额 − 退款金额。佣金按支付冻结、可结算、已结算、已冲回展示。提现实行初审与打款分离。</p>
            </div>
            <div class="platform-chip-row">
                <el-button v-if="canWrite" type="warning" :loading="unfreezeLoading" @click="triggerUnfreeze">手动触发到期解冻</el-button>
                <el-button v-if="canWrite" type="danger" plain @click="openForceRefund()">平台强退</el-button>
            </div>
        </div>
        <el-alert
            v-if="banner"
            :title="banner"
            type="success"
            show-icon
            closable
            @close="banner = ''"
        />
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
            <el-tabs v-model="tab" @tab-change="onTabChange">
                <el-tab-pane label="资金流水" name="ledgers" />
                <el-tab-pane label="佣金流水" name="commissions" />
                <el-tab-pane label="冻结与欠款" name="debts" />
                <el-tab-pane label="提现审核" name="withdraws" />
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
                    <el-table-column label="业务类型" width="140">
                        <template #default="{ row }">{{ ledgerBizTypeText(row.bizType) }}</template>
                    </el-table-column>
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
                v-else-if="tab === 'commissions'"
                :loading="commissionLoading"
                :error="commissionError"
                :empty="!commissions.length"
                empty-text="暂无佣金流水"
                @retry="loadCommissions"
            >
                <el-table :data="commissions" border class="platform-fit-table">
                    <el-table-column prop="orderId" label="订单" width="72" />
                    <el-table-column label="佣金类型" min-width="108">
                        <template #default="{ row }">{{ kindText(row.commissionKind) }}</template>
                    </el-table-column>
                    <el-table-column prop="beneficiaryName" label="受益人" min-width="100" />
                    <el-table-column label="金额" width="88">
                        <template #default="{ row }">{{ yuanText(row.amountFen) }}</template>
                    </el-table-column>
                    <el-table-column label="发放方式" width="88">
                        <template #default="{ row }">{{ payoutModeText(row.payoutMode) }}</template>
                    </el-table-column>
                    <el-table-column label="冻结/结算状态" width="112">
                        <template #default="{ row }">
                            <el-tag size="small" :type="commissionStatusType(row.status)">{{ commissionStatusText(row.status) }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column label="退款类型" min-width="100">
                        <template #default="{ row }">{{ refundText(row.refundType) }}</template>
                    </el-table-column>
                    <el-table-column label="回退状态" width="88">
                        <template #default="{ row }">{{ clawbackStatusText(row.clawbackStatus) }}</template>
                    </el-table-column>
                    <el-table-column label="操作" width="148">
                        <template #default="{ row }">
                            <div class="platform-ops">
                                <el-button link type="danger" @click="clawback(row)">佣金回退</el-button>
                                <el-button v-if="canWrite" link type="danger" @click="openForceRefund(row.orderId)">平台强退</el-button>
                            </div>
                        </template>
                    </el-table-column>
                </el-table>
            </PlatformState>

            <div v-else-if="tab === 'debts'">
                <div class="platform-filter-bar" style="margin-bottom: 12px">
                    <el-input v-model="debtUserId" placeholder="团长用户 ID" clearable style="width: 180px" />
                    <el-button type="primary" @click="loadDebts">查询待追回欠款</el-button>
                </div>
                <PlatformState
                    :loading="debtLoading"
                    :error="debtError"
                    :empty="!debts.length"
                    empty-text="暂无待追回欠款"
                    @retry="loadDebts"
                >
                    <el-table :data="debts" border>
                        <el-table-column prop="userId" label="团长 ID" width="110" />
                        <el-table-column prop="nickname" label="团长" min-width="140" />
                        <el-table-column label="待追回欠款" width="130">
                            <template #default="{ row }">
                                <span :class="{ 'platform-money': row.debtFen > 0 }">{{ yuanText(row.debtFen) }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label="冻结余额" width="120">
                            <template #default="{ row }">{{ yuanText(row.frozenBalanceFen) }}</template>
                        </el-table-column>
                        <el-table-column label="可用余额" width="120">
                            <template #default="{ row }">{{ yuanText(row.availableBalanceFen) }}</template>
                        </el-table-column>
                        <el-table-column label="提现拦截" width="110">
                            <template #default="{ row }">
                                <el-tag size="small" :type="row.withdrawBlocked ? 'danger' : 'success'">
                                    {{ row.withdrawBlocked ? '已拦截' : '可提现' }}
                                </el-tag>
                            </template>
                        </el-table-column>
                    </el-table>
                </PlatformState>
            </div>

            <div v-else>
                <div class="platform-filter-bar" style="margin-bottom: 12px">
                    <el-radio-group v-model="withdrawStatus" @change="loadWithdraws">
                        <el-radio-button label="">全部</el-radio-button>
                        <el-radio-button label="pending">待初审</el-radio-button>
                        <el-radio-button label="approved">已初审待打款</el-radio-button>
                        <el-radio-button label="paid">已打款</el-radio-button>
                        <el-radio-button label="rejected">已驳回</el-radio-button>
                        <el-radio-button label="failed">打款失败</el-radio-button>
                        <el-radio-button label="cancelled">团长撤销</el-radio-button>
                        <el-radio-button label="closed">风控关闭</el-radio-button>
                    </el-radio-group>
                </div>
                <PlatformState
                    :loading="withdrawLoading"
                    :error="withdrawError"
                    :empty="!withdraws.length"
                    empty-text="暂无提现记录"
                    @retry="loadWithdraws"
                >
                    <el-table :data="withdraws" border>
                        <el-table-column prop="id" label="单号" width="80" />
                        <el-table-column prop="nickname" label="团长" width="120" />
                        <el-table-column label="金额" width="110">
                            <template #default="{ row }">{{ yuanText(row.amountFen) }}</template>
                        </el-table-column>
                        <el-table-column label="状态" width="130">
                            <template #default="{ row }">
                                <el-tag size="small" :type="withdrawStatusType(row.statusCode)">{{ withdrawStatusText(row.statusCode) }}</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column label="初审人 / 时间" min-width="170">
                            <template #default="{ row }">
                                <div>{{ row.reviewerName || row.reviewedBy || '—' }}</div>
                                <div class="platform-muted">{{ row.reviewedAt || '—' }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column label="打款人 / 时间 / 流水号" min-width="190">
                            <template #default="{ row }">
                                <div>{{ row.payoutName || row.payoutBy || '—' }}</div>
                                <div class="platform-muted">{{ row.payoutAt || '—' }}</div>
                                <div class="platform-muted">{{ row.payoutRef || '—' }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column label="失败/关闭原因" min-width="160">
                            <template #default="{ row }">{{ row.failReason || row.closeReason || '—' }}</template>
                        </el-table-column>
                        <el-table-column label="操作" width="280" fixed="right">
                            <template #default="{ row }">
                                <template v-if="row.statusCode === 'pending'">
                                    <el-button v-if="canReview" link type="primary" @click="openReview(row, 'approve')">初审通过</el-button>
                                    <el-button v-if="canReview" link type="danger" @click="openReview(row, 'reject')">初审驳回</el-button>
                                    <el-button v-if="canWrite" link type="warning" @click="openClose(row)">风控关闭</el-button>
                                </template>
                                <template v-else-if="row.statusCode === 'approved'">
                                    <el-tooltip
                                        v-if="canPayout"
                                        :disabled="!isSelfReviewer(row)"
                                        content="审打分离：不可由初审人本人确认打款"
                                        placement="top"
                                    >
                                        <span>
                                            <el-button link type="success" :disabled="isSelfReviewer(row)" @click="openPayout(row)">确认打款</el-button>
                                        </span>
                                    </el-tooltip>
                                    <span v-if="canPayout && isSelfReviewer(row)" class="platform-muted">审打分离：不可由初审人本人确认打款</span>
                                    <el-button v-if="canPayout" link type="danger" @click="openFail(row)">标记打款失败</el-button>
                                    <el-button v-if="canWrite" link type="warning" @click="openClose(row)">风控关闭</el-button>
                                </template>
                                <span v-else class="platform-muted">—</span>
                            </template>
                        </el-table-column>
                    </el-table>
                </PlatformState>
            </div>
        </div>

        <el-dialog v-model="refundVisible" title="平台强退" width="480px">
            <el-form label-width="120px">
                <el-form-item label="订单 ID">
                    <el-input v-model="refundForm.orderId" placeholder="请输入订单 ID" />
                </el-form-item>
                <el-form-item label="退款金额（元）">
                    <el-input v-model="refundForm.amountYuan" placeholder="留空则按可退余额全额退" />
                </el-form-item>
                <el-form-item label="退款模式">
                    <el-select v-model="refundForm.refundMode" clearable placeholder="可选" style="width: 100%">
                        <el-option label="全额退款" value="full" />
                        <el-option label="部分退款" value="partial" />
                    </el-select>
                </el-form-item>
                <el-form-item label="原因">
                    <el-input v-model="refundForm.reason" type="textarea" :rows="3" placeholder="必填" />
                </el-form-item>
            </el-form>
            <el-alert v-if="refundResult" type="success" :closable="false" :title="refundResult" />
            <template #footer>
                <el-button @click="refundVisible = false">取消</el-button>
                <el-button type="danger" :loading="refundLoading" @click="submitForceRefund">确认强退</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="reviewVisible" :title="reviewAction === 'approve' ? '初审通过' : '初审驳回'" width="420px">
            <el-input v-model="reviewRemark" type="textarea" :rows="3" placeholder="审核备注" />
            <template #footer>
                <el-button @click="reviewVisible = false">取消</el-button>
                <el-button type="primary" :loading="actionLoading" @click="submitReview">提交</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="payoutVisible" title="确认打款" width="420px">
            <el-input v-model="payoutRef" placeholder="打款流水号 payout_ref" />
            <template #footer>
                <el-button @click="payoutVisible = false">取消</el-button>
                <el-button type="primary" :loading="actionLoading" @click="submitPayout">确认打款</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="failVisible" title="标记打款失败" width="420px">
            <el-input v-model="failReason" type="textarea" :rows="3" placeholder="失败原因" />
            <template #footer>
                <el-button @click="failVisible = false">取消</el-button>
                <el-button type="danger" :loading="actionLoading" @click="submitFail">提交</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="closeVisible" title="风控关闭提现" width="420px">
            <el-input v-model="closeReason" type="textarea" :rows="3" placeholder="关闭原因" />
            <template #footer>
                <el-button @click="closeVisible = false">取消</el-button>
                <el-button type="warning" :loading="actionLoading" @click="submitClose">确认关闭</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { getPlatformActor } from '@/api/platform/auth'
import { canPlatform } from '@/config/platformMenu'
import {
    clawbackCommission,
    closePlatformWithdraw,
    confirmPlatformWithdrawPayout,
    failPlatformWithdrawPayout,
    fetchCommissionRecords,
    fetchFinanceDebts,
    fetchFinanceLedgers,
    fetchFinanceSummary,
    fetchPlatformWithdraws,
    forceRefundPlatformOrder,
    reviewPlatformWithdraw,
    unfreezeDueSettlements,
    yuanText,
} from '@/api/platform'
import {
    clawbackStatusText,
    commissionStatusText,
    commissionStatusType,
    ledgerBizTypeText,
    payoutModeText,
    withdrawStatusText,
    withdrawStatusType,
} from '@/api/platform/labels'
import type { CommissionRecord, FinanceDebtRow, FinanceLedger, FinanceSummary, PlatformWithdraw } from '@/api/platform/types'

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

const actor = computed(() => getPlatformActor())
const canWrite = computed(() => canPlatform(actor.value, 'finance:write'))
const canReview = computed(() => canPlatform(actor.value, 'finance:review', 'finance:write'))
const canPayout = computed(() => canPlatform(actor.value, 'finance:payout'))

const tab = ref('ledgers')
const banner = ref('')
const summary = ref<FinanceSummary>(emptySummary)
const summaryLoading = ref(false)
const summaryError = ref('')
const ledgers = ref<FinanceLedger[]>([])
const ledgerLoading = ref(false)
const ledgerError = ref('')
const commissions = ref<CommissionRecord[]>([])
const commissionLoading = ref(false)
const commissionError = ref('')
const debts = ref<FinanceDebtRow[]>([])
const debtLoading = ref(false)
const debtError = ref('')
const debtUserId = ref('')
const withdraws = ref<PlatformWithdraw[]>([])
const withdrawLoading = ref(false)
const withdrawError = ref('')
const withdrawStatus = ref('')
const unfreezeLoading = ref(false)

const refundVisible = ref(false)
const refundLoading = ref(false)
const refundResult = ref('')
const refundForm = reactive({ orderId: '', amountYuan: '', refundMode: '', reason: '' })

const currentWithdraw = ref<PlatformWithdraw | null>(null)
const reviewVisible = ref(false)
const reviewAction = ref<'approve' | 'reject'>('approve')
const reviewRemark = ref('')
const payoutVisible = ref(false)
const payoutRef = ref('')
const failVisible = ref(false)
const failReason = ref('')
const closeVisible = ref(false)
const closeReason = ref('')
const actionLoading = ref(false)

function kindText(kind: string) {
    if (kind === 'free_pricing_diff') return '自由定价差价'
    if (kind === 'exclusive_bonus') return '专属佣金'
    if (kind === 'referral_bonus') return '推荐团长奖励'
    return '基础固定佣金'
}

function refundText(type: string) {
    if (type === 'cancel_and_refund') return '取消商品并退款'
    if (type === 'refund_only') return '仅退款仍需发货'
    return type ? type : '—'
}

function isSelfReviewer(row: PlatformWithdraw) {
    const current = actor.value
    if (!current || !row.reviewedBy) return false
    const reviewed = String(row.reviewedBy)
    return reviewed === String(current.userId) || reviewed === String(current.adminId)
}

function yuanToFen(value: string): number | undefined {
    const text = value.trim()
    if (!text) return undefined
    const n = Number(text)
    if (!Number.isFinite(n) || n < 0) return undefined
    return Math.round(n * 100)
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

async function loadDebts() {
    debtLoading.value = true
    debtError.value = ''
    try {
        const result = await fetchFinanceDebts({
            page: 1,
            pageSize: 50,
            user_id: debtUserId.value.trim(),
        })
        debts.value = result.list
    } catch (err) {
        debts.value = []
        debtError.value = errorMessage(err, '待追回欠款接口未连通')
    } finally {
        debtLoading.value = false
    }
}

async function loadWithdraws() {
    withdrawLoading.value = true
    withdrawError.value = ''
    try {
        const result = await fetchPlatformWithdraws({
            page: 1,
            pageSize: 50,
            status_code: withdrawStatus.value,
        })
        withdraws.value = result.list
    } catch (err) {
        withdraws.value = []
        withdrawError.value = errorMessage(err, '提现列表接口未连通')
    } finally {
        withdrawLoading.value = false
    }
}

function onTabChange(name: string | number) {
    if (name === 'debts') void loadDebts()
    if (name === 'withdraws') void loadWithdraws()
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

async function triggerUnfreeze() {
    unfreezeLoading.value = true
    try {
        const result = await unfreezeDueSettlements()
        banner.value = `到期解冻完成：解冻 ${result.unlockedCount} 笔，金额 ${yuanText(result.unlockedAmountFen)}，欠款冲抵 ${yuanText(result.debtOffsetFen)}`
        ElMessage.success(banner.value)
        await Promise.all([loadDebts(), loadCommissions(), loadSummary()])
    } catch (err) {
        ElMessage.error(errorMessage(err, '到期解冻失败'))
    } finally {
        unfreezeLoading.value = false
    }
}

function openForceRefund(orderId = '') {
    refundForm.orderId = orderId
    refundForm.amountYuan = ''
    refundForm.refundMode = ''
    refundForm.reason = ''
    refundResult.value = ''
    refundVisible.value = true
}

async function submitForceRefund() {
    if (!refundForm.orderId.trim()) {
        ElMessage.warning('请填写订单 ID')
        return
    }
    if (!refundForm.reason.trim()) {
        ElMessage.warning('请填写强退原因')
        return
    }
    refundLoading.value = true
    try {
        const amountFen = yuanToFen(refundForm.amountYuan)
        const result = await forceRefundPlatformOrder(refundForm.orderId.trim(), {
            reason: refundForm.reason.trim(),
            refund_mode: refundForm.refundMode || undefined,
            refund_amount_fen: amountFen,
        })
        const debtsText = result.debtCreated.length
            ? result.debtCreated.map((item) => `用户 ${item.userId} 欠款 ${yuanText(item.debtFen)}`).join('；')
            : '未产生新欠款'
        refundResult.value = `已退款 ${yuanText(result.refundAmountFen)}。${debtsText}`
        ElMessage.success(refundResult.value)
        await loadDebts()
    } catch (err) {
        ElMessage.error(errorMessage(err, '平台强退失败'))
    } finally {
        refundLoading.value = false
    }
}

function openReview(row: PlatformWithdraw, action: 'approve' | 'reject') {
    currentWithdraw.value = row
    reviewAction.value = action
    reviewRemark.value = ''
    reviewVisible.value = true
}

async function submitReview() {
    if (!currentWithdraw.value) return
    actionLoading.value = true
    try {
        await reviewPlatformWithdraw(currentWithdraw.value.id, reviewAction.value, reviewRemark.value.trim())
        ElMessage.success(reviewAction.value === 'approve' ? '初审已通过' : '初审已驳回')
        reviewVisible.value = false
        await loadWithdraws()
    } catch (err) {
        ElMessage.error(errorMessage(err, '初审提交失败'))
    } finally {
        actionLoading.value = false
    }
}

function openPayout(row: PlatformWithdraw) {
    if (isSelfReviewer(row)) {
        ElMessage.warning('审打分离：不可由初审人本人确认打款')
        return
    }
    currentWithdraw.value = row
    payoutRef.value = ''
    payoutVisible.value = true
}

async function submitPayout() {
    if (!currentWithdraw.value) return
    if (!payoutRef.value.trim()) {
        ElMessage.warning('请填写打款流水号')
        return
    }
    actionLoading.value = true
    try {
        await confirmPlatformWithdrawPayout(currentWithdraw.value.id, payoutRef.value.trim())
        ElMessage.success('打款已确认')
        payoutVisible.value = false
        await loadWithdraws()
    } catch (err) {
        ElMessage.error(errorMessage(err, '确认打款失败'))
    } finally {
        actionLoading.value = false
    }
}

function openFail(row: PlatformWithdraw) {
    currentWithdraw.value = row
    failReason.value = ''
    failVisible.value = true
}

async function submitFail() {
    if (!currentWithdraw.value) return
    if (!failReason.value.trim()) {
        ElMessage.warning('请填写失败原因')
        return
    }
    actionLoading.value = true
    try {
        await failPlatformWithdrawPayout(currentWithdraw.value.id, failReason.value.trim())
        ElMessage.success('已标记打款失败')
        failVisible.value = false
        await loadWithdraws()
    } catch (err) {
        ElMessage.error(errorMessage(err, '标记打款失败未成功'))
    } finally {
        actionLoading.value = false
    }
}

function openClose(row: PlatformWithdraw) {
    currentWithdraw.value = row
    closeReason.value = ''
    closeVisible.value = true
}

async function submitClose() {
    if (!currentWithdraw.value) return
    if (!closeReason.value.trim()) {
        ElMessage.warning('请填写关闭原因')
        return
    }
    actionLoading.value = true
    try {
        await closePlatformWithdraw(currentWithdraw.value.id, closeReason.value.trim())
        ElMessage.success('提现已风控关闭')
        closeVisible.value = false
        await loadWithdraws()
    } catch (err) {
        ElMessage.error(errorMessage(err, '风控关闭失败'))
    } finally {
        actionLoading.value = false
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
