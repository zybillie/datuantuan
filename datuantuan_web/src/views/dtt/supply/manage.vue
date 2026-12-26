<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="header-row">
                <div>
                    <div class="page-title">供应链 · 进货管理</div>
                    <div class="sub-desc">集中管理官方商品库进货订单、履约发货状态与售后退款入口</div>
                </div>
                <div class="header-actions">
                    <el-button @click="router.push('/supply/purchase')">去进货</el-button>
                    <el-button type="primary" @click="router.push('/supply_batch_refund')">批量退款</el-button>
                </div>
            </div>

            <el-form :model="query" inline class="filter-form">
                <el-form-item label="进货单号">
                    <el-input v-model="query.purchaseNo" placeholder="请输入进货单号" clearable style="width: 180px" />
                </el-form-item>
                <el-form-item label="订单状态">
                    <el-select v-model="query.orderStatus" style="width: 130px">
                        <el-option label="全部" value="" />
                        <el-option label="待发货" value="待发货" />
                        <el-option label="已发货" value="已发货" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>

            <el-table :data="filteredRows" border stripe empty-text="暂无数据">
                <el-table-column prop="purchaseNo" label="进货单号" width="165" />
                <el-table-column prop="activityTitle" label="关联团购" min-width="150" />
                <el-table-column label="商品信息" min-width="200">
                    <template #default="{ row }">{{ row.goodsName }} × {{ row.quantity }}</template>
                </el-table-column>
                <el-table-column prop="supplierName" label="供应商" min-width="140" />
                <el-table-column label="进货金额" width="105">
                    <template #default="{ row }">¥{{ row.purchaseAmount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="orderStatus" label="订单状态" width="95" />
                <el-table-column prop="aftersaleStatus" label="团员订单售后状态" width="140" />
                <el-table-column prop="orderTime" label="下单时间" width="160" />
                <el-table-column label="操作" width="130" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="router.push('/supply_batch_refund')">申请退款</el-button>
                        <el-button link type="info" @click="ElMessage.info(`进货单 ${row.purchaseNo} 状态：${row.orderStatus}`)">详情</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { type SupplyPurchaseOrder } from '@/api/dtt/logisticsSupply'
import { fetchSupplierPurchaseOrders, type SupplierPurchaseOrder } from '@/api/dtt/remainingOps'
import { fenToYuan } from '@/api/dtt/money'

const router = useRouter()
const rows = ref<SupplyPurchaseOrder[]>([])

function mapPurchaseOrder(row: SupplierPurchaseOrder): SupplyPurchaseOrder {
    const first = row.items?.[0]
    const shipped = Number(row.status) >= 30 && Number(row.status) !== 50
    return {
        id: String(row.id),
        purchaseNo: row.purchaseOrderSn || row.orderSn,
        activityTitle: row.captainName || '',
        goodsName: first?.goodsTitle || '',
        supplierName: row.captainName || '',
        followNo: row.orderSn || '',
        nickname: row.buyerNickname || '',
        receiverName: row.receiverName || '',
        receiverPhone: row.receiverPhone || '',
        address: row.receiverAddress || '',
        quantity: Number(first?.quantity || row.totalQuantity || 0),
        purchaseAmount: fenToYuan(row.supplyAmountFen || row.retailAmountFen),
        orderStatus: shipped ? '已发货' : '待发货',
        aftersaleStatus: Number(row.refundAmountFen) > 0 || Number(row.status) === 60 ? '已退款' : '无售后',
        orderTime: row.createdAt || '',
    }
}

async function loadPurchaseOrders() {
    try {
        const page = await fetchSupplierPurchaseOrders({ page: 1, pageSize: 100 })
        rows.value = (page.list || []).map(mapPurchaseOrder)
    } catch (err: any) {
        rows.value = []
        ElMessage.error(err?.message || '加载进货订单失败')
    }
}
const page = ref(1)

const query = reactive({
    purchaseNo: '',
    orderStatus: ''
})

const filteredRows = computed(() =>
    rows.value.filter(r => {
        if (query.purchaseNo && !r.purchaseNo.includes(query.purchaseNo.trim())) return false
        if (query.orderStatus && r.orderStatus !== query.orderStatus) return false
        return true
    })
)

function handleReset() {
    query.purchaseNo = ''
    query.orderStatus = ''
    page.value = 1
}

onMounted(() => {
    void loadPurchaseOrders()
})
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.header-row { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; gap: 12px; flex-wrap: wrap; }
.page-title { font-size: 16px; font-weight: 600; color: #303133; }
.sub-desc { font-size: 12px; color: #909399; margin-top: 4px; }
.header-actions { display: flex; gap: 8px; }
.filter-form { background: #fafafa; padding: 14px 12px 2px; border-radius: 4px; margin-bottom: 14px; }
</style>
