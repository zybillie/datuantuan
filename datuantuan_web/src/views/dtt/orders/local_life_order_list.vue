<template>
    <div class="dtt-page ll-page">
        <div class="dtt-card ll-filter-card">
            <div class="ll-filter-row">
                <div class="ll-filter-item">
                    <span class="ll-label">商品</span>
                    <el-input v-model="filters.goodsName" placeholder="请输入商品名称" class="ll-w-goods" />
                </div>
                <div class="ll-filter-item">
                    <span class="ll-label">订单状态</span>
                    <el-select v-model="filters.orderStatus" placeholder="全部" class="ll-w-status">
                        <el-option label="全部" value="全部" />
                        <el-option label="已支付，待发货" value="已支付，待发货" />
                        <el-option label="已发货" value="已发货" />
                        <el-option label="已收货" value="已收货" />
                    </el-select>
                </div>
                <div class="ll-filter-item">
                    <span class="ll-label">订单编号</span>
                    <el-input v-model="filters.orderNo" placeholder="请输入订单编号" class="ll-w-order" />
                </div>
                <div class="ll-filter-item">
                    <span class="ll-label">选择日期</span>
                    <el-select v-model="filters.timeRangePreset" placeholder="近3个月内" class="ll-w-preset" :suffix-icon="ArrowDown" @change="applyPreset">
                        <el-option v-for="t in presetOptions" :key="t" :label="t" :value="t" />
                    </el-select>
                    <el-date-picker
                        v-model="filters.dateRange"
                        type="datetimerange"
                        range-separator="~"
                        start-placeholder="开始时间"
                        end-placeholder="结束时间"
                        format="YYYY-MM-DD HH:mm:ss"
                        value-format="YYYY-MM-DD HH:mm:ss"
                        :default-time="defaultTime"
                        class="ll-w-date"
                        @change="filters.timeRangePreset = '自定义选择时间'"
                    />
                </div>
                <div class="ll-filter-actions">
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </div>
            </div>
        </div>

        <div class="dtt-card ll-list-card">
            <div class="ll-tabs">
                <button
                    v-for="t in tabs"
                    :key="t.name"
                    type="button"
                    class="ll-tab"
                    :class="{ active: subTab === t.name }"
                    @click="subTab = t.name; page = 1"
                >
                    {{ t.label }}
                </button>
            </div>

            <el-table v-loading="loading" :data="pagedList" class="ll-table" style="width: 100%">
                <el-table-column label="跟团号/昵称" min-width="10.52%">
                    <template #default="{ row }">
                        <div>{{ row.followNo }}</div>
                        <div class="sub-text">{{ row.nickname }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="收件人信息" min-width="10.93%">
                    <template #default="{ row }">
                        <div>{{ row.receiverName }} {{ row.receiverPhone }}</div>
                        <div class="sub-text">{{ row.address }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="26.28%">
                    <template #default="{ row }">
                        <div>{{ row.goodsName }}</div>
                        <div class="sub-text">{{ row.skuName }} × {{ row.quantity }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="订单金额" min-width="15.46%">
                    <template #default="{ row }">￥{{ row.amount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="remark" label="备注" min-width="8.58%">
                    <template #default="{ row }">{{ row.remark || '--' }}</template>
                </el-table-column>
                <el-table-column prop="orderTime" label="下单时间" min-width="11.05%" />
                <el-table-column prop="orderStatus" label="订单状态" min-width="8.41%" />
                <el-table-column label="操作" min-width="8.76%" />
                <template #empty>
                    <div class="ll-empty">暂无数据</div>
                </template>
            </el-table>

            <div class="ll-pagination">
                <span>共有 {{ filteredList.length }} 条</span>
                <span>每页</span>
                <el-select v-model="pageSize" class="ll-page-size" size="small" @change="page = 1">
                    <el-option v-for="n in [10, 20, 50]" :key="n" :label="String(n)" :value="n" />
                </el-select>
                <span>条</span>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchOrders, type OrderRecord } from '@/api/dtt/orders'
import { ArrowDown } from '@element-plus/icons-vue'

const loading = ref(false)
const list = ref<OrderRecord[]>([])
const subTab = ref('全部')
const page = ref(1)
const pageSize = ref(20)

const presetOptions = ['全部', '本日', '昨日', '本周', '近两周内', '近1个月内', '近3个月内', '自定义选择时间']
const defaultTime: [Date, Date] = [new Date(2000, 0, 1, 0, 0, 0), new Date(2000, 0, 1, 23, 59, 59)]

function pad(n: number) {
    return String(n).padStart(2, '0')
}
function fmt(d: Date, end: boolean) {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${end ? '23:59:59' : '00:00:00'}`
}
function addDays(d: Date, n: number) {
    const x = new Date(d)
    x.setDate(x.getDate() + n)
    return x
}
function presetRange(preset: string): string[] {
    const now = new Date()
    switch (preset) {
        case '本日':
            return [fmt(now, false), fmt(now, true)]
        case '昨日': {
            const y = addDays(now, -1)
            return [fmt(y, false), fmt(y, true)]
        }
        case '本周': {
            const day = (now.getDay() + 6) % 7
            return [fmt(addDays(now, -day), false), fmt(now, true)]
        }
        case '近两周内':
            return [fmt(addDays(now, -13), false), fmt(now, true)]
        case '近1个月内': {
            const s = new Date(now)
            s.setMonth(s.getMonth() - 1)
            return [fmt(addDays(s, 1), false), fmt(now, true)]
        }
        case '近3个月内': {
            const s = new Date(now)
            s.setMonth(s.getMonth() - 3)
            return [fmt(addDays(s, 1), false), fmt(now, true)]
        }
        default:
            return []
    }
}

const filters = reactive({
    goodsName: '',
    orderStatus: '全部',
    timeRangePreset: '近3个月内',
    orderNo: '',
    dateRange: presetRange('近3个月内') as string[]
})

function applyPreset(v: string) {
    if (v === '自定义选择时间') return
    filters.dateRange = presetRange(v)
}

const tabs = computed(() => [
    { name: '全部', label: `全部(${list.value.length})` },
    { name: '待退款', label: '待退款' },
    { name: '已退款', label: '已退款' },
    { name: '已取消', label: '已取消' },
    { name: '备注', label: '备注' }
])

const filteredList = computed(() => {
    return list.value.filter(item => {
        if (subTab.value === '待退款' && item.aftersaleStatus !== '待退款') return false
        if (subTab.value === '已退款' && item.aftersaleStatus !== '已退款') return false
        if (subTab.value === '已取消' && item.orderStatus !== '已取消') return false
        if (subTab.value === '备注' && !item.remark) return false
        if (filters.goodsName && !item.goodsName.includes(filters.goodsName)) return false
        if (filters.orderStatus !== '全部' && item.orderStatus !== filters.orderStatus) return false
        if (filters.orderNo && !item.orderNo.includes(filters.orderNo)) return false
        if (filters.dateRange && filters.dateRange.length === 2) {
            const d = item.orderTime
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
    } catch (err: any) {
        list.value = []
        ElMessage.error(err?.message || '加载本地生活订单失败')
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
    filters.dateRange = presetRange('近3个月内')
    page.value = 1
}

onMounted(loadData)
</script>

<style scoped>
.ll-filter-card {
    padding: 20px 16px;
}
.ll-filter-row {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: 0 20px;
    padding-right: 40px;
    white-space: nowrap;
}
.ll-filter-item {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: none;
}
.ll-label {
    font-size: 14px;
    color: #1f2329;
    flex: none;
}
.ll-w-goods,
.ll-w-order {
    width: 191px;
}
.ll-w-status,
.ll-w-preset {
    width: 191px;
}
.ll-filter-item :deep(.ll-w-date.el-date-editor) {
    width: 336px;
    margin-left: 4px;
}
.ll-filter-item :deep(.ll-w-date .el-range__icon) {
    order: 10;
    margin-left: 4px;
}
.ll-filter-item :deep(.ll-w-date .el-range-input) {
    width: 42%;
}
.ll-filter-actions {
    display: flex;
    align-items: center;
    margin-left: auto;
    flex: none;
}
.ll-filter-actions .el-button {
    min-width: 64px;
}
.ll-list-card {
    padding: 0 16px 16px;
}
.ll-tabs {
    display: flex;
    align-items: center;
    gap: 24px;
    height: 52px;
    border-bottom: 1px solid #f0f1f3;
    margin-bottom: 16px;
}
.ll-tab {
    border: none;
    background: transparent;
    padding: 0;
    height: 52px;
    font-size: 14px;
    color: #1f2329;
    cursor: pointer;
    position: relative;
}
.ll-tab.active {
    color: var(--el-color-primary);
}
.ll-tab.active::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    background: var(--el-color-primary);
}
.ll-table :deep(th.el-table__cell) {
    background: #f7f8fa;
    color: #646a73;
    font-weight: 400;
}
.ll-table :deep(.el-table__inner-wrapper::before) {
    display: none;
}
.ll-empty {
    color: #b0b4bb;
    font-size: 14px;
    line-height: 60px;
}
.ll-pagination {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 6px;
    margin-top: 16px;
    padding-right: 48px;
    font-size: 13px;
    color: #646a73;
}
.ll-page-size {
    width: 64px;
}
.sub-text {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
@media (max-width: 1500px) {
    .ll-filter-row {
        gap: 0 6px;
        padding-right: 0;
    }
    .ll-filter-item {
        gap: 6px;
    }
    .ll-w-goods,
    .ll-w-order {
        width: 120px;
    }
    .ll-w-status {
        width: 104px;
    }
    .ll-w-preset {
        width: 108px;
    }
    .ll-filter-item :deep(.ll-w-date.el-date-editor) {
        width: 316px;
    }
    .ll-filter-item :deep(.ll-w-date .el-range__icon) {
        display: none;
    }
    .ll-filter-item :deep(.ll-w-date .el-range-input) {
        width: 44%;
    }
    .ll-filter-actions .el-button {
        min-width: 56px;
        padding-left: 12px;
        padding-right: 12px;
    }
}
</style>
