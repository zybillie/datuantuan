<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="page-header">
                <h3 class="page-title">我的团员</h3>
                <el-tabs v-model="activeTab" class="member-tabs" @tab-change="handleSearch">
                    <el-tab-pane :label="`全部(${tabCounts.all})`" name="all" />
                    <el-tab-pane :label="`已订阅(${tabCounts.subscribed})`" name="subscribed" />
                    <el-tab-pane :label="`管理员(${tabCounts.admin})`" name="admin" />
                    <el-tab-pane :label="`屏蔽(${tabCounts.blocked})`" name="blocked" />
                </el-tabs>
            </div>

            <div class="dtt-filter-bar" style="margin-bottom: 12px">
                <el-input
                    v-model="filters.keyword"
                    placeholder="搜一搜微信昵称/备注"
                    clearable
                    style="width: 220px"
                    @keyup.enter="handleSearch"
                />
                <span class="filter-label">选择日期：</span>
                <el-select v-model="filters.timeRange" style="width: 150px" @change="handleSearch">
                    <el-option v-for="opt in timeRangeOptions" :key="opt" :label="opt" :value="opt" />
                </el-select>
                <el-date-picker
                    v-if="filters.timeRange === '自定义选择时间'"
                    v-model="filters.dateRange"
                    type="daterange"
                    range-separator="~"
                    start-placeholder="开始时间"
                    end-placeholder="结束时间"
                    value-format="YYYY-MM-DD"
                    style="width: 250px"
                />
                <div class="range-item">
                    <span class="filter-label">跟团次数：</span>
                    <el-input-number v-model="filters.minGroupCount" :min="0" :controls="false" placeholder="最低次数" style="width: 82px" />
                    <span class="sep">-</span>
                    <el-input-number v-model="filters.maxGroupCount" :min="0" :controls="false" placeholder="最高次数" style="width: 82px" />
                </div>
                <div class="range-item">
                    <span class="filter-label">消费总额：</span>
                    <el-input-number v-model="filters.minSpend" :min="0" :controls="false" placeholder="最低总额" style="width: 82px" />
                    <span class="sep">-</span>
                    <el-input-number v-model="filters.maxSpend" :min="0" :controls="false" placeholder="最高总额" style="width: 82px" />
                </div>
                <div class="range-item">
                    <span class="filter-label">带来人数：</span>
                    <el-input-number v-model="filters.minInvite" :min="0" :controls="false" placeholder="最低人数" style="width: 82px" />
                    <span class="sep">-</span>
                    <el-input-number v-model="filters.maxInvite" :min="0" :controls="false" placeholder="最高人数" style="width: 82px" />
                </div>
                <el-button type="primary" color="#07c160" @click="handleSearch">查询</el-button>
                <el-button @click="handleReset">重置</el-button>
            </div>

            <div class="tag-legend-bar">
                <div class="tag-filter-row">
                    <span class="filter-label">客户类型：</span>
                    <el-check-tag
                        v-for="tag in customerTypeOptions"
                        :key="tag"
                        :checked="filters.customerTypes.includes(tag)"
                        @change="(checked: boolean) => toggleCustomerType(tag, checked)"
                    >
                        {{ tag }}
                    </el-check-tag>
                </div>
                <div class="role-legend">
                    <span class="legend-item"><i class="badge-icon badge-owner">团</i>团长</span>
                    <span class="legend-item"><i class="badge-icon badge-admin">管</i>管理员</span>
                    <span class="legend-item"><i class="badge-icon badge-helper">帮</i>帮卖团长</span>
                    <span class="legend-item"><i class="badge-icon badge-sub">订</i>已订阅</span>
                    <span class="legend-item"><i class="badge-icon badge-quit">退</i>已退社群</span>
                </div>
            </div>

            <el-table :data="pagedList" border stripe style="width: 100%; margin-top: 12px">
                <el-table-column label="账号信息" min-width="210">
                    <template #default="{ row }">
                        <div class="user-cell">
                            <el-avatar :size="36" style="background: #07c160; flex-shrink: 0">
                                {{ row.nickname.slice(0, 1) }}
                            </el-avatar>
                            <div class="user-meta">
                                <div class="user-name">
                                    <span>{{ row.nickname }}</span>
                                    <i v-if="row.customerTypes.includes('团长')" class="badge-icon badge-owner">团</i>
                                    <i v-if="row.isAdmin || row.customerTypes.includes('管理员')" class="badge-icon badge-admin">管</i>
                                    <i v-if="row.customerTypes.includes('帮卖团长')" class="badge-icon badge-helper">帮</i>
                                    <i v-if="row.subscribed || row.customerTypes.includes('已订阅')" class="badge-icon badge-sub">订</i>
                                </div>
                                <div class="user-sub">
                                    <span v-if="row.remark" class="remark-tag">备注：{{ row.remark }}</span>
                                    <span v-else>{{ row.phone }}</span>
                                </div>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="消费总额" width="105" align="right">
                    <template #default="{ row }">￥{{ row.totalSpend.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="退款金额" width="105" align="right">
                    <template #default="{ row }">￥{{ row.refundAmount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="groupCount" label="跟团次数" width="90" align="center" />
                <el-table-column prop="viewCount" label="浏览次数" width="90" align="center" />
                <el-table-column prop="inviteCount" label="带来人数" width="90" align="center" />
                <el-table-column prop="lastView" label="最近浏览" min-width="150" />
                <el-table-column prop="points" label="可用积分" width="90" align="center" />
                <el-table-column label="客户类型" width="110" align="center">
                    <template #default="{ row }">
                        <span>{{ row.customerLevel || '' }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="210" fixed="right">
                    <template #default="{ row }">
                        <div class="row-actions-grid">
                            <el-button link type="primary" size="small" @click="goDetail(row)">查看详情</el-button>
                            <el-popover
                                :visible="remarkPopoverId === row.id"
                                placement="top-end"
                                :width="240"
                                trigger="click"
                            >
                                <template #reference>
                                    <el-button link type="primary" size="small" @click="openRemarkPopover(row)">备注</el-button>
                                </template>
                                <div class="remark-popover">
                                    <el-input v-model="remarkInput" placeholder="请填写备注" maxlength="40" />
                                    <div class="remark-popover-footer">
                                        <el-button size="small" @click="remarkPopoverId = null">取消</el-button>
                                        <el-button size="small" type="primary" color="#07c160" @click="saveRemark(row)">确定</el-button>
                                    </div>
                                </div>
                            </el-popover>
                            <template v-if="!row.isSelf">
                                <el-button link type="primary" size="small" @click="openCouponDialog(row)">发优惠券</el-button>
                                <el-button link type="primary" size="small" @click="toggleHelpSeller(row)">
                                    {{ row.customerTypes.includes('帮卖团长') ? '取消帮卖团长' : '设为帮卖团长' }}
                                </el-button>
                                <el-button link type="primary" size="small" @click="toggleBlocked(row)">
                                    {{ row.blocked ? '取消屏蔽' : '屏蔽' }}
                                </el-button>
                                <el-button link type="primary" size="small" @click="toggleAdmin(row)">
                                    {{ row.isAdmin ? '取消管理员' : '设为管理员' }}
                                </el-button>
                            </template>
                        </div>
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

        <!-- 发优惠券弹窗：1:1 对齐原站 members_list_coupon.png -->
        <el-dialog v-model="couponVisible" width="560px" destroy-on-close>
            <template #header>
                <span class="coupon-dialog-title">
                    发优惠券<span class="coupon-dialog-tip">(优惠券将直接发给团员，无需领取；优惠券成本由团长承担)</span>
                </span>
            </template>
            <el-form :model="couponForm" label-width="96px">
                <el-form-item label="优惠券类型">
                    <el-radio-group v-model="couponForm.couponType">
                        <el-radio label="无门槛优惠券">无门槛优惠券</el-radio>
                        <el-radio label="满减优惠券">满减优惠券</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="couponForm.couponType === '满减优惠券'" label="使用门槛">
                    <el-input v-model="couponForm.threshold" placeholder="请输入满减门槛金额">
                        <template #append>元</template>
                    </el-input>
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
                <div style="text-align: center">
                    <el-button type="primary" color="#07c160" @click="submitCoupon">立即发送</el-button>
                    <el-button @click="couponVisible = false">取消</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

export interface MemberCoupon {
    id: string
    type: string
    amount: string
    threshold?: string
    validDays: string
    status: '未使用' | '已使用' | '已过期'
    sentAt: string
}

export interface MemberItem {
    id: number
    userNo: string
    nickname: string
    phone: string
    remark: string
    totalSpend: number
    refundAmount: number
    groupCount: number
    viewCount: number
    inviteCount: number
    lastView: string
    lastDate: string
    lastBuyShort?: string
    points: number
    customerLevel: string
    customerTypes: string[]
    subscribed: boolean
    isAdmin: boolean
    blocked: boolean
    isSelf?: boolean
    coupons?: MemberCoupon[]
}

const router = useRouter()
const STORAGE_KEY = 'members_list_v2'
const customerTypeOptions = ['团长', '管理员', '帮卖团长', '已订阅', '已退社群']

const defaultMembers: MemberItem[] = [
    {
        id: 1,
        userNo: 'u_biubiu_01',
        nickname: 'Biu biu',
        phone: '180****5055',
        remark: '',
        totalSpend: 1.0,
        refundAmount: 0,
        groupCount: 1,
        viewCount: 1,
        inviteCount: 0,
        lastView: '14分钟前 浏览 取快递 方便',
        lastDate: '2026-12-23',
        lastBuyShort: '12/23',
        points: 1,
        customerLevel: '尝鲜客',
        customerTypes: [],
        subscribed: false,
        isAdmin: false,
        blocked: false,
        coupons: []
    },
    {
        id: 2,
        userNo: 'u_hehe_02',
        nickname: '呵呵',
        phone: '139****6128',
        remark: '',
        totalSpend: 1.0,
        refundAmount: 0,
        groupCount: 1,
        viewCount: 0,
        inviteCount: 0,
        lastView: '46分钟前 浏览 我的好货',
        lastDate: '2026-12-23',
        lastBuyShort: '12/23',
        points: 11,
        customerLevel: '尝鲜客',
        customerTypes: ['已订阅'],
        subscribed: true,
        isAdmin: false,
        blocked: false,
        coupons: []
    },
    {
        id: 3,
        userNo: 'u_owner_03',
        nickname: '鲜果邻里严选',
        phone: '138****0000',
        remark: '',
        totalSpend: 0,
        refundAmount: 0,
        groupCount: 0,
        viewCount: 0,
        inviteCount: 1,
        lastView: '12小时前 浏览 我的好货',
        lastDate: '2026-12-22',
        lastBuyShort: '-',
        points: 0,
        customerLevel: '',
        customerTypes: ['团长'],
        subscribed: false,
        isAdmin: false,
        blocked: false,
        isSelf: true,
        coupons: []
    }
]

const members = ref<MemberItem[]>(loadMockData(STORAGE_KEY, defaultMembers))
const activeTab = ref<'all' | 'subscribed' | 'admin' | 'blocked'>('all')
const page = ref(1)
const pageSize = ref(10)

const timeRangeOptions = ['全部', '本日', '昨日', '本周', '近两周内', '近1个月内', '自定义选择时间']

const filters = reactive({
    keyword: '',
    timeRange: '全部',
    dateRange: null as [string, string] | null,
    minGroupCount: undefined as number | undefined,
    maxGroupCount: undefined as number | undefined,
    minSpend: undefined as number | undefined,
    maxSpend: undefined as number | undefined,
    minInvite: undefined as number | undefined,
    maxInvite: undefined as number | undefined,
    customerTypes: [] as string[]
})

const tabCounts = computed(() => ({
    all: members.value.length,
    subscribed: members.value.filter(m => m.subscribed || m.customerTypes.includes('已订阅')).length,
    admin: members.value.filter(m => m.isAdmin || m.customerTypes.includes('管理员')).length,
    blocked: members.value.filter(m => m.blocked).length
}))

const filteredList = computed(() => {
    return members.value.filter(m => {
        if (activeTab.value === 'subscribed' && !(m.subscribed || m.customerTypes.includes('已订阅'))) return false
        if (activeTab.value === 'admin' && !(m.isAdmin || m.customerTypes.includes('管理员'))) return false
        if (activeTab.value === 'blocked' && !m.blocked) return false

        const kw = filters.keyword.trim().toLowerCase()
        if (kw && !m.nickname.toLowerCase().includes(kw) && !m.remark.toLowerCase().includes(kw) && !m.phone.includes(kw)) {
            return false
        }
        if (filters.dateRange && filters.dateRange.length === 2) {
            if (m.lastDate < filters.dateRange[0] || m.lastDate > filters.dateRange[1]) return false
        }
        if (filters.minGroupCount !== undefined && m.groupCount < filters.minGroupCount) return false
        if (filters.maxGroupCount !== undefined && m.groupCount > filters.maxGroupCount) return false
        if (filters.minSpend !== undefined && m.totalSpend < filters.minSpend) return false
        if (filters.maxSpend !== undefined && m.totalSpend > filters.maxSpend) return false
        if (filters.minInvite !== undefined && m.inviteCount < filters.minInvite) return false
        if (filters.maxInvite !== undefined && m.inviteCount > filters.maxInvite) return false
        if (filters.customerTypes.length) {
            const matched = filters.customerTypes.some(t => m.customerTypes.includes(t))
            if (!matched) return false
        }
        return true
    })
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

function toggleCustomerType(tag: string, checked: boolean) {
    if (checked && !filters.customerTypes.includes(tag)) {
        filters.customerTypes.push(tag)
    } else if (!checked) {
        filters.customerTypes = filters.customerTypes.filter(t => t !== tag)
    }
    page.value = 1
}

function handleSearch() {
    page.value = 1
}

function handleReset() {
    filters.keyword = ''
    filters.timeRange = '全部'
    filters.dateRange = null
    filters.minGroupCount = undefined
    filters.maxGroupCount = undefined
    filters.minSpend = undefined
    filters.maxSpend = undefined
    filters.minInvite = undefined
    filters.maxInvite = undefined
    filters.customerTypes = []
    page.value = 1
}

function goDetail(row: MemberItem) {
    router.push({ path: '/members/detail', query: { user_no: row.userNo } })
}

// 气泡备注框
const remarkPopoverId = ref<number | null>(null)
const remarkInput = ref('')

function openRemarkPopover(row: MemberItem) {
    remarkPopoverId.value = row.id
    remarkInput.value = row.remark || ''
}

async function saveRemark(row: MemberItem) {
    row.remark = remarkInput.value.trim()
    await dttRequest({ url: '/members/remark', method: 'post', data: { id: row.id, remark: row.remark } }, () => {
        saveMockData(STORAGE_KEY, members.value)
        return true
    })
    remarkPopoverId.value = null
    ElMessage.success('备注已保存')
}

// 发优惠券弹窗
const couponVisible = ref(false)
const couponTarget = ref<MemberItem | null>(null)
const couponForm = reactive({
    couponType: '无门槛优惠券',
    threshold: '',
    amount: '',
    validDays: ''
})

function openCouponDialog(row: MemberItem) {
    couponTarget.value = row
    couponForm.couponType = '无门槛优惠券'
    couponForm.threshold = ''
    couponForm.amount = ''
    couponForm.validDays = ''
    couponVisible.value = true
}

async function submitCoupon() {
    if (!couponTarget.value) return
    if (!couponForm.amount.trim() || Number(couponForm.amount) <= 0) {
        ElMessage.warning('请输入有效的单个金额')
        return
    }
    if (!couponForm.validDays.trim() || Number(couponForm.validDays) <= 0) {
        ElMessage.warning('请输入有效期天数')
        return
    }
    const coupon: MemberCoupon = {
        id: `cp_${Date.now()}`,
        type: couponForm.couponType,
        amount: couponForm.amount.trim(),
        threshold: couponForm.couponType === '满减优惠券' ? couponForm.threshold.trim() : undefined,
        validDays: couponForm.validDays.trim(),
        status: '未使用',
        sentAt: new Date().toISOString().slice(0, 16).replace('T', ' ')
    }
    if (!couponTarget.value.coupons) couponTarget.value.coupons = []
    couponTarget.value.coupons.unshift(coupon)
    await dttRequest({ url: '/members/send_coupon', method: 'post', data: { userNo: couponTarget.value.userNo, ...coupon } }, () => {
        saveMockData(STORAGE_KEY, members.value)
        return true
    })
    couponVisible.value = false
    ElMessage.success(`已向 ${couponTarget.value.nickname} 发放 ${coupon.amount} 元${coupon.type}`)
}

function toggleHelpSeller(row: MemberItem) {
    if (row.customerTypes.includes('帮卖团长')) {
        row.customerTypes = row.customerTypes.filter(t => t !== '帮卖团长')
        ElMessage.success(`已取消 ${row.nickname} 的帮卖团长身份`)
    } else {
        row.customerTypes.push('帮卖团长')
        ElMessage.success(`已将 ${row.nickname} 设为帮卖团长`)
    }
    saveMockData(STORAGE_KEY, members.value)
}

function toggleBlocked(row: MemberItem) {
    row.blocked = !row.blocked
    saveMockData(STORAGE_KEY, members.value)
    ElMessage.success(row.blocked ? `已屏蔽 ${row.nickname}` : `已取消屏蔽 ${row.nickname}`)
}

function toggleAdmin(row: MemberItem) {
    row.isAdmin = !row.isAdmin
    if (row.isAdmin && !row.customerTypes.includes('管理员')) {
        row.customerTypes.push('管理员')
    } else if (!row.isAdmin) {
        row.customerTypes = row.customerTypes.filter(t => t !== '管理员')
    }
    saveMockData(STORAGE_KEY, members.value)
    ElMessage.success(row.isAdmin ? `已将 ${row.nickname} 设为管理员` : `已取消 ${row.nickname} 的管理员权限`)
}
</script>

<style scoped lang="scss">
.page-title {
    margin: 0 0 8px;
    font-size: 16px;
    font-weight: 600;
}
.range-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
}
.filter-label {
    font-size: 13px;
    color: #606266;
    white-space: nowrap;
}
.sep {
    color: #909399;
}
.tag-legend-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
}
.tag-filter-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
}
.role-legend {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 12px;
    color: #606266;
}
.legend-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
}
.badge-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border-radius: 3px;
    font-size: 11px;
    font-style: normal;
    color: #fff;
}
.badge-owner { background: #ef4444; }
.badge-admin { background: #3b82f6; }
.badge-helper { background: #f59e0b; }
.badge-sub { background: #10b981; }
.badge-quit { background: #9ca3af; }
.user-cell {
    display: flex;
    align-items: center;
    gap: 10px;
}
.user-name {
    font-weight: 500;
    color: #1f2329;
    display: inline-flex;
    align-items: center;
    gap: 4px;
}
.user-sub {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
.remark-tag {
    color: #e02e24;
}
.row-actions-grid {
    display: grid;
    grid-template-columns: repeat(2, auto);
    gap: 4px 10px;
    justify-content: start;
}
.remark-popover {
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.remark-popover-footer {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
}
.coupon-dialog-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2937;
}
.coupon-dialog-tip {
    font-size: 12px;
    font-weight: 400;
    color: #909399;
    margin-left: 4px;
}
</style>
