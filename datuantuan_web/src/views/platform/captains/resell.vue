<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">帮卖团长</h1>
                <p class="platform-page-desc">
                    {{
                        captainView
                            ? '按经营概览口径展示已开通帮卖资格的团长人数，列表条数与概览卡片一致。'
                            : '查看所属供货团长、专属佣金、分组、帮卖额与退款口径。专属佣金与基础帮卖佣金叠加计算。'
                    }}
                </p>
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
                <el-input v-if="!captainView" v-model="filters.supplyCaptainId" placeholder="所属供货团长 ID" clearable style="width: 180px" />
                <el-select v-model="filters.auditStatus" placeholder="审核状态" clearable style="width: 140px">
                    <el-option label="待审核" value="pending" />
                    <el-option label="已通过" value="approved" />
                    <el-option label="已拒绝" value="rejected" />
                    <el-option label="已清退" value="blocked" />
                </el-select>
                <el-select v-if="!captainView" v-model="filters.segment" placeholder="精细化分层" clearable style="width: 180px">
                    <el-option label="核心前30%" value="core" />
                    <el-option label="中层30-70%" value="middle" />
                    <el-option label="尾部70-100%" value="tail" />
                    <el-option label="高潜新秀" value="rising" />
                    <el-option label="下降需关注" value="declining" />
                    <el-option label="连续12周高粘性" value="loyal" />
                </el-select>
                <el-button type="primary" @click="search">查询</el-button>
                <el-button @click="reset">重置</el-button>
            </div>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="captainView ? !captainList.length : !list.length" empty-text="暂无帮卖团长" @retry="load">
                <el-table v-if="captainView" :data="captainList" border>
                    <el-table-column prop="nickname" label="帮卖团长" min-width="160" />
                    <el-table-column prop="phone" label="手机号" width="140" />
                    <el-table-column label="审核状态" width="110">
                        <template #default="{ row }">{{ resellAuditStatusText(row.auditStatus) }}</template>
                    </el-table-column>
                    <el-table-column label="营业状态" width="120">
                        <template #default="{ row }">
                            <el-tag size="small" :type="captainStatusType(row.effectiveStatus)">{{ captainStatusText(row.effectiveStatus) }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column label="帮卖金额（含退款）" width="150">
                        <template #default="{ row }">{{ yuanText(row.grossResellGmvFen) }}</template>
                    </el-table-column>
                    <el-table-column label="实际帮卖金额" width="130">
                        <template #default="{ row }">{{ yuanText(row.netResellGmvFen) }}</template>
                    </el-table-column>
                </el-table>
                <el-table v-else :data="list" border>
                    <el-table-column prop="resellCaptainName" label="帮卖团长" min-width="140" />
                    <el-table-column prop="supplyCaptainName" label="所属供货团长" width="140" />
                    <el-table-column prop="groupName" label="所在分组" width="110" />
                    <el-table-column prop="segment" label="分层标签" width="120" />
                    <el-table-column label="专属佣金" width="110">
                        <template #default="{ row }">{{ (row.exclusiveCommissionRateBp / 100).toFixed(2) }}%</template>
                    </el-table-column>
                    <el-table-column label="帮卖金额（含退款）" width="150">
                        <template #default="{ row }">{{ yuanText(row.grossResellGmvFen) }}</template>
                    </el-table-column>
                    <el-table-column label="帮卖退款金额" width="130">
                        <template #default="{ row }">{{ yuanText(row.refundFen) }}</template>
                    </el-table-column>
                    <el-table-column label="实际帮卖金额" width="130">
                        <template #default="{ row }">{{ yuanText(row.netResellGmvFen) }}</template>
                    </el-table-column>
                    <el-table-column prop="orderCount" label="帮卖订单数" width="110" />
                    <el-table-column label="可用余额" width="110">
                        <template #default="{ row }">
                            <span :class="{ 'platform-money': row.walletBalanceFen <= 0 }">{{ yuanText(row.walletBalanceFen) }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column label="关系状态" width="100">
                        <template #default="{ row }">{{ resellAuditStatusText(row.auditStatus) }}</template>
                    </el-table-column>
                    <el-table-column label="营业状态" width="120">
                        <template #default="{ row }">
                            <el-tag size="small" :type="captainStatusType(row.effectiveStatus)">{{ captainStatusText(row.effectiveStatus) }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="340" fixed="right">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openCommission(row)">设置专属佣金</el-button>
                            <el-select
                                v-if="canWrite"
                                :model-value="statusDraft(row)"
                                size="small"
                                style="width: 118px; margin: 0 6px"
                                @change="(value: string) => changeStatus(row, value)"
                            >
                                <el-option label="待审核" value="pending_audit" />
                                <el-option label="正常营业" value="active" />
                                <el-option label="休市" value="closed_temp" />
                                <el-option label="风控冻结" value="risk_frozen" />
                            </el-select>
                            <el-button link type="success" @click="audit(row, 'approved')">通过</el-button>
                            <el-button link type="danger" @click="audit(row, 'rejected')">拒绝</el-button>
                            <el-button link @click="audit(row, 'blocked')">屏蔽</el-button>
                        </template>
                    </el-table-column>
                </el-table>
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
                    <el-input v-model="groupName" />
                </el-form-item>
            </el-form>
            <p class="platform-muted">专属佣金与活动基础帮卖佣金叠加，下单时同时快照。休市（closed_temp）会拦截新开团与新订单，已支付订单仍可继续履约与售后。</p>
            <template #footer>
                <el-button @click="commissionVisible = false">取消</el-button>
                <el-button type="primary" @click="saveCommission">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { getPlatformActor } from '@/api/platform/auth'
import { canPlatform } from '@/config/platformMenu'
import { captainStatusText, captainStatusType, resellAuditStatusText } from '@/api/platform/labels'
import { auditResellRelation, empowerPlatformCaptain, fetchPlatformCaptains, fetchResellRelations, updateResellRelation, yuanText } from '@/api/platform'
import type { PlatformCaptain, ResellRelation } from '@/api/platform/types'

const route = useRoute()
const captainView = computed(() => String(route.query.view || '') === 'captains')
const loading = ref(false)
const error = ref('')
const list = ref<ResellRelation[]>([])
const captainList = ref<PlatformCaptain[]>([])
const total = ref(0)
const page = ref(1)
const filters = reactive({ keyword: '', supplyCaptainId: '', auditStatus: '', segment: '' })
const commissionVisible = ref(false)
const current = ref<ResellRelation | null>(null)
const commissionRate = ref('')
const groupName = ref('')
const canWrite = computed(() => canPlatform(getPlatformActor(), 'resell:write', 'captains:write'))

async function load() {
    loading.value = true
    error.value = ''
    try {
        if (captainView.value) {
            const result = await fetchPlatformCaptains({
                view: 'resell',
                page: page.value,
                pageSize: 20,
                keyword: filters.keyword,
                audit_status: filters.auditStatus,
            })
            captainList.value = result.list
            list.value = []
            total.value = result.total
        } else {
            const result = await fetchResellRelations({
                page: page.value,
                pageSize: 20,
                keyword: filters.keyword,
                supply_captain_id: filters.supplyCaptainId,
                audit_status: filters.auditStatus,
                segment: filters.segment,
            })
            list.value = result.list
            captainList.value = []
            total.value = result.total
        }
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

function openCommission(row: ResellRelation) {
    current.value = row
    commissionRate.value = (row.exclusiveCommissionRateBp / 100).toFixed(2)
    groupName.value = row.groupName
    commissionVisible.value = true
}

async function saveCommission() {
    if (!current.value) return
    try {
        await updateResellRelation(current.value.id, {
            exclusive_commission_rate_bp: Math.round(Number(commissionRate.value) * 100),
            group_name: groupName.value,
        })
        ElMessage.success('专属佣金已保存')
        commissionVisible.value = false
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '保存失败'))
    }
}

function statusDraft(row: ResellRelation) {
    const status = row.effectiveStatus || row.businessStatus
    if (status === 'paused') return 'closed_temp'
    return status || 'active'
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

watch(
    () => route.query.view,
    () => {
        page.value = 1
        void load()
    },
)

onMounted(() => {
    void load()
})
</script>
