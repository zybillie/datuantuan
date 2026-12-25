<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">采购与结算单</h1>
                <p class="platform-page-desc">结算单 3 态：待对账 / 待结算 / 已结算。支付必须由团长本人操作，协管员调用返回 403。余额支付正常单平台补贴通道费。</p>
            </div>
        </div>
        <div class="platform-card">
            <el-tabs v-model="status" @tab-change="load">
                <el-tab-pane label="全部" name="" />
                <el-tab-pane label="待对账" name="pending_confirm" />
                <el-tab-pane label="待结算" name="pending_pay" />
                <el-tab-pane label="已结算" name="paid" />
            </el-tabs>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无结算单" @retry="load">
                <el-table :data="list" border>
                    <el-table-column prop="settlementSn" label="结算单号" width="160" />
                    <el-table-column prop="supplierName" label="供货商" width="140" />
                    <el-table-column prop="captainName" label="团长" width="140" />
                    <el-table-column prop="purchaseCount" label="采购单数" width="100" />
                    <el-table-column label="结算金额" width="120">
                        <template #default="{ row }">{{ yuanText(row.amountFen) }}</template>
                    </el-table-column>
                    <el-table-column label="手续费 / 补贴" width="140">
                        <template #default="{ row }">{{ yuanText(row.feeFen) }} / {{ yuanText(row.subsidyFen) }}</template>
                    </el-table-column>
                    <el-table-column prop="payChannel" label="支付渠道" width="110" />
                    <el-table-column prop="status" label="状态" width="120" />
                    <el-table-column label="操作" width="180">
                        <template #default="{ row }">
                            <el-button v-if="row.status === 'pending_confirm' || row.status === '1'" link type="primary" @click="transit(row.id, 'pending_pay')">确认对账</el-button>
                            <el-button v-if="row.status === 'pending_pay' || row.status === '2'" link type="success" @click="transit(row.id, 'paid')">标记已结算</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </PlatformState>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { fetchSupplierSettlements, transitionSupplierSettlement, yuanText } from '@/api/platform'
import type { SupplierSettlement } from '@/api/platform/types'

const loading = ref(false)
const error = ref('')
const list = ref<SupplierSettlement[]>([])
const status = ref('')

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchSupplierSettlements({ status: status.value, page: 1, pageSize: 50 })
        list.value = result.list
    } catch (err) {
        list.value = []
        error.value = errorMessage(err, '结算单接口未连通')
    } finally {
        loading.value = false
    }
}

async function transit(id: string, next: string) {
    try {
        await transitionSupplierSettlement(id, next)
        ElMessage.success('结算状态已更新')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '状态操作失败。供货商结算支付必须由团长本人操作。'))
    }
}

onMounted(() => {
    void load()
})
</script>
