<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="page-title">本地生活门店管理</div>

            <el-form :model="query" inline class="filter-form">
                <el-form-item label="门店ID">
                    <el-input v-model="query.id" placeholder="请输入门店ID" clearable style="width: 170px" />
                </el-form-item>
                <el-form-item label="门店名称">
                    <el-input v-model="query.name" placeholder="请输入门店名称" clearable style="width: 200px" />
                </el-form-item>
                <el-form-item label="门店地址">
                    <el-input v-model="query.address" placeholder="请输入门店地址" clearable style="width: 220px" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>

            <div class="toolbar-row">
                <el-button type="primary" @click="openAddDialog">添加门店</el-button>
            </div>

            <el-table :data="pagedRows" border stripe>
                <template #empty>
                    <div class="empty-box">
                        <span>还未添加过门店</span>
                        <el-button link type="primary" @click="openAddDialog">添加门店</el-button>
                    </div>
                </template>
                <el-table-column prop="id" label="门店ID" width="120" />
                <el-table-column prop="name" label="门店名称" min-width="180" />
                <el-table-column prop="region" label="省市区" min-width="170" />
                <el-table-column prop="address" label="详细地址" min-width="220" />
                <el-table-column prop="phone" label="联系电话" width="145" />
                <el-table-column label="操作" width="140" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="openEditDialog(row)">编辑</el-button>
                        <el-button link type="danger" @click="removeStore(row)">删除</el-button>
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

        <el-dialog v-model="dialogVisible" :title="editingId ? '编辑门店' : '添加门店'" width="540px" destroy-on-close>
            <el-form :model="form" label-width="96px">
                <el-form-item label="门店名称" required>
                    <el-input v-model="form.name" placeholder="请输入门店名称" />
                </el-form-item>
                <el-form-item label="省市区" required>
                    <el-input v-model="form.region" placeholder="请选择省市区，如 江苏省/南通市/崇川区" />
                </el-form-item>
                <el-form-item label="详细地址" required>
                    <el-input v-model="form.address" placeholder="请输入详细地址" />
                </el-form-item>
                <el-form-item label="联系电话" required>
                    <el-input v-model="form.phone" placeholder="请输入联系电话" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" @click="saveStore">确定</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { defaultLocalLifeStores, type LocalLifeStoreItem } from '@/api/dtt/logisticsSupply'

const rows = ref<LocalLifeStoreItem[]>(defaultLocalLifeStores.map(item => ({ ...item })))
const page = ref(1)
const pageSize = ref(20)
const dialogVisible = ref(false)
const editingId = ref<string | null>(null)

const query = reactive({
    id: '',
    name: '',
    address: ''
})

const form = reactive({
    name: '',
    region: '江苏省/南通市/崇川区',
    address: '',
    phone: ''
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

function openAddDialog() {
    editingId.value = null
    form.name = ''
    form.region = '江苏省/南通市/崇川区'
    form.address = ''
    form.phone = ''
    dialogVisible.value = true
}

function openEditDialog(row: LocalLifeStoreItem) {
    editingId.value = row.id
    form.name = row.name
    form.region = row.region
    form.address = row.address
    form.phone = row.phone
    dialogVisible.value = true
}

function saveStore() {
    if (!form.name.trim() || !form.address.trim() || !form.phone.trim()) {
        ElMessage.warning('请完整填写门店名称、详细地址与联系电话')
        return
    }
    if (editingId.value) {
        const target = rows.value.find(r => r.id === editingId.value)
        if (target) {
            target.name = form.name.trim()
            target.region = form.region.trim()
            target.address = form.address.trim()
            target.phone = form.phone.trim()
        }
        ElMessage.success('门店信息已更新')
    } else {
        rows.value.unshift({
            id: `ST-${Date.now().toString().slice(-4)}`,
            name: form.name.trim(),
            region: form.region.trim(),
            address: form.address.trim(),
            phone: form.phone.trim(),
            verifyOrderCount: 0,
            verifyAmount: 0,
            month: '2026-12'
        })
        ElMessage.success('门店已添加')
    }
    dialogVisible.value = false
}

async function removeStore(row: LocalLifeStoreItem) {
    try {
        await ElMessageBox.confirm(`确认删除门店「${row.name}」吗？`, '删除确认', { type: 'warning' })
        rows.value = rows.value.filter(r => r.id !== row.id)
        ElMessage.success('门店已删除')
    } catch {
        // canceled
    }
}
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.page-title { font-size: 16px; font-weight: 600; color: #303133; margin-bottom: 14px; }
.filter-form { background: #fafafa; padding: 14px 12px 2px; border-radius: 4px; margin-bottom: 12px; }
.toolbar-row { display: flex; justify-content: flex-end; margin-bottom: 12px; }
.empty-box { padding: 20px 0; color: #909399; display: flex; align-items: center; justify-content: center; gap: 8px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 16px; }
.total-text { font-size: 13px; color: #606266; }
</style>
