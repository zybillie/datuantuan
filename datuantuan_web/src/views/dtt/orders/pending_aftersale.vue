<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-alert type="info" :closable="false" show-icon>
                <template #title>
                    <span>团员申请退款时限为“订单支付180天后不允许申请”</span>
                    <el-button link type="primary" @click="showRuleTip">前往查看</el-button>
                </template>
            </el-alert>
        </div>

        <div class="dtt-card">
            <el-form :model="filters" inline class="dtt-filter-bar">
                <el-form-item label="供货团长">
                    <el-select v-model="filters.supplyOwner" placeholder="请选择供货团长" clearable style="width: 150px">
                        <el-option v-for="o in supplyOwners" :key="o" :label="o" :value="o" />
                    </el-select>
                </el-form-item>
                <el-form-item label="活动名称">
                    <el-input v-model="filters.activityTitle" placeholder="请输入搜索活动名称" clearable style="width: 180px" />
                </el-form-item>
                <el-form-item label="帮卖团长">
                    <el-select v-model="filters.helpOwner" placeholder="请选择帮卖团长" clearable style="width: 150px">
                        <el-option v-for="o in helpOwners" :key="o" :label="o" :value="o" />
                    </el-select>
                </el-form-item>
                <el-form-item label="订单编号">
                    <el-input v-model="filters.orderNo" placeholder="请输入订单编号" clearable style="width: 170px" />
                </el-form-item>
                <el-form-item label="订单状态">
                    <el-select v-model="filters.orderStatus" placeholder="全部" style="width: 150px">
                        <el-option v-for="st in ['全部', '已支付，待发货', '已发货', '部分发货', '已支付，待提货', '部分提货', '已提货', '已收货']" :key="st" :label="st" :value="st" />
                    </el-select>
                </el-form-item>
                <el-form-item label="售后类型">
                    <el-select v-model="filters.aftersaleType" placeholder="全部" style="width: 120px">
                        <el-option label="全部" value="全部" />
                        <el-option label="仅退款" value="仅退款" />
                        <el-option label="退货退款" value="退货退款" />
                    </el-select>
                </el-form-item>
                <el-form-item label="排序方式">
                    <el-select v-model="filters.sortBy" placeholder="按最近申请时间在上" style="width: 175px">
                        <el-option v-for="so in ['按最近申请时间在上', '按最近申请时间在下', '按最近更新时间在上', '按最近更新时间在下']" :key="so" :label="so" :value="so" />
                    </el-select>
                </el-form-item>
                <el-form-item label="申请时间">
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
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <div class="dtt-card">
            <div class="aftersale-tabs-bar">
                <el-tabs v-model="statusTab" style="flex: 1" @tab-change="page = 1">
                    <el-tab-pane label="全部" name="全部" />
                    <el-tab-pane label="退款待处理" name="退款待处理" />
                    <el-tab-pane label="待团长收货" name="待团长收货" />
                    <el-tab-pane label="待团员处理" name="待团员处理" />
                </el-tabs>
                <el-radio-group v-model="roleTab" size="small" @change="page = 1">
                    <el-radio-button value="全部" label="全部" />
                    <el-radio-button value="待我处理" label="待我处理" />
                    <el-radio-button value="待帮卖团长处理" label="待帮卖团长处理" />
                </el-radio-group>
            </div>

            <el-table v-loading="loading" :data="pagedList" border stripe style="width: 100%">
                <el-table-column label="商品信息" min-width="180">
                    <template #default="{ row }">
                        <div class="cell-title">{{ row.goodsName }}</div>
                        <div class="cell-sub">{{ row.skuName }} × {{ row.quantity }}（￥{{ row.amount.toFixed(2) }}）</div>
                    </template>
                </el-table-column>
                <el-table-column label="售后状态" width="115">
                    <template #default="{ row }">
                        <el-tag :type="aftersaleTagType(row.aftersaleStatus)" size="small">{{ row.aftersaleStatus }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="aftersaleType" label="售后类型" width="100" />
                <el-table-column prop="applyTime" label="申请时间" width="160" />
                <el-table-column prop="applyReason" label="申请原因" min-width="160" show-overflow-tooltip />
                <el-table-column prop="orderStatus" label="订单状态" width="95" />
                <el-table-column prop="returnLogistics" label="退货物流" min-width="140" show-overflow-tooltip />
                <el-table-column prop="remark" label="备注" min-width="120" show-overflow-tooltip>
                    <template #default="{ row }">{{ row.remark || '--' }}</template>
                </el-table-column>
                <el-table-column prop="activityTitle" label="活动标题" min-width="160" show-overflow-tooltip />
                <el-table-column label="跟团号/昵称" width="120">
                    <template #default="{ row }">
                        <div>{{ row.followNo }}</div>
                        <div class="cell-sub">{{ row.nickname }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="helpOwner" label="帮卖团长" width="100" />
                <el-table-column label="操作" width="180" fixed="right">
                    <template #default="{ row }">
                        <el-button
                            v-if="row.aftersaleStatus === '退款待处理'"
                            link
                            type="success"
                            size="small"
                            @click="handleApprove(row)"
                        >
                            同意退款
                        </el-button>
                        <el-button
                            v-if="row.aftersaleStatus === '待团长收货'"
                            link
                            type="success"
                            size="small"
                            @click="handleConfirmReceipt(row)"
                        >
                            确认收货退款
                        </el-button>
                        <el-button
                            v-if="row.aftersaleStatus === '退款待处理' || row.aftersaleStatus === '待团长收货'"
                            link
                            type="danger"
                            size="small"
                            @click="handleReject(row)"
                        >
                            拒绝
                        </el-button>
                        <el-button link type="primary" size="small" @click="openDetail(row)">详情</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="dtt-pagination">
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :total="filteredList.length"
                    :page-sizes="[10, 20, 30, 40]"
                    layout="total, sizes, prev, pager, next"
                />
            </div>
        </div>

        <el-drawer v-model="detailVisible" title="售后单详情" size="460px">
            <el-descriptions v-if="current" :column="1" border>
                <el-descriptions-item label="售后单号">{{ current.id }}</el-descriptions-item>
                <el-descriptions-item label="订单编号">{{ current.orderNo }}</el-descriptions-item>
                <el-descriptions-item label="活动标题">{{ current.activityTitle }}</el-descriptions-item>
                <el-descriptions-item label="商品信息">{{ current.goodsName }}（{{ current.skuName }}）× {{ current.quantity }}</el-descriptions-item>
                <el-descriptions-item label="退款金额">￥{{ current.amount.toFixed(2) }}</el-descriptions-item>
                <el-descriptions-item label="售后类型">{{ current.aftersaleType }}</el-descriptions-item>
                <el-descriptions-item label="售后状态">{{ current.aftersaleStatus }}（{{ current.handlerRole }}）</el-descriptions-item>
                <el-descriptions-item label="申请原因">{{ current.applyReason }}</el-descriptions-item>
                <el-descriptions-item label="退货物流">{{ current.returnLogistics }}</el-descriptions-item>
                <el-descriptions-item label="备注">{{ current.remark || '--' }}</el-descriptions-item>
            </el-descriptions>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { fetchAftersales, saveAftersales, type AftersaleRecord } from '@/api/dtt/orders'

const loading = ref(false)
const list = ref<AftersaleRecord[]>([])
const statusTab = ref('全部')
const roleTab = ref('全部')
const page = ref(1)
const pageSize = ref(20)
const detailVisible = ref(false)
const current = ref<AftersaleRecord | null>(null)

const filters = reactive({
    supplyOwner: '',
    activityTitle: '',
    helpOwner: '',
    orderNo: '',
    orderStatus: '全部',
    aftersaleType: '全部',
    sortBy: '按最近申请时间在上',
    dateRange: [] as string[]
})

const supplyOwners = computed(() => [...new Set(list.value.map(i => i.supplyOwner).filter(Boolean))])
const helpOwners = computed(() => [...new Set(list.value.map(i => i.helpOwner).filter(Boolean))])

const filteredList = computed(() => {
    return list.value.filter(item => {
        if (statusTab.value !== '全部' && item.aftersaleStatus !== statusTab.value) return false
        if (roleTab.value !== '全部' && item.handlerRole !== roleTab.value) return false
        if (filters.supplyOwner && item.supplyOwner !== filters.supplyOwner) return false
        if (filters.activityTitle && !item.activityTitle.includes(filters.activityTitle)) return false
        if (filters.helpOwner && item.helpOwner !== filters.helpOwner) return false
        if (filters.orderNo && !item.orderNo.includes(filters.orderNo)) return false
        if (filters.orderStatus && item.orderStatus !== filters.orderStatus) return false
        if (filters.aftersaleType && item.aftersaleType !== filters.aftersaleType) return false
        if (filters.dateRange && filters.dateRange.length === 2) {
            const d = item.applyTime.slice(0, 10)
            if (d < filters.dateRange[0] || d > filters.dateRange[1]) return false
        }
        return true
    })
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

function aftersaleTagType(s: string) {
    if (s === '退款待处理') return 'danger'
    if (s === '待团长收货' || s === '待团员处理') return 'warning'
    if (s === '已完成') return 'success'
    return 'info'
}

async function loadData() {
    loading.value = true
    try {
        const res = await fetchAftersales()
        list.value = res.data || []
    } finally {
        loading.value = false
    }
}

function handleReset() {
    statusTab.value = '全部'
    roleTab.value = '全部'
    filters.supplyOwner = ''
    filters.activityTitle = ''
    filters.helpOwner = ''
    filters.orderNo = ''
    filters.orderStatus = '全部'
    filters.aftersaleType = '全部'
    filters.sortBy = '按最近申请时间在上'
    filters.dateRange = []
    page.value = 1
}

async function handleApprove(row: AftersaleRecord) {
    await ElMessageBox.confirm(`确认同意订单 ${row.orderNo} 退款 ￥${row.amount.toFixed(2)} 吗？`, '同意退款', { type: 'warning' })
    list.value = list.value.map(i => (i.id === row.id ? { ...i, aftersaleStatus: '已完成' } : i))
    await saveAftersales(list.value)
    ElMessage.success('已同意退款')
}

async function handleConfirmReceipt(row: AftersaleRecord) {
    await ElMessageBox.confirm(`确认已收到退货包裹并退款 ￥${row.amount.toFixed(2)} 吗？`, '确认收货退款', { type: 'warning' })
    list.value = list.value.map(i => (i.id === row.id ? { ...i, aftersaleStatus: '已完成' } : i))
    await saveAftersales(list.value)
    ElMessage.success('已确认收货并完成退款')
}

async function handleReject(row: AftersaleRecord) {
    const { value } = await ElMessageBox.prompt('请输入拒绝原因', '拒绝售后', { inputPlaceholder: '如：商品已签收且无质量问题' })
    list.value = list.value.map(i =>
        i.id === row.id ? { ...i, aftersaleStatus: '已拒绝', remark: value ? '拒绝原因：' + value : i.remark } : i
    )
    await saveAftersales(list.value)
    ElMessage.success('已拒绝该售后申请')
}

function openDetail(row: AftersaleRecord) {
    current.value = row
    detailVisible.value = true
}

function showRuleTip() {
    ElMessageBox.alert('订单支付超过 180 天后，系统将自动关闭团员自助退款申请入口。', '售后时限规则', { confirmButtonText: '知道了' })
}

onMounted(loadData)
</script>

<style scoped>
.aftersale-tabs-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    margin-bottom: 12px;
}
.cell-title {
    font-weight: 500;
}
.cell-sub {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
</style>
