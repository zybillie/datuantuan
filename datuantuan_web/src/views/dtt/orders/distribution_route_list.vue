<template>
    <div class="dtt-page">
        <div v-if="!creating" class="dtt-card">
            <div class="route-guide">
                <div class="route-guide-title">配送路线使用方法：</div>
                <div class="route-guide-line">1、在订单管理页面，点击批量打印，选择导出配送商品路线单；</div>
                <div class="route-guide-line">2、在订单管理页面，点击批量导出，选择导出配送路线商品表。</div>
            </div>

            <div class="route-action-bar">
                <el-button type="primary" @click="openCreate">创建配送路线</el-button>
            </div>

            <el-table :data="routes" border style="width: 100%" empty-text="暂无数据">
                <el-table-column prop="name" label="路线名称" min-width="160" />
                <el-table-column label="包含的提货点" min-width="280">
                    <template #default="{ row }">{{ row.sites.join('、') }}</template>
                </el-table-column>
                <el-table-column prop="driver" label="配送人员" width="130" />
                <el-table-column prop="phone" label="联系电话" width="140" />
                <el-table-column prop="remark" label="备注" min-width="150" />
                <el-table-column label="操作" width="120" align="center">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="editRoute(row)">编辑</el-button>
                        <el-button link type="danger" @click="removeRoute(row.id)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="ktt-pagination-bar">
                <span class="ktt-page-text">共有 {{ routes.length }} 条</span>
            </div>
        </div>

        <div v-else class="dtt-card">
            <el-form :model="form" label-width="100px" style="max-width: 720px; padding: 8px 0">
                <el-form-item label="路线名称" required>
                    <el-input v-model="form.name" placeholder="请输入路线名称" maxlength="50" show-word-limit />
                </el-form-item>
                <el-form-item label="自提点路线" required>
                    <div class="site-pick-wrap">
                        <el-button @click="addSitePoint">+添加提货点路线</el-button>
                        <div v-if="form.sites.length" class="picked-sites">
                            <el-tag
                                v-for="(s, idx) in form.sites"
                                :key="s + idx"
                                closable
                                @close="form.sites.splice(idx, 1)"
                            >
                                {{ s }}
                            </el-tag>
                        </div>
                    </div>
                </el-form-item>
                <el-form-item label="配送人员">
                    <el-input v-model="form.driver" placeholder="请输入配送人员" maxlength="50" show-word-limit />
                </el-form-item>
                <el-form-item label="联系方式">
                    <el-input v-model="form.phone" placeholder="请输入联系方式" maxlength="11" show-word-limit />
                </el-form-item>
                <el-form-item label="备注">
                    <el-input v-model="form.remark" placeholder="请输入备注" maxlength="50" show-word-limit />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="submitRoute">确认</el-button>
                    <el-button @click="creating = false">取消</el-button>
                </el-form-item>
            </el-form>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
    createDistributionRouteApi,
    deleteDistributionRouteApi,
    fetchDistributionRoutes,
    fetchPickupPointOptions,
    updateDistributionRouteApi,
    type DistributionRouteItem
} from '@/api/dtt/remainingOps'

interface DistRoute {
    id: string
    name: string
    sites: string[]
    driver: string
    phone: string
    remark: string
}

const availableSites = ref<Array<{ id: number; name: string }>>([])

const creating = ref(false)
const editingId = ref('')
const routes = ref<DistRoute[]>([])

const form = reactive({
    name: '',
    sites: [] as string[],
    driver: '',
    phone: '',
    remark: ''
})

function openCreate() {
    editingId.value = ''
    form.name = ''
    form.sites = []
    form.driver = ''
    form.phone = ''
    form.remark = ''
    creating.value = true
}

function editRoute(row: DistRoute) {
    editingId.value = row.id
    form.name = row.name
    form.sites = [...row.sites]
    form.driver = row.driver
    form.phone = row.phone
    form.remark = row.remark
    creating.value = true
}

function mapRoute(row: DistributionRouteItem): DistRoute {
    return {
        id: row.id,
        name: row.name,
        sites: [...row.sites],
        driver: row.driver,
        phone: row.phone,
        remark: row.remark
    }
}

function selectedPickupPointIds() {
    return form.sites
        .map((name) => availableSites.value.find((site) => site.name === name)?.id)
        .filter((id): id is number => Number.isFinite(id) && Number(id) > 0)
}

async function loadRoutes() {
    try {
        const [routePage, sites] = await Promise.all([
            fetchDistributionRoutes(),
            fetchPickupPointOptions()
        ])
        availableSites.value = sites
        routes.value = routePage.list.map(mapRoute)
    } catch (err: any) {
        routes.value = []
        ElMessage.error(err?.message || '加载配送路线失败')
    }
}

function addSitePoint() {
    const next = availableSites.value.find(s => !form.sites.includes(s.name))
    if (!next) {
        ElMessage.info('全部可用提货点已添加')
        return
    }
    form.sites.push(next.name)
}

async function submitRoute() {
    if (!form.name.trim()) {
        ElMessage.warning('请输入路线名称')
        return
    }
    if (!form.sites.length) {
        ElMessage.warning('请至少添加一个提货点路线')
        return
    }
    const payload = {
        name: form.name.trim(),
        driverName: form.driver.trim(),
        driverPhone: form.phone.trim(),
        pickupPointIds: selectedPickupPointIds(),
        stops: [...form.sites],
        remark: form.remark.trim()
    }
    try {
        if (editingId.value) {
            await updateDistributionRouteApi(editingId.value, payload)
            ElMessage.success('配送路线已更新')
        } else {
            await createDistributionRouteApi(payload)
            ElMessage.success('配送路线已创建')
        }
        creating.value = false
        await loadRoutes()
    } catch (err: any) {
        ElMessage.error(err?.message || '保存配送路线失败')
    }
}

async function removeRoute(id: string) {
    try {
        await deleteDistributionRouteApi(id)
        ElMessage.success('已删除配送路线')
        await loadRoutes()
    } catch (err: any) {
        ElMessage.error(err?.message || '删除配送路线失败')
    }
}

onMounted(loadRoutes)
</script>

<style scoped lang="scss">
.route-guide {
    font-size: 13px;
    line-height: 1.9;
    color: #303133;
    margin-bottom: 14px;
}
.route-guide-title {
    font-weight: 600;
}
.route-action-bar {
    margin-bottom: 14px;
}
.site-pick-wrap {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
}
.picked-sites {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}
.ktt-pagination-bar {
    margin-top: 14px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
}
.ktt-page-text {
    font-size: 13px;
    color: #606266;
}
</style>
