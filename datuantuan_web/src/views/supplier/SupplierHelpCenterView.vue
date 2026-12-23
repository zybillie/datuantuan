<template>
  <div class="sup-hc-page">
    <header class="sup-hc-header">
      <div class="sup-hc-brand">
        <span class="sup-hc-logo">❤</span>
        <div class="sup-hc-brand-text">
          <span class="sup-hc-brand-name">快团团</span>
          <span class="sup-hc-brand-sub">供货商版本</span>
        </div>
        <span class="sup-hc-sep">|</span>
        <span class="sup-hc-title">帮助中心</span>
      </div>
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
        <div class="sup-hc-cat-head">
          <h2 class="sup-hc-cat-title">{{ activeTab }}</h2>
          <span class="sup-hc-total">共有 <em class="sup-hc-count">{{ currentItems.length }}</em> 条</span>
        </div>
        <ul class="sup-hc-list">
          <li
            v-for="q in currentItems"
            :key="q"
            class="sup-hc-item"
            :class="{ selected: selectedQuestion === q }"
            @click="selectedQuestion = q"
          >
            <span class="sup-hc-dot">•</span>
            <span class="sup-hc-q">{{ q }}</span>
          </li>
        </ul>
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
  background: #fff;
  color: #333;
  --el-color-primary: #3a7afe;
}

.sup-hc-header {
  height: 54px;
  background: #fff;
  border-bottom: 1px solid #f0f1f4;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sup-hc-brand {
  width: 960px;
  display: flex;
  align-items: center;
  gap: 8px;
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
  font-size: 14px;
}

.sup-hc-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.sup-hc-brand-name {
  font-size: 14px;
  font-weight: 700;
  color: #24b34b;
}

.sup-hc-brand-sub {
  font-size: 10px;
  color: #888;
}

.sup-hc-sep {
  color: #dcdfe6;
  margin: 0 4px;
}

.sup-hc-title {
  font-size: 15px;
  font-weight: 600;
  color: #222;
}

.sup-hc-body {
  width: 960px;
  margin: 16px auto 40px;
  display: grid;
  grid-template-columns: 180px 1fr;
  min-height: calc(100vh - 90px);
}

.sup-hc-sidebar {
  border-right: 1px solid #f0f1f4;
  padding: 4px 0;
  display: flex;
  flex-direction: column;
}

.sup-hc-nav {
  border: none;
  background: transparent;
  padding: 13px 20px;
  text-align: left;
  font-size: 14px;
  color: #333;
  cursor: pointer;
}

.sup-hc-nav.active {
  background: #edf4ff;
  color: #3a7afe;
  font-weight: 500;
  border-right: 2px solid #3a7afe;
}

.sup-hc-main {
  padding: 10px 36px;
}

.sup-hc-cat-head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 18px;
}

.sup-hc-cat-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #222;
}

.sup-hc-total {
  font-size: 12px;
  color: #999;
}

.sup-hc-count {
  font-style: normal;
  color: #3a7afe;
  font-weight: 500;
}

.sup-hc-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.sup-hc-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
  font-size: 13px;
  color: #333;
  line-height: 1.5;
}

.sup-hc-item:hover,
.sup-hc-item.selected {
  color: #3a7afe;
}

.sup-hc-dot {
  color: #999;
  line-height: 1.4;
}

.sup-hc-detail {
  margin-top: 22px;
  padding: 14px 16px;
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
