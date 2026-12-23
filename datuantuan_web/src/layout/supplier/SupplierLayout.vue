<template>
  <div class="sup-shell">
    <aside class="sup-sidebar" :class="{ collapsed }">
      <div class="sup-brand" @click="router.push('/supplier/home')">
        <div class="sup-logo-box">
          <span class="sup-logo-heart">❤</span>
        </div>
        <div v-if="!collapsed" class="sup-brand-text">
          <div class="sup-brand-main">快团团</div>
          <div class="sup-brand-sub">供货商版本</div>
        </div>
      </div>

      <nav class="sup-nav">
        <button
          v-for="item in menus"
          :key="item.id"
          type="button"
          class="sup-nav-item"
          :class="{ active: isMenuActive(item) }"
          :title="item.title"
          @click="handleMenuClick(item)"
        >
          <el-icon class="sup-nav-icon">
            <component :is="item.iconKey" />
          </el-icon>
          <span v-if="!collapsed" class="sup-nav-label">{{ item.title }}</span>
        </button>
      </nav>

      <div class="sup-sidebar-footer">
        <button
          type="button"
          class="sup-collapse-btn"
          :title="collapsed ? '展开菜单' : '收起菜单'"
          @click="collapsed = !collapsed"
        >
          <el-icon><Fold v-if="!collapsed" /><Expand v-else /></el-icon>
        </button>
      </div>
    </aside>

    <div class="sup-main-wrap">
      <header class="sup-header">
        <div class="sup-header-left">
          <template v-if="breadcrumbs.length">
            <span v-for="(bc, idx) in breadcrumbs" :key="bc.title" class="sup-bc-wrap">
              <a
                v-if="bc.path && idx < breadcrumbs.length - 1"
                href="javascript:;"
                class="sup-bc-link"
                @click.prevent="router.push(bc.path)"
              >{{ bc.title }}</a>
              <span v-else class="sup-bc-current">{{ bc.title }}</span>
              <span v-if="idx < breadcrumbs.length - 1" class="sup-bc-sep">&gt;</span>
            </span>
          </template>
          <span v-else class="sup-header-title">{{ headerTitle }}</span>
        </div>

        <div class="sup-header-right">
          <button type="button" class="sup-top-entry" @click="helpVisible = true">
            <el-icon><QuestionFilled /></el-icon>
            <span>帮助中心</span>
          </button>
          <button type="button" class="sup-top-entry" @click="csVisible = true">
            <el-icon><Headset /></el-icon>
            <span>官方客服</span>
          </button>
          <div class="sup-msg-wrap">
            <button type="button" class="sup-top-entry" @click="openMessages">
              <el-icon><ChatDotRound /></el-icon>
              <span>消息</span>
            </button>
            <div v-if="showMsgTip" class="sup-msg-tip">
              <span>打开消息页面，才可保证消息正常分流</span>
              <button type="button" class="sup-msg-tip-close" @click.stop="showMsgTip = false">×</button>
            </div>
          </div>

          <el-dropdown trigger="click" @command="handleAccountCmd">
            <div class="sup-user-trigger">
              <el-avatar :size="26" class="sup-avatar">{{ account.nickName.slice(0, 1) }}</el-avatar>
              <span class="sup-user-name">{{ account.nickName }}</span>
              <el-icon class="sup-user-caret"><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item disabled>
                  供货商账号ID：{{ account.supplierAuthId }}
                </el-dropdown-item>
                <el-dropdown-item command="identity" divided>账号管理</el-dropdown-item>
                <el-dropdown-item command="homepage">预览供货商主页</el-dropdown-item>
                <el-dropdown-item command="grouper" divided>切换到团长后台</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>

      <main class="sup-content">
        <router-view />
      </main>
    </div>

    <button type="button" class="sup-float-notice" @click="noticeVisible = true">
      <el-icon :size="18"><Message /></el-icon>
      <span>通知</span>
    </button>

    <!-- 帮助中心弹窗 -->
    <el-dialog v-model="helpVisible" title="帮助中心" width="680px">
      <el-tabs v-model="activeHelpTab">
        <el-tab-pane v-for="tab in faqTabs" :key="tab.name" :label="tab.name" :name="tab.name">
          <div class="sup-faq-list">
            <div v-for="(q, idx) in tab.items" :key="q" class="sup-faq-item">
              <span class="sup-faq-idx">{{ idx + 1 }}</span>
              <span class="sup-faq-q">{{ q }}</span>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-dialog>

    <!-- 官方客服弹窗 -->
    <el-dialog v-model="csVisible" title="官方客服" width="440px">
      <div class="sup-cs-body">
        <p>欢迎联系快团团供货商平台官方客服。</p>
        <p class="sup-cs-sub">服务时间：周一至周日 09:00 - 21:00</p>
        <p class="sup-cs-sub">当前供货商账号：{{ account.nickName }}（ID: {{ account.supplierAuthId }}）</p>
      </div>
      <template #footer>
        <el-button type="primary" @click="csVisible = false">我知道了</el-button>
      </template>
    </el-dialog>

    <!-- 消息中心抽屉 -->
    <el-drawer v-model="msgVisible" title="消息中心" size="400px">
      <div class="sup-empty-box">
        <el-empty description="暂无未读会话消息" />
      </div>
    </el-drawer>

    <!-- 通知抽屉 -->
    <el-drawer v-model="noticeVisible" title="系统通知" size="380px">
      <div class="sup-empty-box">
        <el-empty description="暂无新通知" />
      </div>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  SUPPLIER_SIDEBAR_MENUS,
  SUPPLIER_ACCOUNT,
  HOME_FAQ_TABS,
  type SupplierMenuItem,
} from '@/api/supplier/trackAData'

interface BreadcrumbItem {
  title: string
  path?: string
}

const route = useRoute()
const router = useRouter()

const menus = SUPPLIER_SIDEBAR_MENUS
const account = SUPPLIER_ACCOUNT
const faqTabs = HOME_FAQ_TABS

const collapsed = ref(false)
const showMsgTip = ref(true)
const helpVisible = ref(false)
const activeHelpTab = ref(faqTabs[0]?.name || '招商/入驻')
const csVisible = ref(false)
const msgVisible = ref(false)
const noticeVisible = ref(false)

const headerTitle = computed(() => {
  return (route.meta?.headerTitle as string) || (route.meta?.title as string) || '快团团供货商平台'
})

const breadcrumbs = computed<BreadcrumbItem[]>(() => {
  return (route.meta?.breadcrumb as BreadcrumbItem[]) || []
})

function isMenuActive(item: SupplierMenuItem): boolean {
  const activeMenu = route.meta?.activeMenu as string | undefined
  if (activeMenu && activeMenu === item.path) return true
  return item.activePatterns.some((pat) => new RegExp(pat).test(route.path))
}

function handleMenuClick(item: SupplierMenuItem) {
  if (item.openInNewTab) {
    const resolved = router.resolve(item.path)
    window.open(resolved.href, '_blank')
    return
  }
  router.push(item.path)
}

function openMessages() {
  showMsgTip.value = false
  msgVisible.value = true
}

function handleAccountCmd(cmd: string) {
  if (cmd === 'identity') router.push('/supplier/identity/base')
  else if (cmd === 'homepage') router.push('/supplier/identity/homepage')
  else if (cmd === 'grouper') router.push('/groups')
}
</script>

<style scoped>
.sup-shell {
  display: flex;
  min-height: 100vh;
  background: #f2f3f5;
  color: #333;
  font-size: 13px;
}

.sup-sidebar {
  width: 152px;
  flex-shrink: 0;
  background: #333a45;
  color: #c9d1d9;
  display: flex;
  flex-direction: column;
  transition: width 0.2s ease;
  user-select: none;
}

.sup-sidebar.collapsed {
  width: 60px;
}

.sup-brand {
  height: 54px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 14px;
  cursor: pointer;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.sup-logo-box {
  width: 30px;
  height: 30px;
  border-radius: 7px;
  background: linear-gradient(135deg, #43d35c 0%, #24b34b 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sup-logo-heart {
  color: #fff37a;
  font-size: 16px;
  line-height: 1;
}

.sup-brand-text {
  line-height: 1.15;
}

.sup-brand-main {
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 0.5px;
}

.sup-brand-sub {
  font-size: 11px;
  color: #9ba5b4;
}

.sup-nav {
  flex: 1;
  padding: 8px 0;
  overflow-y: auto;
}

.sup-nav-item {
  width: 100%;
  height: 40px;
  padding: 0 16px;
  border: none;
  background: transparent;
  color: #c2cad6;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  cursor: pointer;
  text-align: left;
  transition: background 0.15s, color 0.15s;
}

.sup-nav-item:hover {
  background: rgba(255, 255, 255, 0.07);
  color: #fff;
}

.sup-nav-item.active {
  background: #ffffff;
  color: #262626;
  font-weight: 600;
}

.sup-nav-icon {
  font-size: 15px;
  flex-shrink: 0;
}

.sup-nav-label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sup-sidebar-footer {
  height: 40px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  padding: 0 16px;
}

.sup-collapse-btn {
  border: none;
  background: transparent;
  color: #9ba5b4;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
}

.sup-collapse-btn:hover {
  color: #fff;
}

.sup-main-wrap {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.sup-header {
  height: 52px;
  background: #fff;
  border-bottom: 1px solid #e8eaed;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 20;
}

.sup-header-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.sup-bc-wrap {
  font-size: 13px;
}

.sup-bc-link {
  color: #666;
  text-decoration: none;
}

.sup-bc-link:hover {
  color: #3a7afe;
}

.sup-bc-current {
  color: #222;
  font-weight: 500;
}

.sup-bc-sep {
  margin: 0 6px;
  color: #bbb;
}

.sup-header-right {
  display: flex;
  align-items: center;
  gap: 18px;
}

.sup-top-entry {
  border: none;
  background: transparent;
  color: #555;
  font-size: 13px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  padding: 4px 2px;
}

.sup-top-entry:hover {
  color: #3a7afe;
}

.sup-msg-wrap {
  position: relative;
}

.sup-msg-tip {
  position: absolute;
  top: 34px;
  right: -12px;
  background: #141414;
  color: #fff;
  font-size: 12px;
  padding: 8px 12px;
  border-radius: 4px;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  z-index: 30;
}

.sup-msg-tip::before {
  content: '';
  position: absolute;
  top: -5px;
  right: 22px;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-bottom: 5px solid #141414;
}

.sup-msg-tip-close {
  border: none;
  background: transparent;
  color: #bbb;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
  padding: 0;
}

.sup-msg-tip-close:hover {
  color: #fff;
}

.sup-user-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  color: #333;
}

.sup-avatar {
  background: #d9dee6;
  color: #555;
  font-size: 12px;
}

.sup-user-name {
  max-width: 110px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
}

.sup-user-caret {
  font-size: 12px;
  color: #888;
}

.sup-content {
  flex: 1;
  padding: 14px 16px 24px;
  min-width: 0;
}

.sup-float-notice {
  position: fixed;
  right: 16px;
  bottom: 96px;
  width: 44px;
  height: 54px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  background: #fff;
  color: #3a7afe;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 11px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  z-index: 25;
}

.sup-float-notice:hover {
  border-color: #3a7afe;
}

.sup-faq-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 360px;
  overflow-y: auto;
}

.sup-faq-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.sup-faq-idx {
  width: 18px;
  height: 18px;
  border-radius: 3px;
  background: #eef4ff;
  color: #3a7afe;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  flex-shrink: 0;
}

.sup-cs-body p {
  margin: 0 0 8px;
  line-height: 1.6;
}

.sup-cs-sub {
  color: #666;
  font-size: 12px;
}

.sup-empty-box {
  padding: 40px 0;
}
</style>
