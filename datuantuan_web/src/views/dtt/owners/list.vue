<template>
    <div class="dtt-page">
        <el-alert
            v-if="pageError"
            type="error"
            :title="pageError"
            show-icon
            :closable="false"
            style="margin-bottom: 12px"
        />

        <template v-if="!exclusiveMode">
            <div class="dtt-card">
                <el-tabs v-model="activeTab" class="owner-tabs" @tab-change="onTabChange">
                    <el-tab-pane :label="'帮卖团长(' + helperList.length + ')'" name="helper" />
                    <el-tab-pane :label="'供货团长(' + supplierList.length + ')'" name="supplier" />
                </el-tabs>

                <div class="owner-actions">
                    <el-button type="primary" plain @click="openAudit">待审核帮卖团长({{ pendingList.length }})</el-button>
                    <el-button @click="openCommission">
                        {{ recommendRate ? '推荐赚佣金比例：' + recommendRate + '%' : '未设置推荐赚佣金比例' }}
                    </el-button>
                    <el-button @click="openRank">设置帮卖龙虎榜</el-button>
                    <el-button @click="openExclusive">专属佣金管理</el-button>
                </div>

                <div class="owner-filter-box">
                    <div class="owner-filter-row">
                        <div class="f-item">
                            <span class="f-label">时间</span>
                            <el-select v-model="filters.timeRange" style="width: 150px">
                                <el-option v-for="t in timeOptions" :key="t" :label="t" :value="t" />
                            </el-select>
                        </div>
                        <div class="f-item">
                            <span class="f-label">排序</span>
                            <el-select v-model="filters.sortBy" style="width: 165px">
                                <el-option v-for="s in sortOptions" :key="s" :label="s" :value="s" />
                            </el-select>
                        </div>
                        <div class="f-item">
                            <span class="f-label">帮卖团长昵称</span>
                            <el-input v-model="filters.nickname" placeholder="请输入帮卖团长昵称" clearable style="width: 165px" />
                        </div>
                        <div class="f-item">
                            <span class="f-label">分层</span>
                            <el-select v-model="filters.tier" style="width: 120px">
                                <el-option label="全部" value="全部" />
                                <el-option v-for="tier in tierOptions" :key="tier" :label="tier" :value="tier" />
                            </el-select>
                        </div>
                        <div class="f-item">
                            <span class="f-label">帮卖金额</span>
                            <el-input v-model="filters.minAmount" placeholder="最小金额" style="width: 82px" />
                            <span class="dash">-</span>
                            <el-input v-model="filters.maxAmount" placeholder="最大金额" style="width: 82px" />
                        </div>
                    </div>
                    <div class="owner-filter-btns">
                        <el-button type="primary" :loading="loading" @click="searchList">查询</el-button>
                        <el-button @click="resetFilters">重置</el-button>
                    </div>
                </div>
            </div>

            <div class="dtt-card">
                <el-table v-loading="loading" :data="pagedList" border style="width: 100%" empty-text="暂无数据">
                    <el-table-column prop="account" label="账号" min-width="90" />
                    <el-table-column prop="memberCount" label="成员数量" width="90" />
                    <el-table-column prop="totalHelp" label="总帮卖" width="85" />
                    <el-table-column prop="recentHelp" label="近30天帮卖金额" width="132" />
                    <el-table-column prop="recentRefund" label="近30天帮卖退款金额" width="162" />
                    <el-table-column prop="groupTimes" label="开团次数" width="86" />
                    <el-table-column prop="recommendCount" label="推荐团长数" width="100" />
                    <el-table-column prop="exclusiveRate" label="团长专属佣金" width="110" />
                    <el-table-column prop="lastGroup" label="最近开团" width="86" />
                    <el-table-column prop="lastView" label="最近浏览" width="86" />
                    <el-table-column label="操作" width="70" align="center" />
                </el-table>

                <div class="ktt-pagination-bar">
                    <span class="ktt-page-text">共有 {{ filteredList.length }} 条</span>
                    <span class="ktt-page-text">每页</span>
                    <el-select v-model="pageSize" size="small" style="width: 68px" @change="page = 1">
                        <el-option v-for="s in [10, 20, 50]" :key="s" :label="String(s)" :value="s" />
                    </el-select>
                    <span class="ktt-page-text">条</span>
                    <el-pagination
                        v-model:current-page="page"
                        :page-size="pageSize"
                        layout="prev, pager, next"
                        :total="filteredList.length"
                    />
                </div>
            </div>
        </template>

        <template v-else>
            <div class="dtt-card">
                <div class="sub-breadcrumb">
                    <el-button link @click="exclusiveMode = false">我的团长</el-button>
                    <span>&gt;</span>
                    <span class="current">专属佣金设置</span>
                </div>
                <div class="exclusive-filter-row">
                    <div class="f-item">
                        <span class="f-label">排序</span>
                        <el-select v-model="exclusiveSort" placeholder="请选择排序方式" style="width: 190px">
                            <el-option label="帮卖金额降序" value="帮卖金额降序" />
                            <el-option label="帮卖金额升序" value="帮卖金额升序" />
                        </el-select>
                    </div>
                    <div class="f-item">
                        <span class="f-label">筛选分组</span>
                        <el-select v-model="exclusiveGroup" style="width: 180px">
                            <el-option label="全部" value="全部" />
                            <el-option v-for="g in groupOptions" :key="g.id" :label="g.name" :value="String(g.id)" />
                        </el-select>
                    </div>
                    <el-button type="primary" :loading="loading" @click="searchExclusive">查询</el-button>
                    <el-button @click="resetExclusive">重置</el-button>
                </div>
            </div>

            <div class="dtt-card">
                <div class="exclusive-toolbar">
                    <el-button type="primary" @click="openExclusiveBatch">批量设置佣金</el-button>
                    <el-input v-model="exclusiveRateDraft" placeholder="专属佣金比例" style="width: 160px">
                        <template #append>%</template>
                    </el-input>
                </div>
                <el-table
                    v-loading="loading"
                    :data="pagedExclusiveList"
                    border
                    style="width: 100%"
                    empty-text="暂无数据"
                    @selection-change="onExclusiveSelection"
                >
                    <el-table-column type="selection" width="48" />
                    <el-table-column prop="account" label="账号" min-width="150" />
                    <el-table-column prop="memberCount" label="成员数量" width="140" />
                    <el-table-column prop="totalHelp" label="总帮卖" width="140" />
                    <el-table-column prop="exclusiveGrant" label="专属佣金发放" min-width="160" />
                    <el-table-column prop="exclusiveRate" label="团长专属佣金" min-width="160" />
                </el-table>
                <div class="ktt-pagination-bar">
                    <span class="ktt-page-text">共有 {{ exclusiveFilteredList.length }} 条</span>
                    <span class="ktt-page-text">每页</span>
                    <el-select v-model="exclusivePageSize" size="small" style="width: 68px" @change="exclusivePage = 1">
                        <el-option v-for="s in [10, 20, 50]" :key="s" :label="String(s)" :value="s" />
                    </el-select>
                    <span class="ktt-page-text">条</span>
                    <el-pagination
                        v-model:current-page="exclusivePage"
                        :page-size="exclusivePageSize"
                        layout="prev, pager, next"
                        :total="exclusiveFilteredList.length"
                    />
                </div>
            </div>

            <div class="exclusive-save-bar sticky-bottom-bar">
                <el-button type="primary" :loading="saving" @click="saveExclusive">保存设置</el-button>
            </div>
        </template>

        <el-dialog v-model="auditVisible" :title="'待审核帮卖团长(' + pendingList.length + ')'" width="720px">
            <el-table v-loading="loading" :data="pagedPendingList" border style="width: 100%" empty-text="暂无数据">
                <el-table-column label="头像" width="80">
                    <template #default="{ row }">{{ String(row.account || '').slice(0, 1) }}</template>
                </el-table-column>
                <el-table-column prop="account" label="昵称" width="140" />
                <el-table-column prop="memberCount" label="成员" width="80" />
                <el-table-column prop="groupTimes" label="开团数" width="85" />
                <el-table-column prop="referrer" label="推荐人" width="100" />
                <el-table-column label="操作" min-width="140">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="auditPending(row, 'approve')">通过</el-button>
                        <el-button link type="danger" @click="auditPending(row, 'reject')">拒绝</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="ktt-pagination-bar">
                <span class="ktt-page-text">共有 {{ pendingList.length }} 条</span>
                <span class="ktt-page-text">每页</span>
                <el-select v-model="auditPageSize" size="small" style="width: 68px" @change="auditPage = 1">
                    <el-option v-for="s in [10, 20, 50]" :key="s" :label="String(s)" :value="s" />
                </el-select>
                <span class="ktt-page-text">条</span>
            </div>
        </el-dialog>

        <el-dialog v-model="commissionVisible" title="设置推荐佣金比例" width="560px">
            <div class="info-tip-box">
                推荐佣金比例≥1%时，更有机会出现在推荐人的批量推荐池里哦，推荐佣金越高关注度越高哦~
            </div>
            <el-input v-model="commissionDraft" placeholder="输入佣金比例，最高10%" style="width: 240px; margin-bottom: 10px">
                <template #append>%</template>
            </el-input>
            <div class="quick-pills">
                <button type="button" class="quick-pill" @click="commissionDraft = '3'">3%（更多曝光）</button>
                <button type="button" class="quick-pill" @click="commissionDraft = '1'">1%（基础门槛）</button>
            </div>
            <div class="rule-block">
                <div class="rule-title">一、推荐规则</div>
                <div>1. 推荐人邀请新团长加入成为你的帮卖团长</div>
                <div>2. 新团长开团卖货</div>
                <div>3. 你发放推荐佣金给推荐人</div>
                <div class="rule-title" style="margin-top: 10px">二、推荐佣金计算</div>
                <div>推荐佣金 = 新团长帮卖金额 * 推荐佣金比例</div>
                <div class="rule-muted">例：推荐人A邀请新团长B加入成为你的帮卖团长，B作为你的帮卖团长卖货共2000元，若你设置的推荐佣金比例为2%，则你需要给推荐人A发放40元的推荐佣金。</div>
                <div class="rule-muted">注：当推荐人成功推荐新团长成为你的帮卖团长后，以推荐生效时间为起点，你需要按照推荐生效时的推荐佣金比例发放365天推荐佣金给到推荐人，有效期内不受佣金比例调整影响，不受供货-帮卖关系调整影响，保护期外则以实时三方关系的推荐佣金比例发放推荐佣金给到推荐人。</div>
            </div>
            <template #footer>
                <el-button type="primary" :loading="saving" @click="saveCommission">保存</el-button>
                <el-button @click="commissionVisible = false">取消</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="rankVisible" title="设置帮卖龙虎榜" width="580px" class="rank-dialog">
            <div class="info-tip-box">
                帮卖龙虎榜是一种帮卖奖励，可在设定周期内设置帮卖团长的可领取奖励的帮卖金额，从而激励帮卖团长更积极帮卖。
            </div>
            <el-form :model="rankForm" label-width="130px" class="rank-form">
                <el-form-item label="设置龙虎榜类型" required>
                    <el-radio-group v-model="rankForm.type">
                        <el-radio value="周期通用">周期通用</el-radio>
                        <el-radio value="单个团购">单个团购</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="统计时间" required>
                    <el-date-picker
                        v-model="rankForm.dateRange"
                        type="daterange"
                        range-separator="~"
                        start-placeholder="开始时间"
                        end-placeholder="结束时间"
                        value-format="YYYY-MM-DD"
                        style="width: 100%"
                    />
                </el-form-item>
                <el-form-item label="奖励设置" required>
                    <div style="width: 100%">
                        <el-radio-group v-model="rankForm.rewardType" style="margin-bottom: 8px">
                            <el-radio value="其他奖励">其他奖励</el-radio>
                            <el-radio value="选择金额">选择金额</el-radio>
                        </el-radio-group>
                        <div class="tier-box">
                            <div class="tier-head">在统计时间内帮卖金额</div>
                            <div v-for="(tier, idx) in rankForm.tiers" :key="idx" class="tier-row">
                                <span>满</span>
                                <el-input v-model="tier.threshold" placeholder="请输入" style="width: 140px">
                                    <template #append>元</template>
                                </el-input>
                                <span>得</span>
                                <el-input v-model="tier.prize" placeholder="请输入奖品名称" style="flex: 1" />
                            </div>
                            <el-button size="small" @click="rankForm.tiers.push({ threshold: '', prize: '' })">+ 添加阶梯奖励</el-button>
                            <div class="tier-tip">阶梯式奖励请按照金额由少到多、奖励由小到大进行设置</div>
                        </div>
                    </div>
                </el-form-item>
                <el-form-item label="领奖微信" required>
                    <el-input v-model="rankForm.wechat" placeholder="请输入微信号或同号手机" />
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="rank-footer">
                    <el-button link type="primary" @click="showRankHistory">查看历史龙虎榜</el-button>
                    <el-button type="primary" :loading="saving" @click="saveRank">确定</el-button>
                    <el-button @click="rankVisible = false">取消</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
    auditSupplyCaptain,
    batchExclusiveCommission,
    createResellLeaderboard,
    fetchAllSupplyCaptains,
    fetchResellLeaderboards,
    fetchResellRelations,
    fetchSupplyCaptainSettings,
    fetchSupplyGroups,
    updateResellLeaderboard,
    updateSupplyCaptainSettings
} from '@/api/dtt/realApi'
import { fenToYuan, fenToYuanText, yuanToFen } from '@/api/dtt/money'

interface OwnerRow {
    id: number
    relationId: number
    account: string
    memberCount: number
    totalHelp: string
    totalHelpYuan: number
    recentHelp: string
    recentRefund: string
    groupTimes: number
    recommendCount: number
    exclusiveRate: string
    exclusiveRateBp: number
    exclusiveFen: number
    exclusiveGrant: string
    lastGroup: string
    lastView: string
    lastGroupAt: string
    createdAt: string
    tier: string
    groupId: number
    groupName: string
    referrer: string
    auditStatus: string
}

const timeOptions = ['近30天', '全部', '前日', '昨日', '上周', '本周', '上月', '本月']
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

const activeTab = ref('helper')
const exclusiveMode = ref(false)
const exclusiveSort = ref('')
const exclusiveGroup = ref('全部')
const page = ref(1)
const pageSize = ref(10)
const auditPage = ref(1)
const auditPageSize = ref(10)
const exclusivePage = ref(1)
const exclusivePageSize = ref(10)
const loading = ref(false)
const saving = ref(false)
const pageError = ref('')

const helperList = ref<OwnerRow[]>([])
const supplierList = ref<OwnerRow[]>([])
const pendingList = ref<OwnerRow[]>([])
const groupOptions = ref<{ id: number; name: string }[]>([])
const selectedExclusive = ref<OwnerRow[]>([])
const exclusiveRateDraft = ref('')

const filters = reactive({
    timeRange: '近30天',
    sortBy: '帮卖金额降序',
    nickname: '',
    tier: '全部',
    minAmount: '',
    maxAmount: ''
})
const appliedFilters = reactive({ ...filters })

const auditVisible = ref(false)
const commissionVisible = ref(false)
const recommendRate = ref('')
const commissionDraft = ref('')

const rankVisible = ref(false)
const rankForm = reactive({
    type: '周期通用',
    dateRange: [] as string[],
    rewardType: '其他奖励',
    tiers: [{ threshold: '', prize: '' }],
    wechat: ''
})

function errorMessage(err: unknown, fallback: string): string {
    return err instanceof Error && err.message ? err.message : fallback
}

function bpToPercent(bp: unknown): string {
    const n = Number(bp || 0)
    if (!n) return '未设置'
    return (n / 100).toFixed(n % 100 === 0 ? 0 : 2) + '%'
}

function shortDate(value: unknown): string {
    const text = String(value || '')
    return text ? text.slice(0, 10) : '--'
}

function mapRelation(row: Record<string, any>, asSupplier = false): OwnerRow {
    const rateBp = Number(row.exclusive_commission_rate_bp || 0)
    const fen = Number(row.exclusive_commission_fen || 0)
    const totalFen = Number(row.net_resell_gmv_fen ?? row.gross_resell_gmv_fen ?? 0)
    return {
        id: Number(asSupplier ? row.supply_captain_id : row.resell_captain_id || 0),
        relationId: Number(row.id || 0),
        account: String(
            asSupplier
                ? row.supply_captain_nickname || `供货团长 #${row.supply_captain_id}`
                : row.resell_captain_nickname || `帮卖团长 #${row.resell_captain_id}`
        ),
        memberCount: Number(row.member_count || 0),
        totalHelp: fenToYuanText(totalFen),
        totalHelpYuan: fenToYuan(totalFen),
        recentHelp: fenToYuanText(row.recent_help_fen || 0),
        recentRefund: fenToYuanText(row.recent_refund_fen || row.resell_refund_fen || 0),
        groupTimes: Number(row.group_times || 0),
        recommendCount: Number(row.recommend_count || 0),
        exclusiveRate: bpToPercent(rateBp),
        exclusiveRateBp: rateBp,
        exclusiveFen: fen,
        exclusiveGrant: fen ? `¥${fenToYuanText(fen)}` : '未发放',
        lastGroup: shortDate(row.last_group_at),
        lastView: '--',
        lastGroupAt: String(row.last_group_at || ''),
        createdAt: String(row.created_at || ''),
        tier: String(row.ops_segment || ''),
        groupId: Number(row.group_id || 0),
        groupName: String(row.group_name || ''),
        referrer: row.referrer_captain_id ? String(row.referrer_captain_id) : '--',
        auditStatus: String(row.audit_status || '')
    }
}

function inTimeRange(row: OwnerRow, range: string): boolean {
    if (!range || range === '全部') return true
    const stamp = row.lastGroupAt || row.createdAt
    if (!stamp) return true
    const time = new Date(stamp.replace(' ', 'T')).getTime()
    if (!Number.isFinite(time)) return true
    const now = new Date()
    const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
    const today = startOfDay(now)
    const day = 24 * 60 * 60 * 1000
    if (range === '近30天') return time >= today - 30 * day
    if (range === '前日') return time >= today - 2 * day && time < today - day
    if (range === '昨日') return time >= today - day && time < today
    if (range === '本周') {
        const weekday = now.getDay() || 7
        return time >= today - (weekday - 1) * day
    }
    if (range === '上周') {
        const weekday = now.getDay() || 7
        const thisWeek = today - (weekday - 1) * day
        return time >= thisWeek - 7 * day && time < thisWeek
    }
    if (range === '本月') return time >= new Date(now.getFullYear(), now.getMonth(), 1).getTime()
    if (range === '上月') {
        const start = new Date(now.getFullYear(), now.getMonth() - 1, 1).getTime()
        const end = new Date(now.getFullYear(), now.getMonth(), 1).getTime()
        return time >= start && time < end
    }
    return true
}

function sortRows(rows: OwnerRow[], sortBy: string): OwnerRow[] {
    const next = [...rows]
    next.sort((a, b) => {
        if (sortBy === '帮卖金额升序') return a.totalHelpYuan - b.totalHelpYuan
        if (sortBy === '帮卖金额降序') return b.totalHelpYuan - a.totalHelpYuan
        if (sortBy === '成员数升序') return a.memberCount - b.memberCount
        if (sortBy === '成员数降序') return b.memberCount - a.memberCount
        if (sortBy === '开帮卖团时间升序') return String(a.createdAt).localeCompare(String(b.createdAt))
        if (sortBy === '开帮卖团时间降序') return String(b.createdAt).localeCompare(String(a.createdAt))
        if (sortBy === '访问帮卖团时间升序') return String(a.lastGroupAt).localeCompare(String(b.lastGroupAt))
        if (sortBy === '访问帮卖团时间降序') return String(b.lastGroupAt).localeCompare(String(a.lastGroupAt))
        return 0
    })
    return next
}

const sourceList = computed(() => (activeTab.value === 'helper' ? helperList.value : supplierList.value))

const filteredList = computed(() => {
    const kw = appliedFilters.nickname.trim().toLowerCase()
    const min = appliedFilters.minAmount === '' ? null : Number(appliedFilters.minAmount)
    const max = appliedFilters.maxAmount === '' ? null : Number(appliedFilters.maxAmount)
    const rows = sourceList.value.filter((row) => {
        if (kw && !row.account.toLowerCase().includes(kw)) return false
        if (appliedFilters.tier !== '全部' && row.tier !== appliedFilters.tier) return false
        if (min !== null && Number.isFinite(min) && row.totalHelpYuan < min) return false
        if (max !== null && Number.isFinite(max) && row.totalHelpYuan > max) return false
        if (!inTimeRange(row, appliedFilters.timeRange)) return false
        return true
    })
    return sortRows(rows, appliedFilters.sortBy)
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

const pagedPendingList = computed(() => {
    const start = (auditPage.value - 1) * auditPageSize.value
    return pendingList.value.slice(start, start + auditPageSize.value)
})

const exclusiveFilteredList = computed(() => {
    let rows = helperList.value.filter((row) => exclusiveGroup.value === '全部' || String(row.groupId) === exclusiveGroup.value)
    if (exclusiveSort.value === '帮卖金额升序') rows = sortRows(rows, '帮卖金额升序')
    if (exclusiveSort.value === '帮卖金额降序') rows = sortRows(rows, '帮卖金额降序')
    return rows
})

const pagedExclusiveList = computed(() => {
    const start = (exclusivePage.value - 1) * exclusivePageSize.value
    return exclusiveFilteredList.value.slice(start, start + exclusivePageSize.value)
})

const tierOptions = computed(() => {
    return [...new Set(helperList.value.map((row) => row.tier).filter(Boolean))]
})

async function loadAll() {
    loading.value = true
    pageError.value = ''
    try {
        const [relations, asResell] = await Promise.all([fetchAllSupplyCaptains(), fetchResellRelations()])
        helperList.value = relations.filter((row) => String(row.audit_status) === 'approved').map((row) => mapRelation(row))
        pendingList.value = relations.filter((row) => String(row.audit_status) === 'pending').map((row) => mapRelation(row))
        const supplyRows = Array.isArray(asResell?.as_resell) ? asResell.as_resell : []
        supplierList.value = supplyRows
            .filter((row) => String(row.audit_status || 'approved') === 'approved')
            .map((row) => mapRelation(row, true))
        try {
            const settings = await fetchSupplyCaptainSettings()
            const rateBp = Number(settings?.referral_rate_bp || 0)
            recommendRate.value = Number(settings?.referral_enabled) && rateBp > 0 ? String(rateBp / 100) : ''
            commissionDraft.value = recommendRate.value
        } catch (err) {
            recommendRate.value = ''
            ElMessage.error(errorMessage(err, '推荐佣金设置加载失败'))
        }
        try {
            const groups = await fetchSupplyGroups()
            groupOptions.value = (groups.list || []).map((g) => ({ id: Number(g.id), name: String(g.name || g.id) }))
        } catch {
            groupOptions.value = []
        }
    } catch (err) {
        helperList.value = []
        supplierList.value = []
        pendingList.value = []
        pageError.value = errorMessage(err, '帮卖团长列表加载失败')
        ElMessage.error(pageError.value)
    } finally {
        loading.value = false
    }
}

function onTabChange() {
    page.value = 1
}

function searchList() {
    Object.assign(appliedFilters, { ...filters })
    page.value = 1
    void loadAll()
}

function resetFilters() {
    filters.timeRange = '近30天'
    filters.sortBy = '帮卖金额降序'
    filters.nickname = ''
    filters.tier = '全部'
    filters.minAmount = ''
    filters.maxAmount = ''
    Object.assign(appliedFilters, { ...filters })
    page.value = 1
    void loadAll()
}

function openAudit() {
    auditPage.value = 1
    auditVisible.value = true
}

function openCommission() {
    commissionDraft.value = recommendRate.value
    commissionVisible.value = true
}

function openRank() {
    rankVisible.value = true
}

function openExclusive() {
    exclusiveMode.value = true
    exclusivePage.value = 1
}

function searchExclusive() {
    exclusivePage.value = 1
    void loadAll()
}

function resetExclusive() {
    exclusiveSort.value = ''
    exclusiveGroup.value = '全部'
    exclusivePage.value = 1
    void loadAll()
}

function onExclusiveSelection(rows: OwnerRow[]) {
    selectedExclusive.value = rows
}

function openExclusiveBatch() {
    if (!selectedExclusive.value.length) {
        ElMessage.error('请先选择需要设置专属佣金的团长')
        return
    }
    ElMessage.info('请填写专属佣金比例后点击保存设置')
}

async function auditPending(row: OwnerRow, action: 'approve' | 'reject') {
    try {
        await auditSupplyCaptain(row.relationId, action)
        ElMessage.success(action === 'approve' ? '已通过该帮卖团长' : '已拒绝该帮卖团长')
        await loadAll()
    } catch (err) {
        ElMessage.error(errorMessage(err, '审核失败'))
    }
}

async function saveCommission() {
    const num = Number(commissionDraft.value)
    if (Number.isNaN(num) || num < 0 || num > 10) {
        ElMessage.warning('请输入 0~10 之间的佣金比例')
        return
    }
    saving.value = true
    try {
        const saved = await updateSupplyCaptainSettings({
            referral_enabled: num > 0 ? 1 : 0,
            referral_rate_bp: Math.round(num * 100)
        })
        const rateBp = Number(saved?.referral_rate_bp || 0)
        recommendRate.value = Number(saved?.referral_enabled) && rateBp > 0 ? String(rateBp / 100) : ''
        commissionVisible.value = false
        ElMessage.success('推荐佣金比例已保存')
    } catch (err) {
        ElMessage.error(errorMessage(err, '推荐佣金比例保存失败'))
    } finally {
        saving.value = false
    }
}

async function saveRank() {
    if (rankForm.type === '单个团购') {
        ElMessage.error('单个团购龙虎榜没有可用的真实接口，保存失败')
        return
    }
    if (!rankForm.dateRange?.[0] || !rankForm.dateRange?.[1]) {
        ElMessage.warning('请选择统计时间')
        return
    }
    if (!rankForm.wechat.trim()) {
        ElMessage.warning('请填写领奖微信')
        return
    }
    const tiers = rankForm.tiers
        .filter((tier) => tier.threshold !== '' || tier.prize !== '')
        .map((tier, idx) => ({
            tier_no: idx + 1,
            threshold_amount_fen: yuanToFen(tier.threshold),
            reward_desc: rankForm.rewardType === '其他奖励' ? tier.prize.trim() : '',
            reward_amount_fen: rankForm.rewardType === '选择金额' ? yuanToFen(tier.prize) : 0
        }))
    if (!tiers.length) {
        ElMessage.warning('请至少填写一级阶梯奖励')
        return
    }
    saving.value = true
    try {
        const payload = {
            title: `帮卖龙虎榜 ${rankForm.dateRange[0]}~${rankForm.dateRange[1]}`,
            start_at: `${rankForm.dateRange[0]} 00:00:00`,
            end_at: `${rankForm.dateRange[1]} 23:59:59`,
            reward_wechat_id: rankForm.wechat.trim(),
            tiers
        }
        const history = await fetchResellLeaderboards()
        const active = (history.list || []).find((item) => String(item.status) === 'active')
        if (active?.id) {
            await updateResellLeaderboard(Number(active.id), payload)
        } else {
            await createResellLeaderboard(payload)
        }
        rankVisible.value = false
        ElMessage.success('帮卖龙虎榜设置已保存')
    } catch (err) {
        ElMessage.error(errorMessage(err, '帮卖龙虎榜保存失败'))
    } finally {
        saving.value = false
    }
}

async function showRankHistory() {
    try {
        const history = await fetchResellLeaderboards()
        const list = history.list || []
        if (!list.length) {
            ElMessage.info('暂无历史龙虎榜记录')
            return
        }
        await ElMessageBox.alert(
            list.map((item) => `${item.title || '龙虎榜'}（${item.status || ''}）`).join('\n'),
            '历史龙虎榜',
            { confirmButtonText: '关闭' }
        )
    } catch (err) {
        ElMessage.error(errorMessage(err, '历史龙虎榜加载失败'))
    }
}

async function saveExclusive() {
    if (!selectedExclusive.value.length) {
        ElMessage.error('请先选择需要设置专属佣金的团长，保存失败')
        return
    }
    const rateText = exclusiveRateDraft.value.trim()
    const rate = Number(rateText)
    if (!rateText || Number.isNaN(rate) || rate < 0 || rate > 100) {
        ElMessage.error('请输入 0~100 之间的专属佣金比例，保存失败')
        return
    }
    saving.value = true
    try {
        await batchExclusiveCommission({
            relation_ids: selectedExclusive.value.map((row) => row.relationId),
            exclusive_commission_rate_bp: Math.round(rate * 100),
            exclusive_commission_fen: 0
        })
        ElMessage.success('专属佣金设置已保存')
        exclusiveMode.value = false
        await loadAll()
    } catch (err) {
        ElMessage.error(errorMessage(err, '专属佣金保存失败'))
    } finally {
        saving.value = false
    }
}

onMounted(() => {
    Object.assign(appliedFilters, { ...filters })
    void loadAll()
})
</script>

<style scoped lang="scss">
.owner-tabs {
    :deep(.el-tabs__header) {
        margin-bottom: 12px;
    }
}
.owner-actions {
    display: flex;
    gap: 10px;
    margin-bottom: 14px;
}
.owner-filter-box {
    background: #f8f9fb;
    border-radius: 4px;
    padding: 14px 16px;
}
.owner-filter-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px 18px;
}
.f-item {
    display: flex;
    align-items: center;
    gap: 8px;
}
.f-label {
    font-size: 13px;
    color: #303133;
    white-space: nowrap;
}
.dash {
    color: #c0c4cc;
}
.owner-filter-btns {
    margin-top: 12px;
    padding-left: 36px;
    display: flex;
    gap: 10px;
}
.sub-breadcrumb {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: #909399;
    margin-bottom: 14px;
    .current {
        color: #303133;
        font-weight: 500;
    }
}
.exclusive-filter-row,
.exclusive-toolbar {
    display: flex;
    align-items: center;
    gap: 16px;
}
.exclusive-toolbar {
    margin-bottom: 14px;
}
.exclusive-save-bar {
    display: flex;
    justify-content: center;
    padding: 12px 0;
}
.rank-form :deep(.el-form-item__label) {
    white-space: nowrap;
}
.sticky-bottom-bar {
    position: fixed;
    left: var(--dtt-sidebar-width, 220px);
    right: 0;
    bottom: 0;
    z-index: 90;
    background: #fff;
    border-top: 1px solid #ebeef5;
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
    padding: 12px 24px;
}
.info-tip-box {
    background: #ecf5ff;
    border: 1px solid #d9ecff;
    color: #303133;
    padding: 10px 12px;
    border-radius: 4px;
    font-size: 12px;
    line-height: 1.6;
    margin-bottom: 14px;
}
.quick-pills {
    display: flex;
    gap: 10px;
    margin-bottom: 14px;
}
.quick-pill {
    padding: 4px 10px;
    border-radius: 3px;
    border: none;
    background: #fff3e6;
    color: #e67e22;
    font-size: 12px;
    cursor: pointer;
}
.rule-block {
    font-size: 12px;
    line-height: 1.8;
    color: #303133;
}
.rule-title {
    font-weight: 600;
    margin-bottom: 4px;
}
.rule-muted {
    color: #909399;
    margin-top: 6px;
}
.tier-box {
    background: #f8f9fb;
    border-radius: 4px;
    padding: 12px;
}
.tier-head {
    font-size: 12px;
    color: #303133;
    margin-bottom: 8px;
}
.tier-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
}
.tier-tip {
    margin-top: 8px;
    font-size: 12px;
    color: #909399;
}
.rank-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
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
