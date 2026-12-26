<template>
    <div class="dtt-page">
        <el-alert
            v-if="listError"
            type="error"
            :title="listError"
            show-icon
            :closable="false"
            style="margin-bottom: 12px"
        />

        <!-- 顶部公告提示（团购保留蓝条+黄条，店铺/积分仅保留黄色虚拟号通知） -->
        <div class="dtt-card order-notice-stack">
            <el-alert v-if="channel === 'group'" type="info" :closable="false" show-icon>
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
                <el-tag v-if="activeActivityNo" closable type="primary" size="small" @close="clearActivityNo">
                    活动筛选：{{ activeActivityNo }}
                </el-tag>
            </div>

            <el-form :model="filters" class="order-filter-grid" :class="'channel-' + channel" label-width="84px" size="small">
                <el-form-item v-if="channel === 'group'" label="活动类型">
                    <el-select v-model="filters.activitySource" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in activitySourceOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item v-if="channel === 'group'" label="供货团长">
                    <el-select v-model="filters.supplyOwner" placeholder="请选择供货团长" clearable style="width: 100%">
                        <el-option v-for="o in supplyOwnerOptions" :key="o" :label="o" :value="o" />
                    </el-select>
                </el-form-item>
                <el-form-item label="活动名称">
                    <el-select v-model="filters.activityTitle" placeholder="请输入搜索活动名称" clearable filterable style="width: 100%">
                        <el-option v-for="act in activityOptions" :key="act" :label="act" :value="act" />
                    </el-select>
                </el-form-item>
                <el-form-item v-if="channel === 'group' || channel === 'integral'" label="订单类型">
                    <el-select v-model="filters.orderType" placeholder="请选择订单类型" clearable style="width: 100%">
                        <el-option label="普通团购" value="普通团购" />
                        <el-option label="帮卖团购" value="帮卖团购" />
                        <el-option label="秒杀团购" value="秒杀团购" />
                        <el-option label="积分兑换" value="积分兑换" />
                    </el-select>
                </el-form-item>
                <el-form-item label="订单状态">
                    <el-select v-model="filters.orderStatus" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in orderStatusOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="发货时效">
                    <el-select v-model="filters.shipUrgency" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in shipUrgencyOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="物流类型">
                    <el-select v-model="filters.logisticsType" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in logisticsTypeOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item v-if="channel !== 'mall'" label="自定义跟团号">
                    <div class="range-input-group">
                        <el-input v-model="filters.followNoMin" placeholder="开始跟团号" clearable />
                        <span class="range-sep">-</span>
                        <el-input v-model="filters.followNoMax" placeholder="结束跟团号" clearable />
                    </div>
                </el-form-item>
                <el-form-item label="搜索">
                    <el-input v-model="filters.keyword" placeholder="跟团号/手机号/微信名/姓名/商品" clearable @keyup.enter="handleSearch" />
                </el-form-item>
                <el-form-item label="订单编号">
                    <el-input v-model="filters.orderNo" placeholder="请输入订单编号" clearable />
                </el-form-item>
                <el-form-item label="商品">
                    <div class="inline-with-link">
                        <el-select v-model="filters.goodsName" placeholder="请选择商品" clearable filterable style="flex: 1">
                            <el-option v-for="g in goodsOptions" :key="g" :label="g" :value="g" />
                        </el-select>
                        <el-button link type="primary" size="small" @click="openGoodsDetailHint">详情</el-button>
                    </div>
                </el-form-item>
                <el-form-item label="自提点">
                    <div class="inline-with-link">
                        <el-select v-model="filters.siteNames" multiple collapse-tags placeholder="请选择自提点(最多20个)" clearable style="flex: 1">
                            <el-option v-for="s in siteOptions" :key="s" :label="s" :value="s" />
                        </el-select>
                        <el-button v-if="channel !== 'integral'" link type="primary" size="small" @click="openGoodsDetailHint">详情</el-button>
                    </div>
                </el-form-item>
                <el-form-item label="虚拟号状态">
                    <el-select v-model="filters.virtualPhoneStatus" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in virtualPhoneStatusOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item label="选择日期" class="filter-date-span">
                    <div class="date-combo-group">
                        <el-select v-model="filters.datePreset" style="width: 112px; flex-shrink: 0">
                            <el-option label="近3个月内" value="近3个月内" />
                            <el-option label="近1个月内" value="近1个月内" />
                            <el-option label="近7天内" value="近7天内" />
                            <el-option label="全部" value="全部" />
                        </el-select>
                        <el-date-picker v-model="filters.dateRange" type="daterange" range-separator="~" start-placeholder="开始时间" end-placeholder="结束时间" value-format="YYYY-MM-DD" style="flex: 1; min-width: 190px" />
                    </div>
                </el-form-item>
                <el-form-item v-if="channel !== 'integral'" label="售后状态">
                    <el-select v-model="filters.aftersaleStatus" placeholder="全部" style="width: 100%">
                        <el-option v-for="opt in aftersaleStatusOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </el-form-item>
                <el-form-item class="filter-actions-item" label-width="0">
                    <el-button type="primary" @click="handleSearch">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 状态子 Tab + 汇总 + 工具栏 + 数据表格 -->
        <div class="dtt-card">
            <div class="order-tabs-row">
                <el-tabs v-model="subTab" class="order-sub-tabs" @tab-change="page = 1">
                    <el-tab-pane label="全部" name="全部" />
                    <el-tab-pane label="待退款" name="待退款" />
                    <el-tab-pane label="已退款" name="已退款" />
                    <el-tab-pane label="已取消" name="已取消" />
                    <el-tab-pane label="备注" name="备注" />
                </el-tabs>
                <div v-if="channel !== 'integral'" class="tabs-right-meta">
                    <span v-if="channel === 'group'" class="refund-limit-hint">订单支付180天后不允许申请退款</span>
                    <span class="summary-metric">有效订单：<b>{{ validOrderCount }}</b></span>
                    <span class="summary-metric">订单总金额：<b>¥{{ totalAmount.toFixed(2) }}</b></span>
                    <span class="summary-metric">退款金额：<b>¥{{ totalRefund.toFixed(2) }}</b></span>
                </div>
            </div>

            <div class="order-toolbar-row" :class="{ 'is-right-only': channel === 'integral' }">
                <template v-if="channel === 'integral'">
                    <el-button size="small" @click="handleExport">批量导出订单</el-button>
                    <el-button size="small" @click="handleApplyVirtualPhone">批量申请虚拟号</el-button>
                </template>
                <template v-else>
                    <div class="order-toolbar-left">
                        <el-button v-if="channel === 'group'" size="small" @click="goIncomeDetail">查看收入详情</el-button>
                        <el-button size="small" @click="openReportDialog">查看已经生成订单报表</el-button>
                    </div>
                    <div class="order-toolbar-right">
                        <el-button size="small" type="primary" @click="handleBatchAction('打印电子面单')">打印电子面单</el-button>
                        <el-button size="small" @click="handleBatchAction('发送通知')">发送通知</el-button>
                        <el-button size="small" @click="openBatchShipDialog('快递物流')">快递发货</el-button>
                        <el-button size="small" @click="openBatchShipDialog('其他物流')">其他物流发货</el-button>
                        <el-button size="small" @click="handleExport">批量导出订单</el-button>
                        <el-button size="small" @click="handleBatchAction('批量打印')">批量打印</el-button>
                        <el-button size="small" @click="openBatchRemarkDialog">批量备注</el-button>
                        <el-button size="small" @click="handleBatchAction('自动打单')">自动打单</el-button>
                        <el-button size="small" @click="handleApplyVirtualPhone">批量申请虚拟号</el-button>
                    </div>
                </template>
            </div>

            <el-table v-loading="loading" :data="pagedList" border stripe :empty-text="listError || '暂无数据'" class="order-compact-table" style="width: 100%" @selection-change="(rows: OrderRecord[]) => (selectedRows = rows)">
                <el-table-column type="selection" width="36" />
                <el-table-column :label="channel === 'mall' ? '店铺名称' : '活动标题'" min-width="105">
                    <template #default="{ row }">
                        <div class="cell-title">{{ channel === 'mall' ? row.shopName : row.activityTitle }}</div>
                        <div class="cell-sub">{{ row.orderNo }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="ownerName" label="所属团长" width="68" />
                <el-table-column label="跟团号/昵称" width="82">
                    <template #default="{ row }">
                        <div>{{ row.followNo }}</div>
                        <div class="cell-sub">{{ row.nickname }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="收件人信息" min-width="145">
                    <template #default="{ row }">
                        <div class="recv-inline">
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
                <el-table-column label="商品信息" min-width="115">
                    <template #default="{ row }">
                        <div>{{ row.goodsName }}</div>
                        <div class="cell-sub">{{ row.skuName }} × {{ row.quantity }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="订单金额" width="84">
                    <template #default="{ row }">
                        <div class="price-text">￥{{ row.amount.toFixed(2) }}</div>
                        <div v-if="row.points" class="cell-sub">{{ row.points }} 积分</div>
                    </template>
                </el-table-column>
                <el-table-column label="物流类型" width="88">
                    <template #default="{ row }">
                        <div>{{ row.logisticsType }}</div>
                        <div v-if="row.expressNo" class="cell-sub">{{ row.expressCompany }} {{ row.expressNo }}</div>
                        <el-button link type="primary" size="small" @click="openAddLogistics(row)">添加物流信息</el-button>
                    </template>
                </el-table-column>
                <el-table-column prop="remark" label="备注" min-width="64" show-overflow-tooltip>
                    <template #default="{ row }">{{ row.remark || '' }}</template>
                </el-table-column>
                <el-table-column label="下单时间" width="88">
                    <template #default="{ row }">
                        <div>{{ (row.orderTime || '').split(' ')[0] }}</div>
                        <div class="cell-sub">{{ (row.orderTime || '').split(' ')[1] || '' }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="订单状态" width="72">
                    <template #default="{ row }">
                        <el-tag :type="statusTagType(row.orderStatus)" size="small">{{ row.orderStatus }}</el-tag>
                        <div v-if="row.aftersaleStatus !== '无售后'" style="margin-top: 4px">
                            <el-tag type="danger" size="small" effect="plain">{{ row.aftersaleStatus }}</el-tag>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="126">
                    <template #default="{ row }">
                        <div class="op-grid-2col">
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

            <div class="dtt-pagination pager-row">
                <span class="total-text">共有 {{ filteredList.length }} 条</span>
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :total="filteredList.length"
                    :page-sizes="[10, 20, 40]"
                    layout="sizes, prev, pager, next"
                />
            </div>
        </div>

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

        <!-- 修改备注弹窗 -->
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

        <!-- 商品核销弹窗（原站 2 列：商品名称 ｜ 核销数量） -->
        <el-dialog v-model="verifyModal.visible" title="商品核销" width="600px">
            <el-table v-if="verifyModal.order" :data="[verifyModal.order]" class="verify-table">
                <el-table-column label="商品名称" min-width="300">
                    <template #default="{ row }">
                        <span>{{ row.goodsName }}</span>
                        <span class="verify-qty">+{{ row.quantity }}件</span>
                        <span class="verify-sub">（已核销{{ row.verifiedQty }}件, 已取消{{ row.orderStatus === '已取消' ? row.quantity : 0 }}件）</span>
                    </template>
                </el-table-column>
                <el-table-column label="核销数量" width="200">
                    <template #default>
                        <div class="verify-stepper">
                            <span>本次核销：</span>
                            <el-input-number
                                v-model="verifyModal.qty"
                                :min="1"
                                :max="Math.max(1, (verifyModal.order?.quantity ?? 1) - (verifyModal.order?.verifiedQty ?? 0))"
                                size="small"
                                style="width: 100px"
                            />
                        </div>
                    </template>
                </el-table-column>
            </el-table>
            <template #footer>
                <el-button type="primary" @click="confirmVerify">确认核销</el-button>
                <el-button @click="verifyModal.visible = false">取消</el-button>
            </template>
        </el-dialog>

        <!-- 仅退款 / 取消商品并退款弹窗 -->
        <el-dialog v-model="refundModal.visible" :title="refundModal.mode === 'cancel_goods' ? '取消商品并退款' : '仅退款'" width="600px">
            <el-alert
                :title="refundModal.mode === 'cancel_goods' ? '选择当前的退款方式，将会返还跟团商品数量，返还的数量与您选择的取消数量一致' : '选择当前的退款方式，不会取消商品数量'"
                type="info"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />
            <template v-if="refundModal.order">
                <div class="refund-summary-bar">
                    <span>可退¥{{ refundModalMax.toFixed(2) }}，可取消{{ refundModal.order.quantity }}件</span>
                    <span>商品总额：¥{{ refundModal.order.amount.toFixed(2) }}</span>
                    <span>实收：¥{{ refundModal.order.amount.toFixed(2) }}</span>
                </div>
                <el-form label-width="124px" class="nowrap-label-form">
                    <el-form-item label="全选">
                        <el-checkbox v-model="refundModal.checked">
                            {{ refundModal.order.goodsName }}（{{ refundModal.order.skuName }}，¥{{ refundModal.order.amount.toFixed(2) }} × {{ refundModal.order.quantity }}）
                        </el-checkbox>
                    </el-form-item>
                    <el-form-item v-if="refundModal.mode === 'cancel_goods'" label="取消数量（件）">
                        <el-input-number v-model="refundModal.cancelQty" :min="1" :max="Math.max(1, refundModal.order.quantity)" />
                    </el-form-item>
                    <el-form-item label="退款金额（元）">
                        <el-input-number v-model="refundModal.amount" :min="0.01" :max="Math.max(0.01, refundModalMax)" :precision="2" />
                    </el-form-item>
                    <el-form-item label="退款备注">
                        <el-input v-model="refundModal.reason" type="textarea" :rows="2" placeholder="请输入退款原因等信息" />
                    </el-form-item>
                    <el-form-item label="合计">
                        <strong style="color: #f56c6c">共退款¥{{ refundModal.checked ? refundModal.amount.toFixed(2) : '0.00' }}</strong>
                    </el-form-item>
                </el-form>
            </template>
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
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
    fetchOrders,
    fetchGroupCaptainOrders,
    updateOrdersStore,
    shipOrdersRemote,
    shipGroupOrders,
    remarkGroupOrders,
    cancelGroupOrder,
    refundGroupOrder,
    verifyGroupOrder,
    addGroupOrderLogistics,
    exportCsv,
    type OrderChannel,
    type OrderRecord
} from '@/api/dtt/orders'
import { USE_MOCK } from '@/api/dtt/request'

const props = defineProps<{
    channel: Exclude<OrderChannel, 'local_life'>
}>()

const route = useRoute()
const router = useRouter()
const loading = ref(false)
const listError = ref('')
const list = ref<OrderRecord[]>([])
const isGroupChannel = computed(() => props.channel === 'group')
const selectedRows = ref<OrderRecord[]>([])
const page = ref(1)
const pageSize = ref(20)
const activeActivityNo = ref('')

const ACTIVITY_CODE_MAP: Record<string, string> = {
    'ACT-1001': '崇川新鲜草莓产地直发第12期',
    'ACT-1002': '冬日暖心羊肉卷火锅专场',
    'ACT-1003': '年货坚果礼盒提前囤',
    'ACT-2001': '大团团自营生鲜店',
    'ACT-3001': '12月会员积分好礼兑换'
}

// /groups 卡片「订单」入口传入 activity_no=item.id（act_1 / act_2 …），映射到订单所属活动
const GROUP_ACTIVITY_NO_MAP: Record<string, string> = {
    act_1: '崇川新鲜草莓产地直发第12期',
    act_2: '冬日暖心羊肉卷火锅专场'
}

function resolveActivityTitle(q: string): string | undefined {
    return ACTIVITY_CODE_MAP[q] || GROUP_ACTIVITY_NO_MAP[q]
}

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
const aftersaleStatusOptions = ['全部', '已拒绝退款', '退款待处理', '待团长收货', '待团员处理', '已退款', '售后已撤销']

const filters = reactive({
    activitySource: '全部',
    supplyOwner: '',
    activityTitle: '',
    orderType: '',
    orderStatus: '全部',
    shipUrgency: '全部',
    logisticsType: '全部',
    followNoMin: '',
    followNoMax: '',
    keyword: '',
    orderNo: '',
    goodsName: '',
    siteNames: [] as string[],
    virtualPhoneStatus: '全部',
    datePreset: '近3个月内',
    dateRange: [] as string[],
    aftersaleStatus: '全部'
})

const activityOptions = computed(() => [
    ...new Set(list.value.map(i => (props.channel === 'mall' ? i.shopName : i.activityTitle)).filter(Boolean))
])
const supplyOwnerOptions = computed(() => [...new Set(list.value.map(i => i.supplyOwner).filter(Boolean))])
const goodsOptions = computed(() => [...new Set(list.value.map(i => i.goodsName).filter(Boolean))])
const siteOptions = computed(() => [...new Set(list.value.map(i => i.siteName).filter(Boolean))])

function syncActivityNoFromRoute() {
    const q = String(route.query.activity_no || route.query.actNo || '').trim()
    activeActivityNo.value = q
    const mapped = q ? resolveActivityTitle(q) : undefined
    if (mapped) {
        filters.activityTitle = mapped
    }
    page.value = 1
}

watch(
    () => [route.query.activity_no, route.query.actNo],
    () => {
        syncActivityNoFromRoute()
    },
    { immediate: true }
)

function clearActivityNo() {
    activeActivityNo.value = ''
    filters.activityTitle = ''
    if (route.query.activity_no || route.query.actNo) {
        const nextQuery = { ...route.query }
        delete nextQuery.activity_no
        delete nextQuery.actNo
        router.replace({ query: nextQuery })
    }
    page.value = 1
}

function parseFollowNum(val: string): number | null {
    const m = String(val || '').match(/\d+/)
    return m ? Number(m[0]) : null
}

const filteredList = computed(() => {
    return list.value.filter(item => {
        if (activeActivityNo.value) {
            const q = activeActivityNo.value
            const mappedTitle = resolveActivityTitle(q)
            const actNoField = (item as OrderRecord & { activityNo?: string }).activityNo
            const matched =
                actNoField === q ||
                (mappedTitle !== undefined && item.activityTitle === mappedTitle) ||
                item.activityTitle === q
            if (!matched) return false
        }

        if (quickTab.value === '待发货' && item.orderStatus !== '待发货') return false
        if (['超过72小时未发货', '即将逾期发货', '已逾期发货'].includes(quickTab.value) && item.shipUrgency !== quickTab.value) return false
        if (subTab.value === '待退款' && item.aftersaleStatus !== '待退款') return false
        if (subTab.value === '已退款' && item.aftersaleStatus !== '已退款') return false
        if (subTab.value === '已取消' && item.orderStatus !== '已取消') return false
        if (subTab.value === '备注' && !item.remark) return false

        if (props.channel === 'group') {
            if (filters.activitySource === '我发布的' && item.orderType === '帮卖团购') return false
            if (filters.activitySource === '我帮卖的' && item.orderType !== '帮卖团购') return false
            if (filters.supplyOwner && item.supplyOwner !== filters.supplyOwner) return false
            if (filters.orderType && item.orderType !== filters.orderType) return false
        }

        if (filters.activityTitle) {
            const title = props.channel === 'mall' ? item.shopName : item.activityTitle
            if (!title.includes(filters.activityTitle)) return false
        }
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
        if (filters.followNoMin.trim() || filters.followNoMax.trim()) {
            const num = parseFollowNum(item.followNo)
            const minV = parseFollowNum(filters.followNoMin)
            const maxV = parseFollowNum(filters.followNoMax)
            if (num === null) return false
            if (minV !== null && num < minV) return false
            if (maxV !== null && num > maxV) return false
        }
        if (filters.keyword.trim()) {
            const kw = filters.keyword.trim().toLowerCase()
            const hay = [
                item.followNo,
                item.receiverPhone,
                item.virtualPhone,
                item.nickname,
                item.receiverName,
                item.goodsName,
                item.orderNo
            ]
                .join(' ')
                .toLowerCase()
            if (!hay.includes(kw)) return false
        }
        if (filters.orderNo && !item.orderNo.includes(filters.orderNo.trim()) && !item.followNo.includes(filters.orderNo.trim())) return false
        if (filters.goodsName && item.goodsName !== filters.goodsName) return false
        if (filters.siteNames.length > 0 && !filters.siteNames.includes(item.siteName)) return false
        if (filters.virtualPhoneStatus && filters.virtualPhoneStatus !== '全部') {
            if (filters.virtualPhoneStatus === '生效中' && item.virtualPhoneStatus !== '已申请') return false
            if (filters.virtualPhoneStatus === '已失效' && item.virtualPhoneStatus !== '已过期') return false
        }
        if (filters.aftersaleStatus && filters.aftersaleStatus !== '全部') {
            const asMap: Record<string, string[]> = {
                '退款待处理': ['待退款', '退款待处理'],
                '已退款': ['已退款'],
                '已拒绝退款': ['已拒绝退款'],
                '待团长收货': ['待团长收货'],
                '待团员处理': ['待团员处理'],
                '售后已撤销': ['售后已撤销']
            }
            const allowed = asMap[filters.aftersaleStatus] || [filters.aftersaleStatus]
            if (!allowed.includes(item.aftersaleStatus)) return false
        }
        if (filters.dateRange && filters.dateRange.length === 2) {
            const d = item.orderTime.slice(0, 10)
            if (d < filters.dateRange[0] || d > filters.dateRange[1]) return false
        } else if (isGroupChannel.value && filters.datePreset && filters.datePreset !== '全部') {
            const d = item.orderTime.slice(0, 10)
            const start = presetStartDate(filters.datePreset)
            if (start && d && d < start) return false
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

function padDate(n: number) {
    return String(n).padStart(2, '0')
}

function formatDate(d: Date) {
    return `${d.getFullYear()}-${padDate(d.getMonth() + 1)}-${padDate(d.getDate())}`
}

function presetStartDate(preset: string): string {
    const now = new Date()
    const start = new Date(now)
    if (preset === '近7天内') start.setDate(now.getDate() - 6)
    else if (preset === '近1个月内') start.setMonth(now.getMonth() - 1)
    else if (preset === '近3个月内') start.setMonth(now.getMonth() - 3)
    else return ''
    return formatDate(start)
}

function errorMessage(err: unknown, fallback: string) {
    return err instanceof Error && err.message ? err.message : fallback
}

async function loadData() {
    loading.value = true
    if (isGroupChannel.value) listError.value = ''
    try {
        const res = isGroupChannel.value ? await fetchGroupCaptainOrders() : await fetchOrders(props.channel)
        if (isGroupChannel.value && res.code !== 0) {
            throw new Error(res.msg || '团购订单加载失败')
        }
        list.value = res.data || []
    } catch (err) {
        if (isGroupChannel.value) {
            list.value = []
            listError.value = errorMessage(err, '团购订单加载失败')
            ElMessage.error(listError.value)
        } else {
            list.value = []
        }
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
    activeActivityNo.value = ''
    filters.activitySource = '全部'
    filters.supplyOwner = ''
    filters.activityTitle = ''
    filters.orderType = ''
    filters.orderStatus = '全部'
    filters.shipUrgency = '全部'
    filters.logisticsType = '全部'
    filters.followNoMin = ''
    filters.followNoMax = ''
    filters.keyword = ''
    filters.orderNo = ''
    filters.goodsName = ''
    filters.siteNames = []
    filters.virtualPhoneStatus = '全部'
    filters.datePreset = '近3个月内'
    filters.dateRange = []
    filters.aftersaleStatus = '全部'
    page.value = 1
}

function goIncomeDetail() {
    const actNo = activeActivityNo.value || filters.activityTitle || 'ACT-1001'
    router.push({ path: '/data/group_data/analysis/funds', query: { actNo } })
}

function openGoodsDetailHint() {
    const target = filters.goodsName || '全部商品'
    ElMessage.info(`当前筛选商品：${target}`)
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
    try {
        const result = isGroupChannel.value
            ? await shipGroupOrders(shipDialog.targetIds, shipDialog.expressCompany, shipDialog.expressNo.trim())
            : await shipOrdersRemote(shipDialog.targetIds, shipDialog.expressCompany, shipDialog.expressNo.trim())
        const okCount = Number((result as any).succeededCount ?? 0)
        const failCount = Number((result as any).failedCount ?? 0)
        if (isGroupChannel.value) {
            if (okCount <= 0) {
                const reason = Array.isArray((result as any).failed) && (result as any).failed[0]?.reason
                    ? String((result as any).failed[0].reason)
                    : '发货失败'
                ElMessage.error(`发货失败：成功 0 笔，失败 ${failCount || shipDialog.targetIds.length} 笔。${reason}`)
                await loadData()
                return
            }
            shipDialog.visible = false
            if (failCount > 0) {
                ElMessage.warning(`部分发货成功：成功 ${okCount} 笔，失败 ${failCount} 笔`)
            } else {
                ElMessage.success(`发货完成：成功 ${okCount} 笔，失败 ${failCount} 笔`)
            }
            await loadData()
            return
        }
        shipDialog.visible = false
        ElMessage.success(`发货完成：成功 ${okCount || shipDialog.targetIds.length} 笔，失败 ${failCount} 笔`)
        await loadData()
    } catch (err: any) {
        ElMessage.error(err?.message || '发货失败')
    }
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
    try {
        if (isGroupChannel.value && !USE_MOCK) {
            await remarkGroupOrders(remarkDialog.targetIds, remarkDialog.text.trim(), remarkDialog.privateText.trim())
        } else {
            await updateOrdersStore(all =>
                all.map(item =>
                    remarkDialog.targetIds.includes(item.id)
                        ? { ...item, remark: remarkDialog.text.trim(), privateRemark: remarkDialog.privateText.trim() }
                        : item
                )
            )
        }
        remarkDialog.visible = false
        ElMessage.success('备注已保存')
        await loadData()
    } catch (err) {
        ElMessage.error(errorMessage(err, '备注保存失败'))
        if (isGroupChannel.value) await loadData()
    }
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
    }).catch(() => {})
}

function showVirtualPhoneNotice() {
    ElMessageBox.alert('为保护消费者隐私，订单手机号默认展示为中间 4 位打码；需要联系收件人或打单时，可通过「批量申请虚拟号」获取 170 虚拟号。', '虚拟手机号说明', {
        confirmButtonText: '知道了'
    }).catch(() => {})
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

const refundModalMax = computed(() => {
    if (!refundModal.order) return 0
    return Math.max(0, refundModal.order.amount - (refundModal.order.refundAmount || 0))
})

function maskName(name: string) {
    if (!name) return '--'
    return name.slice(0, 1) + '*'.repeat(Math.max(1, name.length - 1))
}

function goOrderDetail(row: OrderRecord) {
    const href = router.resolve({ path: '/orders/order_detail', query: { parent_order_sn: row.orderNo } }).href
    window.open(href, '_blank')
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
    try {
        if (isGroupChannel.value && !USE_MOCK) {
            await addGroupOrderLogistics(id, logisticsModal.expressCompany, logisticsModal.expressNo.trim())
        } else {
            await updateOrdersStore(all =>
                all.map(o =>
                    o.id === id
                        ? { ...o, expressCompany: logisticsModal.expressCompany, expressNo: logisticsModal.expressNo.trim(), orderStatus: '已发货' }
                        : o
                )
            )
        }
        logisticsModal.visible = false
        await loadData()
        ElMessage.success('物流信息已添加')
    } catch (err) {
        ElMessage.error(errorMessage(err, '物流信息保存失败'))
    }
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
    try {
        if (isGroupChannel.value && !USE_MOCK) {
            await verifyGroupOrder(id, addQty)
        } else {
            await updateOrdersStore(all =>
                all.map(o => {
                    if (o.id !== id) return o
                    const nextV = Math.min(o.quantity, o.verifiedQty + addQty)
                    return { ...o, verifiedQty: nextV, orderStatus: nextV >= o.quantity ? '已提货' : '部分提货' }
                })
            )
        }
        verifyModal.visible = false
        await loadData()
        ElMessage.success('商品核销成功')
    } catch (err) {
        ElMessage.error(errorMessage(err, '核销失败'))
    }
}

function openRefundModal(row: OrderRecord, mode: 'only' | 'cancel_goods') {
    refundModal.mode = mode
    refundModal.order = row
    refundModal.checked = true
    refundModal.cancelQty = 1
    refundModal.amount = Math.max(0.01, row.amount - (row.refundAmount || 0))
    refundModal.reason = ''
    refundModal.visible = true
}

async function confirmRefundModal() {
    if (!refundModal.order) return
    if (!refundModal.checked) {
        ElMessage.warning('请先勾选需要退款的商品')
        return
    }
    const id = refundModal.order.id
    const amt = refundModal.amount
    try {
        if (isGroupChannel.value && !USE_MOCK) {
            await refundGroupOrder(id, amt, refundModal.reason.trim() || '团长发起退款', refundModal.mode)
        } else {
            await updateOrdersStore(all =>
                all.map(o => (o.id === id ? { ...o, refundAmount: amt, aftersaleStatus: '已退款' } : o))
            )
        }
        refundModal.visible = false
        await loadData()
        ElMessage.success(refundModal.mode === 'cancel_goods' ? '已提交取消商品并退款' : '已提交仅退款')
    } catch (err) {
        ElMessage.error(errorMessage(err, '退款失败'))
    }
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
    try {
        if (isGroupChannel.value && !USE_MOCK) {
            await cancelGroupOrder(id)
        } else {
            await updateOrdersStore(all => all.map(o => (o.id === id ? { ...o, orderStatus: '已取消' } : o)))
        }
        cancelModal.visible = false
        await loadData()
        ElMessage.success('订单已取消')
    } catch (err) {
        ElMessage.error(errorMessage(err, '取消订单失败'))
    }
}

onMounted(loadData)
</script>

<style scoped>
.dtt-page { padding-right: 66px; } /* 1440/1920 下为右侧悬浮「智能助手/通知」栏预留空间，避免遮挡最右侧按钮与操作列 */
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
.range-input-group,
.search-input-group,
.inline-with-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
}
.range-sep {
    color: #909399;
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
.refund-summary-bar {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    background: #fafafa;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    padding: 10px 12px;
    margin-bottom: 14px;
    font-size: 13px;
    color: #303133;
}
.nowrap-label-form :deep(.el-form-item__label) {
    white-space: nowrap;
}
.pager-row {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 12px;
    margin-top: 16px;
}
.total-text {
    font-size: 13px;
    color: #606266;
}
.verify-table :deep(th.el-table__cell) {
    background: #f5f7fa;
    color: #303133;
    font-weight: 500;
}
.verify-qty {
    margin-left: 10px;
}
.verify-sub {
    margin-left: 6px;
    color: #909399;
}
.verify-stepper {
    display: flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
}

.order-filter-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px 12px; align-items: center; }
.order-filter-grid.channel-integral { grid-template-columns: repeat(5, minmax(0, 1fr)); }
.order-filter-grid :deep(.el-form-item) { margin-bottom: 0; margin-right: 0; }
.order-filter-grid :deep(.el-form-item__label) { font-size: 12px; padding-right: 8px; white-space: nowrap; }
.filter-date-span { grid-column: span 2; }
.order-filter-grid.channel-group .filter-actions-item, .order-filter-grid.channel-mall .filter-actions-item { grid-column: 1 / -1; padding-left: 84px; margin-top: 2px; }
.date-combo-group { display: flex; align-items: center; gap: 6px; width: 100%; }
.range-input-group { display: flex; align-items: center; gap: 4px; width: 100%; }
.inline-with-link { display: flex; align-items: center; gap: 4px; width: 100%; }
.order-tabs-row { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e4e7ed; margin-bottom: 12px; gap: 12px; flex-wrap: wrap; }
.order-tabs-row .order-sub-tabs :deep(.el-tabs__header) { margin-bottom: 0; }
.order-tabs-row .order-sub-tabs :deep(.el-tabs__nav-wrap::after) { display: none; }
.tabs-right-meta { display: flex; align-items: center; gap: 16px; font-size: 12px; color: #606266; white-space: nowrap; }
.refund-limit-hint { color: #303133; font-weight: 500; }
.summary-metric b { color: #303133; font-weight: 600; }
.order-toolbar-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; }
.order-toolbar-row.is-right-only { justify-content: flex-end; }
.order-toolbar-left, .order-toolbar-right { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
.order-toolbar-row :deep(.el-button + .el-button) { margin-left: 0; }
.order-toolbar-row :deep(.el-button--small) { padding: 5px 8px; font-size: 12px; }
.order-compact-table :deep(.cell) { padding: 0 6px; font-size: 12px; line-height: 1.45; }
.recv-inline { display: flex; align-items: center; gap: 3px; flex-wrap: wrap; }
.op-grid-2col { display: grid; grid-template-columns: repeat(2, auto); gap: 2px 6px; align-items: center; justify-content: start; }
.op-grid-2col :deep(.el-button + .el-button) { margin-left: 0; }
</style>
