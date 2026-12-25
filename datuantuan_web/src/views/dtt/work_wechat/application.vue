<template>
    <WorkWechatLanding v-if="!workWechatState.activated" module-name="应用管理" />
    <div v-else class="ww-page">
        <div class="ww-status-bar">
            <div>
                <el-tag type="success" effect="dark">应用管理</el-tag>
                <span class="ww-corp-text">{{ workWechatState.corpName }}</span>
            </div>
            <el-button size="small" @click="deactivateWorkWechat">返回未开通引导页</el-button>
        </div>

        <el-row :gutter="16">
            <el-col v-for="app in apps" :key="app.id" :span="12" style="margin-bottom: 16px">
                <el-card shadow="never">
                    <div class="app-card-head">
                        <div>
                            <div class="app-name">{{ app.name }}</div>
                            <div class="app-agent">AgentId：{{ app.agentId }}</div>
                        </div>
                        <el-switch v-model="app.enabled" active-color="#07c160" @change="saveApps" />
                    </div>
                    <p class="app-desc">{{ app.desc }}</p>
                    <div class="app-footer">
                        <span class="app-scope">可见范围：{{ app.scope }}</span>
                        <el-button link type="primary" @click="openConfig(app)">配置应用</el-button>
                    </div>
                </el-card>
            </el-col>
        </el-row>

        <el-dialog v-model="configVisible" title="应用可见范围配置" width="460px">
            <el-form v-if="editingApp" :model="editingApp" label-width="90px">
                <el-form-item label="应用名称">
                    <el-input v-model="editingApp.name" disabled />
                </el-form-item>
                <el-form-item label="可见范围">
                    <el-input v-model="editingApp.scope" placeholder="如 全员 / 社群运营部" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="configVisible = false">取消</el-button>
                <el-button type="primary" color="#07c160" @click="saveConfig">保存</el-button>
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

interface WwAppItem {
    id: string
    name: string
    agentId: string
    desc: string
    scope: string
    enabled: boolean
}

const KEY = 'dtt_work_wechat_application_v1'
const apps = ref<WwAppItem[]>(loadMockData<WwAppItem[]>(KEY, [
    { id: 'a1', name: '客户画像侧边栏', agentId: '1000012', desc: '在企业微信聊天侧边栏实时展示客户大团团历史跟团、消费与帮卖画像。', scope: '全员可见', enabled: true },
    { id: 'a2', name: '话术库快捷面板', agentId: '1000015', desc: '支持在群聊与单聊中一键发送开团通知、自提提醒及售后安抚话术。', scope: '社群运营部、售后客服部', enabled: true },
    { id: 'a3', name: '订单核销与售后助手', agentId: '1000019', desc: '聊天窗口直接检索客户大团团订单，快速核实物流与售后状态。', scope: '售后客服部', enabled: true },
    { id: 'a4', name: '开团群发通知应用', agentId: '1000024', desc: '定时向企微员工推送开团群发任务，统计团员点击与下单转化。', scope: '社群运营部', enabled: false }
]))

const configVisible = ref(false)
const editingApp = ref<WwAppItem | null>(null)

function saveApps() {
    saveMockData(KEY, apps.value)
    ElMessage.success('应用状态已更新')
}

function openConfig(app: WwAppItem) {
    editingApp.value = app
    configVisible.value = true
}

function saveConfig() {
    saveMockData(KEY, apps.value)
    configVisible.value = false
    ElMessage.success('应用配置已保存')
}
</script>

<style scoped>
.ww-page { display: flex; flex-direction: column; gap: 16px; }
.ww-status-bar { display: flex; align-items: center; justify-content: space-between; background: #fff; padding: 14px 18px; border-radius: 6px; border: 1px solid #ebeef5; }
.ww-corp-text { margin-left: 10px; font-size: 14px; font-weight: 500; color: #303133; }
.app-card-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
.app-name { font-size: 16px; font-weight: 600; color: #1f2937; }
.app-agent { font-size: 12px; color: #909399; margin-top: 2px; }
.app-desc { font-size: 13px; color: #606266; line-height: 1.6; min-height: 42px; margin: 0 0 12px; }
.app-footer { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #f3f4f6; padding-top: 10px; }
.app-scope { font-size: 12px; color: #909399; }
</style>
