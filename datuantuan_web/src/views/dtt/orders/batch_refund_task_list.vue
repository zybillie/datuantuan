<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="breadcrumb-row">
                <el-button link type="primary" @click="router.push('/orders/batch_refund')">← 返回批量退款</el-button>
                <span class="breadcrumb-text">批量退款 &gt; 批量任务记录</span>
            </div>

            <el-table :data="tasks" border stripe empty-text="暂无数据">
                <el-table-column prop="id" label="任务编号" width="190" />
                <el-table-column prop="createTime" label="创建时间" width="170" />
                <el-table-column prop="count" label="涉及订单数" width="120" />
                <el-table-column label="退款总金额" width="130">
                    <template #default="{ row }">¥{{ row.totalAmount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="reason" label="退款原因" min-width="180" />
                <el-table-column label="执行状态" width="110">
                    <template #default="{ row }">
                        <el-tag :type="row.status === '已完成' ? 'success' : 'warning'" size="small">{{ row.status }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="operator" label="操作人" width="120" />
            </el-table>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { fetchBatchRefundTasks, type BatchRefundTask } from '@/api/dtt/orders'

const router = useRouter()
const tasks = ref<BatchRefundTask[]>([])

onMounted(async () => {
    const res = await fetchBatchRefundTasks()
    tasks.value = res.data || []
})
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.breadcrumb-row { display: flex; align-items: center; gap: 8px; margin-bottom: 14px; }
.breadcrumb-text { font-size: 15px; font-weight: 600; color: #303133; }
</style>
