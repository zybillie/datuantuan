<template>
    <div class="dtt-page go-page">
        <div class="dtt-card go-filter-card">
            <div class="go-filter-row">
                <div class="go-filter-item">
                    <span class="go-label">活动名称</span>
                    <el-select
                        v-model="filters.activityTitle"
                        filterable
                        clearable
                        placeholder="请输入搜索活动名称"
                        no-data-text="无结果"
                        no-match-text="无结果"
                        class="go-w-select"
                    >
                        <el-option v-for="o in activityOptions" :key="o" :label="o" :value="o" />
                    </el-select>
                </div>
                <div class="go-filter-item">
                    <span class="go-label">帮卖团长名称</span>
                    <el-select
                        v-model="filters.helpOwner"
                        filterable
                        clearable
                        placeholder="选择帮卖团长名称"
                        no-data-text="无结果"
                        no-match-text="无结果"
                        class="go-w-select"
                    >
                        <el-option v-for="o in helpOwnerOptions" :key="o" :label="o" :value="o" />
                    </el-select>
                </div>
                <div class="go-filter-item">
                    <span class="go-label">提货点名称</span>
                    <el-select
                        v-model="filters.siteName"
                        filterable
                        clearable
                        placeholder="请选择自提点"
                        no-data-text="无结果"
                        no-match-text="无结果"
                        class="go-w-select"
                    >
                        <el-option v-for="s in siteOptions" :key="s" :label="s" :value="s" />
                    </el-select>
                </div>
                <div class="go-filter-actions">
                    <el-button type="primary" @click="applyQuery">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </div>
            </div>
        </div>

        <div class="dtt-card go-list-card">
            <div class="go-tabs">
                <button
                    v-for="t in ['全部', '待发货', '已发货']"
                    :key="t"
                    type="button"
                    class="go-tab"
                    :class="{ active: statusTab === t }"
                    @click="statusTab = t; page = 1"
                >
                    {{ t }}
                </button>
            </div>

            <div class="go-toolbar">
                <el-button :disabled="!pendingSelectedIds.length" @click="openBatchShip">批量发货</el-button>
                <el-button @click="openExportDialog">批量导出订单</el-button>
                <el-button @click="openPrintDialog">批量打印</el-button>
            </div>

            <el-table
                v-loading="loading"
                :data="pagedList"
                class="go-table"
                style="width: 100%"
                @selection-change="(rows: GroupOrderView[]) => (selectedRows = rows)"
            >
                <el-table-column type="selection" width="38" />
                <el-table-column prop="helpOwner" label="帮卖团长" min-width="100" />
                <el-table-column prop="activityTitle" label="活动标题" min-width="460" />
                <el-table-column prop="siteName" label="提货点" min-width="200" />
                <el-table-column label="交易金额" min-width="100">
                    <template #default="{ row }">￥{{ row.tradeAmount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="status" label="团单状态" min-width="100" />
                <el-table-column label="操作" min-width="96">
                    <template #default="{ row }">
                        <el-button
                            v-if="row.status === '待发货'"
                            link
                            type="primary"
                            @click="openShipRows([row])"
                        >
                            发货
                        </el-button>
                    </template>
                </el-table-column>
                <template #empty>
                    <div class="go-empty">暂无数据</div>
                </template>
            </el-table>

            <div class="go-pagination">共有 {{ filteredList.length }} 条</div>
        </div>

        <el-dialog v-model="exportVisible" title="选择导出订单表类型" width="720px" class="go-modal" align-center>
            <div class="go-modal-summary">
                <div class="go-modal-line"><span class="go-modal-k">活动名称</span><span>{{ applied.activityTitle }}</span></div>
                <div class="go-modal-line"><span class="go-modal-k">提货点名称</span><span>{{ applied.siteName || '全部' }}</span></div>
            </div>
            <div class="go-modal-section">订单信息</div>
            <el-checkbox-group v-model="exportTypes" class="go-modal-group">
                <div class="go-modal-opt">
                    <el-checkbox value="订单列表">订单列表</el-checkbox>
                    <div class="go-modal-desc">每一行为一个订单（包含用户下单所有商品和件数）。若订单已取消，则商品数量为0</div>
                </div>
                <div class="go-modal-opt">
                    <el-checkbox value="商品列表">商品列表</el-checkbox>
                    <div class="go-modal-desc">每一行为一个商品，若订单已取消，则商品数量为0</div>
                </div>
            </el-checkbox-group>
            <div class="go-modal-section">商品汇总</div>
            <el-checkbox-group v-model="exportTypes" class="go-modal-group">
                <div class="go-modal-opt">
                    <el-checkbox value="商品汇总表">商品汇总表</el-checkbox>
                    <div class="go-modal-desc">商品汇总售卖件数，不包含已取消的订单</div>
                </div>
                <div class="go-modal-opt">
                    <el-checkbox value="自提点商品汇总表">自提点商品汇总表</el-checkbox>
                    <div class="go-modal-desc">按自提点汇总商品售卖件数，不包含已取消的订单</div>
                </div>
                <div class="go-modal-opt">
                    <el-checkbox value="路线商品表">路线商品表</el-checkbox>
                    <div class="go-modal-desc">以配送路线为维度，包含单条路线需配送的提货点数、商品总数，适合为路线分拣、调度司机时使用</div>
                </div>
            </el-checkbox-group>
            <div class="go-modal-section">顾客汇总</div>
            <el-checkbox-group v-model="exportTypes" class="go-modal-group">
                <div class="go-modal-opt">
                    <el-checkbox value="顾客购买表">顾客购买表</el-checkbox>
                    <div class="go-modal-desc">将下单人和收货信息相同的订单合并，不包含已取消的订单</div>
                </div>
            </el-checkbox-group>
            <template #footer>
                <el-button type="primary" @click="confirmExport">确认</el-button>
                <el-button @click="exportVisible = false">取消</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="printVisible" title="选择打印订单表类型" width="720px" class="go-modal" align-center>
            <div class="go-modal-summary">
                <div class="go-modal-line"><span class="go-modal-k">活动名称</span><span>{{ applied.activityTitle }}</span></div>
                <div class="go-modal-line"><span class="go-modal-k">提货点名称</span><span>{{ applied.siteName || '全部' }}</span></div>
            </div>
            <el-radio-group v-model="printType" class="go-print-group">
                <el-radio v-for="t in printOptions" :key="t" :value="t">{{ t }}</el-radio>
            </el-radio-group>
            <template #footer>
                <el-button type="primary" @click="confirmPrint">确认</el-button>
                <el-button @click="printVisible = false">取消</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { exportCsv, shipOrdersRemote, type GroupOrderRecord } from '@/api/dtt/orders'
import { apiRequest } from '@/api/dtt/request'
import { fenToYuan } from '@/api/dtt/money'

interface OrderItemView {
    goodsName: string
    skuName: string
    quantity: number
}

interface SourceOrder {
    id: string
    orderNo: string
    activityId: string
    activityTitle: string
    helpOwner: string
    siteName: string
    buyerName: string
    receiverName: string
    receiverPhone: string
    receiverAddress: string
    amount: number
    status: number
    cancelled: boolean
    pendingShip: boolean
    items: OrderItemView[]
}

interface RouteView {
    name: string
    sites: string[]
    pickupPointIds: number[]
}

interface GroupOrderView extends GroupOrderRecord {
    orders: SourceOrder[]
}

const loading = ref(false)
const list = ref<GroupOrderView[]>([])
const sourceOrders = ref<SourceOrder[]>([])
const routes = ref<RouteView[]>([])
const selectedRows = ref<GroupOrderView[]>([])
const statusTab = ref('全部')
const page = ref(1)
const pageSize = ref(20)

const filters = reactive({ activityTitle: '', helpOwner: '', siteName: '' })
const applied = reactive({ activityTitle: '', helpOwner: '', siteName: '' })

const activityOptions = computed(() => [...new Set(list.value.map(i => i.activityTitle).filter(Boolean))])
const helpOwnerOptions = computed(() => [...new Set(list.value.map(i => i.helpOwner).filter(Boolean))])
const siteOptions = computed(() => [...new Set(list.value.map(i => i.siteName).filter(Boolean))])
const pendingSelectedIds = computed(() =>
    selectedRows.value.flatMap(row => row.pendingOrderIds || []).filter(Boolean)
)

const filteredList = computed(() => {
    return list.value.filter(item => {
        if (statusTab.value !== '全部' && item.status !== statusTab.value) return false
        if (applied.activityTitle && item.activityTitle !== applied.activityTitle && !item.activityTitle.includes(applied.activityTitle)) return false
        if (applied.helpOwner && item.helpOwner !== applied.helpOwner) return false
        if (applied.siteName && item.siteName !== applied.siteName) return false
        return true
    })
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

function pickList(result: unknown): Record<string, any>[] {
    if (Array.isArray(result)) return result as Record<string, any>[]
    if (result && typeof result === 'object' && Array.isArray((result as { list?: unknown }).list)) {
        return (result as { list: Record<string, any>[] }).list
    }
    return []
}

async function fetchAllPagedRows(url: string, extra: Record<string, unknown> = {}) {
    const rows: Record<string, any>[] = []
    let current = 1
    while (current <= 50) {
        const result = await apiRequest<Record<string, any>>({
            url,
            method: 'GET',
            params: { page: current, pageSize: 100, page_size: 100, ...extra },
        })
        const chunk = pickList(result)
        rows.push(...chunk)
        const total = Number(result?.total ?? rows.length)
        if (!chunk.length || rows.length >= total || chunk.length < 100) break
        current += 1
    }
    return rows
}

function isCancelledStatus(status: number) {
    return status === 50 || status === 60
}

function isPendingShipStatus(status: number) {
    return status === 20
}

function orderItems(row: Record<string, any>, cancelled: boolean): OrderItemView[] {
    const items = Array.isArray(row.items) ? row.items : []
    if (!items.length) {
        return [{
            goodsName: String(row.goods_title || '团购商品'),
            skuName: '',
            quantity: cancelled ? 0 : Number(row.total_quantity || 1),
        }]
    }
    return items.map((item: Record<string, any>) => ({
        goodsName: String(item.goods_title || item.title || '团购商品'),
        skuName: String(item.sku_name || ''),
        quantity: cancelled ? 0 : Number(item.quantity || 0),
    }))
}

function goodsText(items: OrderItemView[]) {
    return items.map(item => `${item.goodsName}${item.skuName ? ' ' + item.skuName : ''} x${item.quantity}`).join('；')
}

async function resolveCaptainNames(ids: number[]) {
    const names = new Map<number, string>()
    await Promise.all(ids.map(async (id) => {
        try {
            const row = await apiRequest<Record<string, any>>({ url: `/api/captains/${id}`, method: 'GET' })
            const name = String(row.nickname || row.shopName || row.realName || '').trim()
            if (name) names.set(id, name)
        } catch {
            // 单个团长资料失败时保留后续兜底名称
        }
    }))
    return names
}

async function loadHelpOwnerNames(resellIds: number[]) {
    const names = new Map<number, string>()
    try {
        const captains = await fetchAllPagedRows('/api/resell/supply/captains')
        for (const row of captains) {
            const id = Number(row.resell_captain_id || row.resellCaptainId || 0)
            const name = String(row.resell_captain_nickname || row.nickname || '').trim()
            if (id > 0 && name) names.set(id, name)
        }
    } catch {
        // 非供货团长可能没有帮卖列表权限，改查团长主页
    }
    const missing = resellIds.filter(id => id > 0 && !names.has(id))
    if (missing.length) {
        const extra = await resolveCaptainNames(missing)
        extra.forEach((name, id) => names.set(id, name))
    }
    return names
}

function isManagedOrder(row: Record<string, any>, meId: number) {
    if (!meId) return true
    return [row.captain_id, row.supply_captain_id, row.resell_captain_id, row.captainId, row.supplyCaptainId, row.resellCaptainId]
        .map(value => Number(value || 0))
        .includes(meId)
}

async function loadData() {
    loading.value = true
    try {
        const [me, orders, pickupResult, routeResult] = await Promise.all([
            apiRequest<Record<string, any>>({ url: '/api/auth/me', method: 'GET' }),
            fetchAllPagedRows('/api/orders'),
            apiRequest<{ list?: Record<string, any>[] }>({ url: '/api/pickup-points', method: 'GET' }).catch(() => ({ list: [] })),
            apiRequest<{ list?: Record<string, any>[] }>({ url: '/api/distribution-routes', method: 'GET' }).catch(() => ({ list: [] })),
        ])
        const meId = Number(me.id || 0)
        const meName = String(me.nickname || me.shopName || '本团').trim() || '本团'
        const siteNameById = new Map<string, string>()
        for (const site of pickupResult.list || []) {
            siteNameById.set(String(site.id), String(site.name || ''))
        }
        routes.value = (routeResult.list || []).map(row => ({
            name: String(row.name || ''),
            sites: Array.isArray(row.stops) ? row.stops.map((item: unknown) => String(item)) : [],
            pickupPointIds: Array.isArray(row.pickupPointIds) ? row.pickupPointIds.map((item: unknown) => Number(item)) : [],
        }))

        const managed = orders.filter(row => isManagedOrder(row, meId))
        const resellIds = [...new Set(managed.map(row => Number(row.resell_captain_id || row.resellCaptainId || 0)).filter(id => id > 0))]
        const helpOwnerNames = await loadHelpOwnerNames(resellIds)

        const normalized: SourceOrder[] = managed.map(row => {
            const status = Number(row.status)
            const cancelled = isCancelledStatus(status)
            const resellId = Number(row.resell_captain_id || row.resellCaptainId || 0)
            const pickupId = String(row.pickup_point_id || row.pickupPointId || '')
            const siteName =
                String(row.pickup_point_name || row.pickupPointName || '').trim() ||
                siteNameById.get(pickupId) ||
                String(row.receiver_address || row.receiverAddress || '').trim() ||
                '未指定提货点'
            const helpOwner = resellId > 0 && resellId !== meId
                ? (helpOwnerNames.get(resellId) || `帮卖团长 #${resellId}`)
                : (resellId === meId ? meName : '本团')
            return {
                id: String(row.id),
                orderNo: String(row.order_sn || row.id),
                activityId: String(row.activity_id || row.activityId || '0'),
                activityTitle: String(row.activity_title || row.activityTitle || '').trim() || (row.activity_id ? `团购活动 #${row.activity_id}` : '团购订单'),
                helpOwner,
                siteName,
                buyerName: String(row.buyer_nickname || row.buyerNickname || ''),
                receiverName: String(row.receiver_name || row.receiverName || ''),
                receiverPhone: String(row.receiver_phone || row.receiverPhone || ''),
                receiverAddress: String(row.receiver_address || row.receiverAddress || ''),
                amount: fenToYuan(row.paid_amount_fen ?? row.paidAmountFen ?? row.total_amount_fen ?? row.totalAmountFen),
                status,
                cancelled,
                pendingShip: isPendingShipStatus(status),
                items: orderItems(row, cancelled),
            }
        })
        sourceOrders.value = normalized

        const grouped = new Map<string, GroupOrderView>()
        for (const order of normalized) {
            if (order.cancelled || order.status === 10) continue
            const key = `${order.activityId}|${order.helpOwner}|${order.siteName}`
            const existing = grouped.get(key)
            if (!existing) {
                grouped.set(key, {
                    id: key,
                    groupOrderNo: `TD${order.activityId}-${order.helpOwner}-${order.siteName}`,
                    helpOwner: order.helpOwner,
                    activityTitle: order.activityTitle,
                    siteName: order.siteName,
                    orderCount: 1,
                    tradeAmount: order.amount,
                    status: order.pendingShip ? '待发货' : '已发货',
                    createTime: '',
                    orderIds: [order.id],
                    pendingOrderIds: order.pendingShip ? [order.id] : [],
                    orders: [order],
                })
                continue
            }
            existing.orderCount += 1
            existing.tradeAmount = Number((existing.tradeAmount + order.amount).toFixed(2))
            existing.orderIds = [...(existing.orderIds || []), order.id]
            existing.orders.push(order)
            if (order.pendingShip) {
                existing.status = '待发货'
                existing.pendingOrderIds = [...(existing.pendingOrderIds || []), order.id]
            }
        }
        list.value = Array.from(grouped.values())
    } catch (err) {
        list.value = []
        sourceOrders.value = []
        ElMessage.error(err instanceof Error ? err.message : '团单列表加载失败')
    } finally {
        loading.value = false
    }
}

async function openShipRows(rows: GroupOrderView[]) {
    const ids = rows.flatMap(row => row.pendingOrderIds || []).filter(Boolean)
    if (!ids.length) {
        ElMessage.warning('所选团单没有待发货订单')
        return
    }
    try {
        const company = await ElMessageBox.prompt('请输入快递公司', '团单发货', {
            confirmButtonText: '下一步',
            cancelButtonText: '取消',
            inputValue: '顺丰速运',
            inputPattern: /\S+/,
            inputErrorMessage: '快递公司不能为空',
        })
        const express = await ElMessageBox.prompt('请输入运单号前缀或运单号', '团单发货', {
            confirmButtonText: '确认发货',
            cancelButtonText: '取消',
            inputValue: `DTT${Date.now().toString().slice(-8)}`,
            inputPattern: /\S+/,
            inputErrorMessage: '运单号不能为空',
        })
        const result = await shipOrdersRemote(ids, String(company.value || '').trim(), String(express.value || '').trim())
        const okCount = Number((result as { succeededCount?: number }).succeededCount)
        const failCount = Number((result as { failedCount?: number }).failedCount ?? 0)
        if (!Number.isFinite(okCount)) {
            throw new Error('发货结果无效，请刷新后核对订单状态')
        }
        if (okCount <= 0) {
            ElMessage.error(`发货失败：成功 0 笔，失败 ${failCount || ids.length} 笔`)
        } else if (failCount > 0) {
            ElMessage.warning(`发货部分完成：成功 ${okCount} 笔，失败 ${failCount} 笔`)
        } else {
            ElMessage.success(`发货完成：成功 ${okCount} 笔，失败 ${failCount} 笔`)
        }
        await loadData()
    } catch (err) {
        if (err === 'cancel' || err === 'close') return
        ElMessage.error(err instanceof Error ? err.message : '发货失败')
    }
}

function openBatchShip() {
    void openShipRows(selectedRows.value)
}

function applyQuery() {
    applied.activityTitle = filters.activityTitle
    applied.helpOwner = filters.helpOwner
    applied.siteName = filters.siteName
    page.value = 1
}

function handleReset() {
    statusTab.value = '全部'
    filters.activityTitle = ''
    filters.helpOwner = ''
    filters.siteName = ''
    applyQuery()
}

const exportVisible = ref(false)
const exportTypes = ref<string[]>([])
const printVisible = ref(false)
const printType = ref('自提点商品汇总')
const printOptions = ['自提点商品汇总', '自提点订单', '订单小票', '路线配送单', '路线拣货单']

function openExportDialog() {
    exportTypes.value = []
    exportVisible.value = true
}

function openPrintDialog() {
    printType.value = '自提点商品汇总'
    printVisible.value = true
}

function currentGroupRows() {
    return selectedRows.value.length ? selectedRows.value : filteredList.value
}

function currentSourceOrders(includeCancelled: boolean) {
    const groups = currentGroupRows()
    const keys = new Set(groups.map(row => `${row.activityTitle}|${row.helpOwner}|${row.siteName}`))
    return sourceOrders.value.filter(order => {
        if (!includeCancelled && (order.cancelled || order.status === 10)) return false
        return keys.has(`${order.activityTitle}|${order.helpOwner}|${order.siteName}`)
    })
}

function matchRouteName(siteName: string) {
    const hit = routes.value.find(route => route.sites.includes(siteName))
    return hit?.name || ''
}

function buildExportSheet(type: string): { headers: string[], rows: (string | number)[][] } | { error: string } {
    if (type === '订单列表') {
        const orders = currentSourceOrders(true)
        return {
            headers: ['订单编号', '帮卖团长', '活动标题', '提货点', '下单人', '收货人', '商品明细', '交易金额', '订单状态'],
            rows: orders.map(order => [
                order.orderNo,
                order.helpOwner,
                order.activityTitle,
                order.siteName,
                order.buyerName,
                `${order.receiverName} ${order.receiverPhone}`.trim(),
                goodsText(order.items),
                order.cancelled ? '0.00' : order.amount.toFixed(2),
                order.cancelled ? '已取消' : (order.pendingShip ? '待发货' : '已发货'),
            ]),
        }
    }
    if (type === '商品列表') {
        const orders = currentSourceOrders(true)
        const rows: (string | number)[][] = []
        for (const order of orders) {
            for (const item of order.items) {
                rows.push([order.orderNo, order.helpOwner, order.activityTitle, order.siteName, item.goodsName, item.skuName, item.quantity, order.cancelled ? '已取消' : (order.pendingShip ? '待发货' : '已发货')])
            }
        }
        return { headers: ['订单编号', '帮卖团长', '活动标题', '提货点', '商品', '规格', '件数', '订单状态'], rows }
    }
    if (type === '商品汇总表') {
        const counter = new Map<string, number>()
        for (const order of currentSourceOrders(false)) {
            for (const item of order.items) {
                const key = `${item.goodsName}|${item.skuName}`
                counter.set(key, (counter.get(key) || 0) + item.quantity)
            }
        }
        return {
            headers: ['商品', '规格', '售卖件数'],
            rows: [...counter.entries()].map(([key, qty]) => {
                const [name, sku] = key.split('|')
                return [name, sku, qty]
            }),
        }
    }
    if (type === '自提点商品汇总表') {
        const counter = new Map<string, number>()
        for (const order of currentSourceOrders(false)) {
            for (const item of order.items) {
                const key = `${order.siteName}|${item.goodsName}|${item.skuName}`
                counter.set(key, (counter.get(key) || 0) + item.quantity)
            }
        }
        return {
            headers: ['提货点', '商品', '规格', '售卖件数'],
            rows: [...counter.entries()].map(([key, qty]) => {
                const [site, name, sku] = key.split('|')
                return [site, name, sku, qty]
            }),
        }
    }
    if (type === '路线商品表') {
        if (!routes.value.length) return { error: '当前没有配送路线，无法导出路线商品表' }
        const siteGoods = new Map<string, number>()
        const routeSites = new Map<string, Set<string>>()
        for (const order of currentSourceOrders(false)) {
            const routeName = matchRouteName(order.siteName)
            if (!routeName) continue
            if (!routeSites.has(routeName)) routeSites.set(routeName, new Set())
            routeSites.get(routeName)!.add(order.siteName)
            for (const item of order.items) {
                const key = `${routeName}|${item.goodsName}|${item.skuName}`
                siteGoods.set(key, (siteGoods.get(key) || 0) + item.quantity)
            }
        }
        if (!siteGoods.size) return { error: '当前团单提货点未匹配到配送路线，无法导出路线商品表' }
        return {
            headers: ['配送路线', '提货点数', '商品', '规格', '商品总数'],
            rows: [...siteGoods.entries()].map(([key, qty]) => {
                const [routeName, name, sku] = key.split('|')
                return [routeName, routeSites.get(routeName)?.size || 0, name, sku, qty]
            }),
        }
    }
    if (type === '顾客购买表') {
        const merged = new Map<string, { buyer: string, receiver: string, phone: string, address: string, goods: Map<string, number>, amount: number }>()
        for (const order of currentSourceOrders(false)) {
            const key = `${order.buyerName}|${order.receiverName}|${order.receiverPhone}|${order.receiverAddress}`
            const current = merged.get(key) || {
                buyer: order.buyerName,
                receiver: order.receiverName,
                phone: order.receiverPhone,
                address: order.receiverAddress,
                goods: new Map<string, number>(),
                amount: 0,
            }
            current.amount = Number((current.amount + order.amount).toFixed(2))
            for (const item of order.items) {
                const goodsKey = `${item.goodsName} ${item.skuName}`.trim()
                current.goods.set(goodsKey, (current.goods.get(goodsKey) || 0) + item.quantity)
            }
            merged.set(key, current)
        }
        return {
            headers: ['下单人', '收货人', '电话', '收货地址', '商品明细', '交易金额'],
            rows: [...merged.values()].map(row => [
                row.buyer,
                row.receiver,
                row.phone,
                row.address,
                [...row.goods.entries()].map(([name, qty]) => `${name} x${qty}`).join('；'),
                row.amount.toFixed(2),
            ]),
        }
    }
    return { error: `不支持的导出类型：${type}` }
}

function confirmExport() {
    if (!exportTypes.value.length) {
        ElMessage.warning('请选择导出订单表类型')
        return
    }
    if (!currentGroupRows().length) {
        ElMessage.warning('没有可导出的团单')
        return
    }
    const failed: string[] = []
    let exported = 0
    for (const type of exportTypes.value) {
        const sheet = buildExportSheet(type)
        if ('error' in sheet) {
            failed.push(sheet.error)
            continue
        }
        if (!sheet.rows.length) {
            failed.push(`${type}没有可导出的真实订单`)
            continue
        }
        exportCsv(`datuantuan-group-${type}.csv`, sheet.headers, sheet.rows)
        exported += 1
    }
    if (!exported) {
        ElMessage.error(failed[0] || '导出失败')
        return
    }
    exportVisible.value = false
    exportTypes.value = []
    if (failed.length) ElMessage.warning(`已导出 ${exported} 份，另有失败：${failed.join('；')}`)
    else ElMessage.success(`已导出 ${exported} 份订单表`)
}

function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char] || char))
}

function buildPrintHtml(type: string, orders: SourceOrder[]) {
    const title = escapeHtml(type)
    let body = ''
    if (type === '自提点商品汇总') {
        const counter = new Map<string, number>()
        for (const order of orders.filter(item => !item.cancelled && item.status !== 10)) {
            for (const item of order.items) {
                const key = `${order.siteName}|${item.goodsName}|${item.skuName}`
                counter.set(key, (counter.get(key) || 0) + item.quantity)
            }
        }
        body = `<table><thead><tr><th>提货点</th><th>商品</th><th>规格</th><th>件数</th></tr></thead><tbody>${
            [...counter.entries()].map(([key, qty]) => {
                const [site, name, sku] = key.split('|')
                return `<tr><td>${escapeHtml(site)}</td><td>${escapeHtml(name)}</td><td>${escapeHtml(sku)}</td><td>${qty}</td></tr>`
            }).join('')
        }</tbody></table>`
    } else if (type === '自提点订单') {
        body = `<table><thead><tr><th>提货点</th><th>订单编号</th><th>下单人</th><th>商品明细</th><th>金额</th></tr></thead><tbody>${
            orders.filter(item => !item.cancelled && item.status !== 10).map(order =>
                `<tr><td>${escapeHtml(order.siteName)}</td><td>${escapeHtml(order.orderNo)}</td><td>${escapeHtml(order.buyerName)}</td><td>${escapeHtml(goodsText(order.items))}</td><td>${order.amount.toFixed(2)}</td></tr>`
            ).join('')
        }</tbody></table>`
    } else if (type === '订单小票') {
        body = orders.filter(item => !item.cancelled && item.status !== 10).map(order => `
            <section class="ticket">
                <h2>订单小票 ${escapeHtml(order.orderNo)}</h2>
                <p>活动：${escapeHtml(order.activityTitle)}</p>
                <p>帮卖团长：${escapeHtml(order.helpOwner)}</p>
                <p>提货点：${escapeHtml(order.siteName)}</p>
                <p>下单人：${escapeHtml(order.buyerName)}</p>
                <p>收货人：${escapeHtml(order.receiverName)} ${escapeHtml(order.receiverPhone)}</p>
                <p>商品：${escapeHtml(goodsText(order.items))}</p>
                <p>金额：￥${order.amount.toFixed(2)}</p>
            </section>
        `).join('')
    } else {
        if (!routes.value.length) throw new Error('当前没有配送路线，无法打印路线单据')
        const related = orders.filter(item => !item.cancelled && item.status !== 10 && matchRouteName(item.siteName))
        if (!related.length) throw new Error('当前团单提货点未匹配到配送路线，无法打印路线单据')
        if (type === '路线配送单') {
            body = `<table><thead><tr><th>配送路线</th><th>提货点</th><th>订单编号</th><th>收货人</th><th>商品明细</th></tr></thead><tbody>${
                related.map(order => `<tr><td>${escapeHtml(matchRouteName(order.siteName))}</td><td>${escapeHtml(order.siteName)}</td><td>${escapeHtml(order.orderNo)}</td><td>${escapeHtml(order.receiverName)}</td><td>${escapeHtml(goodsText(order.items))}</td></tr>`).join('')
            }</tbody></table>`
        } else {
            const counter = new Map<string, number>()
            for (const order of related) {
                for (const item of order.items) {
                    const key = `${matchRouteName(order.siteName)}|${item.goodsName}|${item.skuName}`
                    counter.set(key, (counter.get(key) || 0) + item.quantity)
                }
            }
            body = `<table><thead><tr><th>配送路线</th><th>商品</th><th>规格</th><th>件数</th></tr></thead><tbody>${
                [...counter.entries()].map(([key, qty]) => {
                    const [routeName, name, sku] = key.split('|')
                    return `<tr><td>${escapeHtml(routeName)}</td><td>${escapeHtml(name)}</td><td>${escapeHtml(sku)}</td><td>${qty}</td></tr>`
                }).join('')
            }</tbody></table>`
        }
    }
    if (!body || body.includes('<tbody></tbody>')) throw new Error('没有可打印的真实订单')
    return `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title>
        <style>body{font-family:sans-serif;padding:24px;color:#1f2329} table{border-collapse:collapse;width:100%} th,td{border:1px solid #ddd;padding:8px;text-align:left} .ticket{border-bottom:1px dashed #ccc;padding:12px 0}</style>
        </head><body><h1>${title}</h1>${body}</body></html>`
}

function confirmPrint() {
    const orders = currentSourceOrders(false)
    if (!orders.length) {
        ElMessage.warning('没有可打印的团单')
        return
    }
    try {
        const html = buildPrintHtml(printType.value, orders)
        const win = window.open('', '_blank')
        if (!win) {
            ElMessage.error('浏览器拦截了打印窗口，请允许弹窗后重试')
            return
        }
        win.document.write(html)
        win.document.close()
        win.focus()
        win.print()
        printVisible.value = false
    } catch (err) {
        ElMessage.error(err instanceof Error ? err.message : '打印失败')
    }
}

onMounted(loadData)
</script>

<style scoped>
.go-filter-card {
    padding: 20px 16px;
}
.go-filter-row {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: 0 20px;
}
.go-filter-item {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: none;
}
.go-label {
    font-size: 14px;
    color: #1f2329;
    flex: none;
}
.go-w-select {
    width: 180px;
}
.go-filter-actions {
    display: flex;
    align-items: center;
    margin-left: 40px;
}
.go-filter-actions .el-button {
    min-width: 64px;
}
.go-list-card {
    padding: 0 16px 16px;
}
.go-tabs {
    display: flex;
    align-items: center;
    gap: 24px;
    height: 52px;
    border-bottom: 1px solid #f0f1f3;
    margin-bottom: 16px;
}
.go-tab {
    border: none;
    background: transparent;
    padding: 0;
    height: 52px;
    font-size: 14px;
    color: #1f2329;
    cursor: pointer;
    position: relative;
}
.go-tab.active {
    color: var(--el-color-primary);
}
.go-tab.active::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    background: var(--el-color-primary);
}
.go-toolbar {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
}
.go-toolbar .el-button + .el-button {
    margin-left: 0;
}
.go-table :deep(th.el-table__cell) {
    background: #f7f8fa;
    color: #646a73;
    font-weight: 400;
}
.go-table :deep(th.el-table__cell .cell) {
    white-space: nowrap;
}
.go-table :deep(.el-table__inner-wrapper::before) {
    display: none;
}
.go-empty {
    color: #b0b4bb;
    font-size: 14px;
    line-height: 60px;
}
.go-pagination {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
    padding-right: 48px;
    font-size: 13px;
    color: #646a73;
}
.go-modal-summary {
    background: #f7f8fa;
    padding: 18px 32px;
    margin-bottom: 24px;
}
.go-modal-line {
    display: flex;
    align-items: center;
    line-height: 32px;
    font-size: 15px;
}
.go-modal-k {
    width: 110px;
    text-align: right;
    margin-right: 16px;
    color: #b0b4bb;
}
.go-modal-section {
    font-size: 20px;
    font-weight: 600;
    color: #1f2329;
    margin: 18px 0 10px;
}
.go-modal-group {
    display: block;
}
.go-modal-opt {
    margin-bottom: 12px;
}
.go-modal-desc {
    margin-left: 22px;
    color: #b0b4bb;
    font-size: 14px;
    line-height: 22px;
}
.go-print-group {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    padding-left: 8px;
}
</style>
