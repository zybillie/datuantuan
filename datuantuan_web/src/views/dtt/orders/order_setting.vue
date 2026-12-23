<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-tabs v-model="activeTab" class="order-set-tabs">
                <el-tab-pane label="退货地址" name="address" />
                <el-tab-pane label="退货退款设置" name="refund" />
            </el-tabs>

            <template v-if="activeTab === 'address'">
                <div class="sub-title">退货地址</div>
                <div class="addr-toolbar">
                    <div class="addr-toolbar-left">
                        <span class="label-text">搜索地址</span>
                        <el-input v-model="keyword" placeholder="请输入收件人姓名/电话/地址" clearable style="width: 240px" />
                        <el-button type="primary" @click="page = 1">查询</el-button>
                        <el-button @click="keyword = ''; page = 1">重置</el-button>
                    </div>
                    <el-button type="primary" @click="openAddrDialog()">添加地址</el-button>
                </div>

                <el-table :data="pagedAddresses" border style="width: 100%" empty-text="暂无数据">
                    <el-table-column prop="receiverName" label="收件人姓名" width="140" />
                    <el-table-column prop="receiverPhone" label="收件人电话" width="150" />
                    <el-table-column prop="address" label="收件地址" min-width="300" />
                    <el-table-column prop="lastUsedAt" label="最近使用时间" width="160" />
                    <el-table-column label="操作" width="130">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openAddrDialog(row)">编辑</el-button>
                            <el-button link type="primary" @click="deleteAddress(row.id)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>

                <div class="ktt-pagination-bar">
                    <span class="ktt-page-text">共有 {{ filteredAddresses.length }} 条</span>
                    <span class="ktt-page-text">每页</span>
                    <el-select v-model="pageSize" size="small" style="width: 68px" @change="page = 1">
                        <el-option v-for="s in [10, 20]" :key="s" :label="String(s)" :value="s" />
                    </el-select>
                    <span class="ktt-page-text">条</span>
                </div>
            </template>

            <template v-else>
                <div class="refund-block">
                    <div class="block-head">
                        <span class="block-title">退款设置</span>
                        <span class="block-tip">设置后仅针对新开团购生效</span>
                    </div>
                    <el-radio-group v-model="refundPolicy" class="vertical-radios">
                        <el-radio value="允许申请退款">允许申请退款</el-radio>
                        <el-radio value="团购结束后不允许申请">团购结束后不允许申请</el-radio>
                        <el-radio value="订单确认收货7天后不允许申请">订单确认收货7天后不允许申请</el-radio>
                        <el-radio value="订单确认收货15天后不允许申请">订单确认收货15天后不允许申请</el-radio>
                        <el-radio value="订单支付180天后不允许申请">订单支付180天后不允许申请</el-radio>
                    </el-radio-group>
                </div>

                <div class="refund-block" style="margin-top: 24px">
                    <div class="block-head">
                        <span class="block-title">退货设置</span>
                        <span class="block-tip">仅针对功能开启后同意退货的售后单生效</span>
                    </div>
                    <div class="return-switch-row">
                        <span>团员7天未上传退货单号关闭售后</span>
                        <el-switch v-model="autoCloseAfter7Days" />
                    </div>
                </div>

                <div style="margin-top: 24px">
                    <el-button type="primary" @click="ElMessage.success('退货退款设置已保存')">保存</el-button>
                </div>
            </template>
        </div>

        <el-dialog v-model="dialogVisible" :title="editingId ? '编辑地址' : '添加地址'" width="540px">
            <el-form :model="addrForm" label-width="88px">
                <el-form-item label="收货人" required>
                    <el-input v-model="addrForm.receiverName" placeholder="请输入收货人" />
                </el-form-item>
                <el-form-item label="联系电话" required>
                    <el-input v-model="addrForm.receiverPhone" placeholder="请输入联系电话" />
                </el-form-item>
                <el-form-item label="所在地区" required>
                    <el-select v-model="addrForm.region" placeholder="选择省、市、区" style="width: 100%">
                        <el-option label="江苏省/南通市/崇川区" value="江苏省/南通市/崇川区" />
                        <el-option label="江苏省/南通市/通州区" value="江苏省/南通市/通州区" />
                        <el-option label="广东省/广州市/天河区" value="广东省/广州市/天河区" />
                    </el-select>
                </el-form-item>
                <el-form-item label="详细地址" required>
                    <el-input v-model="addrForm.detail" type="textarea" :rows="3" placeholder="请输入详细地址" />
                </el-form-item>
            </el-form>

            <div class="smart-fill-box">
                <div class="smart-title">智能填写</div>
                <div class="smart-example">示例：张三 18888888888 广东省广州市XX区XX街道XX号</div>
                <el-input v-model="smartText" type="textarea" :rows="3" placeholder="粘贴或输入文案，自动识别姓名、电话和地址" />
                <div class="smart-action">
                    <el-button link type="primary" @click="parseSmartText">粘贴并识别</el-button>
                </div>
            </div>

            <template #footer>
                <div class="dialog-footer-center">
                    <el-button type="primary" @click="saveAddress">保存</el-button>
                    <el-button @click="dialogVisible = false">取消</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'

interface ReturnAddr {
    id: string
    receiverName: string
    receiverPhone: string
    region: string
    detail: string
    address: string
    lastUsedAt: string
}

const route = useRoute()
const activeTab = ref(route.query.tab === 'refund' ? 'refund' : 'address')
watch(
    () => route.query.tab,
    val => {
        if (val === 'refund') activeTab.value = 'refund'
    }
)

const keyword = ref('')
const page = ref(1)
const pageSize = ref(20)

const addresses = ref<ReturnAddr[]>([
    {
        id: 'addr_1',
        receiverName: '陈晓梅',
        receiverPhone: '13814628890',
        region: '江苏省/南通市/崇川区',
        detail: '桃园路中南世纪城东门菜鸟驿站旁105号',
        address: '江苏省/南通市/崇川区/桃园路中南世纪城东门菜鸟驿站旁105号',
        lastUsedAt: '-'
    }
])

const filteredAddresses = computed(() => {
    const kw = keyword.value.trim()
    if (!kw) return addresses.value
    return addresses.value.filter(
        a => a.receiverName.includes(kw) || a.receiverPhone.includes(kw) || a.address.includes(kw)
    )
})

const pagedAddresses = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredAddresses.value.slice(start, start + pageSize.value)
})

const refundPolicy = ref('订单支付180天后不允许申请')
const autoCloseAfter7Days = ref(false)

const dialogVisible = ref(false)
const editingId = ref('')
const smartText = ref('')
const addrForm = reactive({
    receiverName: '',
    receiverPhone: '',
    region: '',
    detail: ''
})

function openAddrDialog(row?: ReturnAddr) {
    smartText.value = ''
    if (row) {
        editingId.value = row.id
        addrForm.receiverName = row.receiverName
        addrForm.receiverPhone = row.receiverPhone
        addrForm.region = row.region
        addrForm.detail = row.detail
    } else {
        editingId.value = ''
        addrForm.receiverName = ''
        addrForm.receiverPhone = ''
        addrForm.region = ''
        addrForm.detail = ''
    }
    dialogVisible.value = true
}

function parseSmartText() {
    const parts = smartText.value.trim().split(/\s+/)
    if (parts.length >= 2) {
        addrForm.receiverName = parts[0]
        addrForm.receiverPhone = parts[1]
        if (parts.length >= 3) addrForm.detail = parts.slice(2).join(' ')
        ElMessage.success('已识别收件信息')
    } else {
        ElMessage.info('请按示例格式输入姓名、电话和地址')
    }
}

function saveAddress() {
    if (!addrForm.receiverName.trim() || !addrForm.receiverPhone.trim() || !addrForm.region || !addrForm.detail.trim()) {
        ElMessage.warning('请填写所有必填项')
        return
    }
    const full = addrForm.region + '/' + addrForm.detail.trim()
    if (editingId.value) {
        const t = addresses.value.find(a => a.id === editingId.value)
        if (t) {
            t.receiverName = addrForm.receiverName.trim()
            t.receiverPhone = addrForm.receiverPhone.trim()
            t.region = addrForm.region
            t.detail = addrForm.detail.trim()
            t.address = full
        }
        ElMessage.success('退货地址已更新')
    } else {
        addresses.value.unshift({
            id: 'addr_' + Date.now(),
            receiverName: addrForm.receiverName.trim(),
            receiverPhone: addrForm.receiverPhone.trim(),
            region: addrForm.region,
            detail: addrForm.detail.trim(),
            address: full,
            lastUsedAt: '-'
        })
        ElMessage.success('退货地址已添加')
    }
    dialogVisible.value = false
}

function deleteAddress(id: string) {
    addresses.value = addresses.value.filter(a => a.id !== id)
    ElMessage.success('已删除退货地址')
}
</script>

<style scoped lang="scss">
.order-set-tabs {
    :deep(.el-tabs__header) {
        margin-bottom: 16px;
    }
}
.sub-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2329;
    margin-bottom: 14px;
}
.addr-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
}
.addr-toolbar-left {
    display: flex;
    align-items: center;
    gap: 10px;
}
.label-text {
    font-size: 13px;
    color: #303133;
}
.refund-block {
    padding: 4px 0;
}
.block-head {
    display: flex;
    align-items: baseline;
    gap: 10px;
    margin-bottom: 12px;
}
.block-title {
    font-size: 14px;
    font-weight: 600;
    color: #1f2329;
}
.block-tip {
    font-size: 12px;
    color: #909399;
}
.vertical-radios {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
}
.return-switch-row {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 13px;
    color: #303133;
}
.smart-fill-box {
    background: #f8f9fb;
    border-radius: 4px;
    padding: 12px 14px;
    margin-top: 8px;
}
.smart-title {
    font-size: 13px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 4px;
}
.smart-example {
    font-size: 12px;
    color: #909399;
    margin-bottom: 8px;
}
.smart-action {
    display: flex;
    justify-content: flex-end;
    margin-top: 6px;
}
.dialog-footer-center {
    display: flex;
    justify-content: center;
    gap: 12px;
}
.ktt-pagination-bar {
    margin-top: 14px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
}
.ktt-page-text {
    font-size: 13px;
    color: #606266;
}
</style>
