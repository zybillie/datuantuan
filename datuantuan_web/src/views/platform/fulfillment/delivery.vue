<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">发货与预售履约</h1>
                <p class="platform-page-desc">追踪物流单号、72h 发货率与预售履约承诺。自提团履约完成以团员确认收货为准，高核销低确认将标记风控。</p>
            </div>
        </div>
        <div class="platform-card">
            <div class="platform-filter-bar">
                <el-input v-model="keyword" placeholder="订单号 / 物流单号 / 团长" clearable style="width: 240px" />
                <el-select v-model="riskOnly" placeholder="风控筛选" clearable style="width: 180px">
                    <el-option label="仅高核销低确认" value="high_verify_low_confirm" />
                    <el-option label="仅预售超期" value="presale_overdue" />
                </el-select>
                <el-button type="primary" @click="search">查询</el-button>
            </div>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无履约监控数据" @retry="load">
                <el-table :data="list" border class="platform-fit-table">
                    <el-table-column prop="orderSn" label="订单号" min-width="118" />
                    <el-table-column prop="activityTitle" label="团购" min-width="120" />
                    <el-table-column prop="captainName" label="团长" min-width="88" />
                    <el-table-column prop="expressNo" label="物流单号" min-width="100" />
                    <el-table-column label="发货状态" width="84">
                        <template #default="{ row }">{{ shipStatusText(row.shipStatus) }}</template>
                    </el-table-column>
                    <el-table-column label="履约时间" min-width="148">
                        <template #default="{ row }">
                            <div>发货 {{ row.shippedAt || '—' }}</div>
                            <div class="platform-muted">确认 {{ row.confirmReceiptAt || '—' }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column label="核销率 / 确认率" width="118">
                        <template #default="{ row }">{{ row.verifiedRate }}% / {{ row.confirmRate }}%</template>
                    </el-table-column>
                    <el-table-column label="风控标识" width="108">
                        <template #default="{ row }">
                            <el-tag v-if="row.riskFlag" type="danger" size="small">{{ row.riskFlag }}</el-tag>
                            <span v-else>正常</span>
                        </template>
                    </el-table-column>
                    <el-table-column label="团类型" width="92">
                        <template #default="{ row }">{{ activityTypeText(row) }}</template>
                    </el-table-column>
                    <el-table-column v-if="canConfirm" label="操作" width="128">
                        <template #default="{ row }">
                            <div class="platform-ops">
                                <el-button
                                    link
                                    type="primary"
                                    :loading="confirmingId === String(row.orderId || row.id)"
                                    :disabled="Boolean(row.confirmReceiptAt) || confirmingId === String(row.orderId || row.id)"
                                    @click="confirmReceipt(row)"
                                >
                                    {{ row.confirmReceiptAt ? '已确认收货' : '平台代确认收货' }}
                                </el-button>
                            </div>
                        </template>
                    </el-table-column>
                </el-table>
                <div class="platform-pagination">
                    <el-pagination v-model:current-page="page" layout="total, prev, pager, next" :total="total" @current-change="load" />
                </div>
            </PlatformState>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { shipStatusText } from '@/api/platform/labels'
import { getPlatformActor } from '@/api/platform/auth'
import { canPlatform } from '@/config/platformMenu'
import { confirmPlatformReceipt, fetchPlatformDelivery } from '@/api/platform'
import type { PlatformDelivery } from '@/api/platform/types'

const loading = ref(false)
const error = ref('')
const list = ref<PlatformDelivery[]>([])
const total = ref(0)
const page = ref(1)
const keyword = ref('')
const riskOnly = ref('')
const canConfirm = computed(() => canPlatform(getPlatformActor(), 'fulfillment:write'))
const confirmingId = ref('')

function activityTypeText(row: PlatformDelivery) {
    if (row.activityType === 'presale') return `预售 ${row.deliveryDays} 天`
    if (row.activityType === 'pickup') return '自提团'
    if (row.activityType === 'evaluation') return '测评团'
    return '普通团'
}

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchPlatformDelivery({
            page: page.value,
            pageSize: 20,
            keyword: keyword.value,
            risk_flag: riskOnly.value,
        })
        list.value = result.list
        total.value = result.total
    } catch (err) {
        list.value = []
        total.value = 0
        error.value = errorMessage(err, '履约监控接口未连通')
    } finally {
        loading.value = false
    }
}

function search() {
    page.value = 1
    void load()
}

async function confirmReceipt(row: PlatformDelivery) {
    const orderId = row.orderId || row.id
    if (!orderId) {
        ElMessage.warning('缺少订单 ID，无法代确认收货')
        return
    }
    const lockId = String(orderId)
    if (confirmingId.value) return
    confirmingId.value = lockId
    try {
        await ElMessageBox.confirm(`确认为订单 ${row.orderSn || orderId} 代确认收货？`, '平台代确认收货', { type: 'warning' })
        await confirmPlatformReceipt(orderId)
        ElMessage.success('已代确认收货')
        await load()
    } catch (err) {
        if (err === 'cancel' || err === 'close') return
        ElMessage.error(errorMessage(err, '代确认收货失败'))
    } finally {
        confirmingId.value = ''
    }
}

onMounted(() => {
    void load()
})
</script>
