<template>
    <div class="dtt-page integral-order-page">
        <div class="dtt-card notice-card">
            <el-alert type="warning" :closable="false" show-icon>
                <template #title>
                    <span>用户真实手机号将改为“中间4位数字打码”的形式,同时新增“虚拟手机号”。</span>
                    <el-button link type="primary" @click="virtualNoticeVisible = true">前往查看</el-button>
                </template>
            </el-alert>
        </div>

        <div class="dtt-card">
            <div class="quick-filter-row">
                <span class="quick-label">快速筛选</span>
                <el-radio-group v-model="quickTab" size="small" @change="onQuickTabChange">
                    <el-radio-button v-for="tab in quickTabs" :key="tab" :value="tab" :label="tab" />
                </el-radio-group>
            </div>

            <el-form :model="draft" class="order-filter-grid" label-width="96px" size="small">
                <el-form-item label="活动名称">
                    <el-select v-model="draft.activityTitle" placeholder="请输入搜索活动名称" clearable filterable style="width: 100%">
                        <el-option v-for="act in activityOptions" :key="act" :label="act" :value="act" />
                    </el-select>
                </el-form-item>
                <el-form-item label="订单类型">
                    <el-select v-model="draft.orderType" placeholder="请选择订单类型" clearable style="width: 100%">
                        <el-option label="积分兑换" value="积分兑换" />
                    </el-select>
                </el-form-item>
                <el-form-item label="订单状态">
                    <el-select v-model="draft.orderStatus" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in orderStatusOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="发货时效">
                    <el-select v-model="draft.shipUrgency" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in shipUrgencyOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="物流类型">
                    <el-select v-model="draft.logisticsType" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in logisticsTypeOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="自定义跟团号">
                    <div class="range-input-group">
                        <el-input v-model="draft.followNoMin" placeholder="开始跟团号" clearable />
                        <span class="range-sep">-</span>
                        <el-input v-model="draft.followNoMax" placeholder="结束跟团号" clearable />
                    </div>
                </el-form-item>
                <el-form-item label="搜索">
                    <el-input
                        v-model="draft.keyword"
                        placeholder="跟团号/手机号/微信名/姓名/商品"
                        clearable
                        @keyup.enter="searchOrders"
                    />
                </el-form-item>
                <el-form-item label="订单编号">
                    <el-input v-model="draft.orderNo" placeholder="请输入订单编号" clearable />
                </el-form-item>
                <el-form-item label="商品">
                    <div class="inline-with-link">
                        <el-select v-model="draft.goodsName" placeholder="请选择商品" clearable filterable style="flex: 1">
                            <el-option v-for="g in goodsOptions" :key="g" :label="g" :value="g" />
                        </el-select>
                        <el-button link type="primary" size="small" @click="openGoodsDetailHint">详情</el-button>
                    </div>
                </el-form-item>
                <el-form-item label="自提点">
                    <el-select
                        v-model="draft.siteNames"
                        multiple
                        collapse-tags
                        placeholder="请选择自提点(最多20个)"
                        clearable
                        style="width: 100%"
                    >
                        <el-option v-for="s in siteOptions" :key="s" :label="s" :value="s" />
                    </el-select>
                </el-form-item>
                <el-form-item label="虚拟号状态">
                    <el-select v-model="draft.virtualPhoneStatus" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in virtualPhoneStatusOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="选择日期" class="filter-date-span">
                    <div class="date-combo-group">
                        <el-select v-model="draft.datePreset" style="width: 112px; flex-shrink: 0" @change="applyDatePreset">
                            <el-option label="近3个月内" value="近3个月内" />
                            <el-option label="近1个月内" value="近1个月内" />
                            <el-option label="近7天内" value="近7天内" />
                            <el-option label="全部" value="全部" />
                        </el-select>
                        <el-date-picker
                            v-model="draft.dateRange"
                            type="daterange"
                            range-separator="~"
                            start-placeholder="开始时间"
                            end-placeholder="结束时间"
                            value-format="YYYY-MM-DD"
                            style="flex: 1; min-width: 190px"
                            @change="draft.datePreset = '自定义'"
                        />
                    </div>
                </el-form-item>
                <el-form-item class="filter-actions-item" label-width="0">
                    <el-button type="primary" @click="searchOrders">查询</el-button>
                    <el-button @click="resetQuery">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <div class="dtt-card">
            <el-alert
                v-if="pageError"
                type="error"
                :title="pageError"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />
            <el-alert
                v-if="capabilityHint"
                type="warning"
                :title="capabilityHint"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />

            <el-tabs v-model="subTab" class="order-sub-tabs" @tab-change="page = 1">
                <el-tab-pane label="全部" name="全部" />
                <el-tab-pane label="待退款" name="待退款" />
                <el-tab-pane label="已退款" name="已退款" />
                <el-tab-pane label="已取消" name="已取消" />
                <el-tab-pane label="备注" name="备注" />
            </el-tabs>

            <div class="order-toolbar-row">
                <el-button size="small" @click="handleExport">批量导出订单</el-button>
                <el-button size="small" @click="handleApplyVirtualPhone">批量申请虚拟号</el-button>
            </div>

            <el-table
                v-loading="loading"
                :data="pagedList"
                border
                stripe
                empty-text="暂无数据"
                class="order-compact-table"
                style="width: 100%"
                @selection-change="(rows: IntegralOrderRow[]) => (selectedRows = rows)"
            >
                <el-table-column type="selection" width="42" />
                <el-table-column label="活动标题" min-width="120">
                    <template #default="{ row }">
                        <div class="cell-title">{{ row.activityTitle }}</div>
                        <div class="cell-sub">{{ row.orderNo }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="ownerName" label="所属团长" min-width="84" />
                <el-table-column label="跟团号/昵称" min-width="96">
                    <template #default="{ row }">
                        <div>{{ row.followNo }}</div>
                        <div class="cell-sub">{{ row.nickname }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="收件人信息" min-width="132">
                    <template #default="{ row }">
                        <div>{{ row.receiverName || '--' }} {{ row.receiverPhoneMasked }}</div>
                        <div class="cell-sub">{{ row.address || '--' }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="112">
                    <template #default="{ row }">
                        <div>{{ row.goodsName }}</div>
                        <div class="cell-sub">x{{ row.quantity }} · {{ row.points }} 积分</div>
                    </template>
                </el-table-column>
                <el-table-column label="订单金额" min-width="78">
                    <template #default="{ row }">
                        <div>{{ row.points }} 积分</div>
                    </template>
                </el-table-column>
                <el-table-column label="物流类型" min-width="78">
                    <template #default="{ row }">
                        <div>{{ row.logisticsType }}</div>
                        <div v-if="row.expressNo" class="cell-sub">{{ row.expressCompany }} {{ row.expressNo }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="remark" label="备注" min-width="64" show-overflow-tooltip>
                    <template #default="{ row }">{{ row.remark || '' }}</template>
                </el-table-column>
                <el-table-column label="下单时间" min-width="92">
                    <template #default="{ row }">
                        <div>{{ (row.orderTime || '').split(' ')[0] }}</div>
                        <div class="cell-sub">{{ (row.orderTime || '').split(' ')[1] || '' }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="订单状态" min-width="88" class-name="col-order-status">
                    <template #default="{ row }">
                        <el-tag :type="statusTagType(row.rawStatus)" size="small">{{ row.orderStatus }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="72" class-name="col-order-actions">
                    <template #default="{ row }">
                        <div class="op-stack">
                            <el-button link type="primary" size="small" @click="openDetail(row)">详情</el-button>
                            <el-button
                                v-if="row.rawStatus === 'pending_ship' && row.fulfillType === 'express'"
                                link
                                type="primary"
                                size="small"
                                @click="openShipDialog(row)"
                            >
                                发货
                            </el-button>
                            <el-button v-if="canVerify(row)" link type="primary" size="small" @click="openVerifyDialog(row)">
                                核销
                            </el-button>
                            <el-button
                                v-if="row.rawStatus === 'pending_ship' || row.rawStatus === 'shipped'"
                                link
                                type="danger"
                                size="small"
                                @click="openCancelDialog(row)"
                            >
                                取消
                            </el-button>
                        </div>
                    </template>
                </el-table-column>
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ filteredList.length }} 条</span>
                <span>每页</span>
                <el-select v-model="pageSize" class="page-size-select" size="small" @change="onPageSizeChange">
                    <el-option :value="10" label="10" />
                    <el-option :value="20" label="20" />
                    <el-option :value="50" label="50" />
                </el-select>
                <span>条</span>
                <el-pagination
                    v-model:current-page="page"
                    :page-size="pageSize"
                    layout="prev, pager, next"
                    :total="filteredList.length"
                />
            </div>
        </div>

        <el-dialog v-model="virtualNoticeVisible" title="虚拟手机号说明" width="480px">
            <p>用户真实手机号将改为“中间4位数字打码”的形式,同时新增“虚拟手机号”。</p>
            <p>当前积分商城订单接口未返回虚拟号字段，列表按真实收件手机号中间 4 位打码展示。</p>
        </el-dialog>

        <el-dialog v-model="goodsHintVisible" title="商品详情" width="420px">
            <p v-if="draft.goodsName">已选商品：{{ draft.goodsName }}</p>
            <p v-else>请先选择商品后再查看详情。</p>
        </el-dialog>

        <el-dialog v-model="detailVisible" title="兑换订单详情" width="560px">
            <el-descriptions v-if="activeOrder" :column="1" border>
                <el-descriptions-item label="订单号">{{ activeOrder.orderNo }}</el-descriptions-item>
                <el-descriptions-item label="商品">{{ activeOrder.goodsName }} × {{ activeOrder.quantity }}</el-descriptions-item>
                <el-descriptions-item label="消耗积分">{{ activeOrder.points }}（单价 {{ activeOrder.unitPoints }}）</el-descriptions-item>
                <el-descriptions-item label="买家">{{ activeOrder.nickname || '--' }} {{ activeOrder.buyerPhoneMasked }}</el-descriptions-item>
                <el-descriptions-item label="履约方式">{{ activeOrder.logisticsType }}</el-descriptions-item>
                <el-descriptions-item label="状态">{{ activeOrder.orderStatus }}</el-descriptions-item>
                <el-descriptions-item label="收件人">{{ activeOrder.receiverName || '--' }} {{ activeOrder.receiverPhoneMasked }}</el-descriptions-item>
                <el-descriptions-item label="收件地址">{{ activeOrder.address || '--' }}</el-descriptions-item>
                <el-descriptions-item label="快递">{{ activeOrder.expressCompany || '--' }} {{ activeOrder.expressNo }}</el-descriptions-item>
                <el-descriptions-item label="核销码">{{ activeOrder.verifyCode || '--' }}</el-descriptions-item>
                <el-descriptions-item label="备注">{{ activeOrder.remark || '--' }}</el-descriptions-item>
                <el-descriptions-item label="下单时间">{{ activeOrder.orderTime || '--' }}</el-descriptions-item>
                <el-descriptions-item label="发货时间">{{ activeOrder.shippedAt || '--' }}</el-descriptions-item>
                <el-descriptions-item label="核销时间">{{ activeOrder.verifiedAt || '--' }}</el-descriptions-item>
                <el-descriptions-item label="取消时间">{{ activeOrder.cancelledAt || '--' }}</el-descriptions-item>
                <el-descriptions-item label="取消原因">{{ activeOrder.cancelReason || '--' }}</el-descriptions-item>
            </el-descriptions>
        </el-dialog>

        <el-dialog v-model="shipVisible" title="兑换订单发货" width="460px" destroy-on-close>
            <el-form :model="shipForm" label-width="90px">
                <el-form-item label="快递公司">
                    <el-input v-model="shipForm.expressCompany" maxlength="60" placeholder="选填" />
                </el-form-item>
                <el-form-item label="运单号">
                    <el-input v-model="shipForm.expressNo" maxlength="80" placeholder="选填" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="shipVisible = false">取消</el-button>
                <el-button type="primary" :loading="acting" @click="submitShip">确认发货</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="verifyVisible" title="核销兑换订单" width="460px" destroy-on-close>
            <el-form :model="verifyForm" label-width="90px">
                <el-form-item label="核销码">
                    <el-input v-model="verifyForm.verifyCode" placeholder="如订单有核销码请填写" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="verifyVisible = false">取消</el-button>
                <el-button type="primary" :loading="acting" @click="submitVerify">确认核销</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="cancelVisible" title="取消兑换订单" width="460px" destroy-on-close>
            <el-form :model="cancelForm" label-width="90px">
                <el-form-item label="取消原因">
                    <el-input v-model="cancelForm.reason" type="textarea" :rows="3" maxlength="200" show-word-limit placeholder="选填" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="cancelVisible = false">再想想</el-button>
                <el-button type="danger" :loading="acting" @click="submitCancel">确认取消并退回积分</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
    cancelPointsOrder,
    fetchAllPointsOrders,
    fetchPointsGoods,
    formatApiDateTime,
    fulfillTypeLabel,
    pointsOrderStatusLabel,
    shipPointsOrder,
    verifyPointsOrder,
    type PointsOrder,
    type PointsOrderStatus,
} from '@/api/dtt/membershipPoints'
import { fetchPickupPointsPage } from '@/api/dtt/realApi'
import { exportCsv } from '@/api/dtt/orders'
import { getStoredUser } from '@/api/dtt/request'

interface IntegralOrderRow {
    id: number
    orderNo: string
    activityTitle: string
    ownerName: string
    followNo: string
    nickname: string
    receiverName: string
    receiverPhone: string
    receiverPhoneMasked: string
    buyerPhone: string
    buyerPhoneMasked: string
    address: string
    goodsName: string
    quantity: number
    unitPoints: number
    points: number
    logisticsType: string
    fulfillType: PointsOrder['fulfillType']
    expressCompany: string
    expressNo: string
    remark: string
    orderTime: string
    orderDate: string
    orderStatus: string
    rawStatus: PointsOrderStatus
    shipUrgency: string
    virtualPhoneStatus: string
    siteName: string
    orderType: string
    verifyCode: string
    shippedAt: string
    verifiedAt: string
    cancelledAt: string
    cancelReason: string
    createdAtMs: number
}

interface FilterState {
    activityTitle: string
    orderType: string
    orderStatus: string
    shipUrgency: string
    logisticsType: string
    followNoMin: string
    followNoMax: string
    keyword: string
    orderNo: string
    goodsName: string
    siteNames: string[]
    virtualPhoneStatus: string
    datePreset: string
    dateRange: string[]
}

const setDttHeaderTitle = inject<(title: string | null) => void>('setDttHeaderTitle')

const loading = ref(false)
const acting = ref(false)
const pageError = ref('')
const rawOrders = ref<PointsOrder[]>([])
const goodsCatalog = ref<string[]>([])
const siteCatalog = ref<string[]>([])
const selectedRows = ref<IntegralOrderRow[]>([])
const page = ref(1)
const pageSize = ref(20)
const quickTabs = ['全部', '待发货', '超过72小时未发货', '即将逾期发货', '已逾期发货']
const quickTab = ref('全部')
const subTab = ref('全部')
const orderStatusOptions = ['全部', '待发货', '已发货', '已核销', '已取消']
const shipUrgencyOptions = ['全部', '超过72小时未发货', '即将逾期发货', '已逾期发货']
const logisticsTypeOptions = ['全部', '快递发货', '到店核销']
const virtualPhoneStatusOptions = ['全部', '未申请', '已申请', '已过期']

const draft = reactive<FilterState>(emptyFilters())
const applied = reactive<FilterState>(emptyFilters())

const virtualNoticeVisible = ref(false)
const goodsHintVisible = ref(false)
const detailVisible = ref(false)
const shipVisible = ref(false)
const verifyVisible = ref(false)
const cancelVisible = ref(false)
const activeOrder = ref<IntegralOrderRow | null>(null)
const shipForm = reactive({ expressCompany: '', expressNo: '' })
const verifyForm = reactive({ verifyCode: '' })
const cancelForm = reactive({ reason: '' })

function emptyFilters(): FilterState {
    return {
        activityTitle: '',
        orderType: '',
        orderStatus: '全部',
        shipUrgency: '全部',
        logisticsType: '全部',
        followNoMin: '',
        followNoMax: '',
        keyword: '',
        orderNo: '',
        goodsName: '',
        siteNames: [],
        virtualPhoneStatus: '全部',
        datePreset: '近3个月内',
        dateRange: presetRange('近3个月内'),
    }
}

function copyFilters(from: FilterState, to: FilterState) {
    to.activityTitle = from.activityTitle
    to.orderType = from.orderType
    to.orderStatus = from.orderStatus
    to.shipUrgency = from.shipUrgency
    to.logisticsType = from.logisticsType
    to.followNoMin = from.followNoMin
    to.followNoMax = from.followNoMax
    to.keyword = from.keyword
    to.orderNo = from.orderNo
    to.goodsName = from.goodsName
    to.siteNames = [...from.siteNames]
    to.virtualPhoneStatus = from.virtualPhoneStatus
    to.datePreset = from.datePreset
    to.dateRange = [...(from.dateRange || [])]
}

function pad(n: number) {
    return String(n).padStart(2, '0')
}

function fmtDate(d: Date) {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function addDays(d: Date, n: number) {
    const x = new Date(d)
    x.setDate(x.getDate() + n)
    return x
}

function presetRange(preset: string): string[] {
    const now = new Date()
    if (preset === '近7天内') return [fmtDate(addDays(now, -6)), fmtDate(now)]
    if (preset === '近1个月内') {
        const s = new Date(now)
        s.setMonth(s.getMonth() - 1)
        return [fmtDate(addDays(s, 1)), fmtDate(now)]
    }
    if (preset === '近3个月内') {
        const s = new Date(now)
        s.setMonth(s.getMonth() - 3)
        return [fmtDate(addDays(s, 1)), fmtDate(now)]
    }
    return []
}

function applyDatePreset() {
    draft.dateRange = presetRange(draft.datePreset)
}

function maskPhone(phone: string): string {
    const digits = String(phone || '').replace(/\D/g, '')
    if (digits.length >= 7) return `${digits.slice(0, 3)}****${digits.slice(-4)}`
    return phone || '--'
}

function parseTimeMs(raw: string): number {
    const text = String(raw || '').trim()
    if (!text) return 0
    if (/[zZ]|[+-]\d{2}:?\d{2}$/.test(text)) {
        const t = new Date(text).getTime()
        return Number.isNaN(t) ? 0 : t
    }
    const iso = text.includes('T') ? text : text.replace(' ', 'T')
    const t = new Date(`${iso}Z`).getTime()
    return Number.isNaN(t) ? 0 : t
}

function shipUrgencyOf(order: PointsOrder): string {
    if (order.status !== 'pending_ship') return '正常'
    const created = parseTimeMs(order.createdAt)
    if (!created) return '正常'
    const hours = (Date.now() - created) / 36e5
    if (hours >= 72) return '超过72小时未发货'
    return '正常'
}

function ownerName(): string {
    const user = getStoredUser<Record<string, unknown>>()
    return String(user?.nickname || user?.shopName || user?.realName || '团长')
}

function toRow(order: PointsOrder): IntegralOrderRow {
    const orderTime = formatApiDateTime(order.createdAt)
    return {
        id: order.id,
        orderNo: order.orderSn,
        activityTitle: order.goodsTitle || '积分商城',
        ownerName: ownerName(),
        followNo: '--',
        nickname: order.buyerNickname || '--',
        receiverName: order.receiverName,
        receiverPhone: order.receiverPhone,
        receiverPhoneMasked: maskPhone(order.receiverPhone || order.buyerPhone),
        buyerPhone: order.buyerPhone,
        buyerPhoneMasked: maskPhone(order.buyerPhone),
        address: order.receiverAddress,
        goodsName: order.goodsTitle,
        quantity: order.quantity,
        unitPoints: order.unitPoints,
        points: order.totalPoints,
        logisticsType: fulfillTypeLabel(order.fulfillType),
        fulfillType: order.fulfillType,
        expressCompany: order.expressCompany,
        expressNo: order.expressNo,
        remark: order.remark,
        orderTime: orderTime === '--' ? '' : orderTime,
        orderDate: orderTime === '--' ? '' : orderTime.slice(0, 10),
        orderStatus: pointsOrderStatusLabel(order.status),
        rawStatus: order.status,
        shipUrgency: shipUrgencyOf(order),
        virtualPhoneStatus: '未申请',
        siteName: '',
        orderType: '积分兑换',
        verifyCode: order.verifyCode,
        shippedAt: formatMaybeTime(order.shippedAt),
        verifiedAt: formatMaybeTime(order.verifiedAt),
        cancelledAt: formatMaybeTime(order.cancelledAt),
        cancelReason: order.cancelReason,
        createdAtMs: parseTimeMs(order.createdAt),
    }
}

function formatMaybeTime(raw: string): string {
    const text = formatApiDateTime(raw)
    return !raw || text === '--' ? '' : text
}

const rows = computed(() => rawOrders.value.map(toRow))
const activityOptions = computed(() => [...new Set(rows.value.map((r) => r.activityTitle).filter(Boolean))])
const goodsOptions = computed(() => {
    const fromOrders = rows.value.map((r) => r.goodsName).filter(Boolean)
    return [...new Set([...goodsCatalog.value, ...fromOrders])]
})
const siteOptions = computed(() => siteCatalog.value)

const UNSUPPORTED_SHIP_URGENCY = new Set(['即将逾期发货', '已逾期发货'])

function unsupportedCapabilityLabels(): string[] {
    const labels: string[] = []
    if (UNSUPPORTED_SHIP_URGENCY.has(quickTab.value)) labels.push(`快速筛选「${quickTab.value}」`)
    if (subTab.value === '待退款' || subTab.value === '已退款') labels.push(`标签「${subTab.value}」`)
    if (applied.followNoMin.trim() || applied.followNoMax.trim()) labels.push('自定义跟团号')
    if (applied.siteNames.length > 0) labels.push('自提点')
    if (applied.virtualPhoneStatus && applied.virtualPhoneStatus !== '全部') labels.push('虚拟号状态')
    if (UNSUPPORTED_SHIP_URGENCY.has(applied.shipUrgency)) labels.push(`发货时效「${applied.shipUrgency}」`)
    return labels
}

const capabilityHint = computed(() => {
    const labels = unsupportedCapabilityLabels()
    if (!labels.length) return ''
    return `${labels.join('、')}：后端尚未提供对应字段，这项能力目前不可用。页面未按该条件过滤，真实订单仍会显示。`
})

const filteredList = computed(() => {
    return rows.value.filter((item) => {
        if (quickTab.value === '待发货' && item.rawStatus !== 'pending_ship') return false
        if (quickTab.value === '超过72小时未发货' && item.shipUrgency !== '超过72小时未发货') return false

        if (subTab.value === '已取消' && item.rawStatus !== 'cancelled') return false
        if (subTab.value === '备注' && !item.remark) return false

        if (applied.activityTitle && item.activityTitle !== applied.activityTitle) return false
        if (applied.orderType && item.orderType !== applied.orderType) return false
        if (applied.orderStatus && applied.orderStatus !== '全部' && item.orderStatus !== applied.orderStatus) return false
        if (applied.shipUrgency === '超过72小时未发货' && item.shipUrgency !== '超过72小时未发货') return false
        if (applied.logisticsType && applied.logisticsType !== '全部' && item.logisticsType !== applied.logisticsType) return false
        if (applied.keyword.trim()) {
            const kw = applied.keyword.trim().toLowerCase()
            const hay = [
                item.followNo,
                item.receiverPhone,
                item.buyerPhone,
                item.nickname,
                item.receiverName,
                item.goodsName,
                item.orderNo,
            ]
                .join(' ')
                .toLowerCase()
            if (!hay.includes(kw)) return false
        }
        if (applied.orderNo && !item.orderNo.includes(applied.orderNo.trim())) return false
        if (applied.goodsName && item.goodsName !== applied.goodsName) return false
        if (applied.dateRange && applied.dateRange.length === 2 && item.orderDate) {
            if (item.orderDate < applied.dateRange[0] || item.orderDate > applied.dateRange[1]) return false
        }
        return true
    })
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

function errorMessage(err: unknown, fallback: string): string {
    return err instanceof Error && err.message ? err.message : fallback
}

function statusTagType(status: PointsOrderStatus): 'warning' | 'success' | 'info' | 'danger' {
    if (status === 'pending_ship') return 'warning'
    if (status === 'shipped') return 'success'
    if (status === 'verified') return 'info'
    return 'danger'
}

function canVerify(row: IntegralOrderRow): boolean {
    if (row.rawStatus !== 'pending_ship' && row.rawStatus !== 'shipped') return false
    return row.fulfillType === 'verify' || row.rawStatus === 'shipped'
}

async function loadOrders() {
    loading.value = true
    pageError.value = ''
    try {
        rawOrders.value = await fetchAllPointsOrders()
    } catch (err) {
        rawOrders.value = []
        pageError.value = errorMessage(err, '积分商城订单加载失败')
        ElMessage.error(pageError.value)
    } finally {
        loading.value = false
    }
}

async function loadFilterOptions() {
    try {
        const goods = await fetchPointsGoods({ page: 1, pageSize: 100 })
        goodsCatalog.value = goods.list.map((g) => g.title).filter(Boolean)
    } catch {
        goodsCatalog.value = []
    }
    try {
        const sites = await fetchPickupPointsPage({ page: 1, pageSize: 100 })
        siteCatalog.value = (sites.list || []).map((s) => String(s.name || '')).filter(Boolean)
    } catch {
        siteCatalog.value = []
    }
}

function onQuickTabChange() {
    page.value = 1
}

function searchOrders() {
    copyFilters(draft, applied)
    page.value = 1
    void loadOrders()
}

function resetQuery() {
    copyFilters(emptyFilters(), draft)
    copyFilters(draft, applied)
    quickTab.value = '全部'
    subTab.value = '全部'
    page.value = 1
    void loadOrders()
}

function onPageSizeChange() {
    page.value = 1
}

function openGoodsDetailHint() {
    goodsHintVisible.value = true
}

function handleExport() {
    const source = selectedRows.value.length ? selectedRows.value : filteredList.value
    if (!source.length) {
        ElMessage.warning('当前没有可导出的积分商城订单')
        return
    }
    exportCsv(
        'datuantuan-integral-orders.csv',
        ['订单编号', '活动标题', '所属团长', '昵称', '收件人', '手机号', '商品', '数量', '积分', '物流类型', '备注', '下单时间', '订单状态'],
        source.map((row) => [
            row.orderNo,
            row.activityTitle,
            row.ownerName,
            row.nickname,
            row.receiverName,
            row.receiverPhoneMasked,
            row.goodsName,
            row.quantity,
            row.points,
            row.logisticsType,
            row.remark,
            row.orderTime,
            row.orderStatus,
        ]),
    )
}

function handleApplyVirtualPhone() {
    ElMessage.warning('无法批量申请虚拟号：后端尚未提供积分商城订单的虚拟号申请能力，本次没有提交任何申请。')
}

function openDetail(row: IntegralOrderRow) {
    activeOrder.value = row
    detailVisible.value = true
}

function openShipDialog(row: IntegralOrderRow) {
    activeOrder.value = row
    shipForm.expressCompany = row.expressCompany
    shipForm.expressNo = row.expressNo
    shipVisible.value = true
}

function openVerifyDialog(row: IntegralOrderRow) {
    activeOrder.value = row
    verifyForm.verifyCode = ''
    verifyVisible.value = true
}

function openCancelDialog(row: IntegralOrderRow) {
    activeOrder.value = row
    cancelForm.reason = ''
    cancelVisible.value = true
}

async function submitShip() {
    if (!activeOrder.value) return
    acting.value = true
    try {
        await shipPointsOrder(activeOrder.value.id, {
            expressCompany: shipForm.expressCompany.trim() || undefined,
            expressNo: shipForm.expressNo.trim() || undefined,
        })
        ElMessage.success('订单已发货')
        shipVisible.value = false
        await loadOrders()
    } catch (err) {
        ElMessage.error(errorMessage(err, '发货失败'))
    } finally {
        acting.value = false
    }
}

async function submitVerify() {
    if (!activeOrder.value) return
    acting.value = true
    try {
        await verifyPointsOrder(activeOrder.value.id, {
            verifyCode: verifyForm.verifyCode.trim() || undefined,
        })
        ElMessage.success('订单已核销')
        verifyVisible.value = false
        await loadOrders()
    } catch (err) {
        ElMessage.error(errorMessage(err, '核销失败'))
    } finally {
        acting.value = false
    }
}

async function submitCancel() {
    if (!activeOrder.value) return
    acting.value = true
    try {
        const result = await cancelPointsOrder(activeOrder.value.id, {
            reason: cancelForm.reason.trim() || undefined,
        })
        ElMessage.success(`订单已取消，退回 ${result.refundedPoints} 积分，买家余额 ${result.pointsBalanceAfter}`)
        cancelVisible.value = false
        await loadOrders()
    } catch (err) {
        ElMessage.error(errorMessage(err, '取消订单失败'))
    } finally {
        acting.value = false
    }
}

onMounted(() => {
    setDttHeaderTitle?.('订单管理 > 积分商城订单')
    copyFilters(draft, applied)
    void loadFilterOptions()
    void loadOrders()
})

onUnmounted(() => {
    setDttHeaderTitle?.(null)
})
</script>

<style scoped lang="scss">
.integral-order-page {
    padding-right: 66px;
}
.notice-card {
    padding: 10px 16px;
}
.quick-filter-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
}
.quick-label {
    color: #646a73;
    font-size: 13px;
    flex-shrink: 0;
}
.order-filter-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 4px 12px;
}
.filter-date-span {
    grid-column: span 2;
}
.filter-actions-item {
    display: flex;
    align-items: center;
}
.range-input-group,
.inline-with-link,
.date-combo-group {
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
}
.range-sep {
    color: #909399;
}
.order-toolbar-row {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin: 8px 0 12px;
}
.order-compact-table :deep(.el-table__cell) {
    font-size: 12px;
}
.order-compact-table :deep(th.el-table__cell) {
    white-space: nowrap;
}
.op-stack {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
}
.op-stack .el-button {
    margin-left: 0;
    padding: 0;
}
.cell-title {
    line-height: 1.4;
}
.cell-sub {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
.pager-row {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 6px;
    margin-top: 16px;
    font-size: 13px;
    color: #646a73;
}
.page-size-select {
    width: 72px;
}
@media (max-width: 1500px) {
    .order-filter-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}
</style>
