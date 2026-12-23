<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="site-header-row">
                <div class="site-title">
                    <span>提货点管理</span>
                    <el-select v-model="siteStatus" style="width: 140px; margin-left: 12px" @change="page = 1">
                        <el-option label="可用自提点" value="可用自提点" />
                        <el-option label="作废自提点" value="作废自提点" />
                    </el-select>
                </div>
                <el-button link type="primary" @click="categoryDialogVisible = true">分类管理</el-button>
            </div>

            <div class="category-bar">
                <span class="cat-label">自提点分类</span>
                <el-radio-group v-model="selectedCategory" size="small" @change="page = 1">
                    <el-radio-button value="全部" label="全部" />
                    <el-radio-button v-for="c in categories" :key="c" :value="c" :label="c" />
                </el-radio-group>
            </div>

            <el-form :model="filters" inline class="dtt-filter-bar">
                <el-form-item label="搜索关键词">
                    <el-input v-model="filters.keyword" placeholder="提货点名称/联系人/地址" clearable style="width: 220px" />
                </el-form-item>
                <el-form-item label="下单时间">
                    <el-date-picker
                        v-model="filters.dateRange"
                        type="daterange"
                        range-separator="~"
                        start-placeholder="开始时间"
                        end-placeholder="结束时间"
                        value-format="YYYY-MM-DD"
                        style="width: 240px"
                    />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">筛选</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <div class="dtt-card">
            <div class="dtt-toolbar">
                <div class="dtt-toolbar-left">
                    <el-button type="primary" @click="openSiteDialog()">添加自提点</el-button>
                    <el-button @click="handleExport">导出自提点数据</el-button>
                    <el-button :disabled="!selectedRows.length" @click="openBatchCategory">批量修改自提点分类</el-button>
                    <el-button type="danger" plain :disabled="!selectedRows.length" @click="handleBatchDisable">批量作废</el-button>
                </div>
                <div class="dtt-toolbar-right">
                    <span class="sub-text">共 {{ filteredList.length }} 条</span>
                </div>
            </div>

            <el-table
                v-loading="loading"
                :data="pagedList"
                border
                stripe
                style="width: 100%"
                @selection-change="(rows: PickupSiteRecord[]) => (selectedRows = rows)"
            >
                <el-table-column type="selection" width="46" />
                <el-table-column label="提货点" min-width="190">
                    <template #default="{ row }">
                        <div class="cell-title">{{ row.name }}</div>
                        <el-tag v-if="row.status === '已作废'" type="info" size="small" style="margin-top: 4px">已作废</el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="address" label="详细地址" min-width="240" show-overflow-tooltip />
                <el-table-column label="销售额" width="105">
                    <template #default="{ row }">{{ row.salesAmount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="orderCount" label="订单总数" width="95" />
                <el-table-column prop="contactName" label="提货点联系人" width="115" />
                <el-table-column prop="contactPhone" label="联系人电话" width="125" />
                <el-table-column prop="ownerName" label="负责团长" width="105">
                    <template #default="{ row }">{{ row.ownerName || '--' }}</template>
                </el-table-column>
                <el-table-column prop="category" label="分类" width="110">
                    <template #default="{ row }">
                        <el-tag size="small" effect="plain">{{ row.category || '未分类' }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="210" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="danger" size="small" @click="toggleStatus(row)">
                            {{ row.status === '启用' ? '作废' : '恢复' }}
                        </el-button>
                        <el-button link type="primary" size="small" @click="openSiteDialog(row)">修改</el-button>
                        <el-button link type="success" size="small" @click="setSiteOwner(row)">设置负责团长</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="dtt-pagination">
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :total="filteredList.length"
                    :page-sizes="[20, 50, 100]"
                    layout="total, sizes, prev, pager, next"
                />
            </div>
        </div>

        <!-- 添加/修改自提点弹窗 -->
        <el-dialog v-model="siteForm.visible" :title="siteForm.id ? '修改自提点' : '添加自提点'" width="520px">
            <el-form :model="siteForm" label-width="100px">
                <el-form-item label="提货点名称" required>
                    <el-input v-model="siteForm.name" placeholder="如：星光耀广场西门邻里提货点" />
                </el-form-item>
                <el-form-item label="详细地址" required>
                    <el-input v-model="siteForm.address" placeholder="省/市/区/街道门牌号" />
                </el-form-item>
                <el-form-item label="联系人" required>
                    <el-input v-model="siteForm.contactName" placeholder="请输入提货点联系人" />
                </el-form-item>
                <el-form-item label="联系电话" required>
                    <el-input v-model="siteForm.contactPhone" placeholder="请输入联系电话" />
                </el-form-item>
                <el-form-item label="负责团长">
                    <el-input v-model="siteForm.ownerName" placeholder="可选，如：陈团长" />
                </el-form-item>
                <el-form-item label="自提点分类">
                    <el-select v-model="siteForm.category" style="width: 100%">
                        <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
                    </el-select>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="siteForm.visible = false">取消</el-button>
                <el-button type="primary" @click="saveSite">保存</el-button>
            </template>
        </el-dialog>

        <!-- 分类管理弹窗 -->
        <el-dialog v-model="categoryDialogVisible" title="自提点分类管理" width="440px">
            <div class="cat-add-row">
                <el-input v-model="newCategoryName" placeholder="输入新分类名称" />
                <el-button type="primary" @click="addCategory">新增</el-button>
            </div>
            <el-table :data="categories.map(c => ({ name: c }))" border size="small" style="margin-top: 12px">
                <el-table-column prop="name" label="分类名称" />
                <el-table-column label="操作" width="90">
                    <template #default="{ row }">
                        <el-button v-if="row.name !== '未分类'" link type="danger" size="small" @click="removeCategory(row.name)">删除</el-button>
                        <span v-else class="sub-text">默认</span>
                    </template>
                </el-table-column>
            </el-table>
        </el-dialog>

        <!-- 批量修改分类弹窗 -->
        <el-dialog v-model="batchCatDialog.visible" title="批量修改自提点分类" width="380px">
            <el-select v-model="batchCatDialog.category" style="width: 100%">
                <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
            </el-select>
            <template #footer>
                <el-button @click="batchCatDialog.visible = false">取消</el-button>
                <el-button type="primary" @click="confirmBatchCategory">确定</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
    fetchPickupSites,
    savePickupSites,
    fetchSiteCategories,
    saveSiteCategories,
    exportCsv,
    type PickupSiteRecord
} from '@/api/dtt/orders'

const loading = ref(false)
const list = ref<PickupSiteRecord[]>([])
const categories = ref<string[]>([])
const siteStatus = ref<'可用自提点' | '作废自提点'>('可用自提点')
const selectedCategory = ref('全部')
const selectedRows = ref<PickupSiteRecord[]>([])
const page = ref(1)
const pageSize = ref(20)
const categoryDialogVisible = ref(false)
const newCategoryName = ref('')

const filters = reactive({
    keyword: '',
    dateRange: [] as string[]
})

const siteForm = reactive({
    visible: false,
    id: '',
    name: '',
    address: '',
    contactName: '',
    contactPhone: '',
    ownerName: '',
    category: '未分类'
})

const batchCatDialog = reactive({
    visible: false,
    category: '未分类'
})

const activeCount = computed(() => list.value.filter(i => i.status === '启用').length)

const filteredList = computed(() => {
    return list.value.filter(item => {
        const wantActive = siteStatus.value === '可用自提点'
        if (wantActive ? item.status !== '启用' : item.status !== '已作废') return false
        if (selectedCategory.value !== '全部' && item.category !== selectedCategory.value) return false
        if (filters.keyword) {
            const kw = filters.keyword.trim()
            if (!item.name.includes(kw) && !item.address.includes(kw) && !item.contactName.includes(kw)) return false
        }
        if (filters.dateRange && filters.dateRange.length === 2) {
            const d = item.createTime.slice(0, 10)
            if (d < filters.dateRange[0] || d > filters.dateRange[1]) return false
        }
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
        const [sRes, cRes] = await Promise.all([fetchPickupSites(), fetchSiteCategories()])
        list.value = sRes.data || []
        categories.value = cRes.data || ['未分类']
    } finally {
        loading.value = false
    }
}

function handleReset() {
    selectedCategory.value = '全部'
    filters.keyword = ''
    filters.dateRange = []
    page.value = 1
}

function openSiteDialog(row?: PickupSiteRecord) {
    siteForm.id = row?.id || ''
    siteForm.name = row?.name || ''
    siteForm.address = row?.address || ''
    siteForm.contactName = row?.contactName || ''
    siteForm.contactPhone = row?.contactPhone || ''
    siteForm.ownerName = row?.ownerName === '--' ? '' : row?.ownerName || ''
    siteForm.category = row?.category || '未分类'
    siteForm.visible = true
}

async function saveSite() {
    if (!siteForm.name.trim() || !siteForm.address.trim() || !siteForm.contactName.trim() || !siteForm.contactPhone.trim()) {
        ElMessage.warning('请完整填写提货点名称、地址、联系人与电话')
        return
    }
    if (siteForm.id) {
        list.value = list.value.map(i =>
            i.id === siteForm.id
                ? {
                      ...i,
                      name: siteForm.name.trim(),
                      address: siteForm.address.trim(),
                      contactName: siteForm.contactName.trim(),
                      contactPhone: siteForm.contactPhone.trim(),
                      ownerName: siteForm.ownerName.trim() || '--',
                      category: siteForm.category
                  }
                : i
        )
    } else {
        list.value = [
            {
                id: 'SITE-' + Date.now().toString().slice(-4),
                name: siteForm.name.trim(),
                region: '江苏省/南通市/崇川区',
                address: siteForm.address.trim(),
                salesAmount: 0,
                orderCount: 0,
                contactName: siteForm.contactName.trim(),
                contactPhone: siteForm.contactPhone.trim(),
                ownerName: siteForm.ownerName.trim() || '--',
                category: siteForm.category,
                status: '启用',
                createTime: new Date().toISOString().slice(0, 19).replace('T', ' ')
            },
            ...list.value
        ]
    }
    await savePickupSites(list.value)
    siteForm.visible = false
    ElMessage.success('自提点已保存')
}

async function toggleStatus(row: PickupSiteRecord) {
    const next = row.status === '启用' ? '已作废' : '启用'
    await ElMessageBox.confirm(`确认将自提点「${row.name}」设为${next}吗？`, '提示', { type: 'warning' })
    list.value = list.value.map(i => (i.id === row.id ? { ...i, status: next } : i))
    await savePickupSites(list.value)
    ElMessage.success('状态已更新')
}

async function setSiteOwner(row: PickupSiteRecord) {
    const { value } = await ElMessageBox.prompt('请输入负责团长姓名', '设置负责团长', {
        inputValue: row.ownerName === '--' ? '' : row.ownerName
    })
    list.value = list.value.map(i => (i.id === row.id ? { ...i, ownerName: (value || '').trim() || '--' } : i))
    await savePickupSites(list.value)
    ElMessage.success('负责团长已更新')
}

function openBatchCategory() {
    batchCatDialog.category = categories.value[0] || '未分类'
    batchCatDialog.visible = true
}

async function confirmBatchCategory() {
    const ids = selectedRows.value.map(r => r.id)
    list.value = list.value.map(i => (ids.includes(i.id) ? { ...i, category: batchCatDialog.category } : i))
    await savePickupSites(list.value)
    batchCatDialog.visible = false
    ElMessage.success(`已修改 ${ids.length} 个自提点分类`)
}

async function handleBatchDisable() {
    await ElMessageBox.confirm(`确认批量作废选中的 ${selectedRows.value.length} 个自提点吗？`, '批量作废', { type: 'warning' })
    const ids = selectedRows.value.map(r => r.id)
    list.value = list.value.map(i => (ids.includes(i.id) ? { ...i, status: '已作废' } : i))
    await savePickupSites(list.value)
    ElMessage.success('批量作废完成')
}

async function addCategory() {
    const name = newCategoryName.value.trim()
    if (!name) return
    if (categories.value.includes(name)) {
        ElMessage.warning('分类名称已存在')
        return
    }
    categories.value = [...categories.value, name]
    await saveSiteCategories(categories.value)
    newCategoryName.value = ''
    ElMessage.success('分类已添加')
}

async function removeCategory(name: string) {
    categories.value = categories.value.filter(c => c !== name)
    await saveSiteCategories(categories.value)
    ElMessage.success('分类已删除')
}

function handleExport() {
    const rows = filteredList.value.map(i => [
        i.name,
        i.address,
        i.salesAmount.toFixed(2),
        i.orderCount,
        i.contactName,
        i.contactPhone,
        i.ownerName,
        i.category,
        i.status
    ])
    exportCsv('datuantuan-pickup-sites.csv', ['提货点', '详细地址', '销售额', '订单总数', '提货点联系人', '联系人电话', '负责团长', '分类', '状态'], rows)
    ElMessage.success(`已导出 ${rows.length} 条自提点数据`)
}

onMounted(loadData)
</script>

<style scoped>
.site-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
}
.site-title {
    font-size: 16px;
    font-weight: 600;
}
.category-bar {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    flex-wrap: wrap;
}
.cat-label {
    font-size: 13px;
    color: #606266;
}
.cat-add-row {
    display: flex;
    gap: 8px;
}
.cell-title {
    font-weight: 500;
}
.sub-text {
    font-size: 12px;
    color: #909399;
}
</style>
