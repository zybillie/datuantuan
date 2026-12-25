<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">供货团长</h1>
                <p class="platform-page-desc">管理供货团长档案、赋能开关、帮卖规则与审核状态。关闭赋能后小程序保留入口并提示「暂无权限 / 请联系平台开通」。</p>
            </div>
        </div>
        <div class="platform-card">
            <el-tabs model-value="supply">
                <el-tab-pane label="全部团长" name="all" disabled />
                <el-tab-pane label="帮卖团长" name="resell" disabled />
                <el-tab-pane label="供货团长" name="supply" />
            </el-tabs>
            <div class="platform-filter-bar">
                <el-select v-model="filters.range" style="width: 120px">
                    <el-option label="近30天" value="30d" />
                    <el-option label="近7天" value="7d" />
                </el-select>
                <el-input v-model="filters.keyword" placeholder="搜索团长名/昵称" clearable style="width: 200px" />
                <el-select v-model="filters.auditStatus" placeholder="审核状态" clearable style="width: 140px">
                    <el-option label="待审" value="pending" />
                    <el-option label="已通过" value="approved" />
                    <el-option label="已禁用" value="disabled" />
                </el-select>
                <el-select v-model="filters.reputation" placeholder="口碑等级" clearable style="width: 140px">
                    <el-option label="白银" value="silver" />
                    <el-option label="黄金" value="gold" />
                    <el-option label="铂金" value="platinum" />
                    <el-option label="黑金" value="black_gold" />
                </el-select>
                <el-button type="primary" @click="search">查询</el-button>
                <el-button @click="reset">重置</el-button>
            </div>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无供货团长" @retry="load">
                <el-table :data="list" border>
                    <el-table-column label="团长（头像/昵称/手机号/等级）" min-width="220">
                        <template #default="{ row }">
                            <div class="captain-cell">
                                <el-avatar :size="36">{{ row.nickname.slice(0, 1) || '团' }}</el-avatar>
                                <div>
                                    <div>{{ row.nickname }}</div>
                                    <div class="platform-muted">{{ row.phone }} · ID {{ row.id }}</div>
                                </div>
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="groupName" label="所属分组" width="110" />
                    <el-table-column label="营业与风控态" width="120">
                        <template #default="{ row }">
                            <el-tag size="small" :type="row.businessStatus === 'active' ? 'success' : 'warning'">{{ row.businessStatus }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column label="PC / 自建赋能标" width="140">
                        <template #default="{ row }">
                            <div class="platform-chip-row">
                                <el-tag v-if="row.enablePcAdmin" size="small">PC</el-tag>
                                <el-tag v-if="row.enableSelfGoods" size="small" type="success">自建</el-tag>
                                <el-tag v-if="row.enableCostPriceVisible" size="small" type="warning">成本价</el-tag>
                                <el-tag v-if="row.enableShopResell" size="small" type="info">店铺帮卖</el-tag>
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="resellCaptainCount" label="成员数" width="80" />
                    <el-table-column label="自卖额 / 帮卖额" width="140">
                        <template #default="{ row }">
                            <div>含退款 {{ yuanText(row.grossResellGmvFen) }}</div>
                            <div class="platform-muted">实际 {{ yuanText(row.netResellGmvFen) }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column label="72h 发货率" width="110">
                        <template #default="{ row }">{{ row.ship72hRate }}%</template>
                    </el-table-column>
                    <el-table-column prop="reputationLevel" label="履约评分" width="100" />
                    <el-table-column prop="lastOpenedAt" label="最近开团日" width="140" />
                    <el-table-column label="操作" width="180" fixed="right">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openDetail(row)">赋能配置</el-button>
                            <el-button link @click="audit(row, 'approve')">审核</el-button>
                            <el-button link type="danger" @click="audit(row, 'disable')">停用</el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <div class="platform-pagination">
                    <el-pagination v-model:current-page="page" layout="total, prev, pager, next" :total="total" @current-change="load" />
                </div>
            </PlatformState>
        </div>

        <el-drawer v-model="drawerVisible" title="供货团长设置" size="480px">
            <template v-if="current">
                <el-form label-width="160px">
                    <el-form-item label="PC 端使用权限"><el-switch v-model="empower.enablePcAdmin" /></el-form-item>
                    <el-form-item label="允许自建商品"><el-switch v-model="empower.enableSelfGoods" /></el-form-item>
                    <el-form-item label="成本价可见"><el-switch v-model="empower.enableCostPriceVisible" /></el-form-item>
                    <el-form-item label="供货团长资格"><el-switch v-model="empower.isSupplyCaptain" /></el-form-item>
                    <el-form-item label="帮卖团长资格"><el-switch v-model="empower.isResellCaptain" /></el-form-item>
                    <el-form-item label="允许发布预售团购"><el-switch v-model="empower.enablePresale" /></el-form-item>
                    <el-form-item label="店铺帮卖分销资格"><el-switch v-model="empower.enableShopResell" /></el-form-item>
                </el-form>
                <el-alert type="warning" :closable="false" title="关闭后小程序保留入口，并提示「暂无权限 / 请联系平台开通」。店铺帮卖关闭后下游对应商品自动下架。" />
                <div style="margin-top: 16px">
                    <el-button type="primary" @click="saveEmpower">保存赋能设置</el-button>
                    <el-button @click="router.push('/platform/captains/resell')">查看下级帮卖团长</el-button>
                    <el-button @click="router.push('/platform/captains/admins')">查看协管员</el-button>
                </div>
            </template>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { auditPlatformCaptain, empowerPlatformCaptain, fetchPlatformCaptains, yuanText } from '@/api/platform'
import type { PlatformCaptain } from '@/api/platform/types'

const router = useRouter()
const loading = ref(false)
const error = ref('')
const list = ref<PlatformCaptain[]>([])
const total = ref(0)
const page = ref(1)
const drawerVisible = ref(false)
const current = ref<PlatformCaptain | null>(null)
const filters = reactive({ range: '30d', keyword: '', auditStatus: '', reputation: '' })
const empower = reactive({
    enablePcAdmin: false,
    enableSelfGoods: false,
    enableCostPriceVisible: false,
    isSupplyCaptain: false,
    isResellCaptain: false,
    enablePresale: false,
    enableShopResell: false,
})

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchPlatformCaptains({
            view: 'supply',
            page: page.value,
            pageSize: 20,
            keyword: filters.keyword,
            audit_status: filters.auditStatus,
            reputation_level: filters.reputation,
            range: filters.range,
        })
        list.value = result.list
        total.value = result.total
    } catch (err) {
        list.value = []
        total.value = 0
        error.value = errorMessage(err, '供货团长接口未连通')
    } finally {
        loading.value = false
    }
}

function search() {
    page.value = 1
    void load()
}

function reset() {
    filters.keyword = ''
    filters.auditStatus = ''
    filters.reputation = ''
    search()
}

function openDetail(row: PlatformCaptain) {
    current.value = row
    empower.enablePcAdmin = row.enablePcAdmin
    empower.enableSelfGoods = row.enableSelfGoods
    empower.enableCostPriceVisible = row.enableCostPriceVisible
    empower.isSupplyCaptain = row.isSupplyCaptain
    empower.isResellCaptain = row.isResellCaptain
    empower.enablePresale = row.enablePresale
    empower.enableShopResell = row.enableShopResell
    drawerVisible.value = true
}

async function saveEmpower() {
    if (!current.value) return
    try {
        await empowerPlatformCaptain(current.value.id, {
            enable_pc_admin: empower.enablePcAdmin ? 1 : 0,
            enable_self_goods: empower.enableSelfGoods ? 1 : 0,
            enable_cost_price_visible: empower.enableCostPriceVisible ? 1 : 0,
            is_supply_captain: empower.isSupplyCaptain ? 1 : 0,
            is_resell_captain: empower.isResellCaptain ? 1 : 0,
            enable_presale: empower.enablePresale ? 1 : 0,
            shop_resell_enabled: empower.enableShopResell ? 1 : 0,
        })
        ElMessage.success('赋能开关已下发')
        drawerVisible.value = false
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '赋能保存失败'))
    }
}

async function audit(row: PlatformCaptain, action: string) {
    try {
        await auditPlatformCaptain(row.id, action)
        ElMessage.success('审核操作已提交')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '审核失败'))
    }
}

onMounted(() => {
    void load()
})
</script>

<style scoped>
.captain-cell {
    display: flex;
    gap: 10px;
    align-items: center;
}
</style>
