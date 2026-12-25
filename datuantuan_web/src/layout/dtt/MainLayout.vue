<template>
    <div class="dtt-layout">
        <aside class="dtt-sidebar" :class="{ collapsed: isCollapsed }">
            <div class="dtt-brand" @click="router.push('/groups')">
                <div class="dtt-logo">团</div>
                <div v-if="!isCollapsed" class="dtt-brand-text">
                    <div class="dtt-brand-name">大团团</div>
                </div>
            </div>

            <el-scrollbar class="dtt-menu-scroll">
                <el-menu
                    :default-active="activePath"
                    :collapse="isCollapsed"
                    router
                    unique-opened
                    class="dtt-menu"
                >
                    <template v-for="entry in DTT_SIDEBAR_MENUS" :key="entry.kind === 'item' ? entry.path : entry.key">
                        <el-menu-item v-if="entry.kind === 'item'" :index="entry.path">
                            <el-icon><component :is="entry.icon" /></el-icon>
                            <template #title>
                                <span class="menu-title-wrap">
                                    <span>{{ entry.title }}</span>
                                    <span v-if="entry.badge" class="menu-new-badge">{{ entry.badge }}</span>
                                </span>
                            </template>
                        </el-menu-item>

                        <el-sub-menu v-else :index="entry.key">
                            <template #title>
                                <el-icon><component :is="entry.icon" /></el-icon>
                                <span>{{ entry.title }}</span>
                            </template>
                            <el-menu-item v-for="child in entry.children" :key="child.path" :index="child.path">
                                <span>{{ child.title }}</span>
                            </el-menu-item>
                        </el-sub-menu>
                    </template>
                </el-menu>
            </el-scrollbar>

            <div class="dtt-sidebar-footer">
                <button
                    type="button"
                    class="sidebar-collapse-btn"
                    :title="isCollapsed ? '展开菜单' : '收起菜单'"
                    @click="isCollapsed = !isCollapsed"
                >
                    <el-icon :size="16">
                        <Expand v-if="isCollapsed" />
                        <Fold v-else />
                    </el-icon>
                </button>
            </div>
        </aside>

        <div class="dtt-main">
            <header class="dtt-header">
                <div class="dtt-header-left">
                    <nav v-if="headerBreadcrumbs.length > 0" class="dtt-header-breadcrumb" aria-label="breadcrumb">
                        <template v-for="(crumb, idx) in headerBreadcrumbs" :key="crumb.label">
                            <button
                                v-if="crumb.to && idx < headerBreadcrumbs.length - 1"
                                type="button"
                                class="dtt-crumb-link"
                                @click="router.push(crumb.to)"
                            >
                                {{ crumb.label }}
                            </button>
                            <span v-else class="dtt-crumb-current">{{ crumb.label }}</span>
                            <span v-if="idx < headerBreadcrumbs.length - 1" class="dtt-crumb-sep">&gt;</span>
                        </template>
                    </nav>
                    <span v-else class="dtt-page-title">{{ pageTitle }}</span>
                </div>

                <div class="dtt-header-right">
                    <button type="button" class="header-link-btn" @click="noticeDrawerVisible = true">
                        <el-icon :size="15"><ChatDotRound /></el-icon>
                        <span>消息</span>
                    </button>
                    <button type="button" class="header-link-btn" @click="helpDialogVisible = true">
                        <el-icon :size="15"><QuestionFilled /></el-icon>
                        <span>帮助中心</span>
                    </button>
                    <button type="button" class="header-link-btn" @click="rulesDialogVisible = true">
                        <el-icon :size="15"><Document /></el-icon>
                        <span>规则中心</span>
                    </button>
                    <button type="button" class="header-link-btn" @click="router.push('/platform/dashboard')">
                        <span>进入平台总后台</span>
                    </button>

                    <el-dropdown trigger="click" @command="handleAccountCommand">
                        <button type="button" class="dtt-user-trigger">
                            <el-avatar :size="28" style="background: #e02e24">团</el-avatar>
                            <el-icon :size="12" class="user-chevron"><ArrowDown /></el-icon>
                        </button>
                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item disabled>大团团示范店</el-dropdown-item>
                                <el-dropdown-item divided command="/setting/home">主页设置</el-dropdown-item>
                                <el-dropdown-item command="/identity/license_detail">账户管理</el-dropdown-item>
                                <el-dropdown-item command="/data/feedback_create">功能反馈</el-dropdown-item>
                                <el-dropdown-item command="/platform/dashboard">进入平台总后台</el-dropdown-item>
                                <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </div>
            </header>

            <main class="dtt-content" :class="{ 'dock-clearance': dockClearance }">
                <router-view />
            </main>
        </div>

        <!-- 右侧中部悬浮入口（严格对齐原站 智能助手 / 通知） -->
        <div class="floating-dock" aria-label="快捷悬浮入口">
            <button type="button" class="floating-dock-item" @click="assistantDrawerVisible = true">
                <svg class="floating-icon" viewBox="0 0 24 24" width="20" height="20" fill="none">
                    <path d="M12 3v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                    <rect x="4" y="6" width="16" height="12" rx="4" stroke="currentColor" stroke-width="1.8" />
                    <circle cx="9.2" cy="11.5" r="1.2" fill="currentColor" />
                    <circle cx="14.8" cy="11.5" r="1.2" fill="currentColor" />
                    <path d="M9.5 14.8c.7.7 4.3.7 5 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                </svg>
                <span class="floating-label">智能助手</span>
            </button>
            <div class="floating-divider" />
            <button type="button" class="floating-dock-item" @click="noticeDrawerVisible = true">
                <span class="floating-icon-wrap">
                    <svg class="floating-icon" viewBox="0 0 24 24" width="20" height="20" fill="none">
                        <rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="currentColor" />
                        <path d="M4.5 7l7.5 5.5L19.5 7" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    <span v-if="unreadNoticeCount > 0" class="floating-red-dot" />
                </span>
                <span class="floating-label">通知</span>
            </button>
        </div>

        <!-- 智能助手抽屉 -->
        <el-drawer v-model="assistantDrawerVisible" title="智能助手" size="380px">
            <div class="drawer-panel">
                <p class="drawer-intro">您好，我是大团团智能助手，可为您快速解答开团、订单发货、售后与核销常见问题。</p>
                <div class="quick-q-list">
                    <el-button
                        v-for="q in assistantQuestions"
                        :key="q.title"
                        plain
                        class="quick-q-btn"
                        @click="activeAssistantAnswer = q.answer"
                    >
                        {{ q.title }}
                    </el-button>
                </div>
                <div v-if="activeAssistantAnswer" class="assistant-answer">
                    {{ activeAssistantAnswer }}
                </div>
            </div>
        </el-drawer>

        <!-- 通知/消息抽屉 -->
        <el-drawer v-model="noticeDrawerVisible" title="平台通知与消息" size="380px" @open="unreadNoticeCount = 0">
            <div class="drawer-panel">
                <div v-for="item in notices" :key="item.id" class="notice-card">
                    <div class="notice-title">{{ item.title }}</div>
                    <div class="notice-desc">{{ item.desc }}</div>
                    <div class="notice-time">{{ item.time }}</div>
                </div>
            </div>
        </el-drawer>

        <!-- 帮助中心弹窗 -->
        <el-dialog v-model="helpDialogVisible" title="帮助中心" width="520px">
            <div class="info-dialog-list">
                <div class="info-row"><strong>1. 如何快速发起团购？</strong><p>在「团购活动」页点击「+ 一键开团」，选择普通团购、预售团购、报名活动或卡券团购即可创建。</p></div>
                <div class="info-row"><strong>2. 如何批量整理团购分类？</strong><p>在「团购活动」工具栏点击「批量移动分类」，选择分类并勾选团购后即可批量归类。</p></div>
                <div class="info-row"><strong>3. 如何导出并核销团购订单？</strong><p>在「订单管理 - 团购订单」或「商品核销」中按活动筛选订单并执行批量导出或核销。</p></div>
            </div>
        </el-dialog>

        <!-- 规则中心弹窗 -->
        <el-dialog v-model="rulesDialogVisible" title="规则中心" width="520px">
            <div class="info-dialog-list">
                <div class="info-row"><strong>平台商品发布规范</strong><p>请确保团购商品标题、主图、价格及售后说明真实准确，严禁发布违禁或侵权商品。</p></div>
                <div class="info-row"><strong>发货与售后履约规则</strong><p>团长应按承诺时效发货与核销，团员申请售后需在规定时间内完成审核与退款处理。</p></div>
            </div>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, provide, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { DTT_SIDEBAR_MENUS } from '@/config/menu'
import { logoutCaptainSession } from '@/api/dtt/request'

const route = useRoute()
const router = useRouter()

const isCollapsed = ref(false)
const assistantDrawerVisible = ref(false)
const noticeDrawerVisible = ref(false)
const helpDialogVisible = ref(false)
const rulesDialogVisible = ref(false)
const unreadNoticeCount = ref(1)
const activeAssistantAnswer = ref('')

const assistantQuestions = [
    { title: '如何设置团购置顶与批量移动分类？', answer: '在团购卡片点击「团管理 - 置顶」即可置顶；点击工具栏「批量移动分类」可进入批量分类页面。' },
    { title: '如何查看单个团购的收入与订单数据？', answer: '点击团购卡片中的「团数据详情 >」即可在新标签页查看资金中心与用户数据。' },
    { title: '订单如何快速核销与退款？', answer: '进入「商品核销」或「售后管理 - 批量退款」即可按订单号或活动批量处理。' }
]

const notices = [
    {
        id: 'n1',
        title: '「包裹中心」功能升级通知',
        desc: '追踪发货物流、处理异常运单更便捷，支持一键查看异常包裹。',
        time: '今天 09:30'
    },
    {
        id: 'n2',
        title: '隐私号码保护提示',
        desc: '用户真实手机号默认脱敏展示，如需联系团员可使用虚拟号功能。',
        time: '昨天 18:00'
    }
]

const activePath = computed(() => String(route.meta?.activeMenu || route.path))
const headerTitleOverride = ref<string | null>(null)
watch(
    () => route.fullPath,
    () => {
        headerTitleOverride.value = null
    }
)
provide('setDttHeaderTitle', (title: string | null) => {
    headerTitleOverride.value = title
})

const pageTitle = computed(() => headerTitleOverride.value || String(route.meta?.headerTitle || route.meta?.title || '团购活动'))

// 右侧悬浮「智能助手/通知」栏（right:16px，宽约 62px）会压住内容右缘；
// 以下 PR #16 路由在 1440 宽下为内容区预留右侧间距，避免操作列/分页/按钮被遮挡。
const DOCK_CLEARANCE_PATHS = new Set([
    '/local_life/list',
    '/local_life/edit',
    '/local_life/store_list',
    '/local_life/store_statistics',
    '/supply_batch_refund',
    '/supply/goods',
    '/orders/grouper/data_center',
    '/orders/grouper/push_order_record',
    '/work_wechat',
    '/work_wechat/index',
    '/live/list',
    '/orders/package_center',
    '/orders/modify_address',
    '/data/feedback_create'
])
const dockClearance = computed(() => DOCK_CLEARANCE_PATHS.has(route.path))
const headerBreadcrumbs = computed(() => {
    const list = route.meta?.breadcrumbs as Array<{ label: string; to?: string }> | undefined
    return Array.isArray(list) ? list : []
})

async function handleAccountCommand(cmd: string) {
    if (cmd === 'logout') {
        await logoutCaptainSession()
        ElMessage.success('已退出登录')
        return
    }
    router.push(cmd)
}
</script>

<style scoped lang="scss">
.dtt-layout {
    display: flex;
    width: 100%;
    height: 100vh;
    overflow: hidden;
}

.dtt-sidebar {
    width: var(--dtt-sidebar-width);
    background: #fff;
    border-right: 1px solid #eceef2;
    display: flex;
    flex-direction: column;
    transition: width 0.2s ease;
    flex-shrink: 0;

    &.collapsed {
        width: 64px;
    }
}

.dtt-brand {
    height: var(--dtt-header-height);
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 18px;
    border-bottom: 1px solid #f0f2f5;
    cursor: pointer;
    flex-shrink: 0;
}

.dtt-logo {
    width: 30px;
    height: 30px;
    border-radius: 8px;
    background: #e02e24;
    color: #fff;
    font-size: 16px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.dtt-brand-name {
    font-size: 16px;
    font-weight: 700;
    color: #1f2329;
    line-height: 1.2;
}

.dtt-menu-scroll {
    flex: 1;
    overflow: hidden;
}

.dtt-menu {
    border-right: none;
    --el-menu-active-color: #e02e24;
    --el-menu-hover-bg-color: #fef2f2;
    --el-menu-item-height: 44px;
    --el-menu-sub-item-height: 40px;
}

.menu-title-wrap {
    display: inline-flex;
    align-items: center;
    gap: 6px;
}

.menu-new-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 5px;
    height: 16px;
    line-height: 16px;
    border-radius: 8px;
    background: #e02e24;
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.2px;
}

.dtt-sidebar-footer {
    height: 42px;
    border-top: 1px solid #f0f2f5;
    display: flex;
    align-items: center;
    padding: 0 16px;
    flex-shrink: 0;
}

.sidebar-collapse-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border: none;
    background: transparent;
    color: #606266;
    border-radius: 6px;
    cursor: pointer;

    &:hover {
        background: #fef2f2;
        color: #e02e24;
    }
}

.dtt-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    background: var(--dtt-bg);
}

.dtt-header {
    height: var(--dtt-header-height);
    background: #fff;
    border-bottom: 1px solid #eceef2;
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
}

.dtt-header-left {
    display: flex;
    align-items: center;
}

.dtt-page-title {
    font-size: 15px;
    font-weight: 500;
    color: #1f2329;
}

.dtt-header-breadcrumb {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
}

.dtt-crumb-link {
    border: none;
    background: transparent;
    padding: 0;
    color: #606266;
    font-size: 14px;
    cursor: pointer;

    &:hover {
        color: #e02e24;
    }
}

.dtt-crumb-sep {
    color: #c0c4cc;
    font-size: 13px;
}

.dtt-crumb-current {
    color: #1f2329;
    font-weight: 600;
}

.dtt-header-right {
    display: flex;
    align-items: center;
    gap: 18px;
}

.header-link-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    border: none;
    background: transparent;
    color: #4e5969;
    font-size: 13px;
    cursor: pointer;
    padding: 4px 2px;

    &:hover {
        color: #e02e24;
    }
}

.dtt-user-trigger {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: none;
    background: transparent;
    cursor: pointer;
    padding: 2px;
}

.user-chevron {
    color: #86909c;
}

.dtt-content {
    flex: 1;
    overflow-y: auto;
    padding: 16px 20px;
}

.dtt-content.dock-clearance {
    padding-right: 86px;
}

.floating-dock {
    position: fixed;
    right: 16px;
    top: 56%;
    transform: translateY(-50%);
    z-index: 1200;
    background: #fff;
    border: 1px solid #ebeef5;
    border-radius: 6px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    overflow: hidden;
}

.floating-dock-item {
    width: 60px;
    padding: 10px 4px;
    border: none;
    background: #fff;
    color: #e02e24;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    transition: background-color 0.15s;

    &:hover {
        background: #fef2f2;
    }
}

.floating-icon-wrap {
    position: relative;
    display: inline-flex;
}

.floating-red-dot {
    position: absolute;
    top: -2px;
    right: -3px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #ff4d4f;
    border: 1px solid #fff;
}

.floating-label {
    font-size: 11px;
    color: #4e5969;
    line-height: 1.2;
}

.floating-divider {
    height: 1px;
    background: #f0f2f5;
    margin: 0 8px;
}

.drawer-panel {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.drawer-intro {
    margin: 0;
    font-size: 13px;
    color: #4e5969;
    line-height: 1.6;
}

.quick-q-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.quick-q-btn {
    margin-left: 0 !important;
    justify-content: flex-start;
    white-space: normal;
    text-align: left;
    height: auto;
    padding: 10px 12px;
}

.assistant-answer {
    background: #f7f8fa;
    border-radius: 6px;
    padding: 12px;
    font-size: 13px;
    color: #1f2329;
    line-height: 1.6;
}

.notice-card {
    border: 1px solid #ebeef5;
    border-radius: 6px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.notice-title {
    font-size: 14px;
    font-weight: 600;
    color: #1f2329;
}

.notice-desc {
    font-size: 13px;
    color: #4e5969;
    line-height: 1.5;
}

.notice-time {
    font-size: 12px;
    color: #86909c;
}

.info-dialog-list {
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.info-row {
    font-size: 13px;
    color: #1f2329;
    p {
        margin: 6px 0 0;
        color: #4e5969;
        line-height: 1.6;
    }
}
</style>
