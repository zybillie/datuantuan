<template>
    <div class="dtt-page">
        <!-- 顶部搜索条件 -->
        <div class="dtt-card">
            <el-form :model="filters" class="ver-filter-grid" label-width="72px" size="small">
                <el-form-item label="活动名称">
                    <el-select v-model="filters.activityTitle" placeholder="请输入搜索活动名称" clearable filterable style="width: 100%">
                        <el-option v-for="act in activityOptions" :key="act" :label="act" :value="act" />
                    </el-select>
                </el-form-item>
                <el-form-item label="物流类型">
                    <el-select v-model="filters.logisticsType" placeholder="全部物流方式" style="width: 100%">
                        <el-option label="全部物流方式" value="全部物流方式" />
                        <el-option label="其他" value="其他" />
                        <el-option label="快递发货" value="快递发货" />
                        <el-option label="顾客自提" value="顾客自提" />
                        <el-option label="同城配送" value="同城配送" />
                    </el-select>
                </el-form-item>
                <el-form-item label="商品">
                    <el-select v-model="filters.goodsName" placeholder="请选择商品" clearable filterable style="width: 100%">
                        <el-option v-for="g in goodsOptions" :key="g" :label="g" :value="g" />
                    </el-select>
                </el-form-item>
                <el-form-item label="搜索">
                    <el-input v-model="filters.keyword" placeholder="跟团号/手机号/微信名/姓名" clearable @keyup.enter="page = 1" />
                </el-form-item>
                <el-form-item label="选择日期" class="ver-date-span">
                    <div class="ver-date-combo">
                        <el-select v-model="filters.datePreset" style="width: 110px; flex-shrink: 0">
                            <el-option label="全部" value="全部" />
                            <el-option label="近7天" value="近7天" />
                            <el-option label="近30天" value="近30天" />
                        </el-select>
                        <el-date-picker v-model="filters.dateRange" type="daterange" range-separator="-" start-placeholder="开始时间" end-placeholder="结束时间" value-format="YYYY-MM-DD" style="flex: 1" />
                    </div>
                </el-form-item>
                <el-form-item label-width="0">
                    <el-button type="primary" @click="page = 1">搜索</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 上半部分：SKU 商品核销情况汇总表 -->
        <div class="dtt-card">
            <div class="ver-summary-bar">
                <span class="summary-title">
                    商品核销情况：共 <b>{{ totalSkuQty }}</b> 件，待核销 <b>{{ totalSkuQty - totalVerifiedQty }}</b> 件
                </span>
                <el-button type="primary" size="small" :disabled="totalSkuQty === totalVerifiedQty" @click="handleVerifyAll">全部核销</el-button>
            </div>

            <el-table :data="visibleSkuStats" border stripe style="width: 100%" empty-text="暂无数据">
                <el-table-column prop="goodsName" label="商品名称" min-width="200" />
                <el-table-column prop="skuName" label="规格名称" min-width="180" />
                <el-table-column label="总数" width="110">
                    <template #default="{ row }">共{{ row.totalQty }}件</template>
                </el-table-column>
                <el-table-column label="核销情况" min-width="180">
                    <template #default="{ row }">
                        <span v-if="row.verifiedQty >= row.totalQty">已全部核销</span>
                        <span v-else>待核销{{ row.totalQty - row.verifiedQty }}件</span>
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
            <el-alert type="warning" :closable="false" show-icon style="margin-bottom: 12px">
                <template #title>
                    <span>建议引导团员扫码核销或确认收货</span>
                    <el-button link type="primary" @click="showConfirmWayDialog">查看确认收货方式</el-button>
                </template>
            </el-alert>

            <div class="ver-tabs-toolbar">
                <el-tabs v-model="pickupTab" class="ver-pickup-tabs" @tab-change="page = 1">
                    <el-tab-pane label="待提货" name="待提货" />
                    <el-tab-pane label="部分提货" name="部分提货" />
                    <el-tab-pane label="已提货" name="已提货" />
                </el-tabs>
                <div class="ver-toolbar-btns">
                    <el-button size="small" @click="router.push('/orders/verification_record')">查看核销记录</el-button>
                    <el-button size="small" :disabled="!selectedRows.length" @click="handleBatchVerify(true)">核销并打印</el-button>
                    <el-button size="small" :disabled="!selectedRows.length" @click="handleBatchVerify(false)">批量核销</el-button>
                </div>
            </div>

            <el-table v-loading="loading" :data="pagedOrders" border stripe class="ver-compact-table" style="width: 100%" empty-text="暂无数据" @selection-change="(rows: OrderRecord[]) => (selectedRows = rows)">
                <el-table-column type="selection" width="36" :selectable="(row: OrderRecord) => row.verifiedQty < row.quantity" />
                <el-table-column prop="activityTitle" label="活动名称" min-width="95" show-overflow-tooltip />
                <el-table-column label="跟团号/昵称" width="82">
                    <template #default="{ row }">
                        <div>{{ row.followNo }}</div>
                        <div class="sub-text">{{ row.nickname }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="收件人信息" min-width="130">
                    <template #default="{ row }">
                        <div class="recv-row">
                            <span>{{ revealedRecv[row.id] ? row.receiverName : maskName(row.receiverName) }}</span>
                            <el-button link type="primary" size="small" @click="revealedRecv[row.id] = !revealedRecv[row.id]">
                                {{ revealedRecv[row.id] ? '隐藏' : '查看' }}
                            </el-button>
                        </div>
                        <div class="sub-text">{{ revealedRecv[row.id] ? row.receiverPhone : maskPhone(row.virtualPhone || row.receiverPhone) }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="remark" label="备注" min-width="62" show-overflow-tooltip>
                    <template #default="{ row }">{{ row.remark || '' }}</template>
                </el-table-column>
                <el-table-column label="下单时间" width="88">
                    <template #default="{ row }">
                        <div>{{ (row.orderTime || '').split(' ')[0] }}</div>
                        <div class="sub-text">{{ (row.orderTime || '').split(' ')[1] || '' }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="订单金额" width="78">
                    <template #default="{ row }">￥{{ row.amount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="logisticsType" label="物流类型" width="68" />
                <el-table-column label="订单状态" width="72">
                    <template #default="{ row }">
                        <el-tag :type="row.verifiedQty >= row.quantity ? 'success' : row.verifiedQty > 0 ? 'warning' : 'danger'" size="small">
                            {{ row.verifiedQty >= row.quantity ? '已提货' : row.verifiedQty > 0 ? '部分提货' : '待提货' }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="135">
                    <template #default="{ row }">
                        <div>{{ row.goodsName }}</div>
                        <div class="sub-text">{{ row.skuName }} × {{ row.quantity }}（已核{{ row.verifiedQty }}件）</div>
                    </template>
                </el-table-column>
                <el-table-column label="本次核销" width="110">
                    <template #default="{ row }">
                        <el-input-number v-if="row.verifiedQty < row.quantity" v-model="verifyInputs[row.id]" :min="1" :max="row.quantity - row.verifiedQty" size="small" style="width: 96px" />
                        <span v-else class="sub-text">已核完</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="112">
                    <template #default="{ row }">
                        <div class="ver-op-links">
                            <el-button link type="primary" size="small" @click="openOrderDetail(row)">查看详情</el-button>
                            <el-button link type="primary" size="small" @click="openVerRefund(row)">退款</el-button>
                            <el-button link type="danger" size="small" @click="openVerCancel(row)">取消订单</el-button>
                            <el-button link type="primary" size="small" @click="openVerRemark(row)">增加备注</el-button>
                            <el-button link type="primary" size="small" @click="openVerRecordModal(row)">核销记录</el-button>
                        </div>
                    </template>
                </el-table-column>
            </el-table>

            <div class="dtt-pagination pager-row">
                <span class="total-text">共有 {{ tabOrders.length }} 条</span>
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :total="tabOrders.length"
                    :page-sizes="[10, 20, 40]"
                    layout="sizes, prev, pager, next"
                />
            </div>
        </div>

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

        <!-- 仅退款弹窗 -->
        <el-dialog v-model="verRefund.visible" title="仅退款" width="580px">
            <el-alert title="选择当前的退款方式，不会取消商品数量" type="info" show-icon :closable="false" style="margin-bottom: 12px" />
            <template v-if="verRefund.order">
                <div class="refund-summary-bar">
                    <span>可退¥{{ verRefundMax.toFixed(2) }}，可取消{{ verRefund.order.quantity }}件</span>
                    <span>商品总额：¥{{ verRefund.order.amount.toFixed(2) }}</span>
                    <span>实收：¥{{ verRefund.order.amount.toFixed(2) }}</span>
                </div>
                <el-form label-width="124px" class="nowrap-label-form">
                    <el-form-item label="全选">
                        <el-checkbox v-model="verRefund.checked">
                            {{ verRefund.order.goodsName }}（{{ verRefund.order.skuName }}，¥{{ verRefund.order.amount.toFixed(2) }} × {{ verRefund.order.quantity }}）
                        </el-checkbox>
                    </el-form-item>
                    <el-form-item label="退款金额（元）">
                        <el-input-number v-model="verRefund.amount" :min="0.01" :max="Math.max(0.01, verRefundMax)" :precision="2" />
                    </el-form-item>
                    <el-form-item label="退款备注">
                        <el-input v-model="verRefund.reason" type="textarea" :rows="2" placeholder="请输入退款原因等信息" />
                    </el-form-item>
                    <el-form-item label="合计">
                        <strong style="color: #f56c6c">共退款¥{{ verRefund.checked ? verRefund.amount.toFixed(2) : '0.00' }}</strong>
                    </el-form-item>
                </el-form>
            </template>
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
    applyAftersaleRemote,
    reviewAftersaleRemote,
    type OrderRecord,
    type VerificationLog
} from '@/api/dtt/orders'
import {
    fetchVerificationsPage,
    mapVerificationToLog,
    mapVerificationToOrder,
    verifyOrderApi
} from '@/api/dtt/remainingOps'
import { updateOrderStatusApi } from '@/api/dtt/realApi'

const router = useRouter()
const loading = ref(false)
const orders = ref<OrderRecord[]>([])
const logs = ref<VerificationLog[]>([])
const verificationOrderIds = reactive<Record<string, string>>({})
const selectedRows = ref<OrderRecord[]>([])
const verifyInputs = reactive<Record<string, number>>({})
const revealedRecv = reactive<Record<string, boolean>>({})
const skuExpanded = ref(false)
const guideDrawerVisible = ref(false)
const rowLogModal = reactive({ visible: false, items: [] as VerificationLog[] })
const verRefund = reactive({ visible: false, order: null as OrderRecord | null, checked: true, amount: 0, reason: '' })
const verCancel = reactive({ visible: false, order: null as OrderRecord | null, mode: 'all' as 'all' | 'single' })
const verRemark = reactive({ visible: false, order: null as OrderRecord | null, text: '', privateText: '' })
const pickupTab = ref('待提货')
const page = ref(1)
const pageSize = ref(20)

const filters = reactive({
    activityTitle: '',
    logisticsType: '全部物流方式',
    goodsName: '',
    keyword: '',
    datePreset: '全部',
    dateRange: [] as string[]
})

const activityOptions = computed(() => [...new Set(orders.value.map(o => o.activityTitle).filter(Boolean))])
const goodsOptions = computed(() => [...new Set(orders.value.map(o => o.goodsName).filter(Boolean))])

const verRefundMax = computed(() => {
    if (!verRefund.order) return 0
    return Math.max(0, verRefund.order.amount - (verRefund.order.refundAmount || 0))
})

function maskName(name: string) {
    if (!name) return '--'
    return name.slice(0, 1) + '*'.repeat(Math.max(1, name.length - 1))
}

function maskPhone(phone: string) {
    if (!phone) return '--'
    if (phone.includes('*')) return phone
    return phone.length >= 7 ? phone.slice(0, 3) + '****' + phone.slice(-4) : phone
}

function openOrderDetail(row: OrderRecord) {
    const href = router.resolve({ path: '/orders/order_detail', query: { parent_order_sn: row.orderNo } }).href
    window.open(href, '_blank')
}

const baseFilteredOrders = computed(() => {
    return orders.value.filter(o => {
        if (filters.activityTitle && o.activityTitle !== filters.activityTitle) return false
        if (filters.logisticsType && filters.logisticsType !== '全部物流方式') {
            const logMap: Record<string, string[]> = {
                '快递发货': ['快递物流', '快递发货'],
                '顾客自提': ['团长自提', '顾客自提'],
                '同城配送': ['同城配送'],
                '其他': ['到店核销', '其他']
            }
            const allowed = logMap[filters.logisticsType] || [filters.logisticsType]
            if (!allowed.includes(o.logisticsType)) return false
        }
        if (filters.goodsName && o.goodsName !== filters.goodsName) return false
        if (filters.keyword.trim()) {
            const kw = filters.keyword.trim().toLowerCase()
            const hay = [o.followNo, o.receiverPhone, o.virtualPhone, o.nickname, o.receiverName].join(' ').toLowerCase()
            if (!hay.includes(kw)) return false
        }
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

async function loadData() {
    loading.value = true
    try {
        const [verifyPage, orderRes] = await Promise.all([
            fetchVerificationsPage({ page: 1, pageSize: 100 }),
            fetchOrders('group').catch(() => ({ data: [] as OrderRecord[] }))
        ])
        const orderMap = new Map((orderRes.data || []).map(item => [item.orderNo, item]))
        orders.value = (verifyPage.list || []).map(row => {
            verificationOrderIds[String(row.id)] = String(row.orderId)
            return mapVerificationToOrder(row, orderMap.get(row.orderSn))
        })
        logs.value = (verifyPage.list || [])
            .filter(row => Number(row.status) === 1)
            .map(row => mapVerificationToLog(row, orderMap.get(row.orderSn)))
        for (const o of orders.value) {
            verifyInputs[o.id] = Math.max(1, o.quantity - o.verifiedQty)
        }
    } catch (err: any) {
        orders.value = []
        logs.value = []
        ElMessage.error(err?.message || '加载核销列表失败')
    } finally {
        loading.value = false
    }
}

async function doVerify(targets: { row: OrderRecord; qty: number }[], _way: VerificationLog['way']) {
    for (const target of targets) {
        await verifyOrderApi(target.row.id)
    }
    await loadData()
}

async function verifySingle(row: OrderRecord, withPrint: boolean) {
    const qty = Math.min(row.quantity - row.verifiedQty, Math.max(1, verifyInputs[row.id] || 1))
    const actionLabel = withPrint ? '核销并打印' : '核销'
    try {
        await ElMessageBox.confirm(
            `确认对订单 ${row.orderNo}（${row.goodsName} × ${qty}）执行「${actionLabel}」吗？`,
            actionLabel,
            { type: 'warning', confirmButtonText: '确定', cancelButtonText: '取消' }
        )
    } catch {
        return
    }
    try {
        await doVerify([{ row, qty }], withPrint ? '核销并打印' : '后台核销')
        ElMessage.success(withPrint ? `已核销 ${qty} 件并发送小票打印任务` : `已核销 ${qty} 件`)
    } catch (err: any) {
        ElMessage.error(err?.message || '核销失败')
    }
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
    try {
        await doVerify(targets, withPrint ? '核销并打印' : '批量核销')
        selectedRows.value = []
        ElMessage.success(withPrint ? `已批量核销 ${targets.length} 单并打印` : `已批量核销 ${targets.length} 单`)
    } catch (err: any) {
        ElMessage.error(err?.message || '批量核销失败')
        await loadData()
    }
}

async function handleVerifyAll() {
    const pending = baseFilteredOrders.value.filter(r => r.verifiedQty < r.quantity)
    if (!pending.length) return
    try {
        await ElMessageBox.confirm(
            `确认将当前筛选下的 ${pending.length} 笔未核销订单全部核销吗？`,
            '全部核销',
            { type: 'warning', confirmButtonText: '确定', cancelButtonText: '取消' }
        )
    } catch {
        return
    }
    try {
        await doVerify(
            pending.map(row => ({ row, qty: row.quantity - row.verifiedQty })),
            '批量核销'
        )
        ElMessage.success('已全部核销完成')
    } catch (err: any) {
        ElMessage.error(err?.message || '全部核销失败')
        await loadData()
    }
}

function showConfirmWayDialog() {
    guideDrawerVisible.value = true
}

function openVerRecordModal(row: OrderRecord) {
    rowLogModal.items = logs.value.filter(l => l.orderNo === row.orderNo)
    rowLogModal.visible = true
}

function openVerRefund(row: OrderRecord) {
    verRefund.order = row
    verRefund.checked = true
    verRefund.amount = Math.max(0.01, row.amount - (row.refundAmount || 0))
    verRefund.reason = ''
    verRefund.visible = true
}

async function submitVerRefund() {
    if (!verRefund.order) return
    if (!verRefund.checked) {
        ElMessage.warning('请先勾选需要退款的商品')
        return
    }
    try {
        const orderId = verificationOrderIds[verRefund.order.id] || verRefund.order.id
        const created = await applyAftersaleRemote(orderId, verRefund.amount, verRefund.reason || '核销页退款', 1)
        if (created?.id) {
            await reviewAftersaleRemote(String(created.id), 'approve', '核销页退款通过')
        }
        verRefund.visible = false
        await loadData()
        ElMessage.success('退款已提交')
    } catch (err: any) {
        ElMessage.error(err?.message || '退款失败')
    }
}

function openVerCancel(row: OrderRecord) {
    verCancel.order = row
    verCancel.mode = 'all'
    verCancel.visible = true
}

async function submitVerCancel() {
    if (!verCancel.order) return
    try {
        const orderId = verificationOrderIds[verCancel.order.id] || verCancel.order.id
        await updateOrderStatusApi(orderId, { status: 50 })
        verCancel.visible = false
        await loadData()
        ElMessage.success('订单已取消')
    } catch (err: any) {
        ElMessage.error(err?.message || '取消订单失败')
    }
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
    orders.value = orders.value.map(o => (o.id === id ? { ...o, remark: verRemark.text.trim() } : o))
    verRemark.visible = false
    ElMessage.success('备注已更新')
}

onMounted(loadData)
</script>

<style scoped>
.dtt-page { padding-right: 66px; } /* 1440/1920 下为右侧悬浮「智能助手/通知」栏预留空间，避免遮挡最右侧按钮与操作列 */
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
.recv-row {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
}
.sub-text {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
.refund-summary-bar {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    background: #fafafa;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    padding: 10px 12px;
    margin-bottom: 14px;
    font-size: 13px;
    color: #303133;
}
.nowrap-label-form :deep(.el-form-item__label) {
    white-space: nowrap;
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

.ver-filter-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px 14px; align-items: center; }
.ver-filter-grid :deep(.el-form-item) { margin-bottom: 0; margin-right: 0; }
.ver-date-span { grid-column: span 2; }
.ver-date-combo { display: flex; align-items: center; gap: 8px; width: 100%; }
.ver-summary-bar { display: flex; align-items: center; gap: 14px; margin-bottom: 12px; }
.ver-tabs-toolbar { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e4e7ed; margin-bottom: 12px; gap: 12px; }
.ver-pickup-tabs :deep(.el-tabs__header) { margin-bottom: 0; }
.ver-pickup-tabs :deep(.el-tabs__nav-wrap::after) { display: none; }
.ver-toolbar-btns { display: flex; align-items: center; gap: 8px; padding-bottom: 6px; }
.ver-compact-table :deep(.cell) { padding: 0 6px; font-size: 12px; line-height: 1.45; }
.ver-op-links { display: flex; flex-direction: column; align-items: flex-start; gap: 1px; }
.ver-op-links :deep(.el-button + .el-button) { margin-left: 0; }
</style>
