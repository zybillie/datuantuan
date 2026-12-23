<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-empty :description="`「${pageTitle}」页面待开发`">
                <template #extra>
                    <div style="font-size: 13px; color: #666; line-height: 1.8">
                        <div>路由路径：<code>{{ route.path }}</code></div>
                        <div>参考规格：<code>ktt-spec/pages/{{ specSlug }}.json</code></div>
                        <div>目标组件：<code>src/views/dtt/{{ viewKey }}.vue</code></div>
                    </div>
                </template>
            </el-empty>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const pageTitle = computed(() => String(route.meta.title || '未命名页面'))
const specSlug = computed(() => String(route.meta.slug || ''))
const viewKey = computed(() => String(route.meta.viewKey || ''))
</script>