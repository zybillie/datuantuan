<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-tabs v-model="activeStatus" @tab-change="onStatusTabChange">
                <el-tab-pane label="全部" name="" />
                <el-tab-pane label="待发货" name="pending_ship" />
                <el-tab-pane label="已发货" name="shipped" />
                <el-tab-pane label="已核销" name="verified" />
                <el-tab-pane label="已取消" name="cancelled" />
            </el-tabs>

            <el-alert
                v-if="pageError"
                type="error"
                :title="pageError"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />

            <el-form :model="query" inline class="filter-form">
                <el-form-item label="关键词">
                    <el-input
                        v-model="query.keyword"
                        placeholder="订单号 / 商品 / 收件人 / 手机号"
                        clearable
                        style="width: 260px"
                        @keyup.enter="searchOrders"
                    />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="searchOrders">查询</el-button>
                    <el-button @click="resetQuery">重置</el-button>
                    <el-button @click="loadOrders">刷新</el-button>
                </el-form-item>
            </el-form>

            <el-table v-loading="loading" :data="orders" border stripe empty-text="暂无积分兑换订单">
                <el-table-column label="订单" min-width="180">
                    <template #default="{ row }">
                        <div>{{ row.orderSn }}</div>
                        <div class="sub-text">{{ formatApiDateTime(row.createdAt) }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="商品" min-width="200">
                    <template #default="{ row }">
                        <div class="goods-cell">
                            <el-image v-if="row.goodsCover" :src="row.goodsCover" fit="cover" class="goods-cover" />
                            <div>
                                <div>{{ row.goodsTitle }}</div>
                                <div class="sub-text">x{{ row.quantity }} · {{ row.totalPoints }} 积分</div>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="买家" min-width="140">
                    <template #default="{ row }">
                        <div>{{ row.buyerNickname || '--' }}</div>
                        <div class="sub-text">{{ row.buyerPhone || '--' }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="履约" width="100">
                    <template #default="{ row }">{{ fulfillTypeLabel(row.fulfillType) }}</template>
                </el-table-column>
                <el-table-column label="收件信息" min-width="180">
                    <template #default="{ row }">
                        <template v-if="row.fulfillType === 'express'">
                            <div>{{ row.receiverName || '--' }} {{ row.receiverPhone }}</div>
                            <div class="sub-text">{{ row.receiverAddress || '--' }}</div>
                        </template>
                        <template v-else>
                            <div>核销码 {{ row.verifyCode || '--' }}</div>
                        </template>
                    </template>
                </el-table-column>
                <el-table-column label="物流 / 核销" min-width="150">
                    <template #default="{ row }">
                        <div v-if="row.expressCompany || row.expressNo">{{ row.expressCompany }} {{ row.expressNo }}</div>
                        <div v-else-if="row.verifiedAt">核销于 {{ formatApiDateTime(row.verifiedAt) }}</div>
                        <div v-else-if="row.cancelReason">{{ row.cancelReason }}</div>
                        <div v-else class="sub-text">--</div>
                    </template>
                </el-table-column>
                <el-table-column label="状态" width="90">
                    <template #default="{ row }">
                        <el-tag :type="statusTagType(row.status)" size="small">{{ pointsOrderStatusLabel(row.status) }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="200" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="openDetail(row)">详情</el-button>
                        <el-button
                            v-if="row.status === 'pending_ship' && row.fulfillType === 'express'"
                            link
                            type="primary"
                            @click="openShipDialog(row)"
                        >
                            发货
                        </el-button>
                        <el-button
                            v-if="canVerify(row)"
                            link
                            type="primary"
                            @click="openVerifyDialog(row)"
                        >
                            核销
                        </el-button>
                        <el-button
                            v-if="row.status === 'pending_ship' || row.status === 'shipped'"
                            link
                            type="danger"
                            @click="openCancelDialog(row)"
                        >
                            取消
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="dtt-pagination">
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :page-sizes="[10, 20, 50, 100]"
                    layout="total, sizes, prev, pager, next"
                    :total="total"
                    @current-change="loadOrders"
                    @size-change="onPageSizeChange"
                />
            </div>
        </div>

        <el-dialog v-model="detailVisible" title="兑换订单详情" width="560px">
            <el-descriptions v-if="activeOrder" :column="1" border>
                <el-descriptions-item label="订单号">{{ activeOrder.orderSn }}</el-descriptions-item>
                <el-descriptions-item label="商品">{{ activeOrder.goodsTitle }} × {{ activeOrder.quantity }}</el-descriptions-item>
                <el-descriptions-item label="消耗积分">{{ activeOrder.totalPoints }}（单价 {{ activeOrder.unitPoints }}）</el-descriptions-item>
                <el-descriptions-item label="买家">{{ activeOrder.buyerNickname || '--' }} {{ activeOrder.buyerPhone }}</el-descriptions-item>
                <el-descriptions-item label="履约方式">{{ fulfillTypeLabel(activeOrder.fulfillType) }}</el-descriptions-item>
                <el-descriptions-item label="状态">{{ pointsOrderStatusLabel(activeOrder.status) }}</el-descriptions-item>
                <el-descriptions-item label="收件人">{{ activeOrder.receiverName || '--' }} {{ activeOrder.receiverPhone }}</el-descriptions-item>
                <el-descriptions-item label="收件地址">{{ activeOrder.receiverAddress || '--' }}</el-descriptions-item>
                <el-descriptions-item label="快递">{{ activeOrder.expressCompany || '--' }} {{ activeOrder.expressNo }}</el-descriptions-item>
                <el-descriptions-item label="核销码">{{ activeOrder.verifyCode || '--' }}</el-descriptions-item>
                <el-descriptions-item label="备注">{{ activeOrder.remark || '--' }}</el-descriptions-item>
                <el-descriptions-item label="下单时间">{{ formatApiDateTime(activeOrder.createdAt) }}</el-descriptions-item>
                <el-descriptions-item label="发货时间">{{ formatApiDateTime(activeOrder.shippedAt) }}</el-descriptions-item>
                <el-descriptions-item label="核销时间">{{ formatApiDateTime(activeOrder.verifiedAt) }}</el-descriptions-item>
                <el-descriptions-item label="取消时间">{{ formatApiDateTime(activeOrder.cancelledAt) }}</el-descriptions-item>
                <el-descriptions-item label="取消原因">{{ activeOrder.cancelReason || '--' }}</el-descriptions-item>
            </el-descriptions>
        </el-dialog>

        <el-dialog v-model="shipVisible" title="兑换订单发货" width="460px" destroy-on-close>
            <el-form :model="shipForm" label-width="90px">
                <el-form-item label="快递公司">
                    <el-input v-model="shipForm.expressCompany" maxlength="60" placeholder="选填" />
                </el-form-item>
                <el-form-item label="运单号">
                    <el-input v-model="shipForm.expressNo" maxlength="80" placeholder="选填" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="shipVisible = false">取消</el-button>
                <el-button type="primary" :loading="acting" @click="submitShip">确认发货</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="verifyVisible" title="核销兑换订单" width="460px" destroy-on-close>
            <el-form :model="verifyForm" label-width="90px">
                <el-form-item label="核销码">
                    <el-input v-model="verifyForm.verifyCode" placeholder="如订单有核销码请填写" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="verifyVisible = false">取消</el-button>
                <el-button type="primary" :loading="acting" @click="submitVerify">确认核销</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="cancelVisible" title="取消兑换订单" width="460px" destroy-on-close>
            <el-form :model="cancelForm" label-width="90px">
                <el-form-item label="取消原因">
                    <el-input v-model="cancelForm.reason" type="textarea" :rows="3" maxlength="200" show-word-limit placeholder="选填" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="cancelVisible = false">再想想</el-button>
                <el-button type="danger" :loading="acting" @click="submitCancel">确认取消并退回积分</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
    cancelPointsOrder,
    fetchPointsOrders,
    formatApiDateTime,
    fulfillTypeLabel,
    pointsOrderStatusLabel,
    shipPointsOrder,
    verifyPointsOrder,
    type PointsOrder,
    type PointsOrderStatus,
} from '@/api/dtt/membershipPoints'

const loading = ref(false)
const acting = ref(false)
const pageError = ref('')
const orders = ref<PointsOrder[]>([])
const page = ref(1)
const pageSize = ref(20)
const total = ref(0)
const activeStatus = ref<PointsOrderStatus | ''>('')
const query = reactive({ keyword: '' })

const detailVisible = ref(false)
const shipVisible = ref(false)
const verifyVisible = ref(false)
const cancelVisible = ref(false)
const activeOrder = ref<PointsOrder | null>(null)
const shipForm = reactive({ expressCompany: '', expressNo: '' })
const verifyForm = reactive({ verifyCode: '' })
const cancelForm = reactive({ reason: '' })

function errorMessage(err: unknown, fallback: string): string {
    return err instanceof Error && err.message ? err.message : fallback
}

function statusTagType(status: PointsOrderStatus): 'warning' | 'success' | 'info' | 'danger' {
    if (status === 'pending_ship') return 'warning'
    if (status === 'shipped') return 'success'
    if (status === 'verified') return 'info'
    return 'danger'
}

function canVerify(row: PointsOrder): boolean {
    if (row.status !== 'pending_ship' && row.status !== 'shipped') return false
    return row.fulfillType === 'verify' || row.status === 'shipped'
}

async function loadOrders() {
    loading.value = true
    pageError.value = ''
    try {
        const result = await fetchPointsOrders({
            page: page.value,
            pageSize: pageSize.value,
            status: activeStatus.value,
            keyword: query.keyword.trim(),
        })
        orders.value = result.list
        total.value = result.total
        page.value = result.page
        pageSize.value = result.pageSize
    } catch (err) {
        orders.value = []
        total.value = 0
        pageError.value = errorMessage(err, '积分兑换订单加载失败')
        ElMessage.error(pageError.value)
    } finally {
        loading.value = false
    }
}

function onStatusTabChange() {
    page.value = 1
    void loadOrders()
}

function searchOrders() {
    page.value = 1
    void loadOrders()
}

function resetQuery() {
    query.keyword = ''
    activeStatus.value = ''
    page.value = 1
    void loadOrders()
}

function onPageSizeChange() {
    page.value = 1
    void loadOrders()
}

function openDetail(row: PointsOrder) {
    activeOrder.value = row
    detailVisible.value = true
}

function openShipDialog(row: PointsOrder) {
    activeOrder.value = row
    shipForm.expressCompany = row.expressCompany
    shipForm.expressNo = row.expressNo
    shipVisible.value = true
}

function openVerifyDialog(row: PointsOrder) {
    activeOrder.value = row
    verifyForm.verifyCode = ''
    verifyVisible.value = true
}

function openCancelDialog(row: PointsOrder) {
    activeOrder.value = row
    cancelForm.reason = ''
    cancelVisible.value = true
}

async function submitShip() {
    if (!activeOrder.value) return
    acting.value = true
    try {
        await shipPointsOrder(activeOrder.value.id, {
            expressCompany: shipForm.expressCompany.trim() || undefined,
            expressNo: shipForm.expressNo.trim() || undefined,
        })
        ElMessage.success('订单已发货')
        shipVisible.value = false
        await loadOrders()
    } catch (err) {
        ElMessage.error(errorMessage(err, '发货失败'))
    } finally {
        acting.value = false
    }
}

async function submitVerify() {
    if (!activeOrder.value) return
    acting.value = true
    try {
        await verifyPointsOrder(activeOrder.value.id, {
            verifyCode: verifyForm.verifyCode.trim() || undefined,
        })
        ElMessage.success('订单已核销')
        verifyVisible.value = false
        await loadOrders()
    } catch (err) {
        ElMessage.error(errorMessage(err, '核销失败'))
    } finally {
        acting.value = false
    }
}

async function submitCancel() {
    if (!activeOrder.value) return
    acting.value = true
    try {
        const result = await cancelPointsOrder(activeOrder.value.id, {
            reason: cancelForm.reason.trim() || undefined,
        })
        ElMessage.success(`订单已取消，退回 ${result.refundedPoints} 积分，买家余额 ${result.pointsBalanceAfter}`)
        cancelVisible.value = false
        await loadOrders()
    } catch (err) {
        ElMessage.error(errorMessage(err, '取消订单失败'))
    } finally {
        acting.value = false
    }
}

onMounted(() => {
    void loadOrders()
})
</script>

<style scoped lang="scss">
.filter-form {
    margin-bottom: 8px;
}
.goods-cell {
    display: flex;
    align-items: center;
    gap: 8px;
}
.goods-cover {
    width: 40px;
    height: 40px;
    border-radius: 4px;
    flex-shrink: 0;
}
.sub-text {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
}
</style>
