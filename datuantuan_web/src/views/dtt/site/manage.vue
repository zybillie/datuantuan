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

            <el-alert v-if="loadError" type="error" :closable="false" show-icon :title="loadError" style="margin-bottom: 12px" />
            <el-table :data="pagedSites" border style="width: 100%" :empty-text="loadError || '暂无数据'" @selection-change="onSelectionChange">
                <el-table-column type="selection" width="44" />
                <el-table-column prop="name" label="提货点" min-width="140" />
                <el-table-column label="详细地址" min-width="170">
                    <template #default="{ row }">{{ row.location ? row.location + '/' + row.address : row.address }}</template>
                </el-table-column>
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
                        <el-option
                            v-for="cat in categories.filter(c => c !== '全部')"
                            :key="cat"
                            :label="cat"
                            :value="cat"
                        />
                    </el-select>
                </el-form-item>
                <el-form-item label="自提点团长">
                    <el-button type="primary" size="small" @click="ElMessage.info('请先选择自提点团长')">去设置</el-button>
                </el-form-item>
                <el-form-item label="自提点图片">
                    <label class="upload-box">
                        <img v-if="form.imageUrl" :src="form.imageUrl" alt="自提点图片" class="upload-preview-img" />
                        <span v-else>+</span>
                        <input type="file" accept=".jpg,.jpeg,.png,.webp" hidden @change="onSiteImageSelect" />
                    </label>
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
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
    createPickupPointApi,
    fetchPickupPointsPage,
    joinPickupLocation,
    splitPickupLocation,
    updatePickupPointApi,
    uploadImageFile
} from '@/api/dtt/realApi'
import { exportCsv } from '@/api/dtt/orders'
import { fenToYuan } from '@/api/dtt/money'
import { chinaDateRangeDaysAgo } from '@/utils/dttFormat'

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
    imageUrl: string
}

const categories = ref(['全部', '未分类'])
const filters = reactive({
    category: '全部',
    keyword: '',
    status: '可用自提点',
    dateRange: chinaDateRangeDaysAgo(29) as string[]
})

const sites = ref<SiteItem[]>([])
const loadError = ref('')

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
    category: '未分类',
    imageUrl: ''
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

function mapSiteRow(row: Record<string, any>): SiteItem {
    const invalid = Number(row.status) === 0 || row.statusText === '作废自提点'
    return {
        id: String(row.id),
        name: String(row.name || ''),
        location: joinPickupLocation(row) || String(row.location || row.region || ''),
        address: String(row.address || ''),
        sales: fenToYuan(row.sales_fen ?? row.salesFen ?? 0),
        orderCount: Number(row.orderCount ?? row.order_count ?? 0),
        contact: String(row.contactName || row.contact_name || ''),
        phone: String(row.contactPhone || row.contact_phone || ''),
        leader: String(row.leaderName || row.leader_name || ''),
        category: String(row.category || '未分类'),
        status: invalid ? '作废自提点' : '可用自提点',
        imageUrl: String(row.imageUrl || row.image_url || '')
    }
}

async function loadSites(): Promise<boolean> {
    try {
        const page = await fetchPickupPointsPage()
        sites.value = (page.list || []).map(mapSiteRow)
        const cats = new Set(sites.value.map(s => s.category).filter(Boolean))
        cats.add('未分类')
        categories.value = ['全部', ...Array.from(cats)]
        loadError.value = ''
        return true
    } catch (err: any) {
        sites.value = []
        categories.value = ['全部', '未分类']
        loadError.value = err?.message || '加载自提点失败'
        ElMessage.error(loadError.value)
        return false
    }
}

async function saveCategories() {
    ElMessage.error('自提点分类保存接口尚未接通，未保存')
}

function onSelectionChange(rows: SiteItem[]) {
    selectedIds.value = rows.map(r => r.id)
}

function resetFilters() {
    filters.category = '全部'
    filters.keyword = ''
    filters.status = '可用自提点'
    filters.dateRange = chinaDateRangeDaysAgo(29)
    page.value = 1
}

function handleExport() {
    if (loadError.value) {
        ElMessage.error('自提点列表加载失败，无法导出')
        return
    }
    if (!filteredSites.value.length) {
        ElMessage.error('当前没有可导出的自提点数据')
        return
    }
    exportCsv(
        'datuantuan-pickup-points.csv',
        ['提货点', '位置', '详细地址', '联系人', '电话', '负责团长', '分类', '状态'],
        filteredSites.value.map((row) => [
            row.name,
            row.location,
            row.address,
            row.contact,
            row.phone,
            row.leader,
            row.category,
            row.status
        ])
    )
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
        form.imageUrl = row.imageUrl || ''
    } else {
        editingId.value = ''
        form.name = ''
        form.location = ''
        form.address = ''
        form.contact = ''
        form.phone = ''
        form.category = '未分类'
        form.imageUrl = ''
    }
    dialogVisible.value = true
}

async function onSiteImageSelect(e: Event) {
    const input = e.target as HTMLInputElement
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    try {
        form.imageUrl = await uploadImageFile(file)
    } catch (err: any) {
        ElMessage.error(err?.message || '自提点图片上传失败')
    }
}

async function saveSite() {
    if (!form.name.trim() || !form.location.trim() || !form.address.trim()) {
        ElMessage.warning('请填写必填项：提货点名称、位置、详细地址')
        return
    }
    const region = splitPickupLocation(form.location.trim())
    if (form.category && form.category !== '未分类') {
        ElMessage.error('自提点分类保存接口尚未接通，未保存')
        return
    }
    const payload = {
        name: form.name.trim(),
        address: form.address.trim(),
        contactName: form.contact.trim(),
        contactPhone: form.phone.trim(),
        province: region.province,
        city: region.city,
        district: region.district
    }
    try {
        if (editingId.value) {
            await updatePickupPointApi(editingId.value, payload)
        } else {
            await createPickupPointApi(payload)
        }
        dialogVisible.value = false
        const refreshed = await loadSites()
        if (!refreshed) {
            ElMessage.error(editingId.value ? '提货点已修改，但刷新列表失败' : '提货点已添加，但刷新列表失败')
            return
        }
        ElMessage.success(editingId.value ? '提货点已修改' : '提货点已添加')
    } catch (err: any) {
        ElMessage.error(err?.message || '保存提货点失败')
    }
}

async function toggleInvalid(row: SiteItem) {
    const invalidating = row.status === '可用自提点'
    try {
        await updatePickupPointApi(row.id, { status: invalidating ? 0 : 1 })
        const refreshed = await loadSites()
        if (!refreshed) {
            ElMessage.error('自提点状态已更新，但刷新列表失败')
            return
        }
        ElMessage.success(invalidating ? '已作废该提货点' : '已恢复该提货点')
    } catch (err: any) {
        ElMessage.error(err?.message || '更新自提点状态失败')
    }
}

function handleSetLeader(row: SiteItem) {
    ElMessageBox.prompt('请输入负责团长昵称', '设置负责团长', {
        inputValue: row.leader,
        confirmButtonText: '确定',
        cancelButtonText: '取消'
    })
        .then(async () => {
            ElMessage.error('设置负责团长接口尚未接通，未保存')
        })
        .catch(() => {})
}

async function handleBatchCategory() {
    if (!selectedIds.value.length) {
        ElMessage.warning('请先选择自提点')
        return
    }
    ElMessage.error('批量修改自提点分类接口尚未接通，未保存')
}

async function handleBatchInvalid() {
    if (!selectedIds.value.length) {
        ElMessage.warning('请先选择要删除的自提点')
        return
    }
    try {
        for (const id of selectedIds.value) {
            await updatePickupPointApi(id, { status: 0 })
        }
        selectedIds.value = []
        const refreshed = await loadSites()
        if (!refreshed) {
            ElMessage.error('自提点已作废，但刷新列表失败')
            return
        }
        ElMessage.success('已批量作废所选自提点')
    } catch (err: any) {
        ElMessage.error(err?.message || '批量作废失败')
    }
}

onMounted(() => {
    loadSites()
})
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
    overflow: hidden;
}
.upload-preview-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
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
