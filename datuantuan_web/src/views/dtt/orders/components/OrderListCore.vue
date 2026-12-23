<template>
    <div class="dtt-page">
        <!-- 顶部公告提示（严格对齐 ktt-spec） -->
        <div class="dtt-card order-notice-stack">
            <el-alert v-if="channel !== 'mall'" type="info" :closable="false" show-icon>
                <template #title>
                    <span>「包裹中心」功能升级！追踪发货物流，处理异常运单更便捷！</span>
                    <el-button link type="primary" @click="router.push('/orders/package_center')">前往查看</el-button>
                </template>
            </el-alert>
            <el-alert type="warning" :closable="false" show-icon>
                <template #title>
                    <span>通知：用户真实手机号将改为“中间4位数字打码”的形式，同时新增“虚拟手机号”</span>
                    <el-button link type="primary" @click="showVirtualPhoneNotice">前往查看</el-button>
                </template>
            </el-alert>
        </div>

        <!-- 快速筛选 + 多维筛选表单 -->
        <div class="dtt-card">
            <div class="quick-filter-row">
                <span class="quick-label">快速筛选</span>
                <el-radio-group v-model="quickTab" size="small" @change="handleSearch">
                    <el-radio-button v-for="tab in quickTabs" :key="tab" :value="tab" :label="tab" />
                </el-radio-group>
            </div>

            <el-form :model="filters" inline class="dtt-filter-bar order-filter-form">
                <el-form-item v-if="channel !== 'mall'" label="活动类型">
                    <el-select v-model="filters.activitySource" placeholder="全部" style="width: 120px">
                        <el-option v-for="opt in activitySourceOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item v-if="channel !== 'mall'" label="供货团长">
                    <el-select v-model="filters.supplyOwner" placeholder="请选择供货团长" clearable style="width: 150px">
                        <el-option v-for="o in supplyOwnerOptions" :key="o" :label="o" :value="o" />
                    </el-select>
                </el-form-item>
                <el-form-item label="活动名称">
                    <el-input v-model="filters.activityTitle" placeholder="请输入搜索活动名称" clearable style="width: 180px" />
                </el-form-item>
                <el-form-item v-if="channel !== 'mall'" label="订单类型">
                    <el-select v-model="filters.orderType" placeholder="请选择订单类型" clearable style="width: 140px">
                        <el-option label="普通团购" value="普通团购" />
                        <el-option label="帮卖团购" value="帮卖团购" />
                        <el-option label="秒杀团购" value="秒杀团购" />
                        <el-option label="积分兑换" value="积分兑换" />
                    </el-select>
                </el-form-item>
                <el-form-item label="订单状态">
                    <el-select v-model="filters.orderStatus" placeholder="全部" style="width: 150px">
                        <el-option v-for="opt in orderStatusOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="发货时效">
                    <el-select v-model="filters.shipUrgency" placeholder="全部" style="width: 165px">
                        <el-option v-for="opt in shipUrgencyOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="物流类型">
                    <el-select v-model="filters.logisticsType" placeholder="全部" style="width: 130px">
                        <el-option v-for="opt in logisticsTypeOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="订单编号">
                    <el-input v-model="filters.orderNo" placeholder="请输入订单编号/跟团号" clearable style="width: 170px" />
                </el-form-item>
                <el-form-item label="商品">
                    <el-select v-model="filters.goodsName" placeholder="请选择商品" clearable filterable style="width: 160px">
                        <el-option v-for="g in goodsOptions" :key="g" :label="g" :value="g" />
                    </el-select>
                </el-form-item>
                <el-form-item label="自提点">
                    <el-select
                        v-model="filters.siteNames"
                        multiple
                        collapse-tags
                        placeholder="请选择自提点(最多20个）"
                        clearable
                        style="width: 210px"
                    >
                        <el-option v-for="s in siteOptions" :key="s" :label="s" :value="s" />
                    </el-select>
                </el-form-item>
                <el-form-item label="虚拟号状态">
                    <el-select v-model="filters.virtualPhoneStatus" placeholder="全部" style="width: 120px">
                        <el-option v-for="opt in virtualPhoneStatusOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="下单时间">
                    <el-select v-model="filters.timeRangePreset" placeholder="近3个月内" style="width: 150px">
                        <el-option v-for="opt in timeRangePresetOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item v-if="filters.timeRangePreset === '自定义选择时间'" label="选择日期">
                    <el-date-picker
                        v-model="filters.dateRange"
                        type="daterange"
                        range-separator="~"
                        start-placeholder="开始时间"
                        end-placeholder="结束时间"
                        value-format="YYYY-MM-DD"
                        style="width: 240px"
                    />
                </el-form-item>
                <el-form-item label="售后状态">
                    <el-select v-model="filters.aftersaleStatus" placeholder="全部" style="width: 135px">
                        <el-option v-for="opt in aftersaleStatusOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSearch">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 状态子 Tab + 工具栏 + 数据表格 -->
        <div class="dtt-card">
            <el-tabs v-model="subTab" class="order-sub-tabs" @tab-change="page = 1">
                <el-tab-pane label="全部" name="全部" />
                <el-tab-pane label="待退款" name="待退款" />
                <el-tab-pane label="已退款" name="已退款" />
                <el-tab-pane label="已取消" name="已取消" />
                <el-tab-pane label="备注" name="备注" />
            </el-tabs>

            <!-- 店铺订单汇总条 -->
            <div v-if="channel === 'mall'" class="mall-summary-bar">
                <span>有效订单：<b>{{ validOrderCount }}</b></span>
                <span>订单总金额：<b>￥{{ totalAmount.toFixed(2) }}</b></span>
                <span>退款金额：<b>￥{{ totalRefund.toFixed(2) }}</b></span>
            </div>

            <div class="dtt-toolbar">
                <div class="dtt-toolbar-left" style="flex-wrap: wrap; gap: 6px; display: flex;">
                    <el-button size="small" @click="router.push('/data/funds_home')">查看收入详情</el-button>
                    <el-button size="small" @click="openReportDialog">查看已经生成订单报表</el-button>
                    <el-button size="small" @click="handleBatchAction('打印电子面单')">打印电子面单</el-button>
                    <el-button size="small" @click="handleBatchAction('发送通知')">发送通知</el-button>
                    <el-button size="small" type="primary" plain @click="openBatchShipDialog('快递物流')">快递发货</el-button>
                    <el-button size="small" @click="openBatchShipDialog('其他物流')">其他物流发货</el-button>
                    <el-button size="small" @click="handleExport">批量导出订单</el-button>
                    <el-button size="small" @click="handleBatchAction('批量打印')">批量打印</el-button>
                    <el-button size="small" @click="openBatchRemarkDialog">批量备注</el-button>
                    <el-button size="small" @click="handleBatchAction('自动打单')">自动打单</el-button>
                    <el-button size="small" @click="handleApplyVirtualPhone">批量申请虚拟号</el-button>
                </div>
                <div class="dtt-toolbar-right">
                    <span class="selected-hint">已选 {{ selectedRows.length }} 单</span>
                </div>
            </div>

            <el-table
                v-loading="loading"
                :data="pagedList"
                border
                stripe
                style="width: 100%"
                @selection-change="(rows: OrderRecord[]) => (selectedRows = rows)"
            >
                <el-table-column type="selection" width="46" />
                <el-table-column :label="channel === 'mall' ? '店铺名称' : '活动标题'" min-width="170">
                    <template #default="{ row }">
                        <div class="cell-title">{{ channel === 'mall' ? row.shopName : row.activityTitle }}</div>
                        <div class="cell-sub">{{ row.orderNo }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="ownerName" label="所属团长" width="100" />
                <el-table-column label="跟团号/昵称" width="120">
                    <template #default="{ row }">
                        <div>{{ row.followNo }}</div>
                        <div class="cell-sub">{{ row.nickname }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="收件人信息" min-width="210">
                    <template #default="{ row }">
                        <div style="display: flex; align-items: center; gap: 4px; flex-wrap: wrap">
                            <span>{{ revealedRecv[row.id] ? row.receiverName : maskName(row.receiverName) }}</span>
                            <el-button link type="primary" size="small" @click="revealedRecv[row.id] = !revealedRecv[row.id]">
                                {{ revealedRecv[row.id] ? '隐藏' : '查看' }}
                            </el-button>
                            <el-tag type="success" size="small" effect="plain">虚拟号生效中</el-tag>
                        </div>
                        <div class="cell-sub">{{ row.virtualPhone || row.receiverPhone }}</div>
                        <div class="cell-sub">{{ row.siteName || row.address }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="170">
                    <template #default="{ row }">
                        <div>{{ row.goodsName }}</div>
                        <div class="cell-sub">{{ row.skuName }} × {{ row.quantity }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="订单金额" width="110">
                    <template #default="{ row }">
                        <div class="price-text">￥{{ row.amount.toFixed(2) }}</div>
                        <div v-if="row.points" class="cell-sub">{{ row.points }} 积分</div>
                    </template>
                </el-table-column>
                <el-table-column label="物流类型" width="135">
                    <template #default="{ row }">
                        <div>{{ row.logisticsType }}</div>
                        <div v-if="row.expressNo" class="cell-sub">{{ row.expressCompany }} {{ row.expressNo }}</div>
                        <el-button link type="primary" size="small" @click="openAddLogistics(row)">添加物流信息</el-button>
                    </template>
                </el-table-column>
                <el-table-column prop="remark" label="备注" min-width="120" show-overflow-tooltip>
                    <template #default="{ row }">{{ row.remark || '--' }}</template>
                </el-table-column>
                <el-table-column prop="orderTime" label="下单时间" width="160" />
                <el-table-column label="订单状态" width="115">
                    <template #default="{ row }">
                        <el-tag :type="statusTagType(row.orderStatus)" size="small">{{ row.orderStatus }}</el-tag>
                        <div v-if="row.aftersaleStatus !== '无售后'" style="margin-top: 4px">
                            <el-tag type="danger" size="small" effect="plain">{{ row.aftersaleStatus }}</el-tag>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="220" fixed="right">
                    <template #default="{ row }">
                        <div style="display: flex; flex-wrap: wrap; gap: 2px 8px; align-items: center;">
                            <el-button link type="primary" size="small" @click="goOrderDetail(row)">查看详情</el-button>
                            <el-button link type="primary" size="small" @click="openVerifyModal(row)">核销</el-button>
                            <el-dropdown trigger="click" @command="(cmd: 'cancel_goods' | 'only') => openRefundModal(row, cmd)">
                                <el-button link type="primary" size="small">退款</el-button>
                                <template #dropdown>
                                    <el-dropdown-menu>
                                        <el-dropdown-item command="cancel_goods">取消商品并退款</el-dropdown-item>
                                        <el-dropdown-item command="only">仅退款</el-dropdown-item>
                                    </el-dropdown-menu>
                                </template>
                            </el-dropdown>
                            <el-button link type="primary" size="small" @click="copyOrderText(row)">复制订单</el-button>
                            <el-button link type="danger" size="small" @click="openCancelModal(row)">取消订单</el-button>
                            <el-button link type="primary" size="small" @click="openSingleRemark(row)">增加备注</el-button>
                        </div>
                    </template>
                </el-table-column>
            </el-table>

            <div class="dtt-pagination">
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :total="filteredList.length"
                    :page-sizes="[10, 20, 50]"
                    layout="total, sizes, prev, pager, next"
                />
            </div>
        </div>

        <!-- 订单详情抽屉 -->
        <el-drawer v-model="detailVisible" title="订单详情" size="500px">
            <el-descriptions v-if="currentOrder" :column="1" border>
                <el-descriptions-item label="订单编号">{{ currentOrder.orderNo }}</el-descriptions-item>
                <el-descriptions-item :label="channel === 'mall' ? '店铺名称' : '活动标题'">
                    {{ channel === 'mall' ? currentOrder.shopName : currentOrder.activityTitle }}
                </el-descriptions-item>
                <el-descriptions-item label="所属团长">{{ currentOrder.ownerName }}（供货：{{ currentOrder.supplyOwner }}）</el-descriptions-item>
                <el-descriptions-item label="跟团号/昵称">{{ currentOrder.followNo }} / {{ currentOrder.nickname }}</el-descriptions-item>
                <el-descriptions-item label="收件人">{{ currentOrder.receiverName }} {{ currentOrder.receiverPhone }}</el-descriptions-item>
                <el-descriptions-item label="虚拟号">{{ currentOrder.virtualPhone || '未申请' }}（{{ currentOrder.virtualPhoneStatus }}）</el-descriptions-item>
                <el-descriptions-item label="自提点/地址">{{ currentOrder.siteName }} / {{ currentOrder.address }}</el-descriptions-item>
                <el-descriptions-item label="商品信息">{{ currentOrder.goodsName }}（{{ currentOrder.skuName }}）× {{ currentOrder.quantity }}</el-descriptions-item>
                <el-descriptions-item label="订单金额">￥{{ currentOrder.amount.toFixed(2) }}</el-descriptions-item>
                <el-descriptions-item label="物流方式">{{ currentOrder.logisticsType }} {{ currentOrder.expressCompany || '' }} {{ currentOrder.expressNo || '' }}</el-descriptions-item>
                <el-descriptions-item label="订单状态">{{ currentOrder.orderStatus }} / {{ currentOrder.aftersaleStatus }}</el-descriptions-item>
                <el-descriptions-item label="备注">{{ currentOrder.remark || '--' }}</el-descriptions-item>
            </el-descriptions>
        </el-drawer>

        <!-- 发货弹窗 -->
        <el-dialog v-model="shipDialog.visible" :title="shipDialog.title" width="440px">
            <el-form :model="shipDialog" label-width="90px">
                <el-form-item label="物流公司">
                    <el-select v-model="shipDialog.expressCompany" style="width: 100%">
                        <el-option label="顺丰速运" value="顺丰速运" />
                        <el-option label="中通快递" value="中通快递" />
                        <el-option label="圆通速递" value="圆通速递" />
                        <el-option label="同城冷链专车" value="同城冷链专车" />
                    </el-select>
                </el-form-item>
                <el-form-item label="运单编号">
                    <el-input v-model="shipDialog.expressNo" placeholder="请输入快递单号" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="shipDialog.visible = false">取消</el-button>
                <el-button type="primary" @click="confirmShip">确认发货</el-button>
            </template>
        </el-dialog>

        <!-- 修改备注弹窗（团长备注+私密备注双框） -->
        <el-dialog v-model="remarkDialog.visible" title="修改备注" width="500px">
            <el-form label-position="top">
                <el-form-item label="团长备注（团员可见）">
                    <el-input v-model="remarkDialog.text" type="textarea" :rows="3" placeholder="请输入" />
                    <el-button size="small" style="margin-top: 6px" @click="ElMessage.info('已选择备注图片上传')">上传图片</el-button>
                </el-form-item>
                <el-form-item label="私密备注（仅本团长可见）">
                    <el-input v-model="remarkDialog.privateText" type="textarea" :rows="3" placeholder="请输入" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="remarkDialog.visible = false">取消</el-button>
                <el-button type="primary" @click="confirmRemark">确认</el-button>
            </template>
        </el-dialog>

        <!-- 添加物流信息弹窗 -->
        <el-dialog v-model="logisticsModal.visible" title="添加物流信息" width="440px">
            <el-form label-width="86px">
                <el-form-item label="快递单号" required>
                    <el-input v-model="logisticsModal.expressNo" placeholder="请输入" />
                </el-form-item>
                <el-form-item label="快递公司" required>
                    <el-select v-model="logisticsModal.expressCompany" placeholder="请选择" style="width: 100%">
                        <el-option label="顺丰速运" value="顺丰速运" />
                        <el-option label="中通快递" value="中通快递" />
                        <el-option label="圆通速递" value="圆通速递" />
                        <el-option label="韵达快递" value="韵达快递" />
                        <el-option label="京东物流" value="京东物流" />
                    </el-select>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="logisticsModal.visible = false">取消</el-button>
                <el-button type="primary" @click="confirmAddLogistics">确认</el-button>
            </template>
        </el-dialog>

        <!-- 商品核销弹窗 -->
        <el-dialog v-model="verifyModal.visible" title="商品核销" width="520px">
            <div v-if="verifyModal.order">
                <div style="margin-bottom: 10px; font-weight: 500">
                    {{ verifyModal.order.goodsName }}（{{ verifyModal.order.skuName }}）
                </div>
                <el-form label-width="96px">
                    <el-form-item label="核销数量">
                        <el-input-number v-model="verifyModal.qty" :min="1" :max="Math.max(1, verifyModal.order.quantity - verifyModal.order.verifiedQty)" />
                        <span style="margin-left: 8px; color: #909399; font-size: 12px">
                            已核销 {{ verifyModal.order.verifiedQty }} / {{ verifyModal.order.quantity }}
                        </span>
                    </el-form-item>
                </el-form>
            </div>
            <template #footer>
                <el-button @click="verifyModal.visible = false">取消</el-button>
                <el-button type="primary" @click="confirmVerify">确认核销</el-button>
            </template>
        </el-dialog>

        <!-- 退款 / 取消商品并退款弹窗 -->
        <el-dialog v-model="refundModal.visible" :title="refundModal.mode === 'cancel_goods' ? '取消商品并退款' : '退款'" width="540px">
            <el-alert
                :title="refundModal.mode === 'cancel_goods' ? '选择当前的退款方式，将会返还跟团商品数量，返还的数量与您选择的取消数量一致' : '选择当前的退款方式，不会取消商品数量'"
                type="info"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />
            <el-form v-if="refundModal.order" label-width="110px">
                <el-form-item label="全选">
                    <el-checkbox v-model="refundModal.checked">
                        {{ refundModal.order.goodsName }}（¥{{ refundModal.order.amount.toFixed(2) }} × {{ refundModal.order.quantity }}）
                    </el-checkbox>
                </el-form-item>
                <el-form-item v-if="refundModal.mode === 'cancel_goods'" label="取消数量（件）">
                    <el-input-number v-model="refundModal.cancelQty" :min="1" :max="refundModal.order.quantity" />
                </el-form-item>
                <el-form-item label="退款金额（元）">
                    <el-input-number v-model="refundModal.amount" :min="0.01" :max="refundModal.order.amount" :precision="2" />
                </el-form-item>
                <el-form-item label="退款备注">
                    <el-input v-model="refundModal.reason" type="textarea" :rows="2" placeholder="请输入退款原因等信息" />
                </el-form-item>
                <el-form-item label="合计">
                    <strong style="color: #f56c6c">共退款¥{{ refundModal.checked ? refundModal.amount.toFixed(2) : '0.00' }}</strong>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="refundModal.visible = false">取消</el-button>
                <el-button type="primary" @click="confirmRefundModal">提交</el-button>
            </template>
        </el-dialog>

        <!-- 取消订单弹窗 -->
        <el-dialog v-model="cancelModal.visible" title="取消订单" width="460px">
            <el-form label-width="88px">
                <el-form-item label="取消方式">
                    <el-radio-group v-model="cancelModal.mode">
                        <el-radio value="all">全部取消</el-radio>
                        <el-radio value="single">单品取消</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="cancelModal.mode === 'single' && cancelModal.order" label="取消商品">
                    <el-checkbox v-model="cancelModal.checked">{{ cancelModal.order.goodsName }} × {{ cancelModal.order.quantity }}</el-checkbox>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="cancelModal.visible = false">取消</el-button>
                <el-button type="primary" @click="confirmCancelOrder">确认取消</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
    fetchOrders,
    updateOrdersStore,
    exportCsv,
    type OrderChannel,
    type OrderRecord
} from '@/api/dtt/orders'

const props = defineProps<{
    channel: Exclude<OrderChannel, 'local_life'>
}>()

const router = useRouter()
const loading = ref(false)
const list = ref<OrderRecord[]>([])
const selectedRows = ref<OrderRecord[]>([])
const page = ref(1)
const pageSize = ref(10)

const quickTabs = ['全部', '待发货', '超过72小时未发货', '即将逾期发货', '已逾期发货']
const quickTab = ref('全部')
const subTab = ref('全部')

const activitySourceOptions = ['全部', '我发布的', '我帮卖的']
const orderStatusOptions = [
    '全部',
    '已支付，待发货',
    '已发货，待收货',
    '部分发货',
    '已支付，待提货',
    '部分提货',
    '已提货',
    '已收货'
]
const shipUrgencyOptions = ['全部', '超过72小时未发货', '已过承诺发货时间', '12小时内需要发货']
const logisticsTypeOptions = ['全部', '无需物流', '快递发货', '顾客自提', '同城配送']
const virtualPhoneStatusOptions = ['全部', '生效中', '已失效']
const timeRangePresetOptions = ['全部', '本日', '昨日', '本周', '近两周内', '近1个月内', '近3个月内', '自定义选择时间']
const aftersaleStatusOptions = ['全部', '已拒绝退款', '退款待处理', '待团长收货', '待团员处理', '已退款', '售后已撤销']

const filters = reactive({
    activitySource: '全部',
    supplyOwner: '',
    activityTitle: '',
    orderType: '',
    orderStatus: '全部',
    shipUrgency: '全部',
    logisticsType: '全部',
    orderNo: '',
    goodsName: '',
    siteNames: [] as string[],
    virtualPhoneStatus: '全部',
    timeRangePreset: '近3个月内',
    dateRange: [] as string[],
    aftersaleStatus: '全部'
})

const supplyOwnerOptions = computed(() => [...new Set(list.value.map(i => i.supplyOwner).filter(Boolean))])
const goodsOptions = computed(() => [...new Set(list.value.map(i => i.goodsName).filter(Boolean))])
const siteOptions = computed(() => [...new Set(list.value.map(i => i.siteName).filter(Boolean))])

const filteredList = computed(() => {
    return list.value.filter(item => {
        if (quickTab.value === '待发货' && item.orderStatus !== '待发货') return false
        if (['超过72小时未发货', '即将逾期发货', '已逾期发货'].includes(quickTab.value) && item.shipUrgency !== quickTab.value) return false
        if (subTab.value === '待退款' && item.aftersaleStatus !== '待退款') return false
        if (subTab.value === '已退款' && item.aftersaleStatus !== '已退款') return false
        if (subTab.value === '已取消' && item.orderStatus !== '已取消') return false
        if (subTab.value === '备注' && !item.remark) return false

        if (filters.activitySource === '我发布的' && item.orderType === '帮卖团购') return false
        if (filters.activitySource === '我帮卖的' && item.orderType !== '帮卖团购') return false
        if (filters.supplyOwner && item.supplyOwner !== filters.supplyOwner) return false
        if (filters.activityTitle && !item.activityTitle.includes(filters.activityTitle) && !item.shopName.includes(filters.activityTitle)) return false
        if (filters.orderType && item.orderType !== filters.orderType) return false
        if (filters.orderStatus && filters.orderStatus !== '全部') {
            const statusMap: Record<string, string[]> = {
                '已支付，待发货': ['待发货', '已支付，待发货'],
                '已发货，待收货': ['已发货', '已发货，待收货'],
                '部分发货': ['部分发货'],
                '已支付，待提货': ['待提货', '已支付，待提货'],
                '部分提货': ['部分提货'],
                '已提货': ['已提货'],
                '已收货': ['已完成', '已收货']
            }
            const allowed = statusMap[filters.orderStatus] || [filters.orderStatus]
            if (!allowed.includes(item.orderStatus)) return false
        }
        if (filters.shipUrgency && filters.shipUrgency !== '全部') {
            if (filters.shipUrgency === '超过72小时未发货' && item.shipUrgency !== '超过72小时未发货') return false
            if (filters.shipUrgency === '已过承诺发货时间' && item.shipUrgency !== '已逾期发货') return false
            if (filters.shipUrgency === '12小时内需要发货' && item.shipUrgency !== '即将逾期发货') return false
        }
        if (filters.logisticsType && filters.logisticsType !== '全部') {
            const logMap: Record<string, string[]> = {
                '无需物流': ['无需物流'],
                '快递发货': ['快递物流', '快递发货'],
                '顾客自提': ['团长自提', '顾客自提'],
                '同城配送': ['同城配送']
            }
            const allowed = logMap[filters.logisticsType] || [filters.logisticsType]
            if (!allowed.includes(item.logisticsType)) return false
        }
        if (filters.orderNo && !item.orderNo.includes(filters.orderNo) && !item.followNo.includes(filters.orderNo)) return false
        if (filters.goodsName && item.goodsName !== filters.goodsName) return false
        if (filters.siteNames.length > 0 && !filters.siteNames.includes(item.siteName)) return false
        if (filters.virtualPhoneStatus && filters.virtualPhoneStatus !== '全部') {
            if (filters.virtualPhoneStatus === '生效中' && item.virtualPhoneStatus !== '已申请') return false
            if (filters.virtualPhoneStatus === '已失效' && item.virtualPhoneStatus !== '已过期') return false
        }
        if (filters.aftersaleStatus && filters.aftersaleStatus !== '全部') {
            const asMap: Record<string, string[]> = {
                '退款待处理': ['待退款', '退款待处理'],
                '已退款': ['已退款']
            }
            const allowed = asMap[filters.aftersaleStatus] || [filters.aftersaleStatus]
            if (!allowed.includes(item.aftersaleStatus)) return false
        }
        if (filters.timeRangePreset === '自定义选择时间' && filters.dateRange && filters.dateRange.length === 2) {
            const d = item.orderTime.slice(0, 10)
            if (d < filters.dateRange[0] || d > filters.dateRange[1]) return false
        }
        return true
    })
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

const validOrderCount = computed(() => filteredList.value.filter(i => i.orderStatus !== '已取消').length)
const totalAmount = computed(() => filteredList.value.filter(i => i.orderStatus !== '已取消').reduce((s, i) => s + i.amount, 0))
const totalRefund = computed(() => filteredList.value.reduce((s, i) => s + i.refundAmount, 0))

const detailVisible = ref(false)
const currentOrder = ref<OrderRecord | null>(null)

const shipDialog = reactive({
    visible: false,
    title: '快递发货',
    targetIds: [] as string[],
    expressCompany: '顺丰速运',
    expressNo: ''
})

const remarkDialog = reactive({
    visible: false,
    targetIds: [] as string[],
    text: '',
    privateText: ''
})

function statusTagType(status: string) {
    if (status === '待发货' || status === '待提货') return 'warning'
    if (status === '已完成' || status === '已提货' || status === '已发货') return 'success'
    if (status === '已取消') return 'info'
    return ''
}

async function loadData() {
    loading.value = true
    try {
        const res = await fetchOrders(props.channel)
        list.value = res.data || []
    } finally {
        loading.value = false
    }
}

function handleSearch() {
    page.value = 1
}

function handleReset() {
    quickTab.value = '全部'
    subTab.value = '全部'
    filters.activitySource = '全部'
    filters.supplyOwner = ''
    filters.activityTitle = ''
    filters.orderType = ''
    filters.orderStatus = '全部'
    filters.shipUrgency = '全部'
    filters.logisticsType = '全部'
    filters.orderNo = ''
    filters.goodsName = ''
    filters.siteNames = []
    filters.virtualPhoneStatus = '全部'
    filters.timeRangePreset = '近3个月内'
    filters.aftersaleStatus = '全部' 
    filters.virtualPhoneStatus = ''
    filters.dateRange = []
    filters.aftersaleStatus = ''
    page.value = 1
}

function openDetail(row: OrderRecord) {
    currentOrder.value = row
    detailVisible.value = true
}

function openSingleShip(row: OrderRecord) {
    shipDialog.title = '订单发货'
    shipDialog.targetIds = [row.id]
    shipDialog.expressNo = row.expressNo || 'SF' + Date.now().toString().slice(-8)
    shipDialog.visible = true
}

function openBatchShipDialog(label: string) {
    if (!selectedRows.value.length) {
        ElMessage.warning('请先勾选需要发货的订单')
        return
    }
    shipDialog.title = label
    shipDialog.targetIds = selectedRows.value.map(r => r.id)
    shipDialog.expressNo = 'DTT' + Date.now().toString().slice(-8)
    shipDialog.visible = true
}

async function confirmShip() {
    if (!shipDialog.expressNo.trim()) {
        ElMessage.warning('请填写运单编号')
        return
    }
    await updateOrdersStore(all =>
        all.map(item =>
            shipDialog.targetIds.includes(item.id)
                ? {
                      ...item,
                      orderStatus: '已发货',
                      shipUrgency: '正常',
                      expressCompany: shipDialog.expressCompany,
                      expressNo: shipDialog.expressNo.trim()
                  }
                : item
        )
    )
    shipDialog.visible = false
    ElMessage.success('发货成功，订单状态已更新')
    await loadData()
}

function openSingleRemark(row: OrderRecord) {
    remarkDialog.targetIds = [row.id]
    remarkDialog.text = row.remark || ''
    remarkDialog.visible = true
}

function openBatchRemarkDialog() {
    if (!selectedRows.value.length) {
        ElMessage.warning('请先勾选需要备注的订单')
        return
    }
    remarkDialog.targetIds = selectedRows.value.map(r => r.id)
    remarkDialog.text = ''
    remarkDialog.visible = true
}

async function confirmRemark() {
    await updateOrdersStore(all =>
        all.map(item =>
            remarkDialog.targetIds.includes(item.id) ? { ...item, remark: remarkDialog.text.trim() } : item
        )
    )
    remarkDialog.visible = false
    ElMessage.success('备注已保存')
    await loadData()
}

async function handleApplyVirtualPhone() {
    const targets = selectedRows.value.length ? selectedRows.value : filteredList.value.filter(i => i.virtualPhoneStatus !== '已申请')
    if (!targets.length) {
        ElMessage.info('当前无可申请虚拟号的订单')
        return
    }
    const ids = targets.map(t => t.id)
    await updateOrdersStore(all =>
        all.map(item =>
            ids.includes(item.id)
                ? {
                      ...item,
                      virtualPhone: '170****' + String(Math.floor(1000 + Math.random() * 9000)),
                      virtualPhoneStatus: '已申请'
                  }
                : item
        )
    )
    ElMessage.success(`已为 ${ids.length} 笔订单申请虚拟手机号`)
    await loadData()
}

function handleExport() {
    const rows = (selectedRows.value.length ? selectedRows.value : filteredList.value).map(o => [
        o.orderNo,
        props.channel === 'mall' ? o.shopName : o.activityTitle,
        o.ownerName,
        o.followNo + '/' + o.nickname,
        o.receiverName + ' ' + (o.virtualPhone || o.receiverPhone),
        o.goodsName + ' ' + o.skuName + 'x' + o.quantity,
        o.amount.toFixed(2),
        o.logisticsType,
        o.remark,
        o.orderTime,
        o.orderStatus
    ])
    exportCsv(
        `datuantuan-${props.channel}-orders.csv`,
        ['订单编号', props.channel === 'mall' ? '店铺名称' : '活动标题', '所属团长', '跟团号/昵称', '收件人信息', '商品信息', '订单金额', '物流类型', '备注', '下单时间', '订单状态'],
        rows
    )
    ElMessage.success(`已导出 ${rows.length} 条订单`)
}

function handleBatchAction(actionName: string) {
    if (!selectedRows.value.length) {
        ElMessage.warning(`请先勾选需要「${actionName}」的订单`)
        return
    }
    ElMessage.success(`已对 ${selectedRows.value.length} 笔订单提交「${actionName}」任务`)
}

function openReportDialog() {
    ElMessageBox.alert('最近导出记录：暂无待下载的历史报表，点击「批量导出订单」可即时生成 CSV 报表。', '已生成订单报表', {
        confirmButtonText: '知道了'
    })
}

function showVirtualPhoneNotice() {
    ElMessageBox.alert('为保护消费者隐私，订单手机号默认展示为中间 4 位打码；需要联系收件人或打单时，可通过「批量申请虚拟号」获取 170 虚拟号。', '虚拟手机号说明', {
        confirmButtonText: '知道了'
    })
}

const revealedRecv = reactive<Record<string, boolean>>({})
const logisticsModal = reactive({ visible: false, order: null as OrderRecord | null, expressNo: '', expressCompany: '' })
const verifyModal = reactive({ visible: false, order: null as OrderRecord | null, qty: 1 })
const refundModal = reactive({
    visible: false,
    mode: 'only' as 'only' | 'cancel_goods',
    order: null as OrderRecord | null,
    checked: true,
    cancelQty: 1,
    amount: 0,
    reason: ''
})
const cancelModal = reactive({ visible: false, order: null as OrderRecord | null, mode: 'all' as 'all' | 'single', checked: true })

function maskName(name: string) {
    if (!name) return '--'
    return name.slice(0, 1) + '*'.repeat(Math.max(1, name.length - 1))
}

function goOrderDetail(row: OrderRecord) {
    router.push({ path: '/orders/order_detail', query: { parent_order_sn: row.orderNo } })
}

function openAddLogistics(row: OrderRecord) {
    logisticsModal.order = row
    logisticsModal.expressNo = row.expressNo || ''
    logisticsModal.expressCompany = row.expressCompany || ''
    logisticsModal.visible = true
}

async function confirmAddLogistics() {
    if (!logisticsModal.order) return
    if (!logisticsModal.expressNo.trim() || !logisticsModal.expressCompany) {
        ElMessage.warning('请填写快递单号并选择快递公司')
        return
    }
    const id = logisticsModal.order.id
    await updateOrdersStore(all =>
        all.map(o =>
            o.id === id
                ? { ...o, expressCompany: logisticsModal.expressCompany, expressNo: logisticsModal.expressNo.trim(), orderStatus: '已发货' }
                : o
        )
    )
    logisticsModal.visible = false
    await loadData()
    ElMessage.success('物流信息已添加')
}

function openVerifyModal(row: OrderRecord) {
    verifyModal.order = row
    verifyModal.qty = Math.max(1, row.quantity - row.verifiedQty)
    verifyModal.visible = true
}

async function confirmVerify() {
    if (!verifyModal.order) return
    const id = verifyModal.order.id
    const addQty = verifyModal.qty
    await updateOrdersStore(all =>
        all.map(o => {
            if (o.id !== id) return o
            const nextV = Math.min(o.quantity, o.verifiedQty + addQty)
            return { ...o, verifiedQty: nextV, orderStatus: nextV >= o.quantity ? '已提货' : '部分提货' }
        })
    )
    verifyModal.visible = false
    await loadData()
    ElMessage.success('商品核销成功')
}

function openRefundModal(row: OrderRecord, mode: 'only' | 'cancel_goods') {
    refundModal.mode = mode
    refundModal.order = row
    refundModal.checked = true
    refundModal.cancelQty = 1
    refundModal.amount = row.amount
    refundModal.reason = ''
    refundModal.visible = true
}

async function confirmRefundModal() {
    if (!refundModal.order) return
    const id = refundModal.order.id
    const amt = refundModal.amount
    await updateOrdersStore(all =>
        all.map(o => (o.id === id ? { ...o, refundAmount: amt, aftersaleStatus: '已退款' } : o))
    )
    refundModal.visible = false
    await loadData()
    ElMessage.success(refundModal.mode === 'cancel_goods' ? '已提交取消商品并退款' : '已提交仅退款')
}

async function copyOrderText(row: OrderRecord) {
    const text = `订单号：${row.orderNo} | 活动：${row.activityTitle} | 商品：${row.goodsName} × ${row.quantity} | 收件人：${row.receiverName}`
    try {
        await navigator.clipboard.writeText(text)
    } catch {
        // ignore clipboard fallback
    }
    ElMessage.success('订单信息已复制')
}

function openCancelModal(row: OrderRecord) {
    cancelModal.order = row
    cancelModal.mode = 'all'
    cancelModal.checked = true
    cancelModal.visible = true
}

async function confirmCancelOrder() {
    if (!cancelModal.order) return
    const id = cancelModal.order.id
    await updateOrdersStore(all => all.map(o => (o.id === id ? { ...o, orderStatus: '已取消' } : o)))
    cancelModal.visible = false
    await loadData()
    ElMessage.success('订单已取消')
}

onMounted(loadData)
</script>

<style scoped>
.order-notice-stack {
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.quick-filter-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    flex-wrap: wrap;
}
.quick-label {
    font-size: 13px;
    color: #606266;
    font-weight: 500;
}
.order-filter-form :deep(.el-form-item) {
    margin-bottom: 10px;
    margin-right: 12px;
}
.order-sub-tabs :deep(.el-tabs__header) {
    margin-bottom: 12px;
}
.mall-summary-bar {
    display: flex;
    gap: 24px;
    padding: 10px 14px;
    margin-bottom: 12px;
    background: #fafafa;
    border-radius: 6px;
    font-size: 13px;
    color: #606266;
}
.mall-summary-bar b {
    color: #e02e24;
    font-size: 14px;
}
.selected-hint {
    font-size: 13px;
    color: #909399;
}
.cell-title {
    font-weight: 500;
    color: #1f2329;
}
.cell-sub {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
.price-text {
    font-weight: 600;
    color: #e02e24;
}
</style>
