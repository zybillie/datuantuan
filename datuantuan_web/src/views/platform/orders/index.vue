<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">订单列表</h1>
                <p class="platform-page-desc">查看全平台订单。列表数据来自 /api/platform/orders，接口失败时只提示失败，不展示本地假数据。</p>
            </div>
        </div>
        <div class="platform-card">
            <div class="platform-filter-bar">
                <el-input v-model="filters.keyword" placeholder="订单号" clearable style="width: 220px" @keyup.enter="search" />
                <el-select v-model="filters.resellMode" placeholder="帮卖属性" clearable style="width: 150px">
                    <el-option label="自卖" value="none" />
                    <el-option label="复制帮卖" value="copy" />
                    <el-option label="分享帮卖" value="share" />
                </el-select>
                <el-button type="primary" @click="search">查询</el-button>
                <el-button @click="reset">重置</el-button>
            </div>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无订单数据" @retry="load">
                <div class="orders-table-wrap">
                    <el-table :data="list" border class="orders-table">
                        <el-table-column prop="orderSn" label="订单号" min-width="140" />
                        <el-table-column label="团购" min-width="160">
                            <template #default="{ row }">
                                <div>{{ row.activityTitle || '—' }}</div>
                                <div class="platform-muted">活动 #{{ row.activityId || '—' }} · 团长 #{{ row.captainId || '—' }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column label="买家" min-width="120">
                            <template #default="{ row }">
                                <div>{{ row.buyerNickname || '—' }}</div>
                                <div class="platform-muted">{{ row.buyerPhone || '—' }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column label="实付 / 退款" min-width="120">
                            <template #default="{ row }">
                                <div class="platform-money">{{ yuanText(row.paidAmountFen) }}</div>
                                <div class="platform-muted">退款 {{ yuanText(row.refundAmountFen) }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column label="帮卖属性" width="100">
                            <template #default="{ row }">{{ orderResellModeText(row.resellMode) }}</template>
                        </el-table-column>
                        <el-table-column label="状态" width="120">
                            <template #default="{ row }">
                                <el-tag size="small" :type="orderStatusType(row.status)">{{ orderStatusText(row.status) }}</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column prop="createdAt" label="下单时间" min-width="150" />
                        <el-table-column label="操作" width="240" fixed="right" class-name="orders-action-col">
                            <template #default="{ row }">
                                <div class="orders-actions">
                                    <el-button link type="primary" @click="openDetail(row)">详情</el-button>
                                    <el-button
                                        v-if="canConfirm"
                                        link
                                        type="primary"
                                        :disabled="!canConfirmRow(row) || confirmingId === row.id"
                                        :loading="confirmingId === row.id"
                                        @click="confirmReceipt(row)"
                                    >
                                        {{ row.confirmReceiptAt ? '已确认收货' : '确认收货' }}
                                    </el-button>
                                    <el-button
                                        v-if="canRefund"
                                        link
                                        type="danger"
                                        :disabled="!canRefundRow(row)"
                                        @click="openForceRefund(row)"
                                    >
                                        平台强退
                                    </el-button>
                                </div>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
                <div class="platform-pagination">
                    <el-pagination
                        v-model:current-page="page"
                        layout="total, prev, pager, next"
                        :total="total"
                        :page-size="pageSize"
                        @current-change="load"
                    />
                </div>
            </PlatformState>
        </div>

        <el-drawer v-model="detailVisible" title="订单详情" size="420px">
            <el-descriptions v-if="detail" :column="1" border>
                <el-descriptions-item label="订单号">{{ detail.orderSn }}</el-descriptions-item>
                <el-descriptions-item label="订单 ID">{{ detail.id }}</el-descriptions-item>
                <el-descriptions-item label="团购">{{ detail.activityTitle || '—' }}</el-descriptions-item>
                <el-descriptions-item label="买家">{{ detail.buyerNickname || '—' }} {{ detail.buyerPhone }}</el-descriptions-item>
                <el-descriptions-item label="订单金额">{{ yuanText(detail.totalAmountFen) }}</el-descriptions-item>
                <el-descriptions-item label="实付金额">{{ yuanText(detail.paidAmountFen) }}</el-descriptions-item>
                <el-descriptions-item label="退款金额">{{ yuanText(detail.refundAmountFen) }}</el-descriptions-item>
                <el-descriptions-item label="状态">{{ orderStatusText(detail.status) }}</el-descriptions-item>
                <el-descriptions-item label="帮卖属性">{{ orderResellModeText(detail.resellMode) }}</el-descriptions-item>
                <el-descriptions-item label="物流单号">{{ detail.expressNo || '—' }}</el-descriptions-item>
                <el-descriptions-item label="下单时间">{{ detail.createdAt || '—' }}</el-descriptions-item>
                <el-descriptions-item label="支付时间">{{ detail.paidAt || '—' }}</el-descriptions-item>
                <el-descriptions-item label="发货时间">{{ detail.shippedAt || '—' }}</el-descriptions-item>
                <el-descriptions-item label="确认收货">{{ detail.confirmReceiptAt || '—' }}</el-descriptions-item>
            </el-descriptions>
        </el-drawer>

        <el-dialog v-model="refundVisible" title="平台强退" width="480px">
            <el-form label-width="120px">
                <el-form-item label="订单">
                    <span>{{ refundTarget?.orderSn }}（ID {{ refundTarget?.id }}）</span>
                </el-form-item>
                <el-form-item label="退款金额（元）">
                    <el-input v-model="refundForm.amountYuan" placeholder="留空则按可退余额全额退" />
                </el-form-item>
                <el-form-item label="原因">
                    <el-input v-model="refundForm.reason" type="textarea" :rows="3" placeholder="必填" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="refundVisible = false">取消</el-button>
                <el-button type="danger" :loading="refundLoading" @click="submitForceRefund">确认强退</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { getPlatformActor } from '@/api/platform/auth'
import { canPlatform } from '@/config/platformMenu'
import { confirmPlatformReceipt, fetchPlatformOrders, forceRefundPlatformOrder, yuanText } from '@/api/platform'
import { orderResellModeText, orderStatusText, orderStatusType } from '@/api/platform/labels'
import type { PlatformOrder } from '@/api/platform/types'

const loading = ref(false)
const error = ref('')
const list = ref<PlatformOrder[]>([])
const total = ref(0)
const page = ref(1)
const pageSize = 20
const filters = reactive({ keyword: '', resellMode: '' })
const confirmingId = ref('')
const detailVisible = ref(false)
const detail = ref<PlatformOrder | null>(null)
const refundVisible = ref(false)
const refundLoading = ref(false)
const refundTarget = ref<PlatformOrder | null>(null)
const refundForm = reactive({ amountYuan: '', reason: '' })

const actor = computed(() => getPlatformActor())
const canConfirm = computed(() => canPlatform(actor.value, 'fulfillment:write'))
const canRefund = computed(() => canPlatform(actor.value, 'finance:write'))

function canConfirmRow(row: PlatformOrder) {
    if (row.confirmReceiptAt) return false
    if (row.status === 10 || row.status === 50 || row.status === 60) return false
    return row.status === 20 || row.status === 30 || row.status === 40
}

function canRefundRow(row: PlatformOrder) {
    if (row.status === 10 || row.status === 50 || row.status === 60) return false
    return row.paidAmountFen > row.refundAmountFen
}

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchPlatformOrders({
            page: page.value,
            pageSize,
            keyword: filters.keyword,
            resellMode: filters.resellMode,
        })
        list.value = result.list
        total.value = result.total
    } catch (err) {
        list.value = []
        total.value = 0
        error.value = errorMessage(err, '订单列表接口请求失败')
    } finally {
        loading.value = false
    }
}

function search() {
    page.value = 1
    void load()
}

function reset() {
    filters.keyword = ''
    filters.resellMode = ''
    search()
}

function openDetail(row: PlatformOrder) {
    detail.value = row
    detailVisible.value = true
}

async function confirmReceipt(row: PlatformOrder) {
    try {
        await ElMessageBox.confirm(`确认对订单 ${row.orderSn} 执行平台代确认收货？`, '确认收货', {
            type: 'warning',
            confirmButtonText: '确认',
            cancelButtonText: '取消',
        })
    } catch {
        return
    }
    confirmingId.value = row.id
    try {
        await confirmPlatformReceipt(row.id)
        ElMessage.success('已确认收货')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '确认收货失败'))
    } finally {
        confirmingId.value = ''
    }
}

function openForceRefund(row: PlatformOrder) {
    refundTarget.value = row
    refundForm.amountYuan = ''
    refundForm.reason = ''
    refundVisible.value = true
}

async function submitForceRefund() {
    if (!refundTarget.value) return
    const reason = refundForm.reason.trim()
    if (!reason) {
        ElMessage.warning('请填写强退原因')
        return
    }
    const payload: { reason: string; refund_amount_fen?: number; refund_mode?: string } = {
        reason,
        refund_mode: 'refund_only',
    }
    const amountYuan = refundForm.amountYuan.trim()
    if (amountYuan) {
        const yuan = Number(amountYuan)
        if (!Number.isFinite(yuan) || yuan <= 0) {
            ElMessage.warning('退款金额须为正数')
            return
        }
        payload.refund_amount_fen = Math.round(yuan * 100)
    }
    refundLoading.value = true
    try {
        await forceRefundPlatformOrder(refundTarget.value.id, payload)
        ElMessage.success('平台强退已提交')
        refundVisible.value = false
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '平台强退失败'))
    } finally {
        refundLoading.value = false
    }
}

onMounted(() => {
    void load()
})
</script>

<style scoped>
.orders-table-wrap {
    width: 100%;
    overflow-x: auto;
}
.orders-table {
    width: 100%;
}
.orders-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 4px;
    white-space: normal;
}
.orders-table :deep(.orders-action-col .cell) {
    overflow: visible;
}
</style>
