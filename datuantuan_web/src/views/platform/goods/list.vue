<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">商品列表</h1>
                <p class="platform-page-desc">双轨治理总部货盘、团长自建与供货商商品，支持上架审核、最低控价、成本价可见放权及可购数量规则。</p>
            </div>
        </div>
        <div class="platform-card">
            <el-tabs v-model="tab" @tab-change="search">
                <el-tab-pane label="全部商品" name="all" />
                <el-tab-pane label="总部货盘" name="platform_supply" />
                <el-tab-pane label="团长自建" name="captain_self" />
                <el-tab-pane label="供货商商品" name="supplier" />
                <el-tab-pane label="待审核" name="pending" />
            </el-tabs>
            <div class="platform-filter-bar">
                <el-select v-model="filters.auditStatus" placeholder="审核状态" clearable style="width: 140px">
                    <el-option label="待审核" value="pending" />
                    <el-option label="已通过" value="approved" />
                    <el-option label="已驳回" value="rejected" />
                </el-select>
                <el-input v-model="filters.keyword" placeholder="商品名称 / ID" clearable style="width: 220px" />
                <el-button type="primary" @click="search">查询</el-button>
                <el-button @click="reset">重置</el-button>
            </div>
        </div>
        <div class="platform-card goods-table-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无商品数据" @retry="load">
                <el-table :data="list" border class="goods-table">
                    <el-table-column label="商品主图与名称" min-width="180">
                        <template #default="{ row }">
                            <div class="goods-cell">
                                <el-image v-if="row.coverUrl" :src="row.coverUrl" class="cover" fit="cover" />
                                <div>
                                    <div>{{ row.title }}</div>
                                    <div class="platform-muted">#{{ row.id }} · {{ row.categoryName || '未分类' }}</div>
                                </div>
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column label="来源类型" width="96">
                        <template #default="{ row }">{{ sourceText(row.sourceType) }}</template>
                    </el-table-column>
                    <el-table-column label="审核状态" width="88">
                        <template #default="{ row }">{{ goodsAuditStatusText(row.auditStatus) }}</template>
                    </el-table-column>
                    <el-table-column label="上下架" width="76">
                        <template #default="{ row }">{{ goodsShelfStatusText(row.shelfStatus) }}</template>
                    </el-table-column>
                    <el-table-column prop="ownerName" label="归属主体" width="120" />
                    <el-table-column label="供货成本价" width="96">
                        <template #default="{ row }">{{ row.costVisible ? yuanText(row.costPriceFen) : '未放权' }}</template>
                    </el-table-column>
                    <el-table-column label="最低控价" width="88">
                        <template #default="{ row }">{{ yuanText(row.minPriceFen) }}</template>
                    </el-table-column>
                    <el-table-column label="销售价" width="88">
                        <template #default="{ row }">{{ yuanText(row.priceFen) }}</template>
                    </el-table-column>
                    <el-table-column prop="stock" label="库存" width="64" />
                    <el-table-column label="营销标记" min-width="100">
                        <template #default="{ row }">
                            <div class="platform-chip-row">
                                <el-tag v-if="row.isSeckill" size="small">单品秒杀</el-tag>
                                <el-tag v-if="!row.allowMemberDiscount" size="small" type="info">不参与会员折扣</el-tag>
                                <el-tag size="small" type="warning">{{ purchaseText(row.purchaseRuleType, row.purchaseRuleQty) }}</el-tag>
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="132">
                        <template #default="{ row }">
                            <div class="goods-actions">
                                <el-button link type="primary" @click="openAudit(row, 'approve')">通过</el-button>
                                <el-button link type="danger" @click="openAudit(row, 'reject')">驳回</el-button>
                                <el-button link type="primary" @click="openPrice(row)">控价</el-button>
                                <el-button link @click="toggleShelf(row)">上下架</el-button>
                            </div>
                        </template>
                    </el-table-column>
                </el-table>
                <div class="platform-pagination">
                    <el-pagination v-model:current-page="page" layout="total, prev, pager, next" :total="total" @current-change="load" />
                </div>
            </PlatformState>
        </div>

        <el-dialog v-model="auditVisible" :title="auditAction === 'approve' ? '审核通过' : '审核驳回'" width="420px">
            <el-input v-if="auditAction === 'reject'" v-model="auditRemark" type="textarea" placeholder="请填写驳回原因" />
            <p v-else>确认通过该商品上架审核？</p>
            <template #footer>
                <el-button @click="auditVisible = false">取消</el-button>
                <el-button type="primary" @click="submitAudit">确认</el-button>
            </template>
        </el-dialog>

        <el-dialog v-model="priceVisible" title="编辑控价与成本价可见" width="460px">
            <el-form label-width="120px">
                <el-form-item label="最低控价（元）">
                    <el-input v-model="priceForm.minPriceYuan" />
                </el-form-item>
                <el-form-item label="成本价可见">
                    <el-switch v-model="priceForm.costVisible" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="priceVisible = false">取消</el-button>
                <el-button type="primary" @click="submitPrice">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { yuanToFen } from '@/api/dtt/money'
import { goodsAuditStatusText, goodsShelfStatusText } from '@/api/platform/labels'
import {
    auditPlatformGoods,
    fetchPlatformGoods,
    shelfPlatformGoods,
    updatePlatformGoods,
    yuanText,
} from '@/api/platform'
import type { PlatformGoods } from '@/api/platform/types'

const route = useRoute()
const tab = ref('all')
const loading = ref(false)
const error = ref('')
const list = ref<PlatformGoods[]>([])
const total = ref(0)
const page = ref(1)
const filters = reactive({ auditStatus: '', keyword: '' })

function applyRouteQuery() {
    const queryTab = String(route.query.tab || '')
    const queryAudit = String(route.query.audit_status || route.query.auditStatus || '')
    if (queryTab === 'pending' || queryAudit === 'pending') {
        tab.value = 'pending'
        filters.auditStatus = 'pending'
        return
    }
    tab.value = queryTab || 'all'
    filters.auditStatus = queryAudit
}
const auditVisible = ref(false)
const auditAction = ref<'approve' | 'reject'>('approve')
const auditRemark = ref('')
const current = ref<PlatformGoods | null>(null)
const priceVisible = ref(false)
const priceForm = reactive({ minPriceYuan: '', costVisible: false })

function sourceText(value: string) {
    if (value === 'platform_supply') return '总部货盘'
    if (value === 'supplier') return '供货商'
    return '团长自建'
}

function purchaseText(type: string, qty: number) {
    if (type === 'required') return '每人必选'
    if (type === 'min_qty') return `起购 ${qty}`
    if (type === 'max_qty') return `限购 ${qty}`
    return '不限购'
}

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchPlatformGoods({
            page: page.value,
            pageSize: 20,
            tab: tab.value === 'all' ? '' : tab.value,
            source_type: tab.value === 'all' || tab.value === 'pending' ? '' : tab.value,
            audit_status: tab.value === 'pending' ? 'pending' : filters.auditStatus,
            keyword: filters.keyword,
        })
        list.value = result.list
        total.value = result.total
    } catch (err) {
        list.value = []
        total.value = 0
        error.value = errorMessage(err, '商品列表接口未连通')
    } finally {
        loading.value = false
    }
}

function search() {
    page.value = 1
    void load()
}

function reset() {
    filters.auditStatus = ''
    filters.keyword = ''
    search()
}

function openAudit(row: PlatformGoods, action: 'approve' | 'reject') {
    current.value = row
    auditAction.value = action
    auditRemark.value = ''
    auditVisible.value = true
}

async function submitAudit() {
    if (!current.value) return
    if (auditAction.value === 'reject' && !auditRemark.value.trim()) {
        ElMessage.warning('驳回必须填写原因')
        return
    }
    try {
        await auditPlatformGoods(current.value.id, auditAction.value, auditRemark.value.trim())
        ElMessage.success('审核已提交')
        auditVisible.value = false
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '审核失败'))
    }
}

function openPrice(row: PlatformGoods) {
    current.value = row
    priceForm.minPriceYuan = (row.minPriceFen / 100).toFixed(2)
    priceForm.costVisible = row.costVisible
    priceVisible.value = true
}

async function submitPrice() {
    if (!current.value) return
    try {
        await updatePlatformGoods(current.value.id, {
            min_price_fen: yuanToFen(priceForm.minPriceYuan),
            cost_visible: priceForm.costVisible ? 1 : 0,
            captain_id: current.value.captainId ? Number(current.value.captainId) : undefined,
        })
        ElMessage.success('控价已保存')
        priceVisible.value = false
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '保存控价失败'))
    }
}

async function toggleShelf(row: PlatformGoods) {
    try {
        await shelfPlatformGoods(row.id, !(row.shelfStatus === '1' || row.shelfStatus === 'on' || row.shelfStatus === '销售中'))
        ElMessage.success('上下架已提交')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '上下架失败'))
    }
}

watch(
    () => route.query,
    () => {
        applyRouteQuery()
        search()
    },
)

onMounted(() => {
    applyRouteQuery()
    void load()
})
</script>

<style scoped>
.goods-table-card {
    overflow-x: auto;
}
.goods-table {
    width: 100%;
}
.goods-cell {
    display: flex;
    gap: 10px;
}
.goods-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0 4px;
}
.cover {
    width: 48px;
    height: 48px;
    border-radius: 6px;
}
</style>
