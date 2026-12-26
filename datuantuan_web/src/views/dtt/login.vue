<template>
    <div class="dtt-login">
        <div class="login-card">
            <div class="login-brand">大团团</div>
            <p class="login-desc">团长 / 供货商后台登录。请使用 Access Token 或微信登录码完成鉴权。</p>

            <el-tabs v-model="activeTab">
                <el-tab-pane label="Access Token" name="token">
                    <el-form label-position="top" @submit.prevent="handleTokenLogin">
                        <el-form-item label="Bearer Access Token">
                            <el-input
                                v-model="tokenForm.token"
                                type="textarea"
                                :rows="3"
                                placeholder="粘贴登录后获得的 Access Token"
                            />
                        </el-form-item>
                        <el-button type="primary" class="login-btn" :loading="loading" @click="handleTokenLogin">
                            验证并登录
                        </el-button>
                    </el-form>
                </el-tab-pane>
                <el-tab-pane label="微信登录" name="wx">
                    <el-form label-position="top" @submit.prevent="handleWxLogin">
                        <el-form-item label="微信登录 code">
                            <el-input v-model="wxForm.code" placeholder="请输入微信登录 code" />
                        </el-form-item>
                        <el-button type="primary" class="login-btn" :loading="loading" @click="handleWxLogin">
                            微信登录
                        </el-button>
                    </el-form>
                </el-tab-pane>
                <el-tab-pane v-if="isDev" label="开发调试" name="dev">
                    <el-form label-position="top" @submit.prevent="handleDevLogin">
                        <el-form-item label="调试手机号">
                            <el-input v-model="devForm.phone" placeholder="请输入调试手机号" />
                        </el-form-item>
                        <el-form-item label="角色">
                            <el-select v-model="devForm.role" style="width: 100%">
                                <el-option label="团长" value="captain" />
                                <el-option label="供货商" value="supplier" />
                            </el-select>
                        </el-form-item>
                        <el-button type="primary" class="login-btn" :loading="loading" @click="handleDevLogin">
                            开发登录
                        </el-button>
                    </el-form>
                </el-tab-pane>
            </el-tabs>

            <p v-if="error" class="login-error">{{ error }}</p>
            <el-button class="login-btn ghost" @click="router.push('/platform/login')">进入平台总后台</el-button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { fetchCurrentUser, getStoredUser, loginWithAccessToken, loginWithWxCode, manualDevLogin } from '@/api/dtt/request'
import { defaultHomePathForStoredUser, isSupplierRole } from '@/api/supplier/session'

const router = useRouter()
const route = useRoute()
const isDev = import.meta.env.DEV
const activeTab = ref('token')
const loading = ref(false)
const error = ref('')
const tokenForm = reactive({ token: '' })
const wxForm = reactive({ code: '' })
const devForm = reactive({ phone: '', role: 'captain' })

function resolveRedirect(): string {
    const home = defaultHomePathForStoredUser()
    const redirect = String(route.query.redirect || '')
    if (redirect.startsWith('/') && !redirect.startsWith('/login') && !redirect.startsWith('/platform')) {
        if (home === '/supplier/home' && (redirect === '/groups' || redirect === '/')) {
            return home
        }
        return redirect
    }
    return home
}

function errorText(err: unknown, fallback: string): string {
    if (err instanceof Error && err.message) return err.message
    return fallback
}

async function afterLogin() {
    const stored = getStoredUser<Record<string, unknown>>()
    if (!stored?.role) {
        try {
            await fetchCurrentUser()
        } catch {
            // resolveRedirect 仍按已存用户角色决定落地页
        }
    } else if (!isSupplierRole(stored.role) && String(stored.role) !== 'captain') {
        try {
            await fetchCurrentUser()
        } catch {
            // ignore
        }
    }
    await router.replace(resolveRedirect())
}

async function handleTokenLogin() {
    loading.value = true
    error.value = ''
    try {
        await loginWithAccessToken(tokenForm.token)
        await afterLogin()
    } catch (err) {
        error.value = errorText(err, 'Access Token 校验失败，请检查后重试')
    } finally {
        loading.value = false
    }
}

async function handleWxLogin() {
    loading.value = true
    error.value = ''
    try {
        await loginWithWxCode(wxForm.code)
        await afterLogin()
    } catch (err) {
        error.value = errorText(err, '微信登录失败，请检查 code 后重试')
    } finally {
        loading.value = false
    }
}

async function handleDevLogin() {
    if (!isDev) return
    loading.value = true
    error.value = ''
    try {
        await manualDevLogin(devForm.phone.trim() || '13800138000', devForm.role)
        await afterLogin()
    } catch (err) {
        error.value = errorText(err, '开发登录失败')
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
.dtt-login {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f5f6f8;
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
    color: #e02e24;
}
.login-desc {
    color: #86909c;
    font-size: 13px;
    line-height: 1.6;
    margin: 8px 0 16px;
}
.login-btn {
    width: 100%;
    margin: 8px 0 0;
}
.login-btn.ghost {
    margin-top: 16px;
}
.login-error {
    color: #f53f3f;
    font-size: 13px;
    margin-top: 12px;
}
</style>
