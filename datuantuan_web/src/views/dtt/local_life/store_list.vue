<template>
    <div class="dtt-page">
        <div class="dtt-card filter-card">
            <el-form :model="query" inline class="filter-form">
                <div class="filter-row">
                    <el-form-item label="门店ID">
                        <el-input v-model="query.id" placeholder="请输入门店ID" clearable style="width: 190px" />
                    </el-form-item>
                    <el-form-item label="门店名称">
                        <el-input v-model="query.name" placeholder="请输入门店名称" clearable style="width: 240px" />
                    </el-form-item>
                    <el-form-item label="门店地址">
                        <el-input v-model="query.address" placeholder="请输入门店地址" clearable style="width: 210px" />
                    </el-form-item>
                </div>
                <div class="filter-actions">
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </div>
            </el-form>
        </div>

        <div class="dtt-card">
            <div class="toolbar-row">
                <el-button type="primary" @click="openAddDialog">添加门店</el-button>
            </div>

            <el-table :data="pagedRows" border>
                <template #empty>
                    <div class="empty-box">
                        <span>还未添加过门店</span>
                        <el-button link type="primary" @click="openAddDialog">添加门店</el-button>
                    </div>
                </template>
                <el-table-column prop="id" label="门店ID" width="120" />
                <el-table-column prop="name" label="门店名称" min-width="220" />
                <el-table-column prop="region" label="省市区" min-width="180" />
                <el-table-column prop="address" label="详细地址" min-width="240" />
                <el-table-column prop="phone" label="联系电话" width="145" />
                <el-table-column label="操作" width="120" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="openEditDialog(row)">编辑</el-button>
                        <el-button link type="danger" @click="removeStore(row)">删除</el-button>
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

        <el-dialog v-model="dialogVisible" :title="editingId ? '编辑门店信息' : '添加门店信息'" width="520px" destroy-on-close>
            <el-form :model="form" label-width="96px">
                <el-form-item label="分店名称" required>
                    <el-input v-model="form.name" placeholder="根据所选位置自动填充" disabled />
                </el-form-item>
                <el-form-item label="联系电话" required>
                    <el-input v-model="form.phone" placeholder="请输入联系电话" />
                </el-form-item>
                <el-form-item label="位置" required>
                    <el-select
                        v-model="form.location"
                        placeholder="请选择"
                        style="width: 100%"
                        @change="onLocationChange"
                    >
                        <template #prefix>
                            <el-icon color="var(--el-color-primary)"><Location /></el-icon>
                        </template>
                        <el-option v-for="loc in locationPresets" :key="loc.label" :label="loc.label" :value="loc.label" />
                    </el-select>
                </el-form-item>
                <el-form-item label="详细地址" required>
                    <el-input
                        v-model="form.address"
                        type="textarea"
                        :rows="4"
                        placeholder="请输入详细地址"
                    />
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer-center">
                    <el-button type="primary" @click="saveStore">确认</el-button>
                    <el-button @click="dialogVisible = false">取消</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Location } from '@element-plus/icons-vue'
import { defaultLocalLifeStores, type LocalLifeStoreItem } from '@/api/dtt/logisticsSupply'
import { formatChinaMonth } from '@/utils/dttFormat'

const locationPresets = [
    { label: '江苏省/南通市/崇川区 · 中南城旗舰店', branch: '中南城旗舰店', region: '江苏省/南通市/崇川区' },
    { label: '上海市/浦东新区 · 陆家嘴中心店', branch: '陆家嘴中心店', region: '上海市/浦东新区' },
    { label: '浙江省/杭州市/西湖区 · 黄龙商圈店', branch: '黄龙商圈店', region: '浙江省/杭州市/西湖区' }
]

const currentMonth = formatChinaMonth()
const rows = ref<LocalLifeStoreItem[]>(defaultLocalLifeStores.map(item => ({ ...item, month: currentMonth })))
const page = ref(1)
const pageSize = ref(20)
const dialogVisible = ref(false)
const editingId = ref('')

const query = reactive({
    id: '',
    name: '',
    address: ''
})

const form = reactive({
    name: '',
    phone: '',
    location: '',
    region: '',
    address: ''
})

const filteredRows = computed(() =>
    rows.value.filter(r => {
        if (query.id && !r.id.includes(query.id.trim())) return false
        if (query.name && !r.name.includes(query.name.trim())) return false
        if (query.address && !`${r.region}${r.address}`.includes(query.address.trim())) return false
        return true
    })
)

const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredRows.value.slice(start, start + pageSize.value)
})

function handleReset() {
    query.id = ''
    query.name = ''
    query.address = ''
    page.value = 1
}

function onLocationChange(val: string) {
    const hit = locationPresets.find(l => l.label === val)
    if (hit) {
        form.name = hit.branch
        form.region = hit.region
    }
}

function openAddDialog() {
    editingId.value = ''
    Object.assign(form, { name: '', phone: '', location: '', region: '', address: '' })
    dialogVisible.value = true
}

function openEditDialog(row: LocalLifeStoreItem) {
    editingId.value = row.id
    Object.assign(form, {
        name: row.name,
        phone: row.phone,
        location: `${row.region} · ${row.name}`,
        region: row.region,
        address: row.address
    })
    dialogVisible.value = true
}

function saveStore() {
    if (!form.phone.trim() || !form.location || !form.address.trim()) {
        ElMessage.warning('请完整填写联系电话、位置与详细地址')
        return
    }
    const branchName = form.name.trim() || '新建分店'
    if (editingId.value) {
        const target = rows.value.find(r => r.id === editingId.value)
        if (target) {
            Object.assign(target, {
                name: branchName,
                region: form.region || target.region,
                address: form.address.trim(),
                phone: form.phone.trim()
            })
        }
        ElMessage.success('门店信息已更新')
    } else {
        rows.value.unshift({
            id: `ST${Date.now().toString().slice(-6)}`,
            name: branchName,
            region: form.region || '江苏省/南通市/崇川区',
            address: form.address.trim(),
            phone: form.phone.trim(),
            month: currentMonth,
            verifyOrderCount: 0,
            verifyAmount: 0
        })
        ElMessage.success('门店已添加')
    }
    dialogVisible.value = false
}

async function removeStore(row: LocalLifeStoreItem) {
    try {
        await ElMessageBox.confirm(`确认删除门店「${row.name}」吗？`, '提示', { type: 'warning' })
        rows.value = rows.value.filter(r => r.id !== row.id)
        ElMessage.success('已删除门店')
    } catch {
        // canceled
    }
}
</script>

<style scoped>
.dtt-page { padding: 16px; display: flex; flex-direction: column; gap: 12px; }
.dtt-card { background: #fff; border-radius: 4px; padding: 18px 20px; }
.filter-card { padding-bottom: 16px; }
.filter-row { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 16px; }
.filter-actions { padding-left: 54px; margin-top: 2px; }
.toolbar-row { margin-bottom: 14px; }
.empty-box { display: inline-flex; align-items: center; gap: 8px; padding: 16px 0; color: #909399; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 14px; }
.total-text { font-size: 13px; color: #606266; }
.dialog-footer-center { display: flex; justify-content: center; gap: 12px; }
</style>
