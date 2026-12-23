<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-tabs v-model="activeTab">
                <el-tab-pane label="退货地址" name="address" />
                <el-tab-pane label="退货退款设置" name="refundRule" />
            </el-tabs>

            <!-- 退货地址 -->
            <template v-if="activeTab === 'address'">
                <div class="dtt-toolbar">
                    <div class="dtt-toolbar-left">
                        <el-input
                            v-model="keyword"
                            placeholder="搜索地址 / 收件人 / 电话"
                            clearable
                            style="width: 260px"
                            @keyup.enter="page = 1"
                        />
                        <el-button type="primary" @click="page = 1">查询</el-button>
                        <el-button @click="keyword = ''; page = 1">重置</el-button>
                    </div>
                    <div class="dtt-toolbar-right">
                        <el-button type="primary" @click="openAddressDialog()">添加地址</el-button>
                    </div>
                </div>

                <el-table :data="pagedAddresses" border stripe style="width: 100%">
                    <el-table-column prop="receiverName" label="收件人姓名" width="140" />
                    <el-table-column prop="receiverPhone" label="收件人电话" width="150" />
                    <el-table-column prop="address" label="收件地址" min-width="280" />
                    <el-table-column prop="lastUsedAt" label="最近使用时间" width="160" align="center" />
                    <el-table-column label="操作" width="140" align="center">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openAddressDialog(row)">编辑</el-button>
                            <el-button link type="danger" @click="deleteAddress(row)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>

                <div class="dtt-pagination">
                    <el-pagination
                        v-model:current-page="page"
                        v-model:page-size="pageSize"
                        :total="filteredAddresses.length"
                        :page-sizes="[10, 20, 50]"
                        layout="total, sizes, prev, pager, next"
                    />
                </div>
            </template>

            <!-- 退货退款设置 -->
            <template v-else>
                <el-form :model="refundRule" label-width="170px" style="max-width: 680px; margin-top: 12px">
                    <el-form-item label="未发货申请仅退款">
                        <el-switch v-model="refundRule.autoApproveUnshipped" active-text="自动同意退款" />
                    </el-form-item>
                    <el-form-item label="超时自动同意退货退款">
                        <el-input-number v-model="refundRule.autoApproveHours" :min="1" :max="168" />
                        <span style="margin-left: 8px; font-size: 13px; color: #606266">小时未处理自动同意</span>
                    </el-form-item>
                    <el-form-item label="支持团员申请修改地址">
                        <el-switch v-model="refundRule.allowModifyAddress" />
                    </el-form-item>
                    <el-form-item label="退货运费承担说明">
                        <el-input v-model="refundRule.freightNote" type="textarea" :rows="3" placeholder="请输入默认退货运费说明" />
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="saveRefundRule">保存设置</el-button>
                    </el-form-item>
                </el-form>
            </template>
        </div>

        <el-dialog v-model="dialogVisible" :title="editingId ? '编辑退货地址' : '添加退货地址'" width="480px">
            <el-form :model="addrForm" label-width="96px">
                <el-form-item label="收件人姓名" required>
                    <el-input v-model="addrForm.receiverName" placeholder="请输入收件人姓名" />
                </el-form-item>
                <el-form-item label="收件人电话" required>
                    <el-input v-model="addrForm.receiverPhone" placeholder="请输入联系电话" />
                </el-form-item>
                <el-form-item label="收件地址" required>
                    <el-input v-model="addrForm.address" type="textarea" :rows="3" placeholder="如：江苏省/南通市/崇川区/..." />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" @click="saveAddress">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

interface ReturnAddress {
    id: number
    receiverName: string
    receiverPhone: string
    address: string
    lastUsedAt: string
}

const ADDR_KEY = 'order_setting_addresses'
const RULE_KEY = 'order_setting_refund_rule'

const activeTab = ref<'address' | 'refundRule'>('address')
const keyword = ref('')
const page = ref(1)
const pageSize = ref(10)

const addresses = ref<ReturnAddress[]>(
    loadMockData<ReturnAddress[]>(ADDR_KEY, [
        {
            id: 1,
            receiverName: '陈晓梅',
            receiverPhone: '138****0000',
            address: '江苏省/南通市/崇川区/中南世纪城28幢105室鲜果邻里仓',
            lastUsedAt: '-'
        }
    ])
)

const refundRule = reactive(
    loadMockData(RULE_KEY, {
        autoApproveUnshipped: true,
        autoApproveHours: 48,
        allowModifyAddress: true,
        freightNote: '商品质量问题由团长承担退货运费，非质量问题退货由团员自行承担。'
    })
)

const filteredAddresses = computed(() => {
    const kw = keyword.value.trim().toLowerCase()
    if (!kw) return addresses.value
    return addresses.value.filter(
        a => a.receiverName.toLowerCase().includes(kw) || a.receiverPhone.includes(kw) || a.address.toLowerCase().includes(kw)
    )
})

const pagedAddresses = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredAddresses.value.slice(start, start + pageSize.value)
})

const dialogVisible = ref(false)
const editingId = ref<number | null>(null)
const addrForm = reactive({ receiverName: '', receiverPhone: '', address: '' })

function openAddressDialog(row?: ReturnAddress) {
    if (row) {
        editingId.value = row.id
        addrForm.receiverName = row.receiverName
        addrForm.receiverPhone = row.receiverPhone
        addrForm.address = row.address
    } else {
        editingId.value = null
        addrForm.receiverName = ''
        addrForm.receiverPhone = ''
        addrForm.address = ''
    }
    dialogVisible.value = true
}

async function saveAddress() {
    if (!addrForm.receiverName.trim() || !addrForm.receiverPhone.trim() || !addrForm.address.trim()) {
        ElMessage.warning('请完整填写收件人、电话和收件地址')
        return
    }
    if (editingId.value) {
        const target = addresses.value.find(a => a.id === editingId.value)
        if (target) {
            target.receiverName = addrForm.receiverName.trim()
            target.receiverPhone = addrForm.receiverPhone.trim()
            target.address = addrForm.address.trim()
        }
    } else {
        addresses.value.unshift({
            id: Date.now(),
            receiverName: addrForm.receiverName.trim(),
            receiverPhone: addrForm.receiverPhone.trim(),
            address: addrForm.address.trim(),
            lastUsedAt: '-'
        })
    }
    await dttRequest({ url: '/orders/order_setting/address', method: 'post', data: addresses.value }, () => {
        saveMockData(ADDR_KEY, addresses.value)
        return true
    })
    dialogVisible.value = false
    ElMessage.success('退货地址已保存')
}

async function deleteAddress(row: ReturnAddress) {
    await ElMessageBox.confirm(`确认删除「${row.receiverName}」的退货地址吗？`, '提示', { type: 'warning' })
    addresses.value = addresses.value.filter(a => a.id !== row.id)
    saveMockData(ADDR_KEY, addresses.value)
    ElMessage.success('已删除')
}

async function saveRefundRule() {
    await dttRequest({ url: '/orders/order_setting/refund_rule', method: 'post', data: { ...refundRule } }, () => {
        saveMockData(RULE_KEY, JSON.parse(JSON.stringify(refundRule)))
        return true
    })
    ElMessage.success('退货退款设置已保存')
}
</script>