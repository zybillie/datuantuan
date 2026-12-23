<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-alert type="info" :closable="false" show-icon>
                <template #title>
                    <div style="font-weight: 600; margin-bottom: 4px">配送路线使用方法：</div>
                    <div>1、在订单管理页面，点击批量打印，选择导出配送商品路线单。</div>
                    <div>2、在订单管理页面，点击批量导出，选择导出配送路线商品表。</div>
                </template>
            </el-alert>
        </div>

        <div class="dtt-card">
            <div class="dtt-toolbar">
                <div class="dtt-toolbar-left">
                    <el-button type="primary" @click="openRouteDialog()">创建配送路线</el-button>
                </div>
                <div class="dtt-toolbar-right">
                    <span class="sub-text">共有 {{ list.length }} 条</span>
                </div>
            </div>

            <el-table v-loading="loading" :data="list" border stripe style="width: 100%">
                <el-table-column prop="routeName" label="路线名称" min-width="170" />
                <el-table-column label="包含的提货点" min-width="280">
                    <template #default="{ row }">
                        <el-space wrap>
                            <el-tag v-for="s in row.siteNames" :key="s" size="small" effect="plain">{{ s }}</el-tag>
                        </el-space>
                    </template>
                </el-table-column>
                <el-table-column prop="driverName" label="配送人员" width="120" />
                <el-table-column prop="driverPhone" label="联系电话" width="140" />
                <el-table-column prop="remark" label="备注" min-width="180" show-overflow-tooltip>
                    <template #default="{ row }">{{ row.remark || '--' }}</template>
                </el-table-column>
                <el-table-column label="操作" width="140" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" size="small" @click="openRouteDialog(row)">编辑</el-button>
                        <el-button link type="danger" size="small" @click="deleteRoute(row)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>

        <!-- 创建/编辑配送路线弹窗 -->
        <el-dialog v-model="form.visible" :title="form.id ? '编辑配送路线' : '创建配送路线'" width="520px">
            <el-form :model="form" label-width="100px">
                <el-form-item label="路线名称" required>
                    <el-input v-model="form.routeName" placeholder="如：崇川南片区早配线" />
                </el-form-item>
                <el-form-item label="包含提货点" required>
                    <el-select v-model="form.siteIds" multiple filterable placeholder="请选择路线包含的自提点" style="width: 100%">
                        <el-option v-for="s in sites" :key="s.id" :label="s.name" :value="s.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="配送人员" required>
                    <el-input v-model="form.driverName" placeholder="请输入司机/配送员姓名" />
                </el-form-item>
                <el-form-item label="联系电话" required>
                    <el-input v-model="form.driverPhone" placeholder="请输入配送人员联系电话" />
                </el-form-item>
                <el-form-item label="备注">
                    <el-input v-model="form.remark" type="textarea" :rows="2" placeholder="发车时间、车牌号或特殊说明" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="form.visible = false">取消</el-button>
                <el-button type="primary" @click="saveRoute">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
    fetchDistributionRoutes,
    saveDistributionRoutes,
    fetchPickupSites,
    type DistributionRouteRecord,
    type PickupSiteRecord
} from '@/api/dtt/orders'

const loading = ref(false)
const list = ref<DistributionRouteRecord[]>([])
const sites = ref<PickupSiteRecord[]>([])

const form = reactive({
    visible: false,
    id: '',
    routeName: '',
    siteIds: [] as string[],
    driverName: '',
    driverPhone: '',
    remark: ''
})

async function loadData() {
    loading.value = true
    try {
        const [rRes, sRes] = await Promise.all([fetchDistributionRoutes(), fetchPickupSites()])
        list.value = rRes.data || []
        sites.value = (sRes.data || []).filter(s => s.status === '启用')
    } finally {
        loading.value = false
    }
}

function openRouteDialog(row?: DistributionRouteRecord) {
    form.id = row?.id || ''
    form.routeName = row?.routeName || ''
    form.siteIds = row ? [...row.siteIds] : []
    form.driverName = row?.driverName || ''
    form.driverPhone = row?.driverPhone || ''
    form.remark = row?.remark || ''
    form.visible = true
}

async function saveRoute() {
    if (!form.routeName.trim() || !form.siteIds.length || !form.driverName.trim() || !form.driverPhone.trim()) {
        ElMessage.warning('请完整填写路线名称、包含提货点、配送人员与联系电话')
        return
    }
    const siteNameMap = new Map(sites.value.map(s => [s.id, s.name]))
    const siteNames = form.siteIds.map(id => siteNameMap.get(id) || id)
    if (form.id) {
        list.value = list.value.map(i =>
            i.id === form.id
                ? {
                      ...i,
                      routeName: form.routeName.trim(),
                      siteIds: [...form.siteIds],
                      siteNames,
                      driverName: form.driverName.trim(),
                      driverPhone: form.driverPhone.trim(),
                      remark: form.remark.trim()
                  }
                : i
        )
    } else {
        list.value = [
            {
                id: 'RT-' + Date.now().toString().slice(-4),
                routeName: form.routeName.trim(),
                siteIds: [...form.siteIds],
                siteNames,
                driverName: form.driverName.trim(),
                driverPhone: form.driverPhone.trim(),
                remark: form.remark.trim(),
                createTime: new Date().toISOString().slice(0, 19).replace('T', ' ')
            },
            ...list.value
        ]
    }
    await saveDistributionRoutes(list.value)
    form.visible = false
    ElMessage.success('配送路线已保存')
}

async function deleteRoute(row: DistributionRouteRecord) {
    await ElMessageBox.confirm(`确认删除配送路线「${row.routeName}」吗？`, '删除确认', { type: 'warning' })
    list.value = list.value.filter(i => i.id !== row.id)
    await saveDistributionRoutes(list.value)
    ElMessage.success('已删除')
}

onMounted(loadData)
</script>

<style scoped>
.sub-text {
    font-size: 13px;
    color: #909399;
}
</style>
