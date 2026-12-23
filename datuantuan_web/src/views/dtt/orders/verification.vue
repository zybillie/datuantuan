<template>
    <div class="dtt-page">
        <!-- 顶部搜索条件 -->
        <div class="dtt-card">
            <el-form :model="filters" inline class="dtt-filter-bar">
                <el-form-item label="活动名称">
                    <el-input v-model="filters.activityTitle" placeholder="请输入搜索活动名称" clearable style="width: 190px" />
                </el-form-item>
                <el-form-item label="物流类型">
                    <el-select v-model="filters.logisticsType" placeholder="全部物流方式" style="width: 140px">
                        <el-option label="全部物流方式" value="全部物流方式" />
                        <el-option label="其他" value="其他" />
                        <el-option label="快递发货" value="快递发货" />
                        <el-option label="顾客自提" value="顾客自提" />
                        <el-option label="同城配送" value="同城配送" />
                    </el-select>
                </el-form-item>
                <el-form-item label="商品">
                    <el-select v-model="filters.goodsName" placeholder="请选择商品" clearable filterable style="width: 180px">
                        <el-option v-for="g in goodsOptions" :key="g" :label="g" :value="g" />
                    </el-select>
                </el-form-item>
                <el-form-item label="选择日期">
                    <el-date-picker
                        v-model="filters.dateRange"
                        type="daterange"
                        range-separator="~"
                        start-placeholder="开始时间"
                        end-placeholder="结束时间"
                        value-format="YYYY-MM-DD"
                        style="width: 240px"
                    />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">搜索</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 上半部分：SKU 商品核销情况汇总表 -->
        <div class="dtt-card">
            <div class="dtt-toolbar">
                <div class="dtt-toolbar-left">
                    <span class="summary-title">
                        商品核销情况：共 <b>{{ totalSkuQty }}</b> 件，已核销 <b>{{ totalVerifiedQty }}</b> 件（待核销 {{ totalSkuQty - totalVerifiedQty }} 件）
                    </span>
                </div>
                <div class="dtt-toolbar-right">
                    <el-button type="primary" :disabled="totalSkuQty === totalVerifiedQty" @click="handleVerifyAll">全部核销</el-button>
                </div>
            </div>

            <el-table :data="visibleSkuStats" border stripe style="width: 100%">
                <el-table-column prop="goodsName" label="商品名称" min-width="200" />
                <el-table-column prop="skuName" label="规格名称" min-width="180" />
                <el-table-column prop="totalQty" label="总数" width="110" />
                <el-table-column label="核销情况" min-width="180">
                    <template #default="{ row }">
                        <span>已核销 {{ row.verifiedQty }} / {{ row.totalQty }}</span>
                        <el-tag
                            :type="row.verifiedQty >= row.totalQty ? 'success' : row.verifiedQty > 0 ? 'warning' : 'info'"
                            size="small"
                            style="margin-left: 8px"
                        >
                            {{ row.verifiedQty >= row.totalQty ? '已全部核销' : row.verifiedQty > 0 ? '部分核销' : '待核销' }}
                        </el-tag>
                    </template>
                </el-table-column>
            </el-table>

            <div v-if="skuStats.length > 3" class="expand-row">
                <el-button link type="primary" @click="skuExpanded = !skuExpanded">
                    {{ skuExpanded ? '收起' : '展开更多' }}
                </el-button>
            </div>
        </div>

        <!-- 下半部分：订单核销列表 -->
        <div class="dtt-card">
            <el-alert type="info" :closable="false" show-icon style="margin-bottom: 12px">
                <template #title>
                    <span>建议引导团员扫码核销或确认收货</span>
                    <el-button link type="primary" @click="showConfirmWayDialog">查看确认收货方式</el-button>
                </template>
            </el-alert>

            <el-tabs v-model="pickupTab" @tab-change="page = 1">
                <el-tab-pane label="待提货" name="待提货" />
                <el-tab-pane label="部分提货" name="部分提货" />
                <el-tab-pane label="已提货" name="已提货" />
            </el-tabs>

            <div class="dtt-toolbar">
                <div class="dtt-toolbar-left">
                    <el-button @click="router.push('/orders/verification_record')">查看核销记录</el-button>
                    <el-button type="primary" plain @click="handleBatchVerify(true)">核销并打印</el-button>
                    <el-button type="primary" @click="handleBatchVerify(false)">批量核销</el-button>
                </div>
                <div class="dtt-toolbar-right">
                    <span class="sub-text">已选 {{ selectedRows.length }} 单</span>
                </div>
            </div>

            <el-table
                v-loading="loading"
                :data="pagedOrders"
                border
                stripe
                style="width: 100%"
                @selection-change="(rows: OrderRecord[]) => (selectedRows = rows)"
            >
                <el-table-column type="selection" width="46" :selectable="(row: OrderRecord) => row.verifiedQty < row.quantity" />
                <el-table-column prop="activityTitle" label="活动名称" min-width="170" show-overflow-tooltip />
                <el-table-column label="跟团号/昵称" width="120">
                    <template #default="{ row }">
                        <div>{{ row.followNo }}</div>
                        <div class="sub-text">{{ row.nickname }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="收件人信息" min-width="160">
                    <template #default="{ row }">
                        <div>{{ row.receiverName }} {{ row.receiverPhone }}</div>
                        <div class="sub-text">{{ row.siteName }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="remark" label="备注" min-width="110" show-overflow-tooltip>
                    <template #default="{ row }">{{ row.remark || '--' }}</template>
                </el-table-column>
                <el-table-column prop="orderTime" label="下单时间" width="155" />
                <el-table-column label="订单金额" width="100">
                    <template #default="{ row }">￥{{ row.amount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="logisticsType" label="物流类型" width="95" />
                <el-table-column label="订单状态" width="95">
                    <template #default="{ row }">
                        <el-tag :type="row.verifiedQty >= row.quantity ? 'success' : row.verifiedQty > 0 ? 'warning' : 'danger'" size="small">
                            {{ row.verifiedQty >= row.quantity ? '已提货' : row.verifiedQty > 0 ? '部分提货' : '待提货' }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="170">
                    <template #default="{ row }">
                        <div>{{ row.goodsName }}</div>
                        <div class="sub-text">{{ row.skuName }}（已核 {{ row.verifiedQty }}/{{ row.quantity }}）</div>
                    </template>
                </el-table-column>
                <el-table-column label="本次核销" width="120">
                    <template #default="{ row }">
                        <el-input-number
                            v-if="row.verifiedQty < row.quantity"
                            v-model="verifyInputs[row.id]"
                            :min="1"
                            :max="row.quantity - row.verifiedQty"
                            size="small"
                            controls-position="right"
                            style="width: 90px"
                        />
                        <span v-else class="sub-text">已核完</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="240" fixed="right">
                    <template #default="{ row }">
                        <div style="display: flex; flex-wrap: wrap; gap: 2px 8px;">
                            <el-button v-if="row.verifiedQty < row.quantity" link type="primary" size="small" @click="verifySingle(row, false)">核销</el-button>
                            <el-button v-if="row.verifiedQty < row.quantity" link type="success" size="small" @click="verifySingle(row, true)">核销并打印</el-button>
                            <el-button link type="primary" size="small" @click="router.push({ path: '/orders/order_detail', query: { parent_order_sn: row.orderNo } })">查看详情</el-button>
                            <el-button link type="primary" size="small" @click="openVerRefund(row)">退款</el-button>
                            <el-button link type="danger" size="small" @click="openVerCancel(row)">取消订单</el-button>
                            <el-button link type="primary" size="small" @click="openVerRemark(row)">增加备注</el-button>
                            <el-button link type="primary" size="small" @click="openVerRecordModal(row)">核销记录</el-button>
                        </div>
                    </template>
                </el-table-column>
            </el-table>

            <div class="dtt-pagination">
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :total="tabOrders.length"
                    :page-sizes="[10, 20, 50]"
                    layout="total, sizes, prev, pager, next"
                />
            </div>
        </div>

        <!-- 核销记录抽屉 -->
        <el-drawer v-model="logDrawerVisible" title="商品核销记录" size="580px">
            <el-table :data="logs" border stripe>
                <el-table-column prop="verifyTime" label="核销时间" width="155" />
                <el-table-column prop="orderNo" label="订单号" width="145" />
                <el-table-column label="商品/规格" min-width="160">
                    <template #default="{ row }">{{ row.goodsName }}（{{ row.skuName }}）</template>
                </el-table-column>
                <el-table-column prop="verifyQty" label="数量" width="60" />
                <el-table-column prop="way" label="方式" width="90" />
            </el-table>
        </el-drawer>

        <!-- 履约信誉提升指南抽屉 -->
        <el-drawer v-model="guideDrawerVisible" title="履约信誉提升指南" size="460px">
            <div style="line-height: 1.8; color: #606266; font-size: 14px">
                <p>1. 引导团员在提货时出示核销码，扫码核销后订单将即时更新为已提货。</p>
                <p>2. 也可提醒团员在小程序订单详情页点击「确认收货」，有助于提升团长履约信誉分与结算效率。</p>
            </div>
            <template #footer>
                <el-button type="primary" @click="guideDrawerVisible = false">知道了</el-button>
            </template>
        </el-drawer>

        <!-- 订单级核销记录弹窗 -->
        <el-dialog v-model="rowLogModal.visible" title="核销记录" width="560px">
            <el-table :data="rowLogModal.items" border empty-text="暂无核销记录">
                <el-table-column prop="verifyTime" label="核销时间" width="160" />
                <el-table-column prop="goodsName" label="商品" min-width="150" />
                <el-table-column prop="verifyQty" label="数量" width="70" />
                <el-table-column prop="way" label="方式" width="100" />
            </el-table>
            <div style="text-align: right; margin-top: 10px; font-size: 12px; color: #909399">
                共有 {{ rowLogModal.items.length }} 条
            </div>
        </el-dialog>

        <!-- 退款弹窗 -->
        <el-dialog v-model="verRefund.visible" title="退款" width="500px">
            <el-alert title="选择当前的退款方式，不会取消商品数量" type="info" show-icon :closable="false" style="margin-bottom: 12px" />
            <el-form v-if="verRefund.order" label-width="100px">
                <el-form-item label="退款金额（元）">
                    <el-input-number v-model="verRefund.amount" :min="0.01" :max="verRefund.order.amount" :precision="2" />
                </el-form-item>
                <el-form-item label="退款备注">
                    <el-input v-model="verRefund.reason" type="textarea" :rows="2" placeholder="请输入退款原因等信息" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="verRefund.visible = false">取消</el-button>
                <el-button type="primary" @click="submitVerRefund">提交</el-button>
            </template>
        </el-dialog>

        <!-- 取消订单弹窗 -->
        <el-dialog v-model="verCancel.visible" title="取消订单" width="440px">
            <el-radio-group v-model="verCancel.mode">
                <el-radio value="all">全部取消</el-radio>
                <el-radio value="single">单品取消</el-radio>
            </el-radio-group>
            <template #footer>
                <el-button @click="verCancel.visible = false">取消</el-button>
                <el-button type="primary" @click="submitVerCancel">确认取消</el-button>
            </template>
        </el-dialog>

        <!-- 修改备注弹窗 -->
        <el-dialog v-model="verRemark.visible" title="修改备注" width="480px">
            <el-form label-position="top">
                <el-form-item label="团长备注（团员可见）">
                    <el-input v-model="verRemark.text" type="textarea" :rows="3" placeholder="请输入" />
                </el-form-item>
                <el-form-item label="私密备注（仅本团长可见）">
                    <el-input v-model="verRemark.privateText" type="textarea" :rows="3" placeholder="请输入" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="verRemark.visible = false">取消</el-button>
                <el-button type="primary" @click="submitVerRemark">确认</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
    fetchOrders,
    updateOrdersStore,
    fetchVerifyLogs,
    saveVerifyLogs,
    type OrderRecord,
    type VerificationLog
} from '@/api/dtt/orders'

const router = useRouter()
const loading = ref(false)
const guideDrawerVisible = ref(false)
const rowLogModal = reactive({ visible: false, items: [] as VerificationLog[] })
const verRefund = reactive({ visible: false, order: null as OrderRecord | null, amount: 0, reason: '' })
const verCancel = reactive({ visible: false, order: null as OrderRecord | null, mode: 'all' as 'all' | 'single' })
const verRemark = reactive({ visible: false, order: null as OrderRecord | null, text: '', privateText: '' })
const orders = ref<OrderRecord[]>([])
const logs = ref<VerificationLog[]>([])
const selectedRows = ref<OrderRecord[]>([])
const verifyInputs = reactive<Record<string, number>>({})
const pickupTab = ref('待提货')
const skuExpanded = ref(false)
const logDrawerVisible = ref(false)
const page = ref(1)
const pageSize = ref(10)

const filters = reactive({
    activityTitle: '',
    logisticsType: '全部物流方式',
    goodsName: '',
    dateRange: [] as string[]
})

const goodsOptions = computed(() => [...new Set(orders.value.map(i => i.goodsName).filter(Boolean))])

const baseFilteredOrders = computed(() => {
    return orders.value.filter(o => {
        if (o.orderStatus === '已取消') return false
        if (filters.activityTitle && !o.activityTitle.includes(filters.activityTitle)) return false
        if (filters.logisticsType && filters.logisticsType !== '全部物流方式') {
            const matchMap: Record<string, string[]> = {
                快递发货: ['快递物流', '快递发货'],
                顾客自提: ['团长自提', '顾客自提'],
                同城配送: ['同城配送'],
                其他: ['到店核销', '其他']
            }
            const allowed = matchMap[filters.logisticsType] || [filters.logisticsType]
            if (!allowed.includes(o.logisticsType)) return false
        }
        if (filters.goodsName && o.goodsName !== filters.goodsName) return false
        if (filters.dateRange && filters.dateRange.length === 2) {
            const d = o.orderTime.slice(0, 10)
            if (d < filters.dateRange[0] || d > filters.dateRange[1]) return false
        }
        return true
    })
})

const skuStats = computed(() => {
    const map = new Map<string, { goodsName: string; skuName: string; totalQty: number; verifiedQty: number }>()
    for (const o of baseFilteredOrders.value) {
        const key = o.goodsName + '||' + o.skuName
        const cur = map.get(key) || { goodsName: o.goodsName, skuName: o.skuName, totalQty: 0, verifiedQty: 0 }
        cur.totalQty += o.quantity
        cur.verifiedQty += o.verifiedQty
        map.set(key, cur)
    }
    return [...map.values()]
})

const visibleSkuStats = computed(() => (skuExpanded.value ? skuStats.value : skuStats.value.slice(0, 3)))
const totalSkuQty = computed(() => skuStats.value.reduce((s, i) => s + i.totalQty, 0))
const totalVerifiedQty = computed(() => skuStats.value.reduce((s, i) => s + i.verifiedQty, 0))

const tabOrders = computed(() => {
    return baseFilteredOrders.value.filter(o => {
        if (pickupTab.value === '待提货') return o.verifiedQty === 0
        if (pickupTab.value === '部分提货') return o.verifiedQty > 0 && o.verifiedQty < o.quantity
        return o.verifiedQty >= o.quantity
    })
})

const pagedOrders = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return tabOrders.value.slice(start, start + pageSize.value)
})

function nowTs() {
    const d = new Date()
    const p = (n: number) => String(n).padStart(2, '0')
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

async function loadData() {
    loading.value = true
    try {
        const [oRes, lRes] = await Promise.all([fetchOrders(), fetchVerifyLogs()])
        orders.value = oRes.data || []
        logs.value = lRes.data || []
        for (const o of orders.value) {
            verifyInputs[o.id] = Math.max(1, o.quantity - o.verifiedQty)
        }
    } finally {
        loading.value = false
    }
}

async function doVerify(targets: { row: OrderRecord; qty: number }[], way: VerificationLog['way']) {
    const qtyMap = new Map(targets.map(t => [t.row.id, t.qty]))
    await updateOrdersStore(all =>
        all.map(item => {
            const add = qtyMap.get(item.id)
            if (!add) return item
            const nextQty = Math.min(item.quantity, item.verifiedQty + add)
            const nextStatus = nextQty >= item.quantity ? '已提货' : '部分提货'
            return { ...item, verifiedQty: nextQty, orderStatus: nextStatus }
        })
    )
    const ts = nowTs()
    const newLogs: VerificationLog[] = targets.map(t => ({
        id: 'VL-' + Date.now() + '-' + t.row.id,
        orderNo: t.row.orderNo,
        activityTitle: t.row.activityTitle,
        followNo: t.row.followNo,
        nickname: t.row.nickname,
        goodsName: t.row.goodsName,
        skuName: t.row.skuName,
        verifyQty: t.qty,
        verifyTime: ts,
        operator: '管理员',
        way
    }))
    await saveVerifyLogs([...newLogs, ...logs.value])
    await loadData()
}

async function verifySingle(row: OrderRecord, withPrint: boolean) {
    const qty = Math.min(row.quantity - row.verifiedQty, Math.max(1, verifyInputs[row.id] || 1))
    await doVerify([{ row, qty }], withPrint ? '核销并打印' : '后台核销')
    ElMessage.success(withPrint ? `已核销 ${qty} 件并发送小票打印任务` : `已核销 ${qty} 件`)
}

async function handleBatchVerify(withPrint: boolean) {
    const eligible = selectedRows.value.filter(r => r.verifiedQty < r.quantity)
    if (!eligible.length) {
        ElMessage.warning('请先勾选待核销订单')
        return
    }
    const targets = eligible.map(row => ({
        row,
        qty: Math.min(row.quantity - row.verifiedQty, Math.max(1, verifyInputs[row.id] || 1))
    }))
    await doVerify(targets, withPrint ? '核销并打印' : '批量核销')
    selectedRows.value = []
    ElMessage.success(withPrint ? `已批量核销 ${targets.length} 单并打印` : `已批量核销 ${targets.length} 单`)
}

async function handleVerifyAll() {
    const pending = baseFilteredOrders.value.filter(r => r.verifiedQty < r.quantity)
    if (!pending.length) return
    await ElMessageBox.confirm(`确认将当前筛选下的 ${pending.length} 笔未核销订单全部核销吗？`, '全部核销', { type: 'warning' })
    await doVerify(
        pending.map(row => ({ row, qty: row.quantity - row.verifiedQty })),
        '批量核销'
    )
    ElMessage.success('已全部核销完成')
}

function showConfirmWayDialog() {
    guideDrawerVisible.value = true
    return

    ElMessageBox.alert(
        '支持 3 种确认收货方式：1）团员出示核销码由团长扫码核销；2）团员在小程序订单详情主动点击确认收货；3）团长在 PC 后台商品核销页勾选批量核销。',
        '确认收货方式说明',
        { confirmButtonText: '知道了' }
    )
}


function openVerRecordModal(row: OrderRecord) {
    rowLogModal.items = logs.value.filter(l => l.orderNo === row.orderNo)
    rowLogModal.visible = true
}

function openVerRefund(row: OrderRecord) {
    verRefund.order = row
    verRefund.amount = row.amount
    verRefund.reason = ''
    verRefund.visible = true
}

async function submitVerRefund() {
    if (!verRefund.order) return
    const id = verRefund.order.id
    await updateOrdersStore(all => all.map(o => (o.id === id ? { ...o, refundAmount: verRefund.amount, aftersaleStatus: '已退款' } : o)))
    verRefund.visible = false
    await loadData()
    ElMessage.success('退款已提交')
}

function openVerCancel(row: OrderRecord) {
    verCancel.order = row
    verCancel.mode = 'all'
    verCancel.visible = true
}

async function submitVerCancel() {
    if (!verCancel.order) return
    const id = verCancel.order.id
    await updateOrdersStore(all => all.map(o => (o.id === id ? { ...o, orderStatus: '已取消' } : o)))
    verCancel.visible = false
    await loadData()
    ElMessage.success('订单已取消')
}

function openVerRemark(row: OrderRecord) {
    verRemark.order = row
    verRemark.text = row.remark || ''
    verRemark.privateText = ''
    verRemark.visible = true
}

async function submitVerRemark() {
    if (!verRemark.order) return
    const id = verRemark.order.id
    await updateOrdersStore(all => all.map(o => (o.id === id ? { ...o, remark: verRemark.text.trim() } : o)))
    verRemark.visible = false
    await loadData()
    ElMessage.success('备注已更新')
}

onMounted(loadData)
</script>

<style scoped>
.summary-title {
    font-size: 14px;
    color: #303133;
}
.summary-title b {
    color: #e02e24;
}
.expand-row {
    text-align: center;
    margin-top: 8px;
}
.sub-text {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
</style>
