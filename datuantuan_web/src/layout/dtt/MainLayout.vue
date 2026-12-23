<template>
    <div class="dtt-layout">
        <aside class="dtt-sidebar" :class="{ collapsed: isCollapsed }">
            <div class="dtt-brand" @click="router.push('/groups')">
                <div class="dtt-logo">团</div>
                <div v-if="!isCollapsed" class="dtt-brand-text">
                    <div class="dtt-brand-name">大团团</div>
                    <div class="dtt-brand-sub">社群团购运营后台</div>
                </div>
            </div>

            <div v-if="!isCollapsed" class="dtt-menu-search">
                <el-input
                    v-model="menuKeyword"
                    placeholder="搜索菜单..."
                    size="small"
                    clearable
                    prefix-icon="Search"
                />
            </div>

            <el-scrollbar class="dtt-menu-scroll">
                <el-menu
                    :default-active="activePath"
                    :default-openeds="defaultOpeneds"
                    :collapse="isCollapsed"
                    router
                    class="dtt-menu"
                >
                    <el-sub-menu v-for="group in filteredGroups" :key="group.key" :index="group.key">
                        <template #title>
                            <el-icon><component :is="group.icon" /></el-icon>
                            <span>{{ group.title }}</span>
                        </template>
                        <el-menu-item v-for="item in group.items" :key="item.path" :index="item.path">
                            <span>{{ item.title }}</span>
                        </el-menu-item>
                    </el-sub-menu>
                </el-menu>
            </el-scrollbar>
        </aside>

        <div class="dtt-main">
            <header class="dtt-header">
                <div class="dtt-header-left">
                    <el-button text @click="isCollapsed = !isCollapsed" class="collapse-btn">
                        <el-icon :size="18">
                            <Expand v-if="isCollapsed" />
                            <Fold v-else />
                        </el-icon>
                    </el-button>
                    <el-breadcrumb separator="/">
                        <el-breadcrumb-item>{{ route.meta.groupTitle || '大团团' }}</el-breadcrumb-item>
                        <el-breadcrumb-item>{{ route.meta.title || '工作台' }}</el-breadcrumb-item>
                    </el-breadcrumb>
                </div>

                <div class="dtt-header-right">
                    <el-tag type="danger" effect="light" size="small">本地联调模式</el-tag>
                    <el-divider direction="vertical" />
                    <div class="dtt-user">
                        <el-avatar :size="28" style="background: #e02e24">团</el-avatar>
                        <span class="dtt-user-name">大团团示范店</span>
                    </div>
                </div>
            </header>

            <main class="dtt-content">
                <router-view />
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DTT_MENU_GROUPS } from '@/config/menu'

const route = useRoute()
const router = useRouter()

const isCollapsed = ref(false)
const menuKeyword = ref('')
const defaultOpeneds = ['core', 'orders', 'members']

const activePath = computed(() => route.path)

const filteredGroups = computed(() => {
    const kw = menuKeyword.value.trim().toLowerCase()
    if (!kw) return DTT_MENU_GROUPS
    return DTT_MENU_GROUPS.map(g => ({
        ...g,
        items: g.items.filter(i => i.title.toLowerCase().includes(kw) || i.path.toLowerCase().includes(kw))
    })).filter(g => g.items.length > 0)
})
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
    padding: 0 16px;
    border-bottom: 1px solid #f0f2f5;
    cursor: pointer;
    flex-shrink: 0;
}

.dtt-logo {
    width: 32px;
    height: 32px;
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

.dtt-brand-sub {
    font-size: 11px;
    color: #86909c;
}

.dtt-menu-search {
    padding: 10px 12px 6px;
}

.dtt-menu-scroll {
    flex: 1;
    overflow: hidden;
}

.dtt-menu {
    border-right: none;
    --el-menu-active-color: #e02e24;
    --el-menu-hover-bg-color: #fef2f2;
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
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
}

.dtt-header-left,
.dtt-header-right {
    display: flex;
    align-items: center;
    gap: 10px;
}

.collapse-btn {
    padding: 4px 6px;
}

.dtt-user {
    display: flex;
    align-items: center;
    gap: 8px;
}

.dtt-user-name {
    font-size: 13px;
    font-weight: 500;
    color: #1f2329;
}

.dtt-content {
    flex: 1;
    overflow-y: auto;
    padding: 16px 20px;
}
</style>