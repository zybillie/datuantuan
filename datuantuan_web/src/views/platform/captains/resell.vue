<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">帮卖团长</h1>
                <p class="platform-page-desc">查看所属供货团长、专属佣金、分组、帮卖额与退款口径。专属佣金与基础帮卖佣金叠加计算。</p>
            </div>
        </div>
        <div class="platform-card">
            <el-tabs model-value="resell">
                <el-tab-pane label="全部团长" name="all" disabled />
                <el-tab-pane label="帮卖团长" name="resell" />
                <el-tab-pane label="供货团长" name="supply" disabled />
            </el-tabs>
            <div class="platform-filter-bar">
                <el-input v-model="filters.keyword" placeholder="搜索团长名/昵称" clearable style="width: 200px" />
                <el-input v-model="filters.supplyCaptainId" placeholder="所属供货团长 ID" clearable style="width: 180px" />
                <el-select v-model="filters.auditStatus" placeholder="审核状态" clearable style="width: 140px">
                    <el-option label="待审核" value="pending" />
                    <el-option label="已通过" value="approved" />
                    <el-option label="已拒绝" value="rejected" />
                    <el-option label="已清退" value="blocked" />
                </el-select>
                <el-select v-model="filters.segment" placeholder="精细化分层" clearable style="width: 180px">
                    <el-option v-for="item in RESELL_SEGMENT_FILTERS" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
                <el-button type="primary" @click="search">查询</el-button>
                <el-button @click="reset">重置</el-button>
            </div>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无帮卖团长" @retry="load">
                <div class="platform-table-scroll">
                    <el-table :data="list" border class="captain-fit-table">
                        <el-table-column prop="resellCaptainName" label="帮卖团长" min-width="108" />
                        <el-table-column prop="supplyCaptainName" label="所属供货团长" min-width="108" />
                        <el-table-column prop="groupName" label="所在分组" width="88" />
                        <el-table-column label="分层标签" width="96">
                            <template #default="{ row }">{{ resellSegmentText(row.segment) }}</template>
                        </el-table-column>
                        <el-table-column label="专属佣金" width="80">
                            <template #default="{ row }">{{ (row.exclusiveCommissionRateBp / 100).toFixed(2) }}%</template>
                        </el-table-column>
                        <el-table-column label="帮卖金额" min-width="132">
                            <template #default="{ row }">
                                <div class="platform-stack">
                                    <div>含退款 {{ yuanText(row.grossResellGmvFen) }}</div>
                                    <div class="platform-muted">退款 {{ yuanText(row.refundFen) }}</div>
                                    <div class="platform-muted">实际 {{ yuanText(row.netResellGmvFen) }}</div>
                                </div>
                            </template>
                        </el-table-column>
                        <el-table-column prop="orderCount" label="订单数" width="68" />
                        <el-table-column label="可用余额" width="88">
                            <template #default="{ row }">
                                <span :class="{ 'platform-money': row.walletBalanceFen <= 0 }">{{ yuanText(row.walletBalanceFen) }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column label="关系状态" width="80">
                            <template #default="{ row }">{{ resellAuditStatusText(row.auditStatus) }}</template>
                        </el-table-column>
                        <el-table-column label="营业状态" width="92">
                            <template #default="{ row }">
                                <el-tag size="small" :type="captainStatusType(row.effectiveStatus)">{{ captainStatusText(row.effectiveStatus) }}</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column label="操作" width="168">
                            <template #default="{ row }">
                                <div class="platform-ops">
                                    <el-button v-if="canWrite" link type="primary" @click="openCommission(row)">专属佣金</el-button>
                                    <el-dropdown v-if="canWrite" trigger="click">
                                        <el-button link type="primary">更多</el-button>
                                        <template #dropdown>
                                            <el-dropdown-menu>
                                                <el-dropdown-item @click="changeStatus(row, 'pending_audit')">设为待审核</el-dropdown-item>
                                                <el-dropdown-item @click="changeStatus(row, 'active')">设为正常营业</el-dropdown-item>
                                                <el-dropdown-item @click="changeStatus(row, 'closed_temp')">设为休市</el-dropdown-item>
                                                <el-dropdown-item @click="changeStatus(row, 'risk_frozen')">设为风控冻结</el-dropdown-item>
                                                <el-dropdown-item divided @click="audit(row, 'approved')">通过</el-dropdown-item>
                                                <el-dropdown-item @click="audit(row, 'rejected')">拒绝</el-dropdown-item>
                                                <el-dropdown-item @click="audit(row, 'blocked')">屏蔽</el-dropdown-item>
                                            </el-dropdown-menu>
                                        </template>
                                    </el-dropdown>
                                    <span v-if="!canWrite" class="platform-muted">只读</span>
                                </div>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
                <div class="platform-pagination">
                    <el-pagination v-model:current-page="page" layout="total, prev, pager, next" :total="total" @current-change="load" />
                </div>
            </PlatformState>
        </div>
        <el-dialog v-model="commissionVisible" title="设置专属佣金" width="420px">
            <el-form label-width="120px">
                <el-form-item label="专属佣金（%）">
                    <el-input v-model="commissionRate" />
                </el-form-item>
                <el-form-item label="调整分组">
                    <el-select v-model="groupId" filterable allow-create default-first-option placeholder="选择或输入分组" style="width: 100%">
                        <el-option label="未分组" value="0" />
                        <el-option v-for="item in groupOptions" :key="item.id" :label="item.name" :value="item.id" />
                    </el-select>
                </el-form-item>
            </el-form>
            <p class="platform-muted">专属佣金与活动基础帮卖佣金叠加，下单时同时快照。休市会拦截新开团与新订单，已支付订单仍可继续履约与售后。</p>
            <template #footer>
                <el-button @click="commissionVisible = false">取消</el-button>
                <el-button type="primary" :loading="savingCommission" @click="saveCommission">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { getPlatformActor } from '@/api/platform/auth'
import { canPlatform } from '@/config/platformMenu'
import {
    captainStatusText,
    captainStatusType,
    RESELL_SEGMENT_FILTERS,
    resellAuditStatusText,
    resellSegmentText,
} from '@/api/platform/labels'
import { auditResellRelation, empowerPlatformCaptain, fetchResellGroups, fetchResellRelations, updateResellRelation, yuanText } from '@/api/platform'
import type { ResellRelation } from '@/api/platform/types'

const loading = ref(false)
const error = ref('')
const list = ref<ResellRelation[]>([])
const total = ref(0)
const page = ref(1)
const filters = reactive({ keyword: '', supplyCaptainId: '', auditStatus: '', segment: '' })
const commissionVisible = ref(false)
const savingCommission = ref(false)
const current = ref<ResellRelation | null>(null)
const commissionRate = ref('')
const groupId = ref('0')
const groupOptions = ref<Array<{ id: string; name: string; supplyCaptainId: string }>>([])
const canWrite = computed(() => canPlatform(getPlatformActor(), 'resell:write', 'captains:write'))

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchResellRelations({
            page: page.value,
            pageSize: 20,
            keyword: filters.keyword,
            supply_captain_id: filters.supplyCaptainId,
            audit_status: filters.auditStatus,
            segment: filters.segment,
        })
        list.value = result.list
        total.value = result.total
    } catch (err) {
        list.value = []
        total.value = 0
        error.value = errorMessage(err, '帮卖关系接口未连通')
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
    filters.supplyCaptainId = ''
    filters.auditStatus = ''
    filters.segment = ''
    search()
}

async function openCommission(row: ResellRelation) {
    current.value = row
    commissionRate.value = (row.exclusiveCommissionRateBp / 100).toFixed(2)
    groupId.value = row.groupId && row.groupId !== '0' ? row.groupId : '0'
    commissionVisible.value = true
    try {
        groupOptions.value = await fetchResellGroups({ supply_captain_id: row.supplyCaptainId })
        if (groupId.value !== '0' && !groupOptions.value.some((item) => item.id === groupId.value) && row.groupName && row.groupName !== '未分组') {
            groupOptions.value = [...groupOptions.value, { id: groupId.value, name: row.groupName, supplyCaptainId: row.supplyCaptainId }]
        }
    } catch (err) {
        groupOptions.value = []
        ElMessage.error(errorMessage(err, '分组列表加载失败'))
    }
}

async function saveCommission() {
    if (!current.value) return
    const rate = Number(commissionRate.value)
    if (!Number.isFinite(rate) || rate < 0) {
        ElMessage.error('请填写有效的专属佣金比例')
        return
    }
    savingCommission.value = true
    try {
        const selected = String(groupId.value || '0')
        const known = groupOptions.value.find((item) => item.id === selected)
        await updateResellRelation(current.value.id, {
            exclusive_commission_rate_bp: Math.round(rate * 100),
            group_id: known || selected === '0' ? selected : undefined,
            group_name: known ? known.name : selected === '0' ? '未分组' : selected,
            supply_captain_id: current.value.supplyCaptainId,
        })
        ElMessage.success('专属佣金已保存')
        commissionVisible.value = false
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '保存失败'))
    } finally {
        savingCommission.value = false
    }
}

async function changeStatus(row: ResellRelation, businessStatus: string) {
    if (!row.resellCaptainId) {
        ElMessage.warning('缺少帮卖团长 ID，无法更新营业状态')
        return
    }
    try {
        await empowerPlatformCaptain(row.resellCaptainId, { business_status: businessStatus })
        ElMessage.success(businessStatus === 'closed_temp' ? '已设为休市：拦截新开团与新订单，已支付订单仍可履约售后' : '团长营业状态已更新')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '营业状态更新失败'))
        await load()
    }
}

async function audit(row: ResellRelation, action: string) {
    try {
        await auditResellRelation(row.id, action)
        ElMessage.success('操作已提交')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '审核失败'))
    }
}

onMounted(() => {
    void load()
})
</script>
