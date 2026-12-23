<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="top-nav-row">
                <div class="brand-title">打单平台</div>
                <el-tabs v-model="topTab" class="top-nav-tabs">
                    <el-tab-pane label="订单打印" name="print" />
                    <el-tab-pane label="快递模板设置" name="template" />
                    <el-tab-pane label="电子面单账号设置" name="account" />
                </el-tabs>
                <div class="shop-tag">赢在运气</div>
            </div>

            <template v-if="topTab === 'print'">
                <div class="alert-stack">
                    <el-alert v-if="!accountBound" type="warning" show-icon :closable="false">
                        <template #title>
                            您还未绑定电子面单账号，请绑定电子面单账号
                            <el-button link type="primary" @click="topTab = 'account'">去设置</el-button>
                        </template>
                    </el-alert>
                    <el-alert v-if="!templateConfigured" type="warning" show-icon :closable="false">
                        <template #title>
                            您还未设置快递模板，打印快递单功能暂时不可用
                            <el-button link type="primary" @click="topTab = 'template'">去设置</el-button>
                        </template>
                    </el-alert>
                    <el-alert type="info" show-icon :closable="false">
                        <template #title>
                            您还未开启/下载拼多多打印组件，请打开后重试
                            <el-button link type="primary" @click="ElMessage.info('已触发打印组件安装包下载指引')">还没下载？点击去下载</el-button>
                            <span class="sep">|</span>
                            无法识别到拼多多打印组件如何解决?
                            <el-button link type="primary" @click="tutorialVisible = true">查看教程</el-button>
                        </template>
                    </el-alert>
                </div>

                <el-form :model="query" inline label-width="76px" class="filter-form">
                    <el-form-item label="活动名称">
                        <el-input v-model="query.activityTitle" placeholder="请输入搜索活动名称" clearable style="width: 190px" />
                    </el-form-item>
                    <el-form-item label="打印状态">
                        <el-select v-model="query.printStatus" style="width: 130px">
                            <el-option label="全部" value="" />
                            <el-option label="未打印" value="未打印" />
                            <el-option label="已打印" value="已打印" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="发货状态">
                        <el-select v-model="query.shipStatus" style="width: 130px">
                            <el-option label="全部" value="" />
                            <el-option label="未发货" value="未发货" />
                            <el-option label="已发货" value="已发货" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="选择时间">
                        <el-date-picker
                            v-model="query.dateRange"
                            type="daterange"
                            range-separator="-"
                            start-placeholder="请选择日期"
                            end-placeholder="请选择日期"
                            value-format="YYYY-MM-DD"
                            style="width: 240px"
                        />
                        <el-select v-model="query.quickDays" style="width: 110px; margin-left: 8px">
                            <el-option label="最近3天" value="3" />
                            <el-option label="最近7天" value="7" />
                            <el-option label="最近30天" value="30" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="订单类型">
                        <el-select v-model="query.orderType" style="width: 130px">
                            <el-option label="全部订单" value="" />
                            <el-option label="普通订单" value="普通订单" />
                            <el-option label="帮卖订单" value="帮卖订单" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="订单状态">
                        <el-select v-model="query.orderStatus" style="width: 130px">
                            <el-option label="全部" value="" />
                            <el-option label="未取消" value="未取消" />
                            <el-option label="已取消" value="已取消" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="微信昵称">
                        <el-input v-model="query.nickname" placeholder="请输入微信昵称" clearable style="width: 150px" />
                    </el-form-item>
                    <el-form-item label="姓名">
                        <el-input v-model="query.receiverName" placeholder="请输入姓名" clearable style="width: 140px" />
                    </el-form-item>
                    <el-form-item label="手机号">
                        <el-input v-model="query.receiverPhone" placeholder="请输入手机号" clearable style="width: 150px" />
                    </el-form-item>
                    <el-form-item label="售后状态">
                        <el-select v-model="query.aftersaleStatus" placeholder="请选择" style="width: 130px">
                            <el-option label="全部" value="" />
                            <el-option label="未售后" value="未售后" />
                            <el-option label="售后中" value="售后中" />
                            <el-option label="已退款" value="已退款" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="省份">
                        <el-select v-model="query.province" placeholder="请选择" clearable style="width: 130px">
                            <el-option label="江苏省" value="江苏省" />
                            <el-option label="浙江省" value="浙江省" />
                            <el-option label="上海市" value="上海市" />
                            <el-option label="广东省" value="广东省" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="订单备注">
                        <el-input v-model="query.remark" placeholder="请输入订单备注" clearable style="width: 150px" />
                    </el-form-item>
                    <el-form-item label="快递单号">
                        <el-input v-model="query.expressNo" placeholder="请输入快递单号" clearable style="width: 160px" />
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="handleSearch">查 询</el-button>
                        <el-button @click="handleReset">重 置</el-button>
                    </el-form-item>
                </el-form>

                <div class="sub-toolbar">
                    <el-radio-group v-model="printMode" size="default">
                        <el-radio-button label="order">按订单打印</el-radio-button>
                        <el-radio-button label="goods">按商品打印</el-radio-button>
                    </el-radio-group>
                    <div class="sub-toolbar-right">
                        <span class="toolbar-label">订单排序</span>
                        <el-select v-model="sortBy" style="width: 150px">
                            <el-option label="按下单时间排序" value="time" />
                            <el-option label="按商品名称排序" value="goods" />
                        </el-select>
                        <el-checkbox v-model="mergePrint" style="margin-left: 12px">合并打印</el-checkbox>
                        <el-checkbox v-model="onlyMergeable">仅展示可合并订单</el-checkbox>
                    </div>
                </div>

                <el-table :data="pagedRows" border stripe @selection-change="onSelectionChange">
                    <el-table-column type="selection" width="46" />
                    <el-table-column label="收件信息" min-width="210">
                        <template #default="{ row }">
                            <div class="cell-strong">{{ row.receiverName }} {{ row.receiverPhone }}</div>
                            <div class="cell-sub">{{ row.address }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="activityTitle" label="活动名称" min-width="150" />
                    <el-table-column prop="groupInfo" label="团信息" min-width="120" />
                    <el-table-column label="商品信息" min-width="200">
                        <template #default="{ row }">
                            <div>{{ row.goodsName }}</div>
                            <div class="cell-sub">{{ row.skuName }} × {{ row.quantity }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column label="订单金额" width="100">
                        <template #default="{ row }">¥{{ row.amount.toFixed(2) }}</template>
                    </el-table-column>
                    <el-table-column prop="orderTime" label="下单时间" width="165" />
                    <el-table-column label="备注" min-width="110">
                        <template #default="{ row }">{{ row.remark || '--' }}</template>
                    </el-table-column>
                    <el-table-column label="操作" width="130" fixed="right">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="printSingle(row)">打印面单</el-button>
                            <el-button link type="info" @click="openDetail(row)">详情</el-button>
                        </template>
                    </el-table-column>
                </el-table>

                <div class="bottom-print-bar">
                    <div class="left-info">
                        <span>已选择 <b>{{ selectedRows.length }}</b> 单</span>
                        <el-select v-model="selectedTemplate" placeholder="选择打印模板" style="width: 200px; margin-left: 16px">
                            <el-option v-for="tpl in templates" :key="tpl.id" :label="tpl.name" :value="tpl.id" />
                        </el-select>
                        <el-button type="primary" style="margin-left: 12px" @click="printBatch">打印快递单</el-button>
                    </div>
                    <div class="pager-box">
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
            </template>

            <template v-else-if="topTab === 'template'">
                <div class="config-panel">
                    <div class="config-header">
                        <span>快递模板设置</span>
                        <el-button type="primary" @click="addTemplate">新增快递模板</el-button>
                    </div>
                    <el-table :data="templates" border>
                        <el-table-column prop="name" label="模板名称" />
                        <el-table-column prop="company" label="快递公司" width="140" />
                        <el-table-column prop="size" label="面单尺寸" width="140" />
                        <el-table-column prop="sender" label="寄件人信息" />
                        <el-table-column label="状态" width="100">
                            <template #default="{ row }">
                                <el-tag :type="row.enabled ? 'success' : 'info'">{{ row.enabled ? '已启用' : '未启用' }}</el-tag>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
            </template>

            <template v-else>
                <div class="config-panel">
                    <div class="config-header">
                        <span>电子面单账号设置</span>
                        <el-button type="primary" @click="bindAccount">绑定电子面单账号</el-button>
                    </div>
                    <el-table :data="accounts" border>
                        <el-table-column prop="company" label="快递公司" width="150" />
                        <el-table-column prop="siteName" label="合作网点" />
                        <el-table-column prop="balance" label="剩余单号数" width="120" />
                        <el-table-column prop="status" label="状态" width="120" />
                    </el-table>
                </div>
            </template>
        </div>

        <el-dialog v-model="tutorialVisible" title="无法识别到打印组件排查教程" width="520px">
            <ol class="tutorial-list">
                <li>确认已安装并启动本地打印组件客户端，任务栏图标显示在线。</li>
                <li>检查浏览器未拦截本地 127.0.0.1 打印端口连接。</li>
                <li>重启打印组件后点击页面「查 询」刷新连接状态。</li>
            </ol>
            <template #footer>
                <el-button type="primary" @click="tutorialVisible = false">我知道了</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="detailVisible" title="待打印订单详情" width="520px">
            <el-descriptions v-if="activeRow" :column="1" border>
                <el-descriptions-item label="订单号">{{ activeRow.orderNo }}</el-descriptions-item>
                <el-descriptions-item label="活动名称">{{ activeRow.activityTitle }}</el-descriptions-item>
                <el-descriptions-item label="收件人">{{ activeRow.receiverName }}（{{ activeRow.receiverPhone }}）</el-descriptions-item>
                <el-descriptions-item label="收货地址">{{ activeRow.address }}</el-descriptions-item>
                <el-descriptions-item label="商品信息">{{ activeRow.goodsName }} / {{ activeRow.skuName }} × {{ activeRow.quantity }}</el-descriptions-item>
                <el-descriptions-item label="打印 / 发货状态">{{ activeRow.printStatus }} / {{ activeRow.shipStatus }}</el-descriptions-item>
                <el-descriptions-item label="快递单号">{{ activeRow.expressNo || '未生成' }}</el-descriptions-item>
            </el-descriptions>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { defaultPrintOrders, type PrintOrderItem } from '@/api/dtt/logisticsSupply'

const topTab = ref<'print' | 'template' | 'account'>('print')
const accountBound = ref(false)
const templateConfigured = ref(false)
const tutorialVisible = ref(false)
const detailVisible = ref(false)
const activeRow = ref<PrintOrderItem | null>(null)

const rows = ref<PrintOrderItem[]>(defaultPrintOrders.map(item => ({ ...item })))
const selectedRows = ref<PrintOrderItem[]>([])
const printMode = ref<'order' | 'goods'>('order')
const sortBy = ref<'time' | 'goods'>('time')
const mergePrint = ref(false)
const onlyMergeable = ref(false)
const selectedTemplate = ref('tpl-sf')
const page = ref(1)
const pageSize = ref(20)

const templates = ref([
    { id: 'tpl-sf', name: '顺丰标快一联单（76×130）', company: '顺丰速运', size: '76×130mm', sender: '赢在运气 138****0001 江苏南通', enabled: true },
    { id: 'tpl-zt', name: '中通标准电子面单（76×130）', company: '中通快递', size: '76×130mm', sender: '赢在运气 138****0001 江苏南通', enabled: true }
])

const accounts = ref([
    { company: '顺丰速运', siteName: '南通崇川营业部', balance: 1200, status: '待授权绑定' }
])

const query = reactive({
    activityTitle: '',
    printStatus: '未打印',
    shipStatus: '未发货',
    dateRange: [] as string[],
    quickDays: '3',
    orderType: '',
    orderStatus: '未取消',
    nickname: '',
    receiverName: '',
    receiverPhone: '',
    aftersaleStatus: '未售后',
    province: '',
    remark: '',
    expressNo: ''
})

const filteredRows = computed(() => {
    let list = rows.value.filter(r => {
        if (query.activityTitle && !r.activityTitle.includes(query.activityTitle.trim())) return false
        if (query.printStatus && r.printStatus !== query.printStatus) return false
        if (query.shipStatus && r.shipStatus !== query.shipStatus) return false
        if (query.orderType && r.orderType !== query.orderType) return false
        if (query.orderStatus && r.orderStatus !== query.orderStatus) return false
        if (query.nickname && !r.nickname.includes(query.nickname.trim())) return false
        if (query.receiverName && !r.receiverName.includes(query.receiverName.trim())) return false
        if (query.receiverPhone && !r.receiverPhone.includes(query.receiverPhone.trim())) return false
        if (query.aftersaleStatus && r.aftersaleStatus !== query.aftersaleStatus) return false
        if (query.province && r.province !== query.province) return false
        if (query.remark && !r.remark.includes(query.remark.trim())) return false
        if (query.expressNo && !r.expressNo.includes(query.expressNo.trim())) return false
        if (onlyMergeable.value && !r.mergeable) return false
        return true
    })
    if (sortBy.value === 'goods') {
        list = [...list].sort((a, b) => a.goodsName.localeCompare(b.goodsName, 'zh-CN'))
    } else {
        list = [...list].sort((a, b) => b.orderTime.localeCompare(a.orderTime))
    }
    return list
})

const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredRows.value.slice(start, start + pageSize.value)
})

function onSelectionChange(val: PrintOrderItem[]) {
    selectedRows.value = val
}

function handleSearch() {
    page.value = 1
}

function handleReset() {
    query.activityTitle = ''
    query.printStatus = '未打印'
    query.shipStatus = '未发货'
    query.dateRange = []
    query.quickDays = '3'
    query.orderType = ''
    query.orderStatus = '未取消'
    query.nickname = ''
    query.receiverName = ''
    query.receiverPhone = ''
    query.aftersaleStatus = '未售后'
    query.province = ''
    query.remark = ''
    query.expressNo = ''
    onlyMergeable.value = false
    page.value = 1
}

function printSingle(row: PrintOrderItem) {
    row.printStatus = '已打印'
    row.shipStatus = '已发货'
    if (!row.expressNo) {
        row.expressNo = `SF${Date.now().toString().slice(-10)}`
    }
    ElMessage.success(`已为订单 ${row.orderNo} 生成并发送电子面单 ${row.expressNo}`)
}

function printBatch() {
    if (!selectedRows.value.length) {
        ElMessage.warning('请先勾选需要打印快递单的订单')
        return
    }
    selectedRows.value.forEach(row => {
        row.printStatus = '已打印'
        row.shipStatus = '已发货'
        if (!row.expressNo) {
            row.expressNo = `SF${Math.floor(1000000000 + Math.random() * 8999999999)}`
        }
    })
    ElMessage.success(`已提交 ${selectedRows.value.length} 单打印任务`)
}

function openDetail(row: PrintOrderItem) {
    activeRow.value = row
    detailVisible.value = true
}

function addTemplate() {
    templateConfigured.value = true
    templates.value.push({
        id: `tpl-${Date.now()}`,
        name: '圆通电子面单（76×130）',
        company: '圆通速递',
        size: '76×130mm',
        sender: '赢在运气 138****0001 江苏南通',
        enabled: true
    })
    ElMessage.success('已新增快递模板并启用')
}

function bindAccount() {
    accountBound.value = true
    accounts.value[0].status = '已绑定'
    ElMessage.success('电子面单账号已绑定生效')
}
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.top-nav-row { display: flex; align-items: center; gap: 24px; border-bottom: 1px solid #ebeef5; margin-bottom: 14px; }
.brand-title { font-size: 16px; font-weight: 600; color: #303133; padding-bottom: 10px; }
.top-nav-tabs { flex: 1; }
.top-nav-tabs :deep(.el-tabs__header) { margin: 0; }
.shop-tag { font-size: 13px; color: #606266; padding-bottom: 10px; }
.alert-stack { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
.sep { margin: 0 8px; color: #dcdfe6; }
.filter-form { background: #fafafa; padding: 14px 12px 2px; border-radius: 4px; margin-bottom: 14px; }
.sub-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 10px; }
.sub-toolbar-right { display: flex; align-items: center; }
.toolbar-label { font-size: 13px; color: #606266; margin-right: 8px; }
.cell-strong { font-weight: 500; color: #303133; }
.cell-sub { font-size: 12px; color: #909399; margin-top: 2px; }
.bottom-print-bar { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; padding-top: 12px; border-top: 1px solid #ebeef5; flex-wrap: wrap; gap: 12px; }
.left-info { display: flex; align-items: center; font-size: 13px; color: #303133; }
.pager-box { display: flex; align-items: center; gap: 12px; }
.total-text { font-size: 13px; color: #606266; }
.config-panel { padding-top: 8px; }
.config-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; font-weight: 600; }
.tutorial-list { padding-left: 18px; line-height: 1.9; color: #606266; }
</style>
