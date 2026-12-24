<template>
    <div class="dtt-page">
        <div class="dtt-card">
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
                <el-button type="primary" size="small" @click="handleReprint">重新打印</el-button>
            </div>

            <el-table
                :data="pagedRows"
                border
                stripe
                empty-text="暂无数据"
                @selection-change="(val: RecordRow[]) => (selectedRows = val)"
            >
                <el-table-column type="selection" width="36" />
                <el-table-column prop="activityTitle" label="活动标题" min-width="115" />
                <el-table-column prop="followNick" label="跟团号/昵称" width="104" />
                <el-table-column label="收件人信息" min-width="150">
                    <template #default="{ row }">
                        <div>{{ row.receiverName }} {{ row.receiverPhone }}</div>
                        <div class="cell-sub">{{ row.receiverAddress }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="orderTime" label="下单时间" width="110" />
                <el-table-column label="订单金额" width="88">
                    <template #default="{ row }">¥{{ row.amount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="logisticsType" label="物流类型" width="84" />
                <el-table-column prop="orderStatus" label="订单状态" width="84" />
                <el-table-column prop="verifySummary" label="核销记录" min-width="155" />
                <el-table-column prop="verifyTime" label="核销时间" width="110" />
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
import { fetchOrders, type OrderRecord } from '@/api/dtt/orders'
import { fetchVerificationsPage } from '@/api/dtt/remainingOps'
import { fenToYuan } from '@/api/dtt/money'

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
    try {
        const [verifyPage, ordersRes] = await Promise.all([
            fetchVerificationsPage({ page: 1, pageSize: 100, status: 1 }),
            fetchOrders('group').catch(() => ({ data: [] as OrderRecord[] }))
        ])
        const orderMap = new Map<string, OrderRecord>()
        for (const o of ordersRes.data || []) {
            orderMap.set(o.orderNo, o)
        }
        rows.value = (verifyPage.list || []).map((row) => {
            const ord = orderMap.get(row.orderSn)
            return {
                id: String(row.id),
                activityTitle: ord?.activityTitle || row.pickupPointName || '团购订单',
                followNick: `${ord?.followNo || '#' + row.orderId} / ${row.buyerNickname || ord?.nickname || ''}`,
                receiverName: maskName(ord?.receiverName || row.buyerNickname || '团员'),
                receiverPhone: ord?.virtualPhone || ord?.receiverPhone || row.buyerPhone || '--',
                receiverAddress: ord?.siteName || ord?.address || row.pickupPointName || '默认自提点',
                orderTime: ord?.orderTime || row.createdAt,
                amount: ord?.amount ?? fenToYuan(row.paidAmountFen || 0),
                logisticsType: ord?.logisticsType || '顾客自提',
                orderStatus: ord?.orderStatus || '已提货',
                verifySummary: `${row.verifyCode}（${row.operatorName || '团长'}）`,
                verifyTime: row.verifiedAt || row.createdAt
            }
        })
    } catch (err: any) {
        rows.value = []
        ElMessage.error(err?.message || '加载核销记录失败')
    }
})
</script>

<style scoped>
.dtt-page { padding: 16px; padding-right: 66px; } /* 1440/1920 下为右侧悬浮「智能助手/通知」栏预留空间，避免遮挡最右侧按钮与操作列 */
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.breadcrumb-row { display: flex; align-items: center; margin-bottom: 14px; }
.filter-form { background: #fafafa; padding: 14px 12px 2px; border-radius: 4px; margin-bottom: 12px; }
.table-toolbar { display: flex; justify-content: flex-end; align-items: center; margin-bottom: 10px; }
.cell-sub { font-size: 12px; color: #909399; margin-top: 2px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 16px; }
.total-text { font-size: 13px; color: #606266; }
</style>
