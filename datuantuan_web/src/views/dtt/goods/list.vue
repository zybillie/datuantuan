<template>
  <KttListPage
    ref="listRef"
    spec-key="goods_list"
    :filters="[]"
    :toolbar-buttons="[]"
    :columns="columns"
    :rows="filteredGoods"
    :selectable="true"
    @selection-change="(rows) => (selectedRows = rows as DttGoodsItem[])"
  >
    <template #header-sub>
      <span class="sub-count">您的商品库中已有 {{ allGoods.length }} 件商品</span>
    </template>

    <template #header-actions>
      <el-button type="primary" @click="openGoodsDialog()">+手动添加商品</el-button>
      <el-button @click="importDialogVisible = true">导入团购/店铺商品</el-button>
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
        <el-button link type="primary" @click="categoryDialogVisible = true">分类管理</el-button>
      </div>
      <div class="filter-row">
        <el-form-item label="价格区间：">
          <el-select v-model="priceRange" style="width: 140px">
            <el-option v-for="opt in priceRangeOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
          <template v-if="priceRange === '自定义'">
            <el-input-number v-model="minPrice" :min="0" :precision="2" :controls="false" placeholder="最低价" style="width: 100px; margin-left: 8px" />
            <span class="sep">~</span>
            <el-input-number v-model="maxPrice" :min="0" :precision="2" :controls="false" placeholder="最高价" style="width: 100px" />
          </template>
        </el-form-item>
        <el-form-item label="商品类型：">
          <el-select v-model="goodsType" style="width: 150px">
            <el-option label="全部商品" value="全部商品" />
            <el-option label="库存同步商品" value="库存同步商品" />
          </el-select>
        </el-form-item>
        <el-form-item label="搜索：">
          <el-input v-model="keyword" placeholder="商品名称 / 描述 / 商品ID" clearable style="width: 240px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="applyFilter">查询</el-button>
          <el-button @click="resetFilter">重置</el-button>
        </el-form-item>
      </div>
    </template>

    <template #cell-title="{ row }">
      <div class="goods-info-cell">
        <div class="goods-title">{{ row.title }}</div>
        <div class="goods-prices">
          <span class="price-now">¥{{ Number(row.price).toFixed(2) }}</span>
          <span class="price-origin">￥{{ Number(row.originalPrice).toFixed(2) }}</span>
          <el-tag v-if="row.inMall" size="small" type="success" effect="plain">已在店铺</el-tag>
        </div>
      </div>
    </template>

    <template #row-actions="{ row }">
      <el-button link type="primary" size="small" @click="openGoodsDialog(row)">修改</el-button>
      <el-button link type="primary" size="small" @click="duplicateGoods(row)">复制</el-button>
      <el-button link type="danger" size="small" @click="deleteGoods([row.id])">删除</el-button>
    </template>

    <template #footer-left>
      <el-button size="small" @click="listRef?.selectAll()">全选</el-button>
      <el-button size="small" @click="listRef?.clearSelection()">取消全选</el-button>
      <el-button size="small" :disabled="selectedRows.length === 0" @click="batchCatDialogVisible = true">批量分类</el-button>
      <el-button size="small" type="danger" plain :disabled="selectedRows.length === 0" @click="batchDelete">批量删除</el-button>
      <span class="selected-hint">已选 {{ selectedRows.length }} 件</span>
      <el-button size="small" type="primary" :disabled="selectedRows.length === 0" @click="goCreateGroup">去开团</el-button>
    </template>

    <template #dialogs>
      <!-- 新增/编辑商品弹窗 -->
      <el-dialog v-model="goodsDialogVisible" :title="editingId ? '修改商品' : '手动添加商品'" width="600px" destroy-on-close>
        <el-form ref="goodsFormRef" :model="goodsForm" :rules="goodsRules" label-width="100px">
          <el-form-item label="商品名称" prop="title">
            <el-input v-model="goodsForm.title" placeholder="请输入商品名称（商品标题组成：商品描述+规格）" />
          </el-form-item>
          <el-form-item label="商品简介" prop="description">
            <el-input v-model="goodsForm.description" type="textarea" :rows="3" placeholder="请输入商品简介" />
          </el-form-item>
          <el-form-item label="商品标签">
            <div style="display: flex; gap: 8px; width: 100%">
              <el-input v-model="goodsForm.tags" placeholder="添加标签会有效提升购买，请选择标签，最多两个" />
              <el-button @click="ElMessage.info('可直接在输入框填写最多两个标签，用逗号分隔')">新增标签</el-button>
            </div>
          </el-form-item>
          <el-form-item label="团购价(元)" prop="price">
            <el-input-number v-model="goodsForm.price" :min="0.01" :precision="2" style="width: 180px" />
          </el-form-item>
          <el-form-item label="划线价(元)" prop="originalPrice">
            <el-input-number v-model="goodsForm.originalPrice" :min="0.01" :precision="2" style="width: 180px" />
          </el-form-item>
          <el-form-item label="商品规格" prop="spec">
            <el-input v-model="goodsForm.spec" placeholder="例如：5斤装 / 24包整箱" />
          </el-form-item>
          <el-form-item label="商品分类" prop="category">
            <el-select v-model="goodsForm.category" style="width: 220px">
              <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
            </el-select>
          </el-form-item>
          <el-form-item label="库存数量" prop="stock">
            <el-input-number v-model="goodsForm.stock" :min="0" :step="10" placeholder="库存不填默认不限" style="width: 200px" />
          </el-form-item>
          <el-form-item label="商品成本(元)">
            <el-input v-model="goodsForm.costPrice" placeholder="用于利润核算，仅团长可见" style="width: 240px" />
          </el-form-item>
          <el-form-item label="商品编码">
            <el-input v-model="goodsForm.skuCode" placeholder="分配给每个商品的唯一编码" style="width: 240px" />
          </el-form-item>
          <el-form-item label="同步至店铺">
            <el-switch v-model="goodsForm.inMall" active-text="同步上架到我的店铺" />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="goodsDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveGoods">确认</el-button>
        </template>
      </el-dialog>

      <!-- 分类管理弹窗 -->
      <el-dialog v-model="categoryDialogVisible" title="商品分类管理" width="460px">
        <div class="cat-add-row">
          <el-input v-model="newCategoryName" placeholder="输入新分类名称" @keyup.enter="addCategory" />
          <el-button type="primary" @click="addCategory">添加分类</el-button>
        </div>
        <el-table :data="categories.map((name) => ({ name }))" size="small" border style="margin-top: 12px">
          <el-table-column prop="name" label="分类名称" />
          <el-table-column label="操作" width="100" align="center">
            <template #default="{ row }">
              <el-button link type="danger" size="small" :disabled="row.name === '未分类'" @click="removeCategory(row.name)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-dialog>

      <!-- 批量分类弹窗 -->
      <el-dialog v-model="batchCatDialogVisible" title="批量移动分类" width="400px">
        <el-form label-width="90px">
          <el-form-item label="目标分类">
            <el-select v-model="batchTargetCategory" style="width: 220px">
              <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
            </el-select>
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="batchCatDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="confirmBatchCategory">确定</el-button>
        </template>
      </el-dialog>

      <!-- 导入团购/店铺商品弹窗 -->
      <el-dialog v-model="importDialogVisible" title="导入团购/店铺商品" width="480px">
        <el-alert type="info" :closable="false" title="当前示例店铺商品已同步至商品库，可点击下方按钮模拟从历史团购导入 1 条示范商品。" />
        <template #footer>
          <el-button @click="importDialogVisible = false">关闭</el-button>
          <el-button type="primary" @click="mockImportFromGroup">导入示范商品</el-button>
        </template>
      </el-dialog>
    </template>
  </KttListPage>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox, type FormInstance } from 'element-plus'
import KttListPage from '@/components/dtt/KttListPage.vue'
import type { KttColumnSpec } from '@/types/kttSpec'
import {
  getCategories,
  getGoodsList,
  setCategories,
  setGoodsList,
  type DttGoodsItem
} from '@/api/dtt/coreData'

const route = useRoute()
const router = useRouter()
const listRef = ref<InstanceType<typeof KttListPage>>()

const allGoods = ref<DttGoodsItem[]>(getGoodsList())
const categories = ref<string[]>(getCategories())
const selectedRows = ref<DttGoodsItem[]>([])

const activeCategory = ref('全部')
const priceRangeOptions = ['全部', '0~5元', '5~20元', '20~100元', '100~500元', '大于500元', '自定义']
const priceRange = ref('全部')
const goodsType = ref('全部商品')
const minPrice = ref<number | undefined>(undefined)
const maxPrice = ref<number | undefined>(undefined)
const keyword = ref('')
const applied = reactive({
  priceRange: '全部',
  goodsType: '全部商品',
  minPrice: undefined as number | undefined,
  maxPrice: undefined as number | undefined,
  keyword: ''
})

const columns: KttColumnSpec[] = [
  { prop: 'title', label: '商品信息', minWidth: 240 },
  { prop: 'description', label: '描述', minWidth: 260 },
  { prop: 'spec', label: '规格', width: 130 },
  { prop: 'category', label: '分类', width: 110 },
  { prop: 'stock', label: '库存', width: 90, align: 'center' },
  { prop: '_actions', label: '操作', fixed: 'right', minWidth: 150 }
]

const filteredGoods = computed(() => {
  return allGoods.value.filter((item) => {
    if (activeCategory.value !== '全部' && item.category !== activeCategory.value) return false
    if (applied.priceRange === '0~5元' && !(item.price >= 0 && item.price <= 5)) return false
    if (applied.priceRange === '5~20元' && !(item.price > 5 && item.price <= 20)) return false
    if (applied.priceRange === '20~100元' && !(item.price > 20 && item.price <= 100)) return false
    if (applied.priceRange === '100~500元' && !(item.price > 100 && item.price <= 500)) return false
    if (applied.priceRange === '大于500元' && !(item.price > 500)) return false
    if (applied.priceRange === '自定义') {
      if (applied.minPrice !== undefined && item.price < applied.minPrice) return false
      if (applied.maxPrice !== undefined && item.price > applied.maxPrice) return false
    }
    if (applied.goodsType === '库存同步商品' && !item.inMall) return false
    if (applied.keyword) {
      const q = applied.keyword.toLowerCase()
      const hit = item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q) || item.goodsId.includes(q)
      if (!hit) return false
    }
    return true
  })
})

function applyFilter() {
  applied.priceRange = priceRange.value
  applied.goodsType = goodsType.value
  applied.minPrice = minPrice.value
  applied.maxPrice = maxPrice.value
  applied.keyword = keyword.value.trim()
}

function resetFilter() {
  activeCategory.value = '全部'
  priceRange.value = '全部'
  goodsType.value = '全部商品'
  minPrice.value = undefined
  maxPrice.value = undefined
  keyword.value = ''
  applyFilter()
}

// Add/Edit dialog
const goodsDialogVisible = ref(false)
const editingId = ref<string | null>(null)
const goodsFormRef = ref<FormInstance>()
const goodsForm = reactive({
  title: '',
  description: '',
  price: 29.9,
  originalPrice: 39.9,
  spec: '标准装',
  category: '时令鲜果',
  stock: 100,
  tags: '',
  costPrice: '',
  skuCode: '',
  inMall: true
})
const goodsRules = {
  title: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  price: [{ required: true, message: '请输入团购价', trigger: 'change' }]
}

function openGoodsDialog(row?: DttGoodsItem) {
  if (row) {
    editingId.value = row.id
    Object.assign(goodsForm, {
      title: row.title,
      description: row.description,
      price: row.price,
      originalPrice: row.originalPrice,
      spec: row.spec,
      category: row.category,
      stock: row.stock,
      inMall: row.inMall
    })
  } else {
    editingId.value = null
    Object.assign(goodsForm, {
      title: '',
      description: '',
      price: 29.9,
      originalPrice: 39.9,
      spec: '标准装',
      category: categories.value[0] || '未分类',
      stock: 100,
      inMall: true
    })
  }
  goodsDialogVisible.value = true
}

async function saveGoods() {
  const valid = await goodsFormRef.value?.validate().catch(() => false)
  if (!valid) return
  const now = new Date().toISOString().slice(0, 19).replace('T', ' ')
  if (editingId.value) {
    allGoods.value = allGoods.value.map((g) =>
      g.id === editingId.value ? { ...g, ...goodsForm, updatedAt: now } : g
    )
    ElMessage.success('商品修改成功')
  } else {
    const newItem: DttGoodsItem = {
      id: `g_${Date.now()}`,
      goodsId: String(1045388000000 + Math.floor(Math.random() * 900000)),
      ...goodsForm,
      status: '销售中',
      isTop: false,
      seckillPrice: null,
      updatedAt: now
    }
    allGoods.value = [newItem, ...allGoods.value]
    ElMessage.success('商品添加成功')
  }
  setGoodsList(allGoods.value)
  goodsDialogVisible.value = false
}

function duplicateGoods(row: DttGoodsItem) {
  const copy: DttGoodsItem = {
    ...row,
    id: `g_${Date.now()}`,
    goodsId: String(1045388000000 + Math.floor(Math.random() * 900000)),
    title: `${row.title}（副本）`,
    updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' ')
  }
  allGoods.value = [copy, ...allGoods.value]
  setGoodsList(allGoods.value)
  ElMessage.success('已复制商品')
}

async function deleteGoods(ids: string[]) {
  await ElMessageBox.confirm(`确认删除选中的 ${ids.length} 件商品吗？`, '删除确认', { type: 'warning' })
  allGoods.value = allGoods.value.filter((g) => !ids.includes(g.id))
  setGoodsList(allGoods.value)
  ElMessage.success('已删除')
}

function batchDelete() {
  if (!selectedRows.value.length) return
  deleteGoods(selectedRows.value.map((r) => r.id))
}

// Category manager
const categoryDialogVisible = ref(false)
const newCategoryName = ref('')
function addCategory() {
  const name = newCategoryName.value.trim()
  if (!name) return
  if (categories.value.includes(name)) {
    ElMessage.warning('分类已存在')
    return
  }
  categories.value = [...categories.value, name]
  setCategories(categories.value)
  newCategoryName.value = ''
  ElMessage.success('已添加分类')
}
function removeCategory(name: string) {
  categories.value = categories.value.filter((c) => c !== name)
  setCategories(categories.value)
  allGoods.value = allGoods.value.map((g) => (g.category === name ? { ...g, category: '未分类' } : g))
  setGoodsList(allGoods.value)
  if (activeCategory.value === name) activeCategory.value = '全部'
  ElMessage.success('已删除分类，原商品归入未分类')
}

// Batch category
const batchCatDialogVisible = ref(false)
const batchTargetCategory = ref(categories.value[0] || '未分类')
function confirmBatchCategory() {
  const ids = new Set(selectedRows.value.map((r) => r.id))
  allGoods.value = allGoods.value.map((g) => (ids.has(g.id) ? { ...g, category: batchTargetCategory.value } : g))
  setGoodsList(allGoods.value)
  batchCatDialogVisible.value = false
  ElMessage.success(`已将 ${ids.size} 件商品移动至「${batchTargetCategory.value}」`)
}

// Import mock
const importDialogVisible = ref(false)
function mockImportFromGroup() {
  const item: DttGoodsItem = {
    id: `g_${Date.now()}`,
    goodsId: String(1045389000000 + Math.floor(Math.random() * 90000)),
    title: '赣南脐橙 产地现摘果园直发 10斤家庭装',
    description: '江西赣州核心产区直发，果肉脆嫩化渣，酸甜适口，坏果包赔。',
    price: 39.9,
    originalPrice: 56.0,
    spec: '10斤家庭装',
    category: '时令鲜果',
    stock: 160,
    status: '销售中',
    inMall: false,
    updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' ')
  }
  allGoods.value = [item, ...allGoods.value]
  setGoodsList(allGoods.value)
  importDialogVisible.value = false
  ElMessage.success('已导入 1 件商品到商品库')
}

function goCreateGroup() {
  const ids = selectedRows.value.map((r) => r.goodsId).join(',')
  router.push({ path: '/groups', query: { createWithGoods: ids } })
}

onMounted(() => {
  const editGoodsId = String(route.query.editGoodsId || '')
  if (editGoodsId) {
    const target = allGoods.value.find((g) => g.goodsId === editGoodsId)
    if (target) openGoodsDialog(target)
  }
})
</script>

<style scoped lang="scss">
.sub-count {
  font-size: 13px;
  color: #6b7280;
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
.sep {
  margin: 0 6px;
  color: #9ca3af;
}
.goods-info-cell {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.goods-title {
  font-weight: 500;
  color: #111827;
  line-height: 1.4;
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
.selected-hint {
  font-size: 13px;
  color: #6b7280;
}
.cat-add-row {
  display: flex;
  gap: 8px;
}
</style>