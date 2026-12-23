<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="page-title">团员改地址</div>

            <div class="rule-card">
                <div class="rule-title">团员改地址审核规则设置</div>
                <div class="rule-body">
                    <span>当前审核规则：</span>
                    <strong>{{ currentRule }}</strong>
                    <el-button link type="primary" style="margin-left: 12px" @click="openRuleDialog">修改</el-button>
                </div>
            </div>

            <el-tabs v-model="activeStatus" @tab-change="page = 1">
                <el-tab-pane label="全部" name="全部" />
                <el-tab-pane :label="`待审核（${pendingCount}）`" name="待审核" />
                <el-tab-pane label="已通过" name="已通过" />
                <el-tab-pane label="已驳回" name="已驳回" />
            </el-tabs>

            <el-form :model="query" inline class="filter-form">
                <el-form-item label="订单编号">
                    <el-input v-model="query.orderNo" placeholder="请输入订单编号" clearable style="width: 240px" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>

            <el-table :data="pagedRows" border stripe empty-text="暂无数据">
                <el-table-column prop="activityTitle" label="活动标题" min-width="150" />
                <el-table-column prop="ownerName" label="所属团长" width="100" />
                <el-table-column label="跟团号/昵称" width="130">
                    <template #default="{ row }">{{ row.followNo }} {{ row.nickname }}</template>
                </el-table-column>
                <el-table-column label="商品信息" min-width="180">
                    <template #default="{ row }">{{ row.goodsName }} × {{ row.quantity }}</template>
                </el-table-column>
                <el-table-column prop="orderTime" label="下单时间" width="160" />
                <el-table-column prop="beforeInfo" label="收件人信息-修改前" min-width="200" />
                <el-table-column prop="afterInfo" label="收件人信息-修改后" min-width="200" />
                <el-table-column prop="remark" label="备注" min-width="130" />
                <el-table-column prop="orderStatus" label="订单状态" width="120" />
                <el-table-column label="审核状态" width="95">
                    <template #default="{ row }">
                        <el-tag
                            :type="row.auditStatus === '已通过' ? 'success' : row.auditStatus === '已驳回' ? 'danger' : 'warning'"
                            size="small"
                        >
                            {{ row.auditStatus }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="130" fixed="right">
                    <template #default="{ row }">
                        <template v-if="row.auditStatus === '待审核'">
                            <el-button link type="primary" @click="auditRow(row, '已通过')">通过</el-button>
                            <el-button link type="danger" @click="auditRow(row, '已驳回')">驳回</el-button>
                        </template>
                        <span v-else class="done-text">已处理</span>
                    </template>
                </el-table-column>
            </el-table>

            <div class="pager-row">
                <span class="total-text">共有 {{ filteredRows.length }} 条</span>
                <el-pagination
                    v-model:current-page="page"
                    v-model:page-size="pageSize"
                    :page-sizes="[20, 30, 50, 100]"
                    layout="sizes, prev, pager, next"
                    :total="filteredRows.length"
                />
            </div>
        </div>

        <el-dialog v-model="ruleDialogVisible" title="修改团员改地址审核规则" width="480px">
            <el-radio-group v-model="draftRule" class="rule-radio-group">
                <el-radio label="团员可修改地址但需要团长人工审核">团员可修改地址但需要团长人工审核</el-radio>
                <el-radio label="团员可直接修改地址无需审核">团员可直接修改地址无需审核</el-radio>
                <el-radio label="不允许团员修改地址">不允许团员修改地址</el-radio>
            </el-radio-group>
            <template #footer>
                <el-button @click="ruleDialogVisible = false">取消</el-button>
                <el-button type="primary" @click="saveRule">确定</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { defaultModifyAddresses, type ModifyAddressRecord } from '@/api/dtt/logisticsSupply'

const rows = ref<ModifyAddressRecord[]>(defaultModifyAddresses.map(item => ({ ...item })))
const activeStatus = ref<'全部' | '待审核' | '已通过' | '已驳回'>('全部')
const currentRule = ref('团员可修改地址但需要团长人工审核')
const draftRule = ref(currentRule.value)
const ruleDialogVisible = ref(false)
const page = ref(1)
const pageSize = ref(20)

const query = reactive({
    orderNo: ''
})

const pendingCount = computed(() => rows.value.filter(r => r.auditStatus === '待审核').length)

const filteredRows = computed(() =>
    rows.value.filter(r => {
        if (activeStatus.value !== '全部' && r.auditStatus !== activeStatus.value) return false
        if (query.orderNo && !r.orderNo.includes(query.orderNo.trim())) return false
        return true
    })
)

const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredRows.value.slice(start, start + pageSize.value)
})

function openRuleDialog() {
    draftRule.value = currentRule.value
    ruleDialogVisible.value = true
}

function saveRule() {
    currentRule.value = draftRule.value
    ruleDialogVisible.value = false
    ElMessage.success('团员改地址审核规则已更新')
}

function auditRow(row: ModifyAddressRecord, status: '已通过' | '已驳回') {
    row.auditStatus = status
    ElMessage.success(`订单 ${row.orderNo} 改地址申请${status}`)
}

function handleReset() {
    query.orderNo = ''
    page.value = 1
}
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.page-title { font-size: 16px; font-weight: 600; color: #303133; margin-bottom: 14px; }
.rule-card { background: #f8faff; border: 1px solid #d9ecff; border-radius: 4px; padding: 12px 16px; margin-bottom: 14px; }
.rule-title { font-size: 14px; font-weight: 600; color: #303133; margin-bottom: 6px; }
.rule-body { font-size: 13px; color: #606266; }
.filter-form { background: #fafafa; padding: 14px 12px 2px; border-radius: 4px; margin-bottom: 14px; }
.done-text { font-size: 12px; color: #909399; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 16px; }
.total-text { font-size: 13px; color: #606266; }
.rule-radio-group { display: flex; flex-direction: column; gap: 12px; align-items: flex-start; }
</style>
