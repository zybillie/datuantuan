<template>
    <div class="dtt-page">
        <div class="notice-banner">
            <el-icon color="#e6a23c"><WarningFilled /></el-icon>
            <span>通知：用户真实手机号将改为“中间4位数字打码”的形式，同时新增“虚拟手机号”</span>
            <button type="button" class="notice-link" @click="noticeDialogVisible = true">前往查看</button>
        </div>

        <el-alert
            v-if="loadError"
            class="load-error"
            type="error"
            :title="loadError"
            show-icon
            :closable="false"
        />

        <div class="dtt-card top-card">
            <el-tabs v-model="activeDirection" class="dir-tabs" @tab-change="handleDirectionChange">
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
                        <el-select v-model="query.activityTitle" filterable style="width: 180px">
                            <el-option label="全部团购" value="全部团购" />
                            <el-option
                                v-for="item in activityOptions"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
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
                        <el-button type="primary" @click="handleQuery">查询</el-button>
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

            <el-table
                v-loading="loading"
                :data="pagedRows"
                border
                :empty-text="loadError ? '包裹列表加载失败' : '暂无数据'"
                class="pkg-table"
                @selection-change="onSelectionChange"
            >
                <el-table-column type="selection" width="34" />
                <el-table-column prop="shipTime" label="发货时间" width="82" />
                <el-table-column prop="orderNo" label="订单号" width="106" />
                <el-table-column label="收件人信息" min-width="106">
                    <template #default="{ row }">
                        <div>{{ row.receiverName }} {{ maskPhone(row.receiverPhone) }}</div>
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
                <el-select v-model="pageSize" size="small" style="width: 68px" @change="page = 1">
                    <el-option :label="10" :value="10" />
                    <el-option :label="20" :value="20" />
                    <el-option :label="40" :value="40" />
                </el-select>
                <span class="total-text">条</span>
                <el-pagination
                    v-model:current-page="page"
                    :page-size="pageSize"
                    :total="filteredRows.length"
                    layout="prev, pager, next"
                    small
                    background
                />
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
                <div>发货时间：{{ shipTimeSummary }}</div>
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
import { type PackageRecord } from '@/api/dtt/logisticsSupply'
import { apiRequest } from '@/api/dtt/request'
import { chinaDateRangeDaysAgo, formatChinaDate } from '@/utils/dttFormat'

const PACKAGE_LIST_PATH = '/api/ktt_express/business/package/package_list'
const PACKAGE_HANDLE_PATH = '/api/ktt_express/business/package/mark_handled'
const PACKAGE_EXPORT_PATH = '/api/ktt_express/business/package/export'

const rows = ref<PackageRecord[]>([])
const loading = ref(false)
const loadError = ref('')
const activityOptions = ref<Array<{ label: string; value: string }>>([])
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
    shipTimeRange: [`${chinaDateRangeDaysAgo(7)[0]} 00:00:00`, `${formatChinaDate()} 23:59:59`] as [string, string] | null
})

const shipTimeSummary = computed(() => {
    const range = query.shipTimeRange
    if (!range?.[0] || !range?.[1]) return '全部'
    return `${range[0]}-${range[1]}`
})

function asRecord(value: unknown): Record<string, any> {
    return value && typeof value === 'object' ? (value as Record<string, any>) : {}
}

function pickText(...values: unknown[]): string {
    for (const value of values) {
        const text = String(value ?? '').trim()
        if (text) return text
    }
    return ''
}

function maskPhone(phone: string): string {
    const digits = String(phone || '').replace(/\D/g, '')
    if (digits.length >= 7) return `${digits.slice(0, 3)}****${digits.slice(-4)}`
    return phone ? '****' : ''
}

function errorText(err: unknown, fallback: string): string {
    if (err instanceof Error && err.message) {
        if (/status code 404/i.test(err.message) || /not found/i.test(err.message)) {
            return fallback
        }
        return err.message
    }
    return fallback
}

function pickPackageList(result: unknown): Record<string, any>[] | null {
    if (Array.isArray(result)) return result.map(asRecord)
    const row = asRecord(result)
    for (const key of ['list', 'package_list', 'packages', 'records']) {
        if (Array.isArray(row[key])) return row[key].map(asRecord)
    }
    return null
}

function mapPackageStatus(value: unknown): PackageRecord['packageStatus'] {
    const text = String(value ?? '').trim()
    if (text === '待揽收' || text === '已揽收' || text === '运输中' || text === '派送中' || text === '已签收') return text
    const n = Number(value)
    if (n === 1) return '已揽收'
    if (n === 2) return '运输中'
    if (n === 3) return '派送中'
    if (n === 4) return '已签收'
    return '待揽收'
}

function mapAbnormalType(value: unknown): PackageRecord['abnormalType'] {
    const text = String(value ?? '').trim()
    if (text === '揽收超时' || text === '物流停滞' || text === '派签异常') return text
    return ''
}

function mapPackageRow(raw: Record<string, any>): PackageRecord | null {
    const id = pickText(raw.id, raw.package_id, raw.packageId, raw.package_no, raw.packageNo)
    const orderNo = pickText(raw.order_no, raw.orderNo, raw.order_sn, raw.orderSn)
    const shipTime = pickText(raw.ship_time, raw.shipTime, raw.shipped_at, raw.shippedAt, raw.delivery_time, raw.deliveryTime)
    if (!id && !orderNo) return null
    if (!shipTime) return null
    const directionText = pickText(raw.direction, raw.package_direction, raw.packageDirection, raw.character)
    const refunded = pickText(raw.refund_status, raw.refundStatus) === '已退款' || Number(raw.refund_status ?? raw.refundStatus) === 1
    return {
        id: id || orderNo,
        direction: directionText === '退货包裹' || directionText === 'return' || Number(raw.character) === 2 ? '退货包裹' : '发货包裹',
        activityType: pickText(raw.activity_type, raw.activityType) === '我帮卖的' ? '我帮卖的' : '我发布的',
        shipTime,
        orderNo: orderNo || id,
        receiverName: pickText(raw.receiver_name, raw.receiverName),
        receiverPhone: pickText(raw.receiver_phone, raw.receiverPhone),
        address: pickText(raw.address, raw.receiver_address, raw.receiverAddress),
        goodsName: pickText(raw.goods_name, raw.goodsName, raw.goods_title, raw.goodsTitle),
        skuName: pickText(raw.sku_name, raw.skuName),
        quantity: Number(raw.quantity || raw.goods_num || raw.goodsNum || 1),
        activityTitle: pickText(raw.activity_title, raw.activityTitle, raw.activity_name, raw.activityName) || '--',
        expressCompany: pickText(raw.express_company, raw.expressCompany, raw.shipping_company, raw.shippingCompany),
        expressNo: pickText(raw.express_no, raw.expressNo, raw.tracking_no, raw.trackingNo),
        packageStatus: mapPackageStatus(raw.package_status ?? raw.packageStatus ?? raw.status),
        abnormalType: mapAbnormalType(raw.abnormal_type ?? raw.abnormalType ?? raw.abnormal_status),
        abnormalDuration: pickText(raw.abnormal_duration, raw.abnormalDuration) || '--',
        refundStatus: refunded ? '已退款' : '未退款',
        handleStatus: pickText(raw.handle_status, raw.handleStatus, raw.process_status, raw.processStatus) === '已处理' ? '已处理' : '未处理',
        cancelStatus: pickText(raw.cancel_status, raw.cancelStatus) === '已取消' ? '已取消' : '未取消',
    }
}

async function loadActivityOptions() {
    try {
        const result = await apiRequest<Record<string, any>>({
            url: '/api/activities',
            method: 'GET',
            params: { page: 1, pageSize: 100 },
        })
        const list = Array.isArray(result) ? result : Array.isArray(result?.list) ? result.list : []
        activityOptions.value = list
            .map((item: Record<string, any>) => {
                const title = pickText(item.title, item.activity_title, item.activityTitle)
                return title ? { label: title, value: title } : null
            })
            .filter((item: { label: string; value: string } | null): item is { label: string; value: string } => Boolean(item))
    } catch {
        activityOptions.value = []
    }
}

async function loadPackages() {
    loading.value = true
    loadError.value = ''
    try {
        const range = query.shipTimeRange
        const result = await apiRequest<unknown>({
            url: PACKAGE_LIST_PATH,
            method: 'POST',
            data: {
                page_size: 100,
                page_number: 1,
                character: activeDirection.value === '退货包裹' ? 2 : 1,
                start_date: range?.[0] || '',
                end_date: range?.[1] || '',
                startDate: range?.[0] || '',
                endDate: range?.[1] || '',
                package_status: query.packageStatus === '全部' ? '' : query.packageStatus,
                process_status: query.handleStatus === '全部' ? '' : query.handleStatus,
                refund_status: query.refundStatus === '全部' ? '' : query.refundStatus,
                activity_type: query.activityType,
                activity_title: query.activityTitle === '全部团购' ? '' : query.activityTitle,
                express_no: query.expressNo.trim(),
                abnormal_status_list: query.abnormalType ? [query.abnormalType] : [],
            },
        })
        const list = pickPackageList(result)
        if (!list) {
            throw new Error('包裹列表返回格式无法识别')
        }
        const mapped = list.map(mapPackageRow).filter((item): item is PackageRecord => Boolean(item))
        if (list.length > 0 && mapped.length === 0) {
            throw new Error('包裹列表缺少发货时间等必要字段')
        }
        rows.value = mapped
    } catch (err) {
        rows.value = []
        loadError.value = errorText(err, '包裹列表加载失败，当前没有可用的包裹接口')
        ElMessage.error(loadError.value)
    } finally {
        loading.value = false
    }
}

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
        const range = query.shipTimeRange
        if (range?.[0] && range?.[1]) {
            if (!r.shipTime || r.shipTime < range[0] || r.shipTime > range[1]) return false
        }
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

async function handleDirectionChange() {
    page.value = 1
    await loadPackages()
}

async function handleQuery() {
    page.value = 1
    await loadPackages()
}

async function handleReset() {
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
    await loadPackages()
}

async function markHandled(row: PackageRecord) {
    try {
        await apiRequest({
            url: PACKAGE_HANDLE_PATH,
            method: 'POST',
            data: { package_id: row.id, id: row.id },
        })
        await loadPackages()
        ElMessage.success(`包裹 ${row.expressNo || row.orderNo} 已标记为已处理`)
    } catch (err) {
        ElMessage.error(errorText(err, '标记已处理失败，当前没有可用的包裹处理接口'))
    }
}

async function handleBatchProcess() {
    if (selectedRows.value.length === 0) {
        ElMessage.warning('请先选择要处理的包裹')
        return
    }
    try {
        await apiRequest({
            url: PACKAGE_HANDLE_PATH,
            method: 'POST',
            data: { package_ids: selectedRows.value.map(r => r.id) },
        })
        await loadPackages()
        ElMessage.success(`已批量处理 ${selectedRows.value.length} 条包裹记录`)
    } catch (err) {
        ElMessage.error(errorText(err, '批量处理失败，当前没有可用的包裹处理接口'))
    }
}

async function confirmExport() {
    try {
        const range = query.shipTimeRange
        await apiRequest({
            url: PACKAGE_EXPORT_PATH,
            method: 'POST',
            data: {
                character: activeDirection.value === '退货包裹' ? 2 : 1,
                start_date: range?.[0] || '',
                end_date: range?.[1] || '',
                package_status: query.packageStatus === '全部' ? '' : query.packageStatus,
                process_status: query.handleStatus === '全部' ? '' : query.handleStatus,
                refund_status: query.refundStatus === '全部' ? '' : query.refundStatus,
            },
        })
        exportDialogVisible.value = false
        ElMessage.success('已生成运单报表')
    } catch (err) {
        ElMessage.error(errorText(err, '运单报表生成失败，当前没有可用的包裹导出接口'))
    }
}

onMounted(() => {
    void loadActivityOptions()
    void loadPackages()
})
</script>

<style scoped>
.dtt-page { padding: 14px 16px; display: flex; flex-direction: column; gap: 12px; }
.load-error { margin: 0; }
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
