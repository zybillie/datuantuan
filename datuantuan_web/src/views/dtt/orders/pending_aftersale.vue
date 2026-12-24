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
                <el-button type="primary" @click="handleSearch">查询</el-button>
                <el-button @click="handleReset">重置</el-button>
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
                <button type="button" class="sub-pill" :class="{ active: subScope === '全部' }" @click="subScope = '全部'">
                    全部
                </button>
                <button type="button" class="sub-pill" :class="{ active: subScope === '待我处理' }" @click="subScope = '待我处理'">
                    待我处理
                    <el-tooltip content="需要当前团长处理的售后单" placement="top">
                        <span class="help-mark">?</span>
                    </el-tooltip>
                </button>
                <button type="button" class="sub-pill" :class="{ active: subScope === '待帮卖团长处理' }" @click="subScope = '待帮卖团长处理'">
                    待帮卖团长处理
                    <el-tooltip content="等待帮卖团长先处理的售后单" placement="top">
                        <span class="help-mark">?</span>
                    </el-tooltip>
                </button>
            </div>

            <el-table :data="pagedList" border style="width: 100%" empty-text="暂无数据">
                <el-table-column prop="goodsInfo" label="商品信息" min-width="115" />
                <el-table-column prop="aftersaleStatus" label="售后状态" width="90" />
                <el-table-column prop="aftersaleType" label="售后类型" width="88" />
                <el-table-column prop="applyTime" label="申请时间" width="105" />
                <el-table-column prop="reason" label="申请原因" min-width="95" />
                <el-table-column prop="orderStatus" label="订单状态" width="90" />
                <el-table-column prop="returnLogistics" label="退货物流" width="90" />
                <el-table-column prop="remark" label="备注" width="76" />
                <el-table-column prop="activityTitle" label="活动标题" min-width="92" />
                <el-table-column prop="memberInfo" label="跟团号/昵称" width="108" />
                <el-table-column prop="helpOwner" label="帮卖团长" width="88" />
                <el-table-column label="操作" width="74" align="center">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="openAftersaleDetail(row)">详情</el-button>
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
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { fetchAftersales, reviewAftersaleRemote } from '@/api/dtt/orders'

interface AftersaleRow {
    id: string
    goodsInfo: string
    aftersaleStatus: string
    aftersaleType: string
    applyTime: string
    reason: string
    orderStatus: string
    returnLogistics: string
    remark: string
    activityTitle: string
    memberInfo: string
    helpOwner: string
    supplyOwner: string
    orderNo: string
}

const router = useRouter()

const supplyOwners: string[] = []
const helpOwners: string[] = []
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

const filteredList = computed(() => {
    return rows.value.filter(item => {
        if (statusTab.value !== '全部' && item.aftersaleStatus !== statusTab.value) return false
        if (filters.supplyOwner && item.supplyOwner !== filters.supplyOwner) return false
        if (filters.helpOwner && item.helpOwner !== filters.helpOwner) return false
        if (filters.orderNo.trim() && !item.orderNo.includes(filters.orderNo.trim())) return false
        if (filters.orderStatus !== '全部' && item.orderStatus !== filters.orderStatus) return false
        if (filters.aftersaleType !== '全部' && item.aftersaleType !== filters.aftersaleType) return false
        if (filters.keyword.trim() && !item.memberInfo.includes(filters.keyword.trim())) return false
        return true
    })
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

function handleSearch() {
    page.value = 1
}

function handleReset() {
    filters.supplyOwner = ''
    filters.activityName = '全部团购'
    filters.helpOwner = ''
    filters.orderNo = ''
    filters.orderStatus = '全部'
    filters.keyword = ''
    filters.aftersaleType = '全部'
    filters.dateRange = []
    page.value = 1
}

function goRefundSetting() {
    router.push({ path: '/orders/order_setting', query: { tab: 'refund' } })
}

async function loadAftersales() {
    try {
    const res = await fetchAftersales()
    rows.value = (res.data || []).map(item => ({
        id: item.id,
        goodsInfo: `${item.goodsName} ¥${item.amount.toFixed(2)}`,
        aftersaleStatus: item.aftersaleStatus === '已完成' || item.aftersaleStatus === '已拒绝' ? item.aftersaleStatus : item.aftersaleStatus,
        aftersaleType: item.aftersaleType,
        applyTime: item.applyTime,
        reason: item.applyReason,
        orderStatus: item.orderStatus,
        returnLogistics: item.returnLogistics,
        remark: item.remark,
        activityTitle: item.activityTitle,
        memberInfo: item.nickname,
        helpOwner: item.helpOwner,
        supplyOwner: item.supplyOwner,
        orderNo: item.orderNo
    }))
    } catch (err: any) {
        rows.value = []
        ElMessage.error(err?.message || '加载售后列表失败')
    }
}

async function openAftersaleDetail(row: AftersaleRow) {
    if (row.aftersaleStatus !== '退款待处理') {
        ElMessage.info('查看售后单：' + row.id)
        return
    }
    try {
        await ElMessageBox.confirm(`售后单 ${row.id}：${row.reason || ''}`, '售后详情', {
            confirmButtonText: '通过',
            cancelButtonText: '驳回',
            distinguishCancelAndClose: true,
            type: 'warning'
        })
        await reviewAftersaleRemote(row.id, 'approve')
        ElMessage.success('已通过退款申请')
        await loadAftersales()
    } catch (action: any) {
        if (action === 'cancel') {
            try {
                await reviewAftersaleRemote(row.id, 'reject')
                ElMessage.success('已驳回退款申请')
                await loadAftersales()
            } catch (err: any) {
                ElMessage.error(err?.message || '驳回失败')
            }
        }
    }
}

onMounted(() => {
    loadAftersales()
})
</script>

<style scoped lang="scss">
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
