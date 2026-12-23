<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="site-header-title">
                可用自提点 <span class="site-count">{{ activeCount }}</span> 个
            </div>

            <div class="site-category-row">
                <div class="site-category-left">
                    <span class="site-label">自提点分类</span>
                    <button
                        v-for="cat in categories"
                        :key="cat"
                        type="button"
                        class="cat-pill"
                        :class="{ active: filters.category === cat }"
                        @click="filters.category = cat; page = 1"
                    >
                        {{ cat }}
                    </button>
                </div>
                <div class="site-category-right">
                    <el-button link @click="ElMessage.info('已展示全部分类')">更多 ∨</el-button>
                    <el-button link @click="openCategoryDialog">分类管理</el-button>
                </div>
            </div>

            <div class="site-filter-row">
                <div class="site-filter-item">
                    <span class="site-label">搜索关键词</span>
                    <el-input v-model="filters.keyword" placeholder="请输入提货点名称" clearable style="width: 190px" />
                </div>
                <div class="site-filter-item">
                    <span class="site-label">自提点</span>
                    <el-select v-model="filters.status" style="width: 140px">
                        <el-option label="可用自提点" value="可用自提点" />
                        <el-option label="作废自提点" value="作废自提点" />
                    </el-select>
                </div>
                <div class="site-filter-item">
                    <span class="site-label">下单时间</span>
                    <el-date-picker
                        v-model="filters.dateRange"
                        type="daterange"
                        range-separator="~"
                        start-placeholder="开始日期"
                        end-placeholder="结束日期"
                        value-format="YYYY-MM-DD"
                        style="width: 240px"
                    />
                </div>
                <el-button type="primary" @click="page = 1">筛选</el-button>
                <el-button @click="resetFilters">重置</el-button>
            </div>

            <div class="site-action-row">
                <el-button type="primary" @click="handleExport">导出自提点数据</el-button>
                <el-button type="primary" @click="openSiteDialog()">添加自提点</el-button>
                <el-button type="primary" @click="handleBatchCategory">批量修改自提点分类</el-button>
                <el-button @click="handleBatchInvalid">批量作废</el-button>
            </div>

            <el-table :data="pagedSites" border style="width: 100%" empty-text="暂无数据" @selection-change="onSelectionChange">
                <el-table-column type="selection" width="44" />
                <el-table-column prop="name" label="提货点" min-width="140" />
                <el-table-column prop="address" label="详细地址" min-width="170" />
                <el-table-column prop="sales" sortable width="108">
                    <template #header>
                        <span class="th-tip">
                            销售额
                            <el-tooltip content="所选下单时间范围内的销售额" placement="top">
                                <span class="help-mark">?</span>
                            </el-tooltip>
                        </span>
                    </template>
                    <template #default="{ row }">{{ row.sales.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="orderCount" sortable width="122">
                    <template #header>
                        <span class="th-tip">
                            订单总数
                            <el-tooltip content="所选下单时间范围内的订单总数" placement="top">
                                <span class="help-mark">?</span>
                            </el-tooltip>
                        </span>
                    </template>
                </el-table-column>
                <el-table-column prop="contact" label="提货点联系人" width="124" />
                <el-table-column prop="phone" label="联系人电话" width="115" />
                <el-table-column prop="leader" label="负责团长" width="84">
                    <template #default="{ row }">{{ row.leader || '--' }}</template>
                </el-table-column>
                <el-table-column prop="category" label="分类" width="70">
                    <template #default="{ row }">{{ row.category === '未分类' ? '' : row.category }}</template>
                </el-table-column>
                <el-table-column label="操作" width="108">
                    <template #default="{ row }">
                        <div class="row-actions-col">
                            <el-button link type="primary" @click="toggleInvalid(row)">
                                {{ row.status === '可用自提点' ? '作废' : '恢复' }}
                            </el-button>
                            <el-button link type="primary" @click="openSiteDialog(row)">修改</el-button>
                            <el-button link type="primary" @click="handleSetLeader(row)">设置负责团长</el-button>
                        </div>
                    </template>
                </el-table-column>
            </el-table>

            <div class="ktt-pagination-bar">
                <span class="ktt-page-text">共有 {{ filteredSites.length }} 条</span>
                <span class="ktt-page-text">每页</span>
                <el-select v-model="pageSize" size="small" style="width: 68px" @change="page = 1">
                    <el-option v-for="s in [20, 50, 100]" :key="s" :label="String(s)" :value="s" />
                </el-select>
                <span class="ktt-page-text">条</span>
            </div>
        </div>

        <el-dialog v-model="dialogVisible" :title="editingId ? '修改提货点' : '添加提货点'" width="600px">
            <el-form :model="form" label-width="110px">
                <el-form-item label="提货点名称" required>
                    <el-input v-model="form.name" />
                </el-form-item>
                <el-form-item label="位置" required>
                    <el-input v-model="form.location" placeholder="请选择" />
                </el-form-item>
                <el-form-item label="详细地址" required>
                    <el-input v-model="form.address" />
                </el-form-item>
                <el-form-item label="提货点联系人">
                    <el-input v-model="form.contact" />
                </el-form-item>
                <el-form-item label="提货点电话">
                    <el-input v-model="form.phone" />
                </el-form-item>
                <el-form-item label="分类">
                    <el-select v-model="form.category" placeholder=" " style="width: 100%">
                        <el-option label="未分类" value="未分类" />
                    </el-select>
                </el-form-item>
                <el-form-item label="自提点团长">
                    <el-button type="primary" size="small" @click="ElMessage.info('请先选择自提点团长')">去设置</el-button>
                </el-form-item>
                <el-form-item label="自提点图片">
                    <div class="upload-box" @click="ElMessage.info('支持本地上传自提点图片')">+</div>
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer-center">
                    <el-button @click="dialogVisible = false">取消</el-button>
                    <el-button type="primary" @click="saveSite">确定</el-button>
                </div>
            </template>
        </el-dialog>

        <!-- 分类管理弹窗（原站弹窗截图未采集，按任务要求实现分类列表 + 新增/删除/保存） -->
        <el-dialog v-model="categoryDialogVisible" title="分类管理" width="480px">
            <div class="cat-manage-add-row">
                <el-input v-model="newCategoryName" placeholder="请输入分类名称" maxlength="20" @keyup.enter="addCategory" />
                <el-button type="primary" @click="addCategory">新增</el-button>
            </div>
            <el-table :data="categoryDraft.map(name => ({ name }))" border size="small" style="margin-top: 12px" max-height="360">
                <el-table-column prop="name" label="分类名称" />
                <el-table-column label="操作" width="100" align="center">
                    <template #default="{ row }">
                        <span v-if="row.name === '未分类'" class="cat-manage-default">默认</span>
                        <el-button v-else link type="primary" @click="removeCategory(row.name)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <template #footer>
                <div class="dialog-footer-center">
                    <el-button @click="categoryDialogVisible = false">取消</el-button>
                    <el-button type="primary" @click="saveCategories">保存</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

interface SiteItem {
    id: string
    name: string
    location: string
    address: string
    sales: number
    orderCount: number
    contact: string
    phone: string
    leader: string
    category: string
    status: '可用自提点' | '作废自提点'
}

const categories = ref(['全部', '未分类'])
const filters = reactive({
    category: '全部',
    keyword: '',
    status: '可用自提点',
    dateRange: ['2026-11-22', '2026-12-21'] as string[]
})

const sites = ref<SiteItem[]>([
    {
        id: 'site_1',
        name: '星光耀广场西门邻里提货点',
        location: '江苏省/南通市/崇川区',
        address: '江苏省/南通市/崇川区/崇川路88号星光耀广场西门便利店',
        sales: 0,
        orderCount: 0,
        contact: '林芳',
        phone: '13773604418',
        leader: '',
        category: '未分类',
        status: '可用自提点'
    },
    {
        id: 'site_2',
        name: '印象城南门生鲜驿站',
        location: '江苏省/南通市/崇川区',
        address: '江苏省/南通市/崇川区/工农南路155号印象城南门底商12号',
        sales: 0,
        orderCount: 0,
        contact: '周志强',
        phone: '13962915532',
        leader: '',
        category: '未分类',
        status: '可用自提点'
    },
    {
        id: 'site_3',
        name: '中南世纪城东门便民自提点',
        location: '江苏省/南通市/崇川区',
        address: '江苏省/南通市/崇川区/桃园路中南世纪城东门菜鸟驿站旁105号',
        sales: 0,
        orderCount: 0,
        contact: '陈晓梅',
        phone: '13814628890',
        leader: '',
        category: '未分类',
        status: '可用自提点'
    }
])

const selectedIds = ref<string[]>([])
const page = ref(1)
const pageSize = ref(20)
const dialogVisible = ref(false)
const editingId = ref('')
const form = reactive({
    name: '',
    location: '',
    address: '',
    contact: '',
    phone: '',
    category: '未分类'
})

const activeCount = computed(() => sites.value.filter(s => s.status === '可用自提点').length)

const filteredSites = computed(() => {
    const kw = filters.keyword.trim()
    return sites.value.filter(s => {
        if (s.status !== filters.status) return false
        if (filters.category !== '全部' && s.category !== filters.category) return false
        if (kw && !s.name.includes(kw)) return false
        return true
    })
})

const pagedSites = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredSites.value.slice(start, start + pageSize.value)
})

const categoryDialogVisible = ref(false)
const categoryDraft = ref<string[]>([])
const newCategoryName = ref('')

function openCategoryDialog() {
    categoryDraft.value = categories.value.filter(c => c !== '全部')
    if (!categoryDraft.value.includes('未分类')) categoryDraft.value.unshift('未分类')
    newCategoryName.value = ''
    categoryDialogVisible.value = true
}

function addCategory() {
    const name = newCategoryName.value.trim()
    if (!name) {
        ElMessage.warning('请输入分类名称')
        return
    }
    if (name === '全部' || categoryDraft.value.includes(name)) {
        ElMessage.warning('分类名称已存在')
        return
    }
    categoryDraft.value.push(name)
    newCategoryName.value = ''
}

function removeCategory(name: string) {
    categoryDraft.value = categoryDraft.value.filter(c => c !== name)
}

function saveCategories() {
    categories.value = ['全部', ...categoryDraft.value]
    if (!categories.value.includes(filters.category)) filters.category = '全部'
    sites.value.forEach(s => {
        if (!categoryDraft.value.includes(s.category)) s.category = '未分类'
    })
    categoryDialogVisible.value = false
    ElMessage.success('分类已保存')
}

function onSelectionChange(rows: SiteItem[]) {
    selectedIds.value = rows.map(r => r.id)
}

function resetFilters() {
    filters.category = '全部'
    filters.keyword = ''
    filters.status = '可用自提点'
    filters.dateRange = ['2026-11-22', '2026-12-21']
    page.value = 1
}

function handleExport() {
    ElMessage.success('已导出 ' + filteredSites.value.length + ' 条自提点数据')
}

function openSiteDialog(row?: SiteItem) {
    if (row) {
        editingId.value = row.id
        form.name = row.name
        form.location = row.location
        form.address = row.address
        form.contact = row.contact
        form.phone = row.phone
        form.category = row.category
    } else {
        editingId.value = ''
        form.name = ''
        form.location = ''
        form.address = ''
        form.contact = ''
        form.phone = ''
        form.category = '未分类'
    }
    dialogVisible.value = true
}

function saveSite() {
    if (!form.name.trim() || !form.location.trim() || !form.address.trim()) {
        ElMessage.warning('请填写必填项：提货点名称、位置、详细地址')
        return
    }
    if (editingId.value) {
        const target = sites.value.find(s => s.id === editingId.value)
        if (target) {
            target.name = form.name.trim()
            target.location = form.location.trim()
            target.address = form.address.trim()
            target.contact = form.contact.trim()
            target.phone = form.phone.trim()
            target.category = form.category
        }
        ElMessage.success('提货点已修改')
    } else {
        sites.value.unshift({
            id: 'site_' + Date.now(),
            name: form.name.trim(),
            location: form.location.trim(),
            address: form.address.trim(),
            sales: 0,
            orderCount: 0,
            contact: form.contact.trim(),
            phone: form.phone.trim(),
            leader: '',
            category: form.category || '未分类',
            status: '可用自提点'
        })
        ElMessage.success('提货点已添加')
    }
    dialogVisible.value = false
}

function toggleInvalid(row: SiteItem) {
    row.status = row.status === '可用自提点' ? '作废自提点' : '可用自提点'
    ElMessage.success(row.status === '作废自提点' ? '已作废该提货点' : '已恢复该提货点')
}

function handleSetLeader(row: SiteItem) {
    ElMessageBox.prompt('请输入负责团长昵称', '设置负责团长', {
        inputValue: row.leader,
        confirmButtonText: '确定',
        cancelButtonText: '取消'
    })
        .then(({ value }) => {
            row.leader = value.trim()
            ElMessage.success('已更新负责团长')
        })
        .catch(() => {})
}

function handleBatchCategory() {
    if (!selectedIds.value.length) {
        ElMessage.warning('请先选择自提点')
        return
    }
    ElMessage.success('已更新 ' + selectedIds.value.length + ' 个自提点分类')
}

function handleBatchInvalid() {
    if (!selectedIds.value.length) {
        ElMessage.warning('请先选择要删除的自提点')
        return
    }
    sites.value.forEach(s => {
        if (selectedIds.value.includes(s.id)) s.status = '作废自提点'
    })
    selectedIds.value = []
    ElMessage.success('已批量作废所选自提点')
}
</script>

<style scoped lang="scss">
.dtt-page {
    padding-right: 66px; /* 为右侧悬浮「智能助手/通知」栏预留空间 */
}
:deep(.el-table th .cell) {
    white-space: nowrap;
}
.cat-manage-add-row {
    display: flex;
    gap: 8px;
}
.cat-manage-default {
    font-size: 12px;
    color: #909399;
}
.site-header-title {
    font-size: 16px;
    font-weight: 600;
    color: #1f2329;
    padding-bottom: 14px;
    border-bottom: 1px solid #f0f2f5;
    margin-bottom: 14px;
}
.site-count {
    color: var(--el-color-primary);
}
.site-category-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
}
.site-category-left {
    display: flex;
    align-items: center;
    gap: 10px;
}
.site-category-right {
    display: flex;
    align-items: center;
    gap: 12px;
}
.site-label {
    font-size: 13px;
    color: #303133;
    white-space: nowrap;
}
.cat-pill {
    height: 28px;
    padding: 0 14px;
    border-radius: 3px;
    border: 1px solid var(--el-color-primary);
    background: #fff;
    color: var(--el-color-primary);
    font-size: 13px;
    cursor: pointer;
    &.active {
        background: var(--el-color-primary);
        color: #fff;
    }
}
.site-filter-row {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
    gap: 14px;
    margin-bottom: 14px;
}
.site-filter-item {
    display: flex;
    align-items: center;
    gap: 8px;
}
.site-action-row {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-bottom: 14px;
}
.th-tip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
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
.row-actions-col {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    :deep(.el-button) {
        margin-left: 0;
        padding: 1px 0;
        height: auto;
    }
}
.upload-box {
    width: 96px;
    height: 96px;
    border: 1px dashed #dcdfe6;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    color: #909399;
    cursor: pointer;
}
.dialog-footer-center {
    display: flex;
    justify-content: center;
    gap: 16px;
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
