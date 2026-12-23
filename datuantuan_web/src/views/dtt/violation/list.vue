<template>
  <div class="violation-page">
    <!-- 顶部 3 行筛选卡片（严格对齐 violation_list.png） -->
    <div class="ktt-card filter-card">
      <div class="filter-grid">
        <!-- 第 1 行 -->
        <div class="filter-cell">
          <span class="filter-label">处罚对象</span>
          <el-select v-model="query.targetType" placeholder="请选择" clearable style="width: 185px">
            <el-option label="商品" value="商品" />
            <el-option label="店铺" value="店铺" />
            <el-option label="团购" value="团购" />
          </el-select>
        </div>
        <div class="filter-cell">
          <span class="filter-label">团购名称</span>
          <el-select v-model="query.groupName" placeholder="请选择" clearable filterable no-data-text="无结果" style="width: 185px">
          </el-select>
        </div>
        <div class="filter-cell">
          <span class="filter-label">商品名称</span>
          <el-input v-model="query.goodsName" placeholder="请输入" clearable style="width: 185px" />
        </div>

        <!-- 第 2 行 -->
        <div class="filter-cell">
          <span class="filter-label">商品ID</span>
          <el-input v-model="query.goodsId" placeholder="请输入" clearable style="width: 185px" />
        </div>
        <div class="filter-cell">
          <span class="filter-label">限制开始时间</span>
          <el-date-picker
            v-model="query.startTime"
            type="date"
            placeholder="请选择"
            value-format="YYYY/MM/DD"
            style="width: 185px"
          />
        </div>
        <div class="filter-cell">
          <span class="filter-label">限制结束时间</span>
          <el-date-picker
            v-model="query.endTime"
            type="date"
            placeholder="请选择"
            value-format="YYYY/MM/DD"
            style="width: 185px"
          />
        </div>

        <!-- 第 3 行 -->
        <div class="filter-cell">
          <span class="filter-label">处罚状态</span>
          <el-select v-model="query.status" placeholder="请选择" clearable style="width: 185px">
            <el-option v-for="st in statusOptions" :key="st" :label="st" :value="st" />
          </el-select>
        </div>
        <div class="filter-cell filter-actions">
          <el-button type="primary" @click="applyQuery">查询</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </div>
      </div>
    </div>

    <!-- 底部表格卡片 -->
    <div class="ktt-card table-card">
      <!-- 8 个状态页签按钮组 -->
      <div class="tab-group">
        <button
          v-for="tab in tabs"
          :key="tab"
          type="button"
          class="tab-btn"
          :class="{ active: activeTab === tab }"
          @click="activeTab = tab"
        >
          {{ tab }}
        </button>
      </div>

      <!-- 12 列表格（1440px 与 1920px 均全列可见、表头单行不折行） -->
      <el-table :data="pagedViolations" border class="ktt-table violation-table" empty-text="暂无数据">
        <el-table-column prop="violationNo" label="违规编号" width="96" />
        <el-table-column prop="targetType" label="处罚对象" width="68" align="center" />
        <el-table-column label="团购名称" width="76">
          <template #default="{ row }">
            <button type="button" class="link-btn" @click="router.push('/mall')">{{ row.groupName }}</button>
          </template>
        </el-table-column>
        <el-table-column min-width="124">
          <template #header>
            <span class="th-help">
              商品名称
              <el-tooltip content="涉及违规的具体商品名称" placement="top">
                <el-icon class="help-icon"><QuestionFilled /></el-icon>
              </el-tooltip>
            </span>
          </template>
          <template #default="{ row }">{{ row.goodsName }}</template>
        </el-table-column>
        <el-table-column prop="goodsId" label="商品ID" width="108" />
        <el-table-column width="82">
          <template #header>
            <span class="th-help">
              处罚内容
              <el-tooltip content="平台针对该违规采取的限制措施" placement="top">
                <el-icon class="help-icon"><QuestionFilled /></el-icon>
              </el-tooltip>
            </span>
          </template>
          <template #default="{ row }">{{ row.punishContent }}</template>
        </el-table-column>
        <el-table-column prop="violationType" label="违规类型" min-width="120" />
        <el-table-column prop="suggestion" label="整改建议" width="68" />
        <el-table-column prop="limitStartTime" label="限制开始时间" width="96" />
        <el-table-column prop="limitEndTime" label="限制结束时间" width="96" />
        <el-table-column label="处罚状态" width="72">
          <template #default="{ row }">
            <span :class="['status-text', statusClass(row.status)]">{{ row.status }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="72">
          <template #default="{ row }">
            <div class="row-actions-vertical">
              <button type="button" class="link-btn" @click="openAppeal(row)">去申诉</button>
              <button type="button" class="link-btn" @click="editGoods(row)">编辑商品</button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- 底部分页 -->
      <div class="ktt-pagination">
        <span>共有 {{ filteredViolations.length }} 条</span>
        <span class="page-size-wrap">
          每页
          <el-select v-model="pageSize" size="small" style="width: 68px" @change="page = 1">
            <el-option :value="20" label="20" />
            <el-option :value="50" label="50" />
            <el-option :value="100" label="100" />
          </el-select>
          条
        </span>
      </div>
    </div>

    <!-- 申诉弹窗 -->
    <el-dialog v-model="appealDialogVisible" title="提交违规申诉" width="520px">
      <el-form :model="appealForm" label-width="88px">
        <el-form-item label="违规编号">{{ appealTarget?.violationNo }}</el-form-item>
        <el-form-item label="违规商品">{{ appealTarget?.goodsName }}</el-form-item>
        <el-form-item label="违规类型">{{ appealTarget?.violationType }}</el-form-item>
        <el-form-item label="申诉说明" required>
          <el-input
            v-model="appealForm.reason"
            type="textarea"
            :rows="4"
            placeholder="请填写整改说明或申诉理由"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="appealDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitAppeal">提交申诉</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { QuestionFilled } from '@element-plus/icons-vue'
import { getViolationList, setViolationList, type DttViolationItem } from '@/api/dtt/coreData'

const router = useRouter()
const list = ref<DttViolationItem[]>(getViolationList())

const tabs = ['全部', '待申诉', '待完善资料', '处理中', '申诉成功', '申诉失败', '确认违规', '超时未申诉']
const statusOptions = ['待处理', '生效中', '已结束/已处置']
const activeTab = ref('全部')

const query = reactive({
  targetType: '',
  groupName: '',
  goodsName: '',
  goodsId: '',
  startTime: '',
  endTime: '',
  status: ''
})
const applied = reactive({ ...query })

const page = ref(1)
const pageSize = ref(20)

const filteredViolations = computed(() => {
  return list.value.filter(item => {
    if (activeTab.value !== '全部') {
      if (activeTab.value === '待申诉' && !(item.status === '待申诉' || item.status === '生效中')) return false
      if (activeTab.value !== '待申诉' && item.status !== activeTab.value) return false
    }
    if (applied.targetType && item.targetType !== applied.targetType) return false
    if (applied.groupName && !item.groupName.includes(applied.groupName)) return false
    if (applied.goodsName && !item.goodsName.includes(applied.goodsName)) return false
    if (applied.goodsId && !item.goodsId.includes(applied.goodsId)) return false
    if (applied.startTime && !item.limitStartTime.startsWith(applied.startTime)) return false
    if (applied.endTime && !item.limitEndTime.startsWith(applied.endTime)) return false
    if (applied.status) {
      if (applied.status === '待处理' && !['待处理', '待申诉', '待完善资料', '处理中'].includes(item.status)) return false
      if (applied.status === '生效中' && item.status !== '生效中') return false
      if (applied.status === '已结束/已处置' && !['已结束/已处置', '申诉成功', '申诉失败', '确认违规', '超时未申诉'].includes(item.status)) return false
    }
    return true
  })
})

const pagedViolations = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredViolations.value.slice(start, start + pageSize.value)
})

function applyQuery() {
  Object.assign(applied, {
    ...query,
    groupName: query.groupName.trim(),
    goodsName: query.goodsName.trim(),
    goodsId: query.goodsId.trim()
  })
  page.value = 1
}

function resetQuery() {
  query.targetType = ''
  query.groupName = ''
  query.goodsName = ''
  query.goodsId = ''
  query.startTime = ''
  query.endTime = ''
  query.status = ''
  applyQuery()
}

function statusClass(status: string) {
  if (status === '生效中' || status === '待申诉') return 'is-warn'
  if (status === '申诉成功') return 'is-ok'
  return 'is-muted'
}

const appealDialogVisible = ref(false)
const appealTarget = ref<DttViolationItem | null>(null)
const appealForm = reactive({ reason: '' })

function openAppeal(row: DttViolationItem) {
  appealTarget.value = row
  appealForm.reason = row.appealReason || ''
  appealDialogVisible.value = true
}

function submitAppeal() {
  if (!appealForm.reason.trim()) {
    ElMessage.warning('请填写申诉说明')
    return
  }
  if (!appealTarget.value) return
  appealTarget.value.appealReason = appealForm.reason.trim()
  appealTarget.value.status = '处理中'
  setViolationList(list.value)
  appealDialogVisible.value = false
  ElMessage.success('申诉已提交')
}

function editGoods(row: DttViolationItem) {
  router.push({ path: '/goods_list', query: { editGoodsId: row.goodsId } })
}
</script>

<style scoped lang="scss">
.violation-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-right: 64px;
}

.ktt-card {
  background: #fff;
  border-radius: 4px;
  padding: 18px 18px;
  border: 1px solid #f0f2f5;
}

.filter-grid {
  display: grid;
  grid-template-columns: repeat(3, max-content);
  row-gap: 14px;
  column-gap: 24px;
  align-items: center;
}

.filter-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-label {
  width: 84px;
  text-align: right;
  font-size: 13px;
  color: #333;
  white-space: nowrap;
}

.filter-actions {
  padding-left: 16px;
}

.tab-group {
  display: inline-flex;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 16px;
}

.tab-btn {
  height: 32px;
  padding: 0 14px;
  border: none;
  border-right: 1px solid #dcdfe6;
  background: #fff;
  color: #333;
  font-size: 13px;
  cursor: pointer;

  &:last-child {
    border-right: none;
  }

  &.active {
    color: var(--el-color-primary);
    box-shadow: inset 0 0 0 1px var(--el-color-primary);
    background: #fff;
    font-weight: 500;
  }
}

.violation-table {
  font-size: 12px;

  :deep(.el-table__cell) {
    padding: 8px 0;
  }

  :deep(.cell) {
    padding: 0 6px;
    line-height: 1.45;
  }

  :deep(th.el-table__cell .cell) {
    white-space: nowrap;
    font-size: 12px;
    padding: 0 5px;
  }
}

.th-help {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  white-space: nowrap;
}

.help-icon {
  color: #8c8c8c;
  font-size: 12px;
  flex-shrink: 0;
}

.status-text {
  font-size: 12px;
  white-space: nowrap;
  &.is-warn {
    color: #f97316;
  }
  &.is-ok {
    color: #16a34a;
  }
  &.is-muted {
    color: #6b7280;
  }
}

.row-actions-vertical {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
}

.link-btn {
  border: none;
  background: transparent;
  color: #2563eb;
  font-size: 12px;
  cursor: pointer;
  padding: 0;
  white-space: nowrap;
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
</style>
