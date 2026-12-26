<template>
    <div class="dtt-page">
        <div class="notice-banner">
            <el-icon color="#e6a23c"><WarningFilled /></el-icon>
            <span>通知：用户真实手机号将改为“中间4位数字打码”的形式，同时新增“虚拟手机号”</span>
            <button type="button" class="notice-link" @click="noticeDialogVisible = true">前往查看</button>
        </div>

        <div class="dtt-card top-card">
            <el-tabs v-model="activeDirection" class="dir-tabs" @tab-change="page = 1">
                <el-tab-pane label="发货包裹" name="发货包裹" />
                <el-tab-pane label="退货包裹" name="退货包裹" />
            </el-tabs>

            <el-form :model="query" inline class="filter-form">
                <div class="filter-row">
                    <el-form-item label="活动类型">
                        <el-select v-model="query.activityType" style="width: 118px">
                            <el-option label="我发布的" value="我发布的" />
                            <el-option label="我帮卖的" value="我帮卖的" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="活动标题">
                        <el-select v-model="query.activityTitle" style="width: 136px">
                            <el-option label="全部团购" value="全部团购" />
                            <el-option
                                v-for="title in activityTitleOptions"
                                :key="title"
                                :label="title"
                                :value="title"
                            />
                            <el-option label="没有更多了" value="__none__" disabled />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="包裹状态">
                        <el-select v-model="query.packageStatus" style="width: 108px">
                            <el-option label="全部" value="全部" />
                            <el-option label="待揽收" value="待揽收" />
                            <el-option label="已揽收" value="已揽收" />
                            <el-option label="运输中" value="运输中" />
                            <el-option label="派送中" value="派送中" />
                            <el-option label="已签收" value="已签收" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="异常类型">
                        <el-select v-model="query.abnormalType" placeholder="请选择" clearable style="width: 108px">
                            <el-option label="全选" value="" />
                            <el-option label="揽收超时" value="揽收超时" />
                            <el-option label="物流停滞" value="物流停滞" />
                            <el-option label="派签异常" value="派签异常" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="物流单号">
                        <el-input v-model="query.expressNo" placeholder="请输入物流单号" clearable style="width: 140px" />
                    </el-form-item>
                </div>

                <div class="filter-row">
                    <el-form-item>
                        <template #label>
                            <span class="label-with-tip">
                                <span>退款状态</span>
                                <el-tooltip content="按订单是否已发起或完成退款筛选包裹" placement="top">
                                    <el-icon class="label-help"><QuestionFilled /></el-icon>
                                </el-tooltip>
                            </span>
                        </template>
                        <el-select v-model="query.refundStatus" style="width: 90px">
                            <el-option label="全部" value="全部" />
                            <el-option label="未退款" value="未退款" />
                            <el-option label="已退款" value="已退款" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="处理状态">
                        <el-select v-model="query.handleStatus" style="width: 88px">
                            <el-option label="全部" value="全部" />
                            <el-option label="已处理" value="已处理" />
                            <el-option label="未处理" value="未处理" />
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <template #label>
                            <span class="label-with-tip">
                                <span>取消状态</span>
                                <el-tooltip content="按订单是否已取消筛选包裹" placement="top">
                                    <el-icon class="label-help"><QuestionFilled /></el-icon>
                                </el-tooltip>
                            </span>
                        </template>
                        <el-select v-model="query.cancelStatus" style="width: 90px">
                            <el-option label="全部" value="全部" />
                            <el-option label="未取消" value="未取消" />
                            <el-option label="已取消" value="已取消" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="发货时间">
                        <el-date-picker
                            v-model="query.shipTimeRange"
                            type="datetimerange"
                            range-separator="~"
                            start-placeholder="开始时间"
                            end-placeholder="结束时间"
                            value-format="YYYY-MM-DD HH:mm:ss"
                            class="compact-range-picker"
                            style="width: 318px"
                        />
                    </el-form-item>
                    <el-form-item class="action-item">
                        <el-button type="primary" @click="page = 1">查询</el-button>
                        <el-button @click="handleReset">重置</el-button>
                    </el-form-item>
                </div>
            </el-form>
        </div>

        <div class="dtt-card">
            <div class="result-bar">
                <div class="result-left">
                    <span class="result-title">查询结果</span>
                    <span class="result-tip">包裹异常数据仅供参考，请以物流公司官网为准</span>
                </div>
                <div class="result-actions">
                    <el-button :disabled="selectedRows.length === 0" @click="handleBatchProcess">批量处理</el-button>
                    <el-button type="primary" @click="exportDialogVisible = true">批量导出</el-button>
                    <el-button @click="reportsVisible = true">查看已生成报表</el-button>
                </div>
            </div>

            <el-table :data="pagedRows" border empty-text="暂无数据" class="pkg-table" @selection-change="onSelectionChange">
                <el-table-column type="selection" width="34" />
                <el-table-column prop="shipTime" label="发货时间" width="82" />
                <el-table-column prop="orderNo" label="订单号" width="106" />
                <el-table-column label="收件人信息" min-width="106">
                    <template #default="{ row }">
                        <div>{{ row.receiverName }} {{ row.receiverPhone }}</div>
                        <div class="cell-sub">{{ row.address }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="96">
                    <template #default="{ row }">
                        <div>{{ row.goodsName }}</div>
                        <div class="cell-sub">{{ row.skuName }} × {{ row.quantity }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="activityTitle" label="活动名称" min-width="72" />
                <el-table-column label="物流信息" min-width="94">
                    <template #default="{ row }">
                        <div>{{ row.expressCompany }}</div>
                        <div class="cell-sub">{{ row.expressNo }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="packageStatus" label="包裹状态" width="60" />
                <el-table-column prop="abnormalType" label="异常类型" width="60" />
                <el-table-column prop="abnormalDuration" label="异常时长" width="60" />
                <el-table-column prop="refundStatus" label="退款状态" width="60" />
                <el-table-column prop="handleStatus" label="处理状态" width="60" />
                <el-table-column prop="cancelStatus" label="取消状态" width="60" />
                <el-table-column label="操作" width="76">
                    <template #default="{ row }">
                        <el-button link type="primary" size="small" :disabled="row.handleStatus === '已处理'" @click="markHandled(row)">
                            标记已处理
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ filteredRows.length }} 条</span>
                <span class="total-text">每页</span>
                <el-select v-model="pageSize" size="small" style="width: 68px">
                    <el-option :label="10" :value="10" />
                    <el-option :label="20" :value="20" />
                    <el-option :label="40" :value="40" />
                </el-select>
                <span class="total-text">条</span>
            </div>
        </div>

        <!-- 弹窗1：前往查看（1:1 对齐 orders_package_center__1_cb1851.png） -->
        <el-dialog v-model="noticeDialogVisible" width="600px" align-center>
            <div class="privacy-notice">
                <div class="privacy-title">用户手机号打码及新增虚拟号通知</div>
                <p class="privacy-bold">尊敬的团长：</p>
                <p>您好！为保护消费者信息安全，维护消费者权益，根据相关法律法规要求，将对批量发货/导出订单功能导出的表格，及ERP用户通过API接口获取的用户手机号码进行调整。具体调整如下：</p>
                <p class="privacy-bold">1. 针对“团长及供货商通过批量发货/订单导出等功能”导出的订单表格，<span class="warn-accent">2026年3月26日后逐步调整：</span></p>
                <p class="privacy-indent">a. <span class="warn-accent">表格增加虚拟手机号新字段。</span></p>
                <p class="privacy-indent">b. 表格内用户真实手机号码，将进行脱敏处理，显示为“中间4位数字打码”的形式（例如：138****1234）。</p>
                <p class="privacy-bold">2. 针对“ERP通过API接口”拉取的信息，<span class="warn-accent">2026年4月8日后逐步调整：</span></p>
                <p class="privacy-indent">a. <span class="warn-accent">订单相关API接口将增加虚拟手机号新字段。</span></p>
                <p class="privacy-indent">b. 用户真实手机号将进行脱敏处理，仅显示为“中间4位数字打码”的形式（例如：138****1234）</p>
                <p>为了不影响您正常的业务沟通，后续您可通过虚拟手机号电话联系团员提货、告知团员快递到达收货点等。“虚拟手机号”使用方法如下：</p>
                <p><strong>1. 直接联系团员：</strong>直接拨打虚拟号，听到语音提示<span class="warn-accent">输入姓名/地址后的4位分机号</span></p>
                <p><strong>2. 发货：</strong>请务必复制完整的收件人信息<span class="warn-accent">[含中括号及4位数字]</span>，示例：<br />收件人：张三[2948]<br />手机号：18700000000<br />联系地址：北京市朝阳区百子湾路000号[2948]</p>
                <p><strong>3. 拦截快递/核对快递：</strong>若快递网点要求提供收件人联系方式，请直接<span class="warn-accent">提供虚拟号</span></p>
            </div>
            <template #footer>
                <div class="dialog-footer-center">
                    <el-button type="primary" @click="noticeDialogVisible = false">知道了</el-button>
                </div>
            </template>
        </el-dialog>

        <!-- 弹窗2：批量导出运单（1:1 对齐 orders_package_center__2_c6b2bf.png） -->
        <el-dialog v-model="exportDialogVisible" title="批量导出运单" width="520px" align-center>
            <div class="export-tip">
                <el-icon color="#e6a23c"><WarningFilled /></el-icon>
                <span>每次最多可导出1万条记录，两次导出时间间隔为30s</span>
            </div>
            <div class="export-summary">
                <div>活动名称：{{ query.activityTitle || '全部团购' }}</div>
                <div>发货时间：{{ query.shipTimeRange[0] }}-{{ query.shipTimeRange[1] }}</div>
                <div>包裹状态：{{ query.packageStatus || '全部' }}</div>
                <div>异常类型：{{ query.abnormalType }}</div>
                <div>退款状态：{{ query.refundStatus || '全部' }}</div>
                <div>处理状态：{{ query.handleStatus || '全部' }}</div>
            </div>
            <template #footer>
                <div class="dialog-footer-center">
                    <el-button type="primary" @click="confirmExport">生成报表</el-button>
                    <el-button @click="exportDialogVisible = false">取消</el-button>
                </div>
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
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { QuestionFilled, WarningFilled } from '@element-plus/icons-vue'
import { exportCsvRows, type PackageRecord } from '@/api/dtt/logisticsSupply'
import { fetchOrders, type OrderRecord } from '@/api/dtt/orders'
import { chinaDateRangeDaysAgo, formatChinaDate, formatChinaDateTime } from '@/utils/dttFormat'

const rows = ref<PackageRecord[]>([])
const loading = ref(false)

function mapOrderToPackage(order: OrderRecord): PackageRecord {
    const shipped = order.orderStatus === '已发货' || order.orderStatus === '已完成' || Boolean(order.expressNo)
    return {
        id: order.id,
        direction: order.aftersaleStatus === '已退款' ? '退货包裹' : '发货包裹',
        activityType: '我发布的',
        shipTime: order.orderTime,
        orderNo: order.orderNo,
        receiverName: order.receiverName,
        receiverPhone: order.receiverPhone,
        address: order.address,
        goodsName: order.goodsName,
        skuName: order.skuName,
        quantity: order.quantity,
        activityTitle: order.activityTitle,
        expressCompany: order.expressCompany || '',
        expressNo: order.expressNo || '',
        packageStatus: shipped ? '运输中' : '待揽收',
        abnormalType: '',
        abnormalDuration: '--',
        refundStatus: order.aftersaleStatus === '已退款' ? '已退款' : '未退款',
        handleStatus: '未处理',
        cancelStatus: order.orderStatus === '已取消' ? '已取消' : '未取消',
    }
}

async function loadPackages() {
    loading.value = true
    try {
        const res = await fetchOrders()
        rows.value = (res.data || []).map(mapOrderToPackage)
    } catch {
        rows.value = []
    } finally {
        loading.value = false
    }
}
const selectedRows = ref<PackageRecord[]>([])
const activeDirection = ref<'发货包裹' | '退货包裹'>('发货包裹')
const page = ref(1)
const pageSize = ref(20)
const noticeDialogVisible = ref(false)
const exportDialogVisible = ref(false)
const reportsVisible = ref(false)
const exportHistory = ref<Array<{ name: string; time: string; count: number }>>([])

const query = reactive({
    activityType: '我发布的',
    activityTitle: '全部团购',
    packageStatus: '全部',
    abnormalType: '',
    expressNo: '',
    refundStatus: '全部',
    handleStatus: '全部',
    cancelStatus: '全部',
    shipTimeRange: [`${chinaDateRangeDaysAgo(7)[0]} 00:00:00`, `${formatChinaDate()} 23:59:59`] as [string, string]
})

const filteredRows = computed(() =>
    rows.value.filter(r => {
        if (r.direction !== activeDirection.value) return false
        if (query.activityType && r.activityType !== query.activityType) return false
        if (query.activityTitle && query.activityTitle !== '全部团购' && !r.activityTitle.includes(query.activityTitle)) return false
        if (query.packageStatus && query.packageStatus !== '全部' && r.packageStatus !== query.packageStatus) return false
        if (query.abnormalType && r.abnormalType !== query.abnormalType) return false
        if (query.expressNo && !r.expressNo.includes(query.expressNo.trim())) return false
        if (query.refundStatus && query.refundStatus !== '全部' && r.refundStatus !== query.refundStatus) return false
        if (query.handleStatus && query.handleStatus !== '全部' && r.handleStatus !== query.handleStatus) return false
        if (query.cancelStatus && query.cancelStatus !== '全部' && r.cancelStatus !== query.cancelStatus) return false
        return true
    })
)

const activityTitleOptions = computed(() =>
    Array.from(new Set(rows.value.map(r => r.activityTitle).filter(Boolean)))
)

const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredRows.value.slice(start, start + pageSize.value)
})

function onSelectionChange(val: PackageRecord[]) {
    selectedRows.value = val
}

function handleReset() {
    query.activityType = '我发布的'
    query.activityTitle = '全部团购'
    query.packageStatus = '全部'
    query.abnormalType = ''
    query.expressNo = ''
    query.refundStatus = '全部'
    query.handleStatus = '全部'
    query.cancelStatus = '全部'
    query.shipTimeRange = [`${chinaDateRangeDaysAgo(7)[0]} 00:00:00`, `${formatChinaDate()} 23:59:59`]
    page.value = 1
}

function markHandled(row: PackageRecord) {
    row.handleStatus = '已处理'
    ElMessage.success(`包裹 ${row.expressNo} 已标记为已处理`)
}

function handleBatchProcess() {
    selectedRows.value.forEach(r => {
        r.handleStatus = '已处理'
    })
    ElMessage.success(`已批量处理 ${selectedRows.value.length} 条包裹记录`)
}

function confirmExport() {
    const fileName = `${activeDirection.value}运单报表_${formatChinaDate()}.csv`
    exportCsvRows(
        fileName,
        ['发货时间', '订单号', '收件人', '物流单号', '包裹状态', '异常类型', '处理状态'],
        filteredRows.value.map(r => [r.shipTime, r.orderNo, r.receiverName, r.expressNo, r.packageStatus, r.abnormalType, r.handleStatus])
    )
    exportHistory.value.unshift({
        name: fileName,
        time: formatChinaDateTime(),
        count: filteredRows.value.length
    })
    exportDialogVisible.value = false
    ElMessage.success('已生成运单报表')
}

onMounted(() => {
    void loadPackages()
})
</script>

<style scoped>
.dtt-page { padding: 14px 16px; display: flex; flex-direction: column; gap: 12px; }
.notice-banner {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #fffbe6;
    border: 1px solid #ffe58f;
    border-radius: 4px;
    padding: 9px 14px;
    font-size: 13px;
    color: #303133;
}
.notice-link {
    border: none;
    background: transparent;
    color: #409eff;
    cursor: pointer;
    font-size: 13px;
}
.dtt-card { background: #fff; border-radius: 4px; padding: 14px 16px; }
.top-card { padding-top: 8px; padding-bottom: 4px; }
.dir-tabs :deep(.el-tabs__header) { margin-bottom: 14px; }
.filter-row { display: flex; flex-wrap: nowrap; align-items: center; }
.filter-form :deep(.el-form-item) { margin-right: 10px; margin-bottom: 10px; }
.filter-form :deep(.el-form-item:last-child) { margin-right: 0; }
.filter-form :deep(.el-form-item__label) { white-space: nowrap; padding-right: 6px; font-size: 13px; }
.filter-form :deep(.el-select__wrapper) { padding: 4px 8px; }
.label-with-tip { display: inline-flex; align-items: center; gap: 3px; white-space: nowrap; }
.label-help { color: #909399; font-size: 13px; cursor: pointer; }
:deep(.compact-range-picker.el-date-editor) { padding: 0 4px !important; }
:deep(.compact-range-picker .el-range__icon) { display: none; }
:deep(.compact-range-picker .el-range-input) { font-size: 11px !important; width: 46% !important; }
:deep(.compact-range-picker .el-range-separator) { padding: 0 2px !important; width: auto !important; flex: 0 0 auto !important; font-size: 11px; }
:deep(.compact-range-picker .el-range__close-icon) { width: 14px !important; }
.action-item :deep(.el-button + .el-button) { margin-left: 6px; }
.pkg-table :deep(.el-table__cell) { padding: 7px 0; font-size: 12px; }
.pkg-table :deep(.cell) { padding: 0 4px; line-height: 1.4; }
.pkg-table :deep(th .cell) { white-space: nowrap; font-size: 12px; }
.pkg-table :deep(.el-button--small) { padding: 0; font-size: 12px; }
.result-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.result-left { display: flex; align-items: baseline; gap: 10px; }
.result-title { font-size: 16px; font-weight: 600; color: #303133; }
.result-tip { font-size: 12px; color: #606266; }
.result-actions { display: flex; gap: 10px; }
.cell-sub { font-size: 12px; color: #909399; margin-top: 2px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-top: 14px; }
.total-text { font-size: 13px; color: #606266; }
.privacy-notice { font-size: 13px; line-height: 1.75; color: #303133; max-height: 420px; overflow-y: auto; padding-right: 6px; }
.privacy-title { text-align: center; font-size: 18px; font-weight: 600; margin-bottom: 14px; }
.privacy-bold { font-weight: 600; margin: 8px 0 4px; }
.privacy-indent { margin: 2px 0 2px 10px; }
.warn-accent { color: #e67e22; }
.export-tip {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #fffbe6;
    border: 1px solid #ffe58f;
    border-radius: 4px;
    padding: 8px 12px;
    font-size: 13px;
    margin-bottom: 16px;
}
.export-summary { display: flex; flex-direction: column; gap: 12px; font-size: 13px; color: #303133; padding: 0 4px; }
.dialog-footer-center { display: flex; justify-content: center; gap: 12px; }
</style>
