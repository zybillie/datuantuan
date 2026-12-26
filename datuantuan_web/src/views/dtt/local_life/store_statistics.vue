<template>
    <div class="dtt-page">
        <div class="dtt-card filter-card">
            <el-form :model="query" inline class="filter-form">
                <el-form-item label="核销时间">
                    <el-date-picker
                        v-model="query.month"
                        type="month"
                        value-format="YYYY-MM"
                        placeholder="请选择月份"
                        style="width: 220px"
                    />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <div class="dtt-card">
            <div class="toolbar-row">
                <span class="count-text">共{{ filteredRows.length }}个数据</span>
                <el-button :disabled="filteredRows.length === 0" @click="handleExport">导出门店数据</el-button>
            </div>

            <el-table :data="pagedRows" border empty-text="暂无数据">
                <el-table-column prop="name" label="门店名称" min-width="320" />
                <el-table-column prop="verifyOrderCount" label="核销订单数" width="200" />
                <el-table-column label="核销订单金额" width="200">
                    <template #default="{ row }">¥{{ row.verifyAmount.toFixed(2) }}</template>
                </el-table-column>
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ filteredRows.length }} 条</span>
                <el-pagination
                    v-if="filteredRows.length > 0"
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
import { ElMessage } from 'element-plus'
import { defaultLocalLifeStores, exportCsvRows, type LocalLifeStoreItem } from '@/api/dtt/logisticsSupply'
import { formatChinaMonth } from '@/utils/dttFormat'

const currentMonth = formatChinaMonth()
const rows = ref<LocalLifeStoreItem[]>(defaultLocalLifeStores.map(item => ({ ...item, month: currentMonth })))
const page = ref(1)
const pageSize = ref(20)

const query = reactive({
    month: currentMonth
})

const filteredRows = computed(() =>
    rows.value.filter(r => {
        if (query.month && r.month !== query.month) return false
        return true
    })
)

const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredRows.value.slice(start, start + pageSize.value)
})

function handleReset() {
    query.month = currentMonth
    page.value = 1
}

function handleExport() {
    exportCsvRows(
        `本地生活门店数据_${query.month || '全部'}.csv`,
        ['门店名称', '核销订单数', '核销订单金额'],
        filteredRows.value.map(r => [r.name, r.verifyOrderCount, r.verifyAmount.toFixed(2)])
    )
    ElMessage.success(`已导出 ${filteredRows.value.length} 条门店数据`)
}
</script>

<style scoped>
.dtt-page { padding: 16px; display: flex; flex-direction: column; gap: 12px; }
.dtt-card { background: #fff; border-radius: 4px; padding: 18px 20px; }
.filter-card { padding-bottom: 6px; }
.toolbar-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.count-text { font-size: 13px; color: #303133; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 14px; }
.total-text { font-size: 13px; color: #606266; }
</style>
