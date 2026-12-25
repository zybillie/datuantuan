<template>
    <div class="platform-login">
        <div class="login-card">
            <div class="login-brand">大团团平台端</div>
            <p class="login-desc">平台总后台入口。登录后进入经营概览，也可返回团长后台继续运营。</p>
            <el-form label-position="top">
                <el-form-item label="管理员手机号">
                    <el-input v-model="phone" placeholder="请输入平台管理员手机号" />
                </el-form-item>
                <el-button type="primary" class="login-btn" :loading="loading" @click="handleLogin">进入平台总后台</el-button>
                <el-button class="login-btn" @click="router.push('/groups')">切换团长后台</el-button>
            </el-form>
            <p v-if="error" class="login-error">{{ error }}</p>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { loginPlatformAdmin, errorMessage } from '@/api/platform/http'

const router = useRouter()
const phone = ref('13800138000')
const loading = ref(false)
const error = ref('')

async function handleLogin() {
    loading.value = true
    error.value = ''
    try {
        await loginPlatformAdmin(phone.value.trim() || '13800138000')
        await router.push('/platform/dashboard')
    } catch (err) {
        error.value = errorMessage(err, '平台登录失败，请检查接口后重试')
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
}
.login-card {
    width: 420px;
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
</style>
