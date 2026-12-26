<template>
  <div class="sup-chat-page">
    <header class="sup-chat-header">
      <span class="sup-chat-title">聊天系统</span>
      <div class="sup-chat-user">
        <el-avatar :size="26">{{ accountInitial }}</el-avatar>
        <el-icon :size="12" color="#999"><CaretBottom /></el-icon>
      </div>
    </header>

    <div class="sup-chat-body">
      <aside class="sup-chat-left">
        <div class="sup-chat-shop">
          <div class="sup-chat-shop-info">
            <el-avatar :size="34">{{ accountInitial }}</el-avatar>
            <span class="sup-chat-shop-name">{{ account.nickName || '当前供货商' }}</span>
          </div>
          <div class="sup-chat-shop-tools">
            <div class="sup-chat-tool-item sup-chat-tool-setting">
              <el-icon :size="15"><Setting /></el-icon>
              <span>设置</span>
              <div class="sup-chat-setting-tip">
                <span class="sup-chat-tip-arrow" />
                <span>PC端也支持团长消息设置啦</span>
              </div>
            </div>
            <div class="sup-chat-tool-item">
              <el-icon :size="15"><Iphone /></el-icon>
              <span>移动端</span>
            </div>
          </div>
        </div>

        <div class="sup-chat-tab-bar">
          <span class="sup-chat-tab active">客服消息</span>
        </div>

        <div class="sup-chat-search">
          <el-input v-model="keyword" placeholder="昵称/聊天记录" size="small" />
          <a href="javascript:;" class="sup-chat-link" @click.prevent>查询</a>
          <a href="javascript:;" class="sup-chat-link" @click.prevent>批量转移</a>
        </div>

        <div class="sup-chat-seg">
          <button
            type="button"
            :class="{ active: filter === 'all' }"
            @click="filter = 'all'"
          >全部会话</button>
          <button
            type="button"
            :class="{ active: filter === 'unread' }"
            @click="filter = 'unread'"
          >未读会话</button>
        </div>

        <div class="sup-chat-empty">
          <el-icon :size="48" color="#c4c9d4"><ChatDotRound /></el-icon>
          <span>暂无消息</span>
        </div>
      </aside>

      <main class="sup-chat-right">
        <div class="sup-chat-watermark">
          <div class="sup-chat-wm-logo">❤ 大团团</div>
          <div class="sup-chat-wm-sub">客服聊天平台</div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { loadSupplierAccount, supplierAccountInitial, useSupplierAccount } from '@/api/supplier/session'

const account = useSupplierAccount()
const accountInitial = computed(() => supplierAccountInitial())

onMounted(() => {
  void loadSupplierAccount()
})
const keyword = ref('')
const filter = ref<'all' | 'unread'>('all')
</script>

<style scoped>
.sup-chat-page {
  min-height: 100vh;
  background: #f2f3f5;
  display: flex;
  flex-direction: column;
  --el-color-primary: #3a7afe;
}

.sup-chat-header {
  height: 50px;
  background: #fff;
  border-bottom: 1px solid #e8eaed;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sup-chat-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.sup-chat-user {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}

.sup-chat-body {
  flex: 1;
  display: flex;
  padding: 12px;
  gap: 12px;
}

.sup-chat-left {
  width: 310px;
  background: #fff;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  padding: 14px;
}

.sup-chat-shop {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.sup-chat-shop-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sup-chat-shop-name {
  font-weight: 600;
  font-size: 14px;
}

.sup-chat-shop-tools {
  display: flex;
  gap: 12px;
  font-size: 11px;
  color: #666;
}

.sup-chat-tool-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  cursor: pointer;
  position: relative;
}

.sup-chat-setting-tip {
  position: absolute;
  top: 42px;
  left: 50%;
  transform: translateX(-50%);
  background: #141414;
  color: #fff;
  font-size: 12px;
  white-space: nowrap;
  padding: 8px 12px;
  border-radius: 4px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
  z-index: 10;
}

.sup-chat-tip-arrow {
  position: absolute;
  top: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-bottom: 5px solid #141414;
}

.sup-chat-tab-bar {
  border-bottom: 1px solid #f0f1f4;
  margin-bottom: 12px;
}

.sup-chat-tab {
  display: inline-block;
  padding: 6px 2px;
  font-size: 13px;
  color: #3a7afe;
  border-bottom: 2px solid #3a7afe;
  font-weight: 600;
}

.sup-chat-search {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.sup-chat-link {
  color: #3a7afe;
  font-size: 12px;
  text-decoration: none;
  white-space: nowrap;
}

.sup-chat-seg {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 24px;
}

.sup-chat-seg button {
  border: none;
  background: #fff;
  padding: 6px;
  font-size: 12px;
  color: #555;
  cursor: pointer;
}

.sup-chat-seg button.active {
  background: #eef4ff;
  color: #3a7afe;
  font-weight: 600;
}

.sup-chat-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #999;
  font-size: 13px;
}

.sup-chat-right {
  flex: 1;
  background: #f7f8fa;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sup-chat-watermark {
  text-align: center;
  opacity: 0.45;
}

.sup-chat-wm-logo {
  font-size: 28px;
  font-weight: 700;
  color: #27c258;
  margin-bottom: 8px;
}

.sup-chat-wm-sub {
  font-size: 16px;
  color: #888;
}
</style>
