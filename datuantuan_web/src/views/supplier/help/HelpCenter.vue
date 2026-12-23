<template>
  <div class="help-page">
    <header class="help-header">
      <div class="help-header-inner">
        <span class="help-logo">
          <svg viewBox="0 0 32 32" width="26" height="26" fill="none">
            <rect width="32" height="32" rx="7" fill="#07c160" />
            <path d="M16 24.5s-7.5-4.7-7.5-10.3a4.3 4.3 0 0 1 7.5-2.8 4.3 4.3 0 0 1 7.5 2.8c0 5.6-7.5 10.3-7.5 10.3Z" fill="#fff" />
            <path d="M16 22.2s-4.8-3.1-4.8-6.8a2.7 2.7 0 0 1 4.8-1.7 2.7 2.7 0 0 1 4.8 1.7c0 3.7-4.8 6.8-4.8 6.8Z" fill="#ffd43b" />
          </svg>
        </span>
        <div class="help-brand-text">
          <div class="help-brand-name">快团团</div>
          <div class="help-brand-sub">供货商版本</div>
        </div>
        <span class="help-divider">|</span>
        <span class="help-title">帮助中心</span>
      </div>
    </header>

    <div class="help-container">
      <aside class="help-sidebar">
        <button
          v-for="cat in categories"
          :key="cat.key"
          type="button"
          class="help-cat-item"
          :class="{ active: activeCategoryKey === cat.key }"
          @click="selectCategory(cat.key)"
        >
          {{ cat.label }}
        </button>
      </aside>

      <main class="help-content">
        <div class="help-content-head">
          <h1 class="cat-title">{{ currentCategory?.label }}</h1>
          <span class="cat-count">共有 <span class="count-num">{{ currentCategory?.total ?? 0 }}</span> 条</span>
        </div>

        <ul v-if="currentCategory && currentCategory.articles.length" class="article-list">
          <li v-for="art in currentCategory.articles" :key="art.id" class="article-item">
            <span class="bullet">•</span>
            <a class="article-link" href="javascript:void(0)" @click="openArticle(art)">{{ art.title }}</a>
          </li>
        </ul>
        <div v-else class="help-empty">暂无已收录问答条目（原站该分类详情未在首轮采集中展开）</div>
      </main>
    </div>

    <el-dialog v-model="articleDialogVisible" :title="selectedArticle?.title || '帮助详情'" width="560px">
      <p class="article-placeholder">
        该问答条目已在帮助中心目录中 1:1 复刻；原站问答正文内容未在只读采集中逐条抓取（已记入未验证项清单）。
      </p>
      <template #footer>
        <el-button type="primary" color="#2d68f2" @click="articleDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetchHelpCategories } from '@/api/supplierTrackB'
import type { HelpCategoryItem } from '@/mock/supplierTrackB/apiFixtures'

const categories = ref<HelpCategoryItem[]>([])
const activeCategoryKey = ref('investmentPromotion')
const articleDialogVisible = ref(false)
const selectedArticle = ref<{ id: string; title: string } | null>(null)

const currentCategory = computed(() =>
  categories.value.find(c => c.key === activeCategoryKey.value) || categories.value[0]
)

const selectCategory = (key: string) => {
  activeCategoryKey.value = key
}

const openArticle = (art: { id: string; title: string }) => {
  selectedArticle.value = art
  articleDialogVisible.value = true
}

onMounted(async () => {
  categories.value = await fetchHelpCategories()
})
</script>

<style scoped lang="scss">
.help-page {
  min-height: 100vh;
  background: #fff;
  color: #333;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.help-header {
  height: 58px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.help-header-inner {
  width: 960px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.help-brand-name {
  font-size: 15px;
  font-weight: 700;
  color: #07c160;
  line-height: 1.1;
}

.help-brand-sub {
  font-size: 10px;
  color: #606266;
  line-height: 1.1;
}

.help-divider {
  color: #dcdfe6;
  margin: 0 4px;
}

.help-title {
  font-size: 17px;
  font-weight: 600;
  color: #1f2937;
}

.help-container {
  width: 960px;
  margin: 22px auto 48px;
  display: flex;
  gap: 36px;
}

.help-sidebar {
  width: 196px;
  flex-shrink: 0;
  border-right: 1px solid #f0f0f0;
  display: flex;
  flex-direction: column;
}

.help-cat-item {
  height: 44px;
  padding: 0 22px;
  text-align: left;
  font-size: 14px;
  color: #333;
  background: transparent;
  border: none;
  border-right: 2px solid transparent;
  cursor: pointer;

  &:hover {
    color: #2d68f2;
  }

  &.active {
    background: #eef4ff;
    color: #2d68f2;
    font-weight: 500;
    border-right-color: #2d68f2;
  }
}

.help-content {
  flex: 1;
  min-width: 0;
  padding-top: 6px;
}

.help-content-head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 18px;
}

.cat-title {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.cat-count {
  font-size: 13px;
  color: #606266;

  .count-num {
    color: #2d68f2;
    font-weight: 500;
  }
}

.article-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.article-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 1.5;

  .bullet {
    color: #9ca3af;
  }

  .article-link {
    color: #333;
    text-decoration: none;

    &:hover {
      color: #2d68f2;
      text-decoration: underline;
    }
  }
}

.help-empty {
  color: #9ca3af;
  font-size: 13px;
  padding: 24px 0;
}

.article-placeholder {
  font-size: 13px;
  line-height: 1.7;
  color: #4b5563;
  margin: 0;
}
</style>
