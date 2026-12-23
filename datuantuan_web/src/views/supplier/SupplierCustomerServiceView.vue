<template>
  <div class="sup-cs-page">
    <div class="sup-cs-shell">
      <div class="sup-cs-top-tip">没有更早的消息了</div>
      <div class="sup-cs-time">21:38</div>

      <div class="sup-cs-msg-row">
        <div class="sup-cs-bot-avatar">🤖</div>
        <div class="sup-cs-bubble">
          <div class="sup-cs-q">您好，为了快速解决您的疑问，请先确认您的身份？</div>
          <a href="javascript:;" class="sup-cs-opt" @click.prevent="pickRole('团员')">我是团员，咨询跟团问题</a>
          <a href="javascript:;" class="sup-cs-opt" @click.prevent="pickRole('团长')">我是团长，咨询开团问题</a>
          <a href="javascript:;" class="sup-cs-opt" @click.prevent="pickRole('供货商')">我是供货商，咨询供货问题</a>
        </div>
      </div>

      <div v-for="(m, idx) in messages" :key="idx" class="sup-cs-user-msg">
        <span>{{ m }}</span>
      </div>

      <div class="sup-cs-bottom">
        <div class="sup-cs-quick">
          <button type="button" class="sup-cs-pill" @click="sendQuick('发订单给客服')">发订单给客服</button>
          <button type="button" class="sup-cs-pill" @click="sendQuick('服务评价')">服务评价</button>
        </div>
        <div class="sup-cs-input-bar">
          <input
            v-model="draft"
            type="text"
            placeholder="团团在的，简单描述下您的问题吧！~"
            @keyup.enter="sendInput"
          />
          <button type="button" class="sup-cs-add" @click="sendInput">+</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const draft = ref('')
const messages = ref<string[]>([])

function pickRole(role: string) {
  messages.value.push('已选择身份：' + role)
}

function sendQuick(label: string) {
  messages.value.push(label)
}

function sendInput() {
  if (!draft.value.trim()) return
  messages.value.push(draft.value.trim())
  draft.value = ''
}
</script>

<style scoped>
.sup-cs-page {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  justify-content: center;
}

.sup-cs-shell {
  width: 480px;
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
  padding: 20px 16px 110px;
  position: relative;
}

.sup-cs-top-tip {
  text-align: center;
  color: #999;
  font-size: 13px;
  margin-bottom: 18px;
}

.sup-cs-time {
  text-align: center;
  color: #999;
  font-size: 12px;
  margin-bottom: 16px;
}

.sup-cs-msg-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 16px;
}

.sup-cs-bot-avatar {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
}

.sup-cs-bubble {
  background: #fff;
  border-radius: 8px;
  padding: 16px 18px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sup-cs-q {
  font-size: 15px;
  color: #222;
  line-height: 1.5;
  padding-bottom: 10px;
  border-bottom: 1px solid #f0f0f0;
}

.sup-cs-opt {
  color: #3a7afe;
  text-decoration: underline;
  font-size: 14px;
}

.sup-cs-user-msg {
  align-self: flex-end;
  background: #3a7afe;
  color: #fff;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 13px;
  margin-bottom: 10px;
}

.sup-cs-bottom {
  position: fixed;
  bottom: 0;
  width: 480px;
  background: #f5f5f5;
  padding: 8px 16px 12px;
  box-sizing: border-box;
}

.sup-cs-quick {
  display: flex;
  gap: 10px;
  margin-bottom: 8px;
}

.sup-cs-pill {
  border: none;
  background: #fff;
  color: #333;
  padding: 6px 14px;
  border-radius: 16px;
  font-size: 13px;
  cursor: pointer;
}

.sup-cs-input-bar {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sup-cs-input-bar input {
  flex: 1;
  height: 38px;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  padding: 0 12px;
  background: #fff;
  font-size: 13px;
}

.sup-cs-add {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1.5px solid #444;
  background: transparent;
  font-size: 20px;
  cursor: pointer;
  line-height: 1;
}
</style>
