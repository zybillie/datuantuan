<template>
    <div class="dtt-page">
        <div class="dtt-card rule-card">
            <div class="rule-title">团员改地址审核规则设置</div>
            <div class="rule-divider" />
            <div class="rule-body">
                <span>当前审核规则：</span>
                <span class="rule-val">{{ currentRule }}</span>
                <button type="button" class="edit-link" @click="openRuleDialog">修改</button>
            </div>
        </div>

        <div class="dtt-card">
            <el-tabs v-model="activeStatus" class="status-tabs" @tab-change="handleTabChange">
                <el-tab-pane label="全部" name="全部" />
                <el-tab-pane :label="`待审核 (${pendingCount})`" name="待审核" />
                <el-tab-pane label="已通过" name="已通过" />
                <el-tab-pane label="已驳回" name="已驳回" />
            </el-tabs>

            <el-form :model="query" inline class="filter-form">
                <el-form-item label="订单编号">
                    <el-input v-model="query.orderNo" placeholder="请输入" clearable style="width: 210px" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleQuery">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>

            <el-table :data="rows" border empty-text="暂无数据" class="compact-table">
                <el-table-column prop="activityTitle" label="活动标题" min-width="86" />
                <el-table-column prop="ownerName" label="所属团长" width="68" />
                <el-table-column label="跟团号/昵称" width="84">
                    <template #default="{ row }">{{ row.followNo }} {{ row.nickname }}</template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="96">
                    <template #default="{ row }">{{ row.goodsName }} × {{ row.quantity }}</template>
                </el-table-column>
                <el-table-column prop="orderTime" label="下单时间" width="86" />
                <el-table-column prop="beforeInfo" label="收件人信息-修改前" min-width="136" />
                <el-table-column prop="afterInfo" label="收件人信息-修改后" min-width="136" />
                <el-table-column prop="remark" label="备注" min-width="62" />
                <el-table-column prop="orderStatus" label="订单状态" width="68" />
                <el-table-column label="审核状态" width="68">
                    <template #default="{ row }">
                        <el-tag
                            :type="row.auditStatus === '已通过' ? 'success' : row.auditStatus === '已驳回' ? 'danger' : 'warning'"
                            size="small"
                        >
                            {{ row.auditStatus }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="80">
                    <template #default="{ row }">
                        <template v-if="row.auditStatus === '待审核'">
                            <el-button link type="primary" size="small" @click="auditRow(row, '已通过')">通过</el-button>
                            <el-button link type="danger" size="small" @click="auditRow(row, '已驳回')">驳回</el-button>
                        </template>
                        <span v-else class="done-text">已处理</span>
                    </template>
                </el-table-column>
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ total }} 条</span>
                <span class="total-text">每页</span>
                <el-select v-model="pageSize" size="small" style="width: 68px" @change="handlePageSizeChange">
                    <el-option :label="10" :value="10" />
                    <el-option :label="20" :value="20" />
                    <el-option :label="30" :value="30" />
                    <el-option :label="40" :value="40" />
                </el-select>
                <span class="total-text">条</span>
            </div>
        </div>

        <el-dialog v-model="ruleDialogVisible" title="设置审核规则" width="440px" align-center>
            <el-radio-group v-model="draftRule" class="rule-radio-group">
                <el-radio v-for="r in ruleOptions" :key="r" :label="r" class="rule-radio-item">{{ r }}</el-radio>
            </el-radio-group>
            <template #footer>
                <div class="dialog-footer-center">
                    <el-button type="primary" @click="saveRule">确认</el-button>
                    <el-button @click="ruleDialogVisible = false">取消</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { type ModifyAddressRecord } from '@/api/dtt/logisticsSupply'
import {
    ADDRESS_RULE_LABELS,
    ADDRESS_RULE_MANUAL,
    addressAuditErrorMessage,
    approveAddressAuditRequest,
    fetchAddressAuditRequests,
    fetchAddressAuditRule,
    rejectAddressAuditRequest,
    ruleValueFromLabel,
    saveAddressAuditRule,
    type AddressAuditTab
} from '@/api/dtt/addressAudit'

const ruleOptions = [
    ADDRESS_RULE_LABELS[ADDRESS_RULE_MANUAL],
    ADDRESS_RULE_LABELS[1],
    ADDRESS_RULE_LABELS[0]
]

const rows = ref<ModifyAddressRecord[]>([])
const currentRule = ref(ruleOptions[0])
const draftRule = ref(ruleOptions[0])
const ruleDialogVisible = ref(false)
const activeStatus = ref<AddressAuditTab>('待审核')
const page = ref(1)
const pageSize = ref(20)
const total = ref(0)
const pendingCount = ref(0)

const query = reactive({
    orderNo: ''
})

async function loadRule() {
    try {
        const rule = await fetchAddressAuditRule()
        currentRule.value = rule.ruleLabel
    } catch (err) {
        currentRule.value = ruleOptions[0]
        ElMessage.warning(addressAuditErrorMessage(err, '改地址审核规则加载失败'))
    }
}

async function loadRequests() {
    try {
        const result = await fetchAddressAuditRequests({
            tab: activeStatus.value,
            orderNo: query.orderNo.trim(),
            page: page.value,
            pageSize: pageSize.value
        })
        rows.value = result.list
        total.value = result.total
        pendingCount.value = result.pendingCount
    } catch (err) {
        rows.value = []
        total.value = 0
        pendingCount.value = 0
        ElMessage.warning(addressAuditErrorMessage(err, '改地址申请列表加载失败'))
    }
}

function openRuleDialog() {
    draftRule.value = currentRule.value
    ruleDialogVisible.value = true
}

async function saveRule() {
    try {
        const saved = await saveAddressAuditRule(ruleValueFromLabel(draftRule.value))
        currentRule.value = saved.ruleLabel
        ruleDialogVisible.value = false
        ElMessage.success('团员改地址审核规则已保存')
    } catch (err) {
        ElMessage.warning(addressAuditErrorMessage(err, '改地址审核规则保存失败'))
    }
}

function handleTabChange() {
    page.value = 1
    void loadRequests()
}

function handleQuery() {
    page.value = 1
    void loadRequests()
}

function handleReset() {
    query.orderNo = ''
    page.value = 1
    void loadRequests()
}

function handlePageSizeChange() {
    page.value = 1
    void loadRequests()
}

async function auditRow(row: ModifyAddressRecord, status: '已通过' | '已驳回') {
    try {
        if (status === '已通过') await approveAddressAuditRequest(row.id)
        else await rejectAddressAuditRequest(row.id)
        ElMessage.success(`订单 ${row.orderNo} 改地址申请${status}`)
        await loadRequests()
    } catch (err) {
        ElMessage.warning(addressAuditErrorMessage(err, `改地址申请${status}失败`))
    }
}

onMounted(() => {
    void loadRule()
    void loadRequests()
})
</script>

<style scoped>
.dtt-page { padding: 0; display: flex; flex-direction: column; gap: 12px; }
.dtt-card { background: #fff; border-radius: 4px; padding: 14px 16px; }
.rule-title { font-size: 14px; font-weight: 600; color: #303133; }
.rule-divider { height: 1px; background: #f0f2f5; margin: 12px 0; }
.rule-body { font-size: 13px; color: #606266; display: flex; align-items: center; gap: 4px; }
.rule-val { color: #303133; font-weight: 500; }
.edit-link {
    border: none;
    background: transparent;
    color: #409eff;
    cursor: pointer;
    font-size: 13px;
    margin-left: 6px;
}
.status-tabs :deep(.el-tabs__header) { margin-bottom: 12px; }
.done-text { font-size: 12px; color: #909399; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-top: 14px; }
.total-text { font-size: 13px; color: #606266; }
.rule-radio-group { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; padding: 4px 8px; }
.rule-radio-item { margin-right: 0; }
.dialog-footer-center { display: flex; justify-content: center; gap: 12px; }
.compact-table :deep(.el-table__cell) { padding: 8px 0; font-size: 12px; }
.compact-table :deep(.cell) { padding: 0 5px; line-height: 1.4; }
.compact-table :deep(th .cell) { white-space: nowrap; }
.compact-table :deep(.el-button--small) { padding: 0; font-size: 12px; }
.compact-table :deep(.el-button + .el-button) { margin-left: 6px; }
</style>
