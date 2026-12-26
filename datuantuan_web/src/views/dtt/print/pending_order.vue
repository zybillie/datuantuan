<template>
    <div class="print-standalone">
        <header class="print-header">
            <div class="print-brand" @click="router.push('/groups')">
                <span class="brand-badge">团</span>
                <span class="brand-name">大团团</span>
                <span class="brand-sub">打单平台</span>
            </div>
            <div class="print-header-right">
                <nav class="print-nav">
                    <button
                        type="button"
                        class="nav-item"
                        :class="{ active: topTab === 'print' }"
                        @click="topTab = 'print'"
                    >
                        订单打印
                    </button>
                    <span class="nav-sep">|</span>
                    <button
                        type="button"
                        class="nav-item"
                        :class="{ active: topTab === 'template' }"
                        @click="topTab = 'template'"
                    >
                        快递模板设置
                    </button>
                    <span class="nav-sep">|</span>
                    <button
                        type="button"
                        class="nav-item"
                        :class="{ active: topTab === 'account' }"
                        @click="topTab = 'account'"
                    >
                        电子面单账号设置
                    </button>
                </nav>
                <div class="shop-user">
                    <el-avatar :size="24" style="background: rgba(255,255,255,0.28); color: #fff; font-size: 12px">{{ shopInitial }}</el-avatar>
                    <span>{{ shopName || '未登录' }}</span>
                </div>
            </div>
        </header>

        <div class="print-body">
            <template v-if="topTab === 'print'">
                <div class="warning-box">
                    <div v-if="!accountBound" class="warn-line">
                        <el-icon color="#e6a23c"><WarningFilled /></el-icon>
                        <span>您还未绑定电子面单账号，请绑定电子面单账号</span>
                        <button type="button" class="warn-link" @click="topTab = 'account'">去设置</button>
                    </div>
                    <div v-if="!templateConfigured" class="warn-line">
                        <el-icon color="#e6a23c"><WarningFilled /></el-icon>
                        <span>您还未设置快递模板，打印快递单功能暂时不可用</span>
                        <button type="button" class="warn-link" @click="topTab = 'template'">去设置</button>
                    </div>
                    <div class="warn-line">
                        <el-icon color="#e6a23c"><WarningFilled /></el-icon>
                        <span>您还未开启/下载大团团打印组件，请打开后重试</span>
                        <button type="button" class="warn-link" @click="ElMessage.info('请先安装并运行大团团打印组件，然后按F5刷新页面')">
                            还没下载？点击去下载
                        </button>
                    </div>
                    <div class="warn-line">
                        <el-icon color="#e6a23c"><WarningFilled /></el-icon>
                        <span>无法识别到大团团打印组件</span>
                        <button type="button" class="warn-link" @click="tutorialVisible = true">如何解决？查看教程</button>
                    </div>
                </div>

                <div class="white-card filter-card">
                    <div class="filter-grid">
                        <div class="fg-item">
                            <label>活动名称</label>
                            <el-select v-model="query.activityTitle" filterable clearable placeholder="请输入搜索活动名称" style="width: 100%">
                                <el-option label="（店铺）我的好货" value="（店铺）我的好货" />
                            </el-select>
                        </div>
                        <div class="fg-item">
                            <label>打印状态</label>
                            <el-select v-model="query.printStatus" style="width: 100%">
                                <el-option label="全部" value="" />
                                <el-option label="未打印" value="未打印" />
                                <el-option label="已打印" value="已打印" />
                            </el-select>
                        </div>
                        <div class="fg-item">
                            <label>发货状态</label>
                            <el-select v-model="query.shipStatus" style="width: 100%">
                                <el-option label="全部" value="" />
                                <el-option label="未发货" value="未发货" />
                                <el-option label="已发货" value="已发货" />
                            </el-select>
                        </div>

                        <div class="fg-item fg-span-2">
                            <label>选择时间</label>
                            <div class="time-row">
                                <el-date-picker
                                    v-model="query.startTime"
                                    type="datetime"
                                    value-format="YYYY-MM-DD HH:mm:ss"
                                    style="flex: 1"
                                />
                                <span class="time-dash">-</span>
                                <el-date-picker
                                    v-model="query.endTime"
                                    type="datetime"
                                    value-format="YYYY-MM-DD HH:mm:ss"
                                    style="flex: 1"
                                />
                                <el-select v-model="query.timePreset" style="width: 150px">
                                    <el-option label="最近3天" value="最近3天" />
                                    <el-option label="最近7天" value="最近7天" />
                                    <el-option label="最近30天" value="最近30天" />
                                </el-select>
                            </div>
                        </div>
                        <div class="fg-item">
                            <label>订单类型</label>
                            <el-select v-model="query.orderType" style="width: 100%">
                                <el-option label="全部订单" value="全部订单" />
                                <el-option label="普通订单" value="普通订单" />
                                <el-option label="帮卖订单" value="帮卖订单" />
                            </el-select>
                        </div>

                        <div class="fg-item">
                            <label>订单状态</label>
                            <el-select v-model="query.orderStatus" style="width: 100%">
                                <el-option label="全部" value="" />
                                <el-option label="未取消" value="未取消" />
                                <el-option label="已取消" value="已取消" />
                            </el-select>
                        </div>
                        <div class="fg-item">
                            <label>微信昵称</label>
                            <el-input v-model="query.nickname" placeholder="请输入" clearable />
                        </div>
                        <div class="fg-item">
                            <label>姓名</label>
                            <el-input v-model="query.receiverName" placeholder="请输入" clearable />
                        </div>

                        <div class="fg-item">
                            <label>手机号</label>
                            <el-input v-model="query.phone" placeholder="请输入" clearable />
                        </div>
                        <div class="fg-item">
                            <label>售后状态</label>
                            <el-select v-model="query.aftersaleStatus" style="width: 100%">
                                <el-option label="全部" value="" />
                                <el-option label="未售后" value="未售后" />
                                <el-option label="售后中" value="售后中" />
                            </el-select>
                        </div>
                        <div class="fg-item">
                            <label>省份</label>
                            <el-select v-model="query.province" placeholder="请选择" clearable style="width: 100%">
                                <el-option v-for="p in provinces" :key="p" :label="p" :value="p" />
                            </el-select>
                        </div>

                        <div class="fg-item">
                            <label>订单备注</label>
                            <el-select v-model="query.remarkType" placeholder="请选择" clearable style="width: 100%">
                                <el-option label="有备注" value="有备注" />
                                <el-option label="无备注" value="无备注" />
                            </el-select>
                        </div>
                        <div class="fg-item">
                            <label>快递单号</label>
                            <el-input v-model="query.expressNo" placeholder="请输入" clearable />
                        </div>
                        <div class="fg-item fg-btns">
                            <el-button type="primary" @click="page = 1">查 询</el-button>
                            <el-button @click="handleReset">重 置</el-button>
                        </div>
                    </div>
                </div>

                <div class="white-card table-card">
                    <div class="toolbar-top">
                        <div class="mode-group">
                            <button
                                type="button"
                                class="mode-btn"
                                :class="{ active: printMode === 'order' }"
                                @click="printMode = 'order'"
                            >
                                按订单打印
                            </button>
                            <button
                                type="button"
                                class="mode-btn"
                                :class="{ active: printMode === 'goods' }"
                                @click="printMode = 'goods'"
                            >
                                按商品打印
                            </button>
                            <el-icon class="help-ico" color="#909399"><QuestionFilled /></el-icon>
                        </div>
                        <div class="sort-wrap">
                            <span class="sort-label">订单排序</span>
                            <el-select v-model="sortBy" style="width: 160px">
                                <el-option label="按下单时间排序" value="time" />
                                <el-option label="按商品名称排序" value="goods" />
                            </el-select>
                        </div>
                    </div>

                    <div class="toolbar-sub">
                        <el-checkbox v-model="mergePrint">合并打印</el-checkbox>
                        <el-icon class="help-ico" color="#909399"><QuestionFilled /></el-icon>
                        <el-checkbox v-model="onlyMergeable" style="margin-left: 16px">仅展示可合并订单</el-checkbox>
                    </div>

                    <el-table :data="pagedRows" border empty-text="暂无数据" @selection-change="onSelectionChange">
                        <el-table-column type="selection" width="44" />
                        <el-table-column label="收件信息" min-width="200">
                            <template #default="{ row }">
                                <div>{{ row.receiverName }} {{ row.receiverPhone }}</div>
                                <div class="cell-sub">{{ row.address }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column prop="activityTitle" label="活动名称" min-width="150" />
                        <el-table-column prop="groupInfo" label="团信息" min-width="110" />
                        <el-table-column label="商品信息" min-width="180">
                            <template #default="{ row }">
                                <div>{{ row.goodsName }}</div>
                                <div class="cell-sub">{{ row.skuName }} × {{ row.quantity }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column label="订单金额" width="95">
                            <template #default="{ row }">¥{{ row.amount.toFixed(2) }}</template>
                        </el-table-column>
                        <el-table-column prop="orderTime" label="下单时间" width="160" />
                        <el-table-column prop="remark" label="备注" min-width="100" />
                        <el-table-column label="操作" width="95" fixed="right">
                            <template #default="{ row }">
                                <el-button link type="primary" @click="handlePrintSingle(row)">打印</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
            </template>

            <template v-else-if="topTab === 'template'">
                <div class="white-card">
                    <div class="sub-head">
                        <span class="sub-title">快递模板设置</span>
                        <el-button type="primary" @click="ElMessage.error('快递模板保存接口尚未接通，未保存')">新增快递模板</el-button>
                    </div>
                    <el-table :data="templateList" border empty-text="暂无快递模板">
                        <el-table-column prop="name" label="模板名称" min-width="180" />
                        <el-table-column prop="company" label="快递公司" width="140" />
                        <el-table-column prop="size" label="面单规格" width="140" />
                        <el-table-column prop="status" label="状态" width="100" />
                    </el-table>
                </div>
            </template>

            <template v-else>
                <div class="white-card">
                    <div class="sub-head">
                        <span class="sub-title">电子面单账号设置</span>
                        <el-button type="primary" @click="ElMessage.error('电子面单账号绑定接口尚未接通，未保存')">绑定面单账号</el-button>
                    </div>
                    <el-table :data="accountList" border empty-text="暂未绑定电子面单账号">
                        <el-table-column prop="company" label="快递公司" width="140" />
                        <el-table-column prop="branch" label="网点名称" min-width="180" />
                        <el-table-column prop="balance" label="剩余单号" width="120" />
                        <el-table-column prop="status" label="状态" width="100" />
                    </el-table>
                </div>
            </template>
        </div>

        <footer v-if="topTab === 'print'" class="print-footer">
            <div class="footer-left">已选择{{ selectedRows.length }}单</div>
            <div class="footer-right">
                <span class="tpl-label">选择打印模板</span>
                <el-select v-model="selectedTemplate" placeholder="请选择" style="width: 170px">
                    <el-option v-for="t in templateList" :key="t.name" :label="t.name" :value="t.name" />
                </el-select>
                <el-button type="primary" @click="handleBatchPrint">打印快递单</el-button>
            </div>
        </footer>

        <el-dialog v-model="tutorialVisible" title="打印组件排查指引" width="460px">
            <p style="line-height: 1.8; color: #606266">
                您还未安装或运行大团团打印组件，请先安装或者运行，然后按F5刷新页面。
            </p>
            <template #footer>
                <el-button type="primary" @click="tutorialVisible = false">知道了</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { QuestionFilled, WarningFilled } from '@element-plus/icons-vue'
import { type PrintOrderItem } from '@/api/dtt/logisticsSupply'
import { fetchOrders, type OrderRecord } from '@/api/dtt/orders'
import { fetchCurrentUser } from '@/api/dtt/request'
import { chinaDateTimeRangeDaysAgo } from '@/utils/dttFormat'

const router = useRouter()
const topTab = ref<'print' | 'template' | 'account'>('print')
const accountBound = ref(false)
const templateConfigured = ref(false)
const shopName = ref('')
const shopInitial = computed(() => (shopName.value ? shopName.value.slice(0, 1) : '团'))
const tutorialVisible = ref(false)
const printMode = ref<'order' | 'goods'>('order')
const sortBy = ref('time')
const mergePrint = ref(false)
const onlyMergeable = ref(false)
const selectedTemplate = ref('')
const page = ref(1)

const provinces = ['北京市', '上海市', '江苏省', '浙江省', '广东省', '山东省', '四川省']
const rows = ref<PrintOrderItem[]>([])

function mapOrderToPrintRow(order: OrderRecord): PrintOrderItem {
    const shipped = order.orderStatus === '已发货' || order.orderStatus === '已完成'
    return {
        id: order.id,
        orderNo: order.orderNo,
        activityTitle: order.activityTitle,
        groupInfo: `${order.followNo} ${order.nickname}`.trim(),
        receiverName: order.receiverName,
        receiverPhone: order.receiverPhone,
        province: '',
        address: order.address,
        nickname: order.nickname,
        goodsName: order.goodsName,
        skuName: order.skuName,
        quantity: order.quantity,
        amount: order.amount,
        orderTime: order.orderTime,
        printStatus: '未打印',
        shipStatus: shipped ? '已发货' : '未发货',
        orderType: order.orderType === '帮卖团购' ? '帮卖订单' : '普通订单',
        orderStatus: order.orderStatus === '已取消' ? '已取消' : '未取消',
        aftersaleStatus: order.aftersaleStatus === '已退款' ? '已退款' : order.aftersaleStatus === '待退款' ? '售后中' : '未售后',
        expressNo: order.expressNo || '',
        remark: order.remark || '',
        mergeable: false,
    }
}

async function loadPendingOrders() {
    try {
        const res = await fetchOrders()
        rows.value = (res.data || []).map(mapOrderToPrintRow)
    } catch (err: any) {
        rows.value = []
        ElMessage.error(err?.message || '加载待打印订单失败')
    }
}
const selectedRows = ref<PrintOrderItem[]>([])

const templateList = ref<Array<{ name: string; company: string; size: string; status: string }>>([])
const accountList = ref<Array<{ company: string; branch: string; balance: number; status: string }>>([])

const query = reactive({
    activityTitle: '',
    printStatus: '未打印',
    shipStatus: '未发货',
    startTime: chinaDateTimeRangeDaysAgo(2)[0],
    endTime: chinaDateTimeRangeDaysAgo(2)[1],
    timePreset: '最近3天',
    orderType: '全部订单',
    orderStatus: '未取消',
    nickname: '',
    receiverName: '',
    phone: '',
    aftersaleStatus: '未售后',
    province: '',
    remarkType: '',
    expressNo: ''
})

const pagedRows = computed(() =>
    rows.value.filter(r => {
        if (query.activityTitle && !r.activityTitle.includes(query.activityTitle)) return false
        if (query.printStatus && r.printStatus !== query.printStatus) return false
        if (query.shipStatus && r.shipStatus !== query.shipStatus) return false
        if (query.orderStatus && r.orderStatus !== query.orderStatus) return false
        if (query.nickname && !r.nickname.includes(query.nickname.trim())) return false
        if (query.receiverName && !r.receiverName.includes(query.receiverName.trim())) return false
        if (query.phone && !r.receiverPhone.includes(query.phone.trim())) return false
        if (query.aftersaleStatus && r.aftersaleStatus !== query.aftersaleStatus) return false
        if (query.province && r.province !== query.province) return false
        if (query.expressNo && !r.expressNo.includes(query.expressNo.trim())) return false
        return true
    })
)

function onSelectionChange(val: PrintOrderItem[]) {
    selectedRows.value = val
}

function handleReset() {
    query.activityTitle = ''
    query.printStatus = '未打印'
    query.shipStatus = '未发货'
    query.orderType = '全部订单'
    query.orderStatus = '未取消'
    query.nickname = ''
    query.receiverName = ''
    query.phone = ''
    query.aftersaleStatus = '未售后'
    query.province = ''
    query.remarkType = ''
    query.expressNo = ''
    const [startTime, endTime] = chinaDateTimeRangeDaysAgo(2)
    query.startTime = startTime
    query.endTime = endTime
    query.timePreset = '最近3天'
}

function handlePrintSingle(_row: PrintOrderItem) {
    ElMessage.warning('您还未安装或运行大团团打印组件，请先安装或者运行，然后按F5刷新页面')
}

function handleBatchPrint() {
    ElMessage.warning('您还未安装或运行大团团打印组件，请先安装或者运行，然后按F5刷新页面')
}

onMounted(async () => {
    void loadPendingOrders()
    try {
        const me = await fetchCurrentUser()
        shopName.value = String(me?.shopName || me?.shop_name || me?.nickname || '')
    } catch (err: any) {
        shopName.value = ''
        ElMessage.error(err?.message || '加载店铺信息失败')
    }
})
</script>

<style scoped>
.print-standalone { min-height: 100vh; background: #f5f6f8; padding-bottom: 72px; }
.print-header {
    height: 52px;
    background: var(--el-color-primary);
    color: #fff;
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.print-brand { display: flex; align-items: center; gap: 8px; cursor: pointer; }
.brand-badge {
    width: 24px;
    height: 24px;
    border-radius: 6px;
    background: #fff;
    color: var(--el-color-primary);
    font-weight: 700;
    font-size: 13px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}
.brand-name { font-size: 17px; font-weight: 700; }
.brand-sub { font-size: 14px; opacity: 0.92; margin-left: 2px; }
.print-header-right { display: flex; align-items: center; gap: 24px; }
.print-nav { display: flex; align-items: center; gap: 10px; }
.nav-item {
    background: transparent;
    border: none;
    color: rgba(255, 255, 255, 0.85);
    font-size: 13px;
    cursor: pointer;
    padding: 4px 2px;
}
.nav-item.active { color: #fff; font-weight: 600; }
.nav-sep { color: rgba(255, 255, 255, 0.45); font-size: 12px; }
.shop-user { display: flex; align-items: center; gap: 8px; font-size: 13px; }
.print-body { padding: 14px 16px; display: flex; flex-direction: column; gap: 12px; }
.warning-box {
    background: #fffbe6;
    border: 1px solid #ffe58f;
    border-radius: 4px;
    padding: 10px 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
}
.warn-line { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #303133; }
.warn-link {
    border: none;
    background: transparent;
    color: var(--el-color-primary);
    font-size: 13px;
    cursor: pointer;
    padding: 0 4px;
}
.white-card { background: #fff; border-radius: 4px; padding: 16px 20px; }
.filter-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px 24px; }
.fg-item { display: flex; align-items: center; gap: 10px; }
.fg-item label { width: 68px; text-align: right; font-size: 13px; color: #303133; flex-shrink: 0; }
.fg-span-2 { grid-column: span 2; }
.time-row { display: flex; align-items: center; gap: 6px; width: 100%; }
.time-dash { color: #909399; }
.fg-btns { padding-left: 78px; }
.toolbar-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
.mode-group { display: inline-flex; align-items: center; }
.mode-btn {
    padding: 6px 14px;
    font-size: 13px;
    background: #fff;
    border: 1px solid #dcdfe6;
    color: #303133;
    cursor: pointer;
}
.mode-btn:first-child { border-radius: 3px 0 0 3px; }
.mode-btn:nth-child(2) { border-left: none; border-radius: 0 3px 3px 0; }
.mode-btn.active {
    color: var(--el-color-primary);
    border-color: var(--el-color-primary);
    background: var(--el-color-primary-light-9);
}
.help-ico { margin-left: 6px; font-size: 14px; }
.sort-wrap { display: flex; align-items: center; gap: 8px; }
.sort-label { font-size: 13px; color: #606266; }
.toolbar-sub { display: flex; align-items: center; margin-bottom: 12px; }
.cell-sub { font-size: 12px; color: #909399; margin-top: 2px; }
.sub-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.sub-title { font-size: 15px; font-weight: 600; color: #303133; }
.print-footer {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    height: 56px;
    background: #fff;
    border-top: 1px solid #ebeef5;
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 20;
}
.footer-left { font-size: 14px; color: #303133; }
.footer-right { display: flex; align-items: center; gap: 12px; }
.tpl-label { font-size: 13px; color: #303133; }
</style>
