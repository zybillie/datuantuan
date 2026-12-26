<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">采购与结算单</h1>
                <p class="platform-page-desc">结算单状态：待对账 / 待结算 / 已结算 / 已冻结。支付必须由团长本人操作，协管员调用返回无权限。余额支付正常单平台补贴通道费。</p>
            </div>
        </div>
        <div class="platform-card">
            <el-tabs v-model="status" @tab-change="load">
                <el-tab-pane label="全部" name="" />
                <el-tab-pane label="待对账" name="reconciling" />
                <el-tab-pane label="待结算" name="pending" />
                <el-tab-pane label="已结算" name="settled" />
                <el-tab-pane label="已冻结" name="frozen" />
            </el-tabs>
            <div v-if="supplierId" class="platform-filter-bar" style="margin-top: 12px">
                <el-tag closable @close="clearSupplierFilter">供货商：{{ supplierName || supplierId }}</el-tag>
            </div>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无结算单" @retry="load">
                <el-table :data="list" border class="platform-fit-table">
                    <el-table-column prop="settlementSn" label="结算单号" min-width="140" />
                    <el-table-column prop="supplierName" label="供货商" min-width="120" />
                    <el-table-column prop="captainName" label="团长" min-width="110" />
                    <el-table-column prop="purchaseCount" label="采购单数" width="90" />
                    <el-table-column label="结算金额" width="110">
                        <template #default="{ row }">{{ yuanText(row.amountFen) }}</template>
                    </el-table-column>
                    <el-table-column label="手续费 / 补贴" width="130">
                        <template #default="{ row }">{{ yuanText(row.feeFen) }} / {{ yuanText(row.subsidyFen) }}</template>
                    </el-table-column>
                    <el-table-column label="支付渠道" width="100">
                        <template #default="{ row }">{{ payChannelText(row.payChannel) }}</template>
                    </el-table-column>
                    <el-table-column label="状态" width="90">
                        <template #default="{ row }">{{ settlementStatusText(row.status) }}</template>
                    </el-table-column>
                    <el-table-column label="冻结原因" min-width="140">
                        <template #default="{ row }">{{ row.freezeReason || '—' }}</template>
                    </el-table-column>
                    <el-table-column v-if="canWrite" label="操作" width="88">
                        <template #default="{ row }">
                            <div class="platform-ops">
                                <el-button v-if="row.status === 'pending'" link type="warning" @click="transit(row.id, 'freeze')">冻结</el-button>
                                <el-button v-if="row.status === 'frozen'" link type="primary" @click="transit(row.id, 'unfreeze')">解冻</el-button>
                                <span v-if="row.status !== 'pending' && row.status !== 'frozen'" class="platform-muted">—</span>
                            </div>
                        </template>
                    </el-table-column>
                </el-table>
            </PlatformState>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { getPlatformActor } from '@/api/platform/auth'
import { canPlatform } from '@/config/platformMenu'
import { payChannelText, settlementStatusText } from '@/api/platform/labels'
import { fetchSupplierSettlements, transitionSupplierSettlement, yuanText } from '@/api/platform'
import type { SupplierSettlement } from '@/api/platform/types'

const route = useRoute()
const router = useRouter()
const loading = ref(false)
const error = ref('')
const list = ref<SupplierSettlement[]>([])
const status = ref('')
const canWrite = computed(() => canPlatform(getPlatformActor(), 'suppliers:write'))
const supplierId = computed(() => String(route.query.supplier_id || ''))
const supplierName = computed(() => String(route.query.supplier_name || ''))

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchSupplierSettlements({
            status: status.value,
            supplier_id: supplierId.value,
            page: 1,
            pageSize: 50,
        })
        list.value = result.list
    } catch (err) {
        list.value = []
        error.value = errorMessage(err, '结算单接口未连通')
    } finally {
        loading.value = false
    }
}

function clearSupplierFilter() {
    void router.replace({ path: '/platform/suppliers/settlements' })
}

async function transit(id: string, next: string) {
    if (!canWrite.value) {
        ElMessage.error('当前账号缺少管理供货商权限，无法冻结或解冻结算单')
        return
    }
    try {
        await transitionSupplierSettlement(id, next)
        ElMessage.success('结算状态已更新')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '状态操作失败。供货商结算支付必须由团长本人操作。'))
    }
}

watch(
    () => [route.query.supplier_id, route.query.supplier_name],
    () => {
        void load()
    },
)

onMounted(() => {
    void load()
})
</script>
