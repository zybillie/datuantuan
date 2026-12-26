<template>
    <div class="dtt-page">
        <div class="ktt-notice-banner">
            <span class="ktt-notice-icon">!</span>
            <div class="ktt-notice-lines">
                <div>1.批量退款属高危操作，一旦处理成功，退款无法撤回，请谨慎操作。</div>
                <div>2.已经退过款的订单不支持再次批量退款。</div>
            </div>
        </div>

        <div class="dtt-card ktt-filter-card">
            <div class="refund-filter-row">
                <div class="refund-filter-item">
                    <span class="refund-label">活动名称</span>
                    <el-select v-model="filters.activity" placeholder="全部活动" clearable style="width: 240px">
                        <el-option v-for="name in activityOptions" :key="name" :label="name" :value="name" />
                    </el-select>
                </div>
                <div class="refund-filter-item">
                    <span class="refund-label">商品名称</span>
                    <el-select v-model="filters.goodsName" placeholder="请选择商品" clearable style="width: 240px">
                        <el-option v-for="name in goodsOptions" :key="name" :label="name" :value="name" />
                    </el-select>
                </div>
                <div class="refund-filter-item">
                    <span class="refund-label">订单状态</span>
                    <el-select v-model="filters.orderStatus" placeholder="请选择订单" clearable style="width: 240px">
                        <el-option v-for="st in orderStatusOptions" :key="st" :label="st" :value="st" />
                    </el-select>
                </div>
            </div>

            <div class="refund-filter-row" style="margin-top: 14px">
                <div class="refund-filter-item">
                    <span class="refund-label">团长名称</span>
                    <el-select v-model="filters.ownerName" placeholder="请选择团长名称" clearable style="width: 240px">
                        <el-option v-for="name in ownerOptions" :key="name" :label="name" :value="name" />
                    </el-select>
                </div>
                <div class="refund-filter-item">
                    <span class="refund-label">
                        提货点名称
                        <el-tooltip content="最多可选择20个自提点" placement="top">
                            <span class="help-mark">?</span>
                        </el-tooltip>
                    </span>
                    <el-select v-model="filters.pickupSite" placeholder="请选择自提点(最多20个）" clearable style="width: 240px">
                        <el-option v-for="s in siteOptions" :key="s" :label="s" :value="s" />
                    </el-select>
                </div>
                <div class="refund-filter-item">
                    <el-button type="primary" @click="page = 1">查询</el-button>
                </div>
            </div>
        </div>

        <div class="dtt-card">
            <el-tabs v-model="activeTab" class="refund-tabs" @tab-change="page = 1">
                <el-tab-pane label="全部" name="全部" />
                <el-tab-pane label="待退款" name="待退款" />
                <el-tab-pane label="已退款" name="已退款" />
            </el-tabs>

            <div class="refund-toolbar">
                <span class="selected-count">(已选择{{ selectedIds.length }}单)</span>
                <div class="refund-toolbar-right">
                    <el-button type="primary" @click="handleBatchRefund">批量退款</el-button>
                    <el-button @click="goTaskList">查看批量任务</el-button>
                </div>
            </div>

            <el-table
                :data="pagedOrders"
                border
                style="width: 100%"
                empty-text="暂无数据"
                @selection-change="onSelectionChange"
            >
                <el-table-column type="selection" width="44" :selectable="row => row.refundStatus !== '已退款'" />
                <el-table-column prop="ownerName" label="所属团长" width="125" />
                <el-table-column label="跟团号/昵称" width="130">
                    <template #default="{ row }">
                        <div class="member-no">{{ row.followNo }}</div>
                        <div class="member-row">
                            <span class="member-avatar">{{ row.nickname.slice(0, 1) }}</span>
                            <span>{{ row.nickname }}</span>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="160">
                    <template #default="{ row }">
                        <div class="goods-cell">
                            <el-checkbox v-model="row.itemChecked" :disabled="row.refundStatus === '已退款'" />
                            <div class="goods-thumb">{{ row.goodsName.slice(0, 2) }}</div>
                            <div class="goods-meta">
                                <div class="goods-name">{{ row.goodsName }}</div>
                                <div class="goods-sub">
                                    ¥{{ row.unitPrice }}/件 ×{{ row.qty }}件(已取消<span class="num-accent">{{ row.canceledQty }}</span>件，已退<span class="num-accent">¥{{ row.refundedAmount }}</span>)
                                </div>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="退款信息" width="195">
                    <template #default="{ row }">
                        <div class="refund-info-row">
                            <span>取消数量</span>
                            <el-input-number
                                v-model="row.cancelQty"
                                :min="1"
                                :max="row.qty"
                                size="small"
                                :disabled="row.refundStatus === '已退款'"
                                style="width: 108px"
                            />
                        </div>
                        <div class="refund-amount-line">退款金额 ¥{{ row.unitPrice * row.cancelQty }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="订单金额" width="130">
                    <template #default="{ row }">
                        <div>商品总价：¥{{ row.totalAmount }}</div>
                        <div>实收：¥{{ row.paidAmount }}</div>
                        <div>共计：{{ row.qty }}件</div>
                    </template>
                </el-table-column>
                <el-table-column label="订单状态" width="95" align="center">
                    <template #default="{ row }">
                        <el-tag type="success" effect="light">{{ row.orderStatus }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="退款状态" width="85" align="center">
                    <template #default="{ row }">
                        <span>{{ row.refundStatus || '-' }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="90" align="center">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="goOrderDetail(row)">订单详情</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="ktt-pagination-bar">
                <span class="ktt-page-text">共有 {{ filteredOrders.length }} 条</span>
                <span class="ktt-page-text">每页</span>
                <el-select v-model="pageSize" size="small" style="width: 68px" @change="page = 1">
                    <el-option v-for="s in [10, 20, 50, 100]" :key="s" :label="String(s)" :value="s" />
                </el-select>
                <span class="ktt-page-text">条</span>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { fetchOrders } from '@/api/dtt/orders'
import { createBatchRefundTaskApi } from '@/api/dtt/remainingOps'

interface BatchRefundOrder {
    id: string
    ownerName: string
    followNo: number
    nickname: string
    activity: string
    goodsName: string
    unitPrice: number
    qty: number
    canceledQty: number
    refundedAmount: number
    cancelQty: number
    totalAmount: number
    paidAmount: number
    orderStatus: string
    refundStatus: '' | '待退款' | '已退款'
    pickupSite: string
    itemChecked: boolean
}

const router = useRouter()

const orderStatusOptions = [
    '全部',
    '已支付，待发货',
    '已发货，待收货',
    '已支付，待提货',
    '部分提货',
    '已提货'
]
const filters = reactive({
    activity: '',
    goodsName: '',
    orderStatus: '',
    ownerName: '',
    pickupSite: ''
})

const activeTab = ref('全部')
const page = ref(1)
const pageSize = ref(20)
const selectedIds = ref<string[]>([])

const orders = ref<BatchRefundOrder[]>([])

async function loadRefundOrders() {
    try {
        const res = await fetchOrders('group')
        orders.value = (res.data || []).map((item) => {
            const qty = Number(item.quantity || 1)
            const paid = Number(item.amount || 0)
            const refunded = Number(item.refundAmount || 0)
            const unitPrice = qty > 0 ? Number((paid / qty).toFixed(2)) : paid
            return {
                id: String(item.id),
                ownerName: item.ownerName || '',
                followNo: Number(String(item.followNo || '').replace('#', '')) || 0,
                nickname: item.nickname || '',
                activity: item.activityTitle || '',
                goodsName: item.goodsName || '',
                unitPrice,
                qty,
                canceledQty: 0,
                refundedAmount: refunded,
                cancelQty: qty,
                totalAmount: paid,
                paidAmount: paid,
                orderStatus: item.orderStatus,
                refundStatus: item.aftersaleStatus === '已退款' || refunded > 0 ? '已退款' : '待退款',
                pickupSite: item.siteName || '',
                itemChecked: false
            } as BatchRefundOrder
        })
    } catch (err: any) {
        orders.value = []
        ElMessage.error(err?.message || '加载可退款订单失败')
    }
}

const activityOptions = computed(() => Array.from(new Set(orders.value.map(item => item.activity).filter(Boolean))))
const goodsOptions = computed(() => Array.from(new Set(orders.value.map(item => item.goodsName).filter(Boolean))))
const ownerOptions = computed(() => Array.from(new Set(orders.value.map(item => item.ownerName).filter(Boolean))))
const siteOptions = computed(() => Array.from(new Set(orders.value.map(item => item.pickupSite).filter(Boolean))))

const filteredOrders = computed(() => {
    return orders.value.filter(item => {
        if (activeTab.value === '待退款' && item.refundStatus === '已退款') return false
        if (activeTab.value === '已退款' && item.refundStatus !== '已退款') return false
        if (filters.activity && item.activity !== filters.activity) return false
        if (filters.goodsName && item.goodsName !== filters.goodsName) return false
        if (filters.ownerName && item.ownerName !== filters.ownerName) return false
        if (filters.pickupSite && item.pickupSite !== filters.pickupSite) return false
        return true
    })
})

const pagedOrders = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredOrders.value.slice(start, start + pageSize.value)
})

function onSelectionChange(rows: BatchRefundOrder[]) {
    selectedIds.value = rows.map(r => r.id)
}

function handleBatchRefund() {
    if (!selectedIds.value.length) {
        ElMessage.warning('请先勾选需要退款的订单')
        return
    }
    ElMessageBox.confirm('确认对已勾选的 ' + selectedIds.value.length + ' 单执行批量退款？退款后无法撤回。', '批量退款确认', {
        confirmButtonText: '确认退款',
        cancelButtonText: '取消',
        type: 'warning'
    })
        .then(async () => {
            try {
                const items = orders.value
                    .filter(order => selectedIds.value.includes(order.id) && order.refundStatus !== '已退款')
                    .map(order => ({
                        orderId: Number(order.id),
                        amountFen: Math.round(Number((order.unitPrice * order.cancelQty).toFixed(2)) * 100),
                        reason: '批量退款'
                    }))
                if (!items.length) {
                    ElMessage.warning('所选订单均无有效可退金额或状态不可退款')
                    return
                }
                await createBatchRefundTaskApi({ items, reason: '批量退款' })
                selectedIds.value = []
                await loadRefundOrders()
                ElMessage.success('批量退款任务已提交')
            } catch (err: any) {
                ElMessage.error(err?.message || '批量退款失败')
                await loadRefundOrders()
            }
        })
        .catch(() => {})
}

onMounted(() => {
    loadRefundOrders()
})

function goTaskList() {
    router.push('/orders/batch_refund/task_list')
}

function goOrderDetail(row: BatchRefundOrder) {
    router.push({ path: '/orders/order_list', query: { orderNo: row.id } })
}
</script>

<style scoped lang="scss">
.dtt-page {
    padding-right: 48px; /* 1440 下表格右缘收至右侧悬浮栏左侧，避免遮挡「操作」列 */
}
:deep(.el-table th .cell) {
    white-space: nowrap;
}
.ktt-notice-banner {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 10px 16px;
    background: #fffbe6;
    border: 1px solid #ffe58f;
    border-radius: 4px;
    font-size: 13px;
    line-height: 1.7;
    color: #303133;
}
.ktt-notice-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    margin-top: 3px;
    border-radius: 50%;
    background: #faad14;
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    flex-shrink: 0;
}
.ktt-filter-card {
    padding: 18px 20px;
}
.refund-filter-row {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: 28px;
}
.refund-filter-item {
    display: flex;
    align-items: center;
    gap: 10px;
}
.refund-label {
    min-width: 82px;
    text-align: right;
    font-size: 13px;
    color: #303133;
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 3px;
}
.help-mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 1px solid #c0c4cc;
    color: #909399;
    font-size: 11px;
    line-height: 1;
}
.refund-tabs {
    :deep(.el-tabs__header) {
        margin-bottom: 12px;
    }
}
.refund-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
}
.selected-count {
    font-size: 13px;
    color: #606266;
}
.refund-toolbar-right {
    display: flex;
    gap: 10px;
}
.member-no {
    font-size: 13px;
    color: #303133;
    margin-bottom: 4px;
}
.member-row {
    display: flex;
    align-items: center;
    gap: 6px;
}
.member-avatar {
    width: 24px;
    height: 24px;
    border-radius: 3px;
    background: #fef0f0;
    color: var(--el-color-primary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
}
.goods-cell {
    display: flex;
    align-items: center;
    gap: 10px;
}
.goods-thumb {
    width: 44px;
    height: 44px;
    border-radius: 4px;
    background: #2f7cf6;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 600;
    flex-shrink: 0;
}
.goods-name {
    font-size: 13px;
    color: #303133;
    margin-bottom: 4px;
}
.goods-sub {
    font-size: 12px;
    color: #606266;
}
.num-accent {
    color: #f56c6c;
}
.refund-info-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 6px;
}
.refund-amount-line {
    font-size: 12px;
    color: #303133;
}
.ktt-pagination-bar {
    margin-top: 14px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
}
.ktt-page-text {
    font-size: 13px;
    color: #606266;
}
</style>
