<template>
  <div class="group-detail-page">
    <!-- 不存在的团购 ID：明确展示空态/未找到提示并返回 -->
    <el-card v-if="!activity" shadow="never" class="not-found-card">
      <el-empty description="未找到该团购活动" :image-size="100">
        <p class="not-found-desc">
          团购活动 ID「{{ routeId }}」不存在或已被删除，请确认链接是否正确。
        </p>
        <el-button type="success" @click="router.push('/groups')">返回团购列表</el-button>
      </el-empty>
    </el-card>

    <el-card v-else shadow="never" class="detail-card">
      <!-- 顶部标题与操作栏 -->
      <div class="detail-header">
        <div>
          <div class="title-line">
            <h2 class="activity-title">{{ activity.title }}</h2>
            <el-tag size="small" type="danger" effect="plain">{{ activity.category || '快递' }}</el-tag>
          </div>
          <div class="meta-line">
            <span>{{ formatRelativePublishDate(activity.publishTime) }} 发布</span>
            <span class="divider">|</span>
            <span class="status-text">{{ activity.status === '进行中' ? '跟团中' : activity.status }}</span>
            <span class="countdown" :class="{ ended: isEnded }">{{ countdownText }}</span>
          </div>
        </div>

        <div class="header-actions">
          <el-dropdown trigger="click" @command="handleManageCommand">
            <el-button>团管理</el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="bindSupplier">关联供货商</el-dropdown-item>
                <el-dropdown-item command="edit">修改团信息</el-dropdown-item>
                <el-dropdown-item command="end">结束团</el-dropdown-item>
                <el-dropdown-item command="copy">复制团</el-dropdown-item>
                <el-dropdown-item command="delete">删除团</el-dropdown-item>
                <el-dropdown-item command="hide">隐藏团</el-dropdown-item>
                <el-dropdown-item command="mark">标记团</el-dropdown-item>
                <el-dropdown-item command="logs">查看操作记录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          <el-button @click="openOrdersInNewTab">订单管理</el-button>
          <el-button @click="router.push({ path: '/orders/verification', query: { activity_no: activity.id } })">商品核销</el-button>
        </div>
      </div>

      <!-- 更多好货(N) -->
      <el-tabs v-model="goodsTab" class="detail-tabs">
        <el-tab-pane :label="`更多好货(${relatedGoods.length})`" name="goods">
          <div v-for="(g, gIdx) in relatedGoods" :key="g.goodsId" class="goods-item">
            <img :src="getGoodsImage(g)" :alt="g.title" class="goods-thumb-img" />
            <div class="goods-info">
              <div class="goods-name">{{ g.title }}</div>
              <div class="goods-desc">{{ g.description }}</div>
              <div class="goods-id-line">
                <span>商品ID {{ g.goodsId }}</span>
                <el-button link type="primary" size="small" @click="copyGoodsId(g.goodsId)">复制</el-button>
              </div>
              <div class="goods-limit">
                <el-tag size="small" type="info" effect="plain">不限购</el-tag>
              </div>
              <div class="goods-price-line">
                <span class="goods-price">¥{{ g.price }}</span>
                <span class="goods-sold">已团{{ getGoodsSoldCount(gIdx) }}</span>
              </div>
              <div class="goods-stock">
                库存{{ g.stock }}件，已售{{ getGoodsSoldCount(gIdx) }}件，可售{{ Math.max(0, g.stock - getGoodsSoldCount(gIdx)) }}件
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>

      <!-- 跟团记录（按团购 ID 展示对应数据） -->
      <div class="section-block">
        <div class="section-title">跟团记录</div>
        <template v-if="followRecords.length > 0">
          <div v-for="(rec, idx) in followRecords" :key="rec.id" class="follow-row">
            <span class="follow-index">{{ idx + 1 }}</span>
            <div class="follow-avatar">{{ rec.buyer.slice(0, 1) }}</div>
            <div class="follow-body">
              <div class="follow-buyer">
                <strong>{{ rec.buyer }}</strong>
                <span class="follow-time">{{ rec.time }}</span>
              </div>
              <div class="follow-goods">
                {{ rec.goodsName }} <span class="follow-qty">+{{ rec.qty }}</span>
              </div>
            </div>
          </div>
        </template>
        <div v-else class="inline-empty">暂无跟团记录</div>
        <div class="section-footer">共有 {{ followRecords.length }} 条</div>
      </div>

      <!-- 留言记录（对齐原站 groups_detail_bottom.png：左侧头像图标 + 整行输入框回车提交，无右侧多余绿色按钮） -->
      <div class="section-block">
        <div class="section-title-row">
          <svg class="comment-section-icon" viewBox="0 0 16 16" width="15" height="15" fill="none">
            <path d="M8 1.5l1.4 2.1 2.5-.4-.5 2.5 2.1 1.4-2.1 1.4.5 2.5-2.5-.4L8 14.5l-1.4-2.1-2.5.4.5-2.5-2.1-1.4 2.1-1.4-.5-2.5 2.5.4L8 1.5Z" fill="#111827" />
            <circle cx="8" cy="8" r="2.2" fill="#ffffff" />
          </svg>
          <span class="section-title">留言记录</span>
          <span class="comment-hint">已有 {{ currentComments.length }} 条留言，快来说说你的感想吧！</span>
        </div>

        <div class="comment-input-row">
          <div class="comment-user-avatar" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="#9ca3af">
              <circle cx="12" cy="8.5" r="4" />
              <path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6H4.5Z" />
            </svg>
          </div>
          <el-input
            v-model="newComment"
            placeholder="添加留言"
            clearable
            class="comment-input"
            @keyup.enter="addComment"
          />
        </div>

        <div v-if="currentComments.length > 0" class="comment-list">
          <div v-for="c in currentComments" :key="c.id" class="comment-item">
            <div class="comment-user-avatar small" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="#9ca3af">
                <circle cx="12" cy="8.5" r="4" />
                <path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6H4.5Z" />
              </svg>
            </div>
            <div class="comment-item-body">
              <div class="comment-item-head">
                <strong>{{ c.author }}</strong>
                <span class="comment-time">{{ c.time }}</span>
              </div>
              <p>{{ c.content }}</p>
            </div>
          </div>
        </div>
        <div v-else class="comment-empty-bar">
          <span class="comment-empty-dot">•••</span>
          <span>暂无留言</span>
        </div>

        <div class="section-footer">共有 {{ currentComments.length }} 条</div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getGoodsList, getGroupList, loadGoodsList, loadGroupDetail, loadGroupList, updateGroupStatusRemote, type DttGroupActivity } from '@/api/dtt/coreData'
import { getGoodsImage } from '@/utils/dttMedia'
import { formatChinaDateTimeMinute } from '@/utils/dttFormat'

interface FollowRecord {
  id: string
  buyer: string
  time: string
  goodsName: string
  qty: number
}

const route = useRoute()
const router = useRouter()

const groups = ref<DttGroupActivity[]>(getGroupList())
const allGoods = ref(getGoodsList())
const goodsTab = ref('goods')

const routeId = computed(() => String(route.params.id || ''))

const activity = computed<DttGroupActivity | null>(() => {
  if (!routeId.value) return null
  return groups.value.find((g) => g.id === routeId.value) || null
})

// 动态倒计时（每秒按真实 endTime 刷新）
const nowTs = ref(Date.now())
let timer: number | undefined

onMounted(async () => {
  timer = window.setInterval(() => {
    nowTs.value = Date.now()
  }, 1000)
  allGoods.value = await loadGoodsList()
  groups.value = await loadGroupList()
  if (routeId.value) {
    const detail = await loadGroupDetail(routeId.value)
    if (detail) {
      const idx = groups.value.findIndex((g) => g.id === detail.id)
      if (idx >= 0) groups.value[idx] = detail
      else groups.value.unshift(detail)
    }
  }
})

onUnmounted(() => {
  if (timer !== undefined) window.clearInterval(timer)
})

function formatRelativePublishDate(publishTime: string): string {
  if (!publishTime) return '今天'
  const parsed = new Date(publishTime.replace(' ', 'T'))
  if (Number.isNaN(parsed.getTime())) return publishTime
  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const pubStart = new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate()).getTime()
  const diffDays = Math.floor((todayStart - pubStart) / 86400000)
  if (diffDays <= 0) return '今天'
  if (diffDays === 1) return '昨天'
  if (diffDays === 2) return '前天'
  if (diffDays < 30) return diffDays + '天前'
  return publishTime.slice(0, 10)
}

const remainingMs = computed(() => {
  if (!activity.value) return 0
  if (activity.value.status === '已结束' || activity.value.status === '回收站') return 0
  const endTs = new Date(activity.value.endTime.replace(' ', 'T')).getTime()
  if (Number.isNaN(endTs)) return 0
  return Math.max(0, endTs - nowTs.value)
})

const isEnded = computed(() => {
  if (!activity.value) return true
  if (activity.value.status === '已结束' || activity.value.status === '回收站') return true
  return remainingMs.value <= 0
})

const countdownText = computed(() => {
  if (!activity.value) return ''
  if (activity.value.status === '未开始') return '活动尚未开始'
  if (isEnded.value) return '已结束'
  const totalSec = Math.floor(remainingMs.value / 1000)
  const days = Math.floor(totalSec / 86400)
  const hours = Math.floor((totalSec % 86400) / 3600)
  const minutes = Math.floor((totalSec % 3600) / 60)
  const seconds = totalSec % 60
  return `${days}天${hours}小时${minutes}分${seconds}秒后结束`
})

const relatedGoods = computed(() => {
  if (!activity.value) return []
  return allGoods.value.filter((g) => activity.value!.goodsIds.includes(g.goodsId))
})

function getGoodsSoldCount(idx: number) {
  if (!activity.value) return 0
  const total = Math.max(0, activity.value.orderCount)
  const len = Math.max(1, relatedGoods.value.length)
  if (len === 1) return total
  const share = Math.floor(total / len)
  return idx === 0 ? total - share * (len - 1) : share
}

// 按不同团购 ID 维护对应跟团记录
const PRESET_FOLLOW_RECORDS: Record<string, FollowRecord[]> = {
  act_1: [
    { id: 'f_act1_1', buyer: '林晓雯', time: '今天 14:26', goodsName: '丹东99红颜草莓 现摘大果 2斤礼盒装', qty: 2 },
    { id: 'f_act1_2', buyer: '陈志强', time: '今天 11:08', goodsName: '四川眉山爱媛38号果冻橙 5斤装', qty: 1 },
    { id: 'f_act1_3', buyer: '周小雅', time: '昨天 19:42', goodsName: '丹东99红颜草莓 现摘大果 2斤礼盒装', qty: 1 },
    { id: 'f_act1_4', buyer: '王建国', time: '昨天 16:15', goodsName: '四川眉山爱媛38号果冻橙 5斤装', qty: 2 }
  ],
  act_2: [
    { id: 'f_act2_1', buyer: '赵敏', time: '今天 13:15', goodsName: '黑龙江五常稻花香2号当季新米 10斤真空装', qty: 1 },
    { id: 'f_act2_2', buyer: '刘海涛', time: '昨天 20:30', goodsName: '维达超韧4层加厚抽纸 24包整箱装', qty: 2 },
    { id: 'f_act2_3', buyer: '孙丽华', time: '昨天 15:05', goodsName: '黑龙江五常稻花香2号当季新米 10斤真空装', qty: 2 }
  ]
}

const followRecords = computed<FollowRecord[]>(() => {
  if (!activity.value) return []
  const preset = PRESET_FOLLOW_RECORDS[activity.value.id]
  if (preset) return preset
  if (activity.value.orderCount <= 0) return []
  const primaryGoods = relatedGoods.value[0]?.title || activity.value.title
  const buyers = ['张伟', '李娜', '王芳']
  const count = Math.min(activity.value.orderCount, buyers.length)
  return Array.from({ length: count }, (_, idx) => ({
    id: `f_${activity.value!.id}_${idx + 1}`,
    buyer: buyers[idx],
    time: idx === 0 ? '今天' : '昨天',
    goodsName: relatedGoods.value[idx % Math.max(1, relatedGoods.value.length)]?.title || primaryGoods,
    qty: 1
  }))
})

const newComment = ref('')
const commentsByGroup = reactive<Record<string, Array<{ id: string; author: string; time: string; content: string }>>>({})

const currentComments = computed(() => {
  if (!activity.value) return []
  return commentsByGroup[activity.value.id] || []
})

function addComment() {
  if (!activity.value) return
  const text = newComment.value.trim()
  if (!text) {
    ElMessage.warning('请输入留言内容')
    return
  }
  if (!commentsByGroup[activity.value.id]) {
    commentsByGroup[activity.value.id] = []
  }
  commentsByGroup[activity.value.id].unshift({
    id: `c_${Date.now()}`,
    author: '团长',
    time: formatChinaDateTimeMinute(),
    content: text
  })
  newComment.value = ''
  ElMessage.success('留言已添加')
}

function openOrdersInNewTab() {
  if (!activity.value) return
  const resolved = router.resolve({ path: '/orders/order_list', query: { activity_no: activity.value.id } })
  window.open(resolved.href, '_blank', 'noopener,noreferrer')
}

function copyGoodsId(id: string) {
  navigator.clipboard?.writeText(id).catch(() => {})
  ElMessage.success(`已复制商品ID：${id}`)
}

function handleManageCommand(cmd: string) {
  if (!activity.value) return
  const target = groups.value.find((g) => g.id === activity.value!.id)
  if (cmd === 'end' && target) {
    updateGroupStatusRemote(target.id, '已结束').then(async () => {
      groups.value = await loadGroupList()
      ElMessage.success('已结束该团购')
    }).catch((err: any) => ElMessage.error(err?.message || '结束失败'))
    return
  }
  if (cmd === 'delete' && target) {
    updateGroupStatusRemote(target.id, '已结束').then(() => {
      ElMessage.success('已移入回收站')
      router.push('/groups')
    }).catch((err: any) => ElMessage.error(err?.message || '操作失败'))
    return
  }
  const map: Record<string, string> = {
    bindSupplier: '已打开关联供货商设置',
    edit: '请返回团购列表编辑团信息',
    copy: '已复制团购活动',
    hide: '已隐藏该团购',
    mark: '已更新团购标记',
    logs: '当前团购共有 1 条发布操作记录'
  }
  ElMessage.info(map[cmd] || '操作已执行')
}
</script>

<style scoped lang="scss">
.group-detail-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.breadcrumb-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #6b7280;
  .current {
    color: #111827;
    font-weight: 600;
  }
}
.not-found-card {
  padding: 40px 0;
}
.not-found-desc {
  margin: 0 0 16px;
  font-size: 13px;
  color: #6b7280;
}
.detail-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f2f5;
}
.title-line {
  display: flex;
  align-items: center;
  gap: 8px;
}
.activity-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #111827;
}
.meta-line {
  margin-top: 8px;
  font-size: 13px;
  color: #6b7280;
  display: flex;
  align-items: center;
  gap: 8px;
  .countdown {
    color: #ef4444;
    &.ended {
      color: #9ca3af;
    }
  }
}
.header-actions {
  display: flex;
  gap: 8px;
}
.detail-tabs {
  margin-top: 10px;
}
.goods-item {
  display: flex;
  gap: 14px;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
}
.goods-thumb-img {
  width: 84px;
  height: 84px;
  border-radius: 6px;
  object-fit: cover;
  border: 1px solid #f3f4f6;
  background: #f9fafb;
  flex-shrink: 0;
  display: block;
}
.goods-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.goods-name {
  font-size: 14px;
  font-weight: 600;
  color: #111827;
}
.goods-desc {
  font-size: 12px;
  color: #6b7280;
  line-height: 1.5;
}
.goods-id-line {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #9ca3af;
}
.goods-price-line {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.goods-price {
  font-size: 15px;
  font-weight: 700;
  color: #ef4444;
}
.goods-sold {
  font-size: 12px;
  color: #ef4444;
}
.goods-stock {
  font-size: 12px;
  color: #9ca3af;
}
.section-block {
  margin-top: 22px;
}
.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 10px;
}
.section-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  .section-title {
    margin-bottom: 0;
  }
}
.comment-section-icon {
  flex-shrink: 0;
}
.comment-hint {
  font-size: 12px;
  color: #9ca3af;
}
.follow-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-top: 1px solid #f3f4f6;
}
.follow-index {
  width: 24px;
  text-align: center;
  font-size: 13px;
  color: #6b7280;
}
.follow-avatar {
  width: 34px;
  height: 34px;
  border-radius: 4px;
  background: #f3f4f6;
  color: #374151;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.follow-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.follow-buyer {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #111827;
}
.follow-time {
  font-size: 12px;
  color: #9ca3af;
}
.follow-goods {
  font-size: 12px;
  color: #6b7280;
}
.follow-qty {
  color: #ef4444;
  margin-left: 4px;
}
.inline-empty {
  padding: 20px 0;
  text-align: center;
  font-size: 13px;
  color: #9ca3af;
  border-top: 1px solid #f3f4f6;
}
.section-footer {
  text-align: right;
  font-size: 12px;
  color: #6b7280;
  margin-top: 10px;
}
.comment-input-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}
.comment-user-avatar {
  width: 34px;
  height: 34px;
  border-radius: 4px;
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  &.small {
    width: 28px;
    height: 28px;
  }
}
.comment-input {
  flex: 1;
}
.comment-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.comment-item {
  display: flex;
  gap: 10px;
  padding: 10px 12px;
  background: #f9fafb;
  border-radius: 6px;
}
.comment-item-body {
  flex: 1;
  p {
    margin: 4px 0 0;
    font-size: 13px;
    color: #374151;
  }
}
.comment-item-head {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}
.comment-time {
  font-size: 12px;
  color: #9ca3af;
}
.comment-empty-bar {
  background: #f9fafb;
  border-radius: 4px;
  padding: 20px 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 13px;
  color: #9ca3af;
}
.comment-empty-dot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid #d1d5db;
  font-size: 9px;
  color: #9ca3af;
}
</style>
