<template>
  <div class="dtt-page">
    <el-card shadow="never">
      <div class="breadcrumb-title">供货商 &gt; 数据中心</div>

      <el-tabs v-model="activeTab">
        <el-tab-pane label="数据概览" name="overview" />
        <el-tab-pane label="团购数据" name="group" />
        <el-tab-pane label="商品数据" name="goods" />
        <el-tab-pane label="售后明细" name="aftersale" />
      </el-tabs>

      <el-form :inline="true" class="filter-form">
        <el-form-item label="供货商">
          <el-select v-model="query.supplier" style="width: 160px">
            <el-option v-for="opt in supplierOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
        </el-form-item>
        <el-form-item label="帮卖团长">
          <el-select v-model="query.grouper" style="width: 160px">
            <el-option v-for="opt in grouperOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
        </el-form-item>
        <el-form-item label="时间">
          <el-select v-model="query.timeRange" style="width: 140px">
            <el-option v-for="opt in timeOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <div class="meta-bar">
        <div class="meta-left">
          <span>已筛选 {{ rows.length }} 条</span>
          <el-checkbox v-model="hideSummary">不显示合计值</el-checkbox>
        </div>
        <span class="update-hint">数据更新时间：2026-12-21</span>
      </div>

      <el-table :data="rows" border :show-summary="!hideSummary && rows.length > 0" empty-text="暂无数据">
        <el-table-column type="index" label="序号" width="64" align="center" />
        <el-table-column prop="supplier" label="供货商" min-width="140" />
        <el-table-column prop="pushedOrders" label="采购订单数(已推单)" min-width="150" align="right" />
        <el-table-column prop="paidOrders" label="采购订单数(已支付)" min-width="150" align="right" />
        <el-table-column prop="paidPurchaseAmount" label="采购订单金额(已支付)" min-width="165" align="right" />
        <el-table-column prop="paidMemberAmount" label="团员订单金额(已支付)" min-width="165" align="right" />
        <el-table-column prop="createdSettleCount" label="结算单数(已创单)" min-width="140" align="right" />
        <el-table-column prop="paidSettleCount" label="结算单数(已支付)" min-width="140" align="right" />
        <el-table-column prop="refundPurchaseAmount" label="采购订单金额(已退款)" min-width="165" align="right" />
        <el-table-column prop="refundMemberAmount" label="团员订单金额(已退款)" min-width="165" align="right" />
        <el-table-column prop="refundCount" label="退款笔数" width="100" align="right" />
        <el-table-column prop="shippedOrders" label="采购订单数(已发货)" min-width="150" align="right" />
      </el-table>

      <div class="table-footer">
        <span class="total-text">共有 {{ rows.length }} 条</span>
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="sizes, prev, pager, next"
          :total="rows.length"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('overview')
const supplierOptions = ['全部', '没有更多了']
const grouperOptions = ['全部', '没有更多了']
const timeOptions = ['昨日', '近3天', '近7天', '本月', '自然月']

const query = reactive({
  supplier: '全部',
  grouper: '全部',
  timeRange: '昨日'
})
const hideSummary = ref(false)
const rows = ref<any[]>([])
const page = ref(1)
const pageSize = ref(20)

function handleSearch() {
  ElMessage.success('已按当前筛选条件查询帮卖数据')
}
function handleReset() {
  query.supplier = '全部'
  query.grouper = '全部'
  query.timeRange = '昨日'
}
</script>

<style scoped lang="scss">
.breadcrumb-title {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 10px;
}
.filter-form {
  margin-top: 4px;
}
.meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 13px;
  color: #4b5563;
}
.meta-left {
  display: flex;
  align-items: center;
  gap: 16px;
}
.update-hint {
  color: #9ca3af;
}
.table-footer {
  margin-top: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.total-text {
  font-size: 13px;
  color: #6b7280;
}
</style>
