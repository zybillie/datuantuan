<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-form :model="filters" inline class="dtt-filter-bar">
                <el-form-item label="商品">
                    <el-input v-model="filters.goodsName" placeholder="请输入商品名称" clearable style="width: 180px" />
                </el-form-item>
                <el-form-item label="订单状态">
                    <el-select v-model="filters.orderStatus" placeholder="全部" style="width: 150px">
                        <el-option label="全部" value="全部" />
                        <el-option label="已支付，待发货" value="已支付，待发货" />
                        <el-option label="已发货" value="已发货" />
                        <el-option label="已收货" value="已收货" />
                    </el-select>
                </el-form-item>
                <el-form-item label="下单时间">
                    <el-select v-model="filters.timeRangePreset" placeholder="近3个月内" style="width: 150px">
                        <el-option v-for="t in ['全部', '本日', '昨日', '本周', '近两周内', '近1个月内', '近3个月内', '自定义选择时间']" :key="t" :label="t" :value="t" />
                    </el-select>
                </el-form-item>
                <el-form-item label="订单编号">
                    <el-input v-model="filters.orderNo" placeholder="请输入订单编号" clearable style="width: 180px" />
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
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <div class="dtt-card">
            <el-tabs v-model="subTab" @tab-change="page = 1">
                <el-tab-pane :label="`全部(${list.length})`" name="全部" />
                <el-tab-pane label="待退款" name="待退款" />
                <el-tab-pane label="已退款" name="已退款" />
                <el-tab-pane label="已取消" name="已取消" />
                <el-tab-pane label="备注" name="备注" />
            </el-tabs>

            <el-table v-loading="loading" :data="pagedList" border stripe style="width: 100%">
                <el-table-column label="跟团号/昵称" width="130">
                    <template #default="{ row }">
                        <div>{{ row.followNo }}</div>
                        <div class="sub-text">{{ row.nickname }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="收件人信息" min-width="180">
                    <template #default="{ row }">
                        <div>{{ row.receiverName }} {{ row.receiverPhone }}</div>
                        <div class="sub-text">{{ row.address }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="190">
                    <template #default="{ row }">
                        <div>{{ row.goodsName }}</div>
                        <div class="sub-text">{{ row.skuName }} × {{ row.quantity }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="订单金额" width="110">
                    <template #default="{ row }">
                        <span class="price-text">￥{{ row.amount.toFixed(2) }}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="remark" label="备注" min-width="130">
                    <template #default="{ row }">{{ row.remark || '--' }}</template>
                </el-table-column>
                <el-table-column prop="orderTime" label="下单时间" width="160" />
                <el-table-column label="订单状态" width="110">
                    <template #default="{ row }">
                        <el-tag :type="row.orderStatus === '已完成' ? 'success' : 'warning'" size="small">{{ row.orderStatus }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="150" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" size="small" @click="openDetail(row)">详情</el-button>
                        <el-button
                            v-if="row.orderStatus === '待提货'"
                            link
                            type="success"
                            size="small"
                            @click="handleVerify(row)"
                        >
                            核销
                        </el-button>
                        <el-button link type="info" size="small" @click="openRemark(row)">备注</el-button>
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

        <el-drawer v-model="detailVisible" title="本地生活订单详情" size="460px">
            <el-descriptions v-if="current" :column="1" border>
                <el-descriptions-item label="订单编号">{{ current.orderNo }}</el-descriptions-item>
                <el-descriptions-item label="活动标题">{{ current.activityTitle }}</el-descriptions-item>
                <el-descriptions-item label="跟团号/昵称">{{ current.followNo }} / {{ current.nickname }}</el-descriptions-item>
                <el-descriptions-item label="预约人">{{ current.receiverName }} {{ current.receiverPhone }}</el-descriptions-item>
                <el-descriptions-item label="核销门店">{{ current.address }}</el-descriptions-item>
                <el-descriptions-item label="商品信息">{{ current.goodsName }}（{{ current.skuName }}）× {{ current.quantity }}</el-descriptions-item>
                <el-descriptions-item label="订单金额">￥{{ current.amount.toFixed(2) }}</el-descriptions-item>
                <el-descriptions-item label="订单状态">{{ current.orderStatus }} / {{ current.aftersaleStatus }}</el-descriptions-item>
                <el-descriptions-item label="备注">{{ current.remark || '--' }}</el-descriptions-item>
            </el-descriptions>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { fetchOrders, updateOrdersStore, type OrderRecord } from '@/api/dtt/orders'

const loading = ref(false)
const list = ref<OrderRecord[]>([])
const subTab = ref('全部')
const page = ref(1)
const pageSize = ref(10)
const detailVisible = ref(false)
const current = ref<OrderRecord | null>(null)

const filters = reactive({
    goodsName: '',
    orderStatus: '全部',
    timeRangePreset: '近3个月内',
    orderNo: '',
    dateRange: [] as string[]
})

const filteredList = computed(() => {
    return list.value.filter(item => {
        if (subTab.value === '待退款' && item.aftersaleStatus !== '待退款') return false
        if (subTab.value === '已退款' && item.aftersaleStatus !== '已退款') return false
        if (subTab.value === '已取消' && item.orderStatus !== '已取消') return false
        if (subTab.value === '备注' && !item.remark) return false
        if (filters.goodsName && !item.goodsName.includes(filters.goodsName)) return false
        if (filters.orderStatus && item.orderStatus !== filters.orderStatus) return false
        if (filters.orderNo && !item.orderNo.includes(filters.orderNo)) return false
        if (filters.dateRange && filters.dateRange.length === 2) {
            const d = item.orderTime.slice(0, 10)
            if (d < filters.dateRange[0] || d > filters.dateRange[1]) return false
        }
        return true
    })
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

async function loadData() {
    loading.value = true
    try {
        const res = await fetchOrders('local_life')
        list.value = res.data || []
    } finally {
        loading.value = false
    }
}

function handleReset() {
    subTab.value = '全部'
    filters.goodsName = ''
    filters.orderStatus = '全部'
    filters.timeRangePreset = '近3个月内'
    filters.orderNo = ''
    filters.dateRange = []
    page.value = 1
}

function openDetail(row: OrderRecord) {
    current.value = row
    detailVisible.value = true
}

async function handleVerify(row: OrderRecord) {
    await ElMessageBox.confirm(`确认核销电子券订单 ${row.orderNo} 吗？`, '到店核销', { type: 'warning' })
    await updateOrdersStore(all => all.map(i => (i.id === row.id ? { ...i, orderStatus: '已完成', verifiedQty: i.quantity } : i)))
    ElMessage.success('核销成功')
    await loadData()
}

async function openRemark(row: OrderRecord) {
    const { value } = await ElMessageBox.prompt('请输入订单备注', '备注', { inputValue: row.remark || '' })
    await updateOrdersStore(all => all.map(i => (i.id === row.id ? { ...i, remark: (value || '').trim() } : i)))
    ElMessage.success('备注已更新')
    await loadData()
}

onMounted(loadData)
</script>

<style scoped>
.sub-text {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
.price-text {
    font-weight: 600;
    color: #e02e24;
}
</style>
