<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="header-row">
                <div>
                    <div class="page-title">供应链 · 去进货</div>
                    <div class="sub-desc">官方货源进货入口，可按热销货盘快速下单补货并同步至进货管理</div>
                </div>
                <div class="header-actions">
                    <el-button @click="router.push('/supply/goods')">查看供货商品库</el-button>
                    <el-button type="primary" @click="router.push('/supply/manage')">进货管理</el-button>
                </div>
            </div>

            <div class="goods-grid">
                <div v-for="item in goodsList" :key="item.id" class="goods-card">
                    <div class="goods-badge">{{ item.category }}</div>
                    <div class="goods-name">{{ item.name }}</div>
                    <div class="goods-supplier">供应商：{{ item.supplierName }}</div>
                    <div class="price-row">
                        <span class="supply-price">供货价 ¥{{ item.supplyPrice.toFixed(2) }}</span>
                        <span class="suggest-price">建议价 ¥{{ item.suggestPrice.toFixed(2) }}</span>
                    </div>
                    <div class="meta-row">
                        <span>库存 {{ item.stock }}</span>
                        <span>累计供货 {{ item.sales }}</span>
                    </div>
                    <el-button type="primary" style="width: 100%; margin-top: 12px" @click="submitQuickOrder(item)">
                        立即进货
                    </el-button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { defaultSupplyGoods, type SupplyGoodsItem } from '@/api/dtt/logisticsSupply'

const router = useRouter()
const goodsList = ref<SupplyGoodsItem[]>(defaultSupplyGoods.map(item => ({ ...item })))

function submitQuickOrder(item: SupplyGoodsItem) {
    ElMessage.success(`已发起「${item.name}」进货单，请前往进货管理跟踪履约状态`)
}
</script>

<style scoped>
.dtt-page { padding: 16px; }
.dtt-card { background: #fff; border-radius: 6px; padding: 16px 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
.header-row { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; gap: 12px; flex-wrap: wrap; }
.page-title { font-size: 16px; font-weight: 600; color: #303133; }
.sub-desc { font-size: 12px; color: #909399; margin-top: 4px; }
.header-actions { display: flex; gap: 8px; }
.goods-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
.goods-card { border: 1px solid #ebeef5; border-radius: 6px; padding: 16px; background: #fff; }
.goods-badge { display: inline-block; font-size: 12px; color: #409eff; background: #ecf5ff; padding: 2px 8px; border-radius: 3px; margin-bottom: 8px; }
.goods-name { font-size: 14px; font-weight: 600; color: #303133; min-height: 40px; line-height: 1.45; }
.goods-supplier { font-size: 12px; color: #909399; margin-top: 6px; }
.price-row { display: flex; align-items: baseline; gap: 10px; margin-top: 10px; }
.supply-price { font-size: 16px; font-weight: 700; color: #f56c6c; }
.suggest-price { font-size: 12px; color: #909399; }
.meta-row { display: flex; justify-content: space-between; font-size: 12px; color: #606266; margin-top: 8px; }
</style>
