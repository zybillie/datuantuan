<template>
    <div class="dtt-page">
        <div class="risk-banner">
            <el-icon class="risk-icon" color="#e6a23c"><WarningFilled /></el-icon>
            <span>
                1.批量退款操作属高危操作，一旦处理成功，退款无法撤回，请谨慎操作；2.已经退过款的订单不支持再次批量退款；3.未发货的进货订单不支持批量退货退款。
            </span>
        </div>

        <div class="dtt-card filter-card">
            <el-form :model="query" inline class="filter-form">
                <div class="filter-row">
                    <el-form-item label="团购名称" label-width="76px">
                        <el-select v-model="query.activityTitle" placeholder="请选择团购名称" clearable style="width: 280px">
                            <el-option
                                v-for="title in activityTitleOptions"
                                :key="title"
                                :label="title"
                                :value="title"
                            />
                            <el-option v-if="activityTitleOptions.length === 0" label="没有更多了" value="__none__" disabled />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="商品名称" label-width="110px">
                        <el-select v-model="query.goodsName" placeholder="请选择商品" clearable style="width: 280px">
                            <el-option v-for="g in goodsOptions" :key="g" :label="g" :value="g" />
                            <el-option v-if="goodsOptions.length === 0" label="无结果" value="__empty__" disabled />
                        </el-select>
                    </el-form-item>
                </div>
                <div class="filter-row">
                    <el-form-item label="订单状态" label-width="76px">
                        <el-select v-model="query.orderStatus" style="width: 260px">
                            <el-option label="全部" value="全部" />
                            <el-option label="待发货" value="待发货" />
                            <el-option label="已发货" value="已发货" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="团员订单售后状态" label-width="130px">
                        <el-select v-model="query.aftersaleStatus" style="width: 240px">
                            <el-option label="全部" value="全部" />
                            <el-option v-for="st in aftersaleOptions.filter(s => s !== '全选')" :key="st" :label="st" :value="st" />
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="page = 1">查询</el-button>
                        <el-button @click="handleReset">重置</el-button>
                    </el-form-item>
                </div>
            </el-form>
        </div>

        <div class="dtt-card">
            <div class="action-bar">
                <span class="selected-text">待退款订单（已选择{{ selectedRows.length }}单）</span>
                <el-button type="primary" @click="confirmBatchRefund">批量退款</el-button>
            </div>

            <el-table :data="pagedRows" border empty-text="暂无数据" class="compact-table" @selection-change="onSelectionChange">
                <el-table-column type="selection" width="40" />
                <el-table-column label="商品信息" min-width="155">
                    <template #default="{ row }">
                        <div>{{ row.goodsName }}</div>
                        <div class="cell-sub">数量：{{ row.quantity }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="orderStatus" label="订单状态" width="76" />
                <el-table-column label="跟团号/昵称" width="106">
                    <template #default="{ row }">{{ row.followNo }} {{ row.nickname }}</template>
                </el-table-column>
                <el-table-column label="进货金额" width="80">
                    <template #default="{ row }">¥{{ row.purchaseAmount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="进货订单信息" min-width="165">
                    <template #default="{ row }">
                        <div>{{ row.purchaseNo }}</div>
                        <div class="cell-sub">{{ row.supplierName }} · {{ row.orderTime }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="收件人信息" min-width="165">
                    <template #default="{ row }">
                        <div>{{ row.receiverName }} {{ row.receiverPhone }}</div>
                        <div class="cell-sub">{{ row.address }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="aftersaleStatus" label="团员订单售后状态" width="136" />
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ filteredRows.length }} 条</span>
                <span class="total-text">每页</span>
                <el-select v-model="pageSize" size="small" style="width: 68px">
                    <el-option :label="20" :value="20" />
                    <el-option :label="50" :value="50" />
                    <el-option :label="100" :value="100" />
                </el-select>
                <span class="total-text">条</span>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { WarningFilled } from '@element-plus/icons-vue'
import { type SupplyPurchaseOrder } from '@/api/dtt/logisticsSupply'
import { fetchOrders, type OrderRecord } from '@/api/dtt/orders'
import { createBatchRefundTaskApi } from '@/api/dtt/remainingOps'

const aftersaleOptions = [
    '全选',
    '未发起售后',
    '(系统)退款中',
    '(系统)退款成功',
    '待(团长)处理',
    '(团长)拒绝退款',
    '(团长)处理中',
    '待(顾客)退货',
    '待(团长)确认退货',
    '(团员)撤销',
    '(系统)关闭'
]

const rows = ref<SupplyPurchaseOrder[]>([])

function mapOrderToSupplyRow(order: OrderRecord): SupplyPurchaseOrder {
    return {
        id: order.id,
        purchaseNo: order.orderNo,
        activityTitle: order.activityTitle,
        goodsName: order.goodsName,
        supplierName: order.supplyOwner,
        followNo: order.followNo,
        nickname: order.nickname,
        receiverName: order.receiverName,
        receiverPhone: order.receiverPhone,
        address: order.address,
        quantity: order.quantity,
        purchaseAmount: order.amount,
        orderStatus: order.orderStatus === '已发货' || order.orderStatus === '已完成' ? '已发货' : '待发货',
        aftersaleStatus: order.aftersaleStatus === '无售后' ? '未发起售后' : order.aftersaleStatus,
        orderTime: order.orderTime,
    }
}

async function loadRefundOrders() {
    try {
        const res = await fetchOrders()
        rows.value = (res.data || []).map(mapOrderToSupplyRow)
    } catch (err: any) {
        rows.value = []
        ElMessage.error(err?.message || '加载可退款订单失败')
    }
}
const selectedRows = ref<SupplyPurchaseOrder[]>([])
const page = ref(1)
const pageSize = ref(50)

const query = reactive({
    activityTitle: '',
    goodsName: '',
    orderStatus: '全部',
    aftersaleStatus: '全部'
})

const goodsOptions = computed(() => Array.from(new Set(rows.value.map(r => r.goodsName))))
const activityTitleOptions = computed(() => Array.from(new Set(rows.value.map(r => r.activityTitle).filter(Boolean))))

const filteredRows = computed(() =>
    rows.value.filter(r => {
        if (query.activityTitle && r.activityTitle !== query.activityTitle) return false
        if (query.goodsName && r.goodsName !== query.goodsName) return false
        if (query.orderStatus && query.orderStatus !== '全部' && r.orderStatus !== query.orderStatus) return false
        if (query.aftersaleStatus && query.aftersaleStatus !== '全部' && r.aftersaleStatus !== query.aftersaleStatus) return false
        return true
    })
)

const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredRows.value.slice(start, start + pageSize.value)
})

function onSelectionChange(val: SupplyPurchaseOrder[]) {
    selectedRows.value = val
}

function handleReset() {
    query.activityTitle = ''
    query.goodsName = ''
    query.orderStatus = '全部'
    query.aftersaleStatus = '全部'
    page.value = 1
}

async function confirmBatchRefund() {
    if (!selectedRows.value.length) {
        ElMessage.warning('请选择要退款的订单')
        return
    }
    try {
        await ElMessageBox.confirm(
            `确认对已选择的 ${selectedRows.value.length} 笔进货订单执行批量退款吗？退款成功后无法撤回。`,
            '高危操作确认',
            { type: 'warning', confirmButtonText: '确认退款', cancelButtonText: '取消' }
        )
        const items = selectedRows.value
            .map((row) => ({ orderId: Number(row.id), reason: '批量退款' }))
            .filter((item) => Number.isFinite(item.orderId) && item.orderId > 0)
        if (!items.length) {
            ElMessage.warning('所选订单缺少有效订单 ID，无法提交退款')
            return
        }
        await createBatchRefundTaskApi({
            orderIds: items.map((item) => item.orderId),
            items,
            reason: '批量退款',
        })
        ElMessage.success(`已提交 ${items.length} 笔订单批量退款`)
        await loadRefundOrders()
    } catch (err) {
        if (err === 'cancel' || err === 'close') return
        ElMessage.error(err instanceof Error ? err.message : '批量退款提交失败')
    }
}

onMounted(() => {
    void loadRefundOrders()
})
</script>

<style scoped>
.dtt-page { padding: 14px 16px; display: flex; flex-direction: column; gap: 12px; }
.risk-banner {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #fff9e6;
    border: 1px solid #ffe58f;
    border-radius: 4px;
    padding: 9px 14px;
    font-size: 13px;
    color: #303133;
}
.risk-icon { flex-shrink: 0; font-size: 15px; }
.dtt-card { background: #fff; border-radius: 4px; padding: 18px 20px; }
.filter-card { padding-bottom: 6px; }
.filter-row { display: flex; flex-wrap: wrap; align-items: center; }
.action-bar { display: flex; align-items: center; gap: 16px; margin-bottom: 14px; }
.selected-text { font-size: 15px; font-weight: 600; color: #303133; }
.cell-sub { font-size: 12px; color: #909399; margin-top: 2px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-top: 14px; }
.total-text { font-size: 13px; color: #606266; }
.compact-table :deep(.el-table__cell) { padding: 8px 0; font-size: 12px; }
.compact-table :deep(.cell) { padding: 0 6px; line-height: 1.45; }
.compact-table :deep(th .cell) { white-space: nowrap; }
</style>
