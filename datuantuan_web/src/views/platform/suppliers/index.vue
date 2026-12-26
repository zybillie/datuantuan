<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">供货商管理</h1>
                <p class="platform-page-desc">独立供货商入驻与团长双向绑定、推单配置、结算模式（先付后发 / 先发后付）。不与帮卖体系混表。</p>
            </div>
        </div>
        <div class="platform-card">
            <div class="platform-filter-bar">
                <el-input v-model="keyword" placeholder="供货商名称" clearable style="width: 220px" />
                <el-button type="primary" @click="load">查询</el-button>
            </div>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无供货商" @retry="load">
                <el-table :data="list" border>
                    <el-table-column prop="name" label="供货商名称" min-width="180" />
                    <el-table-column prop="boundCaptainCount" label="绑定团长数" width="120" />
                    <el-table-column label="结算模式" width="150">
                        <template #default="{ row }">{{ row.settlementMode === 'ship_before_pay' ? '先发货后支付' : '先支付后发货' }}</template>
                    </el-table-column>
                    <el-table-column label="自动推单" width="100">
                        <template #default="{ row }">{{ row.autoPush ? '开启' : '关闭' }}</template>
                    </el-table-column>
                    <el-table-column label="状态" width="100">
                        <template #default="{ row }">{{ supplierStatusText(row.status) }}</template>
                    </el-table-column>
                    <el-table-column label="操作" width="120">
                        <template #default="{ row }">
                            <div class="platform-ops">
                                <el-button link type="primary" @click="openSettlements(row)">查看结算单</el-button>
                            </div>
                        </template>
                    </el-table-column>
                </el-table>
            </PlatformState>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { supplierStatusText } from '@/api/platform/labels'
import { fetchPlatformSuppliers } from '@/api/platform'
import type { PlatformSupplier } from '@/api/platform/types'

const router = useRouter()
const loading = ref(false)
const error = ref('')
const list = ref<PlatformSupplier[]>([])
const keyword = ref('')

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchPlatformSuppliers({ keyword: keyword.value, page: 1, pageSize: 50 })
        list.value = result.list
    } catch (err) {
        list.value = []
        error.value = errorMessage(err, '供货商接口未连通')
    } finally {
        loading.value = false
    }
}

function openSettlements(row: PlatformSupplier) {
    void router.push({
        path: '/platform/suppliers/settlements',
        query: { supplier_id: row.id, supplier_name: row.name },
    })
}

onMounted(() => {
    void load()
})
</script>
