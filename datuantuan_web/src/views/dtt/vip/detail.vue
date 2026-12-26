<template>
    <div class="dtt-page">
        <el-alert
            v-if="pageError"
            type="error"
            :title="pageError"
            show-icon
            :closable="false"
        />

        <template v-if="!adjustMode">
            <div class="dtt-card">
                <div class="vip-header-bar">
                    <span class="vip-summary">{{ summaryText }}</span>
                    <div class="vip-actions">
                        <el-button type="primary" :disabled="Boolean(pageError) || loading" @click="openAdjust">调整会员</el-button>
                        <el-button :disabled="Boolean(pageError) || loading" @click="openRules">修改规则</el-button>
                    </div>
                </div>

                <el-table v-loading="loading" :data="levelRows" border style="width: 100%" empty-text="暂无会员等级数据">
                    <el-table-column prop="level" label="会员等级" width="180" />
                    <el-table-column prop="growthRange" label="成长值" min-width="200" />
                    <el-table-column prop="benefit" label="等级权益" min-width="200" />
                    <el-table-column label="人数" width="140">
                        <template #default="{ row }">{{ pageError ? '--' : row.count }}</template>
                    </el-table-column>
                    <el-table-column label="操作" width="140">
                        <template #default="{ row }">
                            <el-button link type="primary" :disabled="Boolean(pageError)" @click="openLevelDetail(row)">查看详情</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </template>

        <template v-else>
            <div class="dtt-card">
                <div class="adjust-top-row">
                    <span class="adjust-title">当前共有{{ pageError ? '--' : adjustMembers.length }}位成员</span>
                </div>

                <div class="adjust-filter-row">
                    <el-select v-model="adjustFilterLevel" placeholder="筛选会员等级" clearable style="width: 190px">
                        <el-option v-for="lv in levelRows" :key="lv.key" :label="lv.level" :value="lv.key" />
                    </el-select>
                    <el-input v-model="adjustKeyword" placeholder="搜索微信昵称/手机号" clearable style="width: 240px">
                        <template #append>
                            <el-button @click="adjustKeyword = adjustKeyword.trim()">查询</el-button>
                        </template>
                    </el-input>
                </div>

                <el-table
                    v-loading="adjustLoading"
                    :data="filteredAdjustMembers"
                    border
                    style="width: 100%"
                    empty-text="暂无数据"
                    @selection-change="onAdjustSelectionChange"
                >
                    <el-table-column type="selection" width="44" />
                    <el-table-column label="成员" min-width="200">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openMemberDetail(row)">{{ row.nickname || row.userId }}</el-button>
                        </template>
                    </el-table-column>
                    <el-table-column prop="phone" label="手机号" width="140" />
                    <el-table-column label="会员等级" width="140">
                        <template #default="{ row }">{{ displayLevelName(row) }}</template>
                    </el-table-column>
                    <el-table-column prop="growthValue" label="成长值" width="100" />
                    <el-table-column prop="pointsBalance" label="可用积分" width="100" />
                    <el-table-column label="操作" width="120">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openMemberDetail(row)">查看详情</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>

            <div class="adjust-bottom-bar">
                <span>已选{{ selectedAdjustMembers.length }}人，调整至</span>
                <el-select v-model="targetLevelKey" style="width: 180px">
                    <el-option v-for="lv in levelRows" :key="lv.key" :label="lv.level" :value="lv.key" />
                </el-select>
                <el-button type="primary" :loading="adjustSaving" @click="confirmAdjust">确认调整</el-button>
                <el-button @click="adjustMode = false">退出调整</el-button>
            </div>
        </template>

        <el-dialog v-model="rulesVisible" title="修改规则" width="720px" destroy-on-close>
            <el-alert
                v-if="rulesError"
                type="error"
                :title="rulesError"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />
            <el-table :data="ruleDraft" border empty-text="暂无会员等级，请先新增">
                <el-table-column label="会员等级" min-width="140">
                    <template #default="{ row }">
                        <el-input v-model="row.name" maxlength="40" />
                    </template>
                </el-table-column>
                <el-table-column label="成长值" width="140">
                    <template #default="{ row }">
                        <el-input-number v-model="row.minGrowth" :min="0" :step="1" controls-position="right" style="width: 120px" />
                    </template>
                </el-table-column>
                <el-table-column label="等级权益" min-width="180">
                    <template #default="{ row }">
                        <el-input v-model="row.benefitsDesc" maxlength="300" placeholder="折扣或权益说明" />
                    </template>
                </el-table-column>
                <el-table-column label="权益折扣" width="140">
                    <template #default="{ row }">
                        <el-input-number v-model="row.discountRate" :min="0.1" :max="1" :step="0.01" :precision="2" controls-position="right" style="width: 120px" />
                    </template>
                </el-table-column>
            </el-table>
            <div class="rules-actions">
                <el-button @click="addRuleDraft">新增等级</el-button>
            </div>
            <template #footer>
                <el-button @click="rulesVisible = false">取消</el-button>
                <el-button type="primary" :loading="rulesSaving" @click="saveRules">保存</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="detailVisible" :title="`${selectedLevel?.level || ''} 会员详情`" width="760px" destroy-on-close>
            <el-alert
                v-if="detailError"
                type="error"
                :title="detailError"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />
            <el-descriptions v-if="selectedLevel" :column="2" border style="margin-bottom: 14px">
                <el-descriptions-item label="会员等级">{{ selectedLevel.level }}</el-descriptions-item>
                <el-descriptions-item label="人数">{{ detailError ? '--' : selectedLevelMembers.length }}</el-descriptions-item>
                <el-descriptions-item label="成长值">{{ selectedLevel.growthRange }}</el-descriptions-item>
                <el-descriptions-item label="等级权益">{{ selectedLevel.benefit }}</el-descriptions-item>
            </el-descriptions>
            <el-table v-loading="detailLoading" :data="selectedLevelMembers" border empty-text="该等级下暂无会员">
                <el-table-column label="团员" min-width="140">
                    <template #default="{ row }">{{ row.nickname || row.userId }}</template>
                </el-table-column>
                <el-table-column prop="phone" label="手机号" width="130" />
                <el-table-column prop="growthValue" label="成长值" width="90" />
                <el-table-column prop="pointsBalance" label="可用积分" width="100" />
                <el-table-column label="更新时间" width="170">
                    <template #default="{ row }">{{ formatApiDateTime(row.updatedAt) }}</template>
                </el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="openMemberDetail(row)">查看详情</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-dialog>

        <el-dialog v-model="memberDetailVisible" title="会员详情" width="560px" destroy-on-close>
            <el-alert
                v-if="memberDetailError"
                type="error"
                :title="memberDetailError"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />
            <el-descriptions v-if="activeMember" :column="2" border>
                <el-descriptions-item label="团员">{{ activeMember.nickname || '--' }}</el-descriptions-item>
                <el-descriptions-item label="姓名">{{ activeMember.realName || '--' }}</el-descriptions-item>
                <el-descriptions-item label="手机号">{{ activeMember.phone || '--' }}</el-descriptions-item>
                <el-descriptions-item label="会员等级">{{ displayLevelName(activeMember) }}</el-descriptions-item>
                <el-descriptions-item label="成长值">{{ activeMember.growthValue }}</el-descriptions-item>
                <el-descriptions-item label="可用积分">{{ activeMember.pointsBalance }}</el-descriptions-item>
                <el-descriptions-item label="累计获得">{{ activeMember.totalPointsEarned }}</el-descriptions-item>
                <el-descriptions-item label="累计消耗">{{ activeMember.totalPointsSpent }}</el-descriptions-item>
                <el-descriptions-item label="订单数">{{ activeMember.orderCount }}</el-descriptions-item>
                <el-descriptions-item label="消费总额">{{ formatFenYuan(activeMember.totalSpentFen) }}</el-descriptions-item>
                <el-descriptions-item label="更新时间" :span="2">{{ formatApiDateTime(activeMember.updatedAt) }}</el-descriptions-item>
            </el-descriptions>
            <template #footer>
                <el-button @click="memberDetailVisible = false">关闭</el-button>
                <el-button type="primary" :disabled="!activeMember" @click="openPointsDialog">调整积分</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="pointsDialogVisible" title="调整团员积分" width="480px" destroy-on-close>
            <el-form v-if="activeMember" :model="pointsForm" label-width="110px">
                <el-form-item label="团员">{{ activeMember.nickname || activeMember.userId }}</el-form-item>
                <el-form-item label="当前积分">{{ activeMember.pointsBalance }}</el-form-item>
                <el-form-item label="当前成长值">{{ activeMember.growthValue }}</el-form-item>
                <el-form-item label="积分变动" required>
                    <el-input-number v-model="pointsForm.delta" :step="1" controls-position="right" />
                </el-form-item>
                <el-form-item label="成长值变动">
                    <el-input-number v-model="pointsForm.growthDelta" :step="1" controls-position="right" />
                </el-form-item>
                <el-form-item label="备注">
                    <el-input v-model="pointsForm.remark" maxlength="200" show-word-limit placeholder="选填" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="pointsDialogVisible = false">取消</el-button>
                <el-button type="primary" :loading="pointsSaving" @click="submitPointsAdjust">确认调整</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
    adjustMemberPoints,
    createMembershipLevel,
    fetchAllMembershipMembers,
    fetchMembershipLevels,
    fetchMembershipMembers,
    formatApiDateTime,
    formatDiscountLabel,
    formatFenYuan,
    updateMembershipLevel,
    type MembershipLevel,
    type MembershipMember,
} from '@/api/dtt/membershipPoints'

interface LevelRow {
    key: string
    id: number
    level: string
    growthRange: string
    benefit: string
    count: number
    minGrowth: number
    isNonVip: boolean
}

interface RuleDraft {
    id: number
    name: string
    minGrowth: number
    discountRate: number
    benefitsDesc: string
    pointsRate: number
    status: number
    levelNo?: number
}

const NON_VIP_KEY = 'non-vip'
const NON_VIP_LABEL = '非VIP'

const loading = ref(false)
const pageError = ref('')
const levels = ref<MembershipLevel[]>([])
const members = ref<MembershipMember[]>([])

const adjustMode = ref(false)
const adjustLoading = ref(false)
const adjustSaving = ref(false)
const adjustFilterLevel = ref('')
const adjustKeyword = ref('')
const selectedAdjustMembers = ref<MembershipMember[]>([])
const targetLevelKey = ref(NON_VIP_KEY)

const rulesVisible = ref(false)
const rulesSaving = ref(false)
const rulesError = ref('')
const ruleDraft = ref<RuleDraft[]>([])

const detailVisible = ref(false)
const detailLoading = ref(false)
const detailError = ref('')
const selectedLevel = ref<LevelRow | null>(null)
const selectedLevelMembers = ref<MembershipMember[]>([])

const memberDetailVisible = ref(false)
const memberDetailError = ref('')
const activeMember = ref<MembershipMember | null>(null)

const pointsDialogVisible = ref(false)
const pointsSaving = ref(false)
const pointsForm = reactive({
    delta: 0,
    growthDelta: 0,
    remark: '',
})

function errorMessage(err: unknown, fallback: string): string {
    return err instanceof Error && err.message ? err.message : fallback
}

function enabledLevels(): MembershipLevel[] {
    return levels.value
        .filter((lv) => lv.status === 1)
        .slice()
        .sort((a, b) => a.minGrowth - b.minGrowth || a.levelNo - b.levelNo || a.id - b.id)
}

function growthRangeOf(level: MembershipLevel, sorted: MembershipLevel[]): string {
    const idx = sorted.findIndex((item) => item.id === level.id)
    const next = idx >= 0 ? sorted[idx + 1] : undefined
    if (!next) return `${level.minGrowth}以上`
    return `${level.minGrowth} ~ ${next.minGrowth}`
}

function benefitOf(level: MembershipLevel): string {
    if (level.benefitsDesc) return level.benefitsDesc
    return formatDiscountLabel(level.discountRate)
}

function isVipMember(member: MembershipMember, vipIds: Set<number>): boolean {
    return member.levelId > 0 && vipIds.has(member.levelId)
}

function membersOfDisplayedLevel(
    list: MembershipMember[],
    row: Pick<LevelRow, 'id' | 'isNonVip'>,
    vipIds: Set<number>,
): MembershipMember[] {
    if (row.isNonVip) return list.filter((member) => !isVipMember(member, vipIds))
    return list.filter((member) => member.levelId === row.id)
}

const vipLevelIds = computed(() => new Set(enabledLevels().map((lv) => lv.id)))

const vipMemberTotal = computed(() => members.value.filter((m) => isVipMember(m, vipLevelIds.value)).length)
const nonVipCount = computed(() => members.value.filter((m) => !isVipMember(m, vipLevelIds.value)).length)

const summaryText = computed(() => {
    if (pageError.value) return '会员数据加载失败'
    if (loading.value && !levels.value.length && !members.value.length) return '正在加载会员数据'
    return `当前共有${vipMemberTotal.value}位会员，${nonVipCount.value}位非会员`
})

const levelRows = computed<LevelRow[]>(() => {
    if (pageError.value) return []
    const sorted = enabledLevels()
    const rows: LevelRow[] = sorted.map((lv) => ({
        key: String(lv.id),
        id: lv.id,
        level: lv.name || `等级${lv.levelNo || lv.id}`,
        growthRange: growthRangeOf(lv, sorted),
        benefit: benefitOf(lv),
        count: membersOfDisplayedLevel(members.value, { id: lv.id, isNonVip: false }, vipLevelIds.value).length,
        minGrowth: lv.minGrowth,
        isNonVip: false,
    }))
    rows.push({
        key: NON_VIP_KEY,
        id: 0,
        level: NON_VIP_LABEL,
        growthRange: '无',
        benefit: '不享折扣',
        count: membersOfDisplayedLevel(members.value, { id: 0, isNonVip: true }, vipLevelIds.value).length,
        minGrowth: 0,
        isNonVip: true,
    })
    return rows
})

const adjustMembers = computed(() => members.value)

const filteredAdjustMembers = computed(() => {
    const kw = adjustKeyword.value.trim().toLowerCase()
    return adjustMembers.value.filter((row) => {
        if (adjustFilterLevel.value) {
            const target = levelRows.value.find((lv) => lv.key === adjustFilterLevel.value)
            if (target?.isNonVip) {
                if (isVipMember(row, vipLevelIds.value)) return false
            } else if (target && !membersOfDisplayedLevel([row], target, vipLevelIds.value).length) {
                return false
            }
        }
        if (!kw) return true
        return [row.nickname, row.realName, row.phone].some((v) => String(v || '').toLowerCase().includes(kw))
    })
})

function displayLevelName(row: MembershipMember): string {
    if (row.levelName) return row.levelName
    if (row.levelId > 0) {
        const hit = levels.value.find((lv) => lv.id === row.levelId)
        if (hit?.name) return hit.name
    }
    return NON_VIP_LABEL
}

async function loadPage() {
    loading.value = true
    pageError.value = ''
    try {
        const [levelResult, memberResult] = await Promise.all([
            fetchMembershipLevels(),
            fetchAllMembershipMembers(),
        ])
        levels.value = levelResult.list
        members.value = memberResult
    } catch (err) {
        levels.value = []
        members.value = []
        pageError.value = errorMessage(err, '会员数据加载失败')
        ElMessage.error(pageError.value)
    } finally {
        loading.value = false
    }
}

async function openAdjust() {
    adjustMode.value = true
    adjustFilterLevel.value = ''
    adjustKeyword.value = ''
    selectedAdjustMembers.value = []
    targetLevelKey.value = levelRows.value[0]?.key || NON_VIP_KEY
    adjustLoading.value = true
    try {
        members.value = await fetchAllMembershipMembers()
        pageError.value = ''
    } catch (err) {
        members.value = []
        pageError.value = errorMessage(err, '团员列表加载失败')
        ElMessage.error(pageError.value)
    } finally {
        adjustLoading.value = false
    }
}

function onAdjustSelectionChange(rows: MembershipMember[]) {
    selectedAdjustMembers.value = rows
}

async function confirmAdjust() {
    if (!selectedAdjustMembers.value.length) {
        ElMessage.warning('请先选择需要调整的成员')
        return
    }
    const target = levelRows.value.find((lv) => lv.key === targetLevelKey.value)
    if (!target) {
        ElMessage.warning('请选择目标会员等级')
        return
    }
    adjustSaving.value = true
    const failures: string[] = []
    try {
        for (const member of selectedAdjustMembers.value) {
            const targetGrowth = target.isNonVip ? 0 : target.minGrowth
            const growthDelta = targetGrowth - member.growthValue
            if (growthDelta === 0) continue
            try {
                await adjustMemberPoints(member.userId, {
                    delta: 0,
                    growthDelta,
                    remark: `调整会员至${target.level}`,
                })
            } catch (err) {
                failures.push(`${member.nickname || member.userId}：${errorMessage(err, '调整失败')}`)
            }
        }
        members.value = await fetchAllMembershipMembers()
        if (failures.length) {
            ElMessage.error(`部分成员调整失败：${failures.join('；')}`)
        } else {
            ElMessage.success('会员等级已按成长值规则调整')
            adjustMode.value = false
        }
    } catch (err) {
        members.value = []
        pageError.value = errorMessage(err, '调整后刷新会员数据失败')
        ElMessage.error(pageError.value)
    } finally {
        adjustSaving.value = false
    }
}

function openRules() {
    rulesError.value = ''
    ruleDraft.value = levels.value.map((lv) => ({
        id: lv.id,
        name: lv.name,
        minGrowth: lv.minGrowth,
        discountRate: lv.discountRate,
        benefitsDesc: lv.benefitsDesc,
        pointsRate: lv.pointsRate,
        status: lv.status,
        levelNo: lv.levelNo,
    }))
    rulesVisible.value = true
}

function addRuleDraft() {
    ruleDraft.value.push({
        id: 0,
        name: '',
        minGrowth: 0,
        discountRate: 1,
        benefitsDesc: '',
        pointsRate: 1,
        status: 1,
    })
}

async function saveRules() {
    rulesError.value = ''
    for (const row of ruleDraft.value) {
        if (!row.name.trim()) {
            ElMessage.warning('请填写等级名称')
            return
        }
        if (!Number.isInteger(row.minGrowth) || row.minGrowth < 0) {
            ElMessage.warning('成长值门槛须为非负整数')
            return
        }
    }
    rulesSaving.value = true
    try {
        for (const row of ruleDraft.value) {
            const payload = {
                name: row.name.trim(),
                minGrowth: row.minGrowth,
                pointsRate: row.pointsRate,
                discountRate: row.discountRate,
                benefitsDesc: row.benefitsDesc.trim(),
                status: row.status,
                ...(row.levelNo ? { levelNo: row.levelNo } : {}),
            }
            if (row.id) await updateMembershipLevel(row.id, payload)
            else await createMembershipLevel(payload)
        }
        rulesVisible.value = false
        ElMessage.success('会员规则已保存')
        await loadPage()
    } catch (err) {
        rulesError.value = errorMessage(err, '保存会员规则失败')
        ElMessage.error(rulesError.value)
    } finally {
        rulesSaving.value = false
    }
}

async function openLevelDetail(row: LevelRow) {
    selectedLevel.value = row
    selectedLevelMembers.value = []
    detailError.value = ''
    detailVisible.value = true
    detailLoading.value = true
    try {
        const all = await fetchAllMembershipMembers()
        members.value = all
        selectedLevelMembers.value = membersOfDisplayedLevel(all, row, vipLevelIds.value)
    } catch (err) {
        selectedLevelMembers.value = []
        detailError.value = errorMessage(err, '会员详情加载失败')
        ElMessage.error(detailError.value)
    } finally {
        detailLoading.value = false
    }
}

async function openMemberDetail(row: MembershipMember) {
    memberDetailError.value = ''
    activeMember.value = row
    memberDetailVisible.value = true
    try {
        const result = await fetchMembershipMembers({
            page: 1,
            pageSize: 20,
            keyword: row.phone || row.nickname,
        })
        const fresh = result.list.find((item) => item.userId === row.userId)
        if (!fresh) {
            throw new Error('未在会员接口中找到该团员')
        }
        activeMember.value = fresh
    } catch (err) {
        activeMember.value = null
        memberDetailError.value = errorMessage(err, '会员详情加载失败')
        ElMessage.error(memberDetailError.value)
    }
}

function openPointsDialog() {
    if (!activeMember.value) return
    pointsForm.delta = 0
    pointsForm.growthDelta = 0
    pointsForm.remark = ''
    pointsDialogVisible.value = true
}

async function submitPointsAdjust() {
    if (!activeMember.value) return
    const delta = Number(pointsForm.delta)
    const growthDelta = Number(pointsForm.growthDelta || 0)
    if (!Number.isInteger(delta) || !Number.isInteger(growthDelta)) {
        ElMessage.warning('积分和成长值变动须为整数')
        return
    }
    if (delta === 0 && growthDelta === 0) {
        ElMessage.warning('积分或成长值变动不能同时为 0')
        return
    }
    pointsSaving.value = true
    try {
        const result = await adjustMemberPoints(activeMember.value.userId, {
            delta,
            growthDelta,
            remark: pointsForm.remark.trim() || undefined,
        })
        ElMessage.success(`调整成功，当前积分 ${result.account.pointsBalance}，成长值 ${result.account.growthValue}`)
        pointsDialogVisible.value = false
        await loadPage()
        if (selectedLevel.value) await openLevelDetail(selectedLevel.value)
        const refreshed = members.value.find((item) => item.userId === activeMember.value?.userId)
        if (refreshed) activeMember.value = refreshed
    } catch (err: any) {
        const code = Number(err?.error_code || 0)
        if (code === 40921) {
            ElMessage.error('团员可用积分不足，无法扣减，请核对当前余额后再试')
        } else {
            ElMessage.error(errorMessage(err, '积分调整失败'))
        }
    } finally {
        pointsSaving.value = false
    }
}

onMounted(() => {
    void loadPage()
})
</script>

<style scoped lang="scss">
.vip-header-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
}
.vip-summary {
    font-size: 14px;
    font-weight: 500;
    color: #1f2329;
}
.vip-actions {
    display: flex;
    gap: 10px;
}
.adjust-top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
}
.adjust-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2329;
}
.adjust-filter-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
}
.adjust-bottom-bar {
    background: #fff;
    border-radius: 8px;
    padding: 14px 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    font-size: 13px;
    color: #303133;
}
.rules-actions {
    margin-top: 12px;
}
</style>
