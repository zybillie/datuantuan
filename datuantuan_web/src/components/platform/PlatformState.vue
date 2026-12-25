<template>
    <div v-if="loading" class="platform-state">
        <el-skeleton :rows="6" animated />
    </div>
    <div v-else-if="error" class="platform-state platform-state-error">
        <el-empty :description="error">
            <el-button type="primary" @click="$emit('retry')">重试</el-button>
        </el-empty>
    </div>
    <div v-else-if="empty" class="platform-state">
        <el-empty :description="emptyText">
            <el-button @click="$emit('retry')">重新加载</el-button>
        </el-empty>
    </div>
    <slot v-else />
</template>

<script setup lang="ts">
withDefaults(defineProps<{
    loading: boolean
    error: string
    empty?: boolean
    emptyText?: string
}>(), {
    empty: false,
    emptyText: '暂无数据',
})

defineEmits<{ retry: [] }>()
</script>

<style scoped>
.platform-state {
    padding: 24px 8px;
}
.platform-state-error :deep(.el-empty__description) {
    color: #f53f3f;
}
</style>
