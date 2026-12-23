<template>
  <KttListPage
    spec-key="mall"
    :filters="[]"
    :toolbar-buttons="[]"
    :columns="columns"
    :rows="filteredMallGoods"
    :selectable="true"
    @selection-change="(rows) => (selectedRows = rows as DttGoodsItem[])"
  >
    <template #notice>
      <el-card shadow="never" class="shop-info-card">
        <div class="shop-info-row">
          <div class="shop-meta">
            <div class="shop-avatar">{{ shopInfo.shopName.slice(0, 1) }}</div>
            <div>
              <div class="shop-name">
                {{ shopInfo.shopName }}
                <el-tag size="small" type="danger" effect="plain">官方团长店铺</el-tag>
              </div>
              <div class="shop-sub">
                <span>店铺物流：{{ shopInfo.logistics }}</span>
                <span class="dot">·</span>
                <span>店铺商品共 {{ mallGoods.length }} 件</span>
                <span class="dot">·</span>
                <span>{{ shopInfo.notice }}</span>
              </div>
            </div>
          </div>
          <div class="shop-actions">
            <el-button @click="qrDialogVisible = true">扫码进店</el-button>
            <el-button type="primary" plain @click="openShopEdit">编辑店铺信息</el-button>
          </div>
        </div>
      </el-card>
    </template>

    <template #filter-extra>
      <div class="category-bar">
        <span class="bar-label">商品分类：</span>
        <el-check-tag :checked="activeCategory === '全部'" @change="activeCategory = '全部'">全部</el-check-tag>
        <el-check-tag
          v-for="cat in categories"
          :key="cat"
          :checked="activeCategory === cat"
          @change="activeCategory = cat"
        >
          {{ cat }}
        </el-check-tag>
        <el-button link type="primary" @click="router.push('/goods_list')">分类管理</el-button>
      </div>
      <div class="filter-row">
        <el-form-item label="商品状态">
          <el-select v-model="statusFilter" placeholder="全部状态" clearable style="width: 150px">
            <el-option label="销售中" value="销售中" />
            <el-option label="已下架" value="已下架" />
          </el-select>
        </el-form-item>
        <el-form-item label="搜索">
          <el-input v-model="keyword" placeholder="请输入商品名称" clearable style="width: 220px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="applyFilter">查询</el-button>
          <el-button @click="resetFilter">重置</el-button>
        </el-form-item>
      </div>
    </template>

    <template #toolbar-left>
      <el-button type="primary" @click="openAddMallGoods">手动添加商品</el-button>
      <el-button @click="openImportDialog">从商品库导入</el-button>
      <el-button :disabled="selectedRows.length === 0" @click="batchCatDialogVisible = true">批量分类</el-button>
      <el-button :disabled="selectedRows.length === 0" @click="batchOffShelf">批量下架</el-button>
      <el-button type="danger" plain :disabled="selectedRows.length === 0" @click="batchRemoveFromMall">批量删除</el-button>
    </template>

    <template #cell-title="{ row }">
      <div class="goods-info-cell">
        <div class="goods-title">
          <el-tag v-if="row.isTop" size="small" type="danger" style="margin-right: 6px">置顶</el-tag>
          {{ row.title }}
        </div>
        <div class="goods-prices">
          <span class="price-now">￥{{ Number(row.price).toFixed(2) }}</span>
          <span class="price-origin">￥{{ Number(row.originalPrice).toFixed(2) }}</span>
          <el-tag v-if="row.seckillPrice" size="small" type="warning">秒杀 ￥{{ Number(row.seckillPrice).toFixed(2) }}</el-tag>
        </div>
      </div>
    </template>

    <template #cell-goodsId="{ row }">
      <div class="id-cell">
        <span>{{ row.goodsId }}</span>
        <el-button link type="primary" size="small" @click="copyId(row.goodsId)">复制</el-button>
      </div>
    </template>

    <template #cell-status="{ row }">
      <el-tag :type="row.status === '销售中' ? 'success' : 'info'">{{ row.status }}</el-tag>
    </template>

    <template #row-actions="{ row }">
      <el-button link type="primary" size="small" @click="toggleTop(row)">{{ row.isTop ? '取消置顶' : '置顶' }}</el-button>
      <el-button link type="primary" size="small" @click="router.push({ path: '/goods_list', query: { editGoodsId: row.goodsId } })">编辑</el-button>
      <el-button link type="warning" size="small" @click="openSeckill(row)">设置秒杀</el-button>
      <el-button link :type="row.status === '销售中' ? 'danger' : 'success'" size="small" @click="toggleStatus(row)">
        {{ row.status === '销售中' ? '下架' : '上架' }}
      </el-button>
    </template>

    <template #dialogs>
      <!-- 编辑店铺信息（对齐 /mall/edit） -->
      <el-dialog v-model="shopDialogVisible" title="编辑店铺信息" width="580px">
        <el-form :model="shopForm" label-width="100px">
          <el-form-item label="店铺名称">
            <el-input v-model="shopForm.shopName" placeholder="请输入店铺名称" />
          </el-form-item>
          <el-form-item label="店铺简介">
            <el-input v-model="shopForm.notice" type="textarea" :rows="2" placeholder="请输入店铺简介" />
          </el-form-item>
          <el-form-item label="分享简介">
            <el-input v-model="shopForm.shareIntro" placeholder="请输入店铺简介，跟大家分享一下你的店铺" />
          </el-form-item>
          <el-form-item label="配送范围">
            <el-input v-model="shopForm.deliveryRange" type="textarea" :rows="2" placeholder="告知团员您可以配送的范围，如仅配送嘉定城区" />
          </el-form-item>
          <el-form-item label="快递物流">
            <el-select v-model="shopForm.logistics" style="width: 220px">
              <el-option label="快递" value="快递" />
              <el-option label="自提 + 快递" value="自提 + 快递" />
              <el-option label="同城配送" value="同城配送" />
            </el-select>
            <span style="margin-left: 10px; font-size: 12px; color: #6b7280">已关联{{ mallGoods.length }}件商品</span>
          </el-form-item>
          <el-form-item label="自提点名称">
            <el-input v-model="shopForm.pickupPoint" placeholder="请输入自提点名称" />
          </el-form-item>
          <el-form-item label="下单可见提示">
            <el-input v-model="shopForm.orderTip" placeholder="团员下单时可见，如满多少可以送货上门" />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="ElMessage.info('已预览店铺首页配置')">预览</el-button>
          <el-button @click="shopDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveShopEdit">保存</el-button>
        </template>
      </el-dialog>

      <!-- 手动添加店铺商品（对齐 /mall/goods） -->
      <el-dialog v-model="addGoodsDialogVisible" title="手动添加商品" width="600px" destroy-on-close>
        <el-form :model="addGoodsForm" label-width="96px">
          <el-form-item label="商品名称" required>
            <el-input v-model="addGoodsForm.title" placeholder="请输入商品名称（商品标题组成：商品描述+规格）" />
          </el-form-item>
          <el-form-item label="商品简介">
            <el-input v-model="addGoodsForm.description" type="textarea" :rows="2" placeholder="请输入商品简介" />
          </el-form-item>
          <el-form-item label="商品分类">
            <el-select v-model="addGoodsForm.category" filterable allow-create placeholder="请选择或输入分类名称" style="width: 240px">
              <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
            </el-select>
          </el-form-item>
          <el-form-item label="商品标签">
            <div style="display: flex; gap: 8px; width: 100%">
              <el-input v-model="addGoodsForm.tags" placeholder="添加标签会有效提升购买，请选择标签，最多两个" />
              <el-button @click="ElMessage.info('可直接在输入框填写最多两个标签')">新增标签</el-button>
            </div>
          </el-form-item>
          <el-form-item label="虚拟销量">
            <el-input v-model="addGoodsForm.virtualSales" placeholder="不填默认为0" style="width: 180px" />
          </el-form-item>
          <el-form-item label="售价(元)" required>
            <el-input-number v-model="addGoodsForm.price" :min="0.01" :precision="2" placeholder="0.00" style="width: 180px" />
          </el-form-item>
          <el-form-item label="商品库存">
            <el-input-number v-model="addGoodsForm.stock" :min="0" placeholder="库存不填默认不限" style="width: 200px" />
          </el-form-item>
          <el-form-item label="商品编码">
            <el-input v-model="addGoodsForm.skuCode" placeholder="分配给每个商品的唯一编码" style="width: 240px" />
          </el-form-item>
          <el-form-item label="运费模板">
            <div style="display: flex; gap: 8px; width: 100%">
              <el-input v-model="addGoodsForm.freightTemplate" placeholder="全国包邮" style="width: 240px" />
              <el-button @click="ElMessage.info('默认使用全国包邮模板')">添加运费模板</el-button>
            </div>
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="addGoodsDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="confirmAddMallGoods">确认</el-button>
        </template>
      </el-dialog>

      <!-- 扫码进店 -->
      <el-dialog v-model="qrDialogVisible" title="扫码进店" width="360px">
        <div class="qr-box">
          <div class="qr-placeholder">大团团店铺码<br />{{ shopInfo.shopNo }}</div>
          <p class="qr-tip">微信扫码即可进入「{{ shopInfo.shopName }}」店铺页下单</p>
        </div>
      </el-dialog>

      <!-- 从商品库导入 -->
      <el-dialog v-model="importDialogVisible" title="从商品库导入" width="620px">
        <el-table :data="importCandidates" border @selection-change="(rows) => (importSelected = rows as DttGoodsItem[])">
          <el-table-column type="selection" width="46" />
          <el-table-column prop="title" label="商品名称" min-width="220" />
          <el-table-column prop="category" label="分类" width="100" />
          <el-table-column prop="price" label="团购价" width="90">
            <template #default="{ row }">¥{{ Number(row.price).toFixed(2) }}</template>
          </el-table-column>
        </el-table>
        <template #footer>
          <el-button @click="importDialogVisible = false">取消</el-button>
          <el-button type="primary" :disabled="importSelected.length === 0" @click="confirmImport">导入选中商品</el-button>
        </template>
      </el-dialog>

      <!-- 设置秒杀 -->
      <el-dialog v-model="seckillDialogVisible" title="设置秒杀价" width="400px">
        <el-form label-width="90px">
          <el-form-item label="当前售价">¥{{ Number(seckillTarget?.price || 0).toFixed(2) }}</el-form-item>
          <el-form-item label="秒杀价(元)">
            <el-input-number v-model="seckillPrice" :min="0.01" :precision="2" style="width: 180px" />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="clearSeckill">清除秒杀</el-button>
          <el-button type="primary" @click="saveSeckill">保存</el-button>
        </template>
      </el-dialog>

      <!-- 批量分类 -->
      <el-dialog v-model="batchCatDialogVisible" title="批量分类" width="380px">
        <el-select v-model="batchTargetCat" style="width: 100%">
          <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
        </el-select>
        <template #footer>
          <el-button @click="batchCatDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="confirmBatchCat">确定</el-button>
        </template>
      </el-dialog>
    </template>
  </KttListPage>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import KttListPage from '@/components/dtt/KttListPage.vue'
import type { KttColumnSpec } from '@/types/kttSpec'
import {
  getCategories,
  getGoodsList,
  getShopInfo,
  setGoodsList,
  setShopInfo,
  type DttGoodsItem
} from '@/api/dtt/coreData'

const router = useRouter()
const allGoods = ref<DttGoodsItem[]>(getGoodsList())
const categories = ref<string[]>(getCategories())
const shopInfo = ref(getShopInfo())
const selectedRows = ref<DttGoodsItem[]>([])

const activeCategory = ref('全部')
const statusFilter = ref('销售中')
const keyword = ref('')
const applied = reactive({ status: '销售中', keyword: '' })

const columns: KttColumnSpec[] = [
  { prop: '_index', label: '序号', type: 'index', width: 64 },
  { prop: 'title', label: '商品信息', minWidth: 230 },
  { prop: 'description', label: '描述', minWidth: 220 },
  { prop: 'goodsId', label: '商品ID', width: 165 },
  { prop: 'spec', label: '规格', width: 110 },
  { prop: 'status', label: '状态', width: 90, align: 'center' },
  { prop: 'category', label: '分类', width: 100 },
  { prop: 'stock', label: '库存', width: 80, align: 'center' },
  { prop: '_actions', label: '操作', fixed: 'right', minWidth: 210 }
]

const mallGoods = computed(() =>
  allGoods.value
    .filter((g) => g.inMall)
    .sort((a, b) => Number(Boolean(b.isTop)) - Number(Boolean(a.isTop)))
)

const filteredMallGoods = computed(() => {
  return mallGoods.value.filter((g) => {
    if (activeCategory.value !== '全部' && g.category !== activeCategory.value) return false
    if (applied.status && g.status !== applied.status) return false
    if (applied.keyword && !g.title.toLowerCase().includes(applied.keyword.toLowerCase())) return false
    return true
  })
})

function applyFilter() {
  applied.status = statusFilter.value
  applied.keyword = keyword.value.trim()
}
function resetFilter() {
  activeCategory.value = '全部'
  statusFilter.value = '销售中'
  keyword.value = ''
  applyFilter()
}

function persist(next: DttGoodsItem[]) {
  allGoods.value = next
  setGoodsList(next)
}

function copyId(id: string) {
  navigator.clipboard?.writeText(id).catch(() => {})
  ElMessage.success(`已复制商品ID：${id}`)
}

function toggleTop(row: DttGoodsItem) {
  persist(allGoods.value.map((g) => (g.id === row.id ? { ...g, isTop: !g.isTop } : g)))
  ElMessage.success(row.isTop ? '已取消置顶' : '已置顶')
}

function toggleStatus(row: DttGoodsItem) {
  const nextStatus = row.status === '销售中' ? '已下架' : '销售中'
  persist(allGoods.value.map((g) => (g.id === row.id ? { ...g, status: nextStatus } : g)))
  ElMessage.success(`已${nextStatus === '销售中' ? '上架' : '下架'}`)
}

// Shop edit
const shopDialogVisible = ref(false)
const qrDialogVisible = ref(false)
const shopForm = reactive({
  ...shopInfo.value,
  shareIntro: '',
  deliveryRange: '',
  pickupPoint: '',
  orderTip: ''
})
function openShopEdit() {
  Object.assign(shopForm, shopInfo.value)
  shopDialogVisible.value = true
}
function saveShopEdit() {
  shopInfo.value = { ...shopInfo.value, shopName: shopForm.shopName, logistics: shopForm.logistics, notice: shopForm.notice }
  setShopInfo(shopInfo.value)
  shopDialogVisible.value = false
  ElMessage.success('店铺信息已更新')
}

// Add goods directly in mall (aligned with /mall/goods)
const addGoodsDialogVisible = ref(false)
const addGoodsForm = reactive({
  title: '',
  description: '',
  category: '时令鲜果',
  tags: '',
  virtualSales: '',
  price: 29.9,
  stock: 100,
  skuCode: '',
  freightTemplate: '全国包邮'
})
function openAddMallGoods() {
  Object.assign(addGoodsForm, {
    title: '',
    description: '',
    category: categories.value[0] || '未分类',
    tags: '',
    virtualSales: '',
    price: 29.9,
    stock: 100,
    skuCode: '',
    freightTemplate: '全国包邮'
  })
  addGoodsDialogVisible.value = true
}
function confirmAddMallGoods() {
  if (!addGoodsForm.title.trim()) {
    ElMessage.warning('请输入商品名称')
    return
  }
  const now = Date.now()
  const item: DttGoodsItem = {
    id: `gd-${now}`,
    goodsId: addGoodsForm.skuCode.trim() || String(now).slice(-12),
    title: addGoodsForm.title.trim(),
    description: addGoodsForm.description.trim() || '店铺手动添加商品',
    price: Number(addGoodsForm.price) || 0.01,
    originalPrice: Number((Number(addGoodsForm.price) * 1.2).toFixed(2)),
    spec: '标准装',
    category: addGoodsForm.category || '未分类',
    stock: Number(addGoodsForm.stock) || 0,
    status: '销售中',
    inMall: true,
    isTop: false,
    updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' ')
  }
  persist([item, ...allGoods.value])
  addGoodsDialogVisible.value = false
  ElMessage.success('已手动添加商品至店铺')
}

// Import from library
const importDialogVisible = ref(false)
const importSelected = ref<DttGoodsItem[]>([])
const importCandidates = computed(() => allGoods.value.filter((g) => !g.inMall))
function openImportDialog() {
  importSelected.value = []
  importDialogVisible.value = true
}
function confirmImport() {
  const ids = new Set(importSelected.value.map((r) => r.id))
  persist(allGoods.value.map((g) => (ids.has(g.id) ? { ...g, inMall: true, status: '销售中' } : g)))
  importDialogVisible.value = false
  ElMessage.success(`已从商品库导入 ${ids.size} 件商品`)
}

// Seckill
const seckillDialogVisible = ref(false)
const seckillTarget = ref<DttGoodsItem | null>(null)
const seckillPrice = ref(19.9)
function openSeckill(row: DttGoodsItem) {
  seckillTarget.value = row
  seckillPrice.value = row.seckillPrice || Math.max(0.01, Number((row.price * 0.9).toFixed(2)))
  seckillDialogVisible.value = true
}
function saveSeckill() {
  if (!seckillTarget.value) return
  persist(allGoods.value.map((g) => (g.id === seckillTarget.value!.id ? { ...g, seckillPrice: seckillPrice.value } : g)))
  seckillDialogVisible.value = false
  ElMessage.success('秒杀价设置成功')
}
function clearSeckill() {
  if (!seckillTarget.value) return
  persist(allGoods.value.map((g) => (g.id === seckillTarget.value!.id ? { ...g, seckillPrice: null } : g)))
  seckillDialogVisible.value = false
  ElMessage.info('已清除秒杀价')
}

// Batch operations
const batchCatDialogVisible = ref(false)
const batchTargetCat = ref(categories.value[0] || '未分类')
function confirmBatchCat() {
  const ids = new Set(selectedRows.value.map((r) => r.id))
  persist(allGoods.value.map((g) => (ids.has(g.id) ? { ...g, category: batchTargetCat.value } : g)))
  batchCatDialogVisible.value = false
  ElMessage.success('批量分类完成')
}
function batchOffShelf() {
  const ids = new Set(selectedRows.value.map((r) => r.id))
  persist(allGoods.value.map((g) => (ids.has(g.id) ? { ...g, status: '已下架' } : g)))
  ElMessage.success(`已下架 ${ids.size} 件商品`)
}
async function batchRemoveFromMall() {
  await ElMessageBox.confirm(`确认从店铺移除选中的 ${selectedRows.value.length} 件商品吗？（商品库中仍会保留）`, '移除确认', { type: 'warning' })
  const ids = new Set(selectedRows.value.map((r) => r.id))
  persist(allGoods.value.map((g) => (ids.has(g.id) ? { ...g, inMall: false } : g)))
  ElMessage.success('已从店铺移除')
}
</script>

<style scoped lang="scss">
.shop-info-card {
  border-radius: 6px;
}
.shop-info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.shop-meta {
  display: flex;
  align-items: center;
  gap: 12px;
}
.shop-avatar {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  background: linear-gradient(135deg, #e02e24, #ff6b57);
  color: #fff;
  font-size: 20px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}
.shop-name {
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
}
.shop-sub {
  margin-top: 4px;
  font-size: 13px;
  color: #6b7280;
}
.dot {
  margin: 0 6px;
}
.category-bar {
  width: 100%;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.bar-label {
  font-size: 13px;
  color: #374151;
}
.filter-row {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}
.goods-info-cell {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.goods-title {
  font-weight: 500;
  color: #111827;
}
.goods-prices {
  display: flex;
  align-items: center;
  gap: 8px;
}
.price-now {
  color: #e02e24;
  font-weight: 600;
}
.price-origin {
  color: #9ca3af;
  text-decoration: line-through;
  font-size: 12px;
}
.id-cell {
  display: flex;
  align-items: center;
  gap: 6px;
}
.qr-box {
  text-align: center;
  padding: 12px 0;
}
.qr-placeholder {
  width: 180px;
  height: 180px;
  margin: 0 auto 12px;
  border: 2px dashed #e02e24;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: #e02e24;
  background: #fff5f5;
}
.qr-tip {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
}
</style>