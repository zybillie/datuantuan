<template>
  <div class="chat-page">
    <!-- 顶部白栏 -->
    <header class="chat-header">
      <div class="chat-header-title">聊天系统</div>
      <div class="chat-header-user">
        <span class="chat-avatar">
          <el-icon><UserFilled /></el-icon>
        </span>
        <el-icon class="chat-caret"><CaretBottom /></el-icon>
      </div>
    </header>

    <div class="chat-workspace">
      <!-- 左侧会话栏 -->
      <aside class="chat-sidebar">
        <div class="cs-profile">
          <div class="cs-profile-left">
            <span class="cs-avatar">
              <el-icon><UserFilled /></el-icon>
            </span>
            <span class="cs-name">{{ SUPPLIER_USER_FIXTURE.nick_name }}</span>
          </div>
          <div class="cs-profile-actions">
            <div class="cs-setting-wrap">
              <button type="button" class="cs-icon-btn" @click="openSettings">
                <el-icon><Setting /></el-icon>
                <span>设置</span>
              </button>
              <div v-if="showSettingTip" class="setting-tip" @click="showSettingTip = false">
                PC端也支持团长消息设置啦
              </div>
            </div>
            <button type="button" class="cs-icon-btn" @click="ElMessage.info('请使用微信扫码打开快团团小程序移动端')">
              <el-icon><Iphone /></el-icon>
              <span>移动端</span>
            </button>
          </div>
        </div>

        <div class="cs-channel-tab">
          <span class="channel-item active">客服消息</span>
        </div>

        <div class="cs-search-row">
          <div class="search-box">
            <el-icon class="search-icon"><Search /></el-icon>
            <input
              v-model="searchKeyword"
              type="text"
              placeholder="昵称/聊天记录"
              class="search-input"
              @keyup.enter="handleSearch"
            />
            <button type="button" class="search-btn" @click="handleSearch">查询</button>
          </div>
          <button type="button" class="transfer-btn" @click="handleBatchTransfer">批量转移</button>
        </div>

        <div class="conv-tabs">
          <button
            type="button"
            class="conv-tab"
            :class="{ active: convTab === 'all' }"
            @click="switchConvTab('all')"
          >
            全部会话
          </button>
          <button
            type="button"
            class="conv-tab"
            :class="{ active: convTab === 'unread' }"
            @click="switchConvTab('unread')"
          >
            未读会话
          </button>
        </div>

        <div class="conv-list">
          <div v-if="conversations.length === 0" class="conv-empty">
            <div class="empty-bubble">
              <span>•</span><span>•</span><span>•</span>
            </div>
            <div class="empty-text">暂无消息</div>
          </div>
        </div>
      </aside>

      <!-- 右侧聊天画布 -->
      <main class="chat-canvas">
        <div class="canvas-placeholder">
          <div class="canvas-logo-row">
            <svg viewBox="0 0 36 36" width="34" height="34" fill="none">
              <rect width="36" height="36" rx="8" fill="#b7ebcf" />
              <path d="M18 27s-8-5-8-11a4.7 4.7 0 0 1 8-3.1 4.7 4.7 0 0 1 8 3.1c0 6-8 11-8 11Z" fill="#fff" />
              <path d="M18 24.5s-5-3.2-5-7a2.9 2.9 0 0 1 5-1.9 2.9 2.9 0 0 1 5 1.9c0 3.8-5 7-5 7Z" fill="#ffe699" />
            </svg>
            <span class="canvas-brand">快团团</span>
          </div>
          <div class="canvas-subtitle">客服聊天平台</div>
        </div>
      </main>
    </div>

    <!-- 消息设置弹窗（对齐 interactions/top_messages_chat.json） -->
    <el-dialog v-model="settingsVisible" title="消息设置" width="680px">
      <div class="settings-layout">
        <div class="settings-nav">
          <button
            v-for="item in SETTING_MENUS"
            :key="item.key"
            type="button"
            class="settings-nav-item"
            :class="{ active: activeSettingKey === item.key }"
            @click="activeSettingKey = item.key"
          >
            <span>{{ item.label }}</span>
            <span v-if="item.recommend" class="rec-badge">推荐</span>
          </button>
        </div>

        <div class="settings-panel">
          <template v-if="activeSettingKey === 'transfer'">
            <div class="panel-note">以下为全局设置，将对团长的所有会话生效</div>
            <el-radio-group v-model="transferMode" class="transfer-radio-group" @change="handleSaveTransferMode">
              <div class="transfer-option" :class="{ selected: transferMode === 1 }" @click="selectTransferMode(1)">
                <el-radio :label="1">
                  <span class="opt-title">手动转移</span>
                  <span class="rec-badge">推荐</span>
                </el-radio>
                <div class="opt-desc">支持批量转移和单个会话的转移，转移后会话将从列表消失</div>
              </div>
              <div class="transfer-option" :class="{ selected: transferMode === 2 }" @click="selectTransferMode(2)">
                <el-radio :label="2">
                  <span class="opt-title">自动转移</span>
                </el-radio>
                <div class="opt-desc">当新的消息接收人上线时，系统把不在线接收人处的未读会话转移给他，转移会话从原列表消失</div>
              </div>
            </el-radio-group>
          </template>
          <template v-else-if="activeSettingKey === 'autoReply'">
            <div class="panel-note">自动回复设置</div>
            <el-empty description="暂未配置自动回复规则" :image-size="64" />
          </template>
          <template v-else-if="activeSettingKey === 'receiver'">
            <div class="panel-note">消息接收人设置</div>
            <div class="receiver-row">当前接收人：{{ SUPPLIER_USER_FIXTURE.nick_name }}（在线接待中）</div>
          </template>
          <template v-else>
            <div class="panel-note">新消息声音设置</div>
            <el-switch v-model="soundEnabled" active-text="开启新消息提示音" />
          </template>
        </div>
      </div>
      <template #footer>
        <el-button type="primary" color="#2d68f2" @click="settingsVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { UserFilled, CaretBottom, Setting, Iphone, Search } from '@element-plus/icons-vue'
import {
  fetchChatTransferPreference,
  queryChatConvList,
  saveChatTransferPreference
} from '@/api/supplierTrackB'
import { SUPPLIER_USER_FIXTURE } from '@/mock/supplierTrackB/apiFixtures'

const SETTING_MENUS = [
  { key: 'transfer', label: '会话转移设置', recommend: true },
  { key: 'autoReply', label: '自动回复设置', recommend: false },
  { key: 'receiver', label: '消息接收人设置', recommend: false },
  { key: 'sound', label: '新消息声音设置', recommend: false }
]

const showSettingTip = ref(true)
const searchKeyword = ref('')
const convTab = ref<'all' | 'unread'>('all')
const conversations = ref<any[]>([])
const settingsVisible = ref(false)
const activeSettingKey = ref('transfer')
const transferMode = ref(1)
const soundEnabled = ref(true)

const loadConversations = async () => {
  const res = await queryChatConvList({ tab: convTab.value, keyword: searchKeyword.value })
  conversations.value = res.result.data || []
}

const switchConvTab = (tab: 'all' | 'unread') => {
  convTab.value = tab
  loadConversations()
}

const handleSearch = () => {
  loadConversations()
}

const handleBatchTransfer = () => {
  ElMessage.warning('当前暂无可转移会话')
}

const openSettings = () => {
  showSettingTip.value = false
  settingsVisible.value = true
}

const selectTransferMode = (mode: number) => {
  transferMode.value = mode
  handleSaveTransferMode(mode)
}

const handleSaveTransferMode = async (mode: string | number | boolean) => {
  await saveChatTransferPreference(Number(mode))
  ElMessage.success('会话转移设置已保存')
}

onMounted(async () => {
  const [pref] = await Promise.all([
    fetchChatTransferPreference(),
    loadConversations()
  ])
  transferMode.value = pref.result.transfer_mode
})
</script>

<style scoped lang="scss">
.chat-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
  color: #333;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.chat-header {
  height: 48px;
  background: #fff;
  border-bottom: 1px solid #ebedf0;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.chat-header-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.chat-header-user {
  display: flex;
  align-items: center;
  gap: 4px;
}

.chat-avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #e5e7eb;
  color: #9ca3af;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.chat-caret {
  font-size: 12px;
  color: #9ca3af;
}

.chat-workspace {
  flex: 1;
  min-height: 0;
  padding: 12px;
  display: flex;
}

.chat-sidebar {
  width: 310px;
  flex-shrink: 0;
  background: #fff;
  border: 1px solid #ebedf0;
  display: flex;
  flex-direction: column;
}

.cs-profile {
  padding: 14px 14px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cs-profile-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.cs-avatar {
  width: 34px;
  height: 34px;
  border-radius: 4px;
  background: #e5e7eb;
  color: #9ca3af;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.cs-name {
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
}

.cs-profile-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cs-setting-wrap {
  position: relative;
}

.cs-icon-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  background: transparent;
  border: none;
  color: #606266;
  font-size: 11px;
  cursor: pointer;
  padding: 0;

  .el-icon {
    font-size: 16px;
  }

  &:hover {
    color: #2d68f2;
  }
}

.setting-tip {
  position: absolute;
  top: 42px;
  left: -76px;
  z-index: 20;
  background: #1f2329;
  color: #fff;
  font-size: 12px;
  padding: 8px 12px;
  border-radius: 4px;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);

  &::before {
    content: '';
    position: absolute;
    top: -5px;
    left: 88px;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-bottom: 5px solid #1f2329;
  }
}

.cs-channel-tab {
  border-bottom: 1px solid #f0f0f0;
  padding: 0 16px;

  .channel-item {
    display: inline-block;
    padding: 8px 0;
    font-size: 13px;
    font-weight: 500;
    color: #2d68f2;
    border-bottom: 2px solid #2d68f2;
  }
}

.cs-search-row {
  padding: 12px 14px 10px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.search-box {
  flex: 1;
  min-width: 0;
  height: 30px;
  border: 1px solid #dcdfe6;
  border-radius: 3px;
  padding: 0 8px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.search-icon {
  color: #9ca3af;
  font-size: 14px;
}

.search-input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  font-size: 12px;
  color: #333;
}

.search-btn {
  flex-shrink: 0;
  white-space: nowrap;
  background: transparent;
  border: none;
  border-left: 1px solid #ebedf0;
  padding-left: 8px;
  font-size: 12px;
  color: #606266;
  cursor: pointer;

  &:hover {
    color: #2d68f2;
  }
}

.transfer-btn {
  flex-shrink: 0;
  white-space: nowrap;
  background: transparent;
  border: none;
  color: #2d68f2;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  padding: 0;
}

.conv-tabs {
  padding: 0 14px 12px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}

.conv-tab {
  height: 30px;
  font-size: 13px;
  background: #fff;
  color: #333;
  border: 1px solid #dcdfe6;
  cursor: pointer;

  &:first-child {
    border-radius: 3px 0 0 3px;
  }

  &:last-child {
    border-radius: 0 3px 3px 0;
    margin-left: -1px;
  }

  &.active {
    border-color: #2d68f2;
    color: #2d68f2;
    z-index: 1;
  }
}

.conv-list {
  flex: 1;
  background: #f5f6f8;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 60px;
}

.conv-empty {
  text-align: center;
}

.empty-bubble {
  width: 78px;
  height: 62px;
  margin: 0 auto 12px;
  border-radius: 50%;
  background: #e5e9ef;
  border: 1px solid #cdd4df;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #07c160;
  font-size: 18px;
}

.empty-text {
  font-size: 13px;
  color: #9ca3af;
}

.chat-canvas {
  flex: 1;
  background: #f5f6f8;
  display: flex;
  align-items: center;
  justify-content: center;
}

.canvas-placeholder {
  text-align: center;
}

.canvas-logo-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.canvas-brand {
  font-size: 26px;
  font-weight: 700;
  color: #b7ebcf;
}

.canvas-subtitle {
  font-size: 15px;
  color: #c0c4cc;
}

.settings-layout {
  display: flex;
  min-height: 260px;
  border: 1px solid #ebedf0;
  border-radius: 4px;
}

.settings-nav {
  width: 170px;
  border-right: 1px solid #ebedf0;
  background: #fafafa;
  display: flex;
  flex-direction: column;
}

.settings-nav-item {
  height: 42px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  font-size: 13px;
  color: #333;
  cursor: pointer;
  text-align: left;

  &.active {
    background: #eef4ff;
    color: #2d68f2;
    font-weight: 500;
  }
}

.rec-badge {
  display: inline-block;
  font-size: 11px;
  color: #2d68f2;
  background: #e8f0fe;
  padding: 1px 5px;
  border-radius: 2px;
  margin-left: 4px;
}

.settings-panel {
  flex: 1;
  padding: 16px 20px;
}

.panel-note {
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 14px;
}

.transfer-radio-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.transfer-option {
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  padding: 12px 14px;
  cursor: pointer;

  &.selected {
    border-color: #2d68f2;
    background: #f8fbff;
  }
}

.opt-title {
  font-size: 13px;
  font-weight: 500;
  color: #333;
}

.opt-desc {
  margin-top: 6px;
  padding-left: 22px;
  font-size: 12px;
  color: #606266;
  line-height: 1.5;
}

.receiver-row {
  font-size: 13px;
  color: #333;
}
</style>
