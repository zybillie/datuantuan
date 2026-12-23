<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-alert type="warning" :closable="false" show-icon>
                <template #title>
                    <div>1. 批量退款属高危操作，一旦处理成功，退款无法撤回，请谨慎操作。</div>
                    <div>2. 已经退过款的订单不支持再次批量退款。</div>
                </template>
            </el-alert>
        </div>

        <div class="dtt-card">
            <el-form :model="filters" class="br-filter-grid" label-width="84px" size="small">
                <el-form-item label="活动名称">
                    <el-select
                        v-model="filters.activityTitle"
                        placeholder="请输入搜索活动名称"
                        clearable
                        filterable
                        style="width: 100%"
                    >
                        <el-option v-for="act in activityOptions" :key="act" :label="act" :value="act" />
                    </el-select>
                </el-form-item>
                <el-form-item label="商品名称">
                    <el-select v-model="filters.goodsName" placeholder="请选择商品" clearable filterable style="width: 100%">
                        <el-option v-for="g in goodsOptions" :key="g" :label="g" :value="g" />
                    </el-select>
                </el-form-item>
                <el-form-item label="订单状态">
                    <el-select v-model="filters.orderStatus" placeholder="请选择订单" clearable style="width: 100%">
                        <el-option v-for="st in ['全部', '已支付，待发货', '已发货，待收货', '已支付，待提货', '部分提货', '已提货']" :key="st" :label="st" :value="st" />
                    </el-select>
                </el-form-item>
                <el-form-item label="团长名称">
                    <el-select v-model="filters.ownerName" placeholder="请选择团长名称" clearable style="width: 100%">
                        <el-option v-for="o in ownerOptions" :key="o" :label="o" :value="o" />
                    </el-select>
                </el-form-item>
                <el-form-item label="提货点名称">
                    <el-select v-model="filters.siteNames" multiple collapse-tags placeholder="请选择自提点(最多20个）" clearable style="width: 100%">
                        <el-option v-for="s in siteOptions" :key="s" :label="s" :value="s" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                </el-form-item>
            </el-form>
        </div>

        <div class="dtt-card">
            <el-tabs v-model="refundTab" @tab-change="page = 1">
                <el-tab-pane label="全部" name="全部" />
                <el-tab-pane label="待退款" name="待退款" />
                <el-tab-pane label="已退款" name="已退款" />
            </el-tabs>

            <div class="dtt-toolbar">
                <div class="dtt-toolbar-left">
                    <span class="selected-label">（已选择 {{ selectedRows.length }} 单）</span>
                </div>
                <div class="dtt-toolbar-right">
                    <el-button type="primary" :disabled="!selectedRows.length" @click="openBatchRefundDialog">批量退款</el-button>
                    <el-button @click="router.push('/orders/batch_refund/task_list')">查看批量任务</el-button>
                </div>
            </div>

            <el-table
                v-loading="loading"
                :data="pagedList"
                border
                stripe
                style="width: 100%"
                empty-text="暂无数据"
                @selection-change="(rows: OrderRecord[]) => (selectedRows = rows)"
            >
                <el-table-column type="selection" width="38" :selectable="(row: OrderRecord) => row.aftersaleStatus !== '已退款'" />
                <el-table-column prop="ownerName" label="所属团长" width="88" />
                <el-table-column label="跟团号/昵称" width="104">
                    <template #default="{ row }">
                        <div>{{ row.followNo }}</div>
                        <div class="cell-sub">{{ row.nickname }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="190">
                    <template #default="{ row }">
                        <div class="goods-cell">
                            <img :src="goodsThumb(row.goodsName)" :alt="row.goodsName" class="goods-thumb" />
                            <div class="goods-meta">
                                <div class="goods-name">{{ row.goodsName }}</div>
                                <div class="cell-sub">{{ row.skuName }} × {{ row.quantity }}</div>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="退款信息" min-width="200">
                    <template #default="{ row }">
                        <div v-if="row.aftersaleStatus === '已退款'" class="price-text">已退 ￥{{ (row.refundAmount || row.amount).toFixed(2) }}</div>
                        <div v-else style="display: flex; flex-direction: column; gap: 4px">
                            <div style="display: flex; align-items: center; gap: 6px">
                                <span style="font-size: 12px; color: #606266">取消数量</span>
                                <el-input-number
                                    v-model="cancelQtyMap[row.id]"
                                    :min="1"
                                    :max="Math.max(1, row.quantity)"
                                    size="small"
                                    style="width: 92px"
                                />
                            </div>
                            <div style="font-size: 12px; color: #f56c6c">
                                退款金额：￥{{ calcRowRefund(row).toFixed(2) }}
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="订单金额" width="90">
                    <template #default="{ row }">￥{{ row.amount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="orderStatus" label="订单状态" width="100" />
                <el-table-column label="退款状态" width="100">
                    <template #default="{ row }">
                        <el-tag :type="row.aftersaleStatus === '已退款' ? 'success' : row.aftersaleStatus === '待退款' ? 'warning' : 'info'" size="small">
                            {{ row.aftersaleStatus === '无售后' ? '未退款' : row.aftersaleStatus }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="82">
                    <template #default="{ row }">
                        <el-button link type="primary" size="small" @click="openOrderDetail(row)">订单详情</el-button>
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

        <!-- 批量退款确认弹窗 -->
        <el-dialog v-model="refundDialog.visible" title="确认批量退款" width="460px">
            <el-alert
                type="error"
                :closable="false"
                show-icon
                :title="`本次将对 ${refundDialog.targets.length} 笔订单原路退回，共计 ￥${refundDialogTotal.toFixed(2)}，操作后无法撤回`"
                style="margin-bottom: 14px"
            />
            <el-form label-width="85px">
                <el-form-item label="退款原因">
                    <el-input v-model="refundDialog.reason" type="textarea" :rows="3" placeholder="请输入批量退款原因（如：供应商缺货/团购取消）" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="refundDialog.visible = false">取消</el-button>
                <el-button type="danger" @click="confirmBatchRefund">确认原路退款</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
    fetchOrders,
    updateOrdersStore,
    fetchBatchRefundTasks,
    saveBatchRefundTasks,
    type OrderRecord,
    type BatchRefundTask
} from '@/api/dtt/orders'

const router = useRouter()
const loading = ref(false)
const cancelQtyMap = reactive<Record<string, number>>({})
const list = ref<OrderRecord[]>([])
const tasks = ref<BatchRefundTask[]>([])
const selectedRows = ref<OrderRecord[]>([])
const refundTab = ref('全部')
const page = ref(1)
const pageSize = ref(20)

const filters = reactive({
    activityTitle: '',
    goodsName: '',
    orderStatus: '',
    ownerName: '',
    siteNames: [] as string[]
})

const refundDialog = reactive({
    visible: false,
    targets: [] as OrderRecord[],
    reason: ''
})

const activityOptions = computed(() => [...new Set(list.value.map(i => i.activityTitle).filter(Boolean))])
const goodsOptions = computed(() => [...new Set(list.value.map(i => i.goodsName).filter(Boolean))])
const ownerOptions = computed(() => [...new Set(list.value.map(i => i.ownerName).filter(Boolean))])
const siteOptions = computed(() => [...new Set(list.value.map(i => i.siteName).filter(Boolean))])

function goodsThumb(name: string) {
    const ch = (name || '商').slice(0, 1)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44"><rect width="44" height="44" rx="6" fill="#fff1f0"/><rect x="1" y="1" width="42" height="42" rx="5" fill="none" stroke="#ffccc7"/><text x="22" y="27" text-anchor="middle" font-size="16" font-weight="600" fill="#e02e24" font-family="sans-serif">${ch}</text></svg>`
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg)
}

function openOrderDetail(row: OrderRecord) {
    const href = router.resolve({ path: '/orders/order_detail', query: { parent_order_sn: row.orderNo } }).href
    window.open(href, '_blank')
}

const filteredList = computed(() => {
    return list.value.filter(item => {
        if (refundTab.value === '待退款' && item.aftersaleStatus !== '待退款') return false
        if (refundTab.value === '已退款' && item.aftersaleStatus !== '已退款') return false
        if (filters.activityTitle && item.activityTitle !== filters.activityTitle) return false
        if (filters.goodsName && item.goodsName !== filters.goodsName) return false
        if (filters.orderStatus && filters.orderStatus !== '全部') {
            const statusMap: Record<string, string[]> = {
                '已支付，待发货': ['待发货', '已支付，待发货'],
                '已发货，待收货': ['已发货', '已发货，待收货'],
                '已支付，待提货': ['待提货', '已支付，待提货'],
                '部分提货': ['部分提货'],
                '已提货': ['已提货']
            }
            const allowed = statusMap[filters.orderStatus] || [filters.orderStatus]
            if (!allowed.includes(item.orderStatus)) return false
        }
        if (filters.ownerName && item.ownerName !== filters.ownerName) return false
        if (filters.siteNames.length && !filters.siteNames.includes(item.siteName)) return false
        return true
    })
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

function calcRowRefund(row: OrderRecord) {
    const qty = cancelQtyMap[row.id] || row.quantity || 1
    const unit = row.amount / Math.max(1, row.quantity)
    return unit * qty
}

const refundDialogTotal = computed(() => refundDialog.targets.reduce((s, i) => s + calcRowRefund(i), 0))

async function loadData() {
    loading.value = true
    try {
        const [oRes, tRes] = await Promise.all([fetchOrders(), fetchBatchRefundTasks()])
        list.value = oRes.data || []
        list.value.forEach(item => { if (!cancelQtyMap[item.id]) cancelQtyMap[item.id] = item.quantity || 1 })
        tasks.value = tRes.data || []
    } finally {
        loading.value = false
    }
}

function openBatchRefundDialog() {
    refundDialog.targets = [...selectedRows.value]
    refundDialog.reason = ''
    refundDialog.visible = true
}

async function confirmBatchRefund() {
    if (!refundDialog.reason.trim()) {
        ElMessage.warning('请填写退款原因')
        return
    }
    const ids = refundDialog.targets.map(t => t.id)
    await updateOrdersStore(all =>
        all.map(i =>
            ids.includes(i.id)
                ? { ...i, aftersaleStatus: '已退款', refundAmount: calcRowRefund(i), orderStatus: '已取消' }
                : i
        )
    )
    const now = new Date()
    const pad = (n: number) => String(n).padStart(2, '0')
    const ts = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
    const nextTasks: BatchRefundTask[] = [
        {
            id: 'BRT-' + Date.now().toString().slice(-6),
            createTime: ts,
            count: ids.length,
            totalAmount: refundDialogTotal.value,
            reason: refundDialog.reason.trim(),
            status: '已完成',
            operator: '管理员'
        },
        ...tasks.value
    ]
    await saveBatchRefundTasks(nextTasks)
    refundDialog.visible = false
    selectedRows.value = []
    ElMessage.success(`已完成 ${ids.length} 笔订单批量退款`)
    await loadData()
}

onMounted(loadData)
</script>

<style scoped>
.dtt-page { padding-right: 66px; } /* 1440/1920 下为右侧悬浮「智能助手/通知」栏预留空间，避免遮挡最右侧按钮与操作列 */
.selected-label {
    font-size: 13px;
    color: #606266;
}
.goods-cell {
    display: flex;
    align-items: center;
    gap: 10px;
}
.goods-thumb {
    width: 44px;
    height: 44px;
    border-radius: 6px;
    flex-shrink: 0;
    object-fit: cover;
}
.goods-meta {
    min-width: 0;
}
.goods-name {
    font-size: 13px;
    color: #303133;
    line-height: 1.4;
}
.cell-sub {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
.price-text {
    color: #e02e24;
    font-weight: 600;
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
.br-filter-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px 18px; align-items: center; }
.br-filter-grid :deep(.el-form-item) { margin-bottom: 0; margin-right: 0; }
</style>
