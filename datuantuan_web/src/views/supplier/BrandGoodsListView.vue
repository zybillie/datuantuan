<template>
  <div class="sup-gl-wrap">
    <div class="sup-gl-banner">
      <el-icon color="#3a7afe"><InfoFilled /></el-icon>
      <span>
        商品成功发布后（即进入在售中状态）可入驻供货商平台获得免费曝光！<span class="sup-red">大团团渠道所有订单必须严格保证【无痕发货】</span>
      </span>
    </div>

    <div v-if="loadError" class="sup-gl-card">
      <div class="sup-gl-error">加载失败：{{ loadError }}</div>
    </div>

    <div class="sup-gl-card">
      <div class="sup-gl-tabs">
        <button
          v-for="tab in statusTabs"
          :key="tab.key"
          type="button"
          class="sup-gl-tab"
          :class="{ active: activeStatus === tab.key }"
          @click="switchTab(tab.key)"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- 草稿箱（status=10）仅保留「商品名称」筛选 -->
      <div v-if="activeStatus === '10'" class="sup-gl-draft-filter">
        <div class="sup-filter-item" style="width: 300px">
          <label>商品名称</label>
          <el-input v-model="filters.goodsName" placeholder="请输入商品名称" clearable />
        </div>
        <div class="sup-filter-actions">
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </div>
      </div>

      <!-- 其他状态 Tab 完整 6 项筛选 -->
      <div v-else class="sup-gl-filters">
        <div class="sup-filter-row">
          <div class="sup-filter-item">
            <label>商品ID</label>
            <el-input v-model="filters.goodsId" placeholder="请输入商品ID，多个需空格依次输入" clearable />
          </div>
          <div class="sup-filter-item">
            <label>商品名称</label>
            <el-input v-model="filters.goodsName" placeholder="请输入商品名称" clearable />
          </div>
          <div class="sup-filter-item">
            <label>品牌名称</label>
            <el-input v-model="filters.brandName" placeholder="请输入品牌名称" clearable />
          </div>
          <div class="sup-filter-item">
            <label>商品编码</label>
            <el-input v-model="filters.goodsCode" placeholder="请输入商品编码" clearable />
          </div>
        </div>
        <div class="sup-filter-row">
          <div class="sup-filter-item">
            <label>商品分类</label>
            <el-select v-model="filters.categoryId" placeholder="全部" style="width: 100%">
              <el-option label="全部" value="" />
              <el-option
                v-for="cat in categories"
                :key="cat.category_id"
                :label="cat.category_name"
                :value="cat.category_id"
              />
            </el-select>
          </div>
          <div class="sup-filter-item">
            <label>商品类型</label>
            <el-select v-model="filters.goodsType" placeholder="全部" style="width: 100%">
              <el-option label="全部" value="all" />
              <el-option label="公开商品" value="public" />
              <el-option label="非公开商品" value="private" />
            </el-select>
          </div>
          <div class="sup-filter-actions">
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="handleReset">重置</el-button>
          </div>
        </div>
      </div>
    </div>

    <div class="sup-gl-card">
      <div class="sup-gl-toolbar">
        <div class="sup-gl-toolbar-left">
          <span class="sup-gl-count">
            <template v-if="activeStatus === '10'">共筛选{{ filteredDrafts.length }}个商品</template>
            <template v-else-if="activeStatus === '2'">已选0个/共筛选{{ liveGoods.length }}个商品</template>
            <template v-else>共筛选{{ liveGoods.length }}个商品</template>
          </span>
          <el-checkbox v-if="activeStatus === '2'" v-model="filters.nonSystemOffOnly">
            仅查看非系统下架商品
          </el-checkbox>
          <el-checkbox v-if="activeStatus !== '10'" v-model="filters.overpricedOnly">
            仅查看定价过高的商品
          </el-checkbox>
        </div>
        <div class="sup-gl-toolbar-right">
          <el-dropdown trigger="click" @command="handleImport">
            <el-button>
              导入商品 <el-icon class="el-icon--right"><ArrowDown /></el-icon>
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="group">从团购中导入</el-dropdown-item>
                <el-dropdown-item command="channel">从渠道商品中导入</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>

          <el-dropdown trigger="click" @command="handleBatchOp">
            <el-button class="sup-batch-btn">
              批量修改操作 <el-icon class="el-icon--right"><ArrowDown /></el-icon>
              <span class="sup-red-dot" />
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item v-for="op in batchOps" :key="op" :command="op">{{ op }}</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>

          <el-button type="primary" @click="openCategoryModal">+ 创建商品</el-button>
        </div>
      </div>

      <el-table
        :data="activeStatus === '10' ? filteredDrafts : liveGoods"
        border
        :empty-text="loadError ? '加载失败' : '暂无数据'"
        style="width: 100%"
        header-cell-class-name="sup-gl-th"
      >
        <el-table-column v-if="activeStatus === '1' || activeStatus === '2'" type="selection" width="42" />
        <el-table-column label="商品信息" min-width="230">
          <template #default="{ row }">
            <div class="sup-goods-cell">
              <img :src="row.goods_thumb_url" alt="" class="sup-goods-thumb" />
              <div class="sup-goods-meta">
                <div class="sup-goods-name">{{ row.goods_name }}</div>
                <div class="sup-goods-sub">ID：{{ row.draft_id }}</div>
                <div v-if="row.external_sku_id" class="sup-goods-sub">商品编码：{{ row.external_sku_id }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="status_text" label="状态" width="76" />
        <el-table-column prop="spec_text" label="规格" width="84" />
        <el-table-column label="采购价（元）" min-width="110">
          <template #default="{ row }">{{ row.purchase_price || '-' }}</template>
        </el-table-column>
        <el-table-column prop="retail_price" label="建议零售价（元）" min-width="148" />
        <el-table-column label="库存" min-width="126">
          <template #default="{ row }">
            <div>{{ row.total_quantity }}</div>
            <div class="sup-goods-sub">(已售{{ row.sold_quantity }}件，剩余可售{{ row.total_quantity }}件)</div>
          </template>
        </el-table-column>
        <el-table-column label="开启控价" width="86">
          <template #default>未开启</template>
        </el-table-column>
        <el-table-column label="帮卖佣金比例" min-width="112">
          <template #default>未设置</template>
        </el-table-column>
        <el-table-column label="所属品牌" width="86">
          <template #default>-</template>
        </el-table-column>
        <el-table-column label="分类" width="72">
          <template #default>-</template>
        </el-table-column>
        <el-table-column label="商品类型" width="86">
          <template #default="{ row }">{{ row.goods_type === 'public' ? '公开商品' : '非公开商品' }}</template>
        </el-table-column>
        <el-table-column label="操作" width="104" fixed="right">
          <template #default="{ row }">
            <div class="sup-op-links">
              <a
                href="javascript:;"
                class="sup-link"
                @click.prevent="router.push({ path: '/supplier/brand_goods/edit', query: { draft_id: row.draft_id } })"
              >编辑</a>
              <a
                href="javascript:;"
                class="sup-link"
                @click.prevent="deleteGoods(row)"
              >删除</a>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="sup-gl-footer">
        共有 {{ activeStatus === '10' ? filteredDrafts.length : liveGoods.length }} 条
      </div>
    </div>

    <!-- 请选择商品分类弹窗 -->
    <el-dialog v-model="catModalVisible" title="请选择商品分类" width="440px" align-center>
      <div class="sup-cat-sub">商品分类（可再次修改）</div>
      <div class="sup-cat-grid">
        <button
          v-for="cat in categories"
          :key="cat.category_id"
          type="button"
          class="sup-cat-chip"
          :class="{ selected: selectedCategoryId === cat.category_id }"
          @click="selectedCategoryId = cat.category_id"
        >
          {{ cat.category_name }}
        </button>
      </div>
      <template #footer>
        <div class="sup-cat-footer">
          <el-button type="primary" @click="confirmCategory">确认</el-button>
          <el-button @click="catModalVisible = false">取消</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 从团购中导入弹窗 -->
    <el-dialog v-model="importModalVisible" title="从团购中导入" width="680px" align-center>
      <div class="sup-imp-warn">
        <el-icon color="#fa8c16"><WarningFilled /></el-icon>
        <span>仅支持导入近6个月发布团购内的商品</span>
      </div>

      <div class="sup-imp-search">
        <el-input v-model="importSearch" placeholder="请输入商品名称" clearable>
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
          <template #append>
            <el-button @click="importAppliedSearch = importSearch">查询</el-button>
          </template>
        </el-input>
      </div>

      <el-table
        :data="filteredImportGoods"
        border
        :empty-text="importLoadError ? '暂不可用' : '暂无数据'"
        style="width: 100%"
        @selection-change="onImportSelectionChange"
      >
        <el-table-column type="selection" width="46" />
        <el-table-column label="商品信息" min-width="210">
          <template #default="{ row }">
            <div class="sup-goods-cell">
              <img :src="row.goods_cover" alt="" class="sup-goods-thumb" />
              <div class="sup-goods-meta">
                <div class="sup-goods-name">{{ row.goods_name }}</div>
                <div class="sup-imp-price">¥{{ row.price_in_yuan }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="goods_desc" label="描述" min-width="200" />
        <el-table-column prop="spec_label" label="规格" width="96" />
      </el-table>

      <div class="sup-gl-footer">共有 {{ filteredImportGoods.length }} 条</div>

      <template #footer>
        <div class="sup-cat-footer">
          <el-button type="primary" @click="confirmImportGoods">确认添加</el-button>
          <el-button @click="importModalVisible = false">取消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  BRAND_GOODS_COUNTS,
  GOODS_CATEGORY_LIST,
  type DraftGoodsItem,
  type GoodsCategorySpec,
  type ImportGoodsItem,
} from '@/api/supplier/trackAData'
import { fetchSupplierCategories, fetchSupplierGoodsPage, updateSupplierGoodsApi } from '@/api/dtt/realApi'
import { fenToYuanText } from '@/api/dtt/money'

const route = useRoute()
const router = useRouter()

const counts = reactive({ ...BRAND_GOODS_COUNTS })
const categories = ref<GoodsCategorySpec[]>(GOODS_CATEGORY_LIST)
const liveGoods = ref<any[]>([])
const loadError = ref('')

const statusTabs = computed(() => [
  { key: 'all', label: '全部(' + counts.count + ')' },
  { key: '1', label: '在售中(' + counts.on_sale_count + ')' },
  { key: '2', label: '已下架(' + counts.off_sale_count + ')' },
  { key: '4', label: '已驳回(' + counts.rejected_count + ')' },
  { key: '10', label: '草稿箱' },
])

const batchOps = [
  '批量修改库存',
  '批量修改价格',
  '批量设置控价控佣',
  '批量上架',
  '批量下架',
  '批量新增可见团长',
  '批量取消可见团长',
  '批量转为公开商品',
  '批量转为非公开商品',
]

const activeStatus = ref<string>((route.query.status as string) || 'all')

watch(
  () => route.query.status,
  (val) => {
    activeStatus.value = (val as string) || 'all'
  },
)

const filters = reactive({
  goodsId: '',
  goodsName: '',
  brandName: '',
  goodsCode: '',
  categoryId: '' as string | number,
  goodsType: 'all',
  overpricedOnly: false,
  nonSystemOffOnly: false,
})

const draftList = ref<DraftGoodsItem[]>([])
const importGoods = ref<ImportGoodsItem[]>([])
const importLoadError = ref('')
const appliedDraftKeyword = ref('')

const filteredDrafts = computed(() => {
  const kw = appliedDraftKeyword.value.trim()
  if (!kw) return draftList.value
  return draftList.value.filter((d) => d.goods_name.includes(kw))
})

const catModalVisible = ref(false)
const selectedCategoryId = ref<number>(
  categories.value.find((c) => c.category_name === '百货家清')?.category_id || categories.value[0]?.category_id || 1,
)

// 从团购中导入弹窗状态
const importModalVisible = ref(false)
const importSearch = ref('')
const importAppliedSearch = ref('')
const selectedImportRows = ref<ImportGoodsItem[]>([])

const filteredImportGoods = computed(() => {
  const kw = importAppliedSearch.value.trim()
  if (!kw) return importGoods.value
  return importGoods.value.filter((g) => g.goods_name.includes(kw))
})

function onImportSelectionChange(rows: ImportGoodsItem[]) {
  selectedImportRows.value = rows
}

function confirmImportGoods() {
  if (selectedImportRows.value.length === 0) {
    ElMessage.warning('请先勾选需要导入的商品')
    return
  }
  for (const item of selectedImportRows.value) {
    const exists = draftList.value.some((d) => d.goods_name === item.goods_name)
    if (!exists) {
      draftList.value.unshift({
          draft_id: `draft-${Date.now()}-${item.goods_id}`,
        goods_name: item.goods_name,
        goods_thumb_url: item.goods_cover,
        goods_desc: item.goods_desc,
        detail_gallery: [item.goods_cover],
        external_sku_id: item.external_sku_id,
        retail_price: item.price_in_yuan,
        total_quantity: item.quantity,
        sold_quantity: 0,
        status_text: '编辑中',
        spec_text: item.spec_label,
        goods_type: 'public',
      })
    }
  }
  importModalVisible.value = false
  ElMessage.success('已导入至草稿箱')
  switchTab('10')
}

function switchTab(key: string) {
  activeStatus.value = key
  router.replace({ path: '/supplier/brand_goods/list', query: key === 'all' ? {} : { status: key } })
  if (key !== '10') loadSupplierGoods()
}

onMounted(() => {
  loadSupplierGoods()
})

async function loadSupplierGoods() {
  loadError.value = ''
  try {
    const catRes = await fetchSupplierCategories()
    if (Array.isArray(catRes.category_list) && catRes.category_list.length) {
      categories.value = catRes.category_list
    }
    const auditStatus = activeStatus.value === '4' ? 3 : activeStatus.value === '1' ? 2 : undefined
    const page = await fetchSupplierGoodsPage({
      page: 1,
      pageSize: 100,
      keyword: filters.goodsName.trim() || undefined,
      categoryId: filters.categoryId || undefined,
      auditStatus,
    })
    let list = page.list || []
    if (activeStatus.value === '2') {
      list = list.filter((row: any) => {
        const shelf = row.shelf_status ?? row.sale_status ?? row.off_sale ?? row.status
        if (shelf === undefined || shelf === null || shelf === '') return false
        return Number(shelf) === 0 || shelf === 'off' || shelf === 'off_sale' || shelf === '已下架'
      })
    }
    liveGoods.value = list.map((row: any) => ({
      draft_id: String(row.id),
      goods_name: row.title,
      goods_thumb_url: row.cover_url,
      goods_desc: '',
      detail_gallery: row.cover_url ? [row.cover_url] : [],
      external_sku_id: '',
      retail_price: fenToYuanText(row.retail_price_fen),
      purchase_price: fenToYuanText(row.supply_price_fen),
      total_quantity: Number(row.stock || 0),
      sold_quantity: 0,
      status_text: Number(row.audit_status) === 2 ? '在售中' : Number(row.audit_status) === 3 ? '已驳回' : '待审核',
      spec_text: '默认规格',
      goods_type: 'public',
      raw: row,
    }))
    counts.count = activeStatus.value === 'all' ? Number(page.total || liveGoods.value.length) : counts.count
    if (activeStatus.value === 'all') counts.count = Number(page.total || liveGoods.value.length)
    counts.on_sale_count = (page.list || []).filter((g: any) => Number(g.audit_status) === 2).length
    counts.rejected_count = (page.list || []).filter((g: any) => Number(g.audit_status) === 3).length
    counts.off_sale_count = (page.list || []).filter((row: any) => {
      const shelf = row.shelf_status ?? row.sale_status ?? row.off_sale ?? row.status
      return Number(shelf) === 0 || shelf === 'off' || shelf === 'off_sale' || shelf === '已下架'
    }).length
    if (activeStatus.value !== 'all') {
      counts.count = Number(page.total || (page.list || []).length)
    }
  } catch (err: any) {
    liveGoods.value = []
    counts.count = 0
    counts.on_sale_count = 0
    counts.off_sale_count = 0
    counts.rejected_count = 0
    loadError.value = err?.message || '加载供应商商品失败'
    ElMessage.error(loadError.value)
  }
}

function handleSearch() {
  if (activeStatus.value === '10') {
    appliedDraftKeyword.value = filters.goodsName
    return
  }
  loadSupplierGoods()
}

function handleReset() {
  filters.goodsId = ''
  filters.goodsName = ''
  filters.brandName = ''
  filters.goodsCode = ''
  filters.categoryId = ''
  filters.goodsType = 'all'
  filters.overpricedOnly = false
  filters.nonSystemOffOnly = false
  appliedDraftKeyword.value = ''
  loadSupplierGoods()
}

async function handleImport(cmd: string) {
  if (cmd === 'group') {
    importModalVisible.value = true
    importLoadError.value = ''
    importGoods.value = []
    try {
      const { apiRequest } = await import('@/api/dtt/request')
      const result = await apiRequest<Record<string, any>>({
        url: '/api/supplier/goods/import-from-group',
        method: 'GET',
        params: { keyword: importAppliedSearch.value.trim() || undefined },
      })
      const list = Array.isArray(result?.list) ? result.list : Array.isArray(result) ? result : []
      importGoods.value = list.map((row: any) => ({
        goods_id: Number(row.goods_id || row.id),
        goods_name: String(row.goods_name || row.title || ''),
        goods_desc: String(row.goods_desc || row.description || ''),
        price: Number(row.price || 0),
        price_in_yuan: String(row.price_in_yuan || row.price || ''),
        goods_cover: String(row.goods_cover || row.cover_url || ''),
        quantity: Number(row.quantity || row.stock || 0),
        spec_label: String(row.spec_label || '默认规格'),
        external_sku_id: String(row.external_sku_id || ''),
      }))
    } catch (err: any) {
      importGoods.value = []
      importLoadError.value = err?.message || '从团购导入暂不可用'
      ElMessage.error(importLoadError.value)
    }
    return
  }
  ElMessage.error('从渠道商品中导入失败：渠道商品接口暂不可用')
}

function handleBatchOp(op: string) {
  ElMessage.warning('请先勾选需要执行「' + op + '」的商品')
}

function openCategoryModal() {
  catModalVisible.value = true
}

function confirmCategory() {
  const cat = categories.find((c) => c.category_id === selectedCategoryId.value) || categories[0]
  catModalVisible.value = false
  router.push({
    path: '/supplier/brand_goods/edit',
    query: {
      categoryId: String(cat.category_id),
      categoryName: cat.category_name,
    },
  })
}

function deleteGoods(row: { draft_id: string }) {
  ElMessageBox.confirm('确认删除该商品吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      if (activeStatus.value === '10') {
        draftList.value = draftList.value.filter((d) => d.draft_id !== row.draft_id)
        ElMessage.success('草稿已删除')
        return
      }
      try {
        const { apiRequest } = await import('@/api/dtt/request')
        await apiRequest({
          url: `/api/supplier/goods/${row.draft_id}`,
          method: 'DELETE',
        })
        ElMessage.success('商品已删除')
        await loadSupplierGoods()
      } catch (err: any) {
        ElMessage.error(err?.message || '删除商品失败')
      }
    })
    .catch(() => {})
}
</script>

<style scoped>
.sup-gl-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sup-gl-error {
  color: #e64a3b;
  font-size: 13px;
}

.sup-gl-banner {
  background: #f0f6ff;
  border: 1px solid #d2e4ff;
  border-radius: 4px;
  padding: 9px 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #333;
}

.sup-red {
  color: #e64a3b;
}

.sup-gl-card {
  background: #fff;
  border-radius: 4px;
  padding: 14px 20px 18px;
}

.sup-gl-tabs {
  display: flex;
  align-items: center;
  gap: 24px;
  border-bottom: 1px solid #eceef2;
  margin-bottom: 16px;
}

.sup-gl-tab {
  border: none;
  background: transparent;
  padding: 8px 2px;
  font-size: 13px;
  color: #555;
  cursor: pointer;
  position: relative;
}

.sup-gl-tab.active {
  color: #3a7afe;
  font-weight: 600;
}

.sup-gl-tab.active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: #3a7afe;
}

.sup-gl-draft-filter {
  display: flex;
  align-items: center;
  gap: 16px;
}

.sup-gl-filters {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sup-filter-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  align-items: center;
}

.sup-filter-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sup-filter-item label {
  width: 60px;
  text-align: right;
  font-size: 12px;
  color: #555;
  flex-shrink: 0;
}

.sup-filter-actions {
  display: flex;
  gap: 8px;
}

.sup-gl-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.sup-gl-toolbar-left {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 13px;
  color: #333;
}

.sup-gl-toolbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sup-batch-btn {
  position: relative;
}

.sup-red-dot {
  position: absolute;
  top: -3px;
  right: -3px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #e64a3b;
}

:deep(.sup-gl-th .cell) {
  white-space: nowrap;
}

.sup-goods-cell {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.sup-goods-thumb {
  width: 44px;
  height: 44px;
  border-radius: 4px;
  object-fit: cover;
  border: 1px solid #eceef2;
  flex-shrink: 0;
}

.sup-goods-meta {
  min-width: 0;
  line-height: 1.45;
}

.sup-goods-name {
  font-size: 13px;
  color: #222;
  font-weight: 500;
}

.sup-goods-sub {
  font-size: 11px;
  color: #888;
}

.sup-op-links {
  display: flex;
  gap: 10px;
}

.sup-link {
  color: #3a7afe;
  text-decoration: none;
  font-size: 12px;
}

.sup-link:hover {
  text-decoration: underline;
}

.sup-gl-footer {
  text-align: right;
  font-size: 12px;
  color: #666;
  margin-top: 12px;
}

.sup-cat-sub {
  font-size: 12px;
  color: #666;
  margin-bottom: 12px;
}

.sup-cat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.sup-cat-chip {
  height: 32px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background: #fff;
  color: #333;
  font-size: 12px;
  cursor: pointer;
}

.sup-cat-chip:hover {
  border-color: #3a7afe;
  color: #3a7afe;
}

.sup-cat-chip.selected {
  border-color: #3a7afe;
  background: #eef4ff;
  color: #3a7afe;
  font-weight: 600;
}

.sup-cat-footer {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.sup-imp-warn {
  background: #fff8eb;
  border: 1px solid #ffe4b5;
  border-radius: 4px;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #555;
  margin-bottom: 12px;
}

.sup-imp-search {
  margin-bottom: 12px;
}

.sup-imp-price {
  color: #e64a3b;
  font-size: 12px;
  margin-top: 2px;
}
</style>
