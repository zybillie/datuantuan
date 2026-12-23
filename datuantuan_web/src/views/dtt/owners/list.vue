<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="header-row">
                <el-tabs v-model="activeTab" @tab-change="page = 1">
                    <el-tab-pane :label="`帮卖团长(${helperOwners.length})`" name="helper" />
                    <el-tab-pane :label="`供货团长(${supplyOwners.length})`" name="supply" />
                </el-tabs>
                <div class="dtt-toolbar-right">
                    <el-button @click="auditVisible = true">待审核帮卖团长({{ pendingAuditList.length }})</el-button>
                    <el-button @click="inviteRateVisible = true">
                        {{ config.inviteCommissionRate > 0 ? `推荐赚佣金比例 ${config.inviteCommissionRate}%` : '未设置推荐赚佣金比例' }}
                    </el-button>
                    <el-button @click="rankVisible = true">设置帮卖龙虎榜</el-button>
                    <el-button type="primary" plain @click="exclusiveVisible = true">专属佣金管理</el-button>
                </div>
            </div>

            <div class="dtt-filter-bar" style="margin-bottom: 14px">
                <el-select v-model="filters.timeRange" style="width: 120px" @change="page = 1">
                    <el-option v-for="opt in timeRangeOptions" :key="opt" :label="opt" :value="opt" />
                </el-select>
                <el-select v-model="filters.sortBy" placeholder="请选择排序方式" style="width: 190px" @change="page = 1">
                    <el-option v-for="opt in sortOptions" :key="opt" :label="opt" :value="opt" />
                </el-select>
                <el-input v-model="filters.nickname" placeholder="帮卖团长昵称" clearable style="width: 180px" />
                <el-select v-model="filters.tier" style="width: 130px" @change="page = 1">
                    <el-option label="全部" value="全部" />
                    <el-option label="核心团长" value="核心团长" />
                    <el-option label="成长团长" value="成长团长" />
                    <el-option label="潜力团长" value="潜力团长" />
                </el-select>
                <div class="range-item">
                    <span class="filter-label">帮卖金额：</span>
                    <el-input-number v-model="filters.minAmount" :min="0" :controls="false" placeholder="最小" style="width: 80px" />
                    <span>-</span>
                    <el-input-number v-model="filters.maxAmount" :min="0" :controls="false" placeholder="最大" style="width: 80px" />
                </div>
                <el-button type="primary" @click="page = 1">查询</el-button>
                <el-button @click="resetFilters">重置</el-button>
            </div>

            <el-table :data="pagedList" border stripe style="width: 100%" empty-text="暂无数据">
                <el-table-column label="账号" min-width="180">
                    <template #default="{ row }">
                        <div class="owner-cell">
                            <el-avatar :size="32" style="background: #e02e24">{{ row.nickname.slice(0, 1) }}</el-avatar>
                            <div>
                                <div class="owner-name">{{ row.nickname }}</div>
                                <div class="owner-sub">{{ row.tier }} · {{ row.phone }}</div>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="memberCount" label="成员数量" width="95" align="center" />
                <el-table-column label="总帮卖" width="110" align="right">
                    <template #default="{ row }">￥{{ row.totalSales.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="近30天帮卖金额" width="135" align="right">
                    <template #default="{ row }">￥{{ row.amount30d.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="近30天帮卖退款金额" width="150" align="right">
                    <template #default="{ row }">￥{{ row.refund30d.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="groupCount" label="开团次数" width="95" align="center" />
                <el-table-column prop="recommendCount" label="推荐团长数" width="105" align="center" />
                <el-table-column label="团长专属佣金" width="120" align="center">
                    <template #default="{ row }">
                        <el-tag :type="row.exclusiveRate > 0 ? 'danger' : 'info'" size="small">
                            {{ row.exclusiveRate > 0 ? `${row.exclusiveRate}%` : '默认佣金' }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="lastGroupTime" label="最近开团" width="140" align="center" />
                <el-table-column prop="lastViewTime" label="最近浏览" width="140" align="center" />
                <el-table-column label="操作" width="140" fixed="right" align="center">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="openCommissionEdit(row)">设置佣金</el-button>
                        <el-button link type="danger" @click="removeOwner(row)">移除</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="dtt-pagination">
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :total="filteredList.length"
                    :page-sizes="[10, 20, 50]"
                    layout="total, sizes, prev, pager, next"
                />
            </div>
        </div>

        <!-- 待审核帮卖团长 -->
        <el-dialog v-model="auditVisible" title="待审核帮卖团长" width="560px">
            <el-table :data="pendingAuditList" border empty-text="暂无待审核申请">
                <el-table-column prop="nickname" label="申请人昵称" />
                <el-table-column prop="phone" label="手机号" width="130" />
                <el-table-column prop="applyTime" label="申请时间" width="160" />
                <el-table-column label="操作" width="140" align="center">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="approveAudit(row)">通过</el-button>
                        <el-button link type="danger" @click="rejectAudit(row)">拒绝</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-dialog>

        <!-- 推荐赚佣金比例 -->
        <el-dialog v-model="inviteRateVisible" title="设置推荐赚佣金比例" width="420px">
            <el-form label-width="120px">
                <el-form-item label="推荐佣金比例">
                    <el-input-number v-model="config.inviteCommissionRate" :min="0" :max="30" :precision="1" />
                    <span style="margin-left: 8px">%</span>
                </el-form-item>
                <el-form-item label="说明">
                    <span class="tip-text">帮卖团长推荐新团长后，可按该比例获得推荐奖励佣金。</span>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="inviteRateVisible = false">取消</el-button>
                <el-button type="primary" @click="saveConfig('推荐赚佣金比例已保存', () => (inviteRateVisible = false))">保存</el-button>
            </template>
        </el-dialog>

        <!-- 帮卖龙虎榜设置 -->
        <el-dialog v-model="rankVisible" title="设置帮卖龙虎榜" width="440px">
            <el-form label-width="120px">
                <el-form-item label="开启龙虎榜">
                    <el-switch v-model="config.rankEnabled" />
                </el-form-item>
                <el-form-item label="榜单周期">
                    <el-radio-group v-model="config.rankPeriod">
                        <el-radio label="week">周榜</el-radio>
                        <el-radio label="month">月榜</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="展示名次">
                    <el-input-number v-model="config.rankTopN" :min="3" :max="50" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="rankVisible = false">取消</el-button>
                <el-button type="primary" @click="saveConfig('帮卖龙虎榜设置已保存', () => (rankVisible = false))">保存</el-button>
            </template>
        </el-dialog>

        <!-- 专属佣金管理（对齐 /owners/list/commission_administration） -->
        <el-dialog v-model="exclusiveVisible" title="专属佣金管理" width="900px">
            <div class="dtt-filter-bar" style="margin-bottom: 12px">
                <el-select v-model="exclFilters.sortBy" placeholder="请选择排序方式" clearable style="width: 170px">
                    <el-option label="帮卖金额降序" value="帮卖金额降序" />
                    <el-option label="帮卖金额升序" value="帮卖金额升序" />
                </el-select>
                <el-select v-model="exclFilters.tier" style="width: 130px">
                    <el-option label="全部" value="全部" />
                    <el-option label="核心团长" value="核心团长" />
                    <el-option label="成长团长" value="成长团长" />
                    <el-option label="潜力团长" value="潜力团长" />
                </el-select>
                <el-button type="primary" @click="exclSearchTick++">查询</el-button>
                <el-button @click="exclFilters.sortBy = ''; exclFilters.tier = '全部'">重置</el-button>
                <el-button type="primary" plain @click="batchSetExclusiveCommission">批量设置佣金</el-button>
            </div>
            <el-table :data="exclusiveOwnersList" border stripe empty-text="暂无帮卖团长">
                <el-table-column prop="nickname" label="账号" min-width="160" />
                <el-table-column prop="memberCount" label="成员数量" width="100" align="center" />
                <el-table-column label="总帮卖" width="120" align="right">
                    <template #default="{ row }">￥{{ row.totalSales.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="专属佣金发放" width="130" align="center">
                    <template #default="{ row }">
                        <el-switch
                            :model-value="row.exclusiveRate > 0"
                            @change="(v: string | number | boolean) => (row.exclusiveRate = v ? (row.exclusiveRate || config.defaultHelperRate) : 0)"
                        />
                    </template>
                </el-table-column>
                <el-table-column label="团长专属佣金" width="190" align="center">
                    <template #default="{ row }">
                        <el-input-number v-model="row.exclusiveRate" :min="0" :max="50" :precision="1" size="small" style="width: 110px" />
                        <span style="margin-left: 6px">%</span>
                    </template>
                </el-table-column>
            </el-table>
            <template #footer>
                <el-button @click="exclusiveVisible = false">取消</el-button>
                <el-button type="primary" @click="saveExclusiveSettings">保存设置</el-button>
            </template>
        </el-dialog>

        <!-- 单团长专属佣金 -->
        <el-dialog v-model="rowRateVisible" title="设置团长专属佣金" width="400px">
            <el-form label-width="100px">
                <el-form-item label="团长昵称">{{ editingOwner?.nickname }}</el-form-item>
                <el-form-item label="专属佣金比例">
                    <el-input-number v-model="editingRate" :min="0" :max="50" :precision="1" />
                    <span style="margin-left: 8px">%（0 表示沿用默认）</span>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="rowRateVisible = false">取消</el-button>
                <el-button type="primary" @click="saveRowCommission">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

interface OwnerItem {
    id: number
    role: 'helper' | 'supply'
    nickname: string
    phone: string
    tier: string
    memberCount: number
    totalSales: number
    amount30d: number
    refund30d: number
    groupCount: number
    recommendCount: number
    exclusiveRate: number
    lastGroupTime: string
    lastViewTime: string
}

interface PendingAudit {
    id: number
    nickname: string
    phone: string
    applyTime: string
}

const OWNERS_KEY = 'owners_list'
const CONFIG_KEY = 'owners_config'
const AUDIT_KEY = 'owners_pending_audit'

const owners = ref<OwnerItem[]>(
    loadMockData<OwnerItem[]>(OWNERS_KEY, [
        {
            id: 101,
            role: 'helper',
            nickname: '崇川花苑-王团长',
            phone: '138****3312',
            tier: '核心团长',
            memberCount: 286,
            totalSales: 18540.0,
            amount30d: 4620.5,
            refund30d: 120.0,
            groupCount: 26,
            recommendCount: 4,
            exclusiveRate: 12,
            lastGroupTime: '2026-12-22 19:30',
            lastViewTime: '2026-12-23 08:50'
        },
        {
            id: 102,
            role: 'helper',
            nickname: '星光城帮卖-李姐',
            phone: '139****9021',
            tier: '成长团长',
            memberCount: 112,
            totalSales: 6240.0,
            amount30d: 1980.0,
            refund30d: 38.5,
            groupCount: 11,
            recommendCount: 1,
            exclusiveRate: 0,
            lastGroupTime: '2026-12-21 15:10',
            lastViewTime: '2026-12-22 21:14'
        },
        {
            id: 201,
            role: 'supply',
            nickname: '苏北鲜果直发仓',
            phone: '137****4408',
            tier: '核心团长',
            memberCount: 540,
            totalSales: 62800.0,
            amount30d: 15420.0,
            refund30d: 260.0,
            groupCount: 48,
            recommendCount: 9,
            exclusiveRate: 10,
            lastGroupTime: '2026-12-22 10:00',
            lastViewTime: '2026-12-23 09:05'
        }
    ])
)

const pendingAuditList = ref<PendingAudit[]>(
    loadMockData<PendingAudit[]>(AUDIT_KEY, [])
)

const config = reactive(
    loadMockData(CONFIG_KEY, {
        inviteCommissionRate: 0,
        rankEnabled: true,
        rankPeriod: 'week',
        rankTopN: 10,
        defaultHelperRate: 8,
        coreBonusRate: 3
    })
)

const activeTab = ref<'helper' | 'supply'>('helper')
const page = ref(1)
const pageSize = ref(10)

const timeRangeOptions = ['近30天', '全部', '前日', '昨日', '上周', '本周', '上月', '本月']
const sortOptions = [
    '帮卖金额升序',
    '帮卖金额降序',
    '成员数升序',
    '成员数降序',
    '开帮卖团时间升序',
    '开帮卖团时间降序',
    '访问帮卖团时间升序',
    '访问帮卖团时间降序'
]

const filters = reactive({
    timeRange: '近30天',
    sortBy: '帮卖金额降序',
    nickname: '',
    tier: '全部',
    minAmount: undefined as number | undefined,
    maxAmount: undefined as number | undefined
})

const exclSearchTick = ref(0)
const exclFilters = reactive({
    sortBy: '',
    tier: '全部'
})

const helperOwners = computed(() => owners.value.filter(o => o.role === 'helper'))
const supplyOwners = computed(() => owners.value.filter(o => o.role === 'supply'))

const exclusiveOwnersList = computed(() => {
    void exclSearchTick.value
    let list = owners.value.filter(o => o.role === 'helper')
    if (exclFilters.tier && exclFilters.tier !== '全部') {
        list = list.filter(o => o.tier === exclFilters.tier)
    }
    if (exclFilters.sortBy === '帮卖金额升序') list = [...list].sort((a, b) => a.totalSales - b.totalSales)
    if (exclFilters.sortBy === '帮卖金额降序') list = [...list].sort((a, b) => b.totalSales - a.totalSales)
    return list
})

const filteredList = computed(() => {
    let list = owners.value.filter(o => o.role === activeTab.value)
    const kw = filters.nickname.trim().toLowerCase()
    if (kw) list = list.filter(o => o.nickname.toLowerCase().includes(kw) || o.phone.includes(kw))
    if (filters.tier && filters.tier !== '全部') list = list.filter(o => o.tier === filters.tier)
    if (filters.minAmount !== undefined) list = list.filter(o => o.amount30d >= filters.minAmount!)
    if (filters.maxAmount !== undefined) list = list.filter(o => o.amount30d <= filters.maxAmount!)
    if (filters.sortBy === '帮卖金额升序') list = [...list].sort((a, b) => a.amount30d - b.amount30d)
    if (filters.sortBy === '帮卖金额降序') list = [...list].sort((a, b) => b.amount30d - a.amount30d)
    if (filters.sortBy === '成员数升序') list = [...list].sort((a, b) => a.memberCount - b.memberCount)
    if (filters.sortBy === '成员数降序') list = [...list].sort((a, b) => b.memberCount - a.memberCount)
    if (filters.sortBy === '开帮卖团时间升序') list = [...list].sort((a, b) => a.lastGroupTime.localeCompare(b.lastGroupTime))
    if (filters.sortBy === '开帮卖团时间降序') list = [...list].sort((a, b) => b.lastGroupTime.localeCompare(a.lastGroupTime))
    if (filters.sortBy === '访问帮卖团时间升序') list = [...list].sort((a, b) => a.lastViewTime.localeCompare(b.lastViewTime))
    if (filters.sortBy === '访问帮卖团时间降序') list = [...list].sort((a, b) => b.lastViewTime.localeCompare(a.lastViewTime))
    return list
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

function resetFilters() {
    filters.timeRange = '近30天'
    filters.sortBy = '帮卖金额降序'
    filters.nickname = ''
    filters.tier = '全部'
    filters.minAmount = undefined
    filters.maxAmount = undefined
    page.value = 1
}

function batchSetExclusiveCommission() {
    owners.value.filter(o => o.role === 'helper').forEach(o => {
        o.exclusiveRate = config.defaultHelperRate
    })
    ElMessage.success(`已为全部帮卖团长批量设置专属佣金 ${config.defaultHelperRate}%`)
}

async function saveExclusiveSettings() {
    await dttRequest({ url: '/owners/commission/batch', method: 'post', data: owners.value }, () => {
        saveMockData(OWNERS_KEY, owners.value)
        saveMockData(CONFIG_KEY, { ...config })
        return true
    })
    exclusiveVisible.value = false
    ElMessage.success('专属佣金设置已保存')
}

const auditVisible = ref(false)
const inviteRateVisible = ref(false)
const rankVisible = ref(false)
const exclusiveVisible = ref(false)
const rowRateVisible = ref(false)
const editingOwner = ref<OwnerItem | null>(null)
const editingRate = ref(0)

async function saveConfig(msg: string, done: () => void) {
    await dttRequest({ url: '/owners/config', method: 'post', data: { ...config } }, () => {
        saveMockData(CONFIG_KEY, { ...config })
        return true
    })
    done()
    ElMessage.success(msg)
}

function openCommissionEdit(row: OwnerItem) {
    editingOwner.value = row
    editingRate.value = row.exclusiveRate
    rowRateVisible.value = true
}

async function saveRowCommission() {
    if (!editingOwner.value) return
    editingOwner.value.exclusiveRate = editingRate.value
    await dttRequest({ url: '/owners/commission', method: 'post', data: { id: editingOwner.value.id, rate: editingRate.value } }, () => {
        saveMockData(OWNERS_KEY, owners.value)
        return true
    })
    rowRateVisible.value = false
    ElMessage.success('团长专属佣金已更新')
}

async function removeOwner(row: OwnerItem) {
    await ElMessageBox.confirm(`确认移除团长「${row.nickname}」吗？`, '提示', { type: 'warning' })
    owners.value = owners.value.filter(o => o.id !== row.id)
    saveMockData(OWNERS_KEY, owners.value)
    ElMessage.success('已移除')
}

function approveAudit(row: PendingAudit) {
    owners.value.unshift({
        id: Date.now(),
        role: 'helper',
        nickname: row.nickname,
        phone: row.phone,
        tier: '潜力团长',
        memberCount: 0,
        totalSales: 0,
        amount30d: 0,
        refund30d: 0,
        groupCount: 0,
        recommendCount: 0,
        exclusiveRate: 0,
        lastGroupTime: '-',
        lastViewTime: '-'
    })
    pendingAuditList.value = pendingAuditList.value.filter(a => a.id !== row.id)
    saveMockData(OWNERS_KEY, owners.value)
    saveMockData(AUDIT_KEY, pendingAuditList.value)
    ElMessage.success(`已通过「${row.nickname}」的帮卖申请`)
}

function rejectAudit(row: PendingAudit) {
    pendingAuditList.value = pendingAuditList.value.filter(a => a.id !== row.id)
    saveMockData(AUDIT_KEY, pendingAuditList.value)
    ElMessage.info('已拒绝该申请')
}
</script>

<style scoped lang="scss">
.header-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 10px;
}
.range-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
}
.filter-label {
    font-size: 13px;
    color: #606266;
}
.owner-cell {
    display: flex;
    align-items: center;
    gap: 10px;
}
.owner-name {
    font-weight: 500;
}
.owner-sub {
    font-size: 12px;
    color: #909399;
}
.tip-text {
    font-size: 12px;
    color: #909399;
    line-height: 1.5;
}
</style>