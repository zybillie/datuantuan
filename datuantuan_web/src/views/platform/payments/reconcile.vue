<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">支付与三方对账</h1>
                <p class="platform-page-desc">查看支付单、退款单，并导入或同步微信账单后处理差异。模拟模式下可手动触发回调入账。</p>
            </div>
        </div>
        <el-alert v-if="banner" :title="banner" type="info" show-icon closable @close="banner = ''" />
        <div class="platform-card">
            <el-tabs v-model="tab" @tab-change="onTabChange">
                <el-tab-pane label="支付单" name="orders" />
                <el-tab-pane label="退款单" name="refunds" />
                <el-tab-pane label="三方对账" name="reconcile" />
            </el-tabs>

            <PlatformState
                v-if="tab === 'orders'"
                :loading="orderLoading"
                :error="orderError"
                :empty="!orders.length"
                empty-text="暂无支付单"
                @retry="loadOrders"
            >
                <el-table :data="orders" border>
                    <el-table-column prop="id" label="支付单" width="90" />
                    <el-table-column prop="orderSn" label="订单号" width="160" />
                    <el-table-column prop="outTradeNo" label="商户单号" min-width="160" />
                    <el-table-column prop="transactionId" label="微信流水" min-width="160" />
                    <el-table-column label="金额" width="110">
                        <template #default="{ row }">{{ yuanText(row.amountFen) }}</template>
                    </el-table-column>
                    <el-table-column label="状态" width="110">
                        <template #default="{ row }">{{ paymentOrderStatusText(row.status) }}</template>
                    </el-table-column>
                    <el-table-column prop="paidAt" label="支付时间" width="170" />
                    <el-table-column v-if="payMode === 'mock' && canWrite" label="操作" width="140">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="mockNotify(row)">模拟回调入账</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </PlatformState>

            <PlatformState
                v-else-if="tab === 'refunds'"
                :loading="refundLoading"
                :error="refundError"
                :empty="!refunds.length"
                empty-text="暂无退款单"
                @retry="loadRefunds"
            >
                <el-table :data="refunds" border>
                    <el-table-column prop="refundSn" label="退款单号" min-width="160" />
                    <el-table-column prop="orderSn" label="订单号" width="160" />
                    <el-table-column label="退款金额" width="120">
                        <template #default="{ row }">{{ yuanText(row.amountFen) }}</template>
                    </el-table-column>
                    <el-table-column label="状态" width="110">
                        <template #default="{ row }">{{ paymentRefundStatusText(row.status) }}</template>
                    </el-table-column>
                    <el-table-column prop="createdAt" label="时间" width="170" />
                </el-table>
            </PlatformState>

            <div v-else>
                <div class="platform-filter-bar" style="margin-bottom: 12px">
                    <el-date-picker v-model="billDate" type="date" value-format="YYYY-MM-DD" placeholder="账单日期" />
                    <el-select v-model="billType" style="width: 140px">
                        <el-option label="交易账单" value="trade" />
                        <el-option label="资金账单" value="fundflow" />
                    </el-select>
                    <el-button v-if="canWrite" type="primary" @click="importVisible = true">导入账单</el-button>
                    <el-button v-if="canWrite" :loading="syncLoading" @click="syncBill">同步微信账单</el-button>
                    <el-button @click="loadBatches">刷新批次</el-button>
                </div>
                <PlatformState
                    :loading="batchLoading"
                    :error="batchError"
                    :empty="!batches.length"
                    empty-text="暂无对账批次"
                    @retry="loadBatches"
                >
                    <el-table :data="batches" border>
                        <el-table-column prop="id" label="批次" width="80" />
                        <el-table-column prop="billDate" label="账单日期" width="130" />
                        <el-table-column label="类型" width="110">
                            <template #default="{ row }">{{ reconcileBillTypeText(row.billType) }}</template>
                        </el-table-column>
                        <el-table-column label="状态" width="110">
                            <template #default="{ row }">{{ reconcileBatchStatusText(row.status) }}</template>
                        </el-table-column>
                        <el-table-column prop="totalCount" label="笔数" width="80" />
                        <el-table-column prop="diffCount" label="差异" width="80" />
                        <el-table-column prop="createdAt" label="创建时间" width="170" />
                        <el-table-column label="操作" width="120">
                            <template #default="{ row }">
                                <el-button link type="primary" @click="openDiffs(row)">查看差异</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </PlatformState>
            </div>
        </div>

        <el-dialog v-model="importVisible" title="导入三方账单" width="560px">
            <el-form label-width="110px">
                <el-form-item label="账单日期">
                    <el-date-picker v-model="billDate" type="date" value-format="YYYY-MM-DD" placeholder="账单日期" />
                </el-form-item>
                <el-form-item label="账单类型">
                    <el-select v-model="billType" style="width: 100%">
                        <el-option label="交易账单" value="trade" />
                        <el-option label="资金账单" value="fundflow" />
                    </el-select>
                </el-form-item>
                <el-form-item label="CSV / JSON">
                    <el-input
                        v-model="importText"
                        type="textarea"
                        :rows="8"
                        placeholder="粘贴 CSV 文本，或 JSON 数组 rows"
                    />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="importVisible = false">取消</el-button>
                <el-button type="primary" :loading="importLoading" @click="submitImport">导入</el-button>
            </template>
        </el-dialog>

        <el-drawer v-model="diffVisible" title="对账差异" size="720px">
            <div class="platform-filter-bar" style="margin-bottom: 12px">
                <el-select v-model="diffType" clearable placeholder="差异类型" style="width: 180px" @change="loadDiffs">
                    <el-option label="金额不一致" value="amount_mismatch" />
                    <el-option label="本地缺失" value="missing_local" />
                    <el-option label="渠道缺失" value="missing_remote" />
                    <el-option label="状态不一致" value="status_mismatch" />
                </el-select>
            </div>
            <PlatformState :loading="diffLoading" :error="diffError" :empty="!diffs.length" empty-text="暂无差异" @retry="loadDiffs">
                <el-table :data="diffs" border>
                    <el-table-column prop="id" label="ID" width="70" />
                    <el-table-column label="差异类型" width="130">
                        <template #default="{ row }">{{ reconcileDiffTypeText(row.diffType) }}</template>
                    </el-table-column>
                    <el-table-column prop="orderSn" label="单号" min-width="140" />
                    <el-table-column label="本地金额" width="110">
                        <template #default="{ row }">{{ yuanText(row.localAmountFen) }}</template>
                    </el-table-column>
                    <el-table-column label="渠道金额" width="110">
                        <template #default="{ row }">{{ yuanText(row.remoteAmountFen) }}</template>
                    </el-table-column>
                    <el-table-column label="处理状态" width="100">
                        <template #default="{ row }">{{ reconcileHandleStatusText(row.status) }}</template>
                    </el-table-column>
                    <el-table-column v-if="canWrite" label="操作" width="110">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="markHandled(row)">标记已处理</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </PlatformState>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { getPlatformActor } from '@/api/platform/auth'
import { canPlatform } from '@/config/platformMenu'
import {
    paymentOrderStatusText,
    paymentRefundStatusText,
    reconcileBatchStatusText,
    reconcileBillTypeText,
    reconcileDiffTypeText,
    reconcileHandleStatusText,
} from '@/api/platform/labels'
import {
    fetchPaymentConfig,
    fetchPaymentOrders,
    fetchPaymentRefunds,
    fetchReconcileBatches,
    fetchReconcileDiffs,
    handleReconcileItem,
    importReconcileBill,
    mockPaymentNotify,
    syncWechatReconcileBill,
    yuanText,
} from '@/api/platform'
import type { PaymentOrderRow, PaymentRefundRow, ReconcileBatch, ReconcileDiff } from '@/api/platform/types'

const tab = ref('orders')
const banner = ref('')
const payMode = ref('')
const canWrite = computed(() => canPlatform(getPlatformActor(), 'finance:write'))
const canReadPayConfig = computed(() => canPlatform(getPlatformActor(), 'settings:read'))

const orders = ref<PaymentOrderRow[]>([])
const orderLoading = ref(false)
const orderError = ref('')
const refunds = ref<PaymentRefundRow[]>([])
const refundLoading = ref(false)
const refundError = ref('')
const batches = ref<ReconcileBatch[]>([])
const batchLoading = ref(false)
const batchError = ref('')
const diffs = ref<ReconcileDiff[]>([])
const diffLoading = ref(false)
const diffError = ref('')
const diffVisible = ref(false)
const currentBatchId = ref('')
const diffType = ref('')
const billDate = ref('')
const billType = ref('trade')
const importVisible = ref(false)
const importText = ref('')
const importLoading = ref(false)
const syncLoading = ref(false)

function parseImportRows(text: string): unknown[] {
    const raw = text.trim()
    if (!raw) return []
    if (raw.startsWith('[') || raw.startsWith('{')) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) return parsed
        if (parsed && typeof parsed === 'object' && Array.isArray((parsed as { rows?: unknown[] }).rows)) {
            return (parsed as { rows: unknown[] }).rows
        }
        return []
    }
    const lines = raw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
    if (lines.length < 2) return []
    const headers = lines[0].split(',').map((item) => item.trim())
    return lines.slice(1).map((line) => {
        const cols = line.split(',')
        const row: Record<string, string> = {}
        headers.forEach((header, idx) => {
            row[header] = (cols[idx] || '').trim()
        })
        return row
    })
}

function applyPayMode(mode?: string) {
    const next = String(mode || '').trim()
    if (next) payMode.value = next
}

async function loadMode() {
    if (!canReadPayConfig.value) return
    try {
        const config = await fetchPaymentConfig()
        applyPayMode(config.mode)
    } catch {
        // 无 settings:read 或配置接口未接通时，改由支付单/对账批次响应推断 mode
    }
}

async function loadOrders() {
    orderLoading.value = true
    orderError.value = ''
    try {
        const result = await fetchPaymentOrders({ page: 1, pageSize: 50 })
        orders.value = result.list
        applyPayMode(result.mode)
    } catch (err) {
        orders.value = []
        orderError.value = errorMessage(err, '支付单接口未连通')
    } finally {
        orderLoading.value = false
    }
}

async function loadRefunds() {
    refundLoading.value = true
    refundError.value = ''
    try {
        const result = await fetchPaymentRefunds({ page: 1, pageSize: 50 })
        refunds.value = result.list
    } catch (err) {
        refunds.value = []
        refundError.value = errorMessage(err, '退款单接口未连通')
    } finally {
        refundLoading.value = false
    }
}

async function loadBatches() {
    batchLoading.value = true
    batchError.value = ''
    try {
        const result = await fetchReconcileBatches({ page: 1, pageSize: 50 })
        batches.value = result.list
        applyPayMode(result.mode)
    } catch (err) {
        batches.value = []
        batchError.value = errorMessage(err, '对账批次接口未连通')
    } finally {
        batchLoading.value = false
    }
}

async function loadDiffs() {
    if (!currentBatchId.value) return
    diffLoading.value = true
    diffError.value = ''
    try {
        const result = await fetchReconcileDiffs(currentBatchId.value, { diff_type: diffType.value })
        diffs.value = result.list
    } catch (err) {
        diffs.value = []
        diffError.value = errorMessage(err, '对账差异接口未连通')
    } finally {
        diffLoading.value = false
    }
}

function onTabChange(name: string | number) {
    if (name === 'refunds') void loadRefunds()
    if (name === 'reconcile') void loadBatches()
}

async function mockNotify(row: PaymentOrderRow) {
    try {
        await mockPaymentNotify({
            payment_id: row.id,
            order_id: row.orderId,
            out_trade_no: row.outTradeNo,
        })
        ElMessage.success('模拟回调入账已提交')
        await loadOrders()
    } catch (err) {
        ElMessage.error(errorMessage(err, '模拟回调失败'))
    }
}

async function submitImport() {
    if (!billDate.value) {
        ElMessage.warning('请选择账单日期')
        return
    }
    importLoading.value = true
    try {
        const rows = parseImportRows(importText.value)
        await importReconcileBill({
            bill_date: billDate.value,
            bill_type: billType.value,
            rows,
            csv_text: importText.value,
        })
        ElMessage.success('账单已导入')
        importVisible.value = false
        await loadBatches()
    } catch (err) {
        ElMessage.error(errorMessage(err, '账单导入失败'))
    } finally {
        importLoading.value = false
    }
}

async function syncBill() {
    syncLoading.value = true
    try {
        await syncWechatReconcileBill({ bill_date: billDate.value, bill_type: billType.value })
        ElMessage.success('微信账单同步已提交')
        await loadBatches()
    } catch (err) {
        const rec = err as { error_code?: number; status?: number }
        if (rec.error_code === 40963 || rec.status === 409) {
            banner.value = '当前为模拟支付模式，无法同步微信账单。请改用导入账单或切换正式模式。'
            ElMessage.warning(banner.value)
        } else {
            ElMessage.error(errorMessage(err, '同步微信账单失败'))
        }
    } finally {
        syncLoading.value = false
    }
}

function openDiffs(row: ReconcileBatch) {
    currentBatchId.value = row.id
    diffType.value = ''
    diffVisible.value = true
    void loadDiffs()
}

async function markHandled(row: ReconcileDiff) {
    try {
        await handleReconcileItem(row.id, { remark: '平台已处理' })
        ElMessage.success('差异已标记处理')
        await loadDiffs()
    } catch (err) {
        ElMessage.error(errorMessage(err, '标记处理失败'))
    }
}

onMounted(() => {
    void loadMode()
    void loadOrders()
})
</script>
