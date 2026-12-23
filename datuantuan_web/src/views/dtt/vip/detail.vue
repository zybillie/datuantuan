<template>
    <div class="dtt-page">
        <template v-if="!adjustMode">
            <div class="dtt-card">
                <div class="vip-header-bar">
                    <span class="vip-summary">当前共有{{ vipMemberTotal }}位会员，{{ nonVipCount }}位非会员</span>
                    <div class="vip-actions">
                        <el-button type="primary" @click="adjustMode = true">调整会员</el-button>
                        <el-button @click="openRules">修改规则</el-button>
                    </div>
                </div>

                <el-table :data="levels" border style="width: 100%">
                    <el-table-column prop="level" label="会员等级" width="180" />
                    <el-table-column prop="growthRange" label="成长值" min-width="200" />
                    <el-table-column prop="benefit" label="等级权益" min-width="200" />
                    <el-table-column prop="count" label="人数" width="140" />
                    <el-table-column label="操作" width="140">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openLevelDetail(row)">查看详情</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </template>

        <template v-else>
            <div class="dtt-card">
                <div class="adjust-top-row">
                    <span class="adjust-title">当前共有{{ adjustMembers.length }}位成员</span>
                    <el-tooltip content="手工调整会员等级后立即生效，按所选VIP等级享受对应折扣权益" placement="left">
                        <span class="adjust-help">会员等级是如何调整的 <span class="help-mark">?</span></span>
                    </el-tooltip>
                </div>

                <div class="adjust-filter-row">
                    <el-select v-model="adjustFilterLevel" placeholder="筛选VIP等级" clearable style="width: 190px">
                        <el-option v-for="lv in levels" :key="lv.level" :label="lv.level" :value="lv.level" />
                    </el-select>
                    <el-input v-model="adjustKeyword" placeholder="搜索微信昵称/备注" clearable style="width: 240px">
                        <template #append>
                            <el-button @click="ElMessage.info('已筛选')">查询</el-button>
                        </template>
                    </el-input>
                </div>

                <el-table
                    :data="adjustMembers"
                    border
                    style="width: 100%"
                    empty-text="暂无数据"
                    @selection-change="rows => (selectedAdjustCount = rows.length)"
                >
                    <el-table-column type="selection" width="44" />
                    <el-table-column prop="nickname" label="成员" min-width="240" />
                </el-table>

                <div class="ktt-pagination-bar">
                    <span class="ktt-page-text">共有 {{ adjustMembers.length }} 条</span>
                </div>
            </div>

            <div class="adjust-bottom-bar sticky-bottom-bar">
                <span>已选{{ selectedAdjustCount }}人，调整至</span>
                <el-select v-model="targetVip" style="width: 160px">
                    <el-option label="VIP1(9.8折)" value="VIP1(9.8折)" />
                    <el-option label="VIP2(9.5折)" value="VIP2(9.5折)" />
                    <el-option label="VIP3(9.2折)" value="VIP3(9.2折)" />
                    <el-option label="非VIP" value="非VIP" />
                </el-select>
                <el-button type="primary" @click="confirmAdjust">确认调整</el-button>
                <el-button @click="adjustMode = false">退出调整</el-button>
            </div>
        </template>

        <el-dialog v-model="rulesVisible" title="修改规则" width="540px">
            <el-table :data="ruleDraft" border>
                <el-table-column prop="level" label="会员等级" width="100" />
                <el-table-column label="成长值">
                    <template #default="{ row }">
                        <el-input v-model="row.growthRange" :disabled="row.level === '非VIP'" />
                    </template>
                </el-table-column>
                <el-table-column label="等级权益">
                    <template #default="{ row }">
                        <el-input v-model="row.benefit" :disabled="row.level === '非VIP'" />
                    </template>
                </el-table-column>
            </el-table>
            <template #footer>
                <el-button @click="rulesVisible = false">取消</el-button>
                <el-button type="primary" @click="saveRules">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'

interface VipLevel {
    level: string
    growthRange: string
    benefit: string
    count: number
}

const levels = ref<VipLevel[]>([
    { level: 'VIP1', growthRange: '100 ~ 500', benefit: '9.8折', count: 0 },
    { level: 'VIP2', growthRange: '500 ~ 1500', benefit: '9.5折', count: 0 },
    { level: 'VIP3', growthRange: '1500以上', benefit: '9.2折', count: 0 },
    { level: '非VIP', growthRange: '无', benefit: '不享折扣', count: 0 }
])

const adjustMode = ref(false)
const adjustFilterLevel = ref('')
const adjustKeyword = ref('')
const adjustMembers = ref<Array<{ nickname: string }>>([])
const selectedAdjustCount = ref(0)
const targetVip = ref('VIP1(9.8折)')

const rulesVisible = ref(false)
const ruleDraft = ref<VipLevel[]>([])

const vipMemberTotal = computed(() => levels.value.filter(l => l.level !== '非VIP').reduce((s, l) => s + l.count, 0))
const nonVipCount = computed(() => levels.value.find(l => l.level === '非VIP')?.count || 0)

function openRules() {
    ruleDraft.value = levels.value.map(l => ({ ...l }))
    rulesVisible.value = true
}

function saveRules() {
    levels.value = ruleDraft.value.map(l => ({ ...l }))
    rulesVisible.value = false
    ElMessage.success('会员规则已保存')
}

function openLevelDetail(row: VipLevel) {
    ElMessage.info(row.level + ' 当前人数：' + row.count)
}

function confirmAdjust() {
    if (!selectedAdjustCount.value) {
        ElMessage.warning('请先选择需要调整的成员')
        return
    }
    ElMessage.success('已将 ' + selectedAdjustCount.value + ' 位成员调整至 ' + targetVip.value)
    adjustMode.value = false
}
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
.adjust-help {
    font-size: 13px;
    color: #606266;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
}
.help-mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 1px solid #c0c4cc;
    color: #909399;
    font-size: 11px;
    line-height: 1;
}
.adjust-filter-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
}
.sticky-bottom-bar {
    position: fixed;
    left: var(--dtt-sidebar-width, 220px);
    right: 0;
    bottom: 0;
    z-index: 90;
    border-radius: 0;
    border-top: 1px solid #ebeef5;
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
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
.ktt-pagination-bar {
    margin-top: 14px;
    display: flex;
    justify-content: flex-end;
}
.ktt-page-text {
    font-size: 13px;
    color: #606266;
}
</style>
