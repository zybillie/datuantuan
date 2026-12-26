<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">团购列表</h1>
                <p class="platform-page-desc">集中管理团购活动，置顶展示与回收站支持多维筛选、批量操作、库存调整、自提点绑定和活动预览。</p>
            </div>
        </div>
        <div class="platform-card">
            <el-tabs v-model="tab">
                <el-tab-pane label="全部活动" name="all" />
                <el-tab-pane label="置顶团购" name="pinned" />
                <el-tab-pane label="回收站" name="recycle" />
            </el-tabs>
            <div class="platform-filter-bar">
                <el-select v-model="filters.activityType" placeholder="全部类型" clearable style="width: 140px">
                    <el-option label="普通团购" value="normal" />
                    <el-option label="预售团购" value="presale" />
                    <el-option label="自提团" value="pickup" />
                    <el-option label="测评团" value="evaluation" />
                </el-select>
                <el-select v-model="filters.resellMode" placeholder="帮卖属性" clearable style="width: 150px">
                    <el-option label="自卖" value="none" />
                    <el-option label="复制帮卖" value="copy" />
                    <el-option label="分享帮卖" value="share" />
                </el-select>
                <el-select v-model="filters.status" placeholder="全部状态" clearable style="width: 140px">
                    <el-option label="进行中" value="ongoing" />
                    <el-option label="已截团" value="ended" />
                    <el-option label="已下架" value="offline" />
                </el-select>
                <el-input v-model="filters.keyword" placeholder="活动编号或标题 / 商品名" clearable style="width: 240px" />
                <el-button type="primary" @click="search">查询</el-button>
                <el-button @click="reset">重置</el-button>
            </div>
        </div>
        <div class="platform-card activity-table-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无团购数据" @retry="load">
                <el-table :data="list" border>
                    <el-table-column prop="id" label="活动编号" width="88" />
                    <el-table-column label="封面与标题" min-width="180">
                        <template #default="{ row }">
                            <div class="title-cell">
                                <el-image v-if="row.coverUrl" :src="row.coverUrl" class="cover" fit="cover" />
                                <div>
                                    <div>{{ row.title }}</div>
                                    <div class="platform-muted">{{ row.captainName }}</div>
                                    <div class="platform-chip-row">
                                        <el-tag v-if="row.activityType === 'presale'" size="small">预售团</el-tag>
                                        <el-tag v-if="row.resellMode === 'copy'" size="small" type="warning">复制帮卖</el-tag>
                                        <el-tag v-if="row.resellMode === 'share'" size="small" type="success">分享帮卖</el-tag>
                                        <el-tag v-if="row.evaluation" size="small" type="info">测评团隐藏</el-tag>
                                        <el-tag v-if="row.pinned" size="small">置顶</el-tag>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column label="活动类型" width="88">
                        <template #default="{ row }">{{ typeText(row.activityType) }}</template>
                    </el-table-column>
                    <el-table-column label="团购分类" width="96">
                        <template #default="{ row }">{{ resellText(row.resellMode) }}</template>
                    </el-table-column>
                    <el-table-column prop="captainName" label="所属团长" width="120" />
                    <el-table-column label="订单数" width="80">
                        <template #default="{ row }">{{ row.orderCount }} 单</template>
                    </el-table-column>
                    <el-table-column label="跟团 / 成交额" width="110">
                        <template #default="{ row }">
                            <div>{{ row.orderCount }} 人</div>
                            <div class="platform-money">{{ yuanText(row.gmvFen) }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column label="状态" width="80">
                        <template #default="{ row }">{{ activityStatusText(row.status) }}</template>
                    </el-table-column>
                    <el-table-column label="操作" width="148">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openDetail(row)">详情</el-button>
                            <el-button link type="primary" @click="govern(row.id, 'pin')">置顶</el-button>
                            <el-dropdown>
                                <el-button link type="primary">更多</el-button>
                                <template #dropdown>
                                    <el-dropdown-menu>
                                        <el-dropdown-item @click="govern(row.id, 'offline')">下架</el-dropdown-item>
                                        <el-dropdown-item @click="govern(row.id, row.hidden ? 'unhide' : 'hide')">
                                            {{ row.hidden ? '取消隐藏' : '隐藏' }}
                                        </el-dropdown-item>
                                    </el-dropdown-menu>
                                </template>
                            </el-dropdown>
                        </template>
                    </el-table-column>
                </el-table>
                <div class="platform-pagination">
                    <el-pagination
                        v-model:current-page="page"
                        v-model:page-size="pageSize"
                        layout="total, prev, pager, next"
                        :total="total"
                        @current-change="load"
                    />
                </div>
            </PlatformState>
        </div>

        <el-drawer v-model="detailVisible" title="团购详情" size="480px">
            <template v-if="detail">
                <p><strong>{{ detail.title }}</strong></p>
                <p>发起团长：{{ detail.captainName }}</p>
                <p>模式：{{ typeText(detail.activityType) }} / {{ resellText(detail.resellMode) }}</p>
                <p>隐私设置：{{ detail.privacyDisplayMode || '未配置' }}</p>
                <p>自提点数量：{{ detail.pickupPointCount }}</p>
                <p>起止时间：{{ detail.startTime }} ~ {{ detail.endTime }}</p>
                <p>成交额 / 退款：{{ yuanText(detail.gmvFen) }} / {{ yuanText(detail.refundFen) }}</p>
            </template>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { activityStatusText } from '@/api/platform/labels'
import {
    fetchPlatformActivities,
    fetchPlatformActivityDetail,
    governPlatformActivity,
    yuanText,
} from '@/api/platform'
import type { PlatformActivity } from '@/api/platform/types'

const tab = ref('all')
const loading = ref(false)
const error = ref('')
const list = ref<PlatformActivity[]>([])
const total = ref(0)
const page = ref(1)
const pageSize = ref(20)
const detailVisible = ref(false)
const detail = ref<PlatformActivity | null>(null)
const filters = reactive({
    activityType: '',
    resellMode: '',
    status: '',
    keyword: '',
})

function typeText(value: string) {
    if (value === 'presale') return '预售团购'
    if (value === 'pickup') return '落地配自提'
    if (value === 'evaluation') return '测评团'
    return '普通团购'
}

function resellText(value: string) {
    if (value === 'copy') return '复制帮卖'
    if (value === 'share') return '分享帮卖'
    return '自卖 / 供货源团'
}

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchPlatformActivities({
            page: page.value,
            pageSize: pageSize.value,
            tab: tab.value,
            ...filters,
        })
        list.value = result.list
        total.value = result.total
    } catch (err) {
        list.value = []
        total.value = 0
        error.value = errorMessage(err, '团购列表接口未连通')
    } finally {
        loading.value = false
    }
}

function search() {
    page.value = 1
    void load()
}

function reset() {
    filters.activityType = ''
    filters.resellMode = ''
    filters.status = ''
    filters.keyword = ''
    search()
}

async function openDetail(row: PlatformActivity) {
    try {
        detail.value = await fetchPlatformActivityDetail(row.id)
        detailVisible.value = true
    } catch (err) {
        ElMessage.error(errorMessage(err, '团购详情加载失败'))
    }
}

async function govern(id: string, action: 'pin' | 'offline' | 'hide' | 'unhide') {
    try {
        await governPlatformActivity(id, action)
        ElMessage.success('操作已提交')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '治理操作失败'))
    }
}

watch(tab, () => search())
onMounted(() => {
    void load()
})
</script>

<style scoped>
.activity-table-card {
    overflow-x: auto;
}
.title-cell {
    display: flex;
    gap: 10px;
}
.cover {
    width: 48px;
    height: 48px;
    border-radius: 6px;
}
</style>
