<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="task-breadcrumb">
                <el-button link @click="router.push('/orders/batch_refund')">批量退款</el-button>
                <span class="sep">&gt;</span>
                <span class="current">批量退款记录</span>
            </div>

            <el-table :data="tasks" border style="width: 100%" empty-text="暂无数据">
                <el-table-column prop="operatedAt" label="操作时间" width="180" />
                <el-table-column prop="taskNo" label="任务编号" min-width="180" />
                <el-table-column prop="refundAmount" label="退款金额" width="150" />
                <el-table-column width="160">
                    <template #header>
                        <span class="th-with-tip">
                            退款数量
                            <el-tooltip content="该批量退款任务包含的订单/商品数量" placement="top">
                                <span class="help-mark">?</span>
                            </el-tooltip>
                        </span>
                    </template>
                    <template #default="{ row }">{{ row.refundCount }}</template>
                </el-table-column>
                <el-table-column prop="operator" label="操作人" width="150" />
                <el-table-column label="操作" width="120" align="center">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="ElMessage.info('查看任务：' + row.taskNo)">查看</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="ktt-pagination-bar">
                <span class="ktt-page-text">共有 {{ tasks.length }} 条</span>
                <span class="ktt-page-text">每页</span>
                <el-select v-model="pageSize" size="small" style="width: 68px">
                    <el-option v-for="s in [10, 20, 50, 100]" :key="s" :label="String(s)" :value="s" />
                </el-select>
                <span class="ktt-page-text">条</span>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { fetchBatchRefundTasks } from '@/api/dtt/orders'

const router = useRouter()
const pageSize = ref(20)
const tasks = ref<Array<{ operatedAt: string; taskNo: string; refundAmount: string; refundCount: number; operator: string }>>([])

onMounted(async () => {
    try {
        const res = await fetchBatchRefundTasks()
        tasks.value = (res.data || []).map((row: any) => ({
            operatedAt: row.operatedAt || row.createTime || '',
            taskNo: row.taskNo || row.id || '',
            refundAmount: row.refundAmount || `¥${Number(row.totalAmount || 0).toFixed(2)}`,
            refundCount: Number(row.refundCount ?? row.count ?? 0),
            operator: row.operator || ''
        }))
    } catch (err: any) {
        tasks.value = []
        ElMessage.error(err?.message || '加载批量退款任务失败')
    }
})
</script>

<style scoped lang="scss">
.task-breadcrumb {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 16px;
    font-size: 13px;
    color: #606266;
    .sep {
        color: #c0c4cc;
    }
    .current {
        color: #303133;
        font-weight: 500;
    }
}
.th-with-tip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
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
