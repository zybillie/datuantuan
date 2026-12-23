<template>
  <div class="supplier-b-shell">
    <aside class="supplier-b-aside">
      <div class="supplier-b-brand" @click="goMenu('/supplier/purchase_order_list', false)">
        <span class="brand-logo">
          <svg viewBox="0 0 32 32" width="26" height="26" fill="none">
            <rect width="32" height="32" rx="7" fill="#07c160" />
            <path d="M16 24.5s-7.5-4.7-7.5-10.3a4.3 4.3 0 0 1 7.5-2.8 4.3 4.3 0 0 1 7.5 2.8c0 5.6-7.5 10.3-7.5 10.3Z" fill="#fff" />
            <path d="M16 22.2s-4.8-3.1-4.8-6.8a2.7 2.7 0 0 1 4.8-1.7 2.7 2.7 0 0 1 4.8 1.7c0 3.7-4.8 6.8-4.8 6.8Z" fill="#ffd43b" />
          </svg>
        </span>
        <div class="brand-text">
          <div class="brand-name">快团团</div>
          <div class="brand-sub">供货商版本</div>
        </div>
      </div>

      <nav class="supplier-b-nav">
        <a
          v-for="item in SIDE_MENUS"
          :key="item.route"
          :href="item.route"
          :target="item.newTab ? '_blank' : undefined"
          :rel="item.newTab ? 'noopener noreferrer' : undefined"
          class="nav-item"
          :class="{ active: isActive(item.route) }"
          @click.prevent="handleMenuClick(item)"
        >
          <el-icon class="nav-icon"><component :is="item.icon" /></el-icon>
          <span class="nav-label">{{ item.label }}</span>
        </a>
      </nav>

      <div class="supplier-b-aside-footer">
        <el-icon><Fold /></el-icon>
      </div>
    </aside>

    <div class="supplier-b-main">
      <header class="supplier-b-header">
        <div class="header-title">{{ pageTitle }}</div>
        <div class="header-actions">
          <a
            class="header-link"
            href="/supplier/help_center/investmentPromotion"
            target="_blank"
            rel="noopener noreferrer"
          >
            <el-icon><QuestionFilled /></el-icon>
            <span>帮助中心</span>
          </a>
          <a
            class="header-link"
            :href="EXTERNAL_OFFICIAL_CS_URL"
            target="_blank"
            rel="noopener noreferrer"
          >
            <el-icon><Headset /></el-icon>
            <span>官方客服</span>
          </a>
          <div class="header-msg-wrap">
            <a
              class="header-link"
              href="/supplier/chat"
              target="_blank"
              rel="noopener noreferrer"
            >
              <el-icon><ChatDotRound /></el-icon>
              <span>消息</span>
            </a>
            <div v-if="showMsgTip" class="msg-tooltip">
              <span>打开消息页面，才可保证消息正常分流</span>
              <span class="msg-tooltip-close" @click="showMsgTip = false">×</span>
            </div>
          </div>
          <div class="header-user" :title="SUPPLIER_USER_FIXTURE.nick_name">
            <span class="user-avatar">
              <el-icon><UserFilled /></el-icon>
            </span>
            <el-icon class="user-caret"><CaretBottom /></el-icon>
          </div>
        </div>
      </header>

      <main class="supplier-b-content">
        <router-view />
      </main>
    </div>

    <div class="supplier-b-float-notice" @click="noticeVisible = true">
      <el-icon class="notice-icon"><Message /></el-icon>
      <span class="notice-text">通知</span>
    </div>

    <el-dialog v-model="noticeVisible" title="平台通知" width="440px">
      <div class="notice-empty">暂无未读通知</div>
      <template #footer>
        <el-button type="primary" @click="noticeVisible = false">知道了</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  House,
  Goods,
  Picture,
  Document,
  Tickets,
  Printer,
  RefreshLeft,
  ShoppingBag,
  User,
  Wallet,
  DataLine,
  Postcard,
  Setting,
  Service,
  Fold,
  QuestionFilled,
  Headset,
  ChatDotRound,
  UserFilled,
  CaretBottom,
  Message
} from '@element-plus/icons-vue'
import {
  EXTERNAL_OFFICIAL_CS_URL,
  SUPPLIER_USER_FIXTURE
} from '@/mock/supplierTrackB/apiFixtures'

interface SideMenuItem {
  label: string
  route: string
  newTab?: boolean
  trackB?: boolean
  icon: any
}

const SIDE_MENUS: SideMenuItem[] = [
  { label: '首页', route: '/supplier/home', icon: House },
  { label: '商品库', route: '/supplier/brand_goods/list', icon: Goods },
  { label: '素材团', route: '/supplier/quick_activity/list', icon: Picture },
  { label: '结算单', route: '/supplier/purchase_pay_list', trackB: true, icon: Document },
  { label: '采购订单', route: '/supplier/purchase_order_list', trackB: true, icon: Tickets },
  { label: '打印电子面单', route: '/supplier/print/supplier/pendingOrder', newTab: true, trackB: true, icon: Printer },
  { label: '批量退款', route: '/supplier/batch_refund', trackB: true, icon: RefreshLeft },
  { label: '渠道商品', route: '/supplier/goods_store_list', icon: ShoppingBag },
  { label: '我的团长', route: '/supplier/follower', icon: User },
  { label: '资金中心', route: '/supplier/funds', trackB: true, icon: Wallet },
  { label: '数据中心', route: '/supplier/data_center', trackB: true, icon: DataLine },
  { label: '寄样贴纸', route: '/supplier/send_samples_sticker', icon: Postcard },
  { label: '账号管理', route: '/supplier/identity/base', icon: Setting },
  { label: '售后设置', route: '/supplier/aftersale_setting', trackB: true, icon: Service }
]

const route = useRoute()
const router = useRouter()
const showMsgTip = ref(true)
const noticeVisible = ref(false)

const pageTitle = computed(() => String(route.meta?.title || '供货商系统'))

const isActive = (targetPath: string) => route.path === targetPath

const goMenu = (targetPath: string, newTab: boolean) => {
  if (newTab) {
    window.open(targetPath, '_blank', 'noopener,noreferrer')
    return
  }
  router.push(targetPath)
}

const handleMenuClick = (item: SideMenuItem) => {
  if (item.newTab) {
    window.open(item.route, '_blank', 'noopener,noreferrer')
    return
  }
  const resolved = router.resolve(item.route)
  const matched = resolved.matched.some(r => r.path === item.route)
  if (matched) {
    router.push(item.route)
  } else {
    ElMessage.info(`「${item.label}」由供应商后台 A 线模块提供，合并后即可直接访问`)
  }
}
</script>

<style scoped lang="scss">
.supplier-b-shell {
  display: flex;
  min-height: 100vh;
  background: #f5f6f8;
  color: #333;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.supplier-b-aside {
  width: 152px;
  flex-shrink: 0;
  background: #2c3340;
  color: #c5ccd6;
  display: flex;
  flex-direction: column;
  user-select: none;
}

.supplier-b-brand {
  height: 56px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 14px;
  cursor: pointer;
}

.brand-logo {
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-name {
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  line-height: 1.2;
}

.brand-sub {
  font-size: 11px;
  color: #9ca6b8;
  line-height: 1.2;
}

.supplier-b-nav {
  flex: 1;
  padding: 6px 0;
  display: flex;
  flex-direction: column;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 16px;
  color: #c5ccd6;
  font-size: 13px;
  text-decoration: none;
  transition: background 0.15s, color 0.15s;

  &:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.08);
  }

  &.active {
    background: #fff;
    color: #1f2937;
    font-weight: 500;
  }
}

.nav-icon {
  font-size: 15px;
}

.supplier-b-aside-footer {
  height: 40px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  color: #9ca6b8;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.supplier-b-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.supplier-b-header {
  height: 48px;
  background: #fff;
  border-bottom: 1px solid #ebedf0;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.header-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #4b5563;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    color: #2d68f2;
  }
}

.header-msg-wrap {
  position: relative;
}

.msg-tooltip {
  position: absolute;
  top: 30px;
  right: -8px;
  z-index: 30;
  background: #1f2329;
  color: #fff;
  font-size: 12px;
  padding: 8px 12px;
  border-radius: 4px;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);

  &::before {
    content: '';
    position: absolute;
    top: -5px;
    right: 20px;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-bottom: 5px solid #1f2329;
  }
}

.msg-tooltip-close {
  cursor: pointer;
  color: #d1d5db;
  font-size: 14px;
  line-height: 1;

  &:hover {
    color: #fff;
  }
}

.header-user {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
}

.user-avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #e5e7eb;
  color: #9ca3af;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.user-caret {
  font-size: 12px;
  color: #9ca3af;
}

.supplier-b-content {
  flex: 1;
  padding: 12px 14px 24px;
  min-width: 0;
}

.supplier-b-float-notice {
  position: fixed;
  right: 16px;
  bottom: 96px;
  width: 44px;
  height: 52px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  cursor: pointer;
  color: #2d68f2;
  z-index: 20;

  .notice-icon {
    font-size: 18px;
  }

  .notice-text {
    font-size: 11px;
  }
}

.notice-empty {
  text-align: center;
  color: #9ca3af;
  padding: 24px 0;
}
</style>
