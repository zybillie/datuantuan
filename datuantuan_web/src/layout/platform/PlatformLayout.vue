<template>
    <div class="platform-layout">
        <aside class="platform-sidebar" :class="{ collapsed }">
            <div class="platform-brand" @click="router.push('/platform/dashboard')">
                <div class="platform-logo">团</div>
                <div v-if="!collapsed" class="platform-brand-text">
                    <div class="platform-brand-name">大团团平台端</div>
                    <div class="platform-brand-sub">平台总后台</div>
                </div>
            </div>
            <el-scrollbar class="platform-menu-scroll">
                <el-menu
                    :default-active="activePath"
                    :collapse="collapsed"
                    router
                    unique-opened
                    class="platform-menu"
                >
                    <el-sub-menu v-for="group in PLATFORM_MENUS" :key="group.key" :index="group.key">
                        <template #title>
                            <el-icon><component :is="group.icon" /></el-icon>
                            <span>{{ group.title }}</span>
                        </template>
                        <el-menu-item v-for="child in group.children" :key="child.path" :index="child.path">
                            {{ child.title }}
                        </el-menu-item>
                    </el-sub-menu>
                </el-menu>
            </el-scrollbar>
            <button type="button" class="platform-collapse" @click="collapsed = !collapsed">
                {{ collapsed ? '展开' : '收起菜单' }}
            </button>
        </aside>

        <div class="platform-main">
            <header class="platform-header">
                <div class="platform-header-left">
                    <span class="platform-crumb">{{ pageTitle }}</span>
                </div>
                <div class="platform-header-right">
                    <el-color-picker v-model="themeColor" size="small" @change="onThemeChange" />
                    <el-button @click="router.push('/groups')">切换团长后台</el-button>
                    <el-avatar :size="28" class="platform-avatar">平</el-avatar>
                </div>
            </header>
            <div class="platform-tabs">
                <button
                    v-for="tab in tabs"
                    :key="tab.path"
                    type="button"
                    class="platform-tab"
                    :class="{ active: tab.path === route.path }"
                    @click="router.push(tab.path)"
                >
                    {{ tab.title }}
                </button>
            </div>
            <main class="platform-content">
                <router-view />
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { PLATFORM_MENUS } from '@/config/platformMenu'
import { setThemeColor } from '@/utils/common'

const route = useRoute()
const router = useRouter()
const collapsed = ref(false)
const themeColor = ref('#3b6cff')
const tabs = ref<Array<{ path: string; title: string }>>([])

const activePath = computed(() => String(route.meta?.activeMenu || route.path))
const pageTitle = computed(() => String(route.meta?.title || '经营概览'))

watch(
    () => route.fullPath,
    () => {
        const title = String(route.meta?.title || '')
        if (!title || !route.path.startsWith('/platform') || route.path === '/platform/login') return
        if (!tabs.value.some((item) => item.path === route.path)) {
            tabs.value.push({ path: route.path, title })
        }
        if (tabs.value.length > 12) tabs.value.shift()
    },
    { immediate: true },
)

function onThemeChange(color: string | null) {
    if (!color) return
    setThemeColor(color, 'light')
}

onMounted(() => {
    setThemeColor(themeColor.value, 'light')
})

onUnmounted(() => {
    setThemeColor('#e02e24', 'light')
})
</script>

<style scoped lang="scss">
.platform-layout {
    display: flex;
    width: 100%;
    height: 100vh;
    overflow: hidden;
    background: var(--platform-bg);
    color: var(--platform-text);
}

.platform-sidebar {
    width: var(--platform-sidebar-width);
    background: #fff;
    border-right: 1px solid var(--platform-border);
    display: flex;
    flex-direction: column;
    flex-shrink: 0;

    &.collapsed {
        width: 72px;
    }
}

.platform-brand {
    height: var(--platform-header-height);
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 16px;
    cursor: pointer;
    border-bottom: 1px solid var(--platform-border);
}

.platform-logo {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: var(--el-color-primary);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
}

.platform-brand-name {
    font-size: 15px;
    font-weight: 700;
}

.platform-brand-sub {
    font-size: 12px;
    color: var(--platform-muted);
}

.platform-menu-scroll {
    flex: 1;
}

.platform-menu {
    border-right: none;
}

.platform-collapse {
    border: none;
    border-top: 1px solid var(--platform-border);
    background: #fff;
    height: 44px;
    cursor: pointer;
    color: #4e5969;
}

.platform-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
}

.platform-header {
    height: var(--platform-header-height);
    background: #fff;
    border-bottom: 1px solid var(--platform-border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
}

.platform-header-right {
    display: flex;
    align-items: center;
    gap: 12px;
}

.platform-avatar {
    background: var(--el-color-primary);
}

.platform-tabs {
    display: flex;
    gap: 8px;
    padding: 8px 16px 0;
    overflow-x: auto;
}

.platform-tab {
    border: 1px solid var(--platform-border);
    background: #fff;
    border-radius: 6px 6px 0 0;
    padding: 6px 10px;
    font-size: 12px;
    color: #4e5969;
    cursor: pointer;

    &.active {
        color: var(--el-color-primary);
        border-color: var(--el-color-primary-light-7);
        background: var(--el-color-primary-light-9);
    }
}

.platform-content {
    flex: 1;
    overflow: auto;
    padding: 16px 20px 24px;
}

.platform-crumb {
    font-size: 15px;
    font-weight: 600;
}
</style>
