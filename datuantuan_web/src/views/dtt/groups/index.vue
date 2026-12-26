<template>
  <div class="groups-page">
    <!-- 顶部筛选区（严格对齐原站两行布局 + 操作行） -->
    <el-card shadow="never" class="filter-card">
      <div class="filter-rows">
        <div class="filter-row">
          <div class="filter-field">
            <span class="filter-label">团购类型</span>
            <el-select v-model="query.type" class="filter-select-sm">
              <el-option v-for="opt in groupTypeOptions" :key="opt" :label="opt" :value="opt" />
            </el-select>
          </div>
          <div class="filter-field">
            <span class="filter-label">团购发布时间</span>
            <div class="filter-combo">
              <el-select v-model="query.publishPreset" class="filter-preset">
                <el-option v-for="opt in timePresetOptions" :key="opt" :label="opt" :value="opt" />
              </el-select>
              <el-date-picker
                v-model="query.publishRange"
                type="datetimerange"
                range-separator="~"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                value-format="YYYY-MM-DD HH:mm:ss"
                class="filter-daterange"
              />
            </div>
          </div>
          <div class="filter-field">
            <span class="filter-label">团购结束时间</span>
            <div class="filter-combo">
              <el-select v-model="query.endPreset" class="filter-preset">
                <el-option v-for="opt in timePresetOptions" :key="opt" :label="opt" :value="opt" />
              </el-select>
              <el-date-picker
                v-model="query.endRange"
                type="datetimerange"
                range-separator="~"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                value-format="YYYY-MM-DD HH:mm:ss"
                class="filter-daterange"
              />
            </div>
          </div>
        </div>

        <div class="filter-row">
          <div class="filter-field">
            <span class="filter-label">团购分类</span>
            <el-select v-model="query.category" class="filter-select-sm">
              <el-option v-for="c in groupCategoryOptions" :key="c" :label="c" :value="c" />
            </el-select>
          </div>
          <div class="filter-field">
            <span class="filter-label">团购搜索</span>
            <div class="filter-combo">
              <el-select v-model="query.status" class="filter-preset">
                <el-option v-for="st in groupStatusOptions" :key="st" :label="st" :value="st" />
              </el-select>
              <el-input v-model="query.keyword" placeholder="请输入团购名称搜索" clearable class="filter-flex-input" />
            </div>
          </div>
          <div class="filter-field">
            <span class="filter-label">商品ID</span>
            <el-input v-model="query.goodsId" placeholder="请输入商品ID搜索" clearable class="filter-flex-input" />
          </div>
        </div>
      </div>

      <div class="filter-actions">
        <el-button type="success" @click="applyQuery">查询</el-button>
        <el-button @click="resetQuery">重置</el-button>
        <el-divider direction="vertical" />
        <!-- 对齐原站 groups__1_fe500e.png：点击展开 4 项开团下拉菜单 -->
        <el-dropdown trigger="click" placement="bottom-start" @command="handleCreateCommand">
          <el-button type="success" class="create-group-btn">+ 一键开团</el-button>
          <template #dropdown>
            <el-dropdown-menu class="create-group-menu">
              <el-dropdown-item command="普通团购">
                <span class="create-menu-item">
                  <svg class="create-menu-icon" viewBox="0 0 20 20" width="16" height="16" fill="none">
                    <rect x="3" y="6" width="14" height="11" rx="2" fill="#07c160" />
                    <path d="M7 6V5a3 3 0 0 1 6 0v1" stroke="#07c160" stroke-width="1.8" stroke-linecap="round" />
                    <path d="M7.5 10.5c.8 1 4.2 1 5 0" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />
                  </svg>
                  <span>普通团购</span>
                </span>
              </el-dropdown-item>
              <el-dropdown-item command="预售团购">
                <span class="create-menu-item">
                  <svg class="create-menu-icon" viewBox="0 0 20 20" width="16" height="16" fill="none">
                    <rect x="3" y="4" width="14" height="13" rx="2" fill="#07c160" />
                    <path d="M6.5 2.5v3M13.5 2.5v3" stroke="#07c160" stroke-width="1.8" stroke-linecap="round" />
                    <path d="M7 11l2 2 4-4" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <span>预售团购</span>
                </span>
              </el-dropdown-item>
              <el-dropdown-item command="报名活动">
                <span class="create-menu-item">
                  <svg class="create-menu-icon" viewBox="0 0 20 20" width="16" height="16" fill="none">
                    <rect x="4" y="3" width="12" height="14" rx="2" fill="#07c160" />
                    <circle cx="10" cy="8" r="2" fill="#ffffff" />
                    <path d="M6.8 13.5c.6-1.5 5.8-1.5 6.4 0" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />
                  </svg>
                  <span>报名活动</span>
                </span>
              </el-dropdown-item>
              <el-dropdown-item command="卡券团购">
                <span class="create-menu-item">
                  <svg class="create-menu-icon" viewBox="0 0 20 20" width="16" height="16" fill="none">
                    <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h11A1.5 1.5 0 0 1 17 6.5V8a2 2 0 0 0 0 4v1.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 13.5V12a2 2 0 0 0 0-4V6.5Z" fill="#07c160" />
                    <path d="M8 8v4" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="1.5 1.5" stroke-linecap="round" />
                  </svg>
                  <span>卡券团购</span>
                  <span class="create-new-badge">NEW</span>
                </span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </el-card>

    <!-- 次级工具栏：左「默认排序 + 共有 N 个团购」，右「批量移动分类 / 批量编辑 / 回收站」 -->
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
          <el-button @click="goBatchMoveCategory">批量移动分类</el-button>
        </el-badge>
        <el-button :disabled="filteredGroups.length === 0" @click="openBatchEditDialog">批量编辑</el-button>
        <el-button :type="showRecycle ? 'warning' : 'default'" @click="showRecycle = !showRecycle">
          {{ showRecycle ? '返回团购列表' : recycleCount > 0 ? `回收站 (${recycleCount})` : '回收站' }}
        </el-button>
      </div>
    </div>

    <!-- 卡片式列表（严格对齐原站 groups_live.png，无多余复选框；标题行最右端保留原站浅灰色 > 箭头） -->
    <div v-if="filteredGroups.length > 0" class="group-card-grid">
      <div v-for="item in filteredGroups" :key="item.id" class="group-card">
        <div class="card-top">
          <span class="card-title" :title="item.title" @click="goDetail(item)">
            <el-tag v-if="pinnedIds.includes(item.id)" size="small" type="danger" effect="dark" style="margin-right: 4px">置顶</el-tag>
            <el-tag v-if="markedMap[item.id]" size="small" type="warning" effect="plain" style="margin-right: 4px">{{ markedMap[item.id] }}</el-tag>
            {{ item.title }}
          </span>
          <!-- 原站卡片标题行最右端的浅灰色 > 箭头，点击同标题进入活动详情 -->
          <span class="card-title-arrow" aria-hidden="true" @click="goDetail(item)"></span>
        </div>

        <div class="card-price-row">
          <span class="card-price">¥{{ formatCardPrice(item) }}</span>
          <span class="card-time">{{ formatRelativeCreateTime(item.publishTime) }}</span>
        </div>

        <div class="card-thumb-row">
          <img :src="getGroupCover(item)" :alt="item.title" class="card-thumb-img" @click="goDetail(item)" />
          <div v-if="activeQrCardId === item.id" class="mobile-qr-float" @click.stop>
            <img :src="getGroupQr(item)" alt="小程序码" class="mini-qr-img" />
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
            <el-button size="small" :class="{ 'qr-active-btn': activeQrCardId === item.id }" @click.stop="toggleMobileQr(item.id)">手机查看</el-button>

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
    <el-dialog
      v-model="groupDialogVisible"
      :title="editingId ? '修改团信息' : `一键开团 - ${groupForm.type}`"
      width="640px"
      destroy-on-close
    >
      <el-form ref="groupFormRef" :model="groupForm" :rules="groupRules" label-width="100px">
        <el-form-item label="团购标题" prop="title">
          <el-input v-model="groupForm.title" placeholder="请输入团购活动标题" />
        </el-form-item>
        <el-form-item label="团购类型" prop="type">
          <el-select v-model="groupForm.type" style="width: 220px">
            <el-option label="普通团购" value="普通团购" />
            <el-option label="预售团购" value="预售团购" />
            <el-option label="报名活动" value="报名活动" />
            <el-option label="卡券团购" value="卡券团购" />
            <el-option label="帮卖团购" value="帮卖团购" />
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

    <!-- 批量编辑 -->
    <el-dialog v-model="batchEditDialogVisible" title="批量编辑团购状态" width="520px">
      <el-form label-width="90px">
        <el-form-item label="选择团购">
          <el-select v-model="batchEditIds" multiple filterable placeholder="请选择要批量编辑的团购" style="width: 100%">
            <el-option v-for="g in filteredGroups" :key="g.id" :label="g.title" :value="g.id" />
          </el-select>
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
        <el-button type="primary" :disabled="batchEditIds.length === 0" @click="confirmBatchEdit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 关联供货商（加宽弹窗 + 防词内拆行） -->
    <el-dialog v-model="supplierDialogVisible" title="关联供货商" width="560px">
      <el-form label-width="88px">
        <el-form-item label="当前团购">
          <div class="supplier-group-title">{{ activeItem?.title }}</div>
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
    <el-dialog v-model="logsDialogVisible" :title="`操作记录 - ${activeItem?.title || ''}`" width="560px">
      <el-table :data="activeLogs" border empty-text="暂无操作记录">
        <el-table-column prop="time" label="操作时间" width="170" />
        <el-table-column prop="operator" label="操作人" width="100" />
        <el-table-column prop="action" label="操作内容" min-width="180" />
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { useRouter, type RouteLocationRaw } from 'vue-router'
import { ElMessage, ElMessageBox, type FormInstance } from 'element-plus'
import {
  getGoodsList,
  getGroupList,
  loadGoodsList,
  loadGroupList,
  saveGroupRemote,
  updateGroupStatusRemote,
  setGroupList,
  type DttGroupActivity
} from '@/api/dtt/coreData'
import { generateQrSvgDataUrl, getGroupCover } from '@/utils/dttMedia'
import { chinaDateTimeAfterDays, formatChinaDateTime } from '@/utils/dttFormat'

const router = useRouter()

const groupTypeOptions = ['全部类型', '我发布的', '我帮卖的']
const timePresetOptions = ['全部', '今日', '近7天', '近30天', '自定义']
const groupCategoryOptions = [
  '全部',
  '未分类',
  '时令鲜果',
  '粮油日用',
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
const activeQrCardId = ref<string | null>(null)

function toggleMobileQr(id: string) {
  activeQrCardId.value = activeQrCardId.value === id ? null : id
}

function closeMobileQr() {
  activeQrCardId.value = null
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') activeQrCardId.value = null
}

async function reloadGroups() {
  allGoods.value = await loadGoodsList()
  groups.value = await loadGroupList()
}

onMounted(() => {
  document.addEventListener('click', closeMobileQr)
  document.addEventListener('keydown', handleKeydown)
  reloadGroups()
})

onUnmounted(() => {
  document.removeEventListener('click', closeMobileQr)
  document.removeEventListener('keydown', handleKeydown)
})
const sortBy = ref('default')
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

function formatRelativeCreateTime(publishTime: string) {
  if (!publishTime) return '刚刚创建'
  if (publishTime.endsWith('创建')) return publishTime
  const parsed = new Date(publishTime.replace(' ', 'T')).getTime()
  if (Number.isNaN(parsed)) return publishTime
  const diffMs = Math.max(0, Date.now() - parsed)
  const diffMin = Math.floor(diffMs / 60000)
  if (diffMin < 1) return '刚刚创建'
  if (diffMin < 60) return `${diffMin}分钟前创建`
  const diffHour = Math.floor(diffMin / 60)
  if (diffHour < 24) return `${diffHour}小时前创建`
  const diffDay = Math.floor(diffHour / 24)
  if (diffDay < 30) return `${diffDay}天前创建`
  const diffMonth = Math.floor(diffDay / 30)
  if (diffMonth < 12) return `${diffMonth}个月前创建`
  return `${Math.floor(diffDay / 365)}年前创建`
}

function formatActualIncome(gmv: number) {
  const net = Number(gmv || 0) * 0.994
  return net.toFixed(2)
}

function getGroupQr(item: DttGroupActivity) {
  const href = router.resolve(`/groups/detail/${item.id}`).href
  return generateQrSvgDataUrl(`https://dtt.local${href}?act=${item.id}`)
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

function persist() {
  setGroupList(groups.value)
}

function openInNewTab(location: RouteLocationRaw) {
  const resolved = router.resolve(location)
  window.open(resolved.href, '_blank', 'noopener,noreferrer')
}

function goDetail(item: DttGroupActivity) {
  openInNewTab(`/groups/detail/${item.id}`)
}

function goDataDetail(item: DttGroupActivity) {
  openInNewTab({ path: '/data/group_data/analysis/funds', query: { actNo: item.id } })
}

function goOrders(item: DttGroupActivity) {
  openInNewTab({ path: '/orders/order_list', query: { activity_no: item.id } })
}

function goBatchMoveCategory() {
  router.push('/groups/batch-move-category')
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
  publishTime: formatChinaDateTime(),
  endTime: `${chinaDateTimeAfterDays(7).slice(0, 10)} 23:59:59`,
  goodsIds: [] as string[]
})
const groupRules = {
  title: [{ required: true, message: '请输入团购标题', trigger: 'blur' }]
}

function handleCreateCommand(cmd: string) {
  const allowed: DttGroupActivity['type'][] = ['普通团购', '预售团购', '报名活动', '卡券团购']
  const presetType = (allowed.includes(cmd as DttGroupActivity['type']) ? cmd : '普通团购') as DttGroupActivity['type']
  openGroupDialog(undefined, presetType)
}

function openGroupDialog(row?: DttGroupActivity, presetType: DttGroupActivity['type'] = '普通团购') {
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
    groupForm.type = presetType
    groupForm.category = '水果生鲜'
    groupForm.status = '进行中'
    groupForm.publishTime = formatChinaDateTime()
    groupForm.endTime = `${chinaDateTimeAfterDays(7).slice(0, 10)} 23:59:59`
    groupForm.goodsIds = allGoods.value[0] ? [allGoods.value[0].goodsId] : []
  }
  groupDialogVisible.value = true
}

async function saveGroup() {
  const ok = await groupFormRef.value?.validate().catch(() => false)
  if (!ok) return
  try {
    await saveGroupRemote({
      title: groupForm.title.trim(),
      category: groupForm.category,
      status: groupForm.status,
      endTime: groupForm.endTime,
      goodsIds: [...groupForm.goodsIds]
    }, editingId.value)
    await reloadGroups()
    ElMessage.success(editingId.value ? '团购活动已更新' : `已创建「${groupForm.type}」`)
    groupDialogVisible.value = false
  } catch (err: any) {
    ElMessage.error(err?.message || '保存团购失败')
  }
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
    updateGroupStatusRemote(item.id, '已结束').then(() => reloadGroups()).then(() => {
      ElMessage.success(`已结束团购「${item.title}」`)
    }).catch((err: any) => ElMessage.error(err?.message || '结束团购失败'))
  } else if (cmd === 'copy') {
    saveGroupRemote({
      title: `${item.title}（复制）`,
      category: item.category,
      status: item.status === '回收站' ? '进行中' : item.status,
      endTime: item.endTime,
      goodsIds: [...item.goodsIds]
    }).then(() => reloadGroups()).then(() => {
      ElMessage.success('已复制新团购活动')
    }).catch((err: any) => ElMessage.error(err?.message || '复制团购失败'))
  } else if (cmd === 'delete') {
    updateGroupStatusRemote(item.id, '已结束').then(() => reloadGroups()).then(() => {
      ElMessage.success('已移入回收站')
    }).catch((err: any) => ElMessage.error(err?.message || '操作失败'))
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

// 批量编辑 & 批量取消置顶
const batchEditDialogVisible = ref(false)
const batchEditIds = ref<string[]>([])
const batchTargetStatus = ref<'进行中' | '未开始' | '已结束'>('进行中')

function openBatchEditDialog() {
  batchEditIds.value = filteredGroups.value.map((g) => g.id)
  batchEditDialogVisible.value = true
}

async function confirmBatchEdit() {
  try {
    for (const id of batchEditIds.value) {
      await updateGroupStatusRemote(id, batchTargetStatus.value)
    }
    await reloadGroups()
    batchEditDialogVisible.value = false
    ElMessage.success(`已批量更新 ${batchEditIds.value.length} 个团购状态`)
  } catch (err: any) {
    ElMessage.error(err?.message || '批量更新失败')
  }
}


function restoreGroup(item: DttGroupActivity) {
  updateGroupStatusRemote(item.id, '进行中').then(() => reloadGroups()).then(() => {
    ElMessage.success('已从回收站恢复')
  }).catch((err: any) => ElMessage.error(err?.message || '恢复失败'))
}

async function hardDeleteGroup(item: DttGroupActivity) {
  await ElMessageBox.confirm(`确认彻底删除团购「${item.title}」吗？`, '提示', { type: 'warning' })
  try {
    await updateGroupStatusRemote(item.id, '已结束')
    await reloadGroups()
    ElMessage.success('已彻底删除')
  } catch (err: any) {
    ElMessage.error(err?.message || '删除失败')
  }
}
</script>

<style scoped lang="scss">
.groups-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.filter-rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.filter-row {
  display: grid;
  grid-template-columns: minmax(195px, 0.72fr) minmax(320px, 1.18fr) minmax(300px, 1.1fr);
  gap: 12px 16px;
  align-items: center;
}
.filter-field {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.filter-label {
  font-size: 13px;
  color: #4b5563;
  white-space: nowrap;
  flex-shrink: 0;
}
.filter-select-sm {
  flex: 1;
  min-width: 110px;
}
.filter-combo {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
}
.filter-preset {
  width: 88px;
  flex-shrink: 0;
}
.filter-daterange {
  flex: 1 !important;
  min-width: 0 !important;
  width: auto !important;
}
.filter-flex-input {
  flex: 1;
  min-width: 0;
}
.filter-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}
.create-menu-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 118px;
  font-size: 13px;
  color: #1f2937;
}
.create-menu-icon {
  flex-shrink: 0;
}
.create-new-badge {
  margin-left: 2px;
  padding: 0 5px;
  height: 16px;
  line-height: 16px;
  border-radius: 8px;
  background: #ff4d4f;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.2px;
}
.list-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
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
  grid-template-columns: repeat(auto-fill, minmax(480px, 512px));
  gap: 16px;
}
.group-card {
  background: #ffffff;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: box-shadow 0.2s, border-color 0.2s;
  &:hover {
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
  }
}
.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.card-title-arrow {
  flex: 0 0 auto;
  width: 8px;
  height: 8px;
  margin-right: 4px;
  border-top: 1.5px solid #c0c4cc;
  border-right: 1.5px solid #c0c4cc;
  transform: rotate(45deg);
  cursor: pointer;
}
.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1 1 auto;
  min-width: 0;
  &:hover {
    color: #07c160;
  }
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
  color: #666666;
}
.card-thumb-row {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 112px;
}
.mobile-qr-float {
  position: absolute;
  left: 132px;
  top: -18px;
  z-index: 30;
  background: #ffffff;
  border: 1px solid #ebeef5;
  border-radius: 6px;
  padding: 6px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.14);
  display: flex;
  align-items: center;
  justify-content: center;
}
.qr-active-btn {
  border-color: #e02e24 !important;
  color: #e02e24 !important;
}
.card-thumb-img {
  width: 108px;
  height: 108px;
  border-radius: 6px;
  object-fit: cover;
  border: 1px solid #f3f4f6;
  background: #f9fafb;
  display: block;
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
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.mini-qr-img {
  width: 132px;
  height: 132px;
  display: block;
  border-radius: 4px;
}
.mini-qr-tip {
  font-size: 12px;
  color: #6b7280;
  line-height: 1.3;
  white-space: nowrap;
}
.supplier-group-title {
  color: #111827;
  font-weight: 500;
  line-height: 1.6;
  word-break: keep-all;
  overflow-wrap: break-word;
}
.bottom-summary {
  text-align: right;
  font-size: 13px;
  color: #6b7280;
  padding-top: 4px;
}
</style>

<style lang="scss">
.group-mobile-qr-popper {
  padding: 12px !important;
  z-index: 2500 !important;
}
</style>
