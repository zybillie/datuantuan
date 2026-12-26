<template>
  <!-- 二级页：添加/修改商品 -->
  <div v-if="viewMode === 'editGoods'" class="subpage-wrap">
    <div class="ktt-alert-warn">
      <el-icon><WarningFilled /></el-icon>
      <span>温馨提示：修改商品库信息不会同步和影响线上已开团的商品的信息详情。</span>
    </div>

    <div class="ktt-card subpage-card">
      <div class="subpage-section-title">基本信息</div>
      <el-form :model="goodsForm" label-width="100px" class="subpage-form">
        <el-form-item label="商品名称" required>
          <el-input
            v-model="goodsForm.title"
            maxlength="120"
            show-word-limit
            placeholder="请输入商品名称（商品标题组成：商品描述+规格）"
          />
        </el-form-item>
        <el-form-item label="商品品类" required>
          <div>
            <div class="inline-row">
              <el-tag v-if="goodsForm.goodsCategoryPath" type="info" style="margin-right: 8px">{{ goodsForm.goodsCategoryPath }}</el-tag>
              <el-button @click="categoryPickerVisible = true">{{ goodsForm.goodsCategoryPath ? '修改商品品类' : '添加商品品类' }}</el-button>
            </div>
            <div class="field-hint" style="margin-top: 6px">请根据添加商品正确选择商品品类，更符合商品规则，降低违规风险</div>
          </div>
        </el-form-item>
        <el-form-item label="商品描述">
          <el-input v-model="goodsForm.description" type="textarea" :rows="4" placeholder="请输入商品简介" />
        </el-form-item>
        <el-form-item label="商品图片" required>
          <div>
            <div class="upload-preview-row">
              <div v-for="(img, idx) in goodsForm.images" :key="img + '-' + idx" class="upload-tile upload-preview">
                <img :src="img" alt="商品图" />
                <button type="button" class="upload-preview-del" @click.stop="removeGoodsImage(idx)">×</button>
                <label class="upload-preview-replace">
                  <input type="file" accept=".jpg,.jpeg,.png,.webp" hidden @change="(e) => onGoodsImageSelect(e, idx)" />
                </label>
              </div>
              <label v-if="goodsForm.images.length < 9" class="upload-tile">
                <input type="file" accept=".jpg,.jpeg,.png,.webp" multiple hidden @change="onGoodsImageSelect" />
                +添加图片
              </label>
            </div>
            <div class="field-hint" style="margin-top: 6px">建议尺寸：750X750像素，开团默认显示第一张图片，最多可添加9张，拖拽可调整顺序</div>
          </div>
        </el-form-item>
        <el-form-item label="商品视频">
          <div class="upload-tile upload-tile-video" @click="ElMessage.info('演示模式暂不上传视频')">添加视频</div>
        </el-form-item>
        <el-form-item label="商品分类">
          <el-select v-model="goodsForm.category" style="width: 240px">
            <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
          </el-select>
        </el-form-item>
        <el-form-item label="商品标签">
          <div class="inline-row">
            <el-input
              v-model="goodsForm.tagText"
              placeholder="添加标签会有效提升购买，请选择标签，最多两个"
              style="width: 360px"
            />
            <el-button link type="primary" @click="ElMessage.info('最多可选择两个商品标签')">新增标签</el-button>
          </div>
        </el-form-item>
        <el-form-item label="商品价格" required>
          <el-input v-model="goodsForm.price" placeholder="0.00" style="width: 220px" />
        </el-form-item>
        <el-form-item label="划线价">
          <el-input v-model="goodsForm.originalPrice" placeholder="0.00" style="width: 220px" />
        </el-form-item>
        <el-form-item label="商品库存">
          <el-input v-model="goodsForm.stock" placeholder="库存不填默认不限" style="width: 220px" />
        </el-form-item>
        <el-form-item label="成本价">
          <el-input v-model="goodsForm.costPrice" placeholder="用于利润核算，仅团长可见" style="width: 240px" />
        </el-form-item>
        <el-form-item label="商品编码">
          <el-input v-model="goodsForm.goodsCode" placeholder="分配给每个商品的唯一编码" style="width: 320px" />
        </el-form-item>
      </el-form>
    </div>

    <div class="subpage-footer">
      <el-button type="primary" @click="saveGoods">确认</el-button>
      <el-button @click="viewMode = 'list'">取消</el-button>
    </div>
  </div>

  <!-- 主列表视图：/goods_list -->
  <div v-else class="goods-page">
    <el-alert v-if="loadError" type="error" :closable="false" show-icon :title="loadError" style="margin-bottom: 12px" />
    <div class="ktt-card">
      <!-- 顶部标题栏 -->
      <div class="card-top-bar">
        <div class="goods-count-title">
          您的商品库中已有 <span class="count-highlight">{{ allGoods.length }}</span> 件商品
        </div>
        <div class="card-top-actions">
          <el-button type="primary" plain @click="openGoodsEditor()">+手动添加商品</el-button>
          <el-button type="primary" @click="importDialogVisible = true">导入团购/店铺商品</el-button>
        </div>
      </div>

      <!-- 筛选行 1：商品分类 -->
      <div class="category-filter-row">
        <div class="category-left">
          <span class="filter-label">商品分类：</span>
          <button
            type="button"
            class="cat-pill"
            :class="{ active: activeCategory === '全部' }"
            @click="activeCategory = '全部'"
          >
            全部
          </button>
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="cat-pill"
            :class="{ active: activeCategory === cat }"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
        <button type="button" class="cat-manage-btn" @click="openCategoryManage">
          <el-icon><Setting /></el-icon>
          <span>分类管理</span>
        </button>
      </div>

      <!-- 筛选行 2：价格区间 + 搜索 + 全部商品下拉 + 查询 + 重置（严格对齐原站顺序） -->
      <div class="query-filter-row">
        <div class="filter-item">
          <span class="filter-label">价格区间：</span>
          <el-select v-model="priceRange" style="width: 170px">
            <el-option v-for="opt in priceRangeOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
          <template v-if="priceRange === '自定义'">
            <el-input-number v-model="minPrice" :min="0" :precision="2" :controls="false" placeholder="最低价" style="width: 96px" />
            <span class="sep">~</span>
            <el-input-number v-model="maxPrice" :min="0" :precision="2" :controls="false" placeholder="最高价" style="width: 96px" />
          
</template>
        </div>
        <div class="filter-item">
          <span class="filter-label">搜索：</span>
          <el-input v-model="keyword" placeholder="请输入商品名称" clearable style="width: 190px" @keyup.enter="applyFilter" />
          <el-select v-model="goodsType" style="width: 130px">
            <el-option label="全部商品" value="全部商品" />
            <el-option label="库存同步商品" value="库存同步商品" />
          </el-select>
        </div>
        <div class="filter-btns">
          <el-button type="primary" @click="applyFilter">查询</el-button>
          <el-button @click="resetFilter">重置</el-button>
        </div>
      </div>

      <!-- 商品表格 -->
      <el-table
        ref="tableRef"
        :data="pagedGoods"
        border
        class="ktt-table"
        :empty-text="loadError || '暂无数据'"
        @selection-change="(rows: DttGoodsItem[]) => (selectedRows = rows)"
      >
        <el-table-column type="selection" width="44" align="center" />
        <el-table-column label="商品信息" min-width="280">
          <template #default="{ row }">
            <div class="goods-info-cell">
              <img :src="row.image || getGoodsThumb(row.goodsId, row.title)" :alt="row.title" class="goods-thumb" />
              <div class="goods-info-text">
                <div class="goods-title">{{ row.title }}</div>
                <div class="goods-prices">
                  <span class="price-now">¥{{ row.price }}</span>
                  <span class="price-origin">￥{{ row.originalPrice }}</span>
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述" min-width="270">
          <template #default="{ row }">
            <div class="desc-clamp">{{ row.description }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="spec" label="规格" width="120" />
        <el-table-column prop="category" label="分类" width="110" align="center" />
        <el-table-column prop="stock" label="库存" width="90" align="center" />
        <el-table-column label="操作" width="90" align="center">
          <template #default="{ row }">
            <div class="row-actions-vertical">
              <button type="button" class="link-btn" @click="openGoodsEditor(row)">修改</button>
              <button type="button" class="link-btn" @click="duplicateGoods(row)">复制</button>
              <button type="button" class="link-btn" @click="deleteGoods([row.id])">删除</button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="ktt-pagination">
        <span>共有 {{ filteredGoods.length }} 条</span>
        <span class="page-size-wrap">
          每页
          <el-select v-model="pageSize" size="small" style="width: 68px" @change="page = 1">
            <el-option :value="10" label="10" />
            <el-option :value="20" label="20" />
            <el-option :value="50" label="50" />
          </el-select>
          条
        </span>
      </div>
    </div>

    <!-- 底部操作栏（严格对齐原站） -->
    <div class="bottom-action-bar">
      <div class="bottom-left">
        <el-button type="primary" @click="selectAllRows">全选</el-button>
        <el-button @click="clearSelection">取消全选</el-button>
        <el-button @click="handleBatchCategory">批量分类</el-button>
        <el-button @click="handleBatchDelete">批量删除</el-button>
      </div>
      <div class="bottom-right">
        <span class="selected-text">已选 <strong class="count-highlight">{{ selectedRows.length }}</strong> 件</span>
        <el-button type="primary" class="go-group-btn" @click="handleGoGroup">去开团</el-button>
      </div>
    </div>

    <!-- 从团购/店铺导入商品弹窗（严格对齐 goods_list__2） -->
    <el-dialog v-model="importDialogVisible" title="从团购/店铺导入商品" width="760px">
      <div class="ktt-alert-warn">
        <el-icon><WarningFilled /></el-icon>
        <span>仅支持导入近6个月发布团购内的商品，已导入的商品不支持再次导入</span>
      </div>

      <div class="import-search-box">
        <el-input v-model="importKeyword" placeholder="请输入商品名称" clearable>
          <template #append>
            <el-button @click="ElMessage.info('已刷新近6个月可导入团购商品')">搜索</el-button>
          </template>
        </el-input>
      </div>

      <el-table :data="importRows" border empty-text="暂无数据">
        <el-table-column type="selection" width="44" align="center" />
        <el-table-column prop="title" label="商品信息" min-width="200" />
        <el-table-column prop="description" label="描述" min-width="180" />
        <el-table-column prop="spec" label="规格" width="100" />
        <el-table-column prop="stock" label="库存" width="80" align="center" />
      </el-table>

      <div class="import-total-line">共有 {{ importRows.length }} 条</div>

      <template #footer>
        <div class="import-modal-footer">
          <div class="import-target-cat">
            <span>将选中的商品添加到</span>
            <el-select v-model="importTargetCategory" style="width: 150px">
              <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
            </el-select>
            <span>分类下</span>
          </div>
          <div class="import-modal-btns">
            <el-button type="primary" @click="confirmImportFromGroup">确认添加</el-button>
            <el-button @click="importDialogVisible = false">取消</el-button>
          </div>
        </div>
      </template>
    </el-dialog>

    <!-- 分类管理弹窗 -->
    <el-dialog v-model="categoryDialogVisible" title="分类管理" width="520px">
      <div class="ktt-alert-warn">
        <el-icon><WarningFilled /></el-icon>
        <span>商品分类可以进行拖动排序</span>
      </div>
      <div class="cat-manage-list">
        <div v-for="(cat, idx) in editableCategories" :key="idx" class="cat-manage-row">
          <template v-if="editingCatIndex === idx">
            <el-input v-model="editingCatValue" size="small" style="width: 220px" @keyup.enter="saveCatEdit(idx)" />
            <button type="button" class="link-btn" @click="saveCatEdit(idx)">保存</button>
          </template>
          <template v-else>
            <span>{{ cat }}</span>
            <button type="button" class="link-btn" @click="startCatEdit(idx, cat)">编辑</button>
          </template>
        </div>
      </div>
      <template #footer>
        <el-button type="primary" @click="confirmCategoryManage">确认</el-button>
        <el-button @click="categoryDialogVisible = false">取消</el-button>
      </template>
    </el-dialog>

    <!-- 批量分类弹窗 -->
    <el-dialog v-model="batchCatDialogVisible" title="批量分类" width="400px">
      <el-form label-width="84px">
        <el-form-item label="目标分类">
          <el-select v-model="batchTargetCat" style="width: 100%">
            <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="primary" @click="confirmBatchCategory">确认</el-button>
        <el-button @click="batchCatDialogVisible = false">取消</el-button>
      </template>
    </el-dialog>
  </div>
  <GoodsCategoryPickerModal v-model="categoryPickerVisible" @select="onSelectGoodsCategory" />
</template>

<script setup lang="ts">
import GoodsCategoryPickerModal from '@/components/dtt/GoodsCategoryPickerModal.vue'
import type { GoodsCategorySelection } from '@/data/goodsCategories'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Setting, WarningFilled } from '@element-plus/icons-vue'
import {
  getCategories,
  getCategoryRecords,
  getGoodsList,
  getGoodsThumb,
  loadCategories,
  loadGoodsList,
  saveGoodsRemote,
  deleteGoodsRemote,
  loadGoodsDetail,
  renameLibraryCategoryRemote,
  updateGoodsLibraryCategoryRemote,
  type DttGoodsItem
} from '@/api/dtt/coreData'
import { uploadImageFile } from '@/api/dtt/realApi'

const route = useRoute()
const router = useRouter()
const viewMode = ref<'list' | 'editGoods'>('list')
const allGoods = ref<DttGoodsItem[]>(getGoodsList())
const categories = ref<string[]>(getCategories())
const categoryRecords = ref(getCategoryRecords())
const loadError = ref('')
const activeCategory = ref('全部')

const priceRangeOptions = ['全部', '0~5元', '5~20元', '20~100元', '100~500元', '大于500元', '自定义']
const priceRange = ref('全部')
const minPrice = ref<number | undefined>(undefined)
const maxPrice = ref<number | undefined>(undefined)
const keyword = ref('')
const goodsType = ref('全部商品')

const applied = reactive({
  priceRange: '全部',
  minPrice: undefined as number | undefined,
  maxPrice: undefined as number | undefined,
  keyword: '',
  goodsType: '全部商品'
})

const page = ref(1)
const pageSize = ref(10)
const selectedRows = ref<DttGoodsItem[]>([])
const tableRef = ref<any>(null)

function matchPrice(price: number): boolean {
  switch (applied.priceRange) {
    case '0~5元':
      return price >= 0 && price <= 5
    case '5~20元':
      return price > 5 && price <= 20
    case '20~100元':
      return price > 20 && price <= 100
    case '100~500元':
      return price > 100 && price <= 500
    case '大于500元':
      return price > 500
    case '自定义': {
      const okMin = applied.minPrice == null || price >= applied.minPrice
      const okMax = applied.maxPrice == null || price <= applied.maxPrice
      return okMin && okMax
    }
    default:
      return true
  }
}

const filteredGoods = computed(() => {
  return allGoods.value.filter(g => {
    if (activeCategory.value !== '全部' && g.category !== activeCategory.value) return false
    if (!matchPrice(Number(g.price))) return false
    if (applied.goodsType === '库存同步商品' && !g.inMall) return false
    if (applied.keyword && !g.title.includes(applied.keyword)) return false
    return true
  })
})

const pagedGoods = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredGoods.value.slice(start, start + pageSize.value)
})

function applyFilter() {
  applied.priceRange = priceRange.value
  applied.minPrice = minPrice.value
  applied.maxPrice = maxPrice.value
  applied.keyword = keyword.value.trim()
  applied.goodsType = goodsType.value
  page.value = 1
}

function resetFilter() {
  activeCategory.value = '全部'
  priceRange.value = '全部'
  minPrice.value = undefined
  maxPrice.value = undefined
  keyword.value = ''
  goodsType.value = '全部商品'
  applyFilter()
}

async function reloadGoods(): Promise<boolean> {
  try {
    categories.value = await loadCategories()
    categoryRecords.value = getCategoryRecords()
    allGoods.value = await loadGoodsList()
    loadError.value = ''
    return true
  } catch (err: any) {
    allGoods.value = []
    categories.value = []
    categoryRecords.value = []
    loadError.value = err?.message || '加载商品库失败'
    ElMessage.error(loadError.value)
    return false
  }
}

function selectAllRows() {
  pagedGoods.value.forEach(row => tableRef.value?.toggleRowSelection(row, true))
}

function clearSelection() {
  tableRef.value?.clearSelection()
}

// 底部批量按钮（未选时严格按原站提示文案）
const batchCatDialogVisible = ref(false)
const batchTargetCat = ref('未分类')

function handleBatchCategory() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择商品')
    return
  }
  batchCatDialogVisible.value = true
}

async function confirmBatchCategory() {
  const target = categoryRecords.value.find((item) => item.name === batchTargetCat.value)
  if (!target) {
    ElMessage.error('未找到目标分类，批量分类失败')
    return
  }
  try {
    for (const row of selectedRows.value) {
      await updateGoodsLibraryCategoryRemote(row.id, target.id)
    }
    batchCatDialogVisible.value = false
    const refreshed = await reloadGoods()
    if (!refreshed) {
      ElMessage.error('批量分类已提交，但刷新商品列表失败')
      return
    }
    ElMessage.success('批量分类成功')
  } catch (err: any) {
    await reloadGoods()
    ElMessage.error(err?.message || '批量分类失败')
  }
}

function handleBatchDelete() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择要删除的商品')
    return
  }
  deleteGoods(selectedRows.value.map(r => r.id))
}

function handleGoGroup() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择商品')
    return
  }
  ElMessage.success(`已携带 ${selectedRows.value.length} 件商品前往开团`)
  router.push('/groups')
}

async function duplicateGoods(row: DttGoodsItem) {
  try {
    await saveGoodsRemote({
      title: `${row.title}（副本）`,
      description: row.description,
      category: row.category,
      price: row.price,
      originalPrice: row.originalPrice,
      stock: row.stock,
      status: '销售中',
      image: row.image,
      images: row.images || (row.image ? [row.image] : [])
    })
    const refreshed = await reloadGoods()
    if (!refreshed) {
      ElMessage.error('商品已复制，但刷新商品列表失败')
      return
    }
    ElMessage.success('已复制商品')
  } catch (err: any) {
    ElMessage.error(err?.message || '复制商品失败')
  }
}

function deleteGoods(ids: string[]) {
  ElMessageBox.confirm(`确定删除选中的 ${ids.length} 件商品吗？`, '提示', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(async () => {
      try {
        await deleteGoodsRemote(ids)
        const refreshed = await reloadGoods()
        if (!refreshed) {
          ElMessage.error('商品已删除，但刷新商品列表失败')
          return
        }
        ElMessage.success('删除成功')
      } catch (err: any) {
        ElMessage.error(err?.message || '删除失败')
      }
    })
    .catch(() => {})
}

// 添加/修改商品二级页
const editingId = ref<string | null>(null)
const categoryPickerVisible = ref(false)
const goodsForm = reactive({
  title: '',
  goodsCategoryId: null as number | null,
  goodsCategoryPath: '',
  description: '',
  category: '未分类',
  tagText: '',
  price: '',
  originalPrice: '',
  stock: '',
  costPrice: '',
  goodsCode: '',
  images: [] as string[]
})

function onSelectGoodsCategory(sel: GoodsCategorySelection) {
  goodsForm.goodsCategoryId = sel.id
  goodsForm.goodsCategoryPath = sel.pathLabel
  ElMessage.success(`已选择商品品类：${sel.pathLabel}`)
}

async function openGoodsEditor(row?: DttGoodsItem) {
  if (row) {
    editingId.value = row.id
    let detail = row
    try {
      const remote = await loadGoodsDetail(row.id)
      if (remote) detail = remote
    } catch {
      detail = row
    }
    goodsForm.title = detail.title
    goodsForm.description = detail.description
    goodsForm.category = detail.category
    goodsForm.goodsCategoryPath = detail.category && detail.category !== '未分类' ? detail.category : ''
    goodsForm.tagText = (detail.tags || []).join(' ')
    goodsForm.price = String(detail.price)
    goodsForm.originalPrice = String(detail.originalPrice)
    goodsForm.stock = String(detail.stock)
    goodsForm.costPrice = detail.costPrice != null ? String(detail.costPrice) : ''
    goodsForm.goodsCode = detail.goodsCode || ''
    goodsForm.images = [...(detail.images || (detail.image ? [detail.image] : []))]
  } else {
    editingId.value = null
    goodsForm.title = ''
    goodsForm.description = ''
    goodsForm.category = '未分类'
    goodsForm.goodsCategoryPath = ''
    goodsForm.goodsCategoryId = null
    goodsForm.tagText = ''
    goodsForm.price = ''
    goodsForm.originalPrice = ''
    goodsForm.stock = ''
    goodsForm.costPrice = ''
    goodsForm.goodsCode = ''
    goodsForm.images = []
  }
  viewMode.value = 'editGoods'
}

function removeGoodsImage(idx: number) {
  goodsForm.images.splice(idx, 1)
}

async function onGoodsImageSelect(e: Event, replaceIndex?: number) {
  const input = e.target as HTMLInputElement
  const files = Array.from(input.files || [])
  input.value = ''
  if (!files.length) return
  try {
    if (typeof replaceIndex === 'number') {
      const url = await uploadImageFile(files[0])
      goodsForm.images.splice(replaceIndex, 1, url)
      return
    }
    for (const file of files) {
      if (goodsForm.images.length >= 9) break
      const url = await uploadImageFile(file)
      goodsForm.images.push(url)
    }
  } catch (err: any) {
    ElMessage.error(err?.message || '图片上传失败')
  }
}

async function saveGoods() {
  if (!goodsForm.title.trim()) {
    ElMessage.warning('请输入商品名称')
    return
  }
  if (!goodsForm.images.length) {
    ElMessage.warning('请上传商品图片')
    return
  }
  const priceNum = Number(goodsForm.price) || 0
  const originNum = Number(goodsForm.originalPrice) || priceNum
  const stockNum = Number(goodsForm.stock) || 99
  try {
    await saveGoodsRemote({
      title: goodsForm.title.trim(),
      description: goodsForm.description.trim(),
      category: goodsForm.goodsCategoryPath || goodsForm.category || '未分类',
      price: priceNum,
      originalPrice: originNum,
      stock: stockNum,
      status: '销售中',
      platformCategoryId: goodsForm.goodsCategoryId,
      image: goodsForm.images[0],
      images: [...goodsForm.images]
    }, editingId.value)
    const refreshed = await reloadGoods()
    viewMode.value = 'list'
    if (!refreshed) {
      ElMessage.error(editingId.value ? '商品已修改，但刷新商品列表失败' : '商品已添加，但刷新商品列表失败')
      return
    }
    ElMessage.success(editingId.value ? '商品已修改' : '商品已添加')
  } catch (err: any) {
    ElMessage.error(err?.message || '保存商品失败')
  }
}

// 导入团购/店铺商品弹窗
const importDialogVisible = ref(false)
const importKeyword = ref('')
const importRows = ref<DttGoodsItem[]>([])
const importTargetCategory = ref('未分类')

function confirmImportFromGroup() {
  if (importRows.value.length === 0) {
    ElMessage.warning('暂无可导入的团购商品')
    return
  }
  importDialogVisible.value = false
}

// 分类管理
const categoryDialogVisible = ref(false)
const editableCategories = ref<string[]>([])
const originalCategoryRecords = ref<Array<{ id: number; name: string }>>([])
const editingCatIndex = ref<number | null>(null)
const editingCatValue = ref('')

function openCategoryManage() {
  editableCategories.value = [...categories.value]
  originalCategoryRecords.value = categoryRecords.value.map((item) => ({ ...item }))
  editingCatIndex.value = null
  categoryDialogVisible.value = true
}

function startCatEdit(idx: number, val: string) {
  editingCatIndex.value = idx
  editingCatValue.value = val
}

function saveCatEdit(idx: number) {
  if (editingCatValue.value.trim()) {
    editableCategories.value[idx] = editingCatValue.value.trim()
  }
  editingCatIndex.value = null
}

function checkEditGoodsQuery() {
  const editGoodsId = String(route.query.editGoodsId || '').trim()
  if (!editGoodsId) return
  const matched = allGoods.value.find(g => g.goodsId === editGoodsId || g.id === editGoodsId)
  if (matched) {
    openGoodsEditor(matched)
  }
}

onMounted(async () => {
  await reloadGoods()
  checkEditGoodsQuery()
})

watch(
  () => route.query.editGoodsId,
  () => {
    checkEditGoodsQuery()
  }
)

async function confirmCategoryManage() {
  try {
    for (let idx = 0; idx < editableCategories.value.length; idx += 1) {
      const nextName = String(editableCategories.value[idx] || '').trim()
      const original = originalCategoryRecords.value[idx]
      if (!original || !nextName || nextName === original.name) continue
      await renameLibraryCategoryRemote(original.id, nextName)
    }
    categoryDialogVisible.value = false
    const refreshed = await reloadGoods()
    if (!refreshed) {
      ElMessage.error('分类已提交，但刷新分类列表失败')
      return
    }
    ElMessage.success('分类已保存')
  } catch (err: any) {
    await reloadGoods()
    ElMessage.error(err?.message || '分类保存失败')
  }
}
</script>

<style scoped lang="scss">
.goods-page {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding-bottom: 64px;
}

.ktt-card {
  background: #fff;
  border-radius: 4px;
  padding: 20px 24px;
  border: 1px solid #f0f2f5;
}

.card-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f2f5;
}

.goods-count-title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2329;
}

.count-highlight {
  color: var(--el-color-primary);
}

.card-top-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.category-filter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
  gap: 12px;
}

.category-left {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.filter-label {
  font-size: 13px;
  color: #333;
  white-space: nowrap;
}

.cat-pill {
  height: 30px;
  padding: 0 14px;
  border-radius: 4px;
  border: 1px solid var(--el-color-primary);
  background: #fff;
  color: var(--el-color-primary);
  font-size: 13px;
  cursor: pointer;

  &.active {
    background: var(--el-color-primary);
    color: #fff;
  }
}

.cat-manage-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: none;
  background: transparent;
  color: #666;
  font-size: 13px;
  cursor: pointer;
  &:hover {
    color: var(--el-color-primary);
  }
}

.query-filter-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 14px;
  margin-bottom: 18px;
}

.filter-item {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.sep {
  color: #999;
}

.filter-btns {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.goods-info-cell {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.goods-thumb {
  width: 56px;
  height: 56px;
  border-radius: 4px;
  border: 1px solid #f0f2f5;
  object-fit: cover;
  flex-shrink: 0;
}

.goods-info-text {
  min-width: 0;
  flex: 1;
}

.goods-title {
  font-size: 13px;
  color: #1f2329;
  line-height: 1.45;
  margin-bottom: 4px;
}

.goods-prices {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.price-now {
  color: #e02e24;
  font-size: 13px;
  font-weight: 500;
}

.price-origin {
  color: #8c8c8c;
  font-size: 12px;
  text-decoration: line-through;
}

.desc-clamp {
  font-size: 12px;
  color: #595959;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.row-actions-vertical {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}

.link-btn {
  border: none;
  background: transparent;
  color: #2563eb;
  font-size: 12px;
  cursor: pointer;
  padding: 0;
  &:hover {
    text-decoration: underline;
  }
}

.ktt-pagination {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 14px;
  font-size: 13px;
  color: #595959;
}

.page-size-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.bottom-action-bar {
  position: fixed;
  left: var(--dtt-sidebar-width, 200px);
  right: 0;
  bottom: 0;
  height: 56px;
  background: #fff;
  border-top: 1px solid #eceef2;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 20;
}

.bottom-left,
.bottom-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.selected-text {
  font-size: 13px;
  color: #333;
  margin-right: 4px;
}

.go-group-btn {
  min-width: 96px;
}

.ktt-alert-warn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 4px;
  background: #fffbeb;
  border: 1px solid #fde68a;
  color: #595959;
  font-size: 13px;
  margin-bottom: 14px;
  .el-icon {
    color: #f59e0b;
    font-size: 15px;
  }
}

.import-search-box {
  margin-bottom: 14px;
}

.import-total-line {
  text-align: right;
  font-size: 12px;
  color: #8c8c8c;
  margin-top: 10px;
}

.import-modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.import-target-cat {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #333;
}

.import-modal-btns {
  display: flex;
  align-items: center;
  gap: 10px;
}

.cat-manage-list {
  border-top: 1px solid #f0f2f5;
}

.cat-manage-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 4px;
  border-bottom: 1px solid #f0f2f5;
  font-size: 13px;
  color: #1f2329;
}

/* 二级页 */
.subpage-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 64px;
}

.subpage-section-title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 20px;
}

.subpage-form {
  max-width: 900px;
}

.inline-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.field-hint {
  font-size: 12px;
  color: #8c8c8c;
  line-height: 1.5;
}

.upload-preview-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.upload-tile {
  width: 96px;
  height: 96px;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  color: #595959;
  cursor: pointer;
}

.upload-preview {
  position: relative;
  overflow: hidden;
  border-style: solid;
  padding: 0;
}

.upload-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.upload-preview-del {
  position: absolute;
  top: 2px;
  right: 2px;
  width: 18px;
  height: 18px;
  border: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  line-height: 18px;
  cursor: pointer;
  z-index: 2;
}

.upload-preview-replace {
  position: absolute;
  inset: 0;
  cursor: pointer;
}

.upload-tile-video {
  width: 136px;
  height: 86px;
  color: #8c8c8c;
}

.subpage-footer {
  position: fixed;
  left: var(--dtt-sidebar-width, 200px);
  right: 0;
  bottom: 0;
  height: 56px;
  background: #fff;
  border-top: 1px solid #eceef2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  z-index: 20;
}
</style>
