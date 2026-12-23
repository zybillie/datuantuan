<template>
  <div class="sup-hc-page">
    <header class="sup-hc-header">
      <div class="sup-hc-brand">
        <span class="sup-hc-logo">❤</span>
        <span class="sup-hc-title">快团团供货商平台 · 帮助中心</span>
      </div>
      <router-link to="/supplier/home" class="sup-hc-back">返回供货商后台</router-link>
    </header>

    <div class="sup-hc-body">
      <aside class="sup-hc-sidebar">
        <button
          v-for="tab in faqTabs"
          :key="tab.name"
          type="button"
          class="sup-hc-nav"
          :class="{ active: activeTab === tab.name }"
          @click="selectTab(tab.name)"
        >
          {{ tab.name }}
        </button>
      </aside>

      <main class="sup-hc-main">
        <h2 class="sup-hc-cat-title">{{ activeTab }}</h2>
        <div class="sup-hc-list">
          <div
            v-for="(q, idx) in currentItems"
            :key="q"
            class="sup-hc-item"
            :class="{ selected: selectedQuestion === q }"
            @click="selectedQuestion = q"
          >
            <span class="sup-hc-num">{{ idx + 1 }}</span>
            <span class="sup-hc-q">{{ q }}</span>
          </div>
        </div>
        <div v-if="selectedQuestion" class="sup-hc-detail">
          <div class="sup-hc-detail-title">{{ selectedQuestion }}</div>
          <div class="sup-hc-detail-meta">所属分类：{{ activeTab }} · 快团团供货商平台官方指引</div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { HOME_FAQ_TABS } from '@/api/supplier/trackAData'

const route = useRoute()
const faqTabs = HOME_FAQ_TABS
const initTab = (route.query.tab as string) || faqTabs[0]?.name || '招商/入驻'
const activeTab = ref(faqTabs.some((t) => t.name === initTab) ? initTab : faqTabs[0]?.name || '招商/入驻')
const selectedQuestion = ref((route.query.q as string) || '')

const currentItems = computed(() => {
  return faqTabs.find((t) => t.name === activeTab.value)?.items || []
})

function selectTab(name: string) {
  activeTab.value = name
  selectedQuestion.value = ''
}
</script>

<style scoped>
.sup-hc-page {
  min-height: 100vh;
  background: #f2f3f5;
  color: #333;
  --el-color-primary: #3a7afe;
}

.sup-hc-header {
  height: 56px;
  background: #fff;
  border-bottom: 1px solid #e8eaed;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sup-hc-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sup-hc-logo {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: linear-gradient(135deg, #43d35c 0%, #24b34b 100%);
  color: #fff37a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.sup-hc-title {
  font-size: 16px;
  font-weight: 600;
}

.sup-hc-back {
  color: #3a7afe;
  text-decoration: none;
  font-size: 13px;
}

.sup-hc-body {
  max-width: 1080px;
  margin: 20px auto;
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 16px;
}

.sup-hc-sidebar {
  background: #fff;
  border-radius: 4px;
  padding: 12px 0;
  display: flex;
  flex-direction: column;
}

.sup-hc-nav {
  border: none;
  background: transparent;
  padding: 12px 20px;
  text-align: left;
  font-size: 14px;
  color: #555;
  cursor: pointer;
}

.sup-hc-nav.active {
  background: #eef4ff;
  color: #3a7afe;
  font-weight: 600;
  border-right: 3px solid #3a7afe;
}

.sup-hc-main {
  background: #fff;
  border-radius: 4px;
  padding: 24px 28px;
}

.sup-hc-cat-title {
  margin: 0 0 16px;
  font-size: 16px;
  font-weight: 600;
}

.sup-hc-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sup-hc-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
}

.sup-hc-item:hover,
.sup-hc-item.selected {
  background: #f5f8ff;
  color: #3a7afe;
}

.sup-hc-num {
  width: 20px;
  height: 20px;
  border-radius: 3px;
  background: #eef4ff;
  color: #3a7afe;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  flex-shrink: 0;
}

.sup-hc-detail {
  margin-top: 20px;
  padding: 16px;
  background: #f8f9fb;
  border-radius: 4px;
  border-left: 3px solid #3a7afe;
}

.sup-hc-detail-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 6px;
}

.sup-hc-detail-meta {
  font-size: 12px;
  color: #888;
}
</style>
