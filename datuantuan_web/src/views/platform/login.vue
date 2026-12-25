<template>
    <div class="platform-login">
        <div class="login-card">
            <div class="login-brand">大团团平台端</div>
            <p class="login-desc">请使用平台管理员账号登录。团长端登录态不会带入平台总后台。</p>
            <el-form label-position="top" @submit.prevent="handleLogin">
                <el-form-item label="账号 / 手机号">
                    <el-input v-model="account" placeholder="platform_admin 或 13700009001" />
                </el-form-item>
                <el-form-item label="密码">
                    <el-input v-model="password" type="password" show-password placeholder="请输入密码" />
                </el-form-item>
                <p class="login-hint">默认超管账号 `platform_admin`，对应手机号 13700009001。</p>
                <el-button type="primary" class="login-btn" :loading="loading" @click="handleLogin">进入平台总后台</el-button>
                <el-button class="login-btn" @click="router.push('/groups')">切换团长后台</el-button>
            </el-form>
            <p v-if="error" class="login-error">{{ error }}</p>
            <div class="demo-box">
                <div class="demo-title">6 角色演示账号快捷登录（始终提交密码）</div>
                <button
                    v-for="item in PLATFORM_DEMO_ACCOUNTS"
                    :key="item.username"
                    type="button"
                    class="demo-item"
                    :disabled="loading"
                    @click="loginDemo(item)"
                >
                    <strong>{{ item.roleName }}</strong>
                    <span>{{ item.username }} / {{ item.phone }}</span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { errorMessage, loginPlatformAdmin } from '@/api/platform/http'
import { PLATFORM_DEMO_ACCOUNTS, PLATFORM_DEMO_PASSWORD, getPlatformActor, type PlatformDemoAccount } from '@/api/platform/auth'
import { firstAllowedPlatformPath } from '@/config/platformMenu'

const router = useRouter()
const route = useRoute()
const account = ref('platform_admin')
const password = ref(PLATFORM_DEMO_PASSWORD)
const loading = ref(false)
const error = ref('')

function fillDemo(item: PlatformDemoAccount) {
    account.value = item.username
    password.value = item.password || PLATFORM_DEMO_PASSWORD
}

async function loginDemo(item: PlatformDemoAccount) {
    fillDemo(item)
    await handleLogin()
}

function resolveRedirect(): string {
    const redirect = String(route.query.redirect || '')
    if (redirect.startsWith('/platform') && !redirect.startsWith('/platform/login')) return redirect
    return firstAllowedPlatformPath(getPlatformActor())
}

async function handleLogin() {
    const secret = String(password.value || '').trim()
    if (!secret) {
        error.value = '请输入密码。平台已关闭免密快捷登录。'
        return
    }
    loading.value = true
    error.value = ''
    try {
        await loginPlatformAdmin(account.value.trim() || 'platform_admin', secret)
        await router.replace(resolveRedirect())
    } catch (err) {
        error.value = errorMessage(err, '平台登录失败，请检查账号或接口后重试')
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
.platform-login {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--platform-bg, #f5f6f8);
    padding: 24px 0;
}
.login-card {
    width: 460px;
    background: #fff;
    border-radius: 12px;
    padding: 32px;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
}
.login-brand {
    font-size: 22px;
    font-weight: 700;
}
.login-desc,
.login-hint {
    color: #86909c;
    font-size: 13px;
    line-height: 1.6;
}
.login-btn {
    width: 100%;
    margin: 8px 0 0;
}
.login-error {
    color: #f53f3f;
    font-size: 13px;
}
.demo-box {
    margin-top: 18px;
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.demo-title {
    font-size: 13px;
    font-weight: 600;
}
.demo-item {
    border: 1px solid #eceef2;
    background: #f8fafc;
    border-radius: 8px;
    padding: 8px 10px;
    display: flex;
    justify-content: space-between;
    gap: 12px;
    cursor: pointer;
    text-align: left;
}
.demo-item span {
    color: #4e5969;
    font-size: 12px;
}
</style>
