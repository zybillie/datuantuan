<template>
  <div class="sup-page">
    <!-- 顶部筛选卡片 -->
    <div class="sup-card">
      <div class="filter-row">
        <div class="filter-item">
          <label>团长</label>
          <el-select v-model="filters.leader" filterable placeholder="全部" style="width: 130px">
            <el-option label="全部" value="全部" />
            <el-option label="没有更多了" value="__none__" disabled />
          </el-select>
        </div>
        <div class="filter-item">
          <label>商品</label>
          <el-select v-model="filters.goods" filterable placeholder="全部" style="width: 130px">
            <el-option label="全部" value="全部" />
            <el-option label="没有更多了" value="__none__" disabled />
          </el-select>
        </div>
        <div class="filter-item">
          <label>日期</label>
          <el-select v-model="filters.dateType" style="width: 114px">
            <el-option label="创单时间" value="创单时间" />
            <el-option label="支付时间" value="支付时间" />
          </el-select>
          <el-select v-model="filters.datePreset" style="width: 82px">
            <el-option v-for="o in DATE_PRESET_OPTS" :key="o" :label="o" :value="o" />
          </el-select>
          <el-date-picker
            v-model="filters.dateRange"
            type="daterange"
            range-separator="~"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            value-format="YYYY-MM-DD"
            style="width: 205px"
          />
        </div>
        <div class="filter-item">
          <label>结算单号</label>
          <el-input v-model="filters.settleSn" placeholder="请输入结算单号" style="width: 145px" clearable />
        </div>
        <div class="filter-actions">
          <el-button type="primary" color="#2d68f2" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </div>
      </div>
    </div>

    <!-- Tab + 列表卡片 -->
    <div class="sup-card">
      <div class="tab-toolbar">
        <div class="status-tabs">
          <button
            v-for="tab in STATUS_TABS"
            :key="tab"
            type="button"
            class="status-tab"
            :class="{ active: activeTab === tab }"
            @click="handleTabChange(tab)"
          >
            {{ tab }}
          </button>
        </div>
        <div class="tab-actions">
          <el-button v-if="activeTab === '待确认'" @click="handleAction('批量确认支付金额')">批量确认支付金额</el-button>
          <el-button v-if="activeTab === '待支付'" @click="unpaidSummaryVisible = true">查看未支付团长汇总数据</el-button>
          <el-button type="primary" color="#2d68f2" @click="handleAction('导出结算单')">导出结算单</el-button>
        </div>
      </div>

      <el-table
        v-loading="loading"
        :data="rows"
        border
        :empty-text="loadError ? '加载失败' : '暂无数据'"
        class="sup-table"
        header-cell-class-name="sup-th"
      >
        <el-table-column prop="leader" label="团长" min-width="110" />
        <el-table-column prop="groupTitle" label="团购标题" min-width="170" />
        <el-table-column prop="goodsInfo" label="商品信息" min-width="170" />
        <el-table-column prop="amount" label="金额" width="110" />
        <el-table-column prop="settleSn" label="结算单号" min-width="140" />
        <el-table-column prop="createTime" label="创单时间" width="130" />
        <el-table-column prop="payTime" label="支付时间" width="130" />
        <el-table-column prop="status" label="状态" width="100" />
      </el-table>

      <div class="sup-pagination">
        <span>共有 {{ total }} 条</span>
        <span class="page-size-label">每页</span>
        <el-select v-model="pageSize" size="small" style="width: 66px" @change="handleSearch">
          <el-option :value="10" label="10" />
          <el-option :value="20" label="20" />
        </el-select>
        <span>条</span>
      </div>
    </div>

    <el-dialog v-model="unpaidSummaryVisible" title="未支付团长汇总数据" width="520px">
      <div style="text-align: center; color: #9ca3af; padding: 24px 0">暂无未支付团长汇总数据</div>
      <template #footer>
        <el-button type="primary" color="#2d68f2" @click="unpaidSummaryVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { queryPurchasePayList } from '@/api/supplierTrackB'

const STATUS_TABS = ['全部', '待确认', '待支付', '已支付']
const DATE_PRESET_OPTS = ['全部', '今天', '昨天', '近3天', '近7天', '自定义']

const route = useRoute()
const activeTab = ref('全部')
const loading = ref(false)
const loadError = ref('')
const rows = ref<any[]>([])
const total = ref(0)
const pageSize = ref(20)
const unpaidSummaryVisible = ref(false)

const createDefaultFilters = () => ({
  leader: '全部',
  goods: '全部',
  dateType: '创单时间',
  datePreset: '全部',
  dateRange: [] as string[],
  settleSn: ''
})

const filters = reactive(createDefaultFilters())

const loadData = async () => {
  loading.value = true
  loadError.value = ''
  try {
    const res = await queryPurchasePayList({
      status: activeTab.value,
      pageSize: pageSize.value,
      ...filters
    })
    rows.value = res.result.list || []
    total.value = res.result.total || 0
  } catch (err: any) {
    rows.value = []
    total.value = 0
    loadError.value = err?.message || '加载结算单失败'
    ElMessage.error(loadError.value)
  } finally {
    loading.value = false
  }
}

const handleTabChange = (tab: string) => {
  activeTab.value = tab
  loadData()
}

const handleSearch = () => {
  loadData()
}

const handleReset = () => {
  Object.assign(filters, createDefaultFilters())
  loadData()
}

const handleAction = (label: string) => {
  if (rows.value.length === 0) {
    ElMessage.warning(`暂无数据，无法执行「${label}」`)
    return
  }
  ElMessage.error(`「${label}」失败：当前没有可用的真实操作接口`)
}

function applyHomeTab(tab: unknown) {
  const key = String(tab || '')
  if (key === 'wait_confirm') activeTab.value = '待确认'
  else if (key === 'wait_pay') activeTab.value = '待支付'
  else if (!key) activeTab.value = activeTab.value || '全部'
}

onMounted(() => {
  applyHomeTab(route.query.tab)
  loadData()
})

watch(
  () => route.query.tab,
  (tab) => {
    applyHomeTab(tab)
    loadData()
  },
)
</script>

<style scoped lang="scss">
.sup-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sup-card {
  background: #fff;
  border-radius: 4px;
  padding: 16px 18px;
}

.filter-row {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 10px;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;

  label {
    font-size: 13px;
    color: #333;
    white-space: nowrap;
  }
}

.filter-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tab-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #ebedf0;
  margin-bottom: 14px;
}

.status-tabs {
  display: flex;
  gap: 24px;
}

.status-tab {
  background: transparent;
  border: none;
  padding: 4px 2px 12px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  border-bottom: 2px solid transparent;

  &.active {
    color: #2d68f2;
    font-weight: 500;
    border-bottom-color: #2d68f2;
  }
}

.tab-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 8px;
}

.sup-table {
  width: 100%;
}

:deep(.sup-th) {
  background: #fafafa !important;
  color: #333;
  font-weight: 500;
  font-size: 12px;
}

.sup-pagination {
  margin-top: 14px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #606266;

  .page-size-label {
    margin-left: 8px;
  }
}
</style>
