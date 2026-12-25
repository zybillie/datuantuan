<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-tabs v-model="activeTab" @tab-change="onTabChange">
                <el-tab-pane label="会员等级" name="levels" />
                <el-tab-pane label="团员列表与积分调整" name="members" />
            </el-tabs>

            <el-alert
                v-if="pageError"
                type="error"
                :title="pageError"
                show-icon
                :closable="false"
                style="margin-bottom: 12px"
            />

            <template v-if="activeTab === 'levels'">
                <div class="dtt-toolbar">
                    <div class="dtt-toolbar-left">
                        <span class="summary-text">共 {{ levels.length }} 个会员等级</span>
                    </div>
                    <div class="dtt-toolbar-right">
                        <el-button @click="loadLevels">刷新</el-button>
                        <el-button type="primary" @click="openLevelDialog()">新增等级</el-button>
                    </div>
                </div>

                <el-table v-loading="levelsLoading" :data="levels" border stripe empty-text="暂无会员等级，请先新增">
                    <el-table-column prop="levelNo" label="序号" width="80" />
                    <el-table-column prop="name" label="等级名称" min-width="140" />
                    <el-table-column prop="minGrowth" label="成长值门槛" width="120" />
                    <el-table-column label="积分倍率" width="110">
                        <template #default="{ row }">{{ row.pointsRate }}x</template>
                    </el-table-column>
                    <el-table-column label="权益折扣" width="110">
                        <template #default="{ row }">{{ formatDiscountLabel(row.discountRate) }}</template>
                    </el-table-column>
                    <el-table-column prop="benefitsDesc" label="等级权益" min-width="200" show-overflow-tooltip />
                    <el-table-column label="状态" width="90">
                        <template #default="{ row }">
                            <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
                                {{ row.status === 1 ? '启用' : '停用' }}
                            </el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column label="更新时间" width="170">
                        <template #default="{ row }">{{ formatApiDateTime(row.updatedAt) }}</template>
                    </el-table-column>
                    <el-table-column label="操作" width="160" fixed="right">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openLevelDialog(row)">编辑</el-button>
                            <el-button link type="danger" @click="confirmDeleteLevel(row)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </template>

            <template v-else>
                <el-form :model="memberQuery" inline class="filter-form">
                    <el-form-item label="关键词">
                        <el-input
                            v-model="memberQuery.keyword"
                            placeholder="昵称 / 手机号 / 姓名"
                            clearable
                            style="width: 220px"
                            @keyup.enter="searchMembers"
                        />
                    </el-form-item>
                    <el-form-item label="会员等级">
                        <el-select v-model="memberQuery.levelId" placeholder="全部等级" clearable style="width: 180px">
                            <el-option
                                v-for="lv in levels"
                                :key="lv.id"
                                :label="lv.name"
                                :value="lv.id"
                            />
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="searchMembers">查询</el-button>
                        <el-button @click="resetMemberQuery">重置</el-button>
                    </el-form-item>
                </el-form>

                <el-table v-loading="membersLoading" :data="members" border stripe empty-text="暂无团员数据">
                    <el-table-column label="团员" min-width="180">
                        <template #default="{ row }">
                            <div class="member-cell">
                                <el-avatar :size="32" :src="row.avatarUrl || undefined">{{ (row.nickname || '团').slice(0, 1) }}</el-avatar>
                                <div>
                                    <div>{{ row.nickname || '--' }}</div>
                                    <div class="sub-text">{{ row.realName || '未填写姓名' }}</div>
                                </div>
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="phone" label="手机号" width="130" />
                    <el-table-column prop="levelName" label="会员等级" width="120" />
                    <el-table-column prop="growthValue" label="成长值" width="90" />
                    <el-table-column prop="pointsBalance" label="可用积分" width="100" />
                    <el-table-column prop="totalPointsEarned" label="累计获得" width="100" />
                    <el-table-column prop="totalPointsSpent" label="累计消耗" width="100" />
                    <el-table-column prop="orderCount" label="订单数" width="80" />
                    <el-table-column label="消费总额" width="110">
                        <template #default="{ row }">{{ formatFenYuan(row.totalSpentFen) }}</template>
                    </el-table-column>
                    <el-table-column label="更新时间" width="170">
                        <template #default="{ row }">{{ formatApiDateTime(row.updatedAt) }}</template>
                    </el-table-column>
                    <el-table-column label="操作" width="120" fixed="right">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openPointsDialog(row)">调整积分</el-button>
                        </template>
                    </el-table-column>
                </el-table>

                <div class="dtt-pagination">
                    <el-pagination
                        v-model:current-page="memberPage"
                        v-model:page-size="memberPageSize"
                        :page-sizes="[10, 20, 50, 100]"
                        layout="total, sizes, prev, pager, next"
                        :total="memberTotal"
                        @current-change="loadMembers"
                        @size-change="onMemberPageSizeChange"
                    />
                </div>
            </template>
        </div>

        <el-dialog v-model="levelDialogVisible" :title="editingLevelId ? '编辑会员等级' : '新增会员等级'" width="520px" destroy-on-close>
            <el-form :model="levelForm" label-width="110px">
                <el-form-item label="等级名称" required>
                    <el-input v-model="levelForm.name" maxlength="40" show-word-limit placeholder="1~40 字" />
                </el-form-item>
                <el-form-item label="等级序号">
                    <el-input-number v-model="levelForm.levelNo" :min="1" :step="1" controls-position="right" />
                    <div class="field-hint">不填则自动递增</div>
                </el-form-item>
                <el-form-item label="成长值门槛" required>
                    <el-input-number v-model="levelForm.minGrowth" :min="0" :step="1" controls-position="right" />
                </el-form-item>
                <el-form-item label="积分倍率">
                    <el-input-number v-model="levelForm.pointsRate" :min="0.1" :max="20" :step="0.1" :precision="2" controls-position="right" />
                </el-form-item>
                <el-form-item label="权益折扣">
                    <el-input-number v-model="levelForm.discountRate" :min="0.1" :max="1" :step="0.01" :precision="2" controls-position="right" />
                    <div class="field-hint">0.1 ~ 1.0，1.0 表示不打折</div>
                </el-form-item>
                <el-form-item label="等级权益">
                    <el-input v-model="levelForm.benefitsDesc" type="textarea" :rows="3" maxlength="300" show-word-limit />
                </el-form-item>
                <el-form-item label="状态">
                    <el-switch v-model="levelForm.enabled" active-text="启用" inactive-text="停用" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="levelDialogVisible = false">取消</el-button>
                <el-button type="primary" :loading="levelSaving" @click="saveLevel">保存</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="pointsDialogVisible" title="调整团员积分" width="480px" destroy-on-close>
            <el-form v-if="activeMember" :model="pointsForm" label-width="110px">
                <el-form-item label="团员">{{ activeMember.nickname || activeMember.userId }}</el-form-item>
                <el-form-item label="当前积分">{{ activeMember.pointsBalance }}</el-form-item>
                <el-form-item label="当前成长值">{{ activeMember.growthValue }}</el-form-item>
                <el-form-item label="积分变动" required>
                    <el-input-number v-model="pointsForm.delta" :step="1" controls-position="right" />
                    <div class="field-hint">正数增加，负数扣减；扣减不可超过可用积分</div>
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
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
    adjustMemberPoints,
    createMembershipLevel,
    deleteMembershipLevel,
    fetchMembershipLevels,
    fetchMembershipMembers,
    formatApiDateTime,
    formatDiscountLabel,
    formatFenYuan,
    updateMembershipLevel,
    type MembershipLevel,
    type MembershipMember,
} from '@/api/dtt/membershipPoints'

const activeTab = ref<'levels' | 'members'>('levels')
const pageError = ref('')

const levelsLoading = ref(false)
const levels = ref<MembershipLevel[]>([])

const membersLoading = ref(false)
const members = ref<MembershipMember[]>([])
const memberPage = ref(1)
const memberPageSize = ref(20)
const memberTotal = ref(0)
const memberQuery = reactive<{ keyword: string; levelId: number | '' }>({
    keyword: '',
    levelId: '',
})

const levelDialogVisible = ref(false)
const levelSaving = ref(false)
const editingLevelId = ref(0)
const levelForm = reactive({
    name: '',
    levelNo: undefined as number | undefined,
    minGrowth: 0,
    pointsRate: 1,
    discountRate: 1,
    benefitsDesc: '',
    enabled: true,
})

const pointsDialogVisible = ref(false)
const pointsSaving = ref(false)
const activeMember = ref<MembershipMember | null>(null)
const pointsForm = reactive({
    delta: 0,
    growthDelta: 0,
    remark: '',
})

function errorMessage(err: unknown, fallback: string): string {
    return err instanceof Error && err.message ? err.message : fallback
}

async function loadLevels() {
    levelsLoading.value = true
    pageError.value = ''
    try {
        const result = await fetchMembershipLevels()
        levels.value = result.list
    } catch (err) {
        levels.value = []
        pageError.value = errorMessage(err, '会员等级加载失败')
        ElMessage.error(pageError.value)
    } finally {
        levelsLoading.value = false
    }
}

async function loadMembers() {
    membersLoading.value = true
    pageError.value = ''
    try {
        const result = await fetchMembershipMembers({
            page: memberPage.value,
            pageSize: memberPageSize.value,
            keyword: memberQuery.keyword.trim(),
            levelId: memberQuery.levelId,
        })
        members.value = result.list
        memberTotal.value = result.total
        memberPage.value = result.page
        memberPageSize.value = result.pageSize
    } catch (err) {
        members.value = []
        memberTotal.value = 0
        pageError.value = errorMessage(err, '团员列表加载失败')
        ElMessage.error(pageError.value)
    } finally {
        membersLoading.value = false
    }
}

function onTabChange() {
    pageError.value = ''
    if (activeTab.value === 'levels') void loadLevels()
    else {
        if (!levels.value.length) void loadLevels()
        void loadMembers()
    }
}

function searchMembers() {
    memberPage.value = 1
    void loadMembers()
}

function resetMemberQuery() {
    memberQuery.keyword = ''
    memberQuery.levelId = ''
    memberPage.value = 1
    void loadMembers()
}

function onMemberPageSizeChange() {
    memberPage.value = 1
    void loadMembers()
}

function openLevelDialog(row?: MembershipLevel) {
    editingLevelId.value = row?.id || 0
    levelForm.name = row?.name || ''
    levelForm.levelNo = row?.levelNo
    levelForm.minGrowth = row?.minGrowth ?? 0
    levelForm.pointsRate = row?.pointsRate ?? 1
    levelForm.discountRate = row?.discountRate ?? 1
    levelForm.benefitsDesc = row?.benefitsDesc || ''
    levelForm.enabled = row ? row.status === 1 : true
    levelDialogVisible.value = true
}

async function saveLevel() {
    const name = levelForm.name.trim()
    if (!name) {
        ElMessage.warning('请填写等级名称')
        return
    }
    if (!Number.isInteger(levelForm.minGrowth) || levelForm.minGrowth < 0) {
        ElMessage.warning('成长值门槛须为非负整数')
        return
    }
    const payload = {
        name,
        minGrowth: levelForm.minGrowth,
        pointsRate: levelForm.pointsRate,
        discountRate: levelForm.discountRate,
        benefitsDesc: levelForm.benefitsDesc.trim(),
        status: levelForm.enabled ? 1 : 0,
        ...(levelForm.levelNo ? { levelNo: levelForm.levelNo } : {}),
    }
    levelSaving.value = true
    try {
        if (editingLevelId.value) {
            await updateMembershipLevel(editingLevelId.value, payload)
            ElMessage.success('会员等级已更新')
        } else {
            await createMembershipLevel(payload)
            ElMessage.success('会员等级已创建')
        }
        levelDialogVisible.value = false
        await loadLevels()
    } catch (err) {
        ElMessage.error(errorMessage(err, '保存会员等级失败'))
    } finally {
        levelSaving.value = false
    }
}

async function confirmDeleteLevel(row: MembershipLevel) {
    try {
        await ElMessageBox.confirm(`确认删除会员等级「${row.name}」？删除后将重新计算团员等级。`, '删除确认', {
            type: 'warning',
            confirmButtonText: '删除',
            cancelButtonText: '取消',
        })
    } catch {
        return
    }
    try {
        await deleteMembershipLevel(row.id)
        ElMessage.success('会员等级已删除')
        await loadLevels()
    } catch (err) {
        ElMessage.error(errorMessage(err, '删除会员等级失败'))
    }
}

function openPointsDialog(row: MembershipMember) {
    activeMember.value = row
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
        await loadMembers()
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
    void loadLevels()
})
</script>

<style scoped lang="scss">
.summary-text {
    font-size: 13px;
    color: #606266;
}
.filter-form {
    margin-bottom: 8px;
}
.member-cell {
    display: flex;
    align-items: center;
    gap: 8px;
}
.sub-text {
    font-size: 12px;
    color: #909399;
}
.field-hint {
    margin-top: 4px;
    font-size: 12px;
    color: #909399;
    line-height: 1.4;
}
</style>
