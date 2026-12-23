<template>
  <div class="batch-move-page">
    <!-- 顶部面包屑：团购活动 > 批量移动分类 -->
    <div class="breadcrumb-bar">
      <el-button link class="crumb-back" @click="router.push('/groups')">团购活动</el-button>
      <span class="sep">&gt;</span>
      <span class="current">批量移动分类</span>
    </div>

    <!-- 筛选区：对齐原站 groups__2_91e097.png -->
    <el-card shadow="never" class="filter-card">
      <div class="category-row">
        <span class="row-label">团购分类</span>
        <div class="category-tabs">
          <button
            v-for="cat in categoryTabs"
            :key="cat"
            type="button"
            class="cat-tab-btn"
            :class="{ active: activeCategory === cat }"
            @click="selectCategory(cat)"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <div class="search-row">
        <span class="row-label">团购搜索</span>
        <el-select v-model="searchStatus" style="width: 110px">
          <el-option v-for="st in statusOptions" :key="st" :label="st" :value="st" />
        </el-select>
        <el-input
          v-model="searchKeyword"
          placeholder="请输入团购名称搜索"
          clearable
          style="width: 260px"
          @keyup.enter="applySearch"
        />
        <el-button type="success" @click="applySearch">查询</el-button>
        <el-button @click="resetSearch">重置</el-button>
      </div>
    </el-card>

    <!-- 团购列表 / 空态 -->
    <div class="content-area">
      <div v-if="filteredGroups.length > 0" class="select-card-grid">
        <div
          v-for="item in filteredGroups"
          :key="item.id"
          class="select-card"
          :class="{ selected: selectedIds.includes(item.id) }"
          @click="toggleCard(item.id)"
        >
          <div class="select-card-head">
            <el-checkbox
              :model-value="selectedIds.includes(item.id)"
              @change="(v: any) => setCardSelected(item.id, Boolean(v))"
              @click.stop
            />
            <span class="select-card-title" :title="item.title">{{ item.title }}</span>
          </div>

          <div class="select-card-body">
            <img :src="getGroupCover(item)" :alt="item.title" class="select-card-thumb" />
            <div class="select-card-meta">
              <div class="meta-price">¥{{ formatCardPrice(item) }}</div>
              <div class="meta-time">{{ item.publishTime }}</div>
              <div class="meta-tags">
                <el-tag size="small" type="info" effect="plain">{{ item.category || '未分类' }}</el-tag>
                <el-tag size="small" :type="item.status === '进行中' ? 'success' : 'info'" effect="light">
                  {{ item.status === '进行中' ? '跟团中' : item.status }}
                </el-tag>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <div class="empty-icon">
          <svg viewBox="0 0 64 64" width="64" height="64" fill="none">
            <circle cx="32" cy="32" r="32" fill="#e5e7eb" />
            <circle cx="29" cy="29" r="10" stroke="#ffffff" stroke-width="3.5" />
            <line x1="36.5" y1="36.5" x2="45" y2="45" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" />
          </svg>
        </div>
        <div class="empty-text">筛选结果为空</div>
      </div>
    </div>

    <!-- 底部固定操作栏：全选前20个 / 已选择 N 个团购 / 完成 / 批量移动分类 -->
    <div class="sticky-footer-bar">
      <el-checkbox
        :model-value="isFirst20Selected"
        :disabled="filteredGroups.length === 0"
        @change="(v: any) => toggleSelectFirst20(Boolean(v))"
      >
        全选前20个
      </el-checkbox>
      <span class="selected-summary">
        已选择 <strong class="selected-count">{{ selectedIds.length }}</strong> 个团购
      </span>
      <el-button class="finish-btn" @click="router.push('/groups')">完成</el-button>
      <el-button
        type="success"
        :disabled="selectedIds.length === 0"
        @click="moveDialogVisible = true"
      >
        批量移动分类
      </el-button>
    </div>

    <!-- 选择目标分类弹窗 -->
    <el-dialog v-model="moveDialogVisible" title="批量移动分类" width="440px" destroy-on-close>
      <el-form label-width="90px">
        <el-form-item label="已选团购">
          <span>{{ selectedIds.length }} 个团购活动</span>
        </el-form-item>
        <el-form-item label="目标分类">
          <el-select v-model="targetCategory" style="width: 100%">
            <el-option v-for="c in targetCategoryOptions" :key="c" :label="c" :value="c" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="moveDialogVisible = false">取消</el-button>
        <el-button type="success" @click="confirmMoveCategory">确定移动</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  getGoodsList,
  getGroupList,
  setGroupList,
  type DttGroupActivity
} from '@/api/dtt/coreData'
import { getGroupCover } from '@/utils/dttMedia'

const router = useRouter()

const baseCategories = [
  '未分类',
  '家居生活',
  '数码电器',
  '美妆个护',
  '母婴用品',
  '食品保健',
  '运动户外',
  '水果生鲜',
  '虚拟商品',
  '服饰鞋包',
  '内衣配件'
]
const statusOptions = ['全部', '跟团中', '预览中', '未开始', '已结束']

const allGoods = ref(getGoodsList())
const groups = ref<DttGroupActivity[]>(getGroupList())

const categoryTabs = computed(() => {
  const extras = groups.value
    .map((g) => g.category)
    .filter((c) => c && !baseCategories.includes(c))
  return ['全部', ...Array.from(new Set([...baseCategories, ...extras]))]
})

const targetCategoryOptions = computed(() => categoryTabs.value.filter((c) => c !== '全部'))

const activeCategory = ref('全部')
const searchStatus = ref('全部')
const searchKeyword = ref('')
const appliedStatus = ref('全部')
const appliedKeyword = ref('')

const selectedIds = ref<string[]>([])
const moveDialogVisible = ref(false)
const targetCategory = ref('水果生鲜')

const filteredGroups = computed(() => {
  return groups.value.filter((g) => {
    if (g.status === '回收站') return false
    if (activeCategory.value !== '全部' && (g.category || '未分类') !== activeCategory.value) {
      return false
    }
    if (appliedStatus.value !== '全部') {
      const target = appliedStatus.value === '跟团中' ? '进行中' : appliedStatus.value
      if (g.status !== target) return false
    }
    if (
      appliedKeyword.value &&
      !g.title.toLowerCase().includes(appliedKeyword.value.trim().toLowerCase())
    ) {
      return false
    }
    return true
  })
})

const first20Ids = computed(() => filteredGroups.value.slice(0, 20).map((g) => g.id))

const isFirst20Selected = computed(() => {
  if (first20Ids.value.length === 0) return false
  return first20Ids.value.every((id) => selectedIds.value.includes(id))
})

function formatCardPrice(item: DttGroupActivity) {
  const firstGoods = allGoods.value.find((g) => item.goodsIds.includes(g.goodsId))
  if (firstGoods) return String(firstGoods.price)
  return item.gmv > 0 ? Number(item.gmv).toFixed(2) : '1'
}

function selectCategory(cat: string) {
  activeCategory.value = cat
}

function applySearch() {
  appliedStatus.value = searchStatus.value
  appliedKeyword.value = searchKeyword.value
}

function resetSearch() {
  activeCategory.value = '全部'
  searchStatus.value = '全部'
  searchKeyword.value = ''
  appliedStatus.value = '全部'
  appliedKeyword.value = ''
}

function setCardSelected(id: string, checked: boolean) {
  if (checked) {
    if (!selectedIds.value.includes(id)) selectedIds.value.push(id)
  } else {
    selectedIds.value = selectedIds.value.filter((x) => x !== id)
  }
}

function toggleCard(id: string) {
  setCardSelected(id, !selectedIds.value.includes(id))
}

function toggleSelectFirst20(checked: boolean) {
  if (checked) {
    const merged = new Set([...selectedIds.value, ...first20Ids.value])
    selectedIds.value = Array.from(merged)
  } else {
    selectedIds.value = selectedIds.value.filter((id) => !first20Ids.value.includes(id))
  }
}

function confirmMoveCategory() {
  const count = selectedIds.value.length
  if (count === 0) return
  groups.value.forEach((g) => {
    if (selectedIds.value.includes(g.id)) {
      g.category = targetCategory.value
    }
  })
  setGroupList(groups.value)
  selectedIds.value = []
  moveDialogVisible.value = false
  ElMessage.success(`已将 ${count} 个团购移动至「${targetCategory.value}」`)
}
</script>

<style scoped lang="scss">
.batch-move-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: calc(100vh - 120px);
  padding-bottom: 72px;
}
.breadcrumb-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #6b7280;
  .crumb-back {
    padding: 0;
    font-size: 13px;
    color: #6b7280;
    &:hover {
      color: #07c160;
    }
  }
  .current {
    color: #111827;
    font-weight: 600;
  }
}
.filter-card {
  display: flex;
  flex-direction: column;
}
.category-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 14px;
}
.row-label {
  flex-shrink: 0;
  font-size: 13px;
  color: #374151;
  line-height: 30px;
  width: 60px;
}
.category-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.cat-tab-btn {
  height: 30px;
  padding: 0 14px;
  border-radius: 4px;
  border: 1px solid #e5e7eb;
  background: #ffffff;
  color: #374151;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s;
  &:hover {
    border-color: #07c160;
    color: #07c160;
  }
  &.active {
    border-color: #07c160;
    color: #07c160;
    background: #f0fdf4;
    font-weight: 500;
  }
}
.search-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.content-area {
  flex: 1;
}
.select-card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 14px;
}
.select-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 14px 16px;
  cursor: pointer;
  transition: border-color 0.15s, box-shadow 0.15s;
  &:hover {
    border-color: #86efac;
  }
  &.selected {
    border-color: #07c160;
    box-shadow: 0 0 0 1px rgba(7, 193, 96, 0.25);
  }
}
.select-card-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.select-card-title {
  font-size: 14px;
  font-weight: 600;
  color: #111827;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.select-card-body {
  display: flex;
  gap: 12px;
  align-items: center;
}
.select-card-thumb {
  width: 76px;
  height: 76px;
  border-radius: 6px;
  object-fit: cover;
  flex-shrink: 0;
  border: 1px solid #f3f4f6;
}
.select-card-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.meta-price {
  font-size: 15px;
  font-weight: 700;
  color: #ef4444;
}
.meta-time {
  font-size: 12px;
  color: #9ca3af;
}
.meta-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 96px 0;
  gap: 14px;
}
.empty-text {
  font-size: 14px;
  color: #9ca3af;
}
.sticky-footer-bar {
  position: fixed;
  left: 220px;
  right: 0;
  bottom: 0;
  z-index: 90;
  background: #ffffff;
  border-top: 1px solid #e5e7eb;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
}
.selected-summary {
  font-size: 13px;
  color: #4b5563;
}
.selected-count {
  color: #07c160;
  font-weight: 600;
}
.finish-btn {
  border-color: #07c160;
  color: #07c160;
  &:hover {
    background: #f0fdf4;
    border-color: #07c160;
    color: #07c160;
  }
}
</style>
