<template>
    <div class="dtt-page">
        <div class="dtt-card order-notice-stack">
            <el-alert type="warning" :closable="false" show-icon>
                <template #title>
                    <span>通知：用户真实手机号将改为“中间4位数字打码”的形式，同时新增“虚拟手机号”</span>
                    <el-button link type="primary" @click="showVirtualPhoneNotice">前往查看</el-button>
                </template>
            </el-alert>
        </div>

        <div class="dtt-card">
            <div class="quick-filter-row">
                <span class="quick-label">快速筛选</span>
                <el-radio-group v-model="quickTab" size="small" @change="handleSearch">
                    <el-radio-button v-for="tab in quickTabs" :key="tab" :value="tab" :label="tab" />
                </el-radio-group>
            </div>

            <el-form :model="filters" class="order-filter-grid channel-mall" label-width="84px" size="small">
                <el-form-item label="活动名称">
                    <el-select v-model="filters.activityTitle" placeholder="请输入搜索活动名称" clearable filterable style="width: 100%">
                        <el-option v-for="act in activityOptions" :key="act" :label="act" :value="act" />
                    </el-select>
                </el-form-item>
                <el-form-item label="订单状态">
                    <el-select v-model="filters.orderStatus" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in orderStatusOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="发货时效">
                    <el-select v-model="filters.shipUrgency" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in shipUrgencyOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="物流类型">
                    <el-select v-model="filters.logisticsType" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in logisticsTypeOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="搜索">
                    <el-input v-model="filters.keyword" placeholder="跟团号/手机号/微信名/姓名/商品" clearable @keyup.enter="handleSearch" />
                </el-form-item>
                <el-form-item label="订单编号">
                    <el-input v-model="filters.orderNo" placeholder="请输入订单编号" clearable @keyup.enter="handleSearch" />
                </el-form-item>
                <el-form-item label="商品">
                    <div class="inline-with-link">
                        <el-select v-model="filters.goodsName" placeholder="请选择商品" clearable filterable style="flex: 1">
                            <el-option v-for="g in goodsOptions" :key="g" :label="g" :value="g" />
                        </el-select>
                    </div>
                </el-form-item>
                <el-form-item label="自提点">
                    <el-select v-model="filters.siteNames" multiple collapse-tags placeholder="请选择自提点(最多20个)" clearable style="width: 100%">
                        <el-option v-for="s in siteOptions" :key="s" :label="s" :value="s" />
                    </el-select>
                </el-form-item>
                <el-form-item label="虚拟号状态">
                    <el-select v-model="filters.virtualPhoneStatus" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in virtualPhoneStatusOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="选择日期" class="filter-date-span">
                    <div class="date-combo-group">
                        <el-select v-model="filters.datePreset" style="width: 112px; flex-shrink: 0">
                            <el-option label="近3个月内" value="近3个月内" />
                            <el-option label="近1个月内" value="近1个月内" />
                            <el-option label="近7天内" value="近7天内" />
                            <el-option label="全部" value="全部" />
                        </el-select>
                        <el-date-picker
                            v-model="filters.dateRange"
                            type="daterange"
                            range-separator="~"
                            start-placeholder="开始时间"
                            end-placeholder="结束时间"
                            value-format="YYYY-MM-DD"
                            style="flex: 1; min-width: 190px"
                        />
                    </div>
                </el-form-item>
                <el-form-item label="售后状态">
                    <el-select v-model="filters.aftersaleStatus" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in aftersaleStatusOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item class="filter-actions-item" label-width="0">
                    <el-button type="primary" @click="handleSearch">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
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

            <div class="order-tabs-row">
                <el-tabs v-model="subTab" class="order-sub-tabs" @tab-change="page = 1">
                    <el-tab-pane label="全部" name="全部" />
                    <el-tab-pane label="待退款" name="待退款" />
                    <el-tab-pane label="已退款" name="已退款" />
                    <el-tab-pane label="已取消" name="已取消" />
                    <el-tab-pane label="备注" name="备注" />
                </el-tabs>
                <div class="tabs-right-meta">
                    <span class="summary-metric">有效订单：<b>{{ validOrderCount }}</b></span>
                    <span class="summary-metric">订单总金额：<b>¥{{ totalAmount.toFixed(2) }}</b></span>
                    <span class="summary-metric">退款金额：<b>¥{{ totalRefund.toFixed(2) }}</b></span>
                </div>
            </div>

            <div class="order-toolbar-row">
                <div class="order-toolbar-left">
                    <el-button size="small" @click="openReportDialog">查看已经生成订单报表</el-button>
                </div>
                <div class="order-toolbar-right">
                    <el-button size="small" type="primary" @click="handleUnsupportedBatch('打印电子面单')">打印电子面单</el-button>
                    <el-button size="small" @click="handleUnsupportedBatch('发送通知')">发送通知</el-button>
                    <el-button size="small" @click="openBatchShipDialog('快递物流')">快递发货</el-button>
                    <el-button size="small" @click="openBatchShipDialog('其他物流')">其他物流发货</el-button>
                    <el-button size="small" @click="handleExport">批量导出订单</el-button>
                    <el-button size="small" @click="handleUnsupportedBatch('批量打印')">批量打印</el-button>
                    <el-button size="small" @click="openBatchRemarkDialog">批量备注</el-button>
                    <el-button size="small" @click="handleUnsupportedBatch('自动打单')">自动打单</el-button>
                    <el-button size="small" @click="handleApplyVirtualPhone">批量申请虚拟号</el-button>
                </div>
            </div>

            <el-table
                v-loading="loading"
                :data="pagedList"
                border
                stripe
                empty-text="暂无数据"
                class="order-compact-table"
                style="width: 100%"
                @selection-change="(rows: MallOrderRow[]) => (selectedRows = rows)"
            >
                <el-table-column type="selection" width="36" />
                <el-table-column label="店铺名称" min-width="105">
                    <template #default="{ row }">
                        <div class="cell-title">{{ row.shopName }}</div>
                        <div class="cell-sub">{{ row.orderNo }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="ownerName" label="所属团长" width="68" />
                <el-table-column label="跟团号/昵称" width="82">
                    <template #default="{ row }">
                        <div>{{ row.followNo }}</div>
                        <div class="cell-sub">{{ row.nickname }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="收件人信息" min-width="145">
                    <template #default="{ row }">
                        <div class="recv-inline">
                            <span>{{ revealedRecv[row.id] ? row.receiverName : maskName(row.receiverName) }}</span>
                            <el-button link type="primary" size="small" @click="revealedRecv[row.id] = !revealedRecv[row.id]">
                                {{ revealedRecv[row.id] ? '隐藏' : '查看' }}
                            </el-button>
                        </div>
                        <div class="cell-sub">{{ row.receiverPhone || '--' }}</div>
                        <div class="cell-sub">{{ row.address || '--' }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="115">
                    <template #default="{ row }">
                        <div v-for="item in row.items" :key="item.id">
                            <div>{{ item.goodsName }}</div>
                            <div class="cell-sub">{{ item.skuName }} × {{ item.quantity }}</div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="订单金额" width="84">
                    <template #default="{ row }">
                        <div class="price-text">￥{{ row.amount.toFixed(2) }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="物流类型" width="88">
                    <template #default="{ row }">
                        <div>{{ row.logisticsType }}</div>
                        <div v-if="row.expressNo" class="cell-sub">{{ row.expressCompany }} {{ row.expressNo }}</div>
                        <el-button
                            v-if="row.canShip"
                            link
                            type="primary"
                            size="small"
                            @click="openAddLogistics(row)"
                        >
                            添加物流信息
                        </el-button>
                    </template>
                </el-table-column>
                <el-table-column prop="remark" label="备注" min-width="64" show-overflow-tooltip>
                    <template #default="{ row }">{{ row.remark || '' }}</template>
                </el-table-column>
                <el-table-column label="下单时间" width="88">
                    <template #default="{ row }">
                        <div>{{ (row.orderTime || '').split(' ')[0] }}</div>
                        <div class="cell-sub">{{ (row.orderTime || '').split(' ')[1] || '' }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="订单状态" width="72">
                    <template #default="{ row }">
                        <el-tag :type="statusTagType(row.orderStatus)" size="small">{{ row.orderStatus }}</el-tag>
                        <div v-if="row.aftersaleStatus !== '无售后'" style="margin-top: 4px">
                            <el-tag type="danger" size="small" effect="plain">{{ row.aftersaleStatus }}</el-tag>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="126">
                    <template #default="{ row }">
                        <div class="op-grid-2col">
                            <el-button link type="primary" size="small" @click="goOrderDetail(row)">查看详情</el-button>
                            <el-button
                                v-if="row.canShip"
                                link
                                type="primary"
                                size="small"
                                @click="openSingleShip(row)"
                            >
                                发货
                            </el-button>
                            <el-button link type="primary" size="small" @click="copyOrderText(row)">复制订单</el-button>
                            <el-button
                                v-if="row.orderStatus === '待支付' || row.orderStatus === '待发货' || row.orderStatus === '已发货'"
                                link
                                type="danger"
                                size="small"
                                @click="openCancelModal(row)"
                            >
                                取消订单
                            </el-button>
                            <el-button link type="primary" size="small" @click="openSingleRemark(row)">增加备注</el-button>
                        </div>
                    </template>
                </el-table-column>
            </el-table>

            <div class="dtt-pagination pager-row">
                <span class="total-text">共有 {{ filteredList.length }} 条</span>
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :total="filteredList.length"
                    :page-sizes="[10, 20, 40]"
                    layout="sizes, prev, pager, next"
                />
            </div>
        </div>

        <el-dialog v-model="shipDialog.visible" :title="shipDialog.title" width="440px">
            <el-form :model="shipDialog" label-width="90px">
                <el-form-item label="物流公司">
                    <el-select v-model="shipDialog.expressCompany" style="width: 100%">
                        <el-option label="顺丰速运" value="顺丰速运" />
                        <el-option label="中通快递" value="中通快递" />
                        <el-option label="圆通速递" value="圆通速递" />
                        <el-option label="同城冷链专车" value="同城冷链专车" />
                    </el-select>
                </el-form-item>
                <el-form-item label="运单编号">
                    <el-input v-model="shipDialog.expressNo" placeholder="请输入快递单号" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="shipDialog.visible = false">取消</el-button>
                <el-button type="primary" :loading="acting" @click="confirmShip">确认发货</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="logisticsModal.visible" title="添加物流信息" width="440px">
            <el-form label-width="86px">
                <el-form-item label="快递单号" required>
                    <el-input v-model="logisticsModal.expressNo" placeholder="请输入" />
                </el-form-item>
                <el-form-item label="快递公司" required>
                    <el-select v-model="logisticsModal.expressCompany" placeholder="请选择" style="width: 100%">
                        <el-option label="顺丰速运" value="顺丰速运" />
                        <el-option label="中通快递" value="中通快递" />
                        <el-option label="圆通速递" value="圆通速递" />
                        <el-option label="韵达快递" value="韵达快递" />
                        <el-option label="京东物流" value="京东物流" />
                    </el-select>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="logisticsModal.visible = false">取消</el-button>
                <el-button type="primary" :loading="acting" @click="confirmAddLogistics">确认</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="cancelModal.visible" title="取消订单" width="460px">
            <el-form label-width="88px">
                <el-form-item label="取消方式">
                    <el-radio-group v-model="cancelModal.mode">
                        <el-radio value="all">全部取消</el-radio>
                        <el-radio value="single">单品取消</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="cancelModal.mode === 'single' && cancelModal.order" label="取消商品">
                    <el-checkbox-group v-model="cancelModal.selectedItemIds">
                        <el-checkbox v-for="item in cancelModal.order.items" :key="item.id" :value="item.id" :label="item.id">
                            {{ item.goodsName }} × {{ item.quantity }}
                        </el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="cancelModal.visible = false">取消</el-button>
                <el-button type="primary" :loading="acting" @click="confirmCancelOrder">确认取消</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { apiRequest, getStoredUser } from '@/api/dtt/request'
import { fenToYuan } from '@/api/dtt/money'
import { batchShipOrdersApi, updateOrderStatusApi } from '@/api/dtt/realApi'
import { fetchShopProfile } from '@/api/dtt/remainingOps'
import { chinaDateRangeDaysAgo, escapeCsvCell, formatChinaDate, formatChinaDateTime } from '@/utils/dttFormat'

interface MallOrderItem {
    id: string
    goodsName: string
    skuName: string
    quantity: number
}

interface MallOrderRow {
    id: string
    orderNo: string
    shopName: string
    activityTitle: string
    ownerName: string
    followNo: string
    nickname: string
    receiverName: string
    receiverPhone: string
    address: string
    siteName: string
    goodsName: string
    skuName: string
    quantity: number
    items: MallOrderItem[]
    amount: number
    refundAmount: number
    logisticsType: '快递物流' | '团长自提'
    expressCompany: string
    expressNo: string
    remark: string
    orderTime: string
    orderDate: string
    orderStatus: '待支付' | '待发货' | '已发货' | '已完成' | '已取消'
    aftersaleStatus: '无售后' | '待退款' | '已退款'
    shipUrgency: '正常' | '超过72小时未发货' | '即将逾期发货' | '已逾期发货'
    virtualPhoneStatus: '未申请'
    rawStatus: number
    canShip: boolean
    searchText: string
}

const router = useRouter()
const loading = ref(false)
const acting = ref(false)
const pageError = ref('')
const list = ref<MallOrderRow[]>([])
const selectedRows = ref<MallOrderRow[]>([])
const page = ref(1)
const pageSize = ref(20)
const shopName = ref('大团团精选店')
const ownerName = ref('团长')

const quickTabs = ['全部', '待发货', '超过72小时未发货', '即将逾期发货', '已逾期发货']
const quickTab = ref('全部')
const subTab = ref('全部')
const orderStatusOptions = ['全部', '待支付', '已支付，待发货', '已发货，待收货', '已收货']
const shipUrgencyOptions = ['全部', '超过72小时未发货', '已过承诺发货时间', '12小时内需要发货']
const logisticsTypeOptions = ['全部', '快递发货', '顾客自提']
const virtualPhoneStatusOptions = ['全部', '生效中', '已失效']
const aftersaleStatusOptions = ['全部', '退款待处理', '已退款']

const filters = reactive({
    activityTitle: '',
    orderStatus: '全部',
    shipUrgency: '全部',
    logisticsType: '全部',
    keyword: '',
    orderNo: '',
    goodsName: '',
    siteNames: [] as string[],
    virtualPhoneStatus: '全部',
    datePreset: '近3个月内',
    dateRange: [] as string[],
    aftersaleStatus: '全部',
})

const activityOptions = computed(() => [...new Set(list.value.map((item) => item.shopName).filter(Boolean))])
const goodsOptions = computed(() => [...new Set(list.value.flatMap((item) => item.items.map((goods) => goods.goodsName)).filter(Boolean))])
const siteOptions = computed(() => [...new Set(list.value.map((item) => item.siteName).filter(Boolean))])

function errorMessage(err: unknown, fallback: string): string {
    return err instanceof Error && err.message ? err.message : fallback
}

function pickList(result: unknown): Record<string, any>[] {
    if (Array.isArray(result)) return result as Record<string, any>[]
    if (result && typeof result === 'object' && Array.isArray((result as { list?: unknown }).list)) {
        return (result as { list: Record<string, any>[] }).list
    }
    return []
}

function mapStatus(status: number): MallOrderRow['orderStatus'] {
    if (status === 10) return '待支付'
    if (status === 30) return '已发货'
    if (status === 40) return '已完成'
    if (status === 50 || status === 60) return '已取消'
    return '待发货'
}

function parseBackendTime(raw: unknown): Date | null {
    const text = String(raw || '').trim()
    if (!text) return null
    let date: Date
    if (/[zZ]|[+-]\d{2}:?\d{2}$/.test(text)) {
        date = new Date(text)
    } else {
        const iso = text.includes('T') ? text : text.replace(' ', 'T')
        date = new Date(`${iso}Z`)
    }
    return Number.isNaN(date.getTime()) ? null : date
}

function formatOrderChinaTime(raw: unknown): string {
    const date = parseBackendTime(raw)
    return date ? formatChinaDateTime(date) : String(raw || '')
}

function hoursSince(raw: unknown): number {
    const date = parseBackendTime(raw)
    if (!date) return 0
    return (Date.now() - date.getTime()) / 36e5
}

function mapShipUrgency(status: MallOrderRow['orderStatus'], rawTime: unknown): MallOrderRow['shipUrgency'] {
    if (status !== '待发货') return '正常'
    const hours = hoursSince(rawTime)
    if (hours >= 72) return '超过72小时未发货'
    if (hours >= 60) return '即将逾期发货'
    return '正常'
}

function mapItems(row: Record<string, any>): MallOrderItem[] {
    const items = Array.isArray(row.items) ? row.items : []
    if (!items.length) {
        return [
            {
                id: `${row.id}-0`,
                goodsName: String(row.goods_title || row.goodsTitle || '店铺商品'),
                skuName: '',
                quantity: Number(row.total_quantity ?? 1) || 1,
            },
        ]
    }
    return items.map((item: Record<string, any>, index: number) => ({
        id: String(item.id || `${row.id}-${index}`),
        goodsName: String(item.goods_title || item.goodsTitle || item.title || '店铺商品'),
        skuName: String(item.sku_name || item.skuName || ''),
        quantity: Number(item.quantity || 1) || 1,
    }))
}

function mapLogisticsType(row: Record<string, any>): MallOrderRow['logisticsType'] {
    if (row.express_no || row.expressNo) return '快递物流'
    const pickupName = String(row.pickup_point_name || row.pickupPointName || '').trim()
    const pickupId = Number(row.pickup_point_id || row.pickupPointId || 0)
    const fulfill = String(row.fulfill_type || row.fulfillType || row.logistics_type || row.logisticsType || '').trim()
    if (pickupName || pickupId > 0 || ['pickup', 'self', '自提', '顾客自提', '团长自提'].includes(fulfill)) {
        return '团长自提'
    }
    return '快递物流'
}

function isStoreOrder(row: Record<string, any>): boolean {
    return !(Number(row.activity_id ?? row.activityId ?? 0) > 0)
}

function mapOrderRow(row: Record<string, any>, aftersaleByOrderId: Map<string, MallOrderRow['aftersaleStatus']>): MallOrderRow {
    const items = mapItems(row)
    const first = items[0]
    const status = Number(row.status)
    const refundFen = Number(row.refund_amount_fen ?? row.refundAmountFen ?? 0)
    const orderStatus = mapStatus(status)
    const rawTime = row.created_at || row.createdAt || row.paid_at || row.paidAt || ''
    const orderTime = formatOrderChinaTime(rawTime)
    const quantity = items.reduce((sum, item) => sum + item.quantity, 0) || 1
    const paidFen = Number(row.paid_amount_fen ?? row.paidAmountFen ?? 0)
    const totalFen = Number(row.total_amount_fen ?? row.totalAmountFen ?? 0)
    const amountFen = status === 10 ? totalFen || paidFen : paidFen || totalFen
    const aftersaleStatus =
        aftersaleByOrderId.get(String(row.id)) || (status === 60 || refundFen > 0 ? '已退款' : '无售后')
    const searchText = [
        row.order_sn || row.orderSn,
        row.buyer_nickname || row.buyerNickname,
        row.receiver_name || row.receiverName,
        row.receiver_phone || row.receiverPhone,
        row.remark,
        ...items.map((item) => `${item.goodsName} ${item.skuName}`),
    ]
        .join(' ')
        .toLowerCase()
    return {
        id: String(row.id),
        orderNo: String(row.order_sn || row.orderSn || row.id),
        shopName: shopName.value,
        activityTitle: shopName.value,
        ownerName: ownerName.value,
        followNo: `#${row.buyer_id || row.buyerId || row.id}`,
        nickname: String(row.buyer_nickname || row.buyerNickname || ''),
        receiverName: String(row.receiver_name || row.receiverName || ''),
        receiverPhone: String(row.receiver_phone || row.receiverPhone || ''),
        address: String(row.receiver_address || row.receiverAddress || ''),
        siteName: String(row.pickup_point_name || row.pickupPointName || ''),
        goodsName: first?.goodsName || '店铺商品',
        skuName: first?.skuName || '',
        quantity,
        items,
        amount: fenToYuan(amountFen),
        refundAmount: fenToYuan(refundFen),
        logisticsType: mapLogisticsType(row),
        expressCompany: String(row.express_company || row.expressCompany || ''),
        expressNo: String(row.express_no || row.expressNo || ''),
        remark: String(row.remark || ''),
        orderTime,
        orderDate: orderTime.slice(0, 10),
        orderStatus,
        aftersaleStatus,
        shipUrgency: mapShipUrgency(orderStatus, rawTime),
        virtualPhoneStatus: '未申请',
        rawStatus: status,
        canShip: status === 20,
        searchText,
    }
}

async function fetchAllCaptainOrders(): Promise<Record<string, any>[]> {
    const rows: Record<string, any>[] = []
    let current = 1
    while (current <= 50) {
        const result = await apiRequest<Record<string, any>>({
            url: '/api/orders',
            method: 'GET',
            params: { page: current, pageSize: 100 },
        })
        const pageRows = pickList(result)
        rows.push(...pageRows)
        const total = Number(result?.total ?? rows.length)
        if (!pageRows.length || rows.length >= total || pageRows.length < 100) break
        current += 1
    }
    return rows
}

async function fetchOrderDetail(id: string): Promise<Record<string, any>> {
    return apiRequest<Record<string, any>>({ url: `/api/orders/${id}`, method: 'GET' })
}

async function fetchAllAfterSales(): Promise<Record<string, any>[]> {
    const rows: Record<string, any>[] = []
    let current = 1
    while (current <= 50) {
        const result = await apiRequest<Record<string, any>>({
            url: '/api/after-sales',
            method: 'GET',
            params: { page: current, pageSize: 100 },
        })
        const pageRows = pickList(result)
        rows.push(...pageRows)
        const total = Number(result?.total ?? rows.length)
        if (!pageRows.length || rows.length >= total || pageRows.length < 100) break
        current += 1
    }
    return rows
}

function mapAftersaleByOrder(rows: Record<string, any>[]): Map<string, MallOrderRow['aftersaleStatus']> {
    const mapped = new Map<string, MallOrderRow['aftersaleStatus']>()
    for (const row of rows) {
        const orderId = String(row.order_id || row.orderId || '')
        if (!orderId) continue
        const status = Number(row.status)
        if (status === 1 || status === 2) {
            mapped.set(orderId, '待退款')
            continue
        }
        if (status === 4 && mapped.get(orderId) !== '待退款') {
            mapped.set(orderId, '已退款')
        }
    }
    return mapped
}

function presetStartDate(): string | null {
    if (filters.dateRange.length === 2) return null
    if (filters.datePreset === '近7天内') return chinaDateRangeDaysAgo(6)[0]
    if (filters.datePreset === '近1个月内') return chinaDateRangeDaysAgo(29)[0]
    if (filters.datePreset === '近3个月内') return chinaDateRangeDaysAgo(89)[0]
    return null
}

const filteredList = computed(() => {
    const today = formatChinaDate()
    const presetStart = presetStartDate()
    return list.value.filter((item) => {
        if (quickTab.value === '待发货' && item.orderStatus !== '待发货') return false
        if (['超过72小时未发货', '即将逾期发货', '已逾期发货'].includes(quickTab.value) && item.shipUrgency !== quickTab.value) {
            return false
        }
        if (subTab.value === '待退款' && item.aftersaleStatus !== '待退款') return false
        if (subTab.value === '已退款' && item.aftersaleStatus !== '已退款') return false
        if (subTab.value === '已取消' && item.orderStatus !== '已取消') return false
        if (subTab.value === '备注' && !item.remark) return false

        if (filters.activityTitle) {
            if (!item.shopName.includes(filters.activityTitle) && item.shopName !== filters.activityTitle) return false
        }
        if (filters.orderStatus && filters.orderStatus !== '全部') {
            const statusMap: Record<string, string[]> = {
                待支付: ['待支付'],
                '已支付，待发货': ['待发货'],
                '已发货，待收货': ['已发货'],
                已收货: ['已完成'],
            }
            const allowed = statusMap[filters.orderStatus] || [filters.orderStatus]
            if (!allowed.includes(item.orderStatus)) return false
        }
        if (filters.shipUrgency && filters.shipUrgency !== '全部') {
            if (filters.shipUrgency === '超过72小时未发货' && item.shipUrgency !== '超过72小时未发货') return false
            if (filters.shipUrgency === '已过承诺发货时间' && item.shipUrgency !== '已逾期发货') return false
            if (filters.shipUrgency === '12小时内需要发货' && item.shipUrgency !== '即将逾期发货') return false
        }
        if (filters.logisticsType && filters.logisticsType !== '全部') {
            const logMap: Record<string, string[]> = {
                快递发货: ['快递物流'],
                顾客自提: ['团长自提'],
            }
            const allowed = logMap[filters.logisticsType] || [filters.logisticsType]
            if (!allowed.includes(item.logisticsType)) return false
        }
        if (filters.keyword.trim()) {
            const kw = filters.keyword.trim().toLowerCase()
            const hay = `${item.searchText} ${item.followNo}`.toLowerCase()
            if (!hay.includes(kw)) return false
        }
        if (filters.orderNo && !item.orderNo.includes(filters.orderNo.trim()) && !item.followNo.includes(filters.orderNo.trim())) {
            return false
        }
        if (filters.goodsName && !item.items.some((goods) => goods.goodsName === filters.goodsName)) return false
        if (filters.siteNames.length > 0 && !filters.siteNames.includes(item.siteName)) return false
        if (filters.virtualPhoneStatus === '生效中' || filters.virtualPhoneStatus === '已失效') return false
        if (filters.aftersaleStatus && filters.aftersaleStatus !== '全部') {
            const asMap: Record<string, string[]> = {
                退款待处理: ['待退款'],
                已退款: ['已退款'],
            }
            const allowed = asMap[filters.aftersaleStatus] || [filters.aftersaleStatus]
            if (!allowed.includes(item.aftersaleStatus)) return false
        }
        const orderDate = item.orderDate
        if (filters.dateRange && filters.dateRange.length === 2) {
            if (orderDate < filters.dateRange[0] || orderDate > filters.dateRange[1]) return false
        } else if (presetStart && orderDate) {
            if (orderDate < presetStart || orderDate > today) return false
        }
        return true
    })
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})
const validOrderCount = computed(() => filteredList.value.filter((item) => item.orderStatus !== '已取消').length)
const totalAmount = computed(() =>
    filteredList.value.filter((item) => item.orderStatus !== '已取消').reduce((sum, item) => sum + item.amount, 0),
)
const totalRefund = computed(() => filteredList.value.reduce((sum, item) => sum + item.refundAmount, 0))

const shipDialog = reactive({
    visible: false,
    title: '快递发货',
    targetIds: [] as string[],
    expressCompany: '顺丰速运',
    expressNo: '',
})
const logisticsModal = reactive({ visible: false, order: null as MallOrderRow | null, expressNo: '', expressCompany: '' })
const cancelModal = reactive({
    visible: false,
    order: null as MallOrderRow | null,
    mode: 'all' as 'all' | 'single',
    selectedItemIds: [] as string[],
})
const revealedRecv = reactive<Record<string, boolean>>({})

function statusTagType(status: string) {
    if (status === '待支付' || status === '待发货') return 'warning'
    if (status === '已完成' || status === '已发货') return 'success'
    if (status === '已取消') return 'info'
    return ''
}

function maskName(name: string) {
    if (!name) return '--'
    return name.slice(0, 1) + '*'.repeat(Math.max(1, name.length - 1))
}

async function loadOrders() {
    loading.value = true
    pageError.value = ''
    try {
        const user = getStoredUser<Record<string, unknown>>()
        ownerName.value = String(user?.nickname || user?.realName || user?.real_name || '团长')
        try {
            const profile = await fetchShopProfile()
            if (profile?.shopName) shopName.value = profile.shopName
        } catch {
            // 店铺名读取失败时沿用已有展示名，订单列表仍走真实 /api/orders
        }
        const [rows, afterSales] = await Promise.all([
            fetchAllCaptainOrders(),
            fetchAllAfterSales().catch(() => [] as Record<string, any>[]),
        ])
        const aftersaleByOrderId = mapAftersaleByOrder(afterSales)
        list.value = rows.filter(isStoreOrder).map((row) => mapOrderRow(row, aftersaleByOrderId))
    } catch (err) {
        list.value = []
        pageError.value = errorMessage(err, '店铺订单加载失败')
        ElMessage.error(pageError.value)
    } finally {
        loading.value = false
    }
}

async function handleSearch() {
    page.value = 1
    await loadOrders()
}

function handleReset() {
    quickTab.value = '全部'
    subTab.value = '全部'
    filters.activityTitle = ''
    filters.orderStatus = '全部'
    filters.shipUrgency = '全部'
    filters.logisticsType = '全部'
    filters.keyword = ''
    filters.orderNo = ''
    filters.goodsName = ''
    filters.siteNames = []
    filters.virtualPhoneStatus = '全部'
    filters.datePreset = '近3个月内'
    filters.dateRange = []
    filters.aftersaleStatus = '全部'
    page.value = 1
    void loadOrders()
}

function openSingleShip(row: MallOrderRow) {
    if (!row.canShip) {
        ElMessage.error('未支付订单不能发货')
        return
    }
    shipDialog.title = '订单发货'
    shipDialog.targetIds = [row.id]
    shipDialog.expressCompany = row.expressCompany || '顺丰速运'
    shipDialog.expressNo = row.expressNo || ''
    shipDialog.visible = true
}

function openBatchShipDialog(label: string) {
    if (!selectedRows.value.length) {
        ElMessage.warning('请先勾选需要发货的订单')
        return
    }
    const unpaid = selectedRows.value.filter((row) => !row.canShip)
    if (unpaid.length) {
        ElMessage.error('所选订单包含未支付或不可发货订单，未提交发货')
        return
    }
    shipDialog.title = label
    shipDialog.targetIds = selectedRows.value.map((row) => row.id)
    shipDialog.expressCompany = '顺丰速运'
    shipDialog.expressNo = ''
    shipDialog.visible = true
}

async function persistShip(ids: string[], expressCompany: string, expressNo: string) {
    const blocked = list.value.filter((row) => ids.includes(row.id) && !row.canShip)
    if (blocked.length) {
        throw new Error('未支付订单不能发货')
    }
    if (ids.length === 1) {
        await updateOrderStatusApi(ids[0], { status: 30, expressCompany, expressNo })
    } else {
        const result = await batchShipOrdersApi({
            items: ids.map((id) => ({
                orderId: Number(id),
                expressCompany,
                expressNo,
            })),
        })
        if (Number(result.failedCount || 0) > 0 || Number(result.succeededCount || 0) !== ids.length) {
            const reason = result.failed?.[0]?.reason || '部分订单发货失败'
            throw new Error(`发货未全部成功：成功 ${result.succeededCount || 0} 笔，失败 ${result.failedCount || 0} 笔。${reason}`)
        }
    }
    await loadOrders()
    for (const id of ids) {
        const detail = await fetchOrderDetail(id)
        const status = Number(detail.status)
        const savedNo = String(detail.express_no || detail.expressNo || '')
        if (status !== 30 || savedNo !== expressNo) {
            throw new Error(`订单 ${id} 发货后回读状态未更新`)
        }
    }
}

async function confirmShip() {
    if (!shipDialog.expressNo.trim()) {
        ElMessage.warning('请填写运单编号')
        return
    }
    acting.value = true
    try {
        await persistShip(shipDialog.targetIds, shipDialog.expressCompany, shipDialog.expressNo.trim())
        shipDialog.visible = false
        ElMessage.success(`发货完成：成功 ${shipDialog.targetIds.length} 笔`)
    } catch (err) {
        ElMessage.error(errorMessage(err, '发货失败'))
    } finally {
        acting.value = false
    }
}

function openAddLogistics(row: MallOrderRow) {
    if (!row.canShip) {
        ElMessage.error('未支付订单不能发货')
        return
    }
    logisticsModal.order = row
    logisticsModal.expressNo = row.expressNo || ''
    logisticsModal.expressCompany = row.expressCompany || ''
    logisticsModal.visible = true
}

async function confirmAddLogistics() {
    if (!logisticsModal.order) return
    if (!logisticsModal.expressNo.trim() || !logisticsModal.expressCompany) {
        ElMessage.warning('请填写快递单号并选择快递公司')
        return
    }
    acting.value = true
    try {
        await persistShip([logisticsModal.order.id], logisticsModal.expressCompany, logisticsModal.expressNo.trim())
        logisticsModal.visible = false
        ElMessage.success('物流信息已添加')
    } catch (err) {
        ElMessage.error(errorMessage(err, '添加物流失败'))
    } finally {
        acting.value = false
    }
}

async function openCancelModal(row: MallOrderRow) {
    cancelModal.order = row
    cancelModal.mode = 'all'
    cancelModal.selectedItemIds = []
    cancelModal.visible = true
    try {
        const detail = await fetchOrderDetail(row.id)
        const items = mapItems({ ...detail, id: row.id })
        cancelModal.order = { ...row, items, quantity: items.reduce((sum, item) => sum + item.quantity, 0) }
    } catch {
        // 列表行已带商品明细时继续使用当前数据
    }
}

async function confirmCancelOrder() {
    if (!cancelModal.order) return
    if (cancelModal.mode === 'single') {
        if (!cancelModal.selectedItemIds.length) {
            ElMessage.warning('请先勾选需要取消的商品')
            return
        }
        ElMessage.error('当前后端不支持按商品取消，订单未变更')
        return
    }
    const id = cancelModal.order.id
    acting.value = true
    try {
        await updateOrderStatusApi(id, { status: 50 })
        await loadOrders()
        const detail = await fetchOrderDetail(id)
        if (Number(detail.status) !== 50) {
            throw new Error('取消后回读状态未更新')
        }
        cancelModal.visible = false
        ElMessage.success('订单已取消')
    } catch (err) {
        ElMessage.error(errorMessage(err, '取消订单失败'))
    } finally {
        acting.value = false
    }
}

function openSingleRemark(_row: MallOrderRow) {
    ElMessage.error('当前后端未提供订单备注保存接口，备注未写入')
}

function openBatchRemarkDialog() {
    if (!selectedRows.value.length) {
        ElMessage.warning('请先勾选需要备注的订单')
        return
    }
    ElMessage.error('当前后端未提供订单备注保存接口，备注未写入')
}

function handleApplyVirtualPhone() {
    ElMessage.error('当前后端未提供虚拟号申请接口，未提交申请')
}

function handleUnsupportedBatch(actionName: string) {
    if (!selectedRows.value.length) {
        ElMessage.warning(`请先勾选需要「${actionName}」的订单`)
        return
    }
    ElMessage.error(`当前后端未提供「${actionName}」接口，任务未提交`)
}

function handleExport() {
    const rows = (selectedRows.value.length ? selectedRows.value : filteredList.value).map((order) => [
        order.orderNo,
        order.shopName,
        order.ownerName,
        `${order.followNo}/${order.nickname}`,
        `${order.receiverName} ${order.receiverPhone}`,
        order.items.map((item) => `${item.goodsName} ${item.skuName}x${item.quantity}`).join('；'),
        order.amount.toFixed(2),
        order.logisticsType,
        order.remark,
        order.orderTime,
        order.orderStatus,
    ])
    const csv =
        '\uFEFF' +
        [['订单编号', '店铺名称', '所属团长', '跟团号/昵称', '收件人信息', '商品信息', '订单金额', '物流类型', '备注', '下单时间', '订单状态'].map(escapeCsvCell).join(','), ...rows.map((row) => row.map(escapeCsvCell).join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'datuantuan-mall-orders.csv'
    a.click()
    URL.revokeObjectURL(url)
    ElMessage.success(`已导出 ${rows.length} 条订单`)
}

function openReportDialog() {
    ElMessageBox.alert('最近导出记录：暂无待下载的历史报表，点击「批量导出订单」可即时生成 CSV 报表。', '已生成订单报表', {
        confirmButtonText: '知道了',
    }).catch(() => {})
}

function showVirtualPhoneNotice() {
    ElMessageBox.alert(
        '为保护消费者隐私，订单手机号默认展示为中间 4 位打码；需要联系收件人或打单时，可通过「批量申请虚拟号」获取 170 虚拟号。',
        '虚拟手机号说明',
        { confirmButtonText: '知道了' },
    ).catch(() => {})
}

function goOrderDetail(row: MallOrderRow) {
    const href = router.resolve({ path: '/orders/order_detail', query: { parent_order_sn: row.orderNo } }).href
    window.open(href, '_blank')
}

async function copyOrderText(row: MallOrderRow) {
    const goodsText = row.items.map((item) => `${item.goodsName} × ${item.quantity}`).join('，')
    const text = `订单号：${row.orderNo} | 店铺：${row.shopName} | 商品：${goodsText} | 收件人：${row.receiverName}`
    try {
        await navigator.clipboard.writeText(text)
        ElMessage.success('订单信息已复制')
    } catch {
        ElMessage.error('复制失败')
    }
}

onMounted(() => {
    void loadOrders()
})
</script>

<style scoped>
.dtt-page { padding-right: 66px; }
.order-notice-stack {
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.quick-filter-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    flex-wrap: wrap;
}
.quick-label {
    font-size: 13px;
    color: #606266;
    font-weight: 500;
}
.inline-with-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
}
.order-sub-tabs :deep(.el-tabs__header) {
    margin-bottom: 12px;
}
.cell-title {
    font-weight: 500;
    color: #1f2329;
}
.cell-sub {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
.price-text {
    font-weight: 600;
    color: #e02e24;
}
.pager-row {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 12px;
    margin-top: 16px;
}
.total-text {
    font-size: 13px;
    color: #606266;
}
.order-filter-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px 12px; align-items: center; }
.order-filter-grid :deep(.el-form-item) { margin-bottom: 0; margin-right: 0; }
.order-filter-grid :deep(.el-form-item__label) { font-size: 12px; padding-right: 8px; white-space: nowrap; }
.filter-date-span { grid-column: span 2; }
.order-filter-grid.channel-mall .filter-actions-item { grid-column: 1 / -1; padding-left: 84px; margin-top: 2px; }
.date-combo-group { display: flex; align-items: center; gap: 6px; width: 100%; }
.order-tabs-row { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e4e7ed; margin-bottom: 12px; gap: 12px; flex-wrap: wrap; }
.order-tabs-row .order-sub-tabs :deep(.el-tabs__header) { margin-bottom: 0; }
.order-tabs-row .order-sub-tabs :deep(.el-tabs__nav-wrap::after) { display: none; }
.tabs-right-meta { display: flex; align-items: center; gap: 16px; font-size: 12px; color: #606266; white-space: nowrap; }
.summary-metric b { color: #303133; font-weight: 600; }
.order-toolbar-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; }
.order-toolbar-left, .order-toolbar-right { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
.order-toolbar-row :deep(.el-button + .el-button) { margin-left: 0; }
.order-toolbar-row :deep(.el-button--small) { padding: 5px 8px; font-size: 12px; }
.order-compact-table :deep(.cell) { padding: 0 6px; font-size: 12px; line-height: 1.45; }
.recv-inline { display: flex; align-items: center; gap: 3px; flex-wrap: wrap; }
.op-grid-2col { display: grid; grid-template-columns: repeat(2, auto); gap: 2px 6px; align-items: center; justify-content: start; }
.op-grid-2col :deep(.el-button + .el-button) { margin-left: 0; }
</style>
