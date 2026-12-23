<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="dtt-toolbar">
                <div class="dtt-toolbar-left">
                    <h3 class="page-title">会员管理</h3>
                    <span class="summary-text">当前共有 {{ vipMemberTotal }} 位会员，{{ nonVipCount }} 位非会员</span>
                </div>
                <div class="dtt-toolbar-right">
                    <el-button @click="adjustVisible = true">调整会员</el-button>
                    <el-button type="primary" @click="openRules">修改规则</el-button>
                </div>
            </div>

            <el-table :data="levels" border stripe style="width: 100%">
                <el-table-column prop="level" label="会员等级" width="160">
                    <template #default="{ row }">
                        <el-tag :type="row.level === '非VIP' ? 'info' : 'danger'" effect="light">{{ row.level }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="growthRange" label="成长值" min-width="180" />
                <el-table-column prop="benefit" label="等级权益" min-width="180" />
                <el-table-column prop="count" label="人数" width="120" align="center" />
                <el-table-column label="操作" width="140" align="center">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="openLevelDetail(row)">查看详情</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>

        <!-- 调整会员 -->
        <el-dialog v-model="adjustVisible" title="调整会员" width="440px">
            <el-form :model="adjustForm" label-width="92px">
                <el-form-item label="团员昵称">
                    <el-input v-model="adjustForm.nickname" placeholder="请输入团员微信昵称" />
                </el-form-item>
                <el-form-item label="目标等级">
                    <el-select v-model="adjustForm.level" style="width: 100%">
                        <el-option v-for="lv in levels" :key="lv.level" :label="lv.level" :value="lv.level" />
                    </el-select>
                </el-form-item>
                <el-form-item label="调整备注">
                    <el-input v-model="adjustForm.reason" placeholder="例如：核心社群老客手工升级" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="adjustVisible = false">取消</el-button>
                <el-button type="primary" @click="submitAdjust">确认调整</el-button>
            </template>
        </el-dialog>

        <!-- 修改规则 -->
        <el-dialog v-model="rulesVisible" title="修改会员等级规则" width="560px">
            <el-table :data="ruleDraft" border>
                <el-table-column prop="level" label="会员等级" width="100" />
                <el-table-column label="成长值门槛">
                    <template #default="{ row }">
                        <el-input v-model="row.growthRange" :disabled="row.level === '非VIP'" />
                    </template>
                </el-table-column>
                <el-table-column label="等级权益">
                    <template #default="{ row }">
                        <el-input v-model="row.benefit" />
                    </template>
                </el-table-column>
            </el-table>
            <template #footer>
                <el-button @click="rulesVisible = false">取消</el-button>
                <el-button type="primary" @click="saveRules">保存规则</el-button>
            </template>
        </el-dialog>

        <!-- 查看详情 -->
        <el-dialog v-model="detailVisible" :title="`${selectedLevel?.level || ''} 会员详情`" width="520px">
            <el-descriptions :column="2" border style="margin-bottom: 14px">
                <el-descriptions-item label="成长值">{{ selectedLevel?.growthRange }}</el-descriptions-item>
                <el-descriptions-item label="等级权益">{{ selectedLevel?.benefit }}</el-descriptions-item>
            </el-descriptions>
            <el-table :data="selectedLevelMembers" border empty-text="该等级下暂无会员">
                <el-table-column prop="nickname" label="团员昵称" />
                <el-table-column prop="reason" label="来源/备注" />
                <el-table-column prop="updatedAt" label="更新时间" width="160" />
            </el-table>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

interface VipLevel {
    level: string
    growthRange: string
    benefit: string
    count: number
}

interface VipMemberRecord {
    id: number
    nickname: string
    level: string
    reason: string
    updatedAt: string
}

const LEVELS_KEY = 'vip_levels'
const RECORDS_KEY = 'vip_member_records'

const levels = ref<VipLevel[]>(
    loadMockData<VipLevel[]>(LEVELS_KEY, [
        { level: 'VIP1', growthRange: '100 ~ 500', benefit: '9.8折', count: 0 },
        { level: 'VIP2', growthRange: '500 ~ 1500', benefit: '9.5折', count: 0 },
        { level: 'VIP3', growthRange: '1500以上', benefit: '9.2折', count: 0 },
        { level: '非VIP', growthRange: '无', benefit: '不享折扣', count: 0 }
    ])
)

const records = ref<VipMemberRecord[]>(loadMockData<VipMemberRecord[]>(RECORDS_KEY, []))

const vipMemberTotal = computed(() =>
    levels.value.filter(l => l.level !== '非VIP').reduce((sum, item) => sum + item.count, 0)
)
const nonVipCount = computed(() => levels.value.find(l => l.level === '非VIP')?.count || 0)

const adjustVisible = ref(false)
const adjustForm = reactive({ nickname: '', level: 'VIP1', reason: '' })

async function submitAdjust() {
    if (!adjustForm.nickname.trim()) {
        ElMessage.warning('请输入团员昵称')
        return
    }
    const target = levels.value.find(l => l.level === adjustForm.level)
    if (target) target.count += 1
    records.value.unshift({
        id: Date.now(),
        nickname: adjustForm.nickname.trim(),
        level: adjustForm.level,
        reason: adjustForm.reason.trim() || '手动调整会员等级',
        updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' ')
    })
    await dttRequest({ url: '/vip/adjust', method: 'post', data: { ...adjustForm } }, () => {
        saveMockData(LEVELS_KEY, levels.value)
        saveMockData(RECORDS_KEY, records.value)
        return true
    })
    adjustForm.nickname = ''
    adjustForm.reason = ''
    adjustVisible.value = false
    ElMessage.success('会员等级已调整')
}

const rulesVisible = ref(false)
const ruleDraft = ref<VipLevel[]>([])

function openRules() {
    ruleDraft.value = levels.value.map(item => ({ ...item }))
    rulesVisible.value = true
}

async function saveRules() {
    levels.value = ruleDraft.value.map(item => ({ ...item }))
    await dttRequest({ url: '/vip/rules', method: 'post', data: levels.value }, () => {
        saveMockData(LEVELS_KEY, levels.value)
        return true
    })
    rulesVisible.value = false
    ElMessage.success('会员规则已保存')
}

const detailVisible = ref(false)
const selectedLevel = ref<VipLevel | null>(null)
const selectedLevelMembers = computed(() =>
    records.value.filter(r => r.level === selectedLevel.value?.level)
)

function openLevelDetail(row: VipLevel) {
    selectedLevel.value = row
    detailVisible.value = true
}
</script>

<style scoped lang="scss">
.page-title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
}
.summary-text {
    font-size: 13px;
    color: #606266;
    margin-left: 8px;
}
</style>