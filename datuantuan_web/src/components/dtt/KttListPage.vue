<template>
  <div class="dtt-page ktt-list-page">
    <div class="ktt-page-header">
      <div class="ktt-page-title-wrap">
        <h2 class="ktt-page-title">{{ pageTitle }}</h2>
        <slot name="header-sub" />
      </div>
      <div class="ktt-page-header-actions">
        <slot name="header-actions" />
      </div>
    </div>

    <slot name="notice" />

    <!-- Tabs -->
    <el-tabs
      v-if="effectiveTabs.length > 0"
      v-model="activeTab"
      class="ktt-tabs"
      @tab-change="handleTabChange"
    >
      <el-tab-pane v-for="tab in effectiveTabs" :key="tab" :label="tab" :name="tab" />
    </el-tabs>

    <!-- Filter Bar -->
    <el-card v-if="effectiveFilters.length > 0 || $slots['filter-extra']" shadow="never" class="ktt-filter-card">
      <el-form :inline="true" :model="filterModel" class="ktt-filter-form" @submit.prevent="handleSearch">
        <el-form-item
          v-for="item in effectiveFilters"
          :key="item.key"
          :label="item.label"
        >
          <el-date-picker
            v-if="item.type === 'dateRange'"
            v-model="filterModel[item.key]"
            type="datetimerange"
            range-separator="~"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            value-format="YYYY-MM-DD HH:mm:ss"
            clearable
            style="width: 320px"
          />
          <el-select
            v-else-if="item.type === 'select'"
            v-model="filterModel[item.key]"
            :placeholder="item.placeholder || `请选择${item.label}`"
            clearable
            filterable
            style="width: 170px"
          >
            <el-option
              v-for="opt in item.options || []"
              :key="String(opt.value)"
              :label="opt.label"
              :value="opt.value"
            />
          </el-select>
          <el-input
            v-else
            v-model="filterModel[item.key]"
            :placeholder="item.placeholder || `请输入${item.label}`"
            clearable
            style="width: 180px"
            @keyup.enter="handleSearch"
          />
        </el-form-item>

        <slot name="filter-extra" :filters="filterModel" />

        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <slot name="summary" />

    <!-- Toolbar + Table -->
    <el-card shadow="never" class="ktt-table-card">
      <div v-if="effectiveToolbarButtons.length > 0 || $slots['toolbar-left'] || $slots['toolbar-right']" class="ktt-toolbar">
        <div class="ktt-toolbar-left">
          <slot name="toolbar-left" :selected="selectedRows" />
          <el-button
            v-for="(btn, idx) in effectiveToolbarButtons"
            :key="btn"
            :type="idx === 0 ? 'primary' : 'default'"
            @click="handleToolbarClick(btn)"
          >
            {{ btn }}
          </el-button>
        </div>
        <div class="ktt-toolbar-right">
          <slot name="toolbar-right" :selected="selectedRows" />
        </div>
      </div>

      <el-table
        ref="tableRef"
        v-loading="loading"
        :data="displayRows"
        border
        stripe
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column v-if="selectable" type="selection" width="46" align="center" />

        <template v-for="col in effectiveColumns" :key="col.prop + '_' + col.label">
          <el-table-column
            v-if="col.type === 'index'"
            type="index"
            :label="col.label"
            :width="col.width || 64"
            align="center"
          />
          <el-table-column
            v-else-if="col.prop === '_actions' || col.label === '操作'"
            :label="col.label"
            :fixed="col.fixed || 'right'"
            :min-width="col.minWidth || 160"
            align="center"
          >
            <template #default="scope">
              <slot name="row-actions" :row="scope.row" :index="scope.$index">
                <el-button
                  v-for="act in effectiveRowActions"
                  :key="act"
                  link
                  type="primary"
                  size="small"
                  @click="emit('row-action', act, scope.row)"
                >
                  {{ act }}
                </el-button>
              </slot>
            </template>
          </el-table-column>
          <el-table-column
            v-else
            :prop="col.prop"
            :label="col.label"
            :width="col.width"
            :min-width="col.minWidth || 120"
            :align="col.align || 'left'"
            show-overflow-tooltip
          >
            <template #default="scope">
              <slot :name="`cell-${col.prop}`" :row="scope.row" :column="col" :index="scope.$index">
                {{ scope.row[col.prop] ?? '--' }}
              </slot>
            </template>
          </el-table-column>
        </template>
      </el-table>

      <div class="ktt-table-footer">
        <div class="ktt-footer-left">
          <slot name="footer-left" :selected="selectedRows" />
          <span class="ktt-total-text">共有 {{ effectiveTotal }} 条</span>
        </div>
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="sizes, prev, pager, next, jumper"
          :total="effectiveTotal"
          @size-change="handlePageChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <slot name="dialogs" />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import type { ElTable } from 'element-plus'
import type { KttColumnSpec, KttFilterSpec, KttPageSpec } from '@/types/kttSpec'
import { getKttSpec } from '@/ktt-specs/loader'

const props = withDefaults(defineProps<{
  specKey?: string
  spec?: KttPageSpec
  title?: string
  tabs?: string[]
  filters?: KttFilterSpec[]
  toolbarButtons?: string[]
  columns?: KttColumnSpec[]
  rowActions?: string[]
  rows?: Record<string, any>[]
  total?: number
  loading?: boolean
  selectable?: boolean
  clientPaginate?: boolean
}>(), {
  rows: () => [],
  loading: false,
  selectable: false,
  clientPaginate: true
})

const emit = defineEmits<{
  (e: 'search', filters: Record<string, any>, tab: string): void
  (e: 'reset'): void
  (e: 'tab-change', tab: string): void
  (e: 'toolbar-click', button: string, selected: Record<string, any>[]): void
  (e: 'row-action', action: string, row: Record<string, any>): void
  (e: 'page-change', page: number, pageSize: number): void
  (e: 'selection-change', rows: Record<string, any>[]): void
}>()

const resolvedSpec = computed<KttPageSpec | undefined>(() => {
  if (props.spec) return props.spec
  if (props.specKey) return getKttSpec(props.specKey)
  return undefined
})

const pageTitle = computed(() => props.title || resolvedSpec.value?.title || '列表页')
const effectiveTabs = computed(() => props.tabs ?? resolvedSpec.value?.tabs ?? [])
const effectiveFilters = computed(() => props.filters ?? resolvedSpec.value?.filters ?? [])
const effectiveToolbarButtons = computed(() => props.toolbarButtons ?? resolvedSpec.value?.toolbarButtons ?? [])
const effectiveColumns = computed(() => props.columns ?? resolvedSpec.value?.tableColumns ?? [])
const effectiveRowActions = computed(() => props.rowActions ?? resolvedSpec.value?.rowActions ?? [])

const activeTab = ref(effectiveTabs.value[0] || '')
watch(effectiveTabs, (tabs) => {
  if (tabs.length > 0 && !tabs.includes(activeTab.value)) {
    activeTab.value = tabs[0]
  }
}, { immediate: true })

const filterModel = reactive<Record<string, any>>({})
watch(effectiveFilters, (list) => {
  for (const f of list) {
    if (!(f.key in filterModel)) {
      filterModel[f.key] = f.type === 'dateRange' ? [] : ''
    }
  }
}, { immediate: true })

const tableRef = ref<InstanceType<typeof ElTable>>()
const selectedRows = ref<Record<string, any>[]>([])
const currentPage = ref(1)
const pageSize = ref(20)

const effectiveTotal = computed(() => props.total ?? props.rows.length)
const displayRows = computed(() => {
  if (!props.clientPaginate) return props.rows
  const start = (currentPage.value - 1) * pageSize.value
  return props.rows.slice(start, start + pageSize.value)
})

function handleSearch() {
  currentPage.value = 1
  emit('search', { ...filterModel }, activeTab.value)
}

function handleReset() {
  for (const k of Object.keys(filterModel)) {
    filterModel[k] = Array.isArray(filterModel[k]) ? [] : ''
  }
  currentPage.value = 1
  emit('reset')
  emit('search', { ...filterModel }, activeTab.value)
}

function handleTabChange(name: string | number) {
  currentPage.value = 1
  emit('tab-change', String(name))
  emit('search', { ...filterModel }, String(name))
}

function handleToolbarClick(btn: string) {
  emit('toolbar-click', btn, selectedRows.value)
}

function handleSelectionChange(rows: Record<string, any>[]) {
  selectedRows.value = rows
  emit('selection-change', rows)
}

function handlePageChange() {
  emit('page-change', currentPage.value, pageSize.value)
}

function selectAll() {
  tableRef.value?.toggleAllSelection()
}

function clearSelection() {
  tableRef.value?.clearSelection()
}

defineExpose({
  filterModel,
  activeTab,
  selectedRows,
  selectAll,
  clearSelection,
  resetFilters: handleReset,
  notifyUnbound: (label: string) => ElMessage.info(`「${label}」功能已就位，待补充弹窗/接口联调`)
})
</script>

<style scoped lang="scss">
.ktt-list-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ktt-page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.ktt-page-title-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}
.ktt-page-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
}
.ktt-tabs {
  background: #fff;
  padding: 0 16px;
  border-radius: 6px;
  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }
}
.ktt-filter-card,
.ktt-table-card {
  border-radius: 6px;
  border: 1px solid #ebeef5;
}
.ktt-filter-form {
  display: flex;
  flex-wrap: wrap;
  row-gap: 4px;
  :deep(.el-form-item) {
    margin-bottom: 8px;
  }
}
.ktt-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}
.ktt-toolbar-left,
.ktt-toolbar-right {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.ktt-table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 14px;
}
.ktt-footer-left {
  display: flex;
  align-items: center;
  gap: 10px;
}
.ktt-total-text {
  font-size: 13px;
  color: #6b7280;
}
</style>