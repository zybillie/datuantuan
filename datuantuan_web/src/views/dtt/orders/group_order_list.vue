<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-form :model="filters" inline class="dtt-filter-bar">
                <el-form-item label="活动名称">
                    <el-input v-model="filters.activityTitle" placeholder="请输入搜索活动名称" clearable style="width: 190px" />
                </el-form-item>
                <el-form-item label="帮卖团长名称">
                    <el-select v-model="filters.helpOwner" placeholder="选择帮卖团长名称" clearable style="width: 160px">
                        <el-option v-for="o in helpOwnerOptions" :key="o" :label="o" :value="o" />
                    </el-select>
                </el-form-item>
                <el-form-item label="提货点名称">
                    <el-select v-model="filters.siteName" placeholder="请选择自提点" clearable style="width: 200px">
                        <el-option v-for="s in siteOptions" :key="s" :label="s" :value="s" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <div class="dtt-card">
            <el-tabs v-model="statusTab" @tab-change="page = 1">
                <el-tab-pane label="全部" name="全部" />
                <el-tab-pane label="待发货" name="待发货" />
                <el-tab-pane label="已发货" name="已发货" />
            </el-tabs>

            <div class="dtt-toolbar">
                <div class="dtt-toolbar-left">
                    <el-button type="primary" @click="handleBatchShip">批量发货</el-button>
                    <el-button @click="handleExport">批量导出订单</el-button>
                    <el-button @click="handleBatchPrint">批量打印</el-button>
                </div>
                <div class="dtt-toolbar-right">
                    <span class="sub-hint">已选 {{ selectedRows.length }} 笔团单</span>
                </div>
            </div>

            <el-table
                v-loading="loading"
                :data="pagedList"
                border
                stripe
                style="width: 100%"
                @selection-change="(rows: GroupOrderRecord[]) => (selectedRows = rows)"
            >
                <el-table-column type="selection" width="46" />
                <el-table-column prop="helpOwner" label="帮卖团长" width="130" />
                <el-table-column label="活动标题" min-width="210">
                    <template #default="{ row }">
                        <div class="cell-title">{{ row.activityTitle }}</div>
                        <div class="cell-sub">团单号：{{ row.groupOrderNo }}（含 {{ row.orderCount }} 笔子订单）</div>
                    </template>
                </el-table-column>
                <el-table-column prop="siteName" label="提货点" min-width="190" />
                <el-table-column label="交易金额" width="120">
                    <template #default="{ row }">
                        <span class="price-text">￥{{ row.tradeAmount.toFixed(2) }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="团单状态" width="110">
                    <template #default="{ row }">
                        <el-tag :type="row.status === '已发货' ? 'success' : 'warning'" size="small">{{ row.status }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="160" fixed="right">
                    <template #default="{ row }">
                        <el-button
                            v-if="row.status === '待发货'"
                            link
                            type="success"
                            size="small"
                            @click="shipOne(row)"
                        >
                            发货
                        </el-button>
                        <el-button link type="primary" size="small" @click="openDetail(row)">详情</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="dtt-pagination">
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :total="filteredList.length"
                    :page-sizes="[10, 20, 50]"
                    layout="total, sizes, prev, pager, next"
                />
            </div>
        </div>

        <el-drawer v-model="detailVisible" title="团单详情" size="440px">
            <el-descriptions v-if="current" :column="1" border>
                <el-descriptions-item label="团单号">{{ current.groupOrderNo }}</el-descriptions-item>
                <el-descriptions-item label="帮卖团长">{{ current.helpOwner }}</el-descriptions-item>
                <el-descriptions-item label="活动标题">{{ current.activityTitle }}</el-descriptions-item>
                <el-descriptions-item label="提货点">{{ current.siteName }}</el-descriptions-item>
                <el-descriptions-item label="子订单数">{{ current.orderCount }} 单</el-descriptions-item>
                <el-descriptions-item label="交易金额">￥{{ current.tradeAmount.toFixed(2) }}</el-descriptions-item>
                <el-descriptions-item label="团单状态">{{ current.status }}</el-descriptions-item>
                <el-descriptions-item label="配送信息">{{ current.expressInfo || '待分配车次' }}</el-descriptions-item>
            </el-descriptions>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { fetchGroupOrders, saveGroupOrders, exportCsv, type GroupOrderRecord } from '@/api/dtt/orders'

const loading = ref(false)
const list = ref<GroupOrderRecord[]>([])
const selectedRows = ref<GroupOrderRecord[]>([])
const statusTab = ref('全部')
const page = ref(1)
const pageSize = ref(10)
const detailVisible = ref(false)
const current = ref<GroupOrderRecord | null>(null)

const filters = reactive({
    activityTitle: '',
    helpOwner: '',
    siteName: ''
})

const helpOwnerOptions = computed(() => [...new Set(list.value.map(i => i.helpOwner).filter(Boolean))])
const siteOptions = computed(() => [...new Set(list.value.map(i => i.siteName).filter(Boolean))])

const filteredList = computed(() => {
    return list.value.filter(item => {
        if (statusTab.value !== '全部' && item.status !== statusTab.value) return false
        if (filters.activityTitle && !item.activityTitle.includes(filters.activityTitle)) return false
        if (filters.helpOwner && item.helpOwner !== filters.helpOwner) return false
        if (filters.siteName && item.siteName !== filters.siteName) return false
        return true
    })
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

async function loadData() {
    loading.value = true
    try {
        const res = await fetchGroupOrders()
        list.value = res.data || []
    } finally {
        loading.value = false
    }
}

function handleReset() {
    statusTab.value = '全部'
    filters.activityTitle = ''
    filters.helpOwner = ''
    filters.siteName = ''
    page.value = 1
}

async function shipOne(row: GroupOrderRecord) {
    const { value } = await ElMessageBox.prompt('请输入发车/物流备注', '团单发货', {
        inputValue: '冷链专车 苏F·' + String(Math.floor(10000 + Math.random() * 89999))
    })
    list.value = list.value.map(i => (i.id === row.id ? { ...i, status: '已发货', expressInfo: value } : i))
    await saveGroupOrders(list.value)
    ElMessage.success('团单已发货')
}

async function handleBatchShip() {
    const pending = selectedRows.value.filter(i => i.status === '待发货')
    if (!pending.length) {
        ElMessage.warning('请先勾选「待发货」状态的团单')
        return
    }
    await ElMessageBox.confirm(`确认对选中的 ${pending.length} 笔团单执行批量发货吗？`, '批量发货', { type: 'warning' })
    const ids = pending.map(p => p.id)
    list.value = list.value.map(i => (ids.includes(i.id) ? { ...i, status: '已发货', expressInfo: '批量派车发货' } : i))
    await saveGroupOrders(list.value)
    ElMessage.success(`已完成 ${ids.length} 笔团单批量发货`)
}

function handleExport() {
    const rows = (selectedRows.value.length ? selectedRows.value : filteredList.value).map(i => [
        i.groupOrderNo,
        i.helpOwner,
        i.activityTitle,
        i.siteName,
        i.orderCount,
        i.tradeAmount.toFixed(2),
        i.status
    ])
    exportCsv('datuantuan-group-orders.csv', ['团单号', '帮卖团长', '活动标题', '提货点', '子订单数', '交易金额', '团单状态'], rows)
    ElMessage.success(`已导出 ${rows.length} 条团单`)
}

function handleBatchPrint() {
    if (!selectedRows.value.length) {
        ElMessage.warning('请先勾选需要打印的团单')
        return
    }
    ElMessage.success(`已生成 ${selectedRows.value.length} 份团单配送商品路线打印单`)
}

function openDetail(row: GroupOrderRecord) {
    current.value = row
    detailVisible.value = true
}

onMounted(loadData)
</script>

<style scoped>
.sub-hint {
    font-size: 13px;
    color: #909399;
}
.cell-title {
    font-weight: 500;
}
.cell-sub {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
.price-text {
    color: #e02e24;
    font-weight: 600;
}
</style>
