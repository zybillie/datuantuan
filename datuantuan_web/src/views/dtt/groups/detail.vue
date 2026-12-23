<template>
  <div class="group-detail-page">
    <div class="breadcrumb-bar">
      <el-button link @click="router.push('/groups')">团购活动</el-button>
      <span class="sep">&gt;</span>
      <span class="current">活动详情</span>
    </div>

    <el-card shadow="never" class="detail-card">
      <!-- 顶部标题与操作栏 -->
      <div class="detail-header">
        <div>
          <div class="title-line">
            <h2 class="activity-title">{{ activity.title }}</h2>
            <el-tag size="small" type="danger" effect="plain">{{ activity.category || '快递' }}</el-tag>
          </div>
          <div class="meta-line">
            <span>{{ activity.publishTime }} 发布</span>
            <span class="divider">|</span>
            <span class="status-text">{{ activity.status === '进行中' ? '跟团中' : activity.status }}</span>
            <span class="countdown">6天23小时50分24秒后结束</span>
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
          <el-button @click="router.push({ path: '/orders/order_list', query: { activity_no: activity.id } })">订单管理</el-button>
          <el-button @click="router.push({ path: '/orders/verification', query: { activity_no: activity.id } })">商品核销</el-button>
        </div>
      </div>

      <!-- 更多好货(N) -->
      <el-tabs v-model="goodsTab" class="detail-tabs">
        <el-tab-pane :label="`更多好货(${relatedGoods.length})`" name="goods">
          <div v-for="g in relatedGoods" :key="g.goodsId" class="goods-item">
            <div class="goods-thumb">{{ g.title.slice(0, 4) }}</div>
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
                <span class="goods-sold">已团{{ Math.max(1, activity.orderCount) }}</span>
              </div>
              <div class="goods-stock">
                库存{{ g.stock }}件，已售{{ Math.max(1, activity.orderCount) }}件，可售{{ Math.max(0, g.stock - Math.max(1, activity.orderCount)) }}件
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>

      <!-- 跟团记录 -->
      <div class="section-block">
        <div class="section-title">跟团记录</div>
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
        <div class="section-footer">共有 {{ followRecords.length }} 条</div>
      </div>

      <!-- 留言记录 -->
      <div class="section-block">
        <div class="section-title-row">
          <span class="section-title">留言记录</span>
          <span class="comment-hint">已有 {{ comments.length }} 条留言，快来说说你的感想吧！</span>
        </div>

        <div class="comment-input-row">
          <el-input
            v-model="newComment"
            placeholder="添加留言"
            clearable
            @keyup.enter="addComment"
          />
          <el-button type="success" @click="addComment">添加留言</el-button>
        </div>

        <div v-if="comments.length > 0" class="comment-list">
          <div v-for="c in comments" :key="c.id" class="comment-item">
            <strong>{{ c.author }}</strong>
            <span class="comment-time">{{ c.time }}</span>
            <p>{{ c.content }}</p>
          </div>
        </div>
        <el-empty v-else description="暂无留言" :image-size="60" />

        <div class="section-footer">共有 {{ comments.length }} 条</div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getGoodsList, getGroupList, saveGroupList, type DttGroupActivity } from '@/api/dtt/coreData'

const route = useRoute()
const router = useRouter()

const groups = ref<DttGroupActivity[]>(getGroupList())
const allGoods = ref(getGoodsList())
const goodsTab = ref('goods')

const activity = computed<DttGroupActivity>(() => {
  const id = String(route.params.id || '')
  return (
    groups.value.find((g) => g.id === id) ||
    groups.value[0] || {
      id: id || 'act_default',
      title: '取快递 方便',
      type: '普通团购',
      category: '快递',
      status: '进行中',
      publishTime: '今天',
      endTime: '2026-12-30 23:59:59',
      goodsIds: ['1045667183823'],
      orderCount: 1,
      gmv: 1,
      viewCount: 1
    }
  )
})

const relatedGoods = computed(() => {
  const matched = allGoods.value.filter((g) => activity.value.goodsIds.includes(g.goodsId))
  if (matched.length > 0) return matched
  return [
    {
      id: 'g_default',
      goodsId: '1045667183823',
      title: '邻里代取快递服务',
      description: '中南世纪城邻里代取快递服务，当日送达或自提点领取',
      price: 1,
      originalPrice: 1,
      spec: '单次',
      category: '虚拟商品',
      stock: 99,
      status: '销售中' as const,
      inMall: true,
      updatedAt: '今天'
    }
  ]
})

const followRecords = computed(() => [
  {
    id: 'f_1',
    buyer: 'Biu biu',
    time: '今天',
    goodsName: relatedGoods.value[0]?.title || '邻里代取快递服务',
    qty: 1
  }
])

const newComment = ref('')
const comments = ref<Array<{ id: string; author: string; time: string; content: string }>>([])

function addComment() {
  const text = newComment.value.trim()
  if (!text) {
    ElMessage.warning('请输入留言内容')
    return
  }
  comments.value.unshift({
    id: `c_${Date.now()}`,
    author: '团长',
    time: new Date().toISOString().slice(0, 16).replace('T', ' '),
    content: text
  })
  newComment.value = ''
  ElMessage.success('留言已添加')
}

function copyGoodsId(id: string) {
  navigator.clipboard?.writeText(id).catch(() => {})
  ElMessage.success(`已复制商品ID：${id}`)
}

function handleManageCommand(cmd: string) {
  const target = groups.value.find((g) => g.id === activity.value.id)
  if (cmd === 'end' && target) {
    target.status = '已结束'
    saveGroupList(groups.value)
    ElMessage.success('已结束该团购')
    return
  }
  if (cmd === 'delete' && target) {
    target.status = '回收站'
    saveGroupList(groups.value)
    ElMessage.success('已移入回收站')
    router.push('/groups')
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
.goods-thumb {
  width: 84px;
  height: 84px;
  border-radius: 6px;
  background: linear-gradient(135deg, #fff1eb 0%, #ffe4d6 100%);
  border: 1px solid #fed7aa;
  color: #9a3412;
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.goods-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.goods-name {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
}
.goods-desc {
  font-size: 13px;
  color: #6b7280;
}
.goods-id-line {
  font-size: 12px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  gap: 6px;
}
.goods-price-line {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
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
  color: #6b7280;
}
.section-block {
  margin-top: 22px;
}
.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 12px;
}
.section-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  .section-title {
    margin: 0;
  }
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
  color: #6b7280;
  font-size: 13px;
}
.follow-avatar {
  width: 36px;
  height: 36px;
  border-radius: 4px;
  background: #f3f4f6;
  color: #374151;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}
.follow-buyer {
  font-size: 13px;
  color: #111827;
  display: flex;
  gap: 8px;
}
.follow-time {
  color: #9ca3af;
  font-size: 12px;
}
.follow-goods {
  font-size: 12px;
  color: #6b7280;
  margin-top: 2px;
}
.follow-qty {
  color: #ef4444;
  font-weight: 600;
}
.comment-input-row {
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
}
.comment-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.comment-item {
  padding: 10px 12px;
  background: #fafafa;
  border-radius: 6px;
  font-size: 13px;
  p {
    margin: 6px 0 0;
    color: #374151;
  }
}
.comment-time {
  margin-left: 8px;
  font-size: 12px;
  color: #9ca3af;
}
.section-footer {
  text-align: right;
  font-size: 12px;
  color: #9ca3af;
  margin-top: 8px;
}
</style>
