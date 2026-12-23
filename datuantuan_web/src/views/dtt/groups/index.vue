<template>
  <KttListPage
    spec-key="groups"
    :filters="[]"
    :toolbar-buttons="[]"
    :columns="columns"
    :rows="filteredGroups"
    :selectable="true"
    @selection-change="(rows) => (selectedRows = rows as DttGroupActivity[])"
  >
    <template #header-sub>
      <span class="sub-count">共有 {{ filteredGroups.length }} 个团购{{ showRecycle ? '（回收站）' : '' }}</span>
    </template>

    <template #filter-extra>
      <el-form-item label="团购类型">
        <el-select v-model="query.type" style="width: 130px">
          <el-option v-for="opt in groupTypeOptions" :key="opt" :label="opt" :value="opt" />
        </el-select>
      </el-form-item>
      <el-form-item label="团购发布时间">
        <el-select v-model="query.publishPreset" style="width: 120px">
          <el-option v-for="opt in timePresetOptions" :key="opt" :label="opt" :value="opt" />
        </el-select>
        <el-date-picker
          v-if="query.publishPreset === '自定义'"
          v-model="query.publishRange"
          type="datetimerange"
          range-separator="~"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          value-format="YYYY-MM-DD HH:mm:ss"
          style="width: 310px; margin-left: 8px"
        />
      </el-form-item>
      <el-form-item label="团购结束时间">
        <el-select v-model="query.endPreset" style="width: 120px">
          <el-option v-for="opt in timePresetOptions" :key="opt" :label="opt" :value="opt" />
        </el-select>
        <el-date-picker
          v-if="query.endPreset === '自定义'"
          v-model="query.endRange"
          type="datetimerange"
          range-separator="~"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          value-format="YYYY-MM-DD HH:mm:ss"
          style="width: 310px; margin-left: 8px"
        />
      </el-form-item>
      <el-form-item label="团购分类">
        <el-select v-model="query.category" style="width: 130px">
          <el-option v-for="c in groupCategoryOptions" :key="c" :label="c" :value="c" />
        </el-select>
      </el-form-item>
      <el-form-item label="团购状态">
        <el-select v-model="query.status" style="width: 120px">
          <el-option v-for="st in groupStatusOptions" :key="st" :label="st" :value="st" />
        </el-select>
      </el-form-item>
      <el-form-item label="团购搜索">
        <el-input v-model="query.keyword" placeholder="请输入团购名称搜索" clearable style="width: 190px" />
      </el-form-item>
      <el-form-item label="商品ID">
        <el-input v-model="query.goodsId" placeholder="请输入商品ID搜索" clearable style="width: 170px" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="applyQuery">查询</el-button>
        <el-button @click="resetQuery">重置</el-button>
      </el-form-item>
    </template>

    <template #toolbar-left>
      <el-button type="primary" @click="openGroupDialog()">一键开团</el-button>
      <el-button :disabled="selectedRows.length === 0" @click="batchCatDialogVisible = true">批量移动分类</el-button>
      <el-button :disabled="selectedRows.length === 0" @click="batchEditDialogVisible = true">批量编辑</el-button>
      <el-button :disabled="selectedRows.length === 0" @click="batchCancelTop">批量取消置顶</el-button>
      <el-button :type="showRecycle ? 'warning' : 'default'" @click="showRecycle = !showRecycle">
        {{ showRecycle ? '返回团购列表' : `回收站 (${recycleCount})` }}
      </el-button>
    </template>

    <template #cell-title="{ row }">
      <div class="group-title-cell">
        <div class="group-title-top">
          <el-tag size="small" :type="row.status === '进行中' ? 'success' : row.status === '已结束' ? 'info' : 'warning'">
            {{ row.status }}
          </el-tag>
          <el-tag size="small" effect="plain">{{ row.type }}</el-tag>
          <el-tag size="small" type="danger" effect="plain">{{ row.category }}</el-tag>
          <span class="group-name">{{ row.title }}</span>
        </div>
        <div class="group-meta">
          <span>发布：{{ row.publishTime }}</span>
          <span>结束：{{ row.endTime }}</span>
          <span>关联商品：{{ row.goodsIds.length }} 件</span>
          <span>订单：{{ row.orderCount }} 笔</span>
          <span>成交额：¥{{ Number(row.gmv).toFixed(2) }}</span>
          <span>浏览：{{ row.viewCount }}</span>
        </div>
      </div>
    </template>

    <template #row-actions="{ row }">
      <template v-if="!showRecycle">
        <el-button link type="primary" size="small" @click="openGroupDialog(row)">编辑</el-button>
        <el-button link type="primary" size="small" @click="copyGroup(row)">复制开团</el-button>
        <el-button link type="primary" size="small" @click="shareGroup(row)">分享</el-button>
        <el-button link type="danger" size="small" @click="moveToRecycle(row)">移入回收站</el-button>
      </template>
      <template v-else>
        <el-button link type="success" size="small" @click="restoreGroup(row)">恢复</el-button>
        <el-button link type="danger" size="small" @click="hardDeleteGroup(row)">彻底删除</el-button>
      </template>
    </template>

    <template #dialogs>
      <!-- 一键开团 / 编辑团购 -->
      <el-dialog v-model="groupDialogVisible" :title="editingId ? '编辑团购活动' : '一键开团'" width="640px" destroy-on-close>
        <el-form ref="groupFormRef" :model="groupForm" :rules="groupRules" label-width="100px">
          <el-form-item label="团购标题" prop="title">
            <el-input v-model="groupForm.title" placeholder="请输入团购活动标题" />
          </el-form-item>
          <el-form-item label="团购类型" prop="type">
            <el-select v-model="groupForm.type" style="width: 220px">
              <el-option label="普通团购" value="普通团购" />
              <el-option label="帮卖团购" value="帮卖团购" />
              <el-option label="秒杀团购" value="秒杀团购" />
              <el-option label="报名接龙" value="报名接龙" />
            </el-select>
          </el-form-item>
          <el-form-item label="团购分类" prop="category">
            <el-select v-model="groupForm.category" style="width: 220px">
              <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
            </el-select>
          </el-form-item>
          <el-form-item label="活动状态">
            <el-radio-group v-model="groupForm.status">
              <el-radio label="进行中">进行中</el-radio>
              <el-radio label="未开始">未开始</el-radio>
              <el-radio label="已结束">已结束</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="发布时间">
            <el-date-picker v-model="groupForm.publishTime" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" style="width: 240px" />
          </el-form-item>
          <el-form-item label="结束时间">
            <el-date-picker v-model="groupForm.endTime" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" style="width: 240px" />
          </el-form-item>
          <el-form-item label="选择团购商品">
            <el-select v-model="groupForm.goodsIds" multiple filterable placeholder="从商品库选择商品" style="width: 100%">
              <el-option
                v-for="g in allGoods"
                :key="g.goodsId"
                :label="`${g.title} (¥${g.price})`"
                :value="g.goodsId"
              />
            </el-select>
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="groupDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveGroup">{{ editingId ? '保存修改' : '立即发布' }}</el-button>
        </template>
      </el-dialog>

      <!-- 批量移动分类 -->
      <el-dialog v-model="batchCatDialogVisible" title="批量移动分类" width="380px">
        <el-select v-model="batchCat" style="width: 100%">
          <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
        </el-select>
        <template #footer>
          <el-button @click="batchCatDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="confirmBatchCat">确定</el-button>
        </template>
      </el-dialog>

      <!-- 批量编辑状态 -->
      <el-dialog v-model="batchEditDialogVisible" title="批量编辑团购状态" width="380px">
        <el-select v-model="batchStatus" style="width: 100%">
          <el-option label="进行中" value="进行中" />
          <el-option label="未开始" value="未开始" />
          <el-option label="已结束" value="已结束" />
        </el-select>
        <template #footer>
          <el-button @click="batchEditDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="confirmBatchEdit">确定</el-button>
        </template>
      </el-dialog>
    </template>
  </KttListPage>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox, type FormInstance } from 'element-plus'
import KttListPage from '@/components/dtt/KttListPage.vue'
import type { KttColumnSpec } from '@/types/kttSpec'
import {
  getCategories,
  getGoodsList,
  getGroupList,
  setGroupList,
  type DttGroupActivity
} from '@/api/dtt/coreData'

const route = useRoute()
const groups = ref<DttGroupActivity[]>(getGroupList())
const allGoods = ref(getGoodsList())
const categories = ref(getCategories())
const selectedRows = ref<DttGroupActivity[]>([])
const showRecycle = ref(false)

const columns: KttColumnSpec[] = [
  { prop: '_index', label: '序号', type: 'index', width: 64 },
  { prop: 'title', label: '团购标题', minWidth: 460 },
  { prop: '_actions', label: '操作', fixed: 'right', minWidth: 230 }
]

const groupTypeOptions = ['全部类型', '我发布的', '我帮卖的']
const timePresetOptions = ['全部', '今日', '近7天', '近30天', '自定义']
const groupCategoryOptions = [
  '全部', '未分类', '家居生活', '数码电器', '美妆个护', '母婴用品',
  '食品保健', '运动户外', '水果生鲜', '虚拟商品', '服饰鞋包', '内衣配件'
]
const groupStatusOptions = ['全部', '跟团中', '预览中', '未开始', '已结束']

const query = reactive({
  type: '全部类型',
  publishPreset: '全部',
  publishRange: [] as string[],
  endPreset: '全部',
  endRange: [] as string[],
  category: '全部',
  status: '全部',
  keyword: '',
  goodsId: ''
})
const applied = reactive({ ...query })

const recycleCount = computed(() => groups.value.filter((g) => g.status === '回收站').length)

const filteredGroups = computed(() => {
  return groups.value.filter((g) => {
    if (showRecycle.value ? g.status !== '回收站' : g.status === '回收站') return false
    if (applied.type && applied.type !== '全部类型') {
      if (applied.type === '我帮卖的' && g.type !== '帮卖团购') return false
      if (applied.type === '我发布的' && g.type === '帮卖团购') return false
    }
    if (applied.category && applied.category !== '全部' && g.category !== applied.category) return false
    if (applied.status && applied.status !== '全部') {
      const normalized = g.status === '进行中' ? '跟团中' : g.status
      if (normalized !== applied.status) return false
    }
    if (applied.keyword && !g.title.toLowerCase().includes(applied.keyword.toLowerCase())) return false
    if (applied.goodsId && !g.goodsIds.some((id) => id.includes(applied.goodsId))) return false
    if (applied.publishRange?.length === 2) {
      if (g.publishTime < applied.publishRange[0] || g.publishTime > applied.publishRange[1]) return false
    }
    if (applied.endRange?.length === 2) {
      if (g.endTime < applied.endRange[0] || g.endTime > applied.endRange[1]) return false
    }
    return true
  })
})

function applyQuery() {
  Object.assign(applied, {
    ...query,
    keyword: query.keyword.trim(),
    goodsId: query.goodsId.trim()
  })
}
function resetQuery() {
  query.type = '全部类型'
  query.publishPreset = '全部'
  query.publishRange = []
  query.endPreset = '全部'
  query.endRange = []
  query.category = '全部'
  query.status = '全部'
  query.keyword = ''
  query.goodsId = ''
  applyQuery()
}

function batchCancelTop() {
  ElMessage.success(`已取消置顶 ${selectedRows.value.length} 个团购`)
}

function persist(next: DttGroupActivity[]) {
  groups.value = next
  setGroupList(next)
}

// Create/Edit Group
const groupDialogVisible = ref(false)
const editingId = ref<string | null>(null)
const groupFormRef = ref<FormInstance>()
const groupForm = reactive({
  title: '',
  type: '普通团购' as DttGroupActivity['type'],
  category: '时令鲜果',
  status: '进行中' as '进行中' | '未开始' | '已结束',
  publishTime: '2026-12-23 10:00:00',
  endTime: '2026-12-30 23:59:59',
  goodsIds: [] as string[]
})
const groupRules = {
  title: [{ required: true, message: '请输入团购标题', trigger: 'blur' }]
}

function openGroupDialog(row?: DttGroupActivity, prefillGoodsIds?: string[]) {
  if (row) {
    editingId.value = row.id
    Object.assign(groupForm, {
      title: row.title,
      type: row.type,
      category: row.category,
      status: row.status === '回收站' ? '进行中' : row.status,
      publishTime: row.publishTime,
      endTime: row.endTime,
      goodsIds: [...row.goodsIds]
    })
  } else {
    editingId.value = null
    Object.assign(groupForm, {
      title: '',
      type: '普通团购',
      category: categories.value[0] || '时令鲜果',
      status: '进行中',
      publishTime: new Date().toISOString().slice(0, 19).replace('T', ' '),
      endTime: '2026-12-30 23:59:59',
      goodsIds: prefillGoodsIds || []
    })
  }
  groupDialogVisible.value = true
}

async function saveGroup() {
  const ok = await groupFormRef.value?.validate().catch(() => false)
  if (!ok) return
  if (editingId.value) {
    persist(groups.value.map((g) => (g.id === editingId.value ? { ...g, ...groupForm } : g)))
    ElMessage.success('团购活动已更新')
  } else {
    const item: DttGroupActivity = {
      id: `act_${Date.now()}`,
      ...groupForm,
      orderCount: 0,
      gmv: 0,
      viewCount: 1
    }
    persist([item, ...groups.value])
    ElMessage.success('一键开团成功')
  }
  groupDialogVisible.value = false
}

function copyGroup(row: DttGroupActivity) {
  const copy: DttGroupActivity = {
    ...row,
    id: `act_${Date.now()}`,
    title: `${row.title}（复制）`,
    orderCount: 0,
    gmv: 0,
    viewCount: 0
  }
  persist([copy, ...groups.value])
  ElMessage.success('已复制团购活动')
}

function shareGroup(row: DttGroupActivity) {
  const url = `${window.location.origin}/groups?activity=${row.id}`
  navigator.clipboard?.writeText(url).catch(() => {})
  ElMessage.success('已复制团购分享链接')
}

function moveToRecycle(row: DttGroupActivity) {
  persist(groups.value.map((g) => (g.id === row.id ? { ...g, status: '回收站' } : g)))
  ElMessage.success('已移入回收站')
}

function restoreGroup(row: DttGroupActivity) {
  persist(groups.value.map((g) => (g.id === row.id ? { ...g, status: '进行中' } : g)))
  ElMessage.success('已恢复团购活动')
}

async function hardDeleteGroup(row: DttGroupActivity) {
  await ElMessageBox.confirm(`确认彻底删除「${row.title}」吗？`, '删除确认', { type: 'warning' })
  persist(groups.value.filter((g) => g.id !== row.id))
  ElMessage.success('已彻底删除')
}

// Batch ops
const batchCatDialogVisible = ref(false)
const batchCat = ref(categories.value[0] || '时令鲜果')
function confirmBatchCat() {
  const ids = new Set(selectedRows.value.map((r) => r.id))
  persist(groups.value.map((g) => (ids.has(g.id) ? { ...g, category: batchCat.value } : g)))
  batchCatDialogVisible.value = false
  ElMessage.success('批量移动分类完成')
}

const batchEditDialogVisible = ref(false)
const batchStatus = ref<'进行中' | '未开始' | '已结束'>('进行中')
function confirmBatchEdit() {
  const ids = new Set(selectedRows.value.map((r) => r.id))
  persist(groups.value.map((g) => (ids.has(g.id) ? { ...g, status: batchStatus.value } : g)))
  batchEditDialogVisible.value = false
  ElMessage.success('批量状态更新完成')
}

onMounted(() => {
  const prefill = String(route.query.createWithGoods || '')
  if (prefill) {
    openGroupDialog(undefined, prefill.split(',').filter(Boolean))
  }
})
</script>

<style scoped lang="scss">
.sub-count {
  font-size: 13px;
  color: #6b7280;
}
.group-title-cell {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.group-title-top {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.group-name {
  font-weight: 500;
  color: #111827;
}
.group-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 12px;
  color: #6b7280;
}
</style>