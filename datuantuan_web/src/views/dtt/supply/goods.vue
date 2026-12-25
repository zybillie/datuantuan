<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="header-row">
                <div>
                    <div class="page-title">官方商品库 · 供货商品库</div>
                    <div class="sub-desc">挑选官方直供货源一键铺货至团购活动或进货单，支持佣金与供货价核对</div>
                </div>
                <div class="header-actions">
                    <el-button @click="router.push('/supply/purchase')">去进货</el-button>
                    <el-button @click="router.push('/supply/manage')">进货管理</el-button>
                    <el-button type="primary" @click="router.push('/supply_batch_refund')">批量退款</el-button>
                </div>
            </div>

            <el-form :model="query" inline class="filter-form">
                <el-form-item label="商品名称">
                    <el-input v-model="query.keyword" placeholder="请输入商品名称或编码" clearable style="width: 220px" />
                </el-form-item>
                <el-form-item label="商品类目">
                    <el-select v-model="query.category" placeholder="全部类目" clearable style="width: 150px">
                        <el-option label="水果生鲜" value="水果生鲜" />
                        <el-option label="食品保健" value="食品保健" />
                        <el-option label="家居百货" value="家居百货" />
                    </el-select>
                </el-form-item>
                <el-form-item label="供货状态">
                    <el-select v-model="query.status" style="width: 130px">
                        <el-option label="全部" value="" />
                        <el-option label="供货中" value="供货中" />
                        <el-option label="已下架" value="已下架" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="page = 1">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>

            <el-table :data="pagedRows" border stripe empty-text="暂无数据">
                <el-table-column prop="skuCode" label="商品编码" width="130" />
                <el-table-column prop="name" label="商品信息" min-width="220" />
                <el-table-column prop="category" label="类目" width="110" />
                <el-table-column prop="supplierName" label="供应商" min-width="150" />
                <el-table-column label="供货价" width="100">
                    <template #default="{ row }">¥{{ row.supplyPrice.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="建议零售价" width="110">
                    <template #default="{ row }">¥{{ row.suggestPrice.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column label="佣金比例" width="100">
                    <template #default="{ row }">{{ row.commissionRate }}%</template>
                </el-table-column>
                <el-table-column prop="stock" label="可售库存" width="100" />
                <el-table-column prop="sales" label="累计供货量" width="110" />
                <el-table-column label="状态" width="90">
                    <template #default="{ row }">
                        <el-tag :type="row.status === '供货中' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="150" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="openPurchase(row)">一键进货</el-button>
                        <el-button link type="info" @click="ElMessage.success(`已将「${row.name}」加入选品单`)">加入选品</el-button>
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

        <el-dialog v-model="purchaseVisible" title="创建进货单" width="440px">
            <el-form v-if="activeGoods" label-width="90px">
                <el-form-item label="商品名称">{{ activeGoods.name }}</el-form-item>
                <el-form-item label="供货单价">¥{{ activeGoods.supplyPrice.toFixed(2) }}</el-form-item>
                <el-form-item label="进货数量">
                    <el-input-number v-model="purchaseQty" :min="1" :max="activeGoods.stock" />
                </el-form-item>
                <el-form-item label="预计总额">
                    <strong>¥{{ (activeGoods.supplyPrice * purchaseQty).toFixed(2) }}</strong>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="purchaseVisible = false">取消</el-button>
                <el-button type="primary" @click="confirmPurchase">提交进货单</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { type SupplyGoodsItem } from '@/api/dtt/logisticsSupply'
import { fetchSupplierGoodsPage } from '@/api/dtt/realApi'
import { fenToYuan } from '@/api/dtt/money'

const router = useRouter()
const rows = ref<SupplyGoodsItem[]>([])

function mapSupplierGoods(row: Record<string, any>): SupplyGoodsItem {
    const statusNum = Number(row.status ?? row.auditStatus ?? row.audit_status ?? 1)
    return {
        id: String(row.id),
        skuCode: String(row.skuCode || row.sku_code || row.id),
        name: String(row.title || row.name || ''),
        category: String(row.categoryName || row.category_name || row.category || '未分类'),
        supplierName: String(row.supplierName || row.supplier_name || row.shopName || ''),
        supplyPrice: fenToYuan(row.supplyPriceFen ?? row.supply_price_fen ?? row.priceFen ?? row.price_fen),
        suggestPrice: fenToYuan(row.retailPriceFen ?? row.retail_price_fen ?? row.originalPriceFen ?? row.supplyPriceFen ?? row.supply_price_fen),
        commissionRate: Number(row.commissionRate ?? row.commission_rate ?? 0),
        stock: Number(row.stock || 0),
        sales: Number(row.sales || row.soldCount || row.sold_count || 0),
        status: statusNum === 0 || statusNum === 2 ? '已下架' : '供货中',
    }
}

async function loadSupplierGoods() {
    try {
        const page = await fetchSupplierGoodsPage({ page: 1, pageSize: 100 })
        const list = Array.isArray(page?.list) ? page.list : Array.isArray(page) ? page : []
        rows.value = list.map((item) => mapSupplierGoods(item as Record<string, any>))
    } catch {
        rows.value = []
    }
}
const page = ref(1)
const pageSize = ref(20)
const purchaseVisible = ref(false)
const activeGoods = ref<SupplyGoodsItem | null>(null)
const purchaseQty = ref(10)

const query = reactive({
    keyword: '',
    category: '',
    status: ''
})

const filteredRows = computed(() =>
    rows.value.filter(r => {
        if (query.keyword && !r.name.includes(query.keyword.trim()) && !r.skuCode.includes(query.keyword.trim())) return false
        if (query.category && r.category !== query.category) return false
        if (query.status && r.status !== query.status) return false
        return true
    })
)

const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredRows.value.slice(start, start + pageSize.value)
})

function handleReset() {
    query.keyword = ''
    query.category = ''
    query.status = ''
    page.value = 1
}

function openPurchase(row: SupplyGoodsItem) {
    activeGoods.value = row
    purchaseQty.value = 10
    purchaseVisible.value = true
}

function confirmPurchase() {
    if (!activeGoods.value) return
    purchaseVisible.value = false
    ElMessage.success(`已为「${activeGoods.value.name}」提交 ${purchaseQty.value} 件进货单，可在进货管理中查看`)
}

onMounted(() => {
    void loadSupplierGoods()
})
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.header-row { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; gap: 12px; flex-wrap: wrap; }
.page-title { font-size: 16px; font-weight: 600; color: #303133; }
.sub-desc { font-size: 12px; color: #909399; margin-top: 4px; }
.header-actions { display: flex; gap: 8px; }
.filter-form { background: #fafafa; padding: 14px 12px 2px; border-radius: 4px; margin-bottom: 14px; }
.pager-row { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 16px; }
.total-text { font-size: 13px; color: #606266; }
</style>
