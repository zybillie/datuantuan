<template>
  <div class="sup-ph-card">
    <div class="sup-ph-badge">快团团供货商平台</div>
    <h2 class="sup-ph-title">{{ moduleTitle }}</h2>
    <p class="sup-ph-desc">
      当前页面路由 <code>{{ route.fullPath }}</code> 属于供应商后台业务模块（待 B 线合入后自动承接），已保持在供货商后台框架内。
    </p>
    <div class="sup-ph-actions">
      <el-button type="primary" @click="router.push('/supplier/home')">返回供货商首页</el-button>
      <el-button @click="router.back()">返回上一页</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { SUPPLIER_SIDEBAR_MENUS } from '@/api/supplier/trackAData'

const route = useRoute()
const router = useRouter()

const moduleTitle = computed(() => {
  const matched = SUPPLIER_SIDEBAR_MENUS.find((m) =>
    m.activePatterns.some((pat) => new RegExp(pat).test(route.path)),
  )
  return matched ? matched.title : '供货商平台页面'
})
</script>

<style scoped>
.sup-ph-card {
  max-width: 720px;
  margin: 48px auto;
  background: #fff;
  border-radius: 6px;
  padding: 44px 36px;
  text-align: center;
}

.sup-ph-badge {
  display: inline-block;
  padding: 3px 12px;
  border-radius: 12px;
  background: #eef4ff;
  color: #3a7afe;
  font-size: 12px;
  margin-bottom: 14px;
}

.sup-ph-title {
  margin: 0 0 12px;
  font-size: 20px;
  color: #222;
}

.sup-ph-desc {
  margin: 0 0 24px;
  font-size: 13px;
  color: #666;
  line-height: 1.7;
}

.sup-ph-desc code {
  background: #f5f6f8;
  padding: 2px 6px;
  border-radius: 3px;
  color: #3a7afe;
}

.sup-ph-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}
</style>
