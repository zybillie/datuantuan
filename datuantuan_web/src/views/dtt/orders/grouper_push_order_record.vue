<template>
  <div class="dtt-page">
    <el-card shadow="never">
      <div class="breadcrumb-title">供货商 &gt; 推单记录</div>

      <el-form :inline="true" class="filter-form">
        <el-form-item label="供货商">
          <el-select v-model="query.supplier" style="width: 150px">
            <el-option v-for="opt in supplierOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
        </el-form-item>
        <el-form-item label="搜索">
          <el-select v-model="query.searchScope" style="width: 130px; margin-right: 6px">
            <el-option v-for="opt in searchScopeOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
          <el-input v-model="query.orderNo" placeholder="团员订单号" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="时间">
          <el-select v-model="query.timePreset" style="width: 130px">
            <el-option v-for="opt in timePresetOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
          <el-date-picker
            v-if="query.timePreset === '自定义'"
            v-model="query.timeRange"
            type="datetimerange"
            range-separator="~"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 300px; margin-left: 8px"
          />
        </el-form-item>
        <el-form-item label="活动名称">
          <el-select v-model="query.activity" style="width: 160px">
            <el-option label="全部团购" value="全部团购" />
            <el-option label="无结果" value="无结果" disabled />
          </el-select>
        </el-form-item>
        <el-form-item label="异常原因">
          <el-select v-model="query.status" style="width: 140px">
            <el-option v-for="opt in orderStatusOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-tabs v-model="resultTab">
        <el-tab-pane :label="`推单失败(${failedRows.length})`" name="failed" />
        <el-tab-pane :label="`推单成功(${successRows.length})`" name="success" />
      </el-tabs>

      <el-table :data="currentRows" border empty-text="暂无数据">
        <el-table-column prop="supplierTitle" label="供货商/活动标题" min-width="160" />
        <el-table-column prop="buyerInfo" label="跟团号/微信名/收件人信息" min-width="190" />
        <el-table-column prop="goodsInfo" label="商品信息" min-width="160" />
        <el-table-column prop="orderAmount" label="订单金额" width="110" align="right" />
        <el-table-column prop="logisticsInfo" label="物流信息" min-width="130" />
        <el-table-column prop="remark" label="备注" min-width="110" />
        <el-table-column prop="pushTime" label="推单时间" width="160" />
        <el-table-column prop="pushResult" label="推单结果" width="100" align="center" />
        <el-table-column prop="errorReason" label="异常原因" min-width="140" />
        <el-table-column label="操作" width="100" fixed="right" align="center" />
      </el-table>

      <div class="table-footer">
        <span class="total-text">共有 {{ currentRows.length }} 条</span>
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="sizes, prev, pager, next"
          :total="currentRows.length"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'

const supplierOptions = ['全部', '没有更多了']
const searchScopeOptions = ['全部', '没有更多了']
const timePresetOptions = ['全部', '今天', '昨天', '近3天', '近7天', '自定义']
const orderStatusOptions = ['全部', '已发货', '已核销', '已取消', '售后中']

const query = reactive({
  supplier: '全部',
  searchScope: '全部',
  orderNo: '',
  timePreset: '全部',
  timeRange: [] as string[],
  activity: '全部团购',
  status: '全部'
})

const resultTab = ref('failed')
const failedRows = ref<any[]>([])
const successRows = ref<any[]>([])
const currentRows = computed(() => (resultTab.value === 'failed' ? failedRows.value : successRows.value))
const page = ref(1)
const pageSize = ref(20)

function handleSearch() {
  ElMessage.success('已刷新推单记录')
}
function handleReset() {
  query.supplier = '全部'
  query.searchScope = '全部'
  query.orderNo = ''
  query.timePreset = '全部'
  query.timeRange = []
  query.activity = '全部团购'
  query.status = '全部'
}
</script>

<style scoped lang="scss">
.breadcrumb-title {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 12px;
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
