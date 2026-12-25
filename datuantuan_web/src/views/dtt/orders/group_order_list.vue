<template>
    <div class="dtt-page go-page">
        <div class="dtt-card go-filter-card">
            <div class="go-filter-row">
                <div class="go-filter-item">
                    <span class="go-label">活动名称</span>
                    <el-select
                        v-model="filters.activityTitle"
                        filterable
                        clearable
                        placeholder="请输入搜索活动名称"
                        no-data-text="无结果"
                        no-match-text="无结果"
                        class="go-w-select"
                    >
                        <el-option v-for="o in activityOptions" :key="o" :label="o" :value="o" />
                    </el-select>
                </div>
                <div class="go-filter-item">
                    <span class="go-label">帮卖团长名称</span>
                    <el-select
                        v-model="filters.helpOwner"
                        filterable
                        clearable
                        placeholder="选择帮卖团长名称"
                        no-data-text="无结果"
                        no-match-text="无结果"
                        class="go-w-select"
                    >
                        <el-option v-for="o in helpOwnerOptions" :key="o" :label="o" :value="o" />
                    </el-select>
                </div>
                <div class="go-filter-item">
                    <span class="go-label">提货点名称</span>
                    <el-select
                        v-model="filters.siteName"
                        filterable
                        clearable
                        placeholder="请选择自提点"
                        no-data-text="无结果"
                        no-match-text="无结果"
                        class="go-w-select"
                    >
                        <el-option v-for="s in siteOptions" :key="s" :label="s" :value="s" />
                    </el-select>
                </div>
                <div class="go-filter-actions">
                    <el-button type="primary" @click="applyQuery">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </div>
            </div>
        </div>

        <div class="dtt-card go-list-card">
            <div class="go-tabs">
                <button
                    v-for="t in ['全部', '待发货', '已发货']"
                    :key="t"
                    type="button"
                    class="go-tab"
                    :class="{ active: statusTab === t }"
                    @click="statusTab = t; page = 1"
                >
                    {{ t }}
                </button>
            </div>

            <div class="go-toolbar">
                <el-button :disabled="!pendingSelectedIds.length" @click="openBatchShip">批量发货</el-button>
                <el-button @click="exportVisible = true">批量导出订单</el-button>
                <el-button @click="printVisible = true">批量打印</el-button>
            </div>

            <el-table
                v-loading="loading"
                :data="pagedList"
                class="go-table"
                style="width: 100%"
                @selection-change="(rows: GroupOrderRecord[]) => (selectedRows = rows)"
            >
                <el-table-column type="selection" width="38" />
                <el-table-column prop="helpOwner" label="帮卖团长" min-width="100" />
                <el-table-column prop="activityTitle" label="活动标题" min-width="460" />
                <el-table-column prop="siteName" label="提货点" min-width="200" />
                <el-table-column label="交易金额" min-width="100">
                    <template #default="{ row }">￥{{ row.tradeAmount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="status" label="团单状态" min-width="100" />
                <el-table-column label="操作" min-width="96">
                    <template #default="{ row }">
                        <el-button
                            v-if="row.status === '待发货'"
                            link
                            type="primary"
                            @click="openShipRows([row])"
                        >
                            发货
                        </el-button>
                    </template>
                </el-table-column>
                <template #empty>
                    <div class="go-empty">暂无数据</div>
                </template>
            </el-table>

            <div class="go-pagination">共有 {{ filteredList.length }} 条</div>
        </div>

        <el-dialog v-model="exportVisible" title="选择导出订单表类型" width="720px" class="go-modal" align-center>
            <div class="go-modal-summary">
                <div class="go-modal-line"><span class="go-modal-k">活动名称</span><span>{{ applied.activityTitle }}</span></div>
                <div class="go-modal-line"><span class="go-modal-k">提货点名称</span><span>{{ applied.siteName || '全部' }}</span></div>
            </div>
            <div class="go-modal-section">订单信息</div>
            <el-checkbox-group v-model="exportTypes" class="go-modal-group">
                <div class="go-modal-opt">
                    <el-checkbox value="订单列表">订单列表</el-checkbox>
                    <div class="go-modal-desc">每一行为一个订单（包含用户下单所有商品和件数）。若订单已取消，则商品数量为0</div>
                </div>
                <div class="go-modal-opt">
                    <el-checkbox value="商品列表">商品列表</el-checkbox>
                    <div class="go-modal-desc">每一行为一个商品，若订单已取消，则商品数量为0</div>
                </div>
            </el-checkbox-group>
            <div class="go-modal-section">商品汇总</div>
            <el-checkbox-group v-model="exportTypes" class="go-modal-group">
                <div class="go-modal-opt">
                    <el-checkbox value="商品汇总表">商品汇总表</el-checkbox>
                    <div class="go-modal-desc">商品汇总售卖件数，不包含已取消的订单</div>
                </div>
                <div class="go-modal-opt">
                    <el-checkbox value="自提点商品汇总表">自提点商品汇总表</el-checkbox>
                    <div class="go-modal-desc">按自提点汇总商品售卖件数，不包含已取消的订单</div>
                </div>
                <div class="go-modal-opt">
                    <el-checkbox value="路线商品表">路线商品表</el-checkbox>
                    <div class="go-modal-desc">以配送路线为维度，包含单条路线需配送的提货点数、商品总数，适合为路线分拣、调度司机时使用</div>
                </div>
            </el-checkbox-group>
            <div class="go-modal-section">顾客汇总</div>
            <el-checkbox-group v-model="exportTypes" class="go-modal-group">
                <div class="go-modal-opt">
                    <el-checkbox value="顾客购买表">顾客购买表</el-checkbox>
                    <div class="go-modal-desc">将下单人和收货信息相同的订单合并，不包含已取消的订单</div>
                </div>
            </el-checkbox-group>
            <template #footer>
                <el-button type="primary" @click="confirmExport">确认</el-button>
                <el-button @click="exportVisible = false">取消</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="printVisible" title="选择打印订单表类型" width="720px" class="go-modal" align-center>
            <div class="go-modal-summary">
                <div class="go-modal-line"><span class="go-modal-k">活动名称</span><span>{{ applied.activityTitle }}</span></div>
                <div class="go-modal-line"><span class="go-modal-k">提货点名称</span><span>{{ applied.siteName || '全部' }}</span></div>
            </div>
            <el-radio-group v-model="printType" class="go-print-group">
                <el-radio v-for="t in printOptions" :key="t" :value="t">{{ t }}</el-radio>
            </el-radio-group>
            <template #footer>
                <el-button type="primary" @click="printVisible = false">确认</el-button>
                <el-button @click="printVisible = false">取消</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { fetchGroupOrders, exportCsv, shipOrdersRemote, type GroupOrderRecord } from '@/api/dtt/orders'

const loading = ref(false)
const list = ref<GroupOrderRecord[]>([])
const selectedRows = ref<GroupOrderRecord[]>([])
const statusTab = ref('全部')
const page = ref(1)
const pageSize = ref(20)

const filters = reactive({ activityTitle: '', helpOwner: '', siteName: '' })
const applied = reactive({ activityTitle: '', helpOwner: '', siteName: '' })

const activityOptions = computed(() => [...new Set(list.value.map(i => i.activityTitle).filter(Boolean))])
const helpOwnerOptions = computed(() => [...new Set(list.value.map(i => i.helpOwner).filter(Boolean))])
const siteOptions = computed(() => [...new Set(list.value.map(i => i.siteName).filter(Boolean))])
const pendingSelectedIds = computed(() =>
    selectedRows.value.flatMap(row => row.pendingOrderIds || []).filter(Boolean)
)

const filteredList = computed(() => {
    return list.value.filter(item => {
        if (statusTab.value !== '全部' && item.status !== statusTab.value) return false
        if (applied.activityTitle && item.activityTitle !== applied.activityTitle && !item.activityTitle.includes(applied.activityTitle)) return false
        if (applied.helpOwner && item.helpOwner !== applied.helpOwner) return false
        if (applied.siteName && item.siteName !== applied.siteName) return false
        return true
    })
})

const pagedList = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredList.value.slice(start, start + pageSize.value)
})

async function loadData() {
    loading.value = true
    try {
        const res = await fetchGroupOrders()
        list.value = res.data || []
    } catch (err) {
        list.value = []
        ElMessage.error(err instanceof Error ? err.message : '团单列表加载失败')
    } finally {
        loading.value = false
    }
}

async function openShipRows(rows: GroupOrderRecord[]) {
    const ids = rows.flatMap(row => row.pendingOrderIds || []).filter(Boolean)
    if (!ids.length) {
        ElMessage.warning('所选团单没有待发货订单')
        return
    }
    try {
        const company = await ElMessageBox.prompt('请输入快递公司', '团单发货', {
            confirmButtonText: '下一步',
            cancelButtonText: '取消',
            inputValue: '顺丰速运',
            inputPattern: /\S+/,
            inputErrorMessage: '快递公司不能为空',
        })
        const express = await ElMessageBox.prompt('请输入运单号前缀或运单号', '团单发货', {
            confirmButtonText: '确认发货',
            cancelButtonText: '取消',
            inputValue: `DTT${Date.now().toString().slice(-8)}`,
            inputPattern: /\S+/,
            inputErrorMessage: '运单号不能为空',
        })
        const result = await shipOrdersRemote(ids, String(company.value || '').trim(), String(express.value || '').trim())
        const okCount = Number((result as { succeededCount?: number }).succeededCount ?? ids.length)
        const failCount = Number((result as { failedCount?: number }).failedCount ?? 0)
        ElMessage.success(`发货完成：成功 ${okCount} 笔，失败 ${failCount} 笔`)
        await loadData()
    } catch (err) {
        if (err === 'cancel' || err === 'close') return
        ElMessage.error(err instanceof Error ? err.message : '发货失败')
    }
}

function openBatchShip() {
    void openShipRows(selectedRows.value)
}

function applyQuery() {
    applied.activityTitle = filters.activityTitle
    applied.helpOwner = filters.helpOwner
    applied.siteName = filters.siteName
    page.value = 1
}

function handleReset() {
    statusTab.value = '全部'
    filters.activityTitle = ''
    filters.helpOwner = ''
    filters.siteName = ''
    applyQuery()
}

const exportVisible = ref(false)
const exportTypes = ref<string[]>([])
const printVisible = ref(false)
const printType = ref('自提点商品汇总')
const printOptions = ['自提点商品汇总', '自提点订单', '订单小票', '路线配送单', '路线拣货单']

function confirmExport() {
    const rows = (selectedRows.value.length ? selectedRows.value : filteredList.value).map(i => [
        i.helpOwner,
        i.activityTitle,
        i.siteName,
        i.tradeAmount.toFixed(2),
        i.status
    ])
    if (exportTypes.value.length) {
        exportCsv('datuantuan-group-orders.csv', ['帮卖团长', '活动标题', '提货点', '交易金额', '团单状态'], rows)
    }
    exportVisible.value = false
}

onMounted(loadData)
</script>

<style scoped>
.go-filter-card {
    padding: 20px 16px;
}
.go-filter-row {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: 0 20px;
}
.go-filter-item {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: none;
}
.go-label {
    font-size: 14px;
    color: #1f2329;
    flex: none;
}
.go-w-select {
    width: 180px;
}
.go-filter-actions {
    display: flex;
    align-items: center;
    margin-left: 40px;
}
.go-filter-actions .el-button {
    min-width: 64px;
}
.go-list-card {
    padding: 0 16px 16px;
}
.go-tabs {
    display: flex;
    align-items: center;
    gap: 24px;
    height: 52px;
    border-bottom: 1px solid #f0f1f3;
    margin-bottom: 16px;
}
.go-tab {
    border: none;
    background: transparent;
    padding: 0;
    height: 52px;
    font-size: 14px;
    color: #1f2329;
    cursor: pointer;
    position: relative;
}
.go-tab.active {
    color: var(--el-color-primary);
}
.go-tab.active::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    background: var(--el-color-primary);
}
.go-toolbar {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
}
.go-toolbar .el-button + .el-button {
    margin-left: 0;
}
.go-table :deep(th.el-table__cell) {
    background: #f7f8fa;
    color: #646a73;
    font-weight: 400;
}
.go-table :deep(th.el-table__cell .cell) {
    white-space: nowrap;
}
.go-table :deep(.el-table__inner-wrapper::before) {
    display: none;
}
.go-empty {
    color: #b0b4bb;
    font-size: 14px;
    line-height: 60px;
}
.go-pagination {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
    padding-right: 48px;
    font-size: 13px;
    color: #646a73;
}
.go-modal-summary {
    background: #f7f8fa;
    padding: 18px 32px;
    margin-bottom: 24px;
}
.go-modal-line {
    display: flex;
    align-items: center;
    line-height: 32px;
    font-size: 15px;
}
.go-modal-k {
    width: 110px;
    text-align: right;
    margin-right: 16px;
    color: #b0b4bb;
}
.go-modal-section {
    font-size: 20px;
    font-weight: 600;
    color: #1f2329;
    margin: 18px 0 10px;
}
.go-modal-group {
    display: block;
}
.go-modal-opt {
    margin-bottom: 12px;
}
.go-modal-desc {
    margin-left: 22px;
    color: #b0b4bb;
    font-size: 14px;
    line-height: 22px;
}
.go-print-group {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    padding-left: 8px;
}
</style>
