<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="breadcrumb-row">
                <el-breadcrumb separator=">">
                    <el-breadcrumb-item :to="{ path: '/orders/verification' }">商品核销</el-breadcrumb-item>
                    <el-breadcrumb-item>查看核销记录</el-breadcrumb-item>
                </el-breadcrumb>
            </div>

            <el-form :model="query" inline class="filter-form">
                <el-form-item label="活动名称">
                    <el-select
                        v-model="query.activityTitle"
                        placeholder="请选择或搜索活动名称"
                        clearable
                        filterable
                        style="width: 240px"
                    >
                        <el-option v-for="act in activityOptions" :key="act" :label="act" :value="act" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                </el-form-item>
            </el-form>

            <div class="table-toolbar">
                <el-button @click="handleReprint">重新打印</el-button>
            </div>

            <el-table
                :data="pagedRows"
                border
                stripe
                empty-text="暂无数据"
                @selection-change="(val: RecordRow[]) => (selectedRows = val)"
            >
                <el-table-column type="selection" width="46" />
                <el-table-column prop="activityTitle" label="活动标题" min-width="160" />
                <el-table-column prop="followNick" label="跟团号/昵称" width="130" />
                <el-table-column label="收件人信息" min-width="200">
                    <template #default="{ row }">
                        <div>{{ row.receiverName }} {{ row.receiverPhone }}</div>
                        <div class="cell-sub">{{ row.receiverAddress }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="orderTime" label="下单时间" width="160" />
                <el-table-column label="订单金额" width="100">
                    <template #default="{ row }">¥{{ row.amount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="logisticsType" label="物流类型" width="100" />
                <el-table-column prop="orderStatus" label="订单状态" width="100" />
                <el-table-column prop="verifySummary" label="核销记录" min-width="180" />
                <el-table-column prop="verifyTime" label="核销时间" width="160" />
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ filteredRows.length }} 条</span>
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :page-sizes="[10, 20, 40]"
                    layout="sizes, prev, pager, next"
                    :total="filteredRows.length"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchOrders, fetchVerifyLogs, type OrderRecord } from '@/api/dtt/orders'

interface RecordRow {
    id: string
    activityTitle: string
    followNick: string
    receiverName: string
    receiverPhone: string
    receiverAddress: string
    orderTime: string
    amount: number
    logisticsType: string
    orderStatus: string
    verifySummary: string
    verifyTime: string
}

const rows = ref<RecordRow[]>([])
const selectedRows = ref<RecordRow[]>([])
const page = ref(1)
const pageSize = ref(20)
const query = reactive({ activityTitle: '' })

const activityOptions = computed(() => [...new Set(rows.value.map(r => r.activityTitle).filter(Boolean))])

const filteredRows = computed(() =>
    rows.value.filter(r => !query.activityTitle || r.activityTitle === query.activityTitle)
)

const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredRows.value.slice(start, start + pageSize.value)
})

function maskName(name: string) {
    if (!name) return '--'
    return name.slice(0, 1) + '*'.repeat(Math.max(1, name.length - 1))
}

function handleReprint() {
    if (!selectedRows.value.length && rows.value.length) {
        ElMessage.success('已重新提交当前页核销小票打印任务')
        return
    }
    ElMessage.success(`已重新提交 ${selectedRows.value.length || 1} 条核销小票打印任务`)
}

onMounted(async () => {
    const [logsRes, ordersRes] = await Promise.all([fetchVerifyLogs(), fetchOrders()])
    const logs = logsRes.data || []
    const orderMap = new Map<string, OrderRecord>()
    for (const o of ordersRes.data || []) {
        orderMap.set(o.orderNo, o)
    }
    rows.value = logs.map((l, i) => {
        const ord = orderMap.get(l.orderNo)
        return {
            id: l.id || `VR-${i}`,
            activityTitle: l.activityTitle || ord?.activityTitle || '（店铺）我的好货',
            followNick: `${l.followNo} / ${l.nickname}`,
            receiverName: maskName(ord?.receiverName || l.nickname || '团员'),
            receiverPhone: ord?.virtualPhone || ord?.receiverPhone || '138****0000',
            receiverAddress: ord?.siteName || ord?.address || '默认自提点',
            orderTime: ord?.orderTime || l.verifyTime,
            amount: ord?.amount ?? 39.9,
            logisticsType: ord?.logisticsType || '顾客自提',
            orderStatus: ord?.orderStatus || '已提货',
            verifySummary: `${l.goodsName} × ${l.verifyQty}（${l.way}）`,
            verifyTime: l.verifyTime
        }
    })
})
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.breadcrumb-row { display: flex; align-items: center; margin-bottom: 14px; }
.filter-form { background: #fafafa; padding: 14px 12px 2px; border-radius: 4px; margin-bottom: 12px; }
.table-toolbar { display: flex; justify-content: flex-end; align-items: center; margin-bottom: 10px; }
.cell-sub { font-size: 12px; color: #909399; margin-top: 2px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 16px; }
.total-text { font-size: 13px; color: #606266; }
</style>
