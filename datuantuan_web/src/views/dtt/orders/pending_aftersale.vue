<template>
    <div class="dtt-page">
        <div class="ktt-notice-banner">
            <span class="ktt-notice-icon">!</span>
            <span>团员申请退款时限为“订单支付180天后不允许申请”</span>
            <el-button link type="primary" class="ktt-notice-link" @click="goRefundSetting">前往查看</el-button>
        </div>

        <div class="dtt-card ktt-filter-card">
            <div class="ktt-filter-grid">
                <div class="ktt-filter-item">
                    <span class="ktt-label">供货团长</span>
                    <el-select v-model="filters.supplyOwner" placeholder="请选择供货团长" clearable class="ktt-ctrl">
                        <el-option v-for="o in supplyOwners" :key="o" :label="o" :value="o" />
                    </el-select>
                </div>
                <div class="ktt-filter-item">
                    <span class="ktt-label">活动名称</span>
                    <el-select v-model="filters.activityName" placeholder="全部团购" class="ktt-ctrl">
                        <el-option label="全部团购" value="全部团购" />
                        <el-option v-for="name in activityNames" :key="name" :label="name" :value="name" />
                    </el-select>
                </div>
                <div class="ktt-filter-item">
                    <span class="ktt-label">帮卖团长</span>
                    <el-select v-model="filters.helpOwner" placeholder="请选择帮卖团长" clearable class="ktt-ctrl">
                        <el-option v-for="o in helpOwners" :key="o" :label="o" :value="o" />
                    </el-select>
                </div>
                <div class="ktt-filter-item">
                    <span class="ktt-label">订单编号</span>
                    <el-input v-model="filters.orderNo" placeholder="请输入订单编号" clearable class="ktt-ctrl" />
                </div>

                <div class="ktt-filter-item">
                    <span class="ktt-label">订单状态</span>
                    <el-select v-model="filters.orderStatus" placeholder="全部" class="ktt-ctrl">
                        <el-option v-for="st in orderStatusOptions" :key="st" :label="st" :value="st" />
                    </el-select>
                </div>
                <div class="ktt-filter-item">
                    <span class="ktt-label">搜索</span>
                    <el-input v-model="filters.keyword" placeholder="跟团号/手机号/微信号/姓名" clearable class="ktt-ctrl" />
                </div>
                <div class="ktt-filter-item">
                    <span class="ktt-label">售后类型</span>
                    <el-select v-model="filters.aftersaleType" placeholder="全部" class="ktt-ctrl">
                        <el-option label="全部" value="全部" />
                        <el-option label="仅退款" value="仅退款" />
                        <el-option label="退货退款" value="退货退款" />
                    </el-select>
                </div>
                <div class="ktt-filter-item">
                    <span class="ktt-label">申请时间</span>
                    <el-date-picker
                        v-model="filters.dateRange"
                        type="daterange"
                        range-separator="~"
                        start-placeholder="开始时间"
                        end-placeholder="结束时间"
                        value-format="YYYY-MM-DD"
                        class="ktt-ctrl"
                    />
                </div>
            </div>

            <div class="ktt-filter-actions">
                <el-button type="primary" :loading="loading" @click="handleSearch">查询</el-button>
                <el-button :disabled="loading" @click="handleReset">重置</el-button>
            </div>
        </div>

        <div class="dtt-card">
            <div class="aftersale-tabs-bar">
                <el-tabs v-model="statusTab" class="aftersale-tabs" @tab-change="page = 1">
                    <el-tab-pane label="全部" name="全部" />
                    <el-tab-pane label="退款待处理" name="退款待处理" />
                    <el-tab-pane label="待团长收货" name="待团长收货" />
                    <el-tab-pane label="待团员处理" name="待团员处理" />
                </el-tabs>
                <el-select v-model="sortBy" style="width: 185px" @change="page = 1">
                    <el-option v-for="so in sortOptions" :key="so" :label="so" :value="so" />
                </el-select>
            </div>

            <div v-if="statusTab === '退款待处理'" class="sub-pill-bar">
                <button type="button" class="sub-pill" :class="{ active: subScope === '全部' }" @click="subScope = '全部'; page = 1">
                    全部
                </button>
                <button type="button" class="sub-pill" :class="{ active: subScope === '待我处理' }" @click="subScope = '待我处理'; page = 1">
                    待我处理
                    <el-tooltip content="需要当前团长处理的售后单" placement="top">
                        <span class="help-mark">?</span>
                    </el-tooltip>
                </button>
                <button type="button" class="sub-pill" :class="{ active: subScope === '待帮卖团长处理' }" @click="subScope = '待帮卖团长处理'; page = 1">
                    待帮卖团长处理
                    <el-tooltip content="等待帮卖团长先处理的售后单" placement="top">
                        <span class="help-mark">?</span>
                    </el-tooltip>
                </button>
            </div>

            <el-table v-loading="loading" :data="pagedList" border size="small" style="width: 100%" empty-text="暂无数据">
                <el-table-column label="商品信息" min-width="120">
                    <template #default="{ row }">
                        <div class="goods-cell">
                            <div>{{ row.goodsInfo }}</div>
                            <div class="goods-sub">{{ row.orderNo || '--' }}</div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="aftersaleStatus" label="售后状态" width="78" />
                <el-table-column prop="aftersaleType" label="售后类型" width="76" />
                <el-table-column prop="applyTime" label="申请时间" width="92" />
                <el-table-column prop="reason" label="申请原因" min-width="80" />
                <el-table-column prop="orderStatus" label="订单状态" width="78" />
                <el-table-column prop="returnLogistics" label="退货物流" width="72" />
                <el-table-column prop="remark" label="备注" width="56" />
                <el-table-column prop="activityTitle" label="活动标题" min-width="88" />
                <el-table-column prop="memberInfo" label="跟团号/昵称" width="92" />
                <el-table-column prop="helpOwner" label="帮卖团长" width="84" />
                <el-table-column label="操作" width="64" align="center">
                    <template #default="{ row }">
                        <div class="row-actions">
                            <el-button link type="primary" @click="openAftersaleDetail(row)">详情</el-button>
                            <template v-if="row.aftersaleStatus === '退款待处理'">
                                <el-button link type="primary" :disabled="reviewingId === row.id" @click="reviewRow(row, 'approve')">通过</el-button>
                                <el-button link type="danger" :disabled="reviewingId === row.id" @click="reviewRow(row, 'reject')">驳回</el-button>
                            </template>
                        </div>
                    </template>
                </el-table-column>
            </el-table>

            <div class="ktt-pagination-bar">
                <span class="ktt-page-text">共有 {{ filteredList.length }} 条</span>
                <span class="ktt-page-text">每页</span>
                <el-select v-model="pageSize" size="small" style="width: 68px" @change="page = 1">
                    <el-option v-for="s in [10, 20, 30, 40]" :key="s" :label="String(s)" :value="s" />
                </el-select>
                <span class="ktt-page-text">条</span>
            </div>
        </div>

        <el-dialog v-model="detailVisible" title="售后详情" width="520px" align-center>
            <div v-if="detailRow" class="detail-grid">
                <div><span>售后单号</span>{{ detailRow.id }}</div>
                <div><span>订单编号</span>{{ detailRow.orderNo || '--' }}</div>
                <div><span>商品信息</span>{{ detailRow.goodsInfo }}</div>
                <div><span>售后状态</span>{{ detailRow.aftersaleStatus }}</div>
                <div><span>售后类型</span>{{ detailRow.aftersaleType }}</div>
                <div><span>申请原因</span>{{ detailRow.reason || '--' }}</div>
                <div><span>申请时间</span>{{ detailRow.applyTime || '--' }}</div>
                <div><span>订单状态</span>{{ detailRow.orderStatus || '--' }}</div>
                <div><span>活动标题</span>{{ detailRow.activityTitle || '--' }}</div>
                <div><span>跟团号/昵称</span>{{ detailRow.memberInfo || '--' }}</div>
                <div><span>帮卖团长</span>{{ detailRow.helpOwner || '--' }}</div>
            </div>
            <template #footer>
                <el-button @click="detailVisible = false">关闭</el-button>
                <template v-if="detailRow?.aftersaleStatus === '退款待处理'">
                    <el-button type="danger" :disabled="reviewingId === detailRow.id" @click="reviewFromDetail('reject')">驳回</el-button>
                    <el-button type="primary" :disabled="reviewingId === detailRow.id" @click="reviewFromDetail('approve')">通过</el-button>
                </template>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { reviewAftersaleRemote } from '@/api/dtt/orders'
import { apiRequest, getStoredUser } from '@/api/dtt/request'
import { fenToYuan } from '@/api/dtt/money'

interface AftersaleRow {
    id: string
    goodsInfo: string
    aftersaleStatus: string
    aftersaleType: string
    applyTime: string
    updatedAt: string
    reason: string
    orderStatus: string
    returnLogistics: string
    remark: string
    activityTitle: string
    memberInfo: string
    helpOwner: string
    supplyOwner: string
    orderNo: string
    handlerRole: '待我处理' | '待帮卖团长处理'
    buyerPhone: string
}

const AFTERSALE_STATUS_TEXT: Record<number, string> = {
    1: '退款待处理',
    2: '待团长收货',
    3: '已拒绝',
    4: '已完成'
}

const ORDER_STATUS_TEXT: Record<number, string> = {
    10: '待支付',
    20: '已支付，待发货',
    30: '已发货',
    40: '已完成',
    50: '已取消',
    60: '已退款'
}

const router = useRouter()

const orderStatusOptions = [
    '全部',
    '已支付，待发货',
    '已发货',
    '部分发货',
    '已支付，待提货',
    '部分提货',
    '已提货',
    '已收货'
]
const sortOptions = [
    '按最近申请时间在上',
    '按最近申请时间在下',
    '按最近更新时间在上',
    '按最近更新时间在下'
]

const filters = reactive({
    supplyOwner: '',
    activityName: '全部团购',
    helpOwner: '',
    orderNo: '',
    orderStatus: '全部',
    keyword: '',
    aftersaleType: '全部',
    dateRange: [] as string[]
})

const statusTab = ref('退款待处理')
const subScope = ref('全部')
const sortBy = ref('按最近申请时间在上')
const page = ref(1)
const pageSize = ref(20)
const rows = ref<AftersaleRow[]>([])
const loading = ref(false)
const reviewingId = ref('')
const detailVisible = ref(false)
const detailRow = ref<AftersaleRow | null>(null)

const supplyOwners = computed(() => uniqueTexts(rows.value.map(item => item.supplyOwner)))
const helpOwners = computed(() => uniqueTexts(rows.value.map(item => item.helpOwner)))
const activityNames = computed(() => uniqueTexts(rows.value.map(item => item.activityTitle)))

const filteredList = computed(() => {
    const list = rows.value.filter(item => {
        if (statusTab.value !== '全部' && item.aftersaleStatus !== statusTab.value) return false
        if (statusTab.value === '退款待处理' && subScope.value !== '全部' && item.handlerRole !== subScope.value) return false
        if (filters.supplyOwner && item.supplyOwner !== filters.supplyOwner) return false
        if (filters.activityName && filters.activityName !== '全部团购' && item.activityTitle !== filters.activityName) return false
        if (filters.helpOwner && item.helpOwner !== filters.helpOwner) return false
        if (filters.orderNo.trim() && !item.orderNo.includes(filters.orderNo.trim())) return false
        if (filters.orderStatus !== '全部' && item.orderStatus !== filters.orderStatus) return false
        if (filters.aftersaleType !== '全部' && item.aftersaleType !== filters.aftersaleType) return false
        if (filters.keyword.trim()) {
            const kw = filters.keyword.trim()
            const hay = `${item.memberInfo} ${item.buyerPhone} ${item.orderNo} ${item.reason}`
            if (!hay.includes(kw)) return false
        }
        if (filters.dateRange?.length === 2) {
            const day = String(item.applyTime || '').slice(0, 10)
            if (!day || day < filters.dateRange[0] || day > filters.dateRange[1]) return false
        }
        return true
    })
    return [...list].sort((a, b) => compareRows(a, b, sortBy.value))
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

function uniqueTexts(values: string[]) {
    return Array.from(new Set(values.map(item => String(item || '').trim()).filter(item => item && item !== '--' && item !== '本团')))
}

function compareRows(a: AftersaleRow, b: AftersaleRow, sort: string) {
    const applyDiff = String(a.applyTime || '').localeCompare(String(b.applyTime || ''))
    const updateDiff = String(a.updatedAt || a.applyTime || '').localeCompare(String(b.updatedAt || b.applyTime || ''))
    if (sort === '按最近申请时间在下') return applyDiff
    if (sort === '按最近更新时间在上') return -updateDiff
    if (sort === '按最近更新时间在下') return updateDiff
    return -applyDiff
}

function currentUserId() {
    const user = getStoredUser<Record<string, unknown>>()
    return Number(user?.id || 0)
}

function currentUserName() {
    const user = getStoredUser<Record<string, unknown>>()
    return String(user?.shopName || user?.nickname || '').trim()
}

function captainLabel(id: number, fallbackPrefix: string) {
    if (!id) return ''
    if (id === currentUserId()) return currentUserName() || `${fallbackPrefix} #${id}`
    return `${fallbackPrefix} #${id}`
}

async function fetchAllPagedRows(url: string) {
    const list: Record<string, any>[] = []
    let pageNo = 1
    while (pageNo <= 50) {
        const result = await apiRequest<Record<string, any>>({
            url,
            method: 'GET',
            params: { page: pageNo, pageSize: 100 }
        })
        const chunk = Array.isArray(result?.list) ? result.list : Array.isArray(result) ? result : []
        list.push(...chunk)
        const total = Number(result?.total ?? list.length)
        if (!chunk.length || list.length >= total || chunk.length < 100) break
        pageNo += 1
    }
    return list
}

function mapAftersaleRow(raw: Record<string, any>, order?: Record<string, any>): AftersaleRow {
    const status = Number(raw.status)
    const firstItem = Array.isArray(order?.items) ? order.items[0] || {} : {}
    const goodsName = String(order?.goods_title || firstItem.goods_title || raw.reason || '售后退款')
    const quantity = Number(order?.total_quantity || firstItem.quantity || 1)
    const amount = fenToYuan(raw.amount_fen)
    const resellId = Number(order?.resell_captain_id || 0)
    const supplyId = Number(order?.supply_captain_id || order?.captain_id || 0)
    const myId = currentUserId()
    const waitingHelpSell = resellId > 0 && myId > 0 && myId !== resellId
    const buyerId = Number(raw.buyer_id || order?.buyer_id || 0)
    const nickname = String(raw.buyer_nickname || order?.buyer_nickname || '')
    return {
        id: String(raw.id),
        goodsInfo: `${goodsName}${quantity > 1 ? ` ×${quantity}` : ''} ¥${amount.toFixed(2)}`,
        aftersaleStatus: AFTERSALE_STATUS_TEXT[status] || '退款待处理',
        aftersaleType: Number(raw.type) === 2 ? '退货退款' : '仅退款',
        applyTime: String(raw.created_at || ''),
        updatedAt: String(raw.updated_at || raw.created_at || ''),
        reason: String(raw.reason || ''),
        orderStatus: ORDER_STATUS_TEXT[Number(raw.order_status ?? order?.status)] || String(raw.order_status ?? ''),
        returnLogistics: [order?.express_company, order?.express_no].filter(Boolean).join(' ') || '--',
        remark: String(order?.remark || ''),
        activityTitle: String(order?.activity_title || ''),
        memberInfo: `${buyerId ? `#${buyerId}` : ''} ${nickname}`.trim() || '--',
        helpOwner: resellId ? captainLabel(resellId, '帮卖团长') : '本团',
        supplyOwner: supplyId ? captainLabel(supplyId, '供货团长') : '',
        orderNo: String(raw.order_sn || order?.order_sn || ''),
        handlerRole: waitingHelpSell ? '待帮卖团长处理' : '待我处理',
        buyerPhone: String(order?.buyer_phone || '')
    }
}

async function handleSearch() {
    page.value = 1
    await loadAftersales()
}

async function handleReset() {
    filters.supplyOwner = ''
    filters.activityName = '全部团购'
    filters.helpOwner = ''
    filters.orderNo = ''
    filters.orderStatus = '全部'
    filters.keyword = ''
    filters.aftersaleType = '全部'
    filters.dateRange = []
    page.value = 1
    await loadAftersales()
}

function goRefundSetting() {
    router.push({ path: '/orders/order_setting', query: { tab: 'refund' } })
}

async function loadAftersales() {
    loading.value = true
    try {
        const [aftersales, orders] = await Promise.all([
            fetchAllPagedRows('/api/after-sales'),
            fetchAllPagedRows('/api/orders').catch(() => [] as Record<string, any>[])
        ])
        const orderById = new Map<string, Record<string, any>>()
        const orderBySn = new Map<string, Record<string, any>>()
        for (const order of orders) {
            orderById.set(String(order.id), order)
            if (order.order_sn) orderBySn.set(String(order.order_sn), order)
        }
        rows.value = aftersales.map(item => {
            const order = orderById.get(String(item.order_id)) || orderBySn.get(String(item.order_sn || ''))
            return mapAftersaleRow(item, order)
        })
    } catch (err: any) {
        rows.value = []
        ElMessage.error(err?.message || '加载售后列表失败')
    } finally {
        loading.value = false
    }
}

function expectedStatus(action: 'approve' | 'reject') {
    return action === 'approve' ? 4 : 3
}

function readReviewedStatus(result: Record<string, any> | null | undefined) {
    const afterSale = result?.afterSale || result?.after_sale || result
    return Number(afterSale?.status)
}

async function reviewRow(row: AftersaleRow, action: 'approve' | 'reject') {
    const actionText = action === 'approve' ? '通过' : '驳回'
    try {
        await ElMessageBox.confirm(`确认${actionText}售后单 ${row.orderNo || row.id}？原因：${row.reason || '--'}`, `售后${actionText}`, {
            confirmButtonText: actionText,
            cancelButtonText: '取消',
            type: 'warning'
        })
    } catch {
        return
    }

    reviewingId.value = row.id
    try {
        const result = await reviewAftersaleRemote(row.id, action)
        const reviewedStatus = readReviewedStatus(result)
        await loadAftersales()
        const latest = rows.value.find(item => item.id === row.id)
        const persisted =
            reviewedStatus === expectedStatus(action) ||
            latest?.aftersaleStatus === (action === 'approve' ? '已完成' : '已拒绝')
        if (!persisted) {
            ElMessage.error(`${actionText}未生效，请刷新后重试`)
            return
        }
        ElMessage.success(action === 'approve' ? '已通过退款申请' : '已驳回退款申请')
    } catch (err: any) {
        ElMessage.error(err?.message || `${actionText}失败`)
        await loadAftersales()
    } finally {
        reviewingId.value = ''
    }
}

function openAftersaleDetail(row: AftersaleRow) {
    detailRow.value = row
    detailVisible.value = true
}

async function reviewFromDetail(action: 'approve' | 'reject') {
    if (!detailRow.value) return
    const row = detailRow.value
    detailVisible.value = false
    await reviewRow(row, action)
}

onMounted(() => {
    loadAftersales()
})
</script>

<style scoped lang="scss">
.dtt-page {
    padding-right: 66px;
}
.detail-grid {
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 13px;
    color: #303133;
    line-height: 1.5;
}
.detail-grid span {
    display: inline-block;
    width: 88px;
    color: #909399;
}
.ktt-notice-banner {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    background: #fffbe6;
    border: 1px solid #ffe58f;
    border-radius: 4px;
    font-size: 13px;
    color: #303133;
}
.ktt-notice-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #faad14;
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    flex-shrink: 0;
}
.ktt-notice-link {
    padding: 0;
    font-size: 13px;
}
.ktt-filter-card {
    padding: 18px 20px;
}
.ktt-filter-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px 20px;
}
.ktt-filter-item {
    display: flex;
    align-items: center;
    gap: 10px;
}
.ktt-label {
    width: 60px;
    text-align: right;
    font-size: 13px;
    color: #303133;
    flex-shrink: 0;
}
.ktt-ctrl {
    flex: 1;
    min-width: 0;
}
.ktt-filter-actions {
    margin-top: 14px;
    padding-left: 70px;
    display: flex;
    gap: 10px;
}
.aftersale-tabs-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    border-bottom: 1px solid #ebeef5;
    margin-bottom: 14px;
}
.aftersale-tabs {
    flex: 1;
    :deep(.el-tabs__header) {
        margin: 0;
    }
    :deep(.el-tabs__nav-wrap::after) {
        display: none;
    }
}
.sub-pill-bar {
    display: inline-flex;
    margin-bottom: 14px;
}
.sub-pill {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 32px;
    padding: 0 16px;
    background: #fff;
    border: 1px solid #dcdfe6;
    margin-left: -1px;
    font-size: 13px;
    color: #303133;
    cursor: pointer;
    &:first-child {
        margin-left: 0;
        border-radius: 3px 0 0 3px;
    }
    &:last-child {
        border-radius: 0 3px 3px 0;
    }
    &.active {
        position: relative;
        z-index: 1;
        color: var(--el-color-primary);
        border-color: var(--el-color-primary);
        background: #fff;
    }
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
.row-actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
}
.row-actions :deep(.el-button) {
    margin: 0;
    padding: 0;
    height: auto;
}
.goods-cell {
    line-height: 1.4;
}
.goods-sub {
    color: #909399;
    font-size: 12px;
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
