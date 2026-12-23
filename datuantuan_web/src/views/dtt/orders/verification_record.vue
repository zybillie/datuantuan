<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="breadcrumb-row">
                <el-button link type="primary" @click="router.push('/orders/verification')">← 返回商品核销</el-button>
                <span class="breadcrumb-text">商品核销 &gt; 查看核销记录</span>
            </div>

            <el-form :model="query" inline class="filter-form">
                <el-form-item label="活动名称">
                    <el-input v-model="query.activityTitle" placeholder="请输入搜索活动名称" clearable style="width: 240px" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReprint">重新打印</el-button>
                </el-form-item>
            </el-form>

            <el-table :data="pagedRows" border stripe empty-text="暂无数据">
                <el-table-column prop="activityTitle" label="活动标题" min-width="160" />
                <el-table-column prop="followNick" label="跟团号/昵称" width="130" />
                <el-table-column prop="receiverInfo" label="收件人信息" min-width="180" />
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
                    :page-sizes="[10, 20, 30, 50]"
                    layout="sizes, prev, pager, next"
                    :total="filteredRows.length"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { fetchVerifyLogs } from '@/api/dtt/orders'

interface RecordRow {
    id: string
    activityTitle: string
    followNick: string
    receiverInfo: string
    orderTime: string
    amount: number
    logisticsType: string
    orderStatus: string
    verifySummary: string
    verifyTime: string
}

const router = useRouter()
const rows = ref<RecordRow[]>([])
const page = ref(1)
const pageSize = ref(20)
const query = reactive({ activityTitle: '' })

const filteredRows = computed(() =>
    rows.value.filter(r => !query.activityTitle || r.activityTitle.includes(query.activityTitle.trim()))
)

const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredRows.value.slice(start, start + pageSize.value)
})

function handleReprint() {
    ElMessage.success('已重新提交核销小票打印任务')
}

onMounted(async () => {
    const res = await fetchVerifyLogs()
    const logs = res.data || []
    rows.value = logs.map((l, i) => ({
        id: l.id || `VR-${i}`,
        activityTitle: l.activityTitle || '（店铺）我的好货',
        followNick: `${l.followNo} / ${l.nickname}`,
        receiverInfo: l.orderNo,
        orderTime: l.verifyTime,
        amount: 39.9,
        logisticsType: '顾客自提',
        orderStatus: '已提货',
        verifySummary: `${l.goodsName} × ${l.verifyQty}（${l.way}）`,
        verifyTime: l.verifyTime
    }))
})
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.breadcrumb-row { display: flex; align-items: center; gap: 8px; margin-bottom: 14px; }
.breadcrumb-text { font-size: 15px; font-weight: 600; color: #303133; }
.filter-form { background: #fafafa; padding: 14px 12px 2px; border-radius: 4px; margin-bottom: 14px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 16px; }
.total-text { font-size: 13px; color: #606266; }
</style>
