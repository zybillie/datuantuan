<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="breadcrumb-title">官方商品库 &gt; 批量退款</div>

            <el-alert type="warning" show-icon :closable="false" class="risk-alert">
                <template #title>
                    <div>1.批量退款操作属高危操作，一旦处理成功，退款无法撤回，请谨慎操作；</div>
                    <div>2.已经退过款的订单不支持再次批量退款；</div>
                    <div>3.未发货的进货订单不支持批量退货退款。</div>
                </template>
            </el-alert>

            <el-form :model="query" inline label-width="112px" class="filter-form">
                <el-form-item label="团购名称">
                    <el-select v-model="query.activityTitle" placeholder="请选择团购名称" clearable style="width: 190px">
                        <el-option label="（店铺）我的好货" value="（店铺）我的好货" />
                        <el-option label="冬季生鲜产地直发团" value="冬季生鲜产地直发团" />
                    </el-select>
                </el-form-item>
                <el-form-item label="商品名称">
                    <el-select v-model="query.goodsName" placeholder="请选择商品" clearable style="width: 210px">
                        <el-option v-for="g in goodsOptions" :key="g" :label="g" :value="g" />
                    </el-select>
                </el-form-item>
                <el-form-item label="订单状态">
                    <el-select v-model="query.orderStatus" placeholder="全部" clearable style="width: 150px">
                        <el-option label="全部" value="" />
                        <el-option label="待发货" value="待发货" />
                        <el-option label="已发货" value="已发货" />
                    </el-select>
                </el-form-item>
                <el-form-item label="团员订单售后状态" label-width="136px">
                    <el-select v-model="query.aftersaleStatus" style="width: 190px">
                        <el-option v-for="st in aftersaleOptions" :key="st" :label="st" :value="st === '全选' ? '' : st" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>

            <div class="action-bar">
                <span class="selected-text">待退款订单（已选择{{ selectedRows.length }}单）</span>
                <el-button type="primary" @click="confirmBatchRefund">批量退款</el-button>
            </div>

            <el-table :data="pagedRows" border stripe empty-text="暂无数据" @selection-change="onSelectionChange">
                <el-table-column type="selection" width="46" />
                <el-table-column label="商品信息" min-width="200">
                    <template #default="{ row }">
                        <div>{{ row.goodsName }}</div>
                        <div class="cell-sub">数量：{{ row.quantity }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="orderStatus" label="订单状态" width="95" />
                <el-table-column label="跟团号/昵称" width="130">
                    <template #default="{ row }">{{ row.followNo }} {{ row.nickname }}</template>
                </el-table-column>
                <el-table-column label="进货金额" width="105">
                    <template #default="{ row }">¥{{ row.purchaseAmount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="进货订单信息" min-width="190">
                    <template #default="{ row }">
                        <div>{{ row.purchaseNo }}</div>
                        <div class="cell-sub">{{ row.supplierName }} · {{ row.orderTime }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="收件人信息" min-width="200">
                    <template #default="{ row }">
                        <div>{{ row.receiverName }} {{ row.receiverPhone }}</div>
                        <div class="cell-sub">{{ row.address }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="aftersaleStatus" label="团员订单售后状态" width="150" />
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ filteredRows.length }} 条</span>
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :page-sizes="[20, 30, 50, 100]"
                    layout="sizes, prev, pager, next"
                    :total="filteredRows.length"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { defaultSupplyOrders, type SupplyPurchaseOrder } from '@/api/dtt/logisticsSupply'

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

const rows = ref<SupplyPurchaseOrder[]>(defaultSupplyOrders.map(item => ({ ...item })))
const selectedRows = ref<SupplyPurchaseOrder[]>([])
const page = ref(1)
const pageSize = ref(20)

const query = reactive({
    activityTitle: '',
    goodsName: '',
    orderStatus: '',
    aftersaleStatus: ''
})

const goodsOptions = computed(() => Array.from(new Set(rows.value.map(r => r.goodsName))))

const filteredRows = computed(() =>
    rows.value.filter(r => {
        if (query.activityTitle && r.activityTitle !== query.activityTitle) return false
        if (query.goodsName && r.goodsName !== query.goodsName) return false
        if (query.orderStatus && r.orderStatus !== query.orderStatus) return false
        if (query.aftersaleStatus && r.aftersaleStatus !== query.aftersaleStatus) return false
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
    query.orderStatus = ''
    query.aftersaleStatus = ''
    page.value = 1
}

async function confirmBatchRefund() {
    if (!selectedRows.value.length) {
        ElMessage.warning('请先选择待退款的进货订单')
        return
    }
    try {
        await ElMessageBox.confirm(
            `确认对已选择的 ${selectedRows.value.length} 笔进货订单执行批量退款吗？退款成功后无法撤回。`,
            '高危操作确认',
            { type: 'warning', confirmButtonText: '确认退款', cancelButtonText: '取消' }
        )
        selectedRows.value.forEach(r => {
            r.aftersaleStatus = '已退款，售后完成'
        })
        ElMessage.success(`已完成 ${selectedRows.value.length} 笔进货订单批量退款`)
    } catch {
        // canceled
    }
}
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.breadcrumb-title { font-size: 16px; font-weight: 600; color: #303133; margin-bottom: 12px; }
.risk-alert { margin-bottom: 14px; line-height: 1.7; }
.filter-form { background: #fafafa; padding: 14px 12px 2px; border-radius: 4px; margin-bottom: 14px; }
.action-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.selected-text { font-weight: 600; color: #303133; font-size: 14px; }
.cell-sub { font-size: 12px; color: #909399; margin-top: 2px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 16px; }
.total-text { font-size: 13px; color: #606266; }
</style>
