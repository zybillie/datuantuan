<template>
    <div class="dtt-page">
        <div class="dtt-card status-bar">
            <div class="status-left">
                <el-tag :type="store.enabled ? 'success' : 'info'" size="large">
                    {{ store.enabled ? '积分商城已开启' : '积分商城已停用' }}
                </el-tag>
                <span class="status-tip">积分商城支持团员通过订阅、消费、分享和每日打卡获取积分并兑换好礼</span>
            </div>
            <el-button :type="store.enabled ? 'danger' : 'primary'" plain @click="toggleMallEnabled">
                {{ store.enabled ? '停用积分商城' : '开启积分商城' }}
            </el-button>
        </div>

        <div class="dtt-card">
            <el-tabs v-model="activeTab">
                <el-tab-pane label="积分商城规则" name="rules" />
                <el-tab-pane label="团员积分" name="memberPoints" />
            </el-tabs>

            <template v-if="activeTab === 'rules'">
                <!-- 团员积分获得方式 -->
                <div class="section-block">
                    <div class="section-head">
                        <span class="section-title">团员积分获得方式</span>
                        <el-button size="small" type="primary" plain @click="openRulesDialog">修改</el-button>
                    </div>
                    <ul class="rule-list">
                        <li>首次订阅，奖励 {{ store.rules.subscribePoints }} 积分</li>
                        <li>每消费1元，奖励 {{ store.rules.spendPerYuanPoints }} 积分</li>
                        <li>跟团后分享至群聊，奖励 {{ store.rules.sharePoints }} 积分</li>
                        <li>
                            每日打卡团长主页，奖励 {{ store.rules.checkinPoints }} 积分
                            <el-button link type="primary" style="margin-left: 8px" @click="shareToCommunity">分享到社群</el-button>
                            <span class="rule-note">（只有从积分商城分享打卡才生效）</span>
                        </li>
                        <li>每天每位团员最多兑换 {{ store.rules.dailyExchangeLimit }} 次奖品</li>
                    </ul>
                </div>

                <!-- 商城奖品：无门槛券 -->
                <div class="section-block">
                    <div class="section-head">
                        <span class="section-title">商城奖品 · 设置无门槛券</span>
                        <el-button size="small" type="primary" @click="openPrizeDialog('no_threshold')">新增无门槛券</el-button>
                    </div>
                    <el-table :data="store.noThresholdCoupons" border stripe>
                        <el-table-column prop="title" label="优惠金额" min-width="140" />
                        <el-table-column prop="totalQty" label="总数量" width="95" align="center" />
                        <el-table-column prop="exchangedQty" label="已兑换数量" width="110" align="center" />
                        <el-table-column prop="validDays" label="使用期限" width="100" align="center" />
                        <el-table-column prop="requiredPoints" label="兑换所需积分" width="125" align="center" />
                        <el-table-column prop="listedAt" label="上架时间" width="175" align="center" />
                        <el-table-column label="操作" width="170" align="center">
                            <template #default="{ row, $index }">
                                <el-button link type="primary" @click="pinPrize('noThresholdCoupons', $index)">置顶</el-button>
                                <el-button link type="primary" @click="openPrizeDialog('no_threshold', row)">修改</el-button>
                                <el-button link type="danger" @click="deletePrize('noThresholdCoupons', row.id)">删除</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>

                <!-- 商城奖品：满减券 -->
                <div class="section-block">
                    <div class="section-head">
                        <span class="section-title">设置满减券</span>
                        <el-button size="small" type="primary" plain @click="openPrizeDialog('full_reduction')">新增满减券</el-button>
                    </div>
                    <el-table :data="store.fullReductionCoupons" border stripe empty-text="暂未设置满减券">
                        <el-table-column prop="title" label="优惠金额" min-width="160" />
                        <el-table-column prop="totalQty" label="总数量" width="95" align="center" />
                        <el-table-column prop="exchangedQty" label="已兑换数量" width="110" align="center" />
                        <el-table-column prop="validDays" label="使用期限" width="100" align="center" />
                        <el-table-column prop="requiredPoints" label="兑换所需积分" width="125" align="center" />
                        <el-table-column prop="listedAt" label="上架时间" width="175" align="center" />
                        <el-table-column label="操作" width="170" align="center">
                            <template #default="{ row, $index }">
                                <el-button link type="primary" @click="pinPrize('fullReductionCoupons', $index)">置顶</el-button>
                                <el-button link type="primary" @click="openPrizeDialog('full_reduction', row)">修改</el-button>
                                <el-button link type="danger" @click="deletePrize('fullReductionCoupons', row.id)">删除</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>

                <!-- 商城奖品：实物奖品 -->
                <div class="section-block">
                    <div class="section-head">
                        <div>
                            <span class="section-title">设置实物奖品</span>
                            <span class="rule-note" style="margin-left: 10px">
                                新增实物奖品前请先设置奖品物流方式
                                <el-button link type="primary" @click="logisticsVisible = true">去设置</el-button>
                                （当前：{{ store.logisticsMode }}）
                            </span>
                        </div>
                        <el-button size="small" type="primary" plain @click="openPrizeDialog('physical')">新增实物奖品</el-button>
                    </div>
                    <el-table :data="store.physicalPrizes" border stripe empty-text="暂未设置实物奖品">
                        <el-table-column prop="title" label="奖品名称" min-width="160" />
                        <el-table-column prop="totalQty" label="总数量" width="95" align="center" />
                        <el-table-column prop="exchangedQty" label="已兑换数量" width="110" align="center" />
                        <el-table-column prop="validDays" label="核销/领取期限" width="120" align="center" />
                        <el-table-column prop="requiredPoints" label="兑换所需积分" width="125" align="center" />
                        <el-table-column prop="listedAt" label="上架时间" width="175" align="center" />
                        <el-table-column label="操作" width="170" align="center">
                            <template #default="{ row, $index }">
                                <el-button link type="primary" @click="pinPrize('physicalPrizes', $index)">置顶</el-button>
                                <el-button link type="primary" @click="openPrizeDialog('physical', row)">修改</el-button>
                                <el-button link type="danger" @click="deletePrize('physicalPrizes', row.id)">删除</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
            </template>

            <!-- 团员积分 -->
            <template v-else>
                <el-table :data="memberPointList" border stripe>
                    <el-table-column prop="nickname" label="团员昵称" min-width="160" />
                    <el-table-column prop="points" label="当前可用积分" width="130" align="center" />
                    <el-table-column prop="totalEarned" label="累计获得积分" width="130" align="center" />
                    <el-table-column prop="exchanged" label="已兑换次数" width="120" align="center" />
                    <el-table-column prop="lastChange" label="最近变动时间" width="175" align="center" />
                </el-table>
            </template>
        </div>

        <!-- 修改积分规则 -->
        <el-dialog v-model="rulesDialogVisible" title="修改团员积分获得方式" width="460px">
            <el-form :model="rulesDraft" label-width="140px">
                <el-form-item label="首次订阅奖励">
                    <el-input-number v-model="rulesDraft.subscribePoints" :min="0" :max="500" /> 积分
                </el-form-item>
                <el-form-item label="每消费1元奖励">
                    <el-input-number v-model="rulesDraft.spendPerYuanPoints" :min="0" :max="100" /> 积分
                </el-form-item>
                <el-form-item label="分享群聊奖励">
                    <el-input-number v-model="rulesDraft.sharePoints" :min="0" :max="100" /> 积分
                </el-form-item>
                <el-form-item label="每日打卡奖励">
                    <el-input-number v-model="rulesDraft.checkinPoints" :min="0" :max="100" /> 积分
                </el-form-item>
                <el-form-item label="每日最多兑换">
                    <el-input-number v-model="rulesDraft.dailyExchangeLimit" :min="1" :max="20" /> 次
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="rulesDialogVisible = false">取消</el-button>
                <el-button type="primary" @click="saveRules">保存</el-button>
            </template>
        </el-dialog>

        <!-- 新增/编辑奖品 -->
        <el-dialog v-model="prizeDialogVisible" :title="prizeDialogTitle" width="460px">
            <el-form :model="prizeForm" label-width="110px">
                <el-form-item :label="prizeKind === 'physical' ? '奖品名称' : '优惠金额'">
                    <el-input v-model="prizeForm.title" :placeholder="prizeKind === 'no_threshold' ? '如：5元无门槛' : prizeKind === 'full_reduction' ? '如：满50减8' : '如：新鲜蓝莓1盒'" />
                </el-form-item>
                <el-form-item label="总数量">
                    <el-input-number v-model="prizeForm.totalQty" :min="1" :max="100000" />
                </el-form-item>
                <el-form-item label="使用期限">
                    <el-input v-model="prizeForm.validDays" placeholder="如：30天" />
                </el-form-item>
                <el-form-item label="兑换所需积分">
                    <el-input-number v-model="prizeForm.requiredPoints" :min="1" :max="100000" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="prizeDialogVisible = false">取消</el-button>
                <el-button type="primary" @click="savePrize">保存</el-button>
            </template>
        </el-dialog>

        <!-- 实物奖品物流方式 -->
        <el-dialog v-model="logisticsVisible" title="设置实物奖品物流方式" width="420px">
            <el-radio-group v-model="store.logisticsMode">
                <el-radio label="自提点核销领取">自提点核销领取</el-radio>
                <el-radio label="快递包邮寄送">快递包邮寄送</el-radio>
                <el-radio label="快递+自提均支持">快递+自提均支持</el-radio>
            </el-radio-group>
            <template #footer>
                <el-button @click="logisticsVisible = false">取消</el-button>
                <el-button type="primary" @click="persist('奖品物流方式已保存'); logisticsVisible = false">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

interface PrizeItem {
    id: number
    title: string
    totalQty: number
    exchangedQty: number
    validDays: string
    requiredPoints: number
    listedAt: string
}

const STORAGE_KEY = 'score_mall_state'

const store = reactive(
    loadMockData(STORAGE_KEY, {
        enabled: true,
        logisticsMode: '自提点核销领取',
        rules: {
            subscribePoints: 10,
            spendPerYuanPoints: 1,
            sharePoints: 1,
            checkinPoints: 1,
            dailyExchangeLimit: 1
        },
        noThresholdCoupons: [
            {
                id: 1,
                title: '5元无门槛',
                totalQty: 100,
                exchangedQty: 0,
                validDays: '30天',
                requiredPoints: 500,
                listedAt: '2026-12-23 00:00:00'
            }
        ] as PrizeItem[],
        fullReductionCoupons: [] as PrizeItem[],
        physicalPrizes: [] as PrizeItem[]
    })
)

const activeTab = ref<'rules' | 'memberPoints'>('rules')

const memberPointList = ref([
    { nickname: '邻里管家-陈晓梅', points: 960, totalEarned: 1260, exchanged: 1, lastChange: '2026-12-23 09:12:00' },
    { nickname: '南通崇川-林女士', points: 420, totalEarned: 420, exchanged: 0, lastChange: '2026-12-22 18:40:00' },
    { nickname: '爱吃车厘子的小周', points: 185, totalEarned: 185, exchanged: 0, lastChange: '2026-12-21 20:05:00' }
])

async function persist(msg?: string) {
    await dttRequest({ url: '/score/save', method: 'post', data: { ...store } }, () => {
        saveMockData(STORAGE_KEY, JSON.parse(JSON.stringify(store)))
        return true
    })
    if (msg) ElMessage.success(msg)
}

function toggleMallEnabled() {
    store.enabled = !store.enabled
    persist(store.enabled ? '积分商城已开启' : '积分商城已停用')
}

function shareToCommunity() {
    ElMessage.success('已生成积分商城打卡分享口令，可直接转发至微信社群')
}

const rulesDialogVisible = ref(false)
const rulesDraft = reactive({ ...store.rules })

function openRulesDialog() {
    Object.assign(rulesDraft, store.rules)
    rulesDialogVisible.value = true
}

function saveRules() {
    Object.assign(store.rules, rulesDraft)
    rulesDialogVisible.value = false
    persist('积分获得规则已更新')
}

const logisticsVisible = ref(false)
const prizeDialogVisible = ref(false)
const prizeKind = ref<'no_threshold' | 'full_reduction' | 'physical'>('no_threshold')
const editingPrizeId = ref<number | null>(null)
const prizeForm = reactive({
    title: '',
    totalQty: 100,
    validDays: '30天',
    requiredPoints: 500
})

const prizeDialogTitle = computed(() => {
    const action = editingPrizeId.value ? '修改' : '新增'
    if (prizeKind.value === 'no_threshold') return `${action}无门槛券`
    if (prizeKind.value === 'full_reduction') return `${action}满减券`
    return `${action}实物奖品`
})

function openPrizeDialog(kind: 'no_threshold' | 'full_reduction' | 'physical', row?: PrizeItem) {
    prizeKind.value = kind
    if (row) {
        editingPrizeId.value = row.id
        prizeForm.title = row.title
        prizeForm.totalQty = row.totalQty
        prizeForm.validDays = row.validDays
        prizeForm.requiredPoints = row.requiredPoints
    } else {
        editingPrizeId.value = null
        prizeForm.title = ''
        prizeForm.totalQty = 100
        prizeForm.validDays = '30天'
        prizeForm.requiredPoints = 500
    }
    prizeDialogVisible.value = true
}

function getListByKind(kind: 'no_threshold' | 'full_reduction' | 'physical') {
    if (kind === 'no_threshold') return store.noThresholdCoupons
    if (kind === 'full_reduction') return store.fullReductionCoupons
    return store.physicalPrizes
}

function savePrize() {
    if (!prizeForm.title.trim()) {
        ElMessage.warning('请填写奖品/优惠金额名称')
        return
    }
    const list = getListByKind(prizeKind.value)
    if (editingPrizeId.value) {
        const target = list.find(i => i.id === editingPrizeId.value)
        if (target) {
            target.title = prizeForm.title.trim()
            target.totalQty = prizeForm.totalQty
            target.validDays = prizeForm.validDays
            target.requiredPoints = prizeForm.requiredPoints
        }
    } else {
        list.push({
            id: Date.now(),
            title: prizeForm.title.trim(),
            totalQty: prizeForm.totalQty,
            exchangedQty: 0,
            validDays: prizeForm.validDays || '30天',
            requiredPoints: prizeForm.requiredPoints,
            listedAt: new Date().toISOString().slice(0, 19).replace('T', ' ')
        })
    }
    prizeDialogVisible.value = false
    persist('奖品已保存')
}

function pinPrize(field: 'noThresholdCoupons' | 'fullReductionCoupons' | 'physicalPrizes', idx: number) {
    if (idx <= 0) return
    const list = store[field]
    const [item] = list.splice(idx, 1)
    list.unshift(item)
    persist('已置顶')
}

function deletePrize(field: 'noThresholdCoupons' | 'fullReductionCoupons' | 'physicalPrizes', id: number) {
    store[field] = store[field].filter(i => i.id !== id)
    persist('已删除')
}
</script>

<style scoped lang="scss">
.status-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}
.status-left {
    display: flex;
    align-items: center;
    gap: 12px;
}
.status-tip {
    font-size: 13px;
    color: #606266;
}
.section-block {
    margin-bottom: 24px;
    &:last-child {
        margin-bottom: 0;
    }
}
.section-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
}
.section-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2329;
}
.rule-list {
    margin: 0;
    padding-left: 18px;
    line-height: 2;
    font-size: 14px;
    color: #303133;
}
.rule-note {
    font-size: 12px;
    color: #909399;
}
</style>