<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="breadcrumb-row">
                <el-button link type="primary" @click="router.back()">← 返回</el-button>
                <span class="breadcrumb-text">订单管理 &gt; 订单详情</span>
            </div>

            <div class="status-header">
                <div class="status-left">
                    <span class="status-label">订单状态：</span>
                    <el-tag type="success" size="large">{{ order.orderStatus }}</el-tag>
                </div>
                <div class="status-actions">
                    <el-button type="primary" plain @click="openRefundDialog('only')">退款</el-button>
                    <el-button type="danger" plain @click="openRefundDialog('cancel_goods')">取消商品并退款</el-button>
                </div>
            </div>
        </div>

        <div class="dtt-card">
            <div class="section-header">
                <span class="section-title">订单信息</span>
                <el-button link type="primary" @click="copyOrderInfo">复制订单信息</el-button>
            </div>
            <div class="info-grid">
                <div class="info-col">
                    <div class="col-title">基本信息</div>
                    <div class="field-row"><span>下单团员：</span><span>{{ order.nickname }} / {{ order.followNo }}</span></div>
                    <div class="field-row"><span>下单时间：</span><span>{{ order.orderTime }}</span></div>
                    <div class="field-row"><span>活动标题：</span><span>{{ order.activityTitle }}</span></div>
                    <div class="field-row"><span>所属团长：</span><span>{{ order.ownerName }}</span></div>
                    <div class="field-row"><span>实付金额：</span><strong>¥{{ order.amount.toFixed(2) }}</strong></div>
                    <div class="field-row"><span>订单状态：</span><span>{{ order.orderStatus }}</span></div>
                    <div class="field-row">
                        <span>订单编号：</span>
                        <span>{{ order.orderNo }}</span>
                        <el-button link type="primary" size="small" style="margin-left: 6px" @click="copyText(order.orderNo, '订单编号已复制')">复制</el-button>
                    </div>
                </div>
                <div class="info-col">
                    <div class="col-title-row">
                        <span class="col-title">收货信息</span>
                        <el-button link type="primary" size="small" @click="openEditRecv">编辑</el-button>
                    </div>
                    <div class="field-row">
                        <span>联系人：</span>
                        <span>{{ showFullName ? order.receiverName : maskName(order.receiverName) }}</span>
                        <el-button link type="primary" size="small" style="margin-left: 6px" @click="showFullName = !showFullName">
                            {{ showFullName ? '隐藏' : '查看' }}
                        </el-button>
                    </div>
                    <div class="field-row">
                        <span>联系电话：</span>
                        <span>{{ maskPhone(order.receiverPhone) }}</span>
                        <el-tag type="success" size="small" effect="plain" style="margin-left: 6px">虚拟号生效中</el-tag>
                    </div>
                    <div class="field-row"><span>详细地址：</span><span>{{ order.address }}</span></div>
                </div>
            </div>
        </div>

        <div class="dtt-card">
            <div class="section-header"><span class="section-title">商品信息</span></div>
            <el-table :data="[order]" border>
                <el-table-column prop="goodsName" label="商品名" min-width="200" />
                <el-table-column prop="skuName" label="规格" width="160" />
                <el-table-column label="商品单价" width="110">
                    <template #default="{ row }">¥{{ (row.amount / Math.max(row.quantity, 1)).toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="quantity" label="数量" width="90" />
                <el-table-column label="商品金额" width="120">
                    <template #default="{ row }">¥{{ row.amount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="实付金额" min-width="210">
                    <template #default="{ row }">
                        商品金额：￥{{ row.amount.toFixed(2) }} 已团：{{ row.quantity }}件 共计：¥{{ row.amount.toFixed(2) }}
                    </template>
                </el-table-column>
            </el-table>
        </div>

        <div class="dtt-card">
            <div class="section-header">
                <span class="section-title">备注信息</span>
                <el-button link type="primary" @click="openRemarkDialog">增加备注</el-button>
            </div>
            <div class="field-row"><span>团员备注：</span><span>无</span></div>
            <div class="field-row"><span>团长备注：</span><span>{{ order.remark || '无' }}</span></div>
            <div class="field-row"><span>私密备注：</span><span>{{ privateRemark || '无' }}</span></div>
        </div>

        <div class="dtt-card">
            <div class="section-header">
                <span class="section-title">物流信息</span>
                <el-button link type="primary" @click="openLogisticsDialog">添加物流信息</el-button>
            </div>
            <div class="field-row"><span>物流方式：</span><span>{{ order.logisticsType }}</span></div>
            <div v-if="order.expressCompany || order.expressNo" class="field-row">
                <span>快递信息：</span><span>{{ order.expressCompany }} {{ order.expressNo }}</span>
            </div>
        </div>

        <div class="dtt-card">
            <div class="section-header"><span class="section-title">操作记录</span></div>
            <el-tabs v-model="logTab">
                <el-tab-pane label="备注记录" name="remark" />
                <el-tab-pane label="发货记录" name="ship" />
                <el-tab-pane label="核销记录" name="verify" />
                <el-tab-pane label="改地址记录" name="address" />
            </el-tabs>
            <el-table :data="activeLogs" border empty-text="暂无数据">
                <el-table-column prop="operator" label="操作人" width="160" />
                <el-table-column prop="info" label="操作信息" min-width="300" />
                <el-table-column prop="time" label="操作时间" width="180" />
            </el-table>
        </div>

        <!-- 退款 / 取消商品并退款弹窗 -->
        <el-dialog v-model="refundDialog.visible" :title="refundDialog.mode === 'cancel_goods' ? '取消商品并退款' : '退款'" width="560px">
            <el-alert
                :title="refundDialog.mode === 'cancel_goods' ? '选择当前的退款方式，将会返还跟团商品数量，返还的数量与您选择的取消数量一致' : '选择当前的退款方式，不会取消商品数量'"
                type="info"
                show-icon
                :closable="false"
                style="margin-bottom: 14px"
            />
            <el-form label-width="110px">
                <el-form-item label="全选">
                    <el-checkbox v-model="refundDialog.checked">{{ order.goodsName }}（¥{{ order.amount.toFixed(2) }} × {{ order.quantity }}）</el-checkbox>
                </el-form-item>
                <el-form-item v-if="refundDialog.mode === 'cancel_goods'" label="取消数量（件）">
                    <el-input-number v-model="refundDialog.cancelQty" :min="1" :max="order.quantity" />
                </el-form-item>
                <el-form-item label="退款金额（元）">
                    <el-input-number v-model="refundDialog.amount" :min="0.01" :max="order.amount" :precision="2" />
                </el-form-item>
                <el-form-item label="退款备注">
                    <el-input v-model="refundDialog.reason" type="textarea" :rows="2" placeholder="请输入退款原因等信息" />
                </el-form-item>
                <el-form-item label="合计">
                    <strong style="color: #f56c6c">共退款¥{{ refundDialog.checked ? refundDialog.amount.toFixed(2) : '0.00' }}</strong>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="refundDialog.visible = false">取消</el-button>
                <el-button type="primary" @click="submitRefund">提交</el-button>
            </template>
        </el-dialog>

        <!-- 修改收件信息弹窗 -->
        <el-dialog v-model="recvDialog.visible" title="修改收件信息" width="540px">
            <el-form label-width="96px">
                <el-form-item label="收货人" required>
                    <el-input v-model="recvDialog.name" placeholder="请输入收货人姓名" />
                </el-form-item>
                <el-form-item label="联系电话" required>
                    <el-input v-model="recvDialog.phone" placeholder="请输入联系电话" />
                </el-form-item>
                <el-form-item label="位置" required>
                    <el-input v-model="recvDialog.region" placeholder="省 / 市 / 区" />
                </el-form-item>
                <el-form-item label="详细地址" required>
                    <el-input v-model="recvDialog.address" placeholder="请输入详细地址" />
                </el-form-item>
                <el-form-item label="智能填写">
                    <el-input
                        v-model="recvDialog.smartText"
                        type="textarea"
                        :rows="2"
                        placeholder="示例：张三 188****8888 广东省广州市XX区XX街道XX号"
                    />
                    <el-button size="small" style="margin-top: 6px" @click="parseSmartAddress">粘贴并识别</el-button>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="recvDialog.visible = false">取消</el-button>
                <el-button type="primary" @click="saveRecv">保存</el-button>
            </template>
        </el-dialog>

        <!-- 修改备注弹窗 -->
        <el-dialog v-model="remarkDialog.visible" title="修改备注" width="500px">
            <el-form label-position="top">
                <el-form-item label="团长备注（团员可见）">
                    <el-input v-model="remarkDialog.sellerRemark" type="textarea" :rows="3" placeholder="请输入" />
                    <el-button size="small" style="margin-top: 6px" @click="ElMessage.info('已选择备注图片上传')">上传图片</el-button>
                </el-form-item>
                <el-form-item label="私密备注（仅本团长可见）">
                    <el-input v-model="remarkDialog.privateRemark" type="textarea" :rows="3" placeholder="请输入" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="remarkDialog.visible = false">取消</el-button>
                <el-button type="primary" @click="saveRemark">确认</el-button>
            </template>
        </el-dialog>

        <!-- 添加物流信息弹窗 -->
        <el-dialog v-model="logisticsDialog.visible" title="添加物流信息" width="440px">
            <el-form label-width="88px">
                <el-form-item label="快递单号" required>
                    <el-input v-model="logisticsDialog.expressNo" placeholder="请输入" />
                </el-form-item>
                <el-form-item label="快递公司" required>
                    <el-select v-model="logisticsDialog.expressCompany" placeholder="请选择" style="width: 100%">
                        <el-option label="顺丰速运" value="顺丰速运" />
                        <el-option label="中通快递" value="中通快递" />
                        <el-option label="圆通速递" value="圆通速递" />
                        <el-option label="韵达快递" value="韵达快递" />
                        <el-option label="京东物流" value="京东物流" />
                    </el-select>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="logisticsDialog.visible = false">取消</el-button>
                <el-button type="primary" @click="saveLogistics">确认</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { fetchOrders, updateOrdersStore, type OrderRecord } from '@/api/dtt/orders'

const route = useRoute()
const router = useRouter()

const allOrders = ref<OrderRecord[]>([])
const showFullName = ref(false)
const privateRemark = ref('')
const logTab = ref<'remark' | 'ship' | 'verify' | 'address'>('remark')

const opLogs = reactive<Record<string, { operator: string; info: string; time: string }[]>>({
    remark: [],
    ship: [],
    verify: [],
    address: []
})

const fallbackOrder: OrderRecord = {
    id: 'ORD-LIVE-1',
    orderNo: '261223-066542650982348',
    channel: 'group',
    activityTitle: '取快递 方便',
    shopName: '我的好货',
    ownerName: '鲜果邻里严选',
    supplyOwner: '鲜果邻里严选',
    followNo: '#1',
    nickname: 'Biu biu',
    receiverName: '尹小敏',
    receiverPhone: '18012345055',
    virtualPhone: '180****5055',
    virtualPhoneStatus: '已申请',
    address: '江苏省南通市崇川区工农路88号',
    siteName: '',
    goodsName: '邻里代取快递服务',
    skuName: '标准件',
    quantity: 1,
    verifiedQty: 0,
    amount: 1.0,
    refundAmount: 0,
    logisticsType: '快递物流',
    expressCompany: '',
    expressNo: '',
    remark: '',
    orderTime: '2026-12-23 11:32:52',
    orderStatus: '待发货',
    aftersaleStatus: '无售后',
    shipUrgency: '正常',
    orderType: '普通团购'
}

const order = ref<OrderRecord>({ ...fallbackOrder })

const activeLogs = computed(() => opLogs[logTab.value] || [])

const refundDialog = reactive({
    visible: false,
    mode: 'only' as 'only' | 'cancel_goods',
    checked: true,
    cancelQty: 1,
    amount: 1,
    reason: ''
})

const recvDialog = reactive({
    visible: false,
    name: '',
    phone: '',
    region: '江苏省/南通市/崇川区',
    address: '',
    smartText: ''
})

const remarkDialog = reactive({
    visible: false,
    sellerRemark: '',
    privateRemark: ''
})

const logisticsDialog = reactive({
    visible: false,
    expressNo: '',
    expressCompany: ''
})

function nowStr() {
    return new Date().toLocaleString('zh-CN', { hour12: false })
}

function maskName(name: string) {
    if (!name) return '--'
    return name.slice(0, 1) + '*'.repeat(Math.max(1, name.length - 1))
}

function maskPhone(phone: string) {
    if (!phone || phone.length < 7) return phone || '--'
    return `${phone.slice(0, 3)}****${phone.slice(-4)}`
}

async function copyText(text: string, msg: string) {
    try {
        await navigator.clipboard.writeText(text)
    } catch {
        // fallback ignored
    }
    ElMessage.success(msg)
}

function copyOrderInfo() {
    const text = `订单号：${order.value.orderNo}\n活动：${order.value.activityTitle}\n商品：${order.value.goodsName} × ${order.value.quantity}\n收件人：${order.value.receiverName} ${maskPhone(order.value.receiverPhone)}\n地址：${order.value.address}`
    copyText(text, '订单信息已复制')
}

function openRefundDialog(mode: 'only' | 'cancel_goods') {
    refundDialog.mode = mode
    refundDialog.checked = true
    refundDialog.cancelQty = 1
    refundDialog.amount = order.value.amount
    refundDialog.reason = ''
    refundDialog.visible = true
}

function submitRefund() {
    order.value.refundAmount = refundDialog.amount
    order.value.aftersaleStatus = '已退款'
    updateOrdersStore(all => all.map(o => o.id === order.value.id ? { ...order.value } : o))
    refundDialog.visible = false
    ElMessage.success(refundDialog.mode === 'cancel_goods' ? '已提交取消商品并退款' : '已提交仅退款')
}

function openEditRecv() {
    recvDialog.name = order.value.receiverName
    recvDialog.phone = order.value.receiverPhone
    recvDialog.region = '江苏省/南通市/崇川区'
    recvDialog.address = order.value.address
    recvDialog.smartText = ''
    recvDialog.visible = true
}

function parseSmartAddress() {
    const parts = recvDialog.smartText.trim().split(/\s+/)
    if (parts[0]) recvDialog.name = parts[0]
    if (parts[1]) recvDialog.phone = parts[1]
    if (parts.length > 2) recvDialog.address = parts.slice(2).join(' ')
    ElMessage.success('已识别并填充收件信息')
}

function saveRecv() {
    order.value.receiverName = recvDialog.name.trim()
    order.value.receiverPhone = recvDialog.phone.trim()
    order.value.address = recvDialog.address.trim()
    opLogs.address.unshift({ operator: '团长', info: `修改收件信息为：${order.value.receiverName} ${order.value.address}`, time: nowStr() })
    updateOrdersStore(all => all.map(o => o.id === order.value.id ? { ...order.value } : o))
    recvDialog.visible = false
    ElMessage.success('收件信息已保存')
}

function openRemarkDialog() {
    remarkDialog.sellerRemark = order.value.remark || ''
    remarkDialog.privateRemark = privateRemark.value
    remarkDialog.visible = true
}

function saveRemark() {
    order.value.remark = remarkDialog.sellerRemark.trim()
    privateRemark.value = remarkDialog.privateRemark.trim()
    opLogs.remark.unshift({ operator: '团长', info: `更新备注：${order.value.remark || '无'}`, time: nowStr() })
    updateOrdersStore(all => all.map(o => o.id === order.value.id ? { ...order.value } : o))
    remarkDialog.visible = false
    ElMessage.success('备注已保存')
}

function openLogisticsDialog() {
    logisticsDialog.expressNo = order.value.expressNo || ''
    logisticsDialog.expressCompany = order.value.expressCompany || ''
    logisticsDialog.visible = true
}

function saveLogistics() {
    if (!logisticsDialog.expressNo.trim() || !logisticsDialog.expressCompany) {
        ElMessage.warning('请填写快递单号并选择快递公司')
        return
    }
    order.value.expressNo = logisticsDialog.expressNo.trim()
    order.value.expressCompany = logisticsDialog.expressCompany
    order.value.orderStatus = '已发货'
    opLogs.ship.unshift({ operator: '团长', info: `添加物流：${order.value.expressCompany} ${order.value.expressNo}`, time: nowStr() })
    updateOrdersStore(all => all.map(o => o.id === order.value.id ? { ...order.value } : o))
    logisticsDialog.visible = false
    ElMessage.success('物流信息已添加')
}

onMounted(async () => {
    const res = await fetchOrders()
    const list = res.data || []
    allOrders.value = list
    const sn = String(route.query.parent_order_sn || route.query.order_no || '')
    const matched = list.find(o => o.orderNo === sn || o.id === sn)
    if (matched) {
        order.value = matched
    } else if (list.length) {
        order.value = list[0]
    }
})
</script>

<style scoped>
.dtt-page { padding: 16px; display: flex; flex-direction: column; gap: 12px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.breadcrumb-row { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
.breadcrumb-text { font-size: 14px; color: #606266; font-weight: 500; }
.status-header { display: flex; justify-content: space-between; align-items: center; }
.status-left { display: flex; align-items: center; gap: 8px; }
.status-label { font-size: 15px; font-weight: 600; color: #303133; }
.status-actions { display: flex; gap: 8px; }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.section-title { font-size: 15px; font-weight: 600; color: #303133; }
.info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px; }
.info-col { background: #fafafa; padding: 14px 16px; border-radius: 4px; }
.col-title-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.col-title { font-size: 14px; font-weight: 600; color: #303133; margin-bottom: 8px; }
.field-row { font-size: 13px; color: #606266; line-height: 2; display: flex; align-items: center; flex-wrap: wrap; }
</style>
