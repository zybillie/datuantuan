<template>
    <WorkWechatLanding v-if="!workWechatState.activated" module-name="操作权限" />
    <div v-else class="ww-page">
        <div class="ww-status-bar">
            <div>
                <el-tag type="success" effect="dark">操作权限</el-tag>
                <span class="ww-corp-text">{{ workWechatState.corpName }}</span>
            </div>
            <el-button size="small" @click="deactivateWorkWechat">返回未开通引导页</el-button>
        </div>

        <el-card shadow="never">
            <el-table :data="roles" border stripe>
                <el-table-column prop="roleName" label="角色名称" width="160" />
                <el-table-column prop="memberCount" label="成员数" width="100" />
                <el-table-column label="已授权模块" min-width="320">
                    <template #default="{ row }">
                        <el-tag v-for="p in row.perms" :key="p" size="small" style="margin: 2px 6px 2px 0">{{ p }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="140" fixed="right">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="openEdit(row)">配置权限</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>

        <el-dialog v-model="dialogVisible" title="配置角色操作权限" width="480px">
            <div v-if="editingRole">
                <p style="margin-bottom: 12px; font-weight: 600">角色：{{ editingRole.roleName }}</p>
                <el-checkbox-group v-model="checkedPerms">
                    <el-checkbox v-for="opt in ALL_PERMS" :key="opt" :label="opt" style="width: 45%; margin-bottom: 8px" />
                </el-checkbox-group>
            </div>
            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" color="#07c160" @click="savePerms">保存权限</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'
import WorkWechatLanding from './WorkWechatLanding.vue'
import { workWechatState, deactivateWorkWechat } from './workWechatStore'

interface RoleItem {
    id: string
    roleName: string
    memberCount: number
    perms: string[]
}

const ALL_PERMS = ['企微助手', '客户画像', '话术库', '员工活码', '账号管理', '绑定团长', '应用管理', '操作权限']
const KEY = 'dtt_work_wechat_auth_manage_v1'

const roles = ref<RoleItem[]>(loadMockData<RoleItem[]>(KEY, [
    { id: 'role1', roleName: '主理人 / 超级管理员', memberCount: 1, perms: [...ALL_PERMS] },
    { id: 'role2', roleName: '社群运营专员', memberCount: 3, perms: ['企微助手', '客户画像', '话术库', '员工活码'] },
    { id: 'role3', roleName: '售后客服坐席', memberCount: 2, perms: ['客户画像', '话术库'] }
]))

const dialogVisible = ref(false)
const editingRole = ref<RoleItem | null>(null)
const checkedPerms = ref<string[]>([])

function openEdit(row: RoleItem) {
    editingRole.value = row
    checkedPerms.value = [...row.perms]
    dialogVisible.value = true
}

function savePerms() {
    if (!editingRole.value) return
    editingRole.value.perms = [...checkedPerms.value]
    saveMockData(KEY, roles.value)
    dialogVisible.value = false
    ElMessage.success(`已保存「${editingRole.value.roleName}」的操作权限`)
}
</script>

<style scoped>
.ww-page { display: flex; flex-direction: column; gap: 16px; }
.ww-status-bar { display: flex; align-items: center; justify-content: space-between; background: #fff; padding: 14px 18px; border-radius: 6px; border: 1px solid #ebeef5; }
.ww-corp-text { margin-left: 10px; font-size: 14px; font-weight: 500; color: #303133; }
</style>
