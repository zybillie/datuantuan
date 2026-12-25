<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">帮卖龙虎榜</h1>
                <p class="platform-page-desc">同一供货团长同时仅 1 期 active，单期最多 10 级阶梯。v1 展示供货团长领奖微信号线下兑奖，并预留 payout_type。</p>
            </div>
            <el-button type="primary" @click="openEdit()">新建期次</el-button>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无龙虎榜期次" @retry="load">
                <el-table :data="list" border>
                    <el-table-column prop="title" label="期次名称" min-width="160" />
                    <el-table-column prop="supplyCaptainName" label="供货团长" width="140" />
                    <el-table-column label="活动时间" min-width="200">
                        <template #default="{ row }">{{ row.startTime }} ~ {{ row.endTime }}</template>
                    </el-table-column>
                    <el-table-column prop="participantCount" label="参与帮卖团长数" width="140" />
                    <el-table-column prop="tierCount" label="阶梯级数" width="100" />
                    <el-table-column prop="rewardWechatId" label="领奖微信号" width="140" />
                    <el-table-column prop="payoutType" label="兑奖方式" width="130" />
                    <el-table-column prop="status" label="状态" width="100" />
                    <el-table-column label="操作" width="200">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openRank(row)">实时榜单</el-button>
                            <el-button link @click="openEdit(row)">编辑</el-button>
                            <el-button link type="danger" @click="endPeriod(row)">提前结束</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </PlatformState>
        </div>

        <el-drawer v-model="rankVisible" title="实时榜单（按实际帮卖金额剔除退款）" size="560px">
            <PlatformState :loading="rankLoading" :error="rankError" :empty="!entries.length" empty-text="暂无榜单数据" @retry="reloadRank">
                <el-table :data="entries" border>
                    <el-table-column prop="rankNo" label="排名" width="70" />
                    <el-table-column prop="captainName" label="帮卖团长" />
                    <el-table-column label="实际帮卖额" width="120">
                        <template #default="{ row }">{{ yuanText(row.netResellGmvFen) }}</template>
                    </el-table-column>
                    <el-table-column prop="orderCount" label="订单数" width="80" />
                    <el-table-column prop="matchedTier" label="命中阶梯" width="100" />
                    <el-table-column prop="redeemStatus" label="兑奖状态" width="100" />
                </el-table>
            </PlatformState>
            <p v-if="current" class="platform-muted">开奖后请添加供货团长领奖微信：{{ current.rewardWechatId || '未配置' }}</p>
        </el-drawer>

        <el-dialog v-model="editVisible" :title="form.id ? '编辑期次' : '新建期次'" width="640px">
            <el-form label-width="120px">
                <el-form-item label="期次名称"><el-input v-model="form.title" /></el-form-item>
                <el-form-item label="供货团长 ID"><el-input v-model="form.supplyCaptainId" /></el-form-item>
                <el-form-item label="开始时间"><el-input v-model="form.startTime" placeholder="YYYY-MM-DD HH:mm:ss" /></el-form-item>
                <el-form-item label="结束时间"><el-input v-model="form.endTime" placeholder="YYYY-MM-DD HH:mm:ss" /></el-form-item>
                <el-form-item label="领奖微信号"><el-input v-model="form.rewardWechatId" /></el-form-item>
                <el-form-item label="兑奖方式">
                    <el-select v-model="form.payoutType" style="width: 100%">
                        <el-option label="线下微信兑奖" value="offline_wechat" />
                        <el-option label="平台余额发奖（预留）" value="wallet" />
                    </el-select>
                </el-form-item>
                <el-form-item label="阶梯奖励">
                    <div v-for="(tier, idx) in form.tiers" :key="idx" class="tier-row">
                        <span>第 {{ idx + 1 }} 级</span>
                        <el-input v-model="tier.thresholdYuan" placeholder="门槛（元）" style="width: 140px" />
                        <el-input v-model="tier.rewardText" placeholder="奖励内容" />
                    </div>
                    <el-button :disabled="form.tiers.length >= 10" @click="form.tiers.push({ thresholdYuan: '', rewardText: '' })">增加阶梯</el-button>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="editVisible = false">取消</el-button>
                <el-button type="primary" @click="save">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { yuanToFen } from '@/api/dtt/money'
import {
    endLeaderboard,
    fetchLeaderboardEntries,
    fetchLeaderboards,
    saveLeaderboard,
    yuanText,
} from '@/api/platform'
import type { LeaderboardEntry, LeaderboardPeriod } from '@/api/platform/types'

const loading = ref(false)
const error = ref('')
const list = ref<LeaderboardPeriod[]>([])
const rankVisible = ref(false)
const rankLoading = ref(false)
const rankError = ref('')
const entries = ref<LeaderboardEntry[]>([])
const current = ref<LeaderboardPeriod | null>(null)
const editVisible = ref(false)
const form = reactive({
    id: '',
    title: '',
    supplyCaptainId: '',
    startTime: '',
    endTime: '',
    rewardWechatId: '',
    payoutType: 'offline_wechat',
    tiers: [{ thresholdYuan: '', rewardText: '' }] as Array<{ thresholdYuan: string; rewardText: string }>,
})

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchLeaderboards({ page: 1, pageSize: 50 })
        list.value = result.list
    } catch (err) {
        list.value = []
        error.value = errorMessage(err, '龙虎榜接口未连通')
    } finally {
        loading.value = false
    }
}

async function openRank(row: LeaderboardPeriod) {
    current.value = row
    rankVisible.value = true
    await reloadRank()
}

async function reloadRank() {
    if (!current.value) return
    rankLoading.value = true
    rankError.value = ''
    try {
        entries.value = await fetchLeaderboardEntries(current.value.id)
    } catch (err) {
        entries.value = []
        rankError.value = errorMessage(err, '实时榜单接口未连通')
    } finally {
        rankLoading.value = false
    }
}

function openEdit(row?: LeaderboardPeriod) {
    form.id = row?.id || ''
    form.title = row?.title || ''
    form.supplyCaptainId = row?.supplyCaptainId || ''
    form.startTime = row?.startTime || ''
    form.endTime = row?.endTime || ''
    form.rewardWechatId = row?.rewardWechatId || ''
    form.payoutType = row?.payoutType || 'offline_wechat'
    form.tiers = row?.tiers.length
        ? row.tiers.map((item) => ({ thresholdYuan: (item.thresholdFen / 100).toFixed(2), rewardText: item.rewardText }))
        : [{ thresholdYuan: '', rewardText: '' }]
    editVisible.value = true
}

async function save() {
    if (form.tiers.length > 10) {
        ElMessage.warning('单期最多 10 级阶梯奖励')
        return
    }
    try {
        await saveLeaderboard({
            title: form.title,
            supply_captain_id: form.supplyCaptainId,
            start_time: form.startTime,
            end_time: form.endTime,
            reward_wechat_id: form.rewardWechatId,
            payout_type: form.payoutType,
            status: 'active',
            tiers: form.tiers.map((item, idx) => ({
                tier_no: idx + 1,
                threshold_amount_fen: yuanToFen(item.thresholdYuan),
                reward_desc: item.rewardText,
            })),
        }, form.id || undefined)
        ElMessage.success('期次已保存')
        editVisible.value = false
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '保存失败。同一供货团长同时仅允许 1 期 active。'))
    }
}

async function endPeriod(row: LeaderboardPeriod) {
    try {
        await endLeaderboard(row.id)
        ElMessage.success('已提前结束')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '结束期次失败'))
    }
}

onMounted(() => {
    void load()
})
</script>

<style scoped>
.tier-row {
    display: flex;
    gap: 8px;
    margin-bottom: 8px;
    align-items: center;
}
</style>
