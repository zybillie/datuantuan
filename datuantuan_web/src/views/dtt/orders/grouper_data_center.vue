<template>
    <div class="dtt-page">
        <div class="dtt-card top-card">
            <el-tabs v-model="activeTab" class="top-tabs">
                <el-tab-pane label="数据概览" name="overview" />
                <el-tab-pane label="团购数据" name="group" />
                <el-tab-pane label="商品数据" name="goods" />
                <el-tab-pane label="售后明细" name="aftersale" />
            </el-tabs>

            <el-form :inline="true" class="filter-form">
                <el-form-item label="供货商">
                    <el-select v-model="query.supplier" style="width: 180px">
                        <el-option label="全部" value="全部" />
                        <el-option label="没有更多了" value="__none__" disabled />
                    </el-select>
                </el-form-item>
                <el-form-item label="时间">
                    <el-select v-model="query.timeRange" style="width: 210px">
                        <el-option v-for="opt in timeOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSearch">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <div class="dtt-card">
            <div class="meta-bar">
                <span class="meta-text">已筛选{{ rows.length }}条</span>
                <el-checkbox v-model="hideSummary" border size="small">不显示合计值</el-checkbox>
                <span class="update-hint">数据更新时间：2026-12-21</span>
            </div>

            <el-table :data="rows" border :show-summary="!hideSummary && rows.length > 0" empty-text="暂无数据">
                <el-table-column type="index" label="序号" width="64" align="center" />
                <el-table-column prop="supplier" label="供货商" min-width="110" />
                <el-table-column prop="pushedOrders" label="采购订单数(已推单)" min-width="130" sortable />
                <el-table-column prop="paidOrders" label="采购订单数(已支付)" min-width="130" sortable />
                <el-table-column prop="paidPurchaseAmount" label="采购订单金额(已支付)" min-width="140" sortable />
                <el-table-column prop="paidMemberAmount" label="团员订单金额(已支付)" min-width="140" sortable />
                <el-table-column prop="createdSettleCount" label="结算单数(已创单)" min-width="125" sortable />
                <el-table-column prop="paidSettleCount" label="结算单数(已支付)" min-width="125" sortable />
                <el-table-column prop="refundPurchaseAmount" label="采购订单金额(已退款)" min-width="140" sortable />
                <el-table-column prop="refundMemberAmount" label="团员订单金额(已退款)" min-width="140" sortable />
                <el-table-column prop="refundCount" label="退款笔数" width="100" sortable />
                <el-table-column prop="shippedOrders" label="采购订单数(已发货)" min-width="130" sortable />
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ rows.length }} 条</span>
                <span class="total-text">每页</span>
                <el-select v-model="pageSize" size="small" style="width: 68px">
                    <el-option :label="10" :value="10" />
                    <el-option :label="20" :value="20" />
                    <el-option :label="50" :value="50" />
                </el-select>
                <span class="total-text">条</span>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('overview')
const timeOptions = ['昨日', '近3天', '近7天', '本月', '自然月']

const query = reactive({
    supplier: '全部',
    timeRange: '昨日'
})

const hideSummary = ref(false)
const rows = ref<any[]>([])
const pageSize = ref(20)

function handleSearch() {
    ElMessage.success('已按筛选条件查询供货商数据')
}

function handleReset() {
    query.supplier = '全部'
    query.timeRange = '昨日'
}
</script>

<style scoped>
.dtt-page { padding: 16px; display: flex; flex-direction: column; gap: 12px; }
.dtt-card { background: #fff; border-radius: 4px; padding: 16px 20px; }
.top-card { padding-top: 8px; padding-bottom: 4px; }
.top-tabs :deep(.el-tabs__header) { margin-bottom: 14px; }
.meta-bar { display: flex; align-items: center; gap: 14px; margin-bottom: 12px; font-size: 13px; color: #606266; }
.meta-text { color: #303133; }
.update-hint { color: #909399; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-top: 14px; }
.total-text { font-size: 13px; color: #606266; }
</style>
