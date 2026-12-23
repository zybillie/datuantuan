<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="page-title">本地生活</div>

            <el-form :model="query" inline class="filter-form">
                <el-form-item label="商品名称">
                    <el-input v-model="query.name" placeholder="请输入商品名称" clearable style="width: 220px" />
                </el-form-item>
                <el-form-item label="商品分类">
                    <el-select v-model="query.category" placeholder="请选择商品分类" clearable style="width: 180px">
                        <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>

            <div class="tabs-bar">
                <el-tabs v-model="activeStatus" class="status-tabs" @tab-change="page = 1">
                    <el-tab-pane label="全部" name="全部" />
                    <el-tab-pane label="在售中" name="在售中" />
                    <el-tab-pane label="审核中" name="审核中" />
                    <el-tab-pane label="已驳回" name="已驳回" />
                    <el-tab-pane label="已下架" name="已下架" />
                </el-tabs>
                <el-button type="primary" @click="openCreateDialog">创建商品</el-button>
            </div>

            <el-table :data="pagedRows" border stripe empty-text="暂无数据">
                <el-table-column label="商品信息" min-width="230">
                    <template #default="{ row }">
                        <div class="cell-strong">{{ row.name }}</div>
                        <div class="cell-sub">核销门店：{{ row.storeNames.join('、') || '全部适用门店' }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="goodsCode" label="商品ID" width="120" />
                <el-table-column prop="category" label="分类" width="105" />
                <el-table-column label="团购价" width="100">
                    <template #default="{ row }">¥{{ row.groupPrice.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="佣金" width="90">
                    <template #default="{ row }">{{ row.commissionRate }}%</template>
                </el-table-column>
                <el-table-column prop="sales" label="销量" width="85" />
                <el-table-column label="库存" width="90">
                    <template #default="{ row }">{{ row.stock === null ? '不限' : row.stock }}</template>
                </el-table-column>
                <el-table-column prop="saleEndTime" label="售卖结束时间" width="165" />
                <el-table-column label="状态" width="95">
                    <template #default="{ row }">
                        <el-tag
                            :type="row.status === '在售中' ? 'success' : row.status === '审核中' ? 'warning' : row.status === '已驳回' ? 'danger' : 'info'"
                            size="small"
                        >
                            {{ row.status }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="140" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="toggleStatus(row)">
                            {{ row.status === '在售中' ? '下架' : '上架' }}
                        </el-button>
                        <el-button link type="info" @click="openEditDialog(row)">编辑</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ filteredRows.length }} 条</span>
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :page-sizes="[20, 30, 50, 100]"
                    layout="sizes, prev, pager, next"
                    :total="filteredRows.length"
                />
            </div>
        </div>

        <el-dialog v-model="dialogVisible" :title="editingId ? '编辑商品' : '创建商品'" width="680px" destroy-on-close>
            <el-form :model="form" label-width="110px">
                <el-form-item label="商品名称" required>
                    <el-input v-model="form.name" placeholder="请输入商品名称，最多30个字" maxlength="30" show-word-limit />
                </el-form-item>
                <el-form-item label="商品分类" required>
                    <el-select v-model="form.category" placeholder="请选择商品分类" style="width: 100%">
                        <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
                    </el-select>
                </el-form-item>
                <el-form-item label="核销门店">
                    <el-select v-model="form.storeNames" multiple placeholder="请选择可用核销门店" style="width: 100%">
                        <el-option v-for="s in storeOptions" :key="s" :label="s" :value="s" />
                    </el-select>
                </el-form-item>
                <el-form-item label="套餐分组名称">
                    <el-input v-model="form.groupName" placeholder="请输入分组名称" />
                </el-form-item>
                <el-form-item label="单品名称/份数">
                    <div class="inline-row">
                        <el-input v-model="form.singleItemName" placeholder="请输入单品名称" style="flex: 1" />
                        <el-input-number v-model="form.singleItemCount" :min="1" placeholder="请输入份数" style="width: 130px" />
                        <el-input-number v-model="form.singleItemPrice" :min="0" :precision="2" placeholder="价格" style="width: 130px" />
                    </div>
                </el-form-item>
                <el-form-item label="团购价(元)" required>
                    <el-input-number v-model="form.groupPrice" :min="0.01" :precision="2" />
                </el-form-item>
                <el-form-item label="库存">
                    <el-input-number v-model="form.stock" :min="0" placeholder="库存不限请留空" />
                </el-form-item>
                <el-form-item label="售卖结束时间">
                    <el-input v-model="form.saleEndTime" placeholder="请输入售卖结束时间，如 2027-03-31 23:59:59" />
                </el-form-item>
                <el-form-item label="其他规则">
                    <el-input
                        v-model="form.rules"
                        type="textarea"
                        :rows="3"
                        placeholder="请输入其他规则，不同规则之间请使用回车换行"
                    />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" @click="saveGoods">提交保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { defaultLocalLifeGoods, defaultLocalLifeStores, type LocalLifeGoodsItem } from '@/api/dtt/logisticsSupply'

const categories: LocalLifeGoodsItem['category'][] = ['餐饮美食', '游玩住宿', '休闲娱乐', '丽人美发', '生活服务']
const storeOptions = defaultLocalLifeStores.map(s => s.name)

const rows = ref<LocalLifeGoodsItem[]>(defaultLocalLifeGoods.map(item => ({ ...item, storeNames: [...item.storeNames] })))
const activeStatus = ref<'全部' | LocalLifeGoodsItem['status']>('全部')
const page = ref(1)
const pageSize = ref(20)
const dialogVisible = ref(false)
const editingId = ref<string | null>(null)

const query = reactive({
    name: '',
    category: ''
})

const form = reactive({
    name: '',
    category: '餐饮美食' as LocalLifeGoodsItem['category'],
    storeNames: [] as string[],
    groupName: '',
    singleItemName: '',
    singleItemCount: 1,
    singleItemPrice: 99,
    groupPrice: 99,
    stock: 100 as number | null,
    saleEndTime: '2027-03-31 23:59:59',
    rules: ''
})

const filteredRows = computed(() =>
    rows.value.filter(r => {
        if (activeStatus.value !== '全部' && r.status !== activeStatus.value) return false
        if (query.name && !r.name.includes(query.name.trim())) return false
        if (query.category && r.category !== query.category) return false
        return true
    })
)

const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredRows.value.slice(start, start + pageSize.value)
})

function handleReset() {
    query.name = ''
    query.category = ''
    page.value = 1
}

function openCreateDialog() {
    editingId.value = null
    form.name = ''
    form.category = '餐饮美食'
    form.storeNames = [storeOptions[0]]
    form.groupName = '招牌套餐'
    form.singleItemName = ''
    form.singleItemCount = 1
    form.singleItemPrice = 99
    form.groupPrice = 69.9
    form.stock = 100
    form.saleEndTime = '2027-03-31 23:59:59'
    form.rules = ''
    dialogVisible.value = true
}

function openEditDialog(row: LocalLifeGoodsItem) {
    editingId.value = row.id
    form.name = row.name
    form.category = row.category
    form.storeNames = [...row.storeNames]
    form.groupName = row.groupName
    form.singleItemName = row.singleItemName
    form.singleItemCount = row.singleItemCount
    form.singleItemPrice = row.singleItemPrice
    form.groupPrice = row.groupPrice
    form.stock = row.stock
    form.saleEndTime = row.saleEndTime
    form.rules = row.rules
    dialogVisible.value = true
}

function saveGoods() {
    if (!form.name.trim()) {
        ElMessage.warning('请输入商品名称')
        return
    }
    if (editingId.value) {
        const target = rows.value.find(r => r.id === editingId.value)
        if (target) {
            target.name = form.name.trim()
            target.category = form.category
            target.storeNames = [...form.storeNames]
            target.groupName = form.groupName
            target.singleItemName = form.singleItemName
            target.singleItemCount = form.singleItemCount
            target.singleItemPrice = form.singleItemPrice
            target.groupPrice = form.groupPrice
            target.stock = form.stock
            target.saleEndTime = form.saleEndTime || '长期有效'
            target.rules = form.rules
        }
        ElMessage.success('本地生活商品已更新')
    } else {
        rows.value.unshift({
            id: `LLG-${Date.now()}`,
            goodsCode: `LL-${Date.now().toString().slice(-4)}`,
            name: form.name.trim(),
            category: form.category,
            groupPrice: form.groupPrice,
            originPrice: Math.max(form.singleItemPrice, form.groupPrice),
            commissionRate: 10,
            sales: 0,
            stock: form.stock,
            saleEndTime: form.saleEndTime || '长期有效',
            status: '审核中',
            storeNames: [...form.storeNames],
            groupName: form.groupName,
            singleItemName: form.singleItemName,
            singleItemCount: form.singleItemCount,
            singleItemPrice: form.singleItemPrice,
            rules: form.rules
        })
        ElMessage.success('本地生活商品已创建并提交审核')
    }
    dialogVisible.value = false
}

function toggleStatus(row: LocalLifeGoodsItem) {
    row.status = row.status === '在售中' ? '已下架' : '在售中'
    ElMessage.success(`商品「${row.name}」已${row.status === '在售中' ? '上架' : '下架'}`)
}
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.page-title { font-size: 16px; font-weight: 600; color: #303133; margin-bottom: 14px; }
.filter-form { background: #fafafa; padding: 14px 12px 2px; border-radius: 4px; margin-bottom: 12px; }
.tabs-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.status-tabs { flex: 1; }
.status-tabs :deep(.el-tabs__header) { margin: 0; }
.cell-strong { font-weight: 500; color: #303133; }
.cell-sub { font-size: 12px; color: #909399; margin-top: 2px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 16px; }
.total-text { font-size: 13px; color: #606266; }
.inline-row { display: flex; gap: 8px; width: 100%; }
</style>
