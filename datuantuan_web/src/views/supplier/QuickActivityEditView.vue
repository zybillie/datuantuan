<template>
  <div class="sup-qae-page">
    <div class="sup-qae-card">
      <div class="sup-qae-tabs">
        <button
          type="button"
          class="sup-qae-tab"
          :class="{ active: activeTab === 'material' }"
          @click="activeTab = 'material'"
        >
          团购素材
        </button>
        <button
          type="button"
          class="sup-qae-tab"
          :class="{ active: activeTab === 'goods' }"
          @click="activeTab = 'goods'"
        >
          品牌商品
        </button>
      </div>

      <!-- 团购素材（默认页签，严格对齐原站配置素材团截图） -->
      <div v-if="activeTab === 'material'" class="sup-qae-section">
        <div class="sup-qae-sec-head">
          <span class="sup-bar-title">添加团购素材</span>
          <el-button type="primary" size="small" :loading="groupBuyLoading" @click="openGroupBuyPicker">选择已有团购</el-button>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label"><span class="req">*</span>活动标题</label>
          <div class="sup-qae-field">
            <el-input v-model="form.title" type="textarea" :rows="3" placeholder="请输入团购活动标题" />
          </div>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label">素材预览</label>
          <div class="sup-qae-field">
            <div class="sup-preview-split">
              <div class="sup-phone-stage">
                <div class="sup-phone-box">
                  <div class="sup-phone-header">
                    <div class="sup-phone-avatar">
                      <el-icon :size="18" color="#b8c0cc"><UserFilled /></el-icon>
                    </div>
                    <span class="sup-phone-shop">{{ shopName || '当前供货商' }}</span>
                  </div>
                  <div class="sup-phone-body">
                    <div class="sup-block-head">
                      <span>文字</span>
                      <span class="sup-block-tools">↑ ↓ ✥ ⊕ 🗑</span>
                    </div>
                    <div class="sup-block-preview">
                      {{ form.content || '请输入活动内容' }}
                    </div>
                  </div>
                </div>
              </div>

              <div class="sup-editor-box">
                <div class="sup-editor-head">
                  <span class="sup-editor-title">请输入活动内容</span>
                  <button type="button" class="sup-editor-close" @click="form.content = ''">×</button>
                </div>
                <el-input v-model="form.content" type="textarea" :rows="5" placeholder="请输入活动内容" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 品牌商品（仅切换至品牌商品页签时展示） -->
      <div v-else class="sup-qae-section">
        <div class="sup-qae-sec-head">
          <span class="sup-bar-title">选择品牌商品</span>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label"><span class="req">*</span>开团卖点</label>
          <div class="sup-qae-field">
            <div class="sup-muted" style="margin-bottom: 8px">
              请至少添加一个卖点，预览效果可
              <a href="javascript:;" class="sup-link" @click.prevent="ElMessage.info('卖点将在团长选品页展示')">查看图示</a>
            </div>
            <div class="sup-sp-list">
              <div class="sup-sp-item"><span>卖点1</span><el-input v-model="form.sellingPoint1" placeholder="请简短描述团购卖点" /></div>
              <div class="sup-sp-item"><span>卖点2</span><el-input v-model="form.sellingPoint2" placeholder="请简短描述团购卖点" /></div>
              <div class="sup-sp-item"><span>卖点3</span><el-input v-model="form.sellingPoint3" placeholder="请简短描述团购卖点" /></div>
            </div>
          </div>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label"><span class="req">*</span>认证品牌</label>
          <div class="sup-qae-field">
            <el-select v-model="form.brandId" placeholder="请选择已认证的品牌" no-data-text="无结果" style="width: 260px" />
            <div class="sup-muted" style="margin-top: 6px">
              未找到需要的品牌？
              <a href="javascript:;" class="sup-link" @click.prevent="router.push('/supplier/identity/brand_list')">点击申请</a>
            </div>
          </div>
        </div>

        <div class="sup-qae-row">
          <label class="sup-qae-label"><span class="req">*</span>品牌商品</label>
          <div class="sup-qae-field">
            <div class="sup-inline">
              <el-button @click="openImportModal">从品牌商品库导入</el-button>
              <span class="sup-muted">仅支持选择同一品牌的商品，最多可选择200个</span>
            </div>
            <div class="sup-zero-tip">品牌商品库中有{{ goodsTotal }}件商品</div>
            <div v-if="selectedGoods.length" class="sup-selected-goods">
              <div v-for="item in selectedGoods" :key="item.id" class="sup-selected-item">
                {{ item.title }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="sup-bottom-footer">
      <el-button type="primary" @click="handleSubmit">提交</el-button>
      <el-button @click="router.push('/supplier/quick_activity/list')">取消</el-button>
    </div>

    <!-- 选择已有团购 -->
    <el-dialog v-model="groupBuyPickerVisible" title="选择已有团购" width="720px">
      <el-table
        v-loading="groupBuyLoading"
        :data="groupBuys"
        border
        empty-text="暂无已有团购"
        highlight-current-row
        @current-change="onGroupBuyCurrentChange"
      >
        <el-table-column prop="title" label="团购标题" min-width="220" />
        <el-table-column prop="statusText" label="状态" width="100" />
        <el-table-column prop="publishTime" label="发布时间" min-width="160" />
      </el-table>
      <template #footer>
        <el-button type="primary" @click="confirmGroupBuy">确定</el-button>
        <el-button @click="groupBuyPickerVisible = false">取消</el-button>
      </template>
    </el-dialog>

    <!-- 从品牌商品库导入弹窗 -->
    <el-dialog v-model="importModalVisible" title="从品牌商品库导入" width="760px">
      <div class="sup-imp-filters">
        <el-select v-model="impFilter.brand" placeholder="选择认证品牌" style="width: 160px" clearable />
        <el-select v-model="impFilter.category" placeholder="全部类目" style="width: 150px" clearable>
          <el-option
            v-for="cat in categories"
            :key="cat.category_id"
            :label="cat.category_name"
            :value="String(cat.category_id)"
          />
        </el-select>
        <el-input v-model="impFilter.name" placeholder="请输入商品名称" style="width: 180px" clearable />
        <el-input v-model="impFilter.code" placeholder="请输入商品编码" style="width: 160px" clearable />
        <el-button type="primary" @click="applyImportFilter">查询</el-button>
      </div>
      <el-table
        v-loading="goodsLoading"
        :data="filteredImportGoods"
        border
        empty-text="暂无可导入的品牌商品"
        @selection-change="onImportSelectionChange"
      >
        <el-table-column type="selection" width="48" />
        <el-table-column label="商品名称" min-width="200">
          <template #default="{ row }">{{ row.title }}</template>
        </el-table-column>
        <el-table-column label="建议零售价" width="120">
          <template #default="{ row }">{{ row.retailPriceText }}</template>
        </el-table-column>
        <el-table-column label="库存" width="90">
          <template #default="{ row }">{{ row.stock }}</template>
        </el-table-column>
      </el-table>
      <template #footer>
        <div class="sup-imp-foot">
          <div>
            <span class="sup-muted">已选{{ pendingImportGoods.length }}件</span>
          </div>
          <div>
            <el-button type="primary" @click="confirmImportGoods">确定</el-button>
            <el-button @click="importModalVisible = false">取消</el-button>
          </div>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { fetchSupplierCategories } from '@/api/dtt/realApi'
import {
  loadCurrentSupplierAccount,
  loadGroupBuyDetail,
  loadReadableGroupBuys,
  loadSupplierMaterialGoods,
  type SupplierMaterialGoods,
  type SupplierMaterialGroupBuy,
} from '@/api/supplier/quickActivityData'

const router = useRouter()
const route = useRoute()

const shopName = ref('')
const activeTab = ref<'material' | 'goods'>('material')
const importModalVisible = ref(false)
const groupBuyPickerVisible = ref(false)
const groupBuyLoading = ref(false)
const goodsLoading = ref(false)
const goodsTotal = ref(0)
const goodsList = ref<SupplierMaterialGoods[]>([])
const selectedGoods = ref<SupplierMaterialGoods[]>([])
const pendingImportGoods = ref<SupplierMaterialGoods[]>([])
const groupBuys = ref<SupplierMaterialGroupBuy[]>([])
const currentGroupBuy = ref<SupplierMaterialGroupBuy | null>(null)
const categories = ref<Array<{ category_id: number; category_name: string }>>([])
const accountRole = ref('')
const accountId = ref(0)

const form = reactive({
  title: '',
  content: '',
  sellingPoint1: '',
  sellingPoint2: '',
  sellingPoint3: '',
  brandId: '',
})

const impFilter = reactive({
  brand: '',
  category: '',
  name: '',
  code: '',
})

const appliedImpFilter = reactive({
  category: '',
  name: '',
  code: '',
})

const filteredImportGoods = computed(() => {
  return goodsList.value.filter((item) => {
    if (appliedImpFilter.category && String(item.categoryId) !== appliedImpFilter.category) return false
    if (appliedImpFilter.name && !item.title.includes(appliedImpFilter.name.trim())) return false
    if (appliedImpFilter.code && !item.goodsCode.includes(appliedImpFilter.code.trim())) return false
    return true
  })
})

async function loadAccountAndGoods() {
  goodsLoading.value = true
  try {
    const account = await loadCurrentSupplierAccount()
    shopName.value = account.shopName
    accountRole.value = account.role
    accountId.value = account.id
    const goods = await loadSupplierMaterialGoods(account)
    goodsList.value = goods.list
    goodsTotal.value = goods.total
  } catch (err: any) {
    goodsList.value = []
    goodsTotal.value = 0
    ElMessage.error(err?.message || '加载供货商数据失败')
  } finally {
    goodsLoading.value = false
  }
}

async function loadCategories() {
  try {
    const catRes = await fetchSupplierCategories()
    if (Array.isArray(catRes.category_list)) {
      categories.value = catRes.category_list
    }
  } catch {
    categories.value = []
  }
}

async function queryGroupBuys() {
  groupBuyLoading.value = true
  try {
    const account = {
      id: accountId.value,
      role: accountRole.value,
      shopName: shopName.value,
      nickname: '',
    }
    if (!account.id) {
      const current = await loadCurrentSupplierAccount()
      account.id = current.id
      account.role = current.role
      account.shopName = current.shopName
      shopName.value = current.shopName
      accountRole.value = current.role
      accountId.value = current.id
    }
    groupBuys.value = await loadReadableGroupBuys(account)
  } catch (err: any) {
    groupBuys.value = []
    ElMessage.error(err?.message || '查询已有团购失败')
  } finally {
    groupBuyLoading.value = false
  }
}

async function openGroupBuyPicker() {
  groupBuyPickerVisible.value = true
  currentGroupBuy.value = null
  await queryGroupBuys()
}

function onGroupBuyCurrentChange(row: SupplierMaterialGroupBuy | null) {
  currentGroupBuy.value = row
}

async function applyGroupBuy(row: SupplierMaterialGroupBuy) {
  let detail = row
  try {
    const loaded = await loadGroupBuyDetail(row.id)
    if (loaded) detail = loaded
  } catch {
    detail = row
  }
  form.title = detail.title
  form.content = detail.description || detail.title
}

async function confirmGroupBuy() {
  if (!currentGroupBuy.value) {
    ElMessage.warning('请先选择一个已有团购')
    return
  }
  await applyGroupBuy(currentGroupBuy.value)
  groupBuyPickerVisible.value = false
}

async function openImportModal() {
  importModalVisible.value = true
  pendingImportGoods.value = []
  if (!goodsList.value.length) {
    await loadAccountAndGoods()
  }
}

function applyImportFilter() {
  appliedImpFilter.category = impFilter.category
  appliedImpFilter.name = impFilter.name
  appliedImpFilter.code = impFilter.code
}

function onImportSelectionChange(rows: SupplierMaterialGoods[]) {
  pendingImportGoods.value = rows
}

function confirmImportGoods() {
  if (pendingImportGoods.value.length === 0) {
    ElMessage.warning('请先勾选需要导入的商品')
    return
  }
  if (pendingImportGoods.value.length > 200) {
    ElMessage.warning('最多可选择200个商品')
    return
  }
  selectedGoods.value = [...pendingImportGoods.value]
  importModalVisible.value = false
}

async function applyRouteActivity() {
  const activityId = String(route.query.activity_id || '').trim()
  if (!activityId) return
  try {
    const detail = await loadGroupBuyDetail(activityId)
    if (detail) {
      form.title = detail.title
      form.content = detail.description || detail.title
    }
  } catch (err: any) {
    ElMessage.error(err?.message || '加载已有团购失败')
  }
}

function handleSubmit() {
  if (!form.title.trim()) {
    ElMessage.error('请填写活动标题')
    return
  }
  ElMessage.error('保存失败：当前没有素材团保存接口，配置未写入')
}

onMounted(async () => {
  await Promise.all([loadAccountAndGoods(), loadCategories()])
  await applyRouteActivity()
})
</script>

<style scoped>
.sup-qae-page {
  min-height: calc(100vh - 74px);
  display: flex;
  flex-direction: column;
}

.sup-qae-card {
  width: 100%;
  max-width: 980px;
  margin: 0 auto;
  background: #fff;
  border-radius: 4px;
  padding: 12px 28px 28px;
  flex: 1;
}

.sup-qae-tabs {
  display: flex;
  gap: 28px;
  border-bottom: 1px solid #eceef2;
  margin-bottom: 20px;
}

.sup-qae-tab {
  border: none;
  background: transparent;
  padding: 10px 2px;
  font-size: 14px;
  color: #555;
  cursor: pointer;
  border-bottom: 2px solid transparent;
}

.sup-qae-tab.active {
  color: #3a7afe;
  font-weight: 600;
  border-bottom-color: #3a7afe;
}

.sup-qae-section {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.sup-qae-sec-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sup-bar-title {
  font-size: 14px;
  font-weight: 600;
  color: #222;
  padding-left: 8px;
  border-left: 3px solid #3a7afe;
}

.sup-qae-row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.sup-qae-label {
  width: 82px;
  text-align: right;
  font-size: 13px;
  color: #555;
  padding-top: 6px;
  flex-shrink: 0;
}

.req {
  color: #ff4d4f;
  margin-right: 2px;
}

.sup-qae-field {
  flex: 1;
  min-width: 0;
}

.sup-preview-split {
  display: grid;
  grid-template-columns: 340px 1fr;
  border: 1px solid #eceef2;
  border-radius: 4px;
  overflow: hidden;
  min-height: 460px;
}

.sup-phone-stage {
  background: #f5f6f8;
  padding: 18px 18px 0;
  display: flex;
  justify-content: center;
}

.sup-phone-box {
  width: 100%;
  background: #fff;
  border-radius: 4px 4px 0 0;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
}

.sup-phone-header {
  background: linear-gradient(135deg, #27c858 0%, #12b846 100%);
  color: #fff;
  padding: 18px 16px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.sup-phone-avatar {
  width: 34px;
  height: 34px;
  border-radius: 4px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sup-phone-shop {
  font-size: 14px;
  font-weight: 600;
}

.sup-phone-body {
  padding: 14px;
  flex: 1;
}

.sup-block-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: #333;
  margin-bottom: 10px;
}

.sup-block-tools {
  color: #888;
  font-size: 13px;
  letter-spacing: 3px;
}

.sup-block-preview {
  min-height: 48px;
  border: 1px dashed #3a7afe;
  border-radius: 4px;
  padding: 10px;
  font-size: 12px;
  color: #999;
  line-height: 1.5;
  white-space: pre-wrap;
}

.sup-editor-box {
  padding: 16px 20px;
  background: #fff;
}

.sup-editor-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.sup-editor-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.sup-editor-close {
  border: none;
  background: transparent;
  color: #bbb;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}

.sup-inline {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.sup-muted {
  font-size: 12px;
  color: #999;
}

.sup-link {
  color: #3a7afe;
  text-decoration: none;
}

.sup-sp-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 520px;
}

.sup-sp-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #555;
}

.sup-sp-item span {
  width: 44px;
  flex-shrink: 0;
}

.sup-zero-tip {
  margin-top: 8px;
  font-size: 12px;
  color: #999;
}

.sup-selected-goods {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sup-selected-item {
  font-size: 12px;
  color: #333;
}

.sup-bottom-footer {
  margin-top: 16px;
  background: #fff;
  border-top: 1px solid #eceef2;
  padding: 12px 0;
  display: flex;
  justify-content: center;
  gap: 12px;
}

.sup-imp-filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.sup-imp-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
