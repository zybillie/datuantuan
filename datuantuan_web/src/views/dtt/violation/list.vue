<template>
  <KttListPage
    spec-key="violation_list"
    :tabs="tabs"
    :filters="[]"
    :toolbar-buttons="[]"
    :columns="columns"
    :rows="filteredViolations"
    @tab-change="(tab) => (activeTab = tab)"
  >
    <template #filter-extra>
      <el-form-item label="处罚对象">
        <el-select v-model="query.targetType" placeholder="请选择" clearable style="width: 130px">
          <el-option label="商品" value="商品" />
          <el-option label="店铺" value="店铺" />
          <el-option label="团购" value="团购" />
        </el-select>
      </el-form-item>
      <el-form-item label="团购名称">
        <el-input v-model="query.groupName" placeholder="请输入团购名称" clearable style="width: 170px" />
      </el-form-item>
      <el-form-item label="商品名称">
        <el-input v-model="query.goodsName" placeholder="请输入商品名称" clearable style="width: 170px" />
      </el-form-item>
      <el-form-item label="商品ID">
        <el-input v-model="query.goodsId" placeholder="请输入商品ID" clearable style="width: 160px" />
      </el-form-item>
      <el-form-item label="限制开始时间">
        <el-date-picker
          v-model="query.startRange"
          type="daterange"
          range-separator="~"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="YYYY/MM/DD"
          style="width: 240px"
        />
      </el-form-item>
      <el-form-item label="限制结束时间">
        <el-date-picker
          v-model="query.endRange"
          type="daterange"
          range-separator="~"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="YYYY/MM/DD"
          style="width: 240px"
        />
      </el-form-item>
      <el-form-item label="处罚状态">
        <el-select v-model="query.status" placeholder="请选择" clearable style="width: 140px">
          <el-option v-for="st in statusOptions" :key="st" :label="st" :value="st" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="applyQuery">查询</el-button>
        <el-button @click="resetQuery">重置</el-button>
      </el-form-item>
    </template>

    <template #cell-groupName="{ row }">
      <el-button link type="primary" @click="router.push('/mall')">{{ row.groupName }}</el-button>
    </template>

    <template #cell-status="{ row }">
      <el-tag :type="statusTagType(row.status)">{{ row.status }}</el-tag>
    </template>

    <template #row-actions="{ row }">
      <el-button link type="primary" size="small" @click="openAppeal(row)">去申诉</el-button>
      <el-button link type="primary" size="small" @click="editGoods(row)">编辑商品</el-button>
    </template>

    <template #dialogs>
      <el-dialog v-model="appealDialogVisible" title="提交违规申诉" width="520px">
        <el-form :model="appealForm" label-width="96px">
          <el-form-item label="违规编号">{{ appealTarget?.violationNo }}</el-form-item>
          <el-form-item label="违规商品">{{ appealTarget?.goodsName }}</el-form-item>
          <el-form-item label="违规类型">{{ appealTarget?.violationType }}</el-form-item>
          <el-form-item label="申诉说明" required>
            <el-input
              v-model="appealForm.reason"
              type="textarea"
              :rows="4"
              placeholder="请说明已整改内容，例如已更换合规商品主图/包装图并补充相关资质证明"
            />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="appealDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitAppeal">提交申诉</el-button>
        </template>
      </el-dialog>
    </template>
  </KttListPage>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import KttListPage from '@/components/dtt/KttListPage.vue'
import type { KttColumnSpec } from '@/types/kttSpec'
import { getViolationList, setViolationList, type DttViolationItem } from '@/api/dtt/coreData'

const router = useRouter()
const list = ref<DttViolationItem[]>(getViolationList())

const tabs = ['全部', '待申诉', '待完善资料', '处理中', '申诉成功', '申诉失败', '确认违规', '超时未申诉']
const statusOptions = ['待处理', '生效中', '已结束/已处置']
const activeTab = ref('全部')

const columns: KttColumnSpec[] = [
  { prop: 'violationNo', label: '违规编号', width: 130 },
  { prop: 'targetType', label: '处罚对象', width: 90, align: 'center' },
  { prop: 'groupName', label: '团购名称', width: 120 },
  { prop: 'goodsName', label: '商品名称', minWidth: 200 },
  { prop: 'goodsId', label: '商品ID', width: 145 },
  { prop: 'punishContent', label: '处罚内容', width: 110 },
  { prop: 'violationType', label: '违规类型', minWidth: 220 },
  { prop: 'suggestion', label: '整改建议', minWidth: 180 },
  { prop: 'limitStartTime', label: '限制开始时间', width: 165 },
  { prop: 'limitEndTime', label: '限制结束时间', width: 165 },
  { prop: 'status', label: '处罚状态', width: 110, align: 'center' },
  { prop: '_actions', label: '操作', fixed: 'right', minWidth: 150 }
]

const query = reactive({
  targetType: '',
  groupName: '',
  goodsName: '',
  goodsId: '',
  startRange: [] as string[],
  endRange: [] as string[],
  status: ''
})
const applied = reactive({ ...query })

const filteredViolations = computed(() => {
  return list.value.filter((item) => {
    if (activeTab.value !== '全部') {
      if (activeTab.value === '待申诉' && !(item.status === '待申诉' || item.status === '生效中')) return false
      if (activeTab.value !== '待申诉' && item.status !== activeTab.value) return false
    }
    if (applied.targetType && item.targetType !== applied.targetType) return false
    if (applied.groupName && !item.groupName.includes(applied.groupName)) return false
    if (applied.goodsName && !item.goodsName.includes(applied.goodsName)) return false
    if (applied.goodsId && !item.goodsId.includes(applied.goodsId)) return false
    if (applied.status) {
      if (applied.status === '待处理' && !['待处理', '待申诉', '待完善资料', '处理中'].includes(item.status)) return false
      if (applied.status === '生效中' && item.status !== '生效中') return false
      if (applied.status === '已结束/已处置' && !['已结束/已处置', '申诉成功', '申诉失败', '确认违规', '超时未申诉'].includes(item.status)) return false
    }
    return true
  })
})

function applyQuery() {
  Object.assign(applied, {
    ...query,
    groupName: query.groupName.trim(),
    goodsName: query.goodsName.trim(),
    goodsId: query.goodsId.trim()
  })
}

function resetQuery() {
  query.targetType = ''
  query.groupName = ''
  query.goodsName = ''
  query.goodsId = ''
  query.startRange = []
  query.endRange = []
  query.status = ''
  applyQuery()
}

function statusTagType(status: string) {
  if (status === '生效中' || status === '申诉失败' || status === '确认违规') return 'danger'
  if (status === '处理中' || status === '待申诉' || status === '待完善资料') return 'warning'
  if (status === '申诉成功') return 'success'
  return 'info'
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
  list.value = list.value.map((v) =>
    v.id === appealTarget.value!.id
      ? { ...v, status: '处理中', appealReason: appealForm.reason.trim() }
      : v
  )
  setViolationList(list.value)
  appealDialogVisible.value = false
  ElMessage.success('申诉已提交，状态更新为「处理中」')
}

function editGoods(row: DttViolationItem) {
  router.push({ path: '/goods_list', query: { editGoodsId: row.goodsId } })
}
</script>