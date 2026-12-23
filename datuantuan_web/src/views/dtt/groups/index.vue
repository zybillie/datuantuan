<template>
  <div class="groups-page">
    <!-- 顶部筛选区（严格对齐原站两行布局 + 操作行） -->
    <el-card shadow="never" class="filter-card">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="团购类型">
          <el-select v-model="query.type" style="width: 150px">
            <el-option v-for="opt in groupTypeOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
        </el-form-item>
        <el-form-item label="团购发布时间">
          <el-select v-model="query.publishPreset" style="width: 110px">
            <el-option v-for="opt in timePresetOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
          <el-date-picker
            v-model="query.publishRange"
            type="datetimerange"
            range-separator="~"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 260px; margin-left: 6px"
          />
        </el-form-item>
        <el-form-item label="团购结束时间">
          <el-select v-model="query.endPreset" style="width: 110px">
            <el-option v-for="opt in timePresetOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
          <el-date-picker
            v-model="query.endRange"
            type="datetimerange"
            range-separator="~"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 260px; margin-left: 6px"
          />
        </el-form-item>
        <el-form-item label="团购分类">
          <el-select v-model="query.category" style="width: 150px">
            <el-option v-for="c in groupCategoryOptions" :key="c" :label="c" :value="c" />
          </el-select>
        </el-form-item>
        <el-form-item label="团购搜索">
          <el-select v-model="query.status" style="width: 108px; margin-right: 6px">
            <el-option v-for="st in groupStatusOptions" :key="st" :label="st" :value="st" />
          </el-select>
          <el-input v-model="query.keyword" placeholder="请输入团购名称搜索" clearable style="width: 210px" />
        </el-form-item>
        <el-form-item label="商品ID">
          <el-input v-model="query.goodsId" placeholder="请输入商品ID搜索" clearable style="width: 200px" />
        </el-form-item>
      </el-form>

      <div class="filter-actions">
        <el-button type="success" @click="applyQuery">查询</el-button>
        <el-button @click="resetQuery">重置</el-button>
        <el-divider direction="vertical" />
        <el-button type="success" @click="openGroupDialog()">+ 一键开团</el-button>
      </div>
    </el-card>

    <!-- 次级工具栏：左「默认排序 + 共有 N 个团购」，右「批量移动分类 / 批量编辑 / 批量取消置顶 / 回收站」 -->
    <div class="list-toolbar">
      <div class="toolbar-left">
        <el-select v-model="sortBy" style="width: 150px">
          <el-option label="默认排序" value="default" />
          <el-option label="按发布时间倒序" value="publishDesc" />
          <el-option label="按结束时间倒序" value="endDesc" />
          <el-option label="按实际收入倒序" value="incomeDesc" />
        </el-select>
        <span class="total-count">共有 {{ filteredGroups.length }} 个团购{{ showRecycle ? '（回收站）' : '' }}</span>
      </div>

      <div class="toolbar-right">
        <el-badge value="新" class="toolbar-badge">
          <el-button :disabled="selectedIds.length === 0" @click="batchCatDialogVisible = true">批量移动分类</el-button>
        </el-badge>
        <el-button :disabled="selectedIds.length === 0" @click="batchEditDialogVisible = true">批量编辑</el-button>
        <el-button :disabled="selectedIds.length === 0" @click="batchCancelTop">批量取消置顶</el-button>
        <el-button :type="showRecycle ? 'warning' : 'default'" @click="showRecycle = !showRecycle">
          {{ showRecycle ? '返回团购列表' : recycleCount > 0 ? `回收站 (${recycleCount})` : '回收站' }}
        </el-button>
      </div>
    </div>

    <!-- 卡片式列表（严格对齐原站 groups_live.png） -->
    <div v-if="filteredGroups.length > 0" class="group-card-grid">
      <div v-for="item in filteredGroups" :key="item.id" class="group-card" :class="{ selected: selectedIds.includes(item.id) }">
        <div class="card-top">
          <div class="card-title-row">
            <el-checkbox
              :model-value="selectedIds.includes(item.id)"
              @change="(v: any) => toggleSelect(item.id, Boolean(v))"
              @click.stop
            />
            <span class="card-title" @click="goDetail(item)">
              <el-tag v-if="pinnedIds.includes(item.id)" size="small" type="danger" effect="dark" style="margin-right: 4px">置顶</el-tag>
              <el-tag v-if="markedMap[item.id]" size="small" type="warning" effect="plain" style="margin-right: 4px">{{ markedMap[item.id] }}</el-tag>
              {{ item.title }}
            </span>
          </div>
          <span class="card-arrow" @click="goDetail(item)">&gt;</span>
        </div>

        <div class="card-price-row">
          <span class="card-price">¥{{ formatCardPrice(item) }}</span>
          <span class="card-time">{{ item.publishTime }}</span>
        </div>

        <div class="card-thumb-row" @click="goDetail(item)">
          <div class="thumb-placeholder">
            <span class="thumb-badge">{{ item.category || '团购' }}</span>
            <span class="thumb-text">{{ item.title.slice(0, 6) }}</span>
          </div>
        </div>

        <div class="card-stats">
          <div class="stat-col">
            <div class="stat-num income">{{ formatActualIncome(item.gmv) }}</div>
            <div class="stat-label">实际收入(元)</div>
          </div>
          <div class="stat-col">
            <div class="stat-num">{{ item.orderCount }}</div>
            <div class="stat-label">已跟团</div>
          </div>
          <div class="stat-col">
            <div class="stat-num">{{ item.viewCount }}</div>
            <div class="stat-label">已浏览</div>
          </div>
          <div class="stat-col stat-link-col">
            <el-button link type="info" class="data-detail-btn" @click="goDataDetail(item)">团数据详情 &gt;</el-button>
          </div>
        </div>

        <div class="card-footer">
          <el-tag size="small" :type="statusTagType(item.status)" effect="light" class="status-pill">
            {{ displayStatus(item.status) }}
          </el-tag>

          <div v-if="!showRecycle" class="card-actions">
            <el-popover placement="top" :width="210" trigger="click">
              <template #reference>
                <el-button size="small">手机查看</el-button>
              </template>
              <div class="mini-qr-pop">
                <div class="mini-qr-box">小程序码</div>
                <div class="mini-qr-title">{{ item.title }}</div>
                <div class="mini-qr-tip">微信扫码打开团购活动</div>
              </div>
            </el-popover>

            <el-button size="small" @click="goOrders(item)">订单管理</el-button>

            <el-dropdown trigger="click" @command="(cmd: string) => handleManageCommand(cmd, item)">
              <el-button size="small">团管理</el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="bindSupplier">关联供货商</el-dropdown-item>
                  <el-dropdown-item command="edit">修改团信息</el-dropdown-item>
                  <el-dropdown-item command="end">结束团</el-dropdown-item>
                  <el-dropdown-item command="copy">复制团</el-dropdown-item>
                  <el-dropdown-item command="delete">删除团</el-dropdown-item>
                  <el-dropdown-item command="hide">隐藏团</el-dropdown-item>
                  <el-dropdown-item command="mark">标记团</el-dropdown-item>
                  <el-dropdown-item command="pin">{{ pinnedIds.includes(item.id) ? '取消置顶' : '置顶' }}</el-dropdown-item>
                  <el-dropdown-item command="logs">查看操作记录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>

          <div v-else class="card-actions">
            <el-button size="small" type="success" plain @click="restoreGroup(item)">恢复</el-button>
            <el-button size="small" type="danger" plain @click="hardDeleteGroup(item)">彻底删除</el-button>
          </div>
        </div>
      </div>
    </div>

    <el-empty v-else description="暂无数据" />

    <div class="bottom-summary">共有 {{ filteredGroups.length }} 条</div>

    <!-- 一键开团 / 修改团信息 -->
    <el-dialog v-model="groupDialogVisible" :title="editingId ? '修改团信息' : '一键开团'" width="640px" destroy-on-close>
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
            <el-option v-for="c in groupCategoryOptions.slice(1)" :key="c" :label="c" :value="c" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动状态">
          <el-radio-group v-model="groupForm.status">
            <el-radio label="进行中">跟团中</el-radio>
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
            <el-option v-for="g in allGoods" :key="g.goodsId" :label="`${g.title} (¥${g.price})`" :value="g.goodsId" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="groupDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveGroup">确定</el-button>
      </template>
    </el-dialog>

    <!-- 批量移动分类 -->
    <el-dialog v-model="batchCatDialogVisible" title="批量移动分类" width="420px">
      <el-form label-width="90px">
        <el-form-item label="已选活动">
          <span>{{ selectedIds.length }} 个团购活动</span>
        </el-form-item>
        <el-form-item label="目标分类">
          <el-select v-model="batchTargetCategory" style="width: 100%">
            <el-option v-for="c in groupCategoryOptions.slice(1)" :key="c" :label="c" :value="c" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="batchCatDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmBatchCategory">确定</el-button>
      </template>
    </el-dialog>

    <!-- 批量编辑 -->
    <el-dialog v-model="batchEditDialogVisible" title="批量编辑团购状态" width="420px">
      <el-form label-width="90px">
        <el-form-item label="已选活动">
          <span>{{ selectedIds.length }} 个团购活动</span>
        </el-form-item>
        <el-form-item label="修改状态为">
          <el-radio-group v-model="batchTargetStatus">
            <el-radio label="进行中">跟团中</el-radio>
            <el-radio label="未开始">未开始</el-radio>
            <el-radio label="已结束">已结束</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="batchEditDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmBatchEdit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 关联供货商 -->
    <el-dialog v-model="supplierDialogVisible" title="关联供货商" width="420px">
      <el-form label-width="86px">
        <el-form-item label="当前团购">
          <span>{{ activeItem?.title }}</span>
        </el-form-item>
        <el-form-item label="选择供货商">
          <el-select v-model="selectedSupplier" placeholder="请选择供货商" style="width: 100%">
            <el-option label="默认自营供货" value="默认自营供货" />
            <el-option label="鲜果邻里严选供应链" value="鲜果邻里严选供应链" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="supplierDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmBindSupplier">确定</el-button>
      </template>
    </el-dialog>

    <!-- 标记团 -->
    <el-dialog v-model="markDialogVisible" title="标记团" width="400px">
      <el-input v-model="markText" placeholder="请输入团购标记（如：重点团、清仓团）" maxlength="12" show-word-limit />
      <template #footer>
        <el-button @click="markDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmMark">确定</el-button>
      </template>
    </el-dialog>

    <!-- 查看操作记录 -->
    <el-dialog v-model="logsDialogVisible" :title="`操作记录 - ${activeItem?.title || ''}`" width="540px">
      <el-table :data="activeLogs" border empty-text="暂无操作记录">
        <el-table-column prop="time" label="操作时间" width="170" />
        <el-table-column prop="operator" label="操作人" width="100" />
        <el-table-column prop="action" label="操作内容" min-width="180" />
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox, type FormInstance } from 'element-plus'
import {
  getGoodsList,
  getGroupList,
  saveGroupList,
  type DttGroupActivity
} from '@/api/dtt/coreData'

const router = useRouter()

const groupTypeOptions = ['全部类型', '我发布的', '我帮卖的']
const timePresetOptions = ['全部', '今日', '近7天', '近30天', '自定义']
const groupCategoryOptions = [
  '全部',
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
const groupStatusOptions = ['全部', '跟团中', '预览中', '未开始', '已结束']

const allGoods = ref(getGoodsList())
const groups = ref<DttGroupActivity[]>(getGroupList())
const showRecycle = ref(false)
const sortBy = ref('default')
const selectedIds = ref<string[]>([])
const pinnedIds = ref<string[]>([])
const hiddenIds = ref<string[]>([])
const markedMap = reactive<Record<string, string>>({})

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
const appliedQuery = reactive({ ...query })

const recycleCount = computed(() => groups.value.filter((g) => g.status === '回收站').length)

function displayStatus(st: DttGroupActivity['status']) {
  return st === '进行中' ? '跟团中' : st
}

function statusTagType(st: DttGroupActivity['status']) {
  if (st === '进行中') return 'success'
  if (st === '已结束') return 'info'
  return 'warning'
}

function formatCardPrice(item: DttGroupActivity) {
  const firstGoods = allGoods.value.find((g) => item.goodsIds.includes(g.goodsId))
  if (firstGoods) return String(firstGoods.price)
  return item.gmv > 0 ? Number(item.gmv).toFixed(2) : '1'
}

function formatActualIncome(gmv: number) {
  const net = Number(gmv || 0) * 0.994
  return net.toFixed(2)
}

function matchesPreset(dateStr: string, preset: string, range: string[]) {
  if (!preset || preset === '全部') return true
  const ts = new Date(dateStr.replace(' ', 'T')).getTime()
  if (Number.isNaN(ts)) return true
  const now = Date.now()
  if (preset === '今日') return now - ts <= 86400000
  if (preset === '近7天') return now - ts <= 7 * 86400000
  if (preset === '近30天') return now - ts <= 30 * 86400000
  if (preset === '自定义' && range && range.length === 2) {
    const start = new Date(range[0].replace(' ', 'T')).getTime()
    const end = new Date(range[1].replace(' ', 'T')).getTime()
    return ts >= start && ts <= end
  }
  return true
}

const filteredGroups = computed(() => {
  const list = groups.value.filter((g) => {
    if (showRecycle.value ? g.status !== '回收站' : g.status === '回收站') return false
    if (hiddenIds.value.includes(g.id)) return false
    if (appliedQuery.type === '我帮卖的' && g.type !== '帮卖团购') return false
    if (appliedQuery.type === '我发布的' && g.type === '帮卖团购') return false
    if (appliedQuery.category !== '全部' && g.category !== appliedQuery.category) return false
    if (appliedQuery.status !== '全部') {
      const target = appliedQuery.status === '跟团中' ? '进行中' : appliedQuery.status
      if (g.status !== target) return false
    }
    if (appliedQuery.keyword && !g.title.toLowerCase().includes(appliedQuery.keyword.trim().toLowerCase())) return false
    if (appliedQuery.goodsId && !g.goodsIds.some((id) => id.includes(appliedQuery.goodsId.trim()))) return false
    if (!matchesPreset(g.publishTime, appliedQuery.publishPreset, appliedQuery.publishRange)) return false
    if (!matchesPreset(g.endTime, appliedQuery.endPreset, appliedQuery.endRange)) return false
    return true
  })

  return [...list].sort((a, b) => {
    const aPin = pinnedIds.value.includes(a.id) ? 1 : 0
    const bPin = pinnedIds.value.includes(b.id) ? 1 : 0
    if (aPin !== bPin) return bPin - aPin
    if (sortBy.value === 'publishDesc') return b.publishTime.localeCompare(a.publishTime)
    if (sortBy.value === 'endDesc') return b.endTime.localeCompare(a.endTime)
    if (sortBy.value === 'incomeDesc') return b.gmv - a.gmv
    return 0
  })
})

function applyQuery() {
  Object.assign(appliedQuery, { ...query, publishRange: [...query.publishRange], endRange: [...query.endRange] })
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

function toggleSelect(id: string, checked: boolean) {
  if (checked) {
    if (!selectedIds.value.includes(id)) selectedIds.value.push(id)
  } else {
    selectedIds.value = selectedIds.value.filter((x) => x !== id)
  }
}

function persist() {
  saveGroupList(groups.value)
}

function goDetail(item: DttGroupActivity) {
  router.push(`/groups/detail/${item.id}`)
}

function goDataDetail(item: DttGroupActivity) {
  router.push({ path: '/data/group_data/analysis/funds', query: { actNo: item.id } })
}

function goOrders(item: DttGroupActivity) {
  router.push({ path: '/orders/order_list', query: { activity_no: item.id } })
}

// 一键开团 / 修改团信息
const groupDialogVisible = ref(false)
const editingId = ref<string | null>(null)
const groupFormRef = ref<FormInstance>()
const groupForm = reactive({
  title: '',
  type: '普通团购' as DttGroupActivity['type'],
  category: '水果生鲜',
  status: '进行中' as '进行中' | '未开始' | '已结束',
  publishTime: '2026-12-23 11:00:00',
  endTime: '2026-12-30 23:59:59',
  goodsIds: [] as string[]
})
const groupRules = {
  title: [{ required: true, message: '请输入团购标题', trigger: 'blur' }]
}

function openGroupDialog(row?: DttGroupActivity) {
  editingId.value = row ? row.id : null
  if (row) {
    groupForm.title = row.title
    groupForm.type = row.type
    groupForm.category = row.category
    groupForm.status = row.status === '回收站' ? '进行中' : row.status
    groupForm.publishTime = row.publishTime
    groupForm.endTime = row.endTime
    groupForm.goodsIds = [...row.goodsIds]
  } else {
    groupForm.title = ''
    groupForm.type = '普通团购'
    groupForm.category = '水果生鲜'
    groupForm.status = '进行中'
    groupForm.publishTime = '2026-12-23 11:00:00'
    groupForm.endTime = '2026-12-30 23:59:59'
    groupForm.goodsIds = allGoods.value[0] ? [allGoods.value[0].goodsId] : []
  }
  groupDialogVisible.value = true
}

async function saveGroup() {
  const ok = await groupFormRef.value?.validate().catch(() => false)
  if (!ok) return
  if (editingId.value) {
    const idx = groups.value.findIndex((g) => g.id === editingId.value)
    if (idx !== -1) {
      groups.value[idx] = { ...groups.value[idx], ...groupForm, goodsIds: [...groupForm.goodsIds] }
    }
    ElMessage.success('团购活动已更新')
  } else {
    groups.value.unshift({
      id: `act_${Date.now()}`,
      title: groupForm.title.trim(),
      type: groupForm.type,
      category: groupForm.category,
      status: groupForm.status,
      publishTime: groupForm.publishTime,
      endTime: groupForm.endTime,
      goodsIds: [...groupForm.goodsIds],
      orderCount: 0,
      gmv: 0,
      viewCount: 1
    })
    ElMessage.success('一键开团成功')
  }
  persist()
  groupDialogVisible.value = false
}

// 9 项团管理菜单
const activeItem = ref<DttGroupActivity | null>(null)
const supplierDialogVisible = ref(false)
const selectedSupplier = ref('默认自营供货')
const markDialogVisible = ref(false)
const markText = ref('')
const logsDialogVisible = ref(false)
const activeLogs = ref<Array<{ time: string; operator: string; action: string }>>([])

function handleManageCommand(cmd: string, item: DttGroupActivity) {
  activeItem.value = item
  if (cmd === 'bindSupplier') {
    supplierDialogVisible.value = true
  } else if (cmd === 'edit') {
    openGroupDialog(item)
  } else if (cmd === 'end') {
    item.status = '已结束'
    persist()
    ElMessage.success(`已结束团购「${item.title}」`)
  } else if (cmd === 'copy') {
    groups.value.unshift({
      ...item,
      id: `act_${Date.now()}`,
      title: `${item.title}（复制）`,
      orderCount: 0,
      gmv: 0,
      viewCount: 0
    })
    persist()
    ElMessage.success('已复制新团购活动')
  } else if (cmd === 'delete') {
    item.status = '回收站'
    persist()
    ElMessage.success('已移入回收站')
  } else if (cmd === 'hide') {
    hiddenIds.value.push(item.id)
    ElMessage.success(`已隐藏团购「${item.title}」`)
  } else if (cmd === 'mark') {
    markText.value = markedMap[item.id] || ''
    markDialogVisible.value = true
  } else if (cmd === 'pin') {
    if (pinnedIds.value.includes(item.id)) {
      pinnedIds.value = pinnedIds.value.filter((x) => x !== item.id)
      ElMessage.success('已取消置顶')
    } else {
      pinnedIds.value.push(item.id)
      ElMessage.success('已置顶该团购')
    }
  } else if (cmd === 'logs') {
    activeLogs.value = [
      { time: item.publishTime, operator: '团长', action: `创建并发布团购「${item.title}」` }
    ]
    logsDialogVisible.value = true
  }
}

function confirmBindSupplier() {
  supplierDialogVisible.value = false
  ElMessage.success(`已关联供货商：${selectedSupplier.value}`)
}

function confirmMark() {
  if (activeItem.value) {
    markedMap[activeItem.value.id] = markText.value.trim()
  }
  markDialogVisible.value = false
  ElMessage.success('团购标记已更新')
}

// 批量操作
const batchCatDialogVisible = ref(false)
const batchTargetCategory = ref('水果生鲜')
const batchEditDialogVisible = ref(false)
const batchTargetStatus = ref<'进行中' | '未开始' | '已结束'>('进行中')

function confirmBatchCategory() {
  groups.value.forEach((g) => {
    if (selectedIds.value.includes(g.id)) g.category = batchTargetCategory.value
  })
  persist()
  batchCatDialogVisible.value = false
  ElMessage.success(`已将 ${selectedIds.value.length} 个团购移动至「${batchTargetCategory.value}」`)
}

function confirmBatchEdit() {
  groups.value.forEach((g) => {
    if (selectedIds.value.includes(g.id)) g.status = batchTargetStatus.value
  })
  persist()
  batchEditDialogVisible.value = false
  ElMessage.success(`已批量更新 ${selectedIds.value.length} 个团购状态`)
}

function batchCancelTop() {
  pinnedIds.value = pinnedIds.value.filter((id) => !selectedIds.value.includes(id))
  ElMessage.success(`已批量取消置顶（${selectedIds.value.length} 个活动）`)
}

function restoreGroup(item: DttGroupActivity) {
  item.status = '进行中'
  persist()
  ElMessage.success('已从回收站恢复')
}

async function hardDeleteGroup(item: DttGroupActivity) {
  await ElMessageBox.confirm(`确认彻底删除团购「${item.title}」吗？`, '提示', { type: 'warning' })
  groups.value = groups.value.filter((g) => g.id !== item.id)
  persist()
  ElMessage.success('已彻底删除')
}
</script>

<style scoped lang="scss">
.groups-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.filter-form {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
}
.filter-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}
.list-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.toolbar-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.total-count {
  font-size: 13px;
  color: #6b7280;
}
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.group-card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 410px));
  gap: 16px;
}
.group-card {
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: box-shadow 0.15s, border-color 0.15s;
  &:hover {
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
  }
  &.selected {
    border-color: #16a34a;
  }
}
.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.card-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  &:hover {
    color: #16a34a;
  }
}
.card-arrow {
  color: #9ca3af;
  cursor: pointer;
  font-size: 14px;
}
.card-price-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.card-price {
  font-size: 16px;
  font-weight: 700;
  color: #ef4444;
}
.card-time {
  font-size: 12px;
  color: #9ca3af;
}
.card-thumb-row {
  cursor: pointer;
}
.thumb-placeholder {
  width: 108px;
  height: 108px;
  border-radius: 6px;
  background: linear-gradient(135deg, #fff1eb 0%, #ffe4d6 100%);
  border: 1px solid #fed7aa;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px;
  text-align: center;
}
.thumb-badge {
  font-size: 11px;
  color: #ea580c;
  background: #fff;
  padding: 1px 6px;
  border-radius: 10px;
}
.thumb-text {
  font-size: 12px;
  font-weight: 600;
  color: #9a3412;
}
.card-stats {
  background: #f9fafb;
  border-radius: 6px;
  padding: 10px 12px;
  display: grid;
  grid-template-columns: 1.15fr 0.8fr 0.8fr 1.1fr;
  align-items: center;
  gap: 6px;
}
.stat-col {
  text-align: center;
}
.stat-num {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  &.income {
    color: #ef4444;
  }
}
.stat-label {
  font-size: 11px;
  color: #9ca3af;
  margin-top: 2px;
}
.stat-link-col {
  text-align: right;
}
.data-detail-btn {
  font-size: 12px;
}
.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 2px;
}
.card-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}
.mini-qr-pop {
  text-align: center;
}
.mini-qr-box {
  width: 128px;
  height: 128px;
  margin: 0 auto 8px;
  border: 2px dashed #16a34a;
  border-radius: 8px;
  background: #f0fdf4;
  color: #16a34a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}
.mini-qr-title {
  font-size: 13px;
  font-weight: 600;
  color: #111827;
}
.mini-qr-tip {
  font-size: 12px;
  color: #6b7280;
  margin-top: 2px;
}
.bottom-summary {
  text-align: right;
  font-size: 13px;
  color: #6b7280;
  padding-top: 4px;
}
</style>
