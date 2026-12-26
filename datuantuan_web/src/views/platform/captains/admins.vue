<template>
    <div class="platform-page">
        <div class="platform-page-head">
            <div>
                <h1 class="platform-page-title">团长管理员权限审计</h1>
                <p class="platform-page-desc">审计 6 项细粒度权限开关，并固定展示 7 项硬隔离红线。管理员不可代执行资产、支付与敏感营销动作。</p>
            </div>
        </div>
        <div class="platform-card">
            <el-alert type="error" :closable="false" show-icon title="管理员不可查看团长资产明细、加入社群及跟团订单；供货商结算支付必须由团长本人操作。" />
            <ul class="isolation-list">
                <li v-for="item in HARD_ISOLATION_ITEMS" :key="item">{{ item }}</li>
            </ul>
        </div>
        <div class="platform-card">
            <div class="platform-filter-bar">
                <el-input v-model="keyword" placeholder="团长 / 管理员昵称" clearable style="width: 220px" />
                <el-button type="primary" @click="search">查询</el-button>
            </div>
        </div>
        <div class="platform-card">
            <PlatformState :loading="loading" :error="error" :empty="!list.length" empty-text="暂无团长管理员绑定" @retry="load">
                <div class="platform-table-scroll">
                    <el-table :data="list" border>
                        <el-table-column prop="captainName" label="所属团长" min-width="140" />
                        <el-table-column label="管理员" min-width="160">
                            <template #default="{ row }">
                                <div>{{ row.adminName }}</div>
                                <div class="platform-muted">{{ row.adminPhone }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column label="邀请方式" width="120">
                            <template #default="{ row }">{{ captainAdminInviteText(row.inviteType) }}</template>
                        </el-table-column>
                        <el-table-column label="已开启权限" min-width="240">
                            <template #default="{ row }">
                                <div class="platform-chip-row">
                                    <el-tag v-if="row.permHomeManage" size="small">主页管理</el-tag>
                                    <el-tag v-if="row.permBizData" size="small">经营数据</el-tag>
                                    <el-tag v-if="row.permOrderManage" size="small">订单管理</el-tag>
                                    <el-tag v-if="row.permActivityManage" size="small">活动管理</el-tag>
                                    <el-tag v-if="row.permResellData" size="small">帮卖数据</el-tag>
                                    <el-tag v-if="row.permGroupManage" size="small">团购管理</el-tag>
                                </div>
                            </template>
                        </el-table-column>
                        <el-table-column label="状态" width="100">
                            <template #default="{ row }">{{ captainAdminStatusText(row.status) }}</template>
                        </el-table-column>
                        <el-table-column prop="createdAt" label="绑定时间" min-width="160" />
                        <el-table-column label="操作" width="120">
                            <template #default="{ row }">
                                <el-button v-if="canWrite" link type="primary" @click="openPerm(row)">权限设置</el-button>
                                <span v-else class="platform-muted">只读</span>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
            </PlatformState>
        </div>
        <el-dialog v-model="visible" title="权限设置" width="480px">
            <el-checkbox v-model="perm.permHomeManage">主页管理</el-checkbox>
            <el-checkbox v-model="perm.permBizData">经营数据（含数据中心）</el-checkbox>
            <el-checkbox v-model="perm.permOrderManage">订单管理</el-checkbox>
            <el-checkbox v-model="perm.permActivityManage">活动管理</el-checkbox>
            <el-checkbox v-model="perm.permResellData">帮卖数据</el-checkbox>
            <el-checkbox v-model="perm.permGroupManage">团购管理</el-checkbox>
            <p class="hard-tip">管理员不可查看团长资产明细、加入社群及跟团订单；供货商结算支付必须由团长本人操作。</p>
            <template #footer>
                <el-button @click="visible = false">取消</el-button>
                <el-button type="primary" @click="savePerm">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PlatformState from '@/components/platform/PlatformState.vue'
import { HARD_ISOLATION_ITEMS, canPlatform } from '@/config/platformMenu'
import { errorMessage } from '@/api/platform/http'
import { getPlatformActor } from '@/api/platform/auth'
import { captainAdminInviteText, captainAdminStatusText } from '@/api/platform/labels'
import { fetchCaptainAdminAuditLogs, fetchCaptainAdmins, updateCaptainAdminPerms } from '@/api/platform'
import type { CaptainAdminRow } from '@/api/platform/types'

const loading = ref(false)
const error = ref('')
const list = ref<CaptainAdminRow[]>([])
const keyword = ref('')
const visible = ref(false)
const current = ref<CaptainAdminRow | null>(null)
const canWrite = computed(() => canPlatform(getPlatformActor(), 'captains:write'))
const perm = reactive({
    permHomeManage: false,
    permBizData: false,
    permOrderManage: false,
    permActivityManage: false,
    permResellData: false,
    permGroupManage: false,
})

async function load() {
    loading.value = true
    error.value = ''
    try {
        const result = await fetchCaptainAdmins({ keyword: keyword.value, page: 1, pageSize: 50 })
        list.value = result.list
        await fetchCaptainAdminAuditLogs({ page: 1, pageSize: 20 })
    } catch (err) {
        list.value = []
        error.value = errorMessage(err, '团长管理员接口未连通')
    } finally {
        loading.value = false
    }
}

function search() {
    void load()
}

function openPerm(row: CaptainAdminRow) {
    current.value = row
    perm.permHomeManage = row.permHomeManage
    perm.permBizData = row.permBizData
    perm.permOrderManage = row.permOrderManage
    perm.permActivityManage = row.permActivityManage
    perm.permResellData = row.permResellData
    perm.permGroupManage = row.permGroupManage
    visible.value = true
}

async function savePerm() {
    if (!current.value) return
    try {
        await updateCaptainAdminPerms(current.value.id, {
            perm_home_manage: perm.permHomeManage ? 1 : 0,
            perm_biz_data: perm.permBizData ? 1 : 0,
            perm_order_manage: perm.permOrderManage ? 1 : 0,
            perm_activity_manage: perm.permActivityManage ? 1 : 0,
            perm_resell_data: perm.permResellData ? 1 : 0,
            perm_group_manage: perm.permGroupManage ? 1 : 0,
        })
        ElMessage.success('权限已保存')
        visible.value = false
        await load()
    } catch (err) {
        ElMessage.error(errorMessage(err, '保存权限失败'))
    }
}

onMounted(() => {
    void load()
})
</script>

<style scoped>
.isolation-list {
    margin: 12px 0 0;
    padding-left: 18px;
    color: #4e5969;
    line-height: 1.8;
}
.hard-tip {
    margin-top: 12px;
    color: #f53f3f;
    font-size: 13px;
}
.el-checkbox {
    display: flex;
    margin: 8px 0;
}
</style>
