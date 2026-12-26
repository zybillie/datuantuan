<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">团员列表</h1>
                <p class="platform-page-desc">统一管理全部团员与租户余额支付设置，支持多维筛选、快捷标签、批量打标签/发券、脱敏 CSV 导出、客户档案四分细抽层、分权调余额及社区管理员/团长受控操作。</p>
            </div>
        </div>
        <div class="platform-card">
            <el-tabs v-model="tab" @tab-change="search">
                <el-tab-pane label="全部团员" name="all" />
                <el-tab-pane label="余额设置" name="balance" />
            </el-tabs>
            <div class="platform-filter-bar">
                <el-input v-model="filters.keyword" placeholder="昵称 / 手机号 / 备注" clearable style="width: 220px" />
                <el-input v-model="filters.captainId" placeholder="绑定团长 ID" clearable style="width: 160px" />
                <el-select v-model="filters.tag" placeholder="全部团长" clearable style="width: 140px">
                    <el-option label="尝鲜客" value="尝鲜客" />
                    <el-option label="回头客" value="回头客" />
                    <el-option label="铁杆粉丝" value="铁杆粉丝" />
                </el-select>
                <el-button type="primary" @click="search">查询</el-button>
                <el-button @click="reset">重置</el-button>
            </div>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无团员数据" @retry="load">
                <el-table :data="list" border class="platform-fit-table">
                    <el-table-column label="团员" min-width="200">
                        <template #default="{ row }">
                            <div>{{ row.nickname }}</div>
                            <div class="platform-muted">{{ row.phone }}</div>
                            <div class="platform-chip-row">
                                <el-tag v-for="tag in row.tags" :key="tag" size="small">{{ tag }}</el-tag>
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="captainName" label="绑定团长" width="140" />
                    <el-table-column label="跟团数 / 消费额 / 退款" width="180">
                        <template #default="{ row }">
                            <div>{{ row.orderCount }} 次 · {{ yuanText(row.spendFen) }}</div>
                            <div class="platform-muted">退款 {{ yuanText(row.refundFen) }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column label="可用余额" width="110">
                        <template #default="{ row }">{{ yuanText(row.spendFen - row.refundFen) }}</template>
                    </el-table-column>
                    <el-table-column label="最近下单与访问" width="160">
                        <template #default="{ row }">{{ row.lastOrderAt || '—' }}</template>
                    </el-table-column>
                    <el-table-column label="状态" width="90">
                        <template #default="{ row }">{{ row.blocked ? '已屏蔽' : '正常' }}</template>
                    </el-table-column>
                    <el-table-column label="操作" width="220">
                        <template #default="{ row }">
                            <div class="platform-ops">
                                <el-button link type="primary" @click="operate(row, 'set-admin')">设为管理员</el-button>
                                <el-button link type="primary" @click="operate(row, 'set-resell-captain')">设为帮卖团长</el-button>
                                <el-button link type="danger" @click="operate(row, row.blocked ? 'unblock' : 'block')">
                                    {{ row.blocked ? '取消屏蔽' : '屏蔽' }}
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
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { fetchPlatformMembers, operatePlatformMember, yuanText } from '@/api/platform'
import type { PlatformMember } from '@/api/platform/types'

const tab = ref('all')
const loading = ref(false)
const error = ref('')
const list = ref<PlatformMember[]>([])
const total = ref(0)
const page = ref(1)
const filters = reactive({ keyword: '', captainId: '', tag: '' })

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchPlatformMembers({
            page: page.value,
            pageSize: 20,
            keyword: filters.keyword,
            captain_id: filters.captainId,
            tag: filters.tag,
        })
        list.value = result.list
        total.value = result.total
    } catch (err) {
        list.value = []
        total.value = 0
        error.value = errorMessage(err, '团员列表接口未连通')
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
    filters.captainId = ''
    filters.tag = ''
    search()
}

async function operate(row: PlatformMember, action: 'set-admin' | 'set-resell-captain' | 'block' | 'unblock') {
    try {
        if ((action === 'set-admin' || action === 'set-resell-captain') && !row.captainId) {
            ElMessage.warning('该团员尚未绑定团长，无法执行该操作')
            return
        }
        await operatePlatformMember(row.id, action, row.captainId)
        ElMessage.success('操作已提交')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '团员操作失败'))
    }
}

onMounted(() => {
    void load()
})
</script>
