<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">合规风控台</h1>
                <p class="platform-page-desc">处理违规/风控事件、履约异常与敏感导出记录。含顾客明文信息的导出须设置导出密码。</p>
            </div>
        </div>
        <div class="platform-card">
            <el-tabs v-model="tab">
                <el-tab-pane label="风控事件" name="events" />
                <el-tab-pane label="敏感导出" name="exports" />
            </el-tabs>
            <PlatformState
                v-if="tab === 'events'"
                :loading="eventLoading"
                :error="eventError"
                :empty="!events.length"
                empty-text="暂无风控事件"
                @retry="loadEvents"
            >
                <el-table :data="events" border class="platform-fit-table">
                    <el-table-column label="类型" width="96">
                        <template #default="{ row }">{{ riskCategoryText(row.type) }}</template>
                    </el-table-column>
                    <el-table-column prop="title" label="事件" min-width="140" />
                    <el-table-column prop="captainName" label="团长" min-width="100" />
                    <el-table-column label="级别" width="64">
                        <template #default="{ row }">{{ riskSeverityText(row.severity) }}</template>
                    </el-table-column>
                    <el-table-column label="状态" width="76">
                        <template #default="{ row }">{{ riskStatusText(row.status) }}</template>
                    </el-table-column>
                    <el-table-column prop="createdAt" label="时间" min-width="132" />
                    <el-table-column prop="remark" label="说明" min-width="140" />
                    <el-table-column label="操作" width="132">
                        <template #default="{ row }">
                            <div class="platform-ops">
                                <el-button link type="primary" @click="update(row.id, 'processing')">处理中</el-button>
                                <el-button link type="success" @click="update(row.id, 'resolved')">已处理</el-button>
                            </div>
                        </template>
                    </el-table-column>
                </el-table>
            </PlatformState>
            <PlatformState
                v-else
                :loading="exportLoading"
                :error="exportError"
                :empty="!exports.length"
                empty-text="暂无敏感导出记录"
                @retry="loadExports"
            >
                <el-table :data="exports" border>
                    <el-table-column prop="reportName" label="报表" min-width="180" />
                    <el-table-column prop="operatorName" label="操作人" width="140" />
                    <el-table-column label="加密" width="90">
                        <template #default="{ row }">{{ row.encrypted ? '已加密' : '未加密' }}</template>
                    </el-table-column>
                    <el-table-column label="状态" width="120">
                        <template #default="{ row }">{{ riskStatusText(row.status) }}</template>
                    </el-table-column>
                    <el-table-column prop="createdAt" label="时间" width="170" />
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
import { riskCategoryText, riskSeverityText, riskStatusText } from '@/api/platform/labels'
import { fetchRiskEvents, fetchSensitiveExports, updateRiskEvent } from '@/api/platform'
import type { RiskEvent, SensitiveExport } from '@/api/platform/types'

const tab = ref('events')
const events = ref<RiskEvent[]>([])
const eventLoading = ref(false)
const eventError = ref('')
const exports = ref<SensitiveExport[]>([])
const exportLoading = ref(false)
const exportError = ref('')

async function loadEvents() {
    eventLoading.value = true
    eventError.value = ''
    try {
        const result = await fetchRiskEvents({ page: 1, pageSize: 50 })
        events.value = result.list
    } catch (err) {
        events.value = []
        eventError.value = errorMessage(err, '风控事件接口未连通')
    } finally {
        eventLoading.value = false
    }
}

async function loadExports() {
    exportLoading.value = true
    exportError.value = ''
    try {
        const result = await fetchSensitiveExports({ page: 1, pageSize: 50 })
        exports.value = result.list
    } catch (err) {
        exports.value = []
        exportError.value = errorMessage(err, '敏感导出接口未连通')
    } finally {
        exportLoading.value = false
    }
}

async function update(id: string, status: string) {
    try {
        await updateRiskEvent(id, status)
        ElMessage.success('状态已更新')
        await loadEvents()
    } catch (err) {
        ElMessage.error(errorMessage(err, '处理失败'))
    }
}

onMounted(() => {
    void loadEvents()
    void loadExports()
})
</script>
