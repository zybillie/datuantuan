<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">商品核销</h1>
                <p class="platform-page-desc">支持按商品或订单核销，批量核销与核销并打印；系统通过核销码校验已核销数量不超过应核销数量，并解冻佣金。手机号中间 4 位打码展示。</p>
            </div>
            <div>
                <el-button @click="ElMessage.info('请先在列表中选择待核销记录后执行手动核销')">查看确认收货方式</el-button>
                <el-button @click="load">查看核销记录</el-button>
            </div>
        </div>
        <div class="platform-card">
            <el-tabs v-model="tab" @tab-change="search">
                <el-tab-pane label="核销状态" name="status" />
                <el-tab-pane label="待提货" name="pending" />
                <el-tab-pane label="部分提货" name="partial" />
                <el-tab-pane label="已提货" name="done" />
            </el-tabs>
            <div class="platform-filter-bar">
                <el-input v-model="filters.keyword" placeholder="跟团号/手机号/微信名/姓名" clearable style="width: 240px" />
                <el-select v-model="filters.logisticsType" placeholder="全部物流方式" clearable style="width: 160px">
                    <el-option label="顾客自提" value="pickup" />
                    <el-option label="快递发货" value="express" />
                </el-select>
                <el-button type="primary" @click="search">搜索</el-button>
                <el-button @click="reset">重置</el-button>
            </div>
            <el-alert
                type="info"
                :closable="false"
                show-icon
                title="已勾选 0 笔订单。单批上限 50 项；支持全部物流方式 / 到店自提 / 快递配送筛选。"
                style="margin-top: 12px"
            />
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无核销记录" @retry="load">
                <el-table :data="list" border class="platform-fit-table">
                    <el-table-column label="核销单 / 订单" min-width="138">
                        <template #default="{ row }">
                            <div>{{ row.verificationSn }}</div>
                            <div class="platform-muted">{{ row.orderSn }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="goodsTitle" label="商品信息" min-width="120" />
                    <el-table-column label="团员 / 团长" min-width="108">
                        <template #default="{ row }">
                            <div>{{ row.memberName || '—' }}</div>
                            <div class="platform-muted">{{ row.captainName || '—' }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="pickupPoint" label="自提点/门店" min-width="108" />
                    <el-table-column label="应核销 / 已核销" width="108">
                        <template #default="{ row }">{{ row.requiredQty }} / {{ row.verifiedQty }}</template>
                    </el-table-column>
                    <el-table-column prop="verifierName" label="核销人" width="80" />
                    <el-table-column prop="verifiedAt" label="核销时间" min-width="132" />
                    <el-table-column label="状态" width="96">
                        <template #default="{ row }">
                            <el-tag v-if="row.reverseStatus === 1" type="danger" size="small">已反向锁定</el-tag>
                            <span v-else>{{ verifyStatusText(row.status) }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="148">
                        <template #default="{ row }">
                            <div class="platform-ops">
                                <el-button link type="primary" :disabled="row.reverseStatus === 1" @click="manualVerify(row)">手动核销</el-button>
                                <el-button link type="danger" :disabled="row.reverseStatus === 1" @click="reverse(row)">反向核销</el-button>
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
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { verifyStatusText } from '@/api/platform/labels'
import { fetchPlatformVerifications, reversePlatformVerification, verifyPlatformRecord } from '@/api/platform'
import type { PlatformVerification } from '@/api/platform/types'

const tab = ref('status')
const loading = ref(false)
const error = ref('')
const list = ref<PlatformVerification[]>([])
const total = ref(0)
const page = ref(1)
const filters = reactive({ keyword: '', logisticsType: '' })

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchPlatformVerifications({
            page: page.value,
            pageSize: 20,
            tab: tab.value,
            ...filters,
        })
        list.value = result.list
        total.value = result.total
    } catch (err) {
        list.value = []
        total.value = 0
        error.value = errorMessage(err, '核销列表接口未连通')
    } finally {
        loading.value = false
    }
}

function search() {
    page.value = 1
    void load()
}

function reset() {
    filters.keyword = ''
    filters.logisticsType = ''
    search()
}

async function manualVerify(row: PlatformVerification) {
    try {
        await verifyPlatformRecord(row.id, 1)
        ElMessage.success('核销成功')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '手动核销失败'))
    }
}

async function reverse(row: PlatformVerification) {
    try {
        await ElMessageBox.confirm(
            '反向核销后该记录将永久锁定，不可再核销或打印。已核销订单退款必须先执行反向核销。确认继续？',
            '反向核销确认',
            { type: 'warning', confirmButtonText: '确认反向核销' },
        )
        await reversePlatformVerification(row.id)
        ElMessage.success('已反向核销并永久锁定')
        await load()
    } catch (err) {
        if (err === 'cancel' || err === 'close') return
        ElMessage.error(errorMessage(err, '反向核销失败'))
    }
}

onMounted(() => {
    void load()
})
</script>
