<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="breadcrumb-row">
                <el-breadcrumb separator=">">
                    <el-breadcrumb-item :to="{ path: '/orders/batch_refund' }">批量退款</el-breadcrumb-item>
                    <el-breadcrumb-item>批量退款记录</el-breadcrumb-item>
                </el-breadcrumb>
            </div>

            <el-table :data="pagedTasks" border stripe empty-text="暂无数据">
                <el-table-column prop="createTime" label="操作时间" width="180" />
                <el-table-column prop="id" label="任务编号" min-width="190" />
                <el-table-column label="退款金额" width="140">
                    <template #default="{ row }">¥{{ row.totalAmount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="count" label="退款数量" width="120" />
                <el-table-column prop="operator" label="操作人" width="130" />
                <el-table-column label="操作" width="120" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" size="small" @click="openDetail(row)">查看详情</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ tasks.length }} 条</span>
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :page-sizes="[10, 20, 40]"
                    layout="sizes, prev, pager, next"
                    :total="tasks.length"
                />
            </div>
        </div>

        <el-dialog v-model="detailVisible" title="批量退款任务详情" width="460px">
            <el-descriptions v-if="currentTask" :column="1" border>
                <el-descriptions-item label="任务编号">{{ currentTask.id }}</el-descriptions-item>
                <el-descriptions-item label="操作时间">{{ currentTask.createTime }}</el-descriptions-item>
                <el-descriptions-item label="退款数量">{{ currentTask.count }} 单</el-descriptions-item>
                <el-descriptions-item label="退款金额">¥{{ currentTask.totalAmount.toFixed(2) }}</el-descriptions-item>
                <el-descriptions-item label="执行状态">
                    <el-tag :type="currentTask.status === '已完成' ? 'success' : 'warning'" size="small">{{ currentTask.status }}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="操作人">{{ currentTask.operator }}</el-descriptions-item>
                <el-descriptions-item label="退款原因">{{ currentTask.reason || '--' }}</el-descriptions-item>
            </el-descriptions>
            <template #footer>
                <el-button type="primary" @click="detailVisible = false">关闭</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetchBatchRefundTasks, type BatchRefundTask } from '@/api/dtt/orders'

const tasks = ref<BatchRefundTask[]>([])
const page = ref(1)
const pageSize = ref(20)
const detailVisible = ref(false)
const currentTask = ref<BatchRefundTask | null>(null)

const pagedTasks = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return tasks.value.slice(start, start + pageSize.value)
})

function openDetail(row: BatchRefundTask) {
    currentTask.value = row
    detailVisible.value = true
}

onMounted(async () => {
    const res = await fetchBatchRefundTasks()
    tasks.value = res.data || []
})
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.breadcrumb-row { display: flex; align-items: center; margin-bottom: 14px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 16px; }
.total-text { font-size: 13px; color: #606266; }
</style>
