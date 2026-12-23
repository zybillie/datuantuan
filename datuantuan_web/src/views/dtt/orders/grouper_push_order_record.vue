<template>
    <div class="dtt-page">
        <div class="dtt-card filter-card">
            <el-form :inline="true" class="filter-form">
                <div class="filter-row">
                    <el-form-item label="供货商" label-width="64px">
                        <el-select v-model="query.supplier" style="width: 170px">
                            <el-option label="全部" value="全部" />
                            <el-option label="没有更多了" value="__none__" disabled />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="搜索">
                        <el-input v-model="query.keyword" placeholder="请输入手机号/商品" clearable style="width: 170px" />
                    </el-form-item>
                    <el-form-item label="团员订单号">
                        <el-input v-model="query.orderNo" placeholder="请输入团员订单号" clearable style="width: 170px" />
                    </el-form-item>
                    <el-form-item label="时间">
                        <div class="time-combo">
                            <el-select v-model="query.timeType" style="width: 98px">
                                <el-option label="推单时间" value="推单时间" />
                            </el-select>
                            <el-select v-model="query.timePreset" style="width: 86px">
                                <el-option v-for="opt in timePresetOptions" :key="opt" :label="opt" :value="opt" />
                            </el-select>
                            <el-date-picker
                                v-model="query.timeRange"
                                type="datetimerange"
                                range-separator="~"
                                start-placeholder="开始时间"
                                end-placeholder="结束时间"
                                value-format="YYYY-MM-DD HH:mm:ss"
                                style="width: 310px"
                            />
                        </div>
                    </el-form-item>
                </div>

                <div class="filter-row">
                    <el-form-item label="活动名称" label-width="64px">
                        <el-select v-model="query.activity" style="width: 170px">
                            <el-option label="全部团购" value="全部团购" />
                            <el-option label="无结果" value="__none__" disabled />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="异常原因">
                        <el-select v-model="query.reason" style="width: 170px">
                            <el-option v-for="opt in reasonOptions" :key="opt" :label="opt" :value="opt" />
                        </el-select>
                    </el-form-item>
                </div>

                <div class="filter-actions">
                    <el-button type="primary" @click="handleSearch">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </div>
            </el-form>
        </div>

        <div class="dtt-card">
            <el-tabs v-model="resultTab" class="result-tabs">
                <el-tab-pane :label="`推单失败(${failedRows.length})`" name="failed" />
                <el-tab-pane :label="`推单成功(${successRows.length})`" name="success" />
            </el-tabs>

            <el-table :data="currentRows" border empty-text="暂无数据">
                <el-table-column prop="supplierTitle" label="供货商/活动标题" min-width="150" />
                <el-table-column prop="buyerInfo" label="跟团号/微信名/收件人信息" min-width="210" class-name="nowrap-header" label-class-name="nowrap-header" />
                <el-table-column prop="goodsInfo" label="商品信息" min-width="150" />
                <el-table-column prop="orderAmount" label="订单金额" width="100" />
                <el-table-column prop="logisticsInfo" label="物流信息" min-width="120" />
                <el-table-column prop="remark" label="备注" min-width="100" />
                <el-table-column prop="pushTime" label="推单时间" width="140" />
                <el-table-column prop="pushResult" label="推单结果" width="95" />
                <el-table-column prop="errorReason" label="异常原因" min-width="120" />
                <el-table-column label="操作" width="90" fixed="right" />
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ currentRows.length }} 条</span>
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
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'

const timePresetOptions = ['全部', '今天', '昨天', '近3天', '近7天', '自定义']
const reasonOptions = ['全部', '已发货', '已核销', '已取消', '售后中']

const query = reactive({
    supplier: '全部',
    keyword: '',
    orderNo: '',
    timeType: '推单时间',
    timePreset: '全部',
    timeRange: ['2026-11-22 00:00:00', '2026-12-22 23:59:59'] as [string, string],
    activity: '全部团购',
    reason: '全部'
})

const resultTab = ref('failed')
const failedRows = ref<any[]>([])
const successRows = ref<any[]>([])
const currentRows = computed(() => (resultTab.value === 'failed' ? failedRows.value : successRows.value))
const pageSize = ref(20)

function handleSearch() {
    ElMessage.success('已刷新推单记录')
}

function handleReset() {
    query.supplier = '全部'
    query.keyword = ''
    query.orderNo = ''
    query.timeType = '推单时间'
    query.timePreset = '全部'
    query.timeRange = ['2026-11-22 00:00:00', '2026-12-22 23:59:59']
    query.activity = '全部团购'
    query.reason = '全部'
}
</script>

<style scoped>
.dtt-page { padding: 16px; display: flex; flex-direction: column; gap: 12px; }
.dtt-card { background: #fff; border-radius: 4px; padding: 16px 20px; }
.filter-card { padding-bottom: 16px; }
.filter-row { display: flex; flex-wrap: wrap; align-items: center; }
.time-combo { display: inline-flex; align-items: center; gap: 6px; }
.filter-actions { padding-left: 64px; margin-top: 2px; }
.result-tabs :deep(.el-tabs__header) { margin-bottom: 12px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-top: 14px; }
.total-text { font-size: 13px; color: #606266; }
:deep(.el-table th.nowrap-header .cell) { white-space: nowrap; }
</style>
