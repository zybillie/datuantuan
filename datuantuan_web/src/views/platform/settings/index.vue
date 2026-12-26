<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">系统设置</h1>
                <p class="platform-page-desc">配置平台角色权限与总工拍板的 6 项 v1 系统参数，读取与保存均走真实接口。</p>
            </div>
        </div>

        <div class="platform-card">
            <div class="platform-toolbar"><strong>平台角色与权限</strong></div>
            <PlatformState :loading="roleLoading" :error="roleError" :empty="!roles.length" empty-text="暂无平台角色" @retry="loadRoles">
                <el-table :data="roles" border>
                    <el-table-column label="角色" width="160">
                        <template #default="{ row }">{{ platformRoleText(row.code, row.name) }}</template>
                    </el-table-column>
                    <el-table-column prop="name" label="角色名称" width="160" />
                    <el-table-column label="权限" min-width="280">
                        <template #default="{ row }">{{ platformPermissionsText(row.permissions) }}</template>
                    </el-table-column>
                    <el-table-column label="状态" width="100">
                        <template #default="{ row }">{{ enableStatusText(row.status) }}</template>
                    </el-table-column>
                </el-table>
            </PlatformState>
            <div style="margin-top: 16px">
                <PlatformState :loading="adminLoading" :error="adminError" :empty="!admins.length" empty-text="暂无平台管理员" @retry="loadAdmins">
                    <el-table :data="admins" border>
                        <el-table-column prop="nickname" label="管理员" />
                        <el-table-column prop="roleName" label="角色" width="160" />
                        <el-table-column label="状态" width="100">
                            <template #default="{ row }">{{ enableStatusText(row.status) }}</template>
                        </el-table-column>
                    </el-table>
                </PlatformState>
            </div>
        </div>

        <div class="platform-card">
            <div class="platform-toolbar"><strong>v1 系统参数</strong></div>
            <PlatformState :loading="settingLoading" :error="settingError" @retry="loadSettings">
                <el-form label-width="220px" style="max-width: 760px">
                    <el-form-item label="总部货盘归属">
                        <el-select v-model="form.goodsSourceMode" :disabled="!canWrite" style="width: 100%">
                            <el-option label="单表双轨，按货盘来源区分总部货盘、团长自建与供货商商品" value="single_table_dual_track" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="龙虎榜兑奖方式">
                        <el-select v-model="form.leaderboardPayoutType" :disabled="!canWrite" style="width: 100%">
                            <el-option label="展示供货团长微信号线下兑奖" value="offline_wechat" />
                            <el-option label="平台余额自动发奖（预留）" value="platform_balance" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="非满减营销佣金基数">
                        <el-select v-model="form.commissionBase" :disabled="!canWrite" style="width: 100%">
                            <el-option label="按实付商品金额" value="paid_goods_amount" />
                            <el-option label="按折前金额" value="original_goods_amount" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="自动确认收货天数">
                        <el-input-number v-model="form.autoConfirmDays" :min="1" :max="30" :disabled="!canWrite" />
                    </el-form-item>
                    <el-form-item label="平台抽佣（万分比）">
                        <el-input-number v-model="form.platformCommissionRateBp" :min="0" :max="10000" :disabled="!canWrite" />
                    </el-form-item>
                    <el-form-item label="通道费（万分比）">
                        <el-input-number v-model="form.channelFeeRateBp" :min="0" :max="10000" :disabled="!canWrite" />
                    </el-form-item>
                    <el-form-item label="余额支付补贴（万分比）">
                        <el-input-number v-model="form.balancePaySubsidyRateBp" :min="0" :max="10000" :disabled="!canWrite" />
                    </el-form-item>
                    <el-form-item label="赋能关闭后小程序入口">
                        <el-select v-model="form.captainDisableEntryMode" :disabled="!canWrite" style="width: 100%">
                            <el-option label="保留入口并提示暂无权限 / 请联系平台开通" value="keep_with_hint" />
                            <el-option label="隐藏入口" value="hide" />
                        </el-select>
                    </el-form-item>
                    <el-form-item v-if="canWrite">
                        <el-button type="primary" :loading="saving" @click="save">保存系统参数</el-button>
                    </el-form-item>
                    <p v-else class="platform-muted">当前账号仅可查看系统参数，保存需要修改系统设置权限。</p>
                </el-form>
                <p class="platform-muted">默认口径：抽佣 0%、通道费 0.6%、自动确认收货 7 天、佣金按实付、龙虎榜线下微信兑奖。团满减仍按比例共担。</p>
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
import { enableStatusText, platformPermissionsText, platformRoleText } from '@/api/platform/labels'
import {
    fetchPlatformAdminUsers,
    fetchPlatformRoles,
    fetchPlatformSettings,
    savePlatformSettings,
} from '@/api/platform'
import type { PlatformAdminUser, PlatformRole, PlatformSettings } from '@/api/platform/types'

const emptySettings: PlatformSettings = {
    goodsSourceMode: 'single_table_dual_track',
    leaderboardPayoutType: 'offline_wechat',
    commissionBase: 'paid_goods_amount',
    autoConfirmDays: 7,
    platformCommissionRateBp: 0,
    channelFeeRateBp: 60,
    balancePaySubsidyRateBp: 60,
    captainDisableEntryMode: 'keep_with_hint',
}

const roles = ref<PlatformRole[]>([])
const roleLoading = ref(false)
const roleError = ref('')
const admins = ref<PlatformAdminUser[]>([])
const adminLoading = ref(false)
const adminError = ref('')
const settingLoading = ref(false)
const settingError = ref('')
const saving = ref(false)
const form = reactive<PlatformSettings>({ ...emptySettings })
const canWrite = computed(() => canPlatform(getPlatformActor(), 'settings:write'))

async function loadRoles() {
    roleLoading.value = true
    roleError.value = ''
    try {
        roles.value = await fetchPlatformRoles()
    } catch (err) {
        roles.value = []
        roleError.value = errorMessage(err, '平台角色接口未连通')
    } finally {
        roleLoading.value = false
    }
}

async function loadAdmins() {
    adminLoading.value = true
    adminError.value = ''
    try {
        admins.value = await fetchPlatformAdminUsers()
    } catch (err) {
        admins.value = []
        adminError.value = errorMessage(err, '平台管理员接口未连通')
    } finally {
        adminLoading.value = false
    }
}

async function loadSettings() {
    settingLoading.value = true
    settingError.value = ''
    try {
        const result = await fetchPlatformSettings()
        Object.assign(form, result)
    } catch (err) {
        settingError.value = errorMessage(err, '系统参数接口未连通')
    } finally {
        settingLoading.value = false
    }
}

async function save() {
    if (!canWrite.value) {
        ElMessage.error('当前账号缺少修改系统设置权限，无法保存系统参数')
        return
    }
    saving.value = true
    try {
        await savePlatformSettings({ ...form })
        ElMessage.success('系统参数已保存')
        await loadSettings()
    } catch (err) {
        ElMessage.error(errorMessage(err, '保存系统参数失败'))
    } finally {
        saving.value = false
    }
}

onMounted(() => {
    void loadRoles()
    void loadAdmins()
    void loadSettings()
})
</script>
