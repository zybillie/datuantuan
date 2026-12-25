<template>
    <WorkWechatLanding v-if="!workWechatState.activated" module-name="企微助手" />
    <div v-else class="ww-page">
        <div class="ww-status-bar">
            <div>
                <el-tag type="success" effect="dark">已开通企微助手</el-tag>
                <span class="ww-corp-text">{{ workWechatState.corpName }}（CorpID：{{ workWechatState.corpId }}）</span>
            </div>
            <el-button size="small" @click="deactivateWorkWechat">返回未开通引导页</el-button>
        </div>

        <el-row :gutter="16" class="ww-kpi-row">
            <el-col :span="6">
                <el-card shadow="never">
                    <div class="kpi-label">已授权员工席位</div>
                    <div class="kpi-value">{{ workWechatState.seatsUsed }} / {{ workWechatState.seatsTotal }}</div>
                    <div class="kpi-sub">到期日：{{ workWechatState.expireAt }}</div>
                </el-card>
            </el-col>
            <el-col :span="6">
                <el-card shadow="never">
                    <div class="kpi-label">企微沉淀客户数</div>
                    <div class="kpi-value">12,846</div>
                    <div class="kpi-sub">已匹配大团团身份 9,412 人</div>
                </el-card>
            </el-col>
            <el-col :span="6">
                <el-card shadow="never">
                    <div class="kpi-label">绑定团长账号</div>
                    <div class="kpi-value">4</div>
                    <div class="kpi-sub">主理人 1 人 · 帮卖团长 3 人</div>
                </el-card>
            </el-col>
            <el-col :span="6">
                <el-card shadow="never">
                    <div class="kpi-label">今日话术发送次数</div>
                    <div class="kpi-value">386</div>
                    <div class="kpi-sub">开团通知占比 64%</div>
                </el-card>
            </el-col>
        </el-row>

        <el-card shadow="never" header="企微助手功能模块">
            <el-row :gutter="14">
                <el-col v-for="item in quickEntries" :key="item.path" :span="6" style="margin-bottom: 14px">
                    <div class="ww-entry-card" @click="router.push(item.path)">
                        <div class="ww-entry-title">{{ item.title }}</div>
                        <div class="ww-entry-desc">{{ item.desc }}</div>
                    </div>
                </el-col>
            </el-row>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import WorkWechatLanding from './WorkWechatLanding.vue'
import { workWechatState, deactivateWorkWechat } from './workWechatStore'

const router = useRouter()

const quickEntries = [
    { title: '客户画像', path: '/work_wechat/portrait', desc: '匹配大团团消费与帮卖记录，精细打标' },
    { title: '话术库', path: '/work_wechat/quick_reply', desc: '沉淀开团/自提/售后话术，侧边栏一键发送' },
    { title: '员工活码', path: '/work_wechat/live_code', desc: '多员工自动分流加粉，配置欢迎语与标签' },
    { title: '企微账号管理', path: '/work_wechat/charge', desc: '分配员工使用席位，查看授权到期状态' },
    { title: '绑定团长', path: '/work_wechat/bind_ktt', desc: '关联大团团主理人与帮卖团长账号' },
    { title: '应用管理', path: '/work_wechat/application', desc: '管理侧边栏画像、话术及通知应用' },
    { title: '操作权限', path: '/work_wechat/auth_manage', desc: '按岗位角色配置企微模块访问权限' }
]
</script>

<style scoped>
.ww-page { display: flex; flex-direction: column; gap: 16px; }
.ww-status-bar { display: flex; align-items: center; justify-content: space-between; background: #fff; padding: 14px 18px; border-radius: 6px; border: 1px solid #ebeef5; }
.ww-corp-text { margin-left: 10px; font-size: 14px; font-weight: 500; color: #303133; }
.kpi-label { font-size: 13px; color: #909399; }
.kpi-value { font-size: 24px; font-weight: 700; color: #1f2937; margin: 6px 0; }
.kpi-sub { font-size: 12px; color: #67c23a; }
.ww-entry-card { border: 1px solid #ebeef5; border-radius: 6px; padding: 14px; cursor: pointer; transition: all 0.15s; background: #fafafa; }
.ww-entry-card:hover { border-color: #07c160; background: #f0fdf4; }
.ww-entry-title { font-size: 15px; font-weight: 600; color: #1f2937; margin-bottom: 6px; }
.ww-entry-desc { font-size: 12px; color: #606266; line-height: 1.5; }
</style>
