<template>
    <div class="platform-login">
        <div class="login-card">
            <div class="login-brand">大团团平台端</div>
            <p class="login-desc">请使用平台管理员账号登录。团长端登录态不会带入平台总后台。</p>
            <el-form label-position="top" @submit.prevent="handleLogin">
                <el-form-item label="手机号">
                    <el-input v-model="form.phone" placeholder="请输入手机号" />
                </el-form-item>
                <el-form-item label="密码">
                    <el-input v-model="form.password" type="password" show-password placeholder="请输入密码" />
                </el-form-item>
                <el-button type="primary" class="login-btn" :loading="loading" @click="handleLogin">进入平台总后台</el-button>
                <el-button class="login-btn" @click="router.push('/groups')">切换团长后台</el-button>
            </el-form>
            <p v-if="error" class="login-error">{{ error }}</p>
            <div v-if="isDev && PLATFORM_DEMO_ACCOUNTS.length" class="demo-box">
                <div class="demo-title">开发环境演示账号（仅填充手机号）</div>
                <button
                    v-for="item in PLATFORM_DEMO_ACCOUNTS"
                    :key="item.username"
                    type="button"
                    class="demo-item"
                    :disabled="loading"
                    @click="fillDemoPhone(item)"
                >
                    <strong>{{ item.roleName }}</strong>
                    <span>{{ item.phone }}</span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { errorMessage, loginPlatformAdmin } from '@/api/platform/http'
import { PLATFORM_DEMO_ACCOUNTS, getPlatformActor, type PlatformDemoAccount } from '@/api/platform/auth'
import { firstAllowedPlatformPath } from '@/config/platformMenu'

const router = useRouter()
const route = useRoute()
const isDev = import.meta.env.DEV
const form = reactive({
    phone: '',
    password: '',
})
const loading = ref(false)
const error = ref('')

function fillDemoPhone(item: PlatformDemoAccount) {
    form.phone = item.phone
}

function resolveRedirect(): string {
    const redirect = String(route.query.redirect || '')
    if (redirect.startsWith('/platform') && !redirect.startsWith('/platform/login')) return redirect
    return firstAllowedPlatformPath(getPlatformActor())
}

async function handleLogin() {
    const phone = String(form.phone || '').trim()
    const secret = String(form.password || '').trim()
    if (!phone) {
        error.value = '请输入手机号'
        return
    }
    if (!secret) {
        error.value = '请输入密码'
        return
    }
    loading.value = true
    error.value = ''
    try {
        await loginPlatformAdmin(phone, secret)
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
.login-desc {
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
