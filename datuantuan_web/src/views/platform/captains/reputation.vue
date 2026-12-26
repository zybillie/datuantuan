<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">帮卖口碑</h1>
                <p class="platform-page-desc">查看供货团长口碑评分、好评/差评统计，并对异常口碑执行治理。评分仅平台端可见。</p>
            </div>
        </div>
        <div class="platform-card">
            <div class="platform-filter-bar">
                <el-input v-model="keyword" placeholder="供货团长昵称" clearable style="width: 200px" />
                <el-select v-model="level" placeholder="口碑等级" clearable style="width: 140px">
                    <el-option label="白银" value="silver" />
                    <el-option label="黄金" value="gold" />
                    <el-option label="铂金" value="platinum" />
                    <el-option label="黑金" value="black_gold" />
                </el-select>
                <el-button type="primary" @click="load">查询</el-button>
            </div>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无口碑数据" @retry="load">
                <div class="platform-table-scroll">
                    <el-table :data="list" border>
                        <el-table-column prop="captainName" label="供货团长" min-width="140" />
                        <el-table-column label="口碑等级" width="110">
                            <template #default="{ row }">{{ reputationLevelText(row.reputationLevel) }}</template>
                        </el-table-column>
                        <el-table-column prop="score" label="评分" width="80" />
                        <el-table-column prop="goodCount" label="好评" width="80" />
                        <el-table-column prop="badCount" label="差评" width="80" />
                        <el-table-column prop="commentCount" label="评论数" width="90" />
                        <el-table-column label="72h 发货率" width="110">
                            <template #default="{ row }">{{ row.ship72hRate }}%</template>
                        </el-table-column>
                        <el-table-column label="售后率" width="90">
                            <template #default="{ row }">{{ row.aftersaleRate }}%</template>
                        </el-table-column>
                        <el-table-column label="状态" width="110">
                            <template #default="{ row }">
                                <el-tag size="small" :type="reputationStatusType(row.status)">{{ reputationStatusText(row.status) }}</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column label="操作" width="160">
                            <template #default="{ row }">
                                <el-button v-if="canWrite" link type="warning" @click="govern(row.captainId, 'watch')">关注</el-button>
                                <el-button v-if="canWrite" link type="danger" @click="govern(row.captainId, 'freeze')">冻结</el-button>
                                <span v-if="!canWrite" class="platform-muted">只读</span>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
            </PlatformState>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { getPlatformActor } from '@/api/platform/auth'
import { canPlatform } from '@/config/platformMenu'
import { reputationLevelText, reputationStatusText, reputationStatusType } from '@/api/platform/labels'
import { fetchReputation, governReputation } from '@/api/platform'
import type { ReputationRow } from '@/api/platform/types'

const loading = ref(false)
const error = ref('')
const list = ref<ReputationRow[]>([])
const keyword = ref('')
const level = ref('')
const canWrite = computed(() => canPlatform(getPlatformActor(), 'captains:write', 'resell:write'))

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchReputation({ keyword: keyword.value, reputation_level: level.value, page: 1, pageSize: 50 })
        list.value = result.list
    } catch (err) {
        list.value = []
        error.value = errorMessage(err, '帮卖口碑接口未连通')
    } finally {
        loading.value = false
    }
}

async function govern(captainId: string, action: string) {
    try {
        await governReputation(captainId, action)
        ElMessage.success('治理操作已提交')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '治理失败'))
    }
}

onMounted(() => {
    void load()
})
</script>
