<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="breadcrumb-title">物流信息 &gt; 包裹中心</div>

            <el-alert type="warning" show-icon :closable="false" class="notice-bar">
                <template #title>
                    通知：用户真实手机号将改为“中间4位数字打码”的形式，同时新增“虚拟手机号”
                    <el-button link type="primary" @click="noticeDialogVisible = true">前往查看</el-button>
                </template>
            </el-alert>

            <el-tabs v-model="activeDirection" @tab-change="page = 1">
                <el-tab-pane label="发货包裹" name="发货包裹" />
                <el-tab-pane label="退货包裹" name="退货包裹" />
            </el-tabs>

            <el-form :model="query" inline label-width="76px" class="filter-form">
                <el-form-item label="活动类型">
                    <el-select v-model="query.activityType" style="width: 140px">
                        <el-option label="全部" value="" />
                        <el-option label="我发布的" value="我发布的" />
                        <el-option label="我帮卖的" value="我帮卖的" />
                    </el-select>
                </el-form-item>
                <el-form-item label="活动标题">
                    <el-input v-model="query.activityTitle" placeholder="请输入搜索活动名称" clearable style="width: 190px" />
                </el-form-item>
                <el-form-item label="包裹状态">
                    <el-select v-model="query.packageStatus" placeholder="全部" clearable style="width: 140px">
                        <el-option label="全部" value="" />
                        <el-option label="待揽收" value="待揽收" />
                        <el-option label="已揽收" value="已揽收" />
                        <el-option label="运输中" value="运输中" />
                        <el-option label="派送中" value="派送中" />
                        <el-option label="已签收" value="已签收" />
                    </el-select>
                </el-form-item>
                <el-form-item label="异常类型">
                    <el-select v-model="query.abnormalType" placeholder="请选择" clearable style="width: 140px">
                        <el-option label="揽收超时" value="揽收超时" />
                        <el-option label="物流停滞" value="物流停滞" />
                        <el-option label="派签异常" value="派签异常" />
                    </el-select>
                </el-form-item>
                <el-form-item label="物流单号">
                    <el-input v-model="query.expressNo" placeholder="请输入物流单号" clearable style="width: 170px" />
                </el-form-item>
                <el-form-item label="退款状态">
                    <el-select v-model="query.refundStatus" style="width: 130px">
                        <el-option label="全部" value="" />
                        <el-option label="未退款" value="未退款" />
                        <el-option label="已退款" value="已退款" />
                    </el-select>
                </el-form-item>
                <el-form-item label="处理状态">
                    <el-select v-model="query.handleStatus" style="width: 130px">
                        <el-option label="全部" value="" />
                        <el-option label="已处理" value="已处理" />
                        <el-option label="未处理" value="未处理" />
                    </el-select>
                </el-form-item>
                <el-form-item label="取消状态">
                    <el-select v-model="query.cancelStatus" style="width: 130px">
                        <el-option label="全部" value="" />
                        <el-option label="未取消" value="未取消" />
                        <el-option label="已取消" value="已取消" />
                    </el-select>
                </el-form-item>
                <el-form-item label="发货时间">
                    <el-date-picker
                        v-model="query.dateRange"
                        type="datetimerange"
                        range-separator="~"
                        start-placeholder="开始时间"
                        end-placeholder="结束时间"
                        value-format="YYYY-MM-DD HH:mm:ss"
                        style="width: 340px"
                    />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>

            <div class="result-toolbar">
                <div class="result-left">
                    <span class="section-title">查询结果</span>
                    <span class="hint-text">包裹异常数据仅供参考，请以物流公司官网为准</span>
                </div>
                <div class="result-actions">
                    <el-button @click="batchMarkHandled">批量处理</el-button>
                    <el-button @click="handleExport">批量导出</el-button>
                    <el-button @click="reportsVisible = true">查看已生成报表</el-button>
                </div>
            </div>

            <el-table :data="pagedRows" border stripe empty-text="暂无数据" @selection-change="onSelectionChange">
                <el-table-column type="selection" width="44" />
                <el-table-column prop="shipTime" label="发货时间" width="160" />
                <el-table-column prop="orderNo" label="订单号" width="165" />
                <el-table-column label="收件人信息" min-width="190">
                    <template #default="{ row }">
                        <div>{{ row.receiverName }} {{ row.receiverPhone }}</div>
                        <div class="cell-sub">{{ row.address }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="180">
                    <template #default="{ row }">
                        <div>{{ row.goodsName }}</div>
                        <div class="cell-sub">{{ row.skuName }} × {{ row.quantity }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="activityTitle" label="活动名称" min-width="140" />
                <el-table-column label="物流信息" min-width="160">
                    <template #default="{ row }">
                        <div>{{ row.expressCompany }}</div>
                        <div class="cell-sub">{{ row.expressNo }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="packageStatus" label="包裹状态" width="95" />
                <el-table-column label="异常类型" width="95">
                    <template #default="{ row }">
                        <el-tag v-if="row.abnormalType" type="danger" size="small">{{ row.abnormalType }}</el-tag>
                        <span v-else>--</span>
                    </template>
                </el-table-column>
                <el-table-column prop="abnormalDuration" label="异常时长" width="95" />
                <el-table-column prop="refundStatus" label="退款状态" width="90" />
                <el-table-column label="处理状态" width="90">
                    <template #default="{ row }">
                        <el-tag :type="row.handleStatus === '已处理' ? 'success' : 'warning'" size="small">{{ row.handleStatus }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="cancelStatus" label="取消状态" width="90" />
                <el-table-column label="操作" width="120" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" :disabled="row.handleStatus === '已处理'" @click="markHandled(row)">标记已处理</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ filteredRows.length }} 条</span>
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :page-sizes="[20, 30, 50, 100]"
                    layout="sizes, prev, pager, next"
                    :total="filteredRows.length"
                />
            </div>
        </div>

        <el-dialog v-model="noticeDialogVisible" title="手机号隐私保护升级说明" width="480px">
            <p class="dialog-p">为保护团员个人隐私，包裹中心默认展示中间 4 位打码手机号；如需联系收件人，可通过系统生成的虚拟号外呼。</p>
            <template #footer>
                <el-button type="primary" @click="noticeDialogVisible = false">我知道了</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="reportsVisible" title="已生成包裹报表" width="560px">
            <el-table :data="exportHistory" border empty-text="暂无导出记录">
                <el-table-column prop="name" label="报表名称" />
                <el-table-column prop="time" label="生成时间" width="170" />
                <el-table-column prop="count" label="记录数" width="80" />
            </el-table>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { defaultPackages, exportCsvRows, type PackageRecord } from '@/api/dtt/logisticsSupply'

const activeDirection = ref<'发货包裹' | '退货包裹'>('发货包裹')
const rows = ref<PackageRecord[]>(defaultPackages.map(item => ({ ...item })))
const selectedRows = ref<PackageRecord[]>([])
const page = ref(1)
const pageSize = ref(20)
const noticeDialogVisible = ref(false)
const reportsVisible = ref(false)
const exportHistory = ref<{ name: string; time: string; count: number }[]>([])

const query = reactive({
    activityType: '',
    activityTitle: '',
    packageStatus: '',
    abnormalType: '',
    expressNo: '',
    refundStatus: '',
    handleStatus: '',
    cancelStatus: '',
    dateRange: [] as string[]
})

const filteredRows = computed(() =>
    rows.value.filter(r => {
        if (r.direction !== activeDirection.value) return false
        if (query.activityType && r.activityType !== query.activityType) return false
        if (query.activityTitle && !r.activityTitle.includes(query.activityTitle.trim())) return false
        if (query.packageStatus && r.packageStatus !== query.packageStatus) return false
        if (query.abnormalType && r.abnormalType !== query.abnormalType) return false
        if (query.expressNo && !r.expressNo.includes(query.expressNo.trim())) return false
        if (query.refundStatus && r.refundStatus !== query.refundStatus) return false
        if (query.handleStatus && r.handleStatus !== query.handleStatus) return false
        if (query.cancelStatus && r.cancelStatus !== query.cancelStatus) return false
        return true
    })
)

const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredRows.value.slice(start, start + pageSize.value)
})

function onSelectionChange(val: PackageRecord[]) {
    selectedRows.value = val
}

function handleReset() {
    query.activityType = ''
    query.activityTitle = ''
    query.packageStatus = ''
    query.abnormalType = ''
    query.expressNo = ''
    query.refundStatus = ''
    query.handleStatus = ''
    query.cancelStatus = ''
    query.dateRange = []
    page.value = 1
}

function markHandled(row: PackageRecord) {
    row.handleStatus = '已处理'
    ElMessage.success(`包裹 ${row.expressNo} 已标记为已处理`)
}

function batchMarkHandled() {
    if (!selectedRows.value.length) {
        ElMessage.warning('请先勾选需要批量处理的包裹')
        return
    }
    selectedRows.value.forEach(r => (r.handleStatus = '已处理'))
    ElMessage.success(`已批量处理 ${selectedRows.value.length} 个包裹`)
}

function handleExport() {
    const filename = `包裹中心_${activeDirection.value}_${Date.now()}.csv`
    exportCsvRows(
        filename,
        ['发货时间', '订单号', '收件人', '手机号', '商品信息', '活动名称', '物流公司', '物流单号', '包裹状态', '异常类型', '处理状态'],
        filteredRows.value.map(r => [
            r.shipTime,
            r.orderNo,
            r.receiverName,
            r.receiverPhone,
            `${r.goodsName}×${r.quantity}`,
            r.activityTitle,
            r.expressCompany,
            r.expressNo,
            r.packageStatus,
            r.abnormalType || '--',
            r.handleStatus
        ])
    )
    exportHistory.value.unshift({
        name: filename,
        time: new Date().toLocaleString('zh-CN', { hour12: false }),
        count: filteredRows.value.length
    })
    ElMessage.success(`已导出 ${filteredRows.value.length} 条包裹数据`)
}
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.breadcrumb-title { font-size: 16px; font-weight: 600; color: #303133; margin-bottom: 12px; }
.notice-bar { margin-bottom: 12px; }
.filter-form { background: #fafafa; padding: 14px 12px 2px; border-radius: 4px; margin-bottom: 14px; }
.result-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 10px; }
.result-left { display: flex; align-items: center; gap: 12px; }
.section-title { font-weight: 600; color: #303133; }
.hint-text { font-size: 12px; color: #909399; }
.result-actions { display: flex; gap: 8px; }
.cell-sub { font-size: 12px; color: #909399; margin-top: 2px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 16px; }
.total-text { font-size: 13px; color: #606266; }
.dialog-p { line-height: 1.8; color: #606266; }
</style>
