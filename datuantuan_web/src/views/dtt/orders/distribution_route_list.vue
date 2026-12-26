<template>
    <div class="dtt-page">
        <div v-if="!creating" class="dtt-card">
            <div class="route-guide">
                <div class="route-guide-title">配送路线使用方法：</div>
                <div class="route-guide-line">1、在订单管理页面，点击批量打印，选择导出配送商品路线单；</div>
                <div class="route-guide-line">2、在订单管理页面，点击批量导出，选择导出配送路线商品表。</div>
            </div>

            <el-alert
                v-if="pageError"
                type="error"
                :title="pageError"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />
            <el-alert
                v-else-if="pickupError"
                type="warning"
                :title="pickupError"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />

            <div class="route-action-bar">
                <el-button type="primary" :disabled="Boolean(pageError) || loading" @click="openCreate">创建配送路线</el-button>
                <el-button :disabled="loading" @click="loadRoutes">刷新</el-button>
            </div>

            <el-table
                v-loading="loading"
                :data="pageError ? [] : routes"
                border
                style="width: 100%"
                :empty-text="pageError ? '配送路线加载失败' : '暂无数据'"
            >
                <el-table-column prop="name" label="路线名称" min-width="160" />
                <el-table-column label="包含的提货点" min-width="280">
                    <template #default="{ row }">{{ formatSites(row) }}</template>
                </el-table-column>
                <el-table-column prop="driver" label="配送人员" width="130" />
                <el-table-column prop="phone" label="联系电话" width="140" />
                <el-table-column prop="remark" label="备注" min-width="150" />
                <el-table-column label="操作" width="120" align="center">
                    <template #default="{ row }">
                        <el-button link type="primary" :disabled="Boolean(pageError)" @click="editRoute(row)">编辑</el-button>
                        <el-button link type="danger" :disabled="Boolean(pageError) || saving" @click="removeRoute(row)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="ktt-pagination-bar">
                <span class="ktt-page-text">共有 {{ pageError ? '--' : routes.length }} 条</span>
            </div>
        </div>

        <div v-else class="dtt-card">
            <el-alert
                v-if="pickupError"
                type="warning"
                :title="pickupError"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />
            <el-form :model="form" label-width="100px" style="max-width: 720px; padding: 8px 0">
                <el-form-item label="路线名称" required>
                    <el-input v-model="form.name" placeholder="请输入路线名称" maxlength="50" show-word-limit />
                </el-form-item>
                <el-form-item label="自提点路线" required>
                    <div class="site-pick-wrap">
                        <el-button @click="openSitePicker">+添加提货点路线</el-button>
                        <div v-if="form.sites.length" class="picked-sites">
                            <el-tag
                                v-for="(s, idx) in form.sites"
                                :key="s + idx"
                                closable
                                @close="removeSite(idx)"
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
                    <el-button type="primary" :loading="saving" @click="submitRoute">确认</el-button>
                    <el-button :disabled="saving" @click="creating = false">取消</el-button>
                </el-form-item>
            </el-form>
        </div>

        <el-dialog v-model="sitePickerVisible" title="选择提货点" width="480px" destroy-on-close>
            <el-empty v-if="!availableSites.length" description="当前没有可用提货点，请先在自提点管理中添加" />
            <el-checkbox-group v-else v-model="sitePickerDraft" class="site-picker-list">
                <el-checkbox
                    v-for="site in availableSites"
                    :key="site.id"
                    :label="site.name"
                    :disabled="form.sites.includes(site.name)"
                >
                    {{ site.name }}
                </el-checkbox>
            </el-checkbox-group>
            <template #footer>
                <el-button @click="sitePickerVisible = false">取消</el-button>
                <el-button type="primary" :disabled="!availableSites.length" @click="confirmSitePicker">添加</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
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
    pickupPointIds: number[]
    driver: string
    phone: string
    remark: string
}

const availableSites = ref<Array<{ id: number; name: string }>>([])

const creating = ref(false)
const loading = ref(false)
const saving = ref(false)
const editingId = ref('')
const pageError = ref('')
const pickupError = ref('')
const routes = ref<DistRoute[]>([])
const sitePickerVisible = ref(false)
const sitePickerDraft = ref<string[]>([])

const form = reactive({
    name: '',
    sites: [] as string[],
    driver: '',
    phone: '',
    remark: ''
})

function errorMessage(err: unknown, fallback: string): string {
    if (err instanceof Error && err.message) return err.message
    return fallback
}

function resetForm() {
    form.name = ''
    form.sites = []
    form.driver = ''
    form.phone = ''
    form.remark = ''
}

function openCreate() {
    editingId.value = ''
    resetForm()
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

function resolveSiteNames(row: Pick<DistRoute, 'sites' | 'pickupPointIds'>): string[] {
    if (row.sites.length) return [...row.sites]
    return row.pickupPointIds
        .map((id) => availableSites.value.find((site) => site.id === id)?.name || '')
        .filter(Boolean)
}

function formatSites(row: DistRoute): string {
    const names = resolveSiteNames(row)
    return names.length ? names.join('、') : '--'
}

function mapRoute(row: DistributionRouteItem): DistRoute {
    const pickupPointIds = Array.isArray(row.pickupPointIds)
        ? row.pickupPointIds.map((id) => Number(id)).filter((id) => Number.isFinite(id) && id > 0)
        : []
    const mapped: DistRoute = {
        id: String(row.id || ''),
        name: String(row.name || ''),
        sites: Array.isArray(row.sites) ? row.sites.map((site) => String(site)).filter(Boolean) : [],
        pickupPointIds,
        driver: String(row.driver || ''),
        phone: String(row.phone || ''),
        remark: String(row.remark || '')
    }
    mapped.sites = resolveSiteNames(mapped)
    return mapped
}

function selectedPickupPointIds() {
    return form.sites
        .map((name) => availableSites.value.find((site) => site.name === name)?.id)
        .filter((id): id is number => Number.isFinite(id) && Number(id) > 0)
}

function removeSite(idx: number) {
    form.sites.splice(idx, 1)
}

async function loadPickupPoints() {
    try {
        availableSites.value = await fetchPickupPointOptions()
        pickupError.value = ''
        routes.value = routes.value.map((row) => {
            const next = { ...row, sites: resolveSiteNames(row) }
            return next
        })
    } catch (err: unknown) {
        availableSites.value = []
        pickupError.value = errorMessage(err, '提货点加载失败，暂无法选择自提点')
    }
}

async function loadRoutes(): Promise<boolean> {
    loading.value = true
    pageError.value = ''
    try {
        const routePage = await fetchDistributionRoutes()
        if (!routePage || !Array.isArray(routePage.list)) {
            throw new Error('配送路线接口返回异常')
        }
        routes.value = routePage.list.map(mapRoute)
        await loadPickupPoints()
        return true
    } catch (err: unknown) {
        routes.value = []
        pageError.value = errorMessage(err, '加载配送路线失败')
        ElMessage.error(pageError.value)
        return false
    } finally {
        loading.value = false
    }
}

function openSitePicker() {
    if (!availableSites.value.length) {
        ElMessage.warning(pickupError.value || '当前没有可用提货点，请先在自提点管理中添加')
        return
    }
    const unused = availableSites.value.filter((site) => !form.sites.includes(site.name))
    if (!unused.length) {
        ElMessage.info('全部可用提货点已添加')
        return
    }
    sitePickerDraft.value = []
    sitePickerVisible.value = true
}

function confirmSitePicker() {
    const selected = sitePickerDraft.value.filter((name) => name && !form.sites.includes(name))
    if (!selected.length) {
        ElMessage.warning('请选择要添加的提货点')
        return
    }
    form.sites.push(...selected)
    sitePickerVisible.value = false
}

function sameSites(left: string[], right: string[]) {
    if (left.length !== right.length) return false
    const a = [...left].sort()
    const b = [...right].sort()
    return a.every((name, idx) => name === b[idx])
}

function findPersistedRoute(id: string, expected: { name: string; sites: string[]; driver: string; phone: string; remark: string }) {
    return routes.value.find((row) => {
        if (id && row.id === id) {
            return (
                row.name === expected.name &&
                sameSites(row.sites, expected.sites) &&
                row.driver === expected.driver &&
                row.phone === expected.phone &&
                row.remark === expected.remark
            )
        }
        return false
    })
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
    const pickupPointIds = selectedPickupPointIds()
    if (pickupPointIds.length !== form.sites.length) {
        ElMessage.error('提货点信息不完整，请重新选择后再保存')
        return
    }
    const payload = {
        name: form.name.trim(),
        driverName: form.driver.trim(),
        driverPhone: form.phone.trim(),
        pickupPointIds,
        stops: [...form.sites],
        remark: form.remark.trim()
    }
    const expected = {
        name: payload.name,
        sites: [...payload.stops],
        driver: payload.driverName,
        phone: payload.driverPhone,
        remark: payload.remark
    }
    saving.value = true
    try {
        let savedId = editingId.value
        if (editingId.value) {
            const updated = await updateDistributionRouteApi(editingId.value, payload)
            savedId = String(updated?.id || editingId.value)
        } else {
            const created = await createDistributionRouteApi(payload)
            savedId = String(created?.id || '')
        }
        if (!savedId) {
            throw new Error('保存配送路线失败：服务器未返回路线编号')
        }
        const reloaded = await loadRoutes()
        if (!reloaded) {
            throw new Error('保存请求已发出，但重新加载列表失败，请刷新后核对是否已保存')
        }
        if (!findPersistedRoute(savedId, expected)) {
            throw new Error('保存未生效，服务器列表中没有找到刚才提交的配送路线')
        }
        creating.value = false
        ElMessage.success(editingId.value ? '配送路线已更新' : '配送路线已创建')
    } catch (err: unknown) {
        ElMessage.error(errorMessage(err, '保存配送路线失败'))
    } finally {
        saving.value = false
    }
}

async function removeRoute(row: DistRoute) {
    try {
        await ElMessageBox.confirm(`确认删除配送路线「${row.name}」？`, '删除确认', {
            type: 'warning',
            confirmButtonText: '删除',
            cancelButtonText: '取消'
        })
    } catch {
        return
    }
    saving.value = true
    try {
        await deleteDistributionRouteApi(row.id)
        const reloaded = await loadRoutes()
        if (!reloaded) {
            throw new Error('删除请求已发出，但重新加载列表失败，请刷新后核对')
        }
        if (routes.value.some((item) => item.id === row.id)) {
            throw new Error('删除未生效，该配送路线仍在列表中')
        }
        ElMessage.success('已删除配送路线')
    } catch (err: unknown) {
        ElMessage.error(errorMessage(err, '删除配送路线失败'))
    } finally {
        saving.value = false
    }
}

onMounted(() => {
    void loadRoutes()
})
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
    display: flex;
    gap: 8px;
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
.site-picker-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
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
