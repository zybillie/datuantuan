<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-form :model="query" inline class="filter-form">
                <el-form-item label="商品名称">
                    <el-input v-model="query.name" placeholder="请输入商品名称" clearable style="width: 220px" />
                </el-form-item>
                <el-form-item label="商品分类">
                    <el-select v-model="query.category" placeholder="请选择商品分类" clearable style="width: 200px">
                        <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>

            <div class="section-divider" />

            <div class="toolbar-row">
                <div class="status-group" role="tablist">
                    <button
                        v-for="tab in statusTabs"
                        :key="tab"
                        type="button"
                        class="status-btn"
                        :class="{ active: activeStatus === tab }"
                        @click="selectStatus(tab)"
                    >
                        {{ tab }}
                    </button>
                </div>
                <el-button type="primary" @click="router.push('/local_life/edit')">创建商品</el-button>
            </div>

            <el-table :data="pagedRows" border empty-text="暂无数据" class="compact-table">
                <el-table-column label="商品信息" min-width="195">
                    <template #default="{ row }">
                        <div class="cell-strong">{{ row.name }}</div>
                        <div class="cell-sub">核销门店：{{ row.storeNames.join('、') || '全部适用门店' }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="goodsCode" label="商品ID" width="88" />
                <el-table-column prop="category" label="分类" width="76" />
                <el-table-column label="团购价" width="76">
                    <template #default="{ row }">¥{{ row.groupPrice.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="佣金" width="54">
                    <template #default="{ row }">{{ row.commissionRate }}%</template>
                </el-table-column>
                <el-table-column prop="sales" label="销量" width="54" />
                <el-table-column label="库存" width="54">
                    <template #default="{ row }">{{ row.stock === null ? '不限' : row.stock }}</template>
                </el-table-column>
                <el-table-column prop="saleEndTime" label="售卖结束时间" width="144" />
                <el-table-column label="状态" width="74">
                    <template #default="{ row }">
                        <el-tag
                            :type="row.status === '在售中' ? 'success' : row.status === '审核中' ? 'warning' : row.status === '已驳回' ? 'danger' : 'info'"
                            size="small"
                        >
                            {{ row.status }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="94">
                    <template #default="{ row }">
                        <el-button link type="primary" size="small" @click="toggleStatus(row)">
                            {{ row.status === '在售中' ? '下架' : '上架' }}
                        </el-button>
                        <el-button link size="small" @click="router.push('/local_life/edit?id=' + row.id)">编辑</el-button>
                    </template>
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
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { defaultLocalLifeGoods, type LocalLifeGoodsItem } from '@/api/dtt/logisticsSupply'

const router = useRouter()
const categories = ['餐饮美食', '游玩住宿', '休闲娱乐', '丽人美发', '生活服务']
const statusTabs = ['全部', '在售中', '审核中', '已驳回', '已下架'] as const

const rows = ref<LocalLifeGoodsItem[]>(defaultLocalLifeGoods.map(item => ({ ...item })))
const activeStatus = ref<string>('全部')
const page = ref(1)
const pageSize = ref(20)

const query = reactive({
    name: '',
    category: ''
})

const filteredRows = computed(() =>
    rows.value.filter(item => {
        if (activeStatus.value !== '全部' && item.status !== activeStatus.value) return false
        if (query.name && !item.name.includes(query.name.trim())) return false
        if (query.category && item.category !== query.category) return false
        return true
    })
)

const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredRows.value.slice(start, start + pageSize.value)
})

function selectStatus(tab: string) {
    activeStatus.value = tab
    page.value = 1
}

function handleReset() {
    query.name = ''
    query.category = ''
    activeStatus.value = '全部'
    page.value = 1
}

function toggleStatus(row: LocalLifeGoodsItem) {
    row.status = row.status === '在售中' ? '已下架' : '在售中'
    ElMessage.success(`商品已${row.status === '在售中' ? '上架' : '下架'}`)
}
</script>

<style scoped>
.dtt-page { padding: 0; }
.dtt-card { background: #fff; border-radius: 4px; padding: 16px; }
.filter-form { margin-bottom: 4px; }
.filter-form :deep(.el-form-item) { margin-bottom: 12px; }
.section-divider { height: 1px; background: #f0f2f5; margin: 4px 0 16px; }
.toolbar-row { display: flex; align-items: center; gap: 16px; margin-bottom: 14px; }
.status-group { display: inline-flex; border: 1px solid #dcdfe6; border-radius: 3px; overflow: hidden; }
.status-btn {
    padding: 6px 14px;
    font-size: 13px;
    color: #303133;
    background: #fff;
    border: none;
    border-right: 1px solid #dcdfe6;
    cursor: pointer;
    line-height: 1.4;
}
.status-btn:last-child { border-right: none; }
.status-btn.active {
    color: var(--el-color-primary);
    border-color: var(--el-color-primary);
    background: var(--el-color-primary-light-9);
    font-weight: 500;
}
.cell-strong { font-weight: 500; color: #303133; }
.cell-sub { font-size: 12px; color: #909399; margin-top: 2px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 14px; }
.total-text { font-size: 13px; color: #606266; }
.compact-table :deep(.el-table__cell) { padding: 8px 0; font-size: 12px; }
.compact-table :deep(.cell) { padding: 0 6px; line-height: 1.45; }
.compact-table :deep(th .cell) { white-space: nowrap; }
.compact-table :deep(.el-button--small) { padding: 0; font-size: 12px; }
.compact-table :deep(.el-button + .el-button) { margin-left: 8px; }
</style>
