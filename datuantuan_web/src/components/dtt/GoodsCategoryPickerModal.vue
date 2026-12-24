<template>
  <el-dialog
    :model-value="modelValue"
    title="选择商品品类"
    width="760px"
    align-center
    destroy-on-close
    @update:model-value="(val: boolean) => emit('update:modelValue', val)"
  >
    <div class="cat-picker-wrap">
      <!-- 最近使用的分类 -->
      <div v-if="recentList.length > 0" class="recent-bar">
        <div class="recent-header">
          <span class="recent-title">最近使用的分类</span>
          <el-button link type="info" size="small" @click="recentList = []">清空</el-button>
        </div>
        <div class="recent-tags">
          <button
            v-for="item in recentList"
            :key="item.cat_id"
            type="button"
            class="recent-chip"
            :class="{ active: selectedId === item.cat_id }"
            @click="pickRecent(item)"
          >
            {{ formatRecentLabel(item) }}
          </button>
        </div>
      </div>

      <!-- 搜索框 -->
      <div class="search-bar">
        <el-input
          v-model="keyword"
          placeholder="搜索商品品类名称（支持 102 个一级品类及子品类）"
          clearable
          size="default"
          @input="runRemoteSearch"
          @clear="remoteSearch = []"
        />
      </div>

      <!-- 分类选择主区 -->
      <div class="section-label">选择分类</div>

      <!-- 搜索命中列表 -->
      <div v-if="keyword.trim()" class="search-results">
        <div v-if="searchMatches.length === 0" class="empty-tip">未找到匹配的商品品类</div>
        <button
          v-for="m in searchMatches"
          :key="m.id"
          type="button"
          class="search-item"
          :class="{ active: selectedId === m.id }"
          @click="applySelection(m)"
        >
          <span class="search-item-main">{{ m.pathLabel }}</span>
          <span class="search-item-id">ID: {{ m.id }}</span>
        </button>
      </div>

      <!-- 多级级联选择 -->
      <div v-else class="cascade-grid">
        <!-- 左栏：主分类手风琴 + 一级品类 -->
        <div class="cascade-col cascade-col-l1">
          <div v-for="mc in mainCategories" :key="mc" class="main-group">
            <button type="button" class="main-group-header" @click="toggleMainGroup(mc)">
              <span class="main-group-name">{{ mc }}</span>
              <span class="main-group-meta">
                {{ (groupedL1[mc] || []).length }}
                <span class="arrow">{{ expandedGroups[mc] ? '▾' : '▸' }}</span>
              </span>
            </button>
            <div v-if="expandedGroups[mc]" class="l1-list">
              <button
                v-for="l1 in groupedL1[mc] || []"
                :key="l1.id"
                type="button"
                class="cat-row"
                :class="{ active: activeL1?.id === l1.id }"
                @click="selectL1(l1)"
              >
                <span class="cat-row-name">{{ l1.name }}</span>
                <span v-if="l1.children.length > 0" class="cat-row-arrow">&gt;</span>
              </button>
            </div>
          </div>
        </div>

        <!-- 中栏：二级品类 -->
        <div class="cascade-col">
          <div v-if="!activeL1" class="col-placeholder">请先从左侧选择一级品类</div>
          <div v-else-if="activeL1.children.length === 0" class="col-placeholder">
            已选中一级品类：{{ activeL1.name }}（ID: {{ activeL1.id }}）
          </div>
          <template v-else>
            <button
              v-for="l2 in activeL1.children"
              :key="l2.id"
              type="button"
              class="cat-row"
              :class="{ active: activeL2?.id === l2.id }"
              @click="selectL2(l2)"
            >
              <span class="cat-row-name">{{ l2.name }}</span>
              <span v-if="l2.children.length > 0" class="cat-row-arrow">&gt;</span>
            </button>
          </template>
        </div>

        <!-- 右栏：三级品类 -->
        <div class="cascade-col">
          <div v-if="!activeL2" class="col-placeholder">
            {{ activeL1 && activeL1.children.length > 0 ? '请选择二级品类' : '无下级子品类' }}
          </div>
          <div v-else-if="activeL2.children.length === 0" class="col-placeholder">
            已选中二级品类：{{ activeL2.name }}
          </div>
          <template v-else>
            <button
              v-for="l3 in activeL2.children"
              :key="l3.id"
              type="button"
              class="cat-row"
              :class="{ active: activeL3?.id === l3.id }"
              @click="selectL3(l3)"
            >
              <span class="cat-row-name">{{ l3.name }}</span>
            </button>
          </template>
        </div>
      </div>

      <!-- 底部已选提示 -->
      <div class="selected-bar">
        <span class="selected-label">已选择分类：</span>
        <span class="selected-value">{{ currentSelection ? currentSelection.pathLabel : '未选择' }}</span>
      </div>
    </div>

    <template #footer>
      <el-button type="primary" :disabled="!currentSelection" @click="confirmPick">确认</el-button>
      <el-button @click="emit('update:modelValue', false)">取消</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import {
  PC_MAIN_CATEGORIES,
  PC_GOODS_CATEGORIES,
  PC_RECENT_CATEGORIES,
  type GoodsCategoryNode,
  type GoodsCategorySelection,
  type RecentGoodsCategory,
} from '@/data/goodsCategories'
import { fetchCategoryTree, fetchRecentCategories, searchCategories } from '@/api/dtt/realApi'

defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', val: boolean): void
  (e: 'select', payload: GoodsCategorySelection): void
}>()

const mainCategories = PC_MAIN_CATEGORIES
const recentList = ref<RecentGoodsCategory[]>([...PC_RECENT_CATEGORIES])
const keyword = ref('')
const pcCategories = ref<GoodsCategoryNode[]>(PC_GOODS_CATEGORIES)
const remoteSearch = ref<GoodsCategorySelection[]>([])

function mapTreeNode(node: any): GoodsCategoryNode {
  return {
    id: Number(node.id),
    name: String(node.name || ''),
    parentId: Number(node.parentId || 0),
    level: Number(node.level || 1),
    leaf: Boolean(node.leaf),
    mainCategoryName: String(node.mainCategoryName || ''),
    children: Array.isArray(node.children) ? node.children.map(mapTreeNode) : [],
  }
}

onMounted(async () => {
  try {
    const tree = await fetchCategoryTree('pc')
    if (Array.isArray(tree.tree) && tree.tree.length) {
      pcCategories.value = tree.tree.map(mapTreeNode)
    }
    const recent = await fetchRecentCategories()
    if (Array.isArray(recent.category_list) && recent.category_list.length) {
      recentList.value = recent.category_list.map((item: any) => ({
        staple_name: '',
        cat_id: Number(item.cat_id3 || item.cat_id2 || item.cat_id1),
        cat_name: String(item.cat_name3 || item.cat_name2 || item.cat_name1 || ''),
        cat_name1: String(item.cat_name1 || ''),
        cat_name2: item.cat_name2,
        cat_name3: item.cat_name3,
        cat_id1: Number(item.cat_id1 || 0),
        cat_id2: item.cat_id2,
        cat_id3: item.cat_id3,
        cat_id4: item.cat_id4,
        level: 3,
        leaf: true,
      }))
    }
  } catch {
    // 接口失败时保留本地品类树兜底
  }
})

const groupedL1 = computed<Record<string, GoodsCategoryNode[]>>(() => {
  const map: Record<string, GoodsCategoryNode[]> = {}
  for (const item of pcCategories.value) {
    const key = item.mainCategoryName || '其他'
    if (!map[key]) map[key] = []
    map[key].push(item)
  }
  return map
})

const expandedGroups = reactive<Record<string, boolean>>({
  [PC_MAIN_CATEGORIES[0] || '服饰箱包']: true,
})

const activeL1 = ref<GoodsCategoryNode | null>(null)
const activeL2 = ref<GoodsCategoryNode | null>(null)
const activeL3 = ref<GoodsCategoryNode | null>(null)
const currentSelection = ref<GoodsCategorySelection | null>(null)

const selectedId = computed(() => currentSelection.value?.id ?? null)

function toggleMainGroup(mc: string) {
  expandedGroups[mc] = !expandedGroups[mc]
}

function formatRecentLabel(item: RecentGoodsCategory): string {
  return [item.cat_name1, item.cat_name2, item.cat_name3].filter(Boolean).join('>')
}

function pickRecent(item: RecentGoodsCategory) {
  const pathNames = [item.cat_name1, item.cat_name2, item.cat_name3].filter(Boolean) as string[]
  const pathIds = [item.cat_id1, item.cat_id2, item.cat_id3].filter((v): v is number => Boolean(v))
  currentSelection.value = {
    id: item.cat_id,
    name: item.cat_name,
    pathNames,
    pathIds,
    pathLabel: pathNames.join(' > '),
  }
}

function selectL1(l1: GoodsCategoryNode) {
  activeL1.value = l1
  activeL2.value = null
  activeL3.value = null
  currentSelection.value = {
    id: l1.id,
    name: l1.name,
    pathNames: [l1.name],
    pathIds: [l1.id],
    pathLabel: l1.name,
  }
}

function selectL2(l2: GoodsCategoryNode) {
  activeL2.value = l2
  activeL3.value = null
  if (!activeL1.value) return
  currentSelection.value = {
    id: l2.id,
    name: l2.name,
    pathNames: [activeL1.value.name, l2.name],
    pathIds: [activeL1.value.id, l2.id],
    pathLabel: `${activeL1.value.name} > ${l2.name}`,
  }
}

function selectL3(l3: GoodsCategoryNode) {
  activeL3.value = l3
  if (!activeL1.value || !activeL2.value) return
  currentSelection.value = {
    id: l3.id,
    name: l3.name,
    pathNames: [activeL1.value.name, activeL2.value.name, l3.name],
    pathIds: [activeL1.value.id, activeL2.value.id, l3.id],
    pathLabel: `${activeL1.value.name} > ${activeL2.value.name} > ${l3.name}`,
  }
}

const flatSelections = computed<GoodsCategorySelection[]>(() => {
  const out: GoodsCategorySelection[] = []
  for (const l1 of pcCategories.value) {
    out.push({
      id: l1.id,
      name: l1.name,
      pathNames: [l1.name],
      pathIds: [l1.id],
      pathLabel: `${l1.mainCategoryName ? l1.mainCategoryName + ' / ' : ''}${l1.name}`,
    })
    for (const l2 of l1.children || []) {
      out.push({
        id: l2.id,
        name: l2.name,
        pathNames: [l1.name, l2.name],
        pathIds: [l1.id, l2.id],
        pathLabel: `${l1.name} > ${l2.name}`,
      })
      for (const l3 of l2.children || []) {
        out.push({
          id: l3.id,
          name: l3.name,
          pathNames: [l1.name, l2.name, l3.name],
          pathIds: [l1.id, l2.id, l3.id],
          pathLabel: `${l1.name} > ${l2.name} > ${l3.name}`,
        })
      }
    }
  }
  return out
})

const searchMatches = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  if (!q) return []
  if (remoteSearch.value.length) return remoteSearch.value
  return flatSelections.value
    .filter((item) => item.pathLabel.toLowerCase().includes(q) || String(item.id).includes(q))
    .slice(0, 50)
})

async function runRemoteSearch() {
  const q = keyword.value.trim()
  if (!q) {
    remoteSearch.value = []
    return
  }
  try {
    const res = await searchCategories(q)
    remoteSearch.value = (res.cat_info_v2_lists || []).map((item: any) => ({
      id: Number(item.cat_id),
      name: String(item.cat_name || ''),
      pathNames: [String(item.cat_name || '')],
      pathIds: [Number(item.cat_id)],
      pathLabel: String(item.cat_name || ''),
    }))
  } catch {
    remoteSearch.value = []
  }
}

function applySelection(sel: GoodsCategorySelection) {
  currentSelection.value = sel
}

function confirmPick() {
  if (!currentSelection.value) return
  emit('select', currentSelection.value)
  emit('update:modelValue', false)
}
</script>

<style scoped>
.cat-picker-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.recent-bar {
  background: #f7f8fa;
  border-radius: 6px;
  padding: 10px 12px;
}
.recent-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.recent-title {
  font-size: 13px;
  font-weight: 500;
  color: #303133;
}
.recent-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.recent-chip {
  border: 1px solid #dcdfe6;
  background: #fff;
  color: #606266;
  border-radius: 4px;
  padding: 4px 10px;
  font-size: 12px;
  cursor: pointer;
}
.recent-chip.active,
.recent-chip:hover {
  border-color: var(--el-color-primary);
  color: var(--el-color-primary);
}
.section-label {
  font-size: 13px;
  font-weight: 500;
  color: #303133;
}
.cascade-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr;
  border: 1px solid #ebeef5;
  border-radius: 6px;
  height: 320px;
  overflow: hidden;
}
.cascade-col {
  overflow-y: auto;
  border-right: 1px solid #ebeef5;
  padding: 6px 0;
}
.cascade-col:last-child {
  border-right: none;
}
.main-group-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border: none;
  background: #fafafa;
  color: #303133;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  text-align: left;
}
.main-group-header:hover {
  background: #f2f3f5;
}
.main-group-meta {
  font-size: 12px;
  color: #909399;
  font-weight: 400;
}
.arrow {
  margin-left: 4px;
}
.cat-row {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 7px 14px;
  border: none;
  background: transparent;
  color: #606266;
  font-size: 13px;
  cursor: pointer;
  text-align: left;
}
.cat-row:hover {
  background: #f5f7fa;
}
.cat-row.active {
  background: var(--el-color-primary-light-9);
  color: var(--el-color-primary);
  font-weight: 500;
}
.cat-row-arrow {
  color: #c0c4cc;
  font-size: 12px;
}
.col-placeholder {
  padding: 16px 12px;
  font-size: 12px;
  color: #909399;
}
.search-results {
  border: 1px solid #ebeef5;
  border-radius: 6px;
  height: 320px;
  overflow-y: auto;
  padding: 6px 0;
}
.search-item {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 14px;
  border: none;
  background: transparent;
  font-size: 13px;
  color: #303133;
  cursor: pointer;
  text-align: left;
}
.search-item:hover {
  background: #f5f7fa;
}
.search-item.active {
  background: var(--el-color-primary-light-9);
  color: var(--el-color-primary);
}
.search-item-id {
  font-size: 12px;
  color: #909399;
}
.empty-tip {
  padding: 24px;
  text-align: center;
  color: #909399;
  font-size: 13px;
}
.selected-bar {
  font-size: 13px;
  color: #303133;
  padding-top: 4px;
}
.selected-label {
  color: #606266;
}
.selected-value {
  font-weight: 500;
  color: var(--el-color-primary);
}
</style>