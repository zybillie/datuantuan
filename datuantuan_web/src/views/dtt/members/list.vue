<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="page-header">
                <h3 class="page-title">我的成员</h3>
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
                    placeholder="微信昵称/备注"
                    clearable
                    style="width: 220px"
                    @keyup.enter="handleSearch"
                />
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
                    <el-input-number v-model="filters.minGroupCount" :min="0" :controls="false" placeholder="最小" style="width: 72px" />
                    <span class="sep">-</span>
                    <el-input-number v-model="filters.maxGroupCount" :min="0" :controls="false" placeholder="最大" style="width: 72px" />
                </div>
                <div class="range-item">
                    <span class="filter-label">消费总额：</span>
                    <el-input-number v-model="filters.minSpend" :min="0" :controls="false" placeholder="最小" style="width: 76px" />
                    <span class="sep">-</span>
                    <el-input-number v-model="filters.maxSpend" :min="0" :controls="false" placeholder="最大" style="width: 76px" />
                </div>
                <div class="range-item">
                    <span class="filter-label">带来人数：</span>
                    <el-input-number v-model="filters.minInvite" :min="0" :controls="false" placeholder="最小" style="width: 72px" />
                    <span class="sep">-</span>
                    <el-input-number v-model="filters.maxInvite" :min="0" :controls="false" placeholder="最大" style="width: 72px" />
                </div>
                <el-button type="primary" @click="handleSearch">查询</el-button>
                <el-button @click="handleReset">重置</el-button>
            </div>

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

            <el-table :data="pagedList" border stripe style="width: 100%; margin-top: 12px">
                <el-table-column label="账号信息" min-width="200">
                    <template #default="{ row }">
                        <div class="user-cell">
                            <el-avatar :size="36" style="background: #e02e24; flex-shrink: 0">
                                {{ row.nickname.slice(0, 1) }}
                            </el-avatar>
                            <div class="user-meta">
                                <div class="user-name">{{ row.nickname }}</div>
                                <div class="user-sub">
                                    <span>{{ row.phone }}</span>
                                    <span v-if="row.remark" class="remark-tag">备注：{{ row.remark }}</span>
                                </div>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="消费总额" width="110" align="right">
                    <template #default="{ row }">￥{{ row.totalSpend.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="退款金额" width="110" align="right">
                    <template #default="{ row }">￥{{ row.refundAmount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="groupCount" label="跟团次数" width="95" align="center" />
                <el-table-column prop="viewCount" label="浏览次数" width="95" align="center" />
                <el-table-column prop="inviteCount" label="带来人数" width="95" align="center" />
                <el-table-column prop="lastView" label="最近浏览" width="140" align="center" />
                <el-table-column prop="points" label="可用积分" width="95" align="center" />
                <el-table-column label="客户类型" min-width="150">
                    <template #default="{ row }">
                        <div class="type-tags">
                            <el-tag v-for="t in row.customerTypes" :key="t" size="small" effect="plain">{{ t }}</el-tag>
                            <span v-if="!row.customerTypes.length" class="muted">-</span>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="140" fixed="right" align="center">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="openDetail(row)">查看详情</el-button>
                        <el-button link type="primary" @click="openRemark(row)">备注</el-button>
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

        <el-drawer v-model="detailVisible" title="团员详情" size="460px">
            <template v-if="currentMember">
                <el-descriptions :column="1" border>
                    <el-descriptions-item label="微信昵称">{{ currentMember.nickname }}</el-descriptions-item>
                    <el-descriptions-item label="手机号">{{ currentMember.phone }}</el-descriptions-item>
                    <el-descriptions-item label="备注">{{ currentMember.remark || '暂无备注' }}</el-descriptions-item>
                    <el-descriptions-item label="消费总额">￥{{ currentMember.totalSpend.toFixed(2) }}</el-descriptions-item>
                    <el-descriptions-item label="退款金额">￥{{ currentMember.refundAmount.toFixed(2) }}</el-descriptions-item>
                    <el-descriptions-item label="跟团 / 浏览 / 带来">
                        {{ currentMember.groupCount }} 次 / {{ currentMember.viewCount }} 次 / {{ currentMember.inviteCount }} 人
                    </el-descriptions-item>
                    <el-descriptions-item label="可用积分">{{ currentMember.points }}</el-descriptions-item>
                    <el-descriptions-item label="最近浏览">{{ currentMember.lastView }}</el-descriptions-item>
                </el-descriptions>

                <div style="margin-top: 20px">
                    <div class="section-subtitle">身份与状态管理</div>
                    <el-checkbox-group v-model="editTypes" style="margin-top: 8px">
                        <el-checkbox v-for="t in customerTypeOptions" :key="t" :label="t">{{ t }}</el-checkbox>
                    </el-checkbox-group>
                    <div style="margin-top: 14px">
                        <el-switch v-model="editBlocked" active-text="屏蔽该团员" inactive-text="正常状态" />
                    </div>
                    <div style="margin-top: 18px">
                        <el-button type="primary" @click="saveDetail">保存修改</el-button>
                        <el-button @click="detailVisible = false">关闭</el-button>
                    </div>
                </div>
            </template>
        </el-drawer>

        <el-dialog v-model="remarkVisible" title="修改团员备注" width="420px">
            <el-form label-width="72px">
                <el-form-item label="团员昵称">
                    <span>{{ currentMember?.nickname }}</span>
                </el-form-item>
                <el-form-item label="备注内容">
                    <el-input v-model="remarkInput" maxlength="40" show-word-limit placeholder="请输入备注（如楼栋号/偏好）" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="remarkVisible = false">取消</el-button>
                <el-button type="primary" @click="saveRemark">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

interface MemberItem {
    id: number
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
    points: number
    customerTypes: string[]
    subscribed: boolean
    isAdmin: boolean
    blocked: boolean
}

const STORAGE_KEY = 'members_list'
const customerTypeOptions = ['团长', '管理员', '帮卖团长', '已订阅', '已退社群']

const defaultMembers: MemberItem[] = [
    {
        id: 1,
        nickname: '鲜果邻里严选',
        phone: '138****0000',
        remark: '示范团长号',
        totalSpend: 0,
        refundAmount: 0,
        groupCount: 0,
        viewCount: 0,
        inviteCount: 1,
        lastView: '0 浏览',
        lastDate: '2026-12-22',
        points: 0,
        customerTypes: ['团长'],
        subscribed: false,
        isAdmin: false,
        blocked: false
    },
    {
        id: 2,
        nickname: '南通崇川-林女士',
        phone: '139****6128',
        remark: '中南世纪城28幢',
        totalSpend: 682.5,
        refundAmount: 29.9,
        groupCount: 9,
        viewCount: 34,
        inviteCount: 3,
        lastView: '2026-12-22 18:40',
        lastDate: '2026-12-22',
        points: 420,
        customerTypes: ['已订阅'],
        subscribed: true,
        isAdmin: false,
        blocked: false
    },
    {
        id: 3,
        nickname: '邻里管家-陈晓梅',
        phone: '138****2219',
        remark: '自提仓负责人',
        totalSpend: 1290.0,
        refundAmount: 0,
        groupCount: 14,
        viewCount: 68,
        inviteCount: 12,
        lastView: '2026-12-23 09:12',
        lastDate: '2026-12-23',
        points: 960,
        customerTypes: ['管理员', '帮卖团长', '已订阅'],
        subscribed: true,
        isAdmin: true,
        blocked: false
    },
    {
        id: 4,
        nickname: '爱吃车厘子的小周',
        phone: '150****8831',
        remark: '偏爱生鲜水果',
        totalSpend: 318.0,
        refundAmount: 0,
        groupCount: 4,
        viewCount: 19,
        inviteCount: 0,
        lastView: '2026-12-21 20:05',
        lastDate: '2026-12-21',
        points: 185,
        customerTypes: ['已订阅'],
        subscribed: true,
        isAdmin: false,
        blocked: false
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

const detailVisible = ref(false)
const remarkVisible = ref(false)
const currentMember = ref<MemberItem | null>(null)
const editTypes = ref<string[]>([])
const editBlocked = ref(false)
const remarkInput = ref('')

function openDetail(row: MemberItem) {
    currentMember.value = row
    editTypes.value = [...row.customerTypes]
    editBlocked.value = row.blocked
    detailVisible.value = true
}

async function saveDetail() {
    if (!currentMember.value) return
    currentMember.value.customerTypes = [...editTypes.value]
    currentMember.value.subscribed = editTypes.value.includes('已订阅')
    currentMember.value.isAdmin = editTypes.value.includes('管理员')
    currentMember.value.blocked = editBlocked.value
    await dttRequest({ url: '/members/update', method: 'post', data: currentMember.value }, () => {
        saveMockData(STORAGE_KEY, members.value)
        return true
    })
    detailVisible.value = false
    ElMessage.success('团员信息已更新')
}

function openRemark(row: MemberItem) {
    currentMember.value = row
    remarkInput.value = row.remark
    remarkVisible.value = true
}

async function saveRemark() {
    if (!currentMember.value) return
    currentMember.value.remark = remarkInput.value.trim()
    await dttRequest({ url: '/members/remark', method: 'post', data: { id: currentMember.value.id, remark: currentMember.value.remark } }, () => {
        saveMockData(STORAGE_KEY, members.value)
        return true
    })
    remarkVisible.value = false
    ElMessage.success('备注已保存')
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
.tag-filter-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding-top: 4px;
}
.user-cell {
    display: flex;
    align-items: center;
    gap: 10px;
}
.user-name {
    font-weight: 500;
    color: #1f2329;
}
.user-sub {
    font-size: 12px;
    color: #909399;
    display: flex;
    gap: 8px;
    margin-top: 2px;
}
.remark-tag {
    color: #e02e24;
}
.type-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
}
.muted {
    color: #c0c4cc;
}
.section-subtitle {
    font-size: 14px;
    font-weight: 600;
    color: #1f2329;
}
</style>