<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">支付配置</h1>
                <p class="platform-page-desc">查看微信支付商户参数。密钥仅展示是否已配置，页面不提供密钥输入，保存时也不会提交任何密钥字段。</p>
            </div>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" @retry="load">
                <el-form label-width="180px" style="max-width: 760px">
                    <el-form-item label="运行模式">
                        <el-select v-model="form.mode" :disabled="!canWrite" style="width: 100%">
                            <el-option label="模拟 mock" value="mock" />
                            <el-option label="正式 live" value="live" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="启用收款">
                        <el-switch v-model="form.enabled" :disabled="!canWrite" />
                    </el-form-item>
                    <el-form-item label="商户号 mch_id">
                        <el-input v-model="form.mchId" :disabled="!canWrite" />
                    </el-form-item>
                    <el-form-item label="应用 AppID">
                        <el-input v-model="form.appid" :disabled="!canWrite" />
                    </el-form-item>
                    <el-form-item label="商户证书序列号">
                        <el-input v-model="form.serialNo" :disabled="!canWrite" />
                    </el-form-item>
                    <el-form-item label="平台证书序列号">
                        <el-input v-model="form.platformSerialNo" :disabled="!canWrite" />
                    </el-form-item>
                    <el-form-item label="支付回调地址">
                        <el-input v-model="form.notifyUrl" :disabled="!canWrite" />
                    </el-form-item>
                    <el-form-item label="退款回调地址">
                        <el-input v-model="form.refundNotifyUrl" :disabled="!canWrite" />
                    </el-form-item>
                    <el-form-item label="APIv3 密钥">
                        <el-tag :type="form.apiV3KeyConfigured ? 'success' : 'warning'">
                            {{ form.apiV3KeyConfigured ? '已配置' : '未配置' }}
                        </el-tag>
                    </el-form-item>
                    <el-form-item label="商户私钥">
                        <el-tag :type="form.privateKeyConfigured ? 'success' : 'warning'">
                            {{ form.privateKeyConfigured ? '已配置' : '未配置' }}
                        </el-tag>
                    </el-form-item>
                    <el-form-item label="平台证书">
                        <el-tag :type="form.platformCertConfigured ? 'success' : 'warning'">
                            {{ form.platformCertConfigured ? '已配置' : '未配置' }}
                        </el-tag>
                    </el-form-item>
                    <el-form-item v-if="canWrite">
                        <el-button type="primary" :loading="saving" @click="save">保存支付配置</el-button>
                    </el-form-item>
                </el-form>
            </PlatformState>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { errorMessage } from '@/api/platform/http'
import { getPlatformActor } from '@/api/platform/auth'
import { canPlatform } from '@/config/platformMenu'
import { fetchPaymentConfig, savePaymentConfig } from '@/api/platform'
import type { PaymentConfig } from '@/api/platform/types'

const emptyConfig: PaymentConfig = {
    mchId: '',
    appid: '',
    serialNo: '',
    platformSerialNo: '',
    notifyUrl: '',
    refundNotifyUrl: '',
    mode: 'mock',
    enabled: false,
    apiV3KeyConfigured: false,
    privateKeyConfigured: false,
    platformCertConfigured: false,
}

const loading = ref(false)
const saving = ref(false)
const error = ref('')
const form = reactive<PaymentConfig>({ ...emptyConfig })
const canWrite = computed(() => canPlatform(getPlatformActor(), 'settings:write'))

async function load() {
    loading.value = true
    error.value = ''
    try {
        Object.assign(form, await fetchPaymentConfig())
    } catch (err) {
        Object.assign(form, emptyConfig)
        error.value = errorMessage(err, '支付配置接口未连通')
    } finally {
        loading.value = false
    }
}

async function save() {
    saving.value = true
    try {
        await savePaymentConfig({ ...form })
        ElMessage.success('支付配置已保存')
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '支付配置保存失败'))
    } finally {
        saving.value = false
    }
}

onMounted(() => {
    void load()
})
</script>
