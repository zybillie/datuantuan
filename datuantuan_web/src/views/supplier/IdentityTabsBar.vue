<template>
  <div class="sup-id-tabs">
    <button
      v-for="tab in tabs"
      :key="tab.path"
      type="button"
      class="sup-id-tab"
      :class="{ active: route.path === tab.path }"
      @click="router.push(tab.path)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const tabs = [
  { label: '基本信息', path: '/supplier/identity/base' },
  { label: '主体信息', path: '/supplier/identity/company' },
  { label: '品牌资质', path: '/supplier/identity/brand_list' },
]
</script>

<style scoped>
.sup-id-tabs {
  display: flex;
  align-items: center;
  gap: 28px;
  border-bottom: 1px solid #eceef2;
  margin-bottom: 18px;
}

.sup-id-tab {
  border: none;
  background: transparent;
  padding: 10px 2px;
  font-size: 14px;
  color: #555;
  cursor: pointer;
  position: relative;
}

.sup-id-tab:hover {
  color: #3a7afe;
}

.sup-id-tab.active {
  color: #3a7afe;
  font-weight: 600;
}

.sup-id-tab.active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: #3a7afe;
}
</style>
