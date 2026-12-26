<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-alert
                v-if="pageError"
                type="error"
                :title="pageError"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />
            <el-tabs v-model="activeTab" class="member-tabs" @tab-change="page = 1">
                <el-tab-pane :label="'全部(' + members.length + ')'" name="all" />
                <el-tab-pane :label="'已订阅(' + subscribedCount + ')'" name="subscribed" />
                <el-tab-pane :label="'管理员(' + adminCount + ')'" name="admin" />
                <el-tab-pane :label="'屏蔽(' + blockedCount + ')'" name="blocked" />
            </el-tabs>

            <div class="filter-row-1">
                <div class="filter-item">
                    <span class="filter-label">微信昵称/备注:</span>
                    <el-input v-model="filters.keyword" placeholder="搜一搜微信昵称/备注" clearable style="width: 240px">
                        <template #append>
                            <el-button @click="searchMembers">查询</el-button>
                        </template>
                    </el-input>
                </div>
                <div class="filter-item">
                    <span class="filter-label">选择日期:</span>
                    <el-select v-model="filters.datePreset" style="width: 140px">
                        <el-option v-for="d in datePresets" :key="d" :label="d" :value="d" />
                    </el-select>
                    <el-date-picker
                        v-model="filters.dateRange"
                        type="daterange"
                        range-separator="~"
                        start-placeholder="开始时间"
                        end-placeholder="结束时间"
                        value-format="YYYY-MM-DD"
                        style="width: 240px"
                    />
                </div>
            </div>

            <div class="filter-row-2">
                <div class="filter-item">
                    <span class="filter-label">跟团次数:</span>
                    <el-input v-model="filters.minGroups" placeholder="最低次数" style="width: 90px" />
                    <span class="dash">-</span>
                    <el-input v-model="filters.maxGroups" placeholder="最高次数" style="width: 90px" />
                </div>
                <div class="filter-item">
                    <span class="filter-label">消费总额:</span>
                    <el-input v-model="filters.minSpend" placeholder="最低总额" style="width: 90px" />
                    <span class="dash">-</span>
                    <el-input v-model="filters.maxSpend" placeholder="最高总额" style="width: 90px" />
                </div>
                <div class="filter-item">
                    <span class="filter-label">带来人数:</span>
                    <el-input v-model="filters.minBring" placeholder="最低人数" style="width: 90px" />
                    <span class="dash">-</span>
                    <el-input v-model="filters.maxBring" placeholder="最高人数" style="width: 90px" />
                </div>
                <el-button type="primary" @click="searchMembers">查询</el-button>
                <el-button @click="resetFilters">重置</el-button>
            </div>

            <div class="legend-row">
                <span class="legend-item"><span class="role-badge owner">团</span> 团长</span>
                <span class="legend-item"><span class="role-badge admin">管</span> 管理员</span>
                <span class="legend-item"><span class="role-badge helper">帮</span> 帮卖团长</span>
                <span class="legend-item"><span class="role-badge sub">订</span> 已订阅</span>
                <span class="legend-item"><span class="role-badge quit">退</span> 已退社群</span>
            </div>

            <el-table v-loading="loading" :data="pagedMembers" border style="width: 100%" empty-text="暂无数据">
                <el-table-column label="账号信息" min-width="118">
                    <template #default="{ row }">
                        <div class="account-cell">
                            <div class="avatar-box">{{ row.nickname.slice(0, 1) }}</div>
                            <div>
                                <div class="nick-line">
                                    <span>{{ row.nickname }}</span>
                                    <span v-if="row.isOwner" class="role-badge owner">团</span>
                                    <span v-if="row.isAdmin" class="role-badge admin">管</span>
                                    <span v-if="row.isHelper" class="role-badge helper">帮</span>
                                    <span v-if="row.subscribed" class="role-badge sub">订</span>
                                </div>
                                <div v-if="row.remark" class="remark-sub">备注：{{ row.remark }}</div>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="spend" label="消费总额" sortable min-width="96">
                    <template #default="{ row }">¥{{ row.spend.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="refund" label="退款金额" width="78">
                    <template #default="{ row }">¥{{ row.refund.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="groupCount" label="跟团次数" sortable min-width="96" />
                <el-table-column prop="viewCount" label="浏览次数" sortable min-width="96" />
                <el-table-column prop="bringCount" label="带来人数" sortable min-width="96" />
                <el-table-column prop="lastView" label="最近浏览" sortable min-width="108">
                    <template #default="{ row }">
                        <div>{{ row.lastViewTime }}</div>
                        <div class="sub-muted">{{ row.lastViewTitle }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="points" label="可用积分" width="76" />
                <el-table-column width="90">
                    <template #header>
                        <span class="th-tip">
                            客户类型
                            <el-tooltip content="根据近期下单频次与金额自动划分" placement="top">
                                <span class="help-mark">?</span>
                            </el-tooltip>
                        </span>
                    </template>
                    <template #default="{ row }">{{ row.customerType }}</template>
                </el-table-column>
                <el-table-column label="操作" width="162">
                    <template #default="{ row }">
                        <div v-if="row.isOwner" class="owner-ops">
                            <el-button link type="primary" @click="goDetail(row)">查看详情</el-button>
                            <el-popover
                                :visible="remarkOpenId === row.id"
                                placement="top"
                                :width="260"
                                trigger="click"
                            >
                                <template #reference>
                                    <el-button link type="primary" @click="openRemark(row)">备注</el-button>
                                </template>
                                <div class="remark-pop">
                                    <el-input v-model="remarkDraft" placeholder="请填写备注" size="small" />
                                    <div class="remark-pop-actions">
                                        <el-button size="small" @click="remarkOpenId = ''">取消</el-button>
                                        <el-button size="small" type="primary" @click="saveRemark(row)">确定</el-button>
                                    </div>
                                </div>
                            </el-popover>
                        </div>
                        <div v-else class="member-ops-grid">
                            <el-button link type="primary" @click="goDetail(row)">查看详情</el-button>
                            <el-popover
                                :visible="remarkOpenId === row.id"
                                placement="top"
                                :width="260"
                                trigger="click"
                            >
                                <template #reference>
                                    <el-button link type="primary" @click="openRemark(row)">备注</el-button>
                                </template>
                                <div class="remark-pop">
                                    <el-input v-model="remarkDraft" placeholder="请填写备注" size="small" />
                                    <div class="remark-pop-actions">
                                        <el-button size="small" @click="remarkOpenId = ''">取消</el-button>
                                        <el-button size="small" type="primary" @click="saveRemark(row)">确定</el-button>
                                    </div>
                                </div>
                            </el-popover>
                            <el-button link type="primary" @click="openCoupon(row)">发优惠券</el-button>
                            <el-button link type="primary" @click="toggleHelper(row)">{{ row.isHelper ? '取消帮卖团长' : '设为帮卖团长' }}</el-button>
                            <el-button link type="primary" @click="toggleBlock(row)">{{ row.blocked ? '取消屏蔽' : '屏蔽' }}</el-button>
                            <el-button link type="primary" @click="toggleAdmin(row)">{{ row.isAdmin ? '取消管理员' : '设为管理员' }}</el-button>
                        </div>
                    </template>
                </el-table-column>
            </el-table>

            <div class="ktt-pagination-bar">
                <span class="ktt-page-text">共有 {{ filteredMembers.length }} 条</span>
                <span class="ktt-page-text">每页</span>
                <el-select v-model="pageSize" size="small" style="width: 68px" @change="page = 1">
                    <el-option v-for="s in [10, 20, 50]" :key="s" :label="String(s)" :value="s" />
                </el-select>
                <span class="ktt-page-text">条</span>
            </div>
        </div>

        <el-dialog v-model="couponVisible" width="540px">
            <template #header>
                <span class="coupon-title">发优惠券</span>
                <span class="coupon-sub">(优惠券将直接发给团员，无需领取；优惠券成本由团长承担)</span>
            </template>
            <el-form :model="couponForm" label-width="96px">
                <el-form-item label="优惠券类型">
                    <el-radio-group v-model="couponForm.type">
                        <el-radio value="无门槛优惠券">无门槛优惠券</el-radio>
                        <el-radio value="满减优惠券">满减优惠券</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="单个金额">
                    <el-input v-model="couponForm.amount" placeholder="请输入">
                        <template #append>元</template>
                    </el-input>
                </el-form-item>
                <el-form-item label="有效期">
                    <el-input v-model="couponForm.validDays" placeholder="发送次日0点开始计算">
                        <template #append>天</template>
                    </el-input>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button type="primary" @click="sendCoupon">立即发送</el-button>
                <el-button @click="couponVisible = false">取消</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
    createCaptainAdmin,
    fetchAllMembers,
    fetchCaptainAdmins,
    revokeCaptainAdmin
} from '@/api/dtt/realApi'
import { fenToYuan } from '@/api/dtt/money'
import { getStoredUser } from '@/api/dtt/request'

interface MemberItem {
    id: string
    nickname: string
    remark: string
    isOwner: boolean
    isAdmin: boolean
    isHelper: boolean
    subscribed: boolean
    blocked: boolean
    spend: number
    refund: number
    groupCount: number
    viewCount: number
    bringCount: number
    lastViewTime: string
    lastViewTitle: string
    points: number
    customerType: string
}

const router = useRouter()
const datePresets = ['全部', '本日', '昨日', '本周', '近两周内', '近1个月内', '自定义选择时间']

const activeTab = ref('all')
const page = ref(1)
const pageSize = ref(10)

const filters = reactive({
    keyword: '',
    datePreset: '全部',
    dateRange: [] as string[],
    minGroups: '',
    maxGroups: '',
    minSpend: '',
    maxSpend: '',
    minBring: '',
    maxBring: ''
})

const members = ref<MemberItem[]>([])
const loading = ref(false)
const pageError = ref('')
const adminRecordIds = ref<Record<string, number>>({})

function currentCaptainId(): number {
    const user = getStoredUser<{ id?: number; userId?: number; user_id?: number }>()
    return Number(user?.id || user?.userId || user?.user_id || 0)
}

function failUnsupported(action: string) {
    ElMessage.error(`${action}失败：当前没有可用的真实接口，未做任何修改`)
}

async function loadMembers() {
    loading.value = true
    pageError.value = ''
    try {
        const captainId = currentCaptainId()
        const rows = await fetchAllMembers({ keyword: filters.keyword.trim() || undefined })
        members.value = rows
            .filter((row: any) => !captainId || !row.captain_id || Number(row.captain_id) === captainId)
            .map((row: any) => ({
                id: String(row.id),
                nickname: String(row.nickname || row.real_name || '团员'),
                remark: String(row.remark || ''),
                isOwner: false,
                isAdmin: Number(row.is_admin) === 1,
                isHelper: Number(row.is_helper) === 1,
                subscribed: false,
                blocked: Number(row.blocked) === 1,
                spend: fenToYuan(row.total_spent_fen),
                refund: fenToYuan(row.refund_amount_fen),
                groupCount: Number(row.order_count || 0),
                viewCount: Number(row.visit_count || 0),
                bringCount: 0,
                lastViewTime: String(row.last_visit_at || ''),
                lastViewTitle: String(row.last_order_title || ''),
                points: Number(row.points_balance || 0),
                customerType: Number(row.order_count || 0) > 0 ? '复购客' : '尝鲜客'
            }))
        try {
            const admins = await fetchCaptainAdmins()
            const next: Record<string, number> = {}
            for (const item of admins.list || []) {
                if (String(item.status) === 'active') next[String(item.admin_user_id)] = Number(item.id)
            }
            adminRecordIds.value = next
        } catch {
            adminRecordIds.value = {}
        }
    } catch (err: any) {
        members.value = []
        pageError.value = err?.message || '加载团员失败'
        ElMessage.error(pageError.value)
    } finally {
        loading.value = false
    }
}

function searchMembers() {
    page.value = 1
    void loadMembers()
}

onMounted(() => {
    loadMembers()
})

const subscribedCount = computed(() => members.value.filter(m => m.subscribed).length)
const adminCount = computed(() => members.value.filter(m => m.isAdmin).length)
const blockedCount = computed(() => members.value.filter(m => m.blocked).length)

const filteredMembers = computed(() => {
    const kw = filters.keyword.trim().toLowerCase()
    return members.value.filter(m => {
        if (activeTab.value === 'subscribed' && !m.subscribed) return false
        if (activeTab.value === 'admin' && !m.isAdmin) return false
        if (activeTab.value === 'blocked' && !m.blocked) return false
        if (kw && !m.nickname.toLowerCase().includes(kw) && !m.remark.toLowerCase().includes(kw)) return false
        if (filters.minGroups !== '' && m.groupCount < Number(filters.minGroups)) return false
        if (filters.maxGroups !== '' && m.groupCount > Number(filters.maxGroups)) return false
        if (filters.minSpend !== '' && m.spend < Number(filters.minSpend)) return false
        if (filters.maxSpend !== '' && m.spend > Number(filters.maxSpend)) return false
        if (filters.minBring !== '' && m.bringCount < Number(filters.minBring)) return false
        if (filters.maxBring !== '' && m.bringCount > Number(filters.maxBring)) return false
        return true
    })
})

const pagedMembers = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredMembers.value.slice(start, start + pageSize.value)
})

const remarkOpenId = ref('')
const remarkDraft = ref('')
const couponVisible = ref(false)
const couponTarget = ref<MemberItem | null>(null)
const couponForm = reactive({
    type: '无门槛优惠券',
    amount: '',
    validDays: ''
})

function resetFilters() {
    filters.keyword = ''
    filters.datePreset = '全部'
    filters.dateRange = []
    filters.minGroups = ''
    filters.maxGroups = ''
    filters.minSpend = ''
    filters.maxSpend = ''
    filters.minBring = ''
    filters.maxBring = ''
    page.value = 1
    void loadMembers()
}

function goDetail(row: MemberItem) {
    router.push({ path: '/members/detail', query: { id: row.id, name: row.nickname } })
}

function openRemark(row: MemberItem) {
    remarkOpenId.value = row.id
    remarkDraft.value = row.remark
}

function saveRemark(_row: MemberItem) {
    failUnsupported('保存备注')
}

function openCoupon(row: MemberItem) {
    couponTarget.value = row
    couponForm.type = '无门槛优惠券'
    couponForm.amount = ''
    couponForm.validDays = ''
    couponVisible.value = true
}

function sendCoupon() {
    if (!couponForm.amount || !couponForm.validDays) {
        ElMessage.warning('请填写单个金额和有效期')
        return
    }
    failUnsupported('发送优惠券')
}

function toggleHelper(_row: MemberItem) {
    failUnsupported('设置帮卖团长')
}

async function toggleAdmin(row: MemberItem) {
    try {
        if (row.isAdmin) {
            const adminId = adminRecordIds.value[row.id]
            if (!adminId) {
                ElMessage.error('取消管理员失败：未找到该团员的管理员记录')
                return
            }
            await revokeCaptainAdmin(adminId)
            ElMessage.success('已取消管理员')
        } else {
            await createCaptainAdmin(Number(row.id))
            ElMessage.success('已设为管理员')
        }
        await loadMembers()
    } catch (err: any) {
        ElMessage.error(err?.message || (row.isAdmin ? '取消管理员失败' : '设为管理员失败'))
    }
}

function toggleBlock(_row: MemberItem) {
    failUnsupported('屏蔽团员')
}
</script>

<style scoped lang="scss">
.dtt-page {
    padding-right: 66px; /* 为右侧悬浮「智能助手/通知」栏预留空间 */
}
:deep(.el-table th .cell) {
    white-space: nowrap;
}
.member-tabs {
    :deep(.el-tabs__header) {
        margin-bottom: 14px;
    }
}
.filter-row-1,
.filter-row-2 {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
    gap: 16px;
    margin-bottom: 12px;
}
.filter-item {
    display: flex;
    align-items: center;
    gap: 8px;
}
.filter-label {
    font-size: 13px;
    color: #303133;
    white-space: nowrap;
}
.dash {
    color: #c0c4cc;
}
.legend-row {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 14px;
    margin-bottom: 10px;
    font-size: 12px;
    color: #606266;
}
.legend-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
}
.role-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border-radius: 2px;
    font-size: 11px;
    line-height: 1;
    &.owner {
        background: #fde2e2;
        color: #f56c6c;
    }
    &.admin {
        background: #d9ecff;
        color: #409eff;
    }
    &.helper {
        background: #faecd8;
        color: #e6a23c;
    }
    &.sub {
        background: #e1f3d8;
        color: #67c23a;
    }
    &.quit {
        background: #e9e9eb;
        color: #909399;
    }
}
.account-cell {
    display: flex;
    align-items: center;
    gap: 8px;
}
.avatar-box {
    width: 30px;
    height: 30px;
    border-radius: 4px;
    background: #f0f2f5;
    color: #606266;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 600;
    flex-shrink: 0;
}
.nick-line {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 13px;
    color: #303133;
}
.remark-sub,
.sub-muted {
    font-size: 12px;
    color: #909399;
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
.owner-ops {
    display: flex;
    align-items: center;
    gap: 14px;
}
.member-ops-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 8px;
    :deep(.el-button) {
        justify-content: flex-start;
        margin-left: 0;
        padding: 1px 0;
        height: auto;
    }
}
.remark-pop-actions {
    margin-top: 10px;
    display: flex;
    justify-content: flex-end;
    gap: 8px;
}
.coupon-title {
    font-size: 15px;
    font-weight: 600;
    color: #303133;
}
.coupon-sub {
    font-size: 12px;
    color: #909399;
    margin-left: 4px;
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
:deep(.el-table__header th .cell) {
    padding: 0 6px;
    white-space: nowrap;
    overflow: visible;
    text-overflow: clip;
}
:deep(.el-table__body td .cell) {
    padding: 0 8px;
}
:deep(.el-table .caret-wrapper) {
    width: 16px;
}
</style>
