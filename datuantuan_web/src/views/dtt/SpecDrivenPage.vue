<template>
  <KttListPage
    v-if="spec && spec.pageType === 'list'"
    :spec="spec"
    :rows="[]"
    @toolbar-click="onToolbar"
    @row-action="onRowAction"
  />
  <KttFormPage v-else-if="spec" :spec="spec" />
  <div v-else class="dtt-page">
    <el-empty description="未找到该路由对应的 ktt-spec 配置" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import KttListPage from '@/components/dtt/KttListPage.vue'
import KttFormPage from '@/components/dtt/KttFormPage.vue'
import { getKttSpecByRoute } from '@/ktt-specs/loader'

const route = useRoute()
const spec = computed(() => getKttSpecByRoute(route.path))

function onToolbar(btn: string) {
  ElMessage.info(`「${btn}」已按 ktt-spec 渲染，待接入业务弹窗/接口`)
}

function onRowAction(action: string) {
  ElMessage.info(`「${action}」已按 ktt-spec 渲染，待接入业务交互`)
}
</script>