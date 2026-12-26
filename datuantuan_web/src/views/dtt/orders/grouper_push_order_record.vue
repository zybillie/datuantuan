<template>
    <div class="dtt-page">
        <div class="dtt-card filter-card">
            <el-form :inline="true" class="filter-form">
                <div class="filter-row filter-row-1">
                    <el-form-item label="供货商" label-width="64px">
                        <el-select v-model="query.supplier" style="width: 90px">
                            <el-option label="全部" value="全部" />
                            <el-option label="没有更多了" value="__none__" disabled />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="搜索">
                        <el-input v-model="query.keyword" placeholder="请输入手机号/商品" clearable style="width: 122px" />
                    </el-form-item>
                    <el-form-item label="团员订单号">
                        <el-input v-model="query.orderNo" placeholder="请输入团员订单号" clearable style="width: 122px" />
                    </el-form-item>
                    <el-form-item label="时间" class="time-item">
                        <div class="time-combo">
                            <el-select v-model="query.timeType" style="width: 92px">
                                <el-option label="推单时间" value="推单时间" />
                            </el-select>
                            <el-select v-model="query.timePreset" style="width: 66px">
                                <el-option v-for="opt in timePresetOptions" :key="opt" :label="opt" :value="opt" />
                            </el-select>
                            <el-date-picker
                                v-model="query.timeRange"
                                type="datetimerange"
                                range-separator="~"
                                start-placeholder="开始时间"
                                end-placeholder="结束时间"
                                value-format="YYYY-MM-DD HH:mm:ss"
                                class="compact-range-picker"
                                style="width: 318px"
                            />
                        </div>
                    </el-form-item>
                </div>

                <div class="filter-row">
                    <el-form-item label="活动名称" label-width="64px">
                        <el-select v-model="query.activity" style="width: 160px">
                            <el-option label="全部团购" value="全部团购" />
                            <el-option label="无结果" value="__none__" disabled />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="异常原因">
                        <el-select v-model="query.reason" style="width: 160px">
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

            <el-table :data="currentRows" border empty-text="暂无数据" class="compact-table">
                <el-table-column prop="supplierTitle" label="供货商/活动标题" min-width="115" />
                <el-table-column prop="buyerInfo" label="跟团号/微信名/收件人信息" min-width="172" class-name="nowrap-header" label-class-name="nowrap-header" />
                <el-table-column prop="goodsInfo" label="商品信息" min-width="95" />
                <el-table-column prop="orderAmount" label="订单金额" width="76" />
                <el-table-column prop="logisticsInfo" label="物流信息" min-width="90" />
                <el-table-column prop="remark" label="备注" min-width="68" />
                <el-table-column prop="pushTime" label="推单时间" width="110" />
                <el-table-column prop="pushResult" label="推单结果" width="76" />
                <el-table-column prop="errorReason" label="异常原因" min-width="88" />
                <el-table-column label="操作" width="64" />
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
import { chinaDateTimeRangeDaysAgo } from '@/utils/dttFormat'

const timePresetOptions = ['全部', '今天', '昨天', '近3天', '近7天', '自定义']
const reasonOptions = ['全部', '已发货', '已核销', '已取消', '售后中']

const query = reactive({
    supplier: '全部',
    keyword: '',
    orderNo: '',
    timeType: '推单时间',
    timePreset: '全部',
    timeRange: chinaDateTimeRangeDaysAgo(29),
    activity: '全部团购',
    reason: '全部'
})

const resultTab = ref('failed')
const failedRows = ref<any[]>([])
const successRows = ref<any[]>([])
const currentRows = computed(() => (resultTab.value === 'failed' ? failedRows.value : successRows.value))
const pageSize = ref(20)

function handleSearch() {
    ElMessage.error('推单记录查询接口尚未接通')
}

function handleReset() {
    query.supplier = '全部'
    query.keyword = ''
    query.orderNo = ''
    query.timeType = '推单时间'
    query.timePreset = '全部'
    query.timeRange = chinaDateTimeRangeDaysAgo(29)
    query.activity = '全部团购'
    query.reason = '全部'
}
</script>

<style scoped>
.dtt-page { padding: 0; display: flex; flex-direction: column; gap: 12px; }
.dtt-card { background: #fff; border-radius: 4px; padding: 14px 16px; }
.filter-card { padding-bottom: 14px; }
.filter-row { display: flex; flex-wrap: nowrap; align-items: center; }
.filter-form :deep(.el-form-item) { margin-right: 10px; margin-bottom: 10px; }
.filter-form :deep(.el-form-item__label) { white-space: nowrap; padding-right: 6px; font-size: 13px; }
.filter-form :deep(.el-form-item:last-child) { margin-right: 0; }
.time-combo { display: inline-flex; align-items: center; gap: 4px; }
.time-combo :deep(.el-select__wrapper) { padding: 4px 8px; }
:deep(.compact-range-picker.el-date-editor) { padding: 0 4px !important; }
:deep(.compact-range-picker .el-range__icon) { display: none; }
:deep(.compact-range-picker .el-range-input) { font-size: 11px !important; width: 46% !important; }
:deep(.compact-range-picker .el-range-separator) { padding: 0 2px !important; width: auto !important; flex: 0 0 auto !important; font-size: 11px; }
:deep(.compact-range-picker .el-range__close-icon) { width: 14px !important; }
.filter-actions { padding-left: 64px; margin-top: 2px; }
.result-tabs :deep(.el-tabs__header) { margin-bottom: 12px; }
.compact-table :deep(.el-table__cell) { padding: 8px 0; font-size: 12px; }
.compact-table :deep(.cell) { padding: 0 6px; line-height: 1.45; }
.compact-table :deep(th .cell) { white-space: nowrap; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-top: 14px; }
.total-text { font-size: 13px; color: #606266; }
:deep(.el-table th.nowrap-header .cell) { white-space: nowrap; }
</style>
