<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-tabs v-model="activeTab">
                <el-tab-pane label="推荐人群" name="recommended" />
                <el-tab-pane label="自定义人群" name="custom" />
                <el-tab-pane label="运营计划" name="plans" />
            </el-tabs>

            <!-- 推荐人群 -->
            <template v-if="activeTab === 'recommended'">
                <!-- 1:1 对齐 data_crm_live.png：白底标题 + 副标题 + 右侧「功能介绍」徽标 -->
                <div class="crm-banner">
                    <div class="banner-text">
                        <div class="banner-title">批量给潜力团员发券，刺激下单转化</div>
                        <div class="banner-sub">每个人群总数上限为50000人，人群更新时间：{{ crowdUpdatedAt }}</div>
                    </div>
                    <div class="banner-intro" aria-hidden="true">
                        <span class="banner-intro-coin coin-left" />
                        <span class="banner-intro-text">功能介绍</span>
                        <span class="banner-intro-play">▶</span>
                        <span class="banner-intro-coin coin-right" />
                    </div>
                </div>

                <div class="crowd-grid">
                    <div v-for="item in recommendedCrowds" :key="item.key" class="crowd-card">
                        <div class="crowd-top">
                            <div class="crowd-head">
                                <span class="crowd-name">{{ item.name }}</span>
                                <span v-if="item.tag" class="crowd-tag">{{ item.tag }}</span>
                            </div>
                            <div class="crowd-desc">{{ item.desc }}</div>
                        </div>
                        <div class="crowd-bottom">
                            <div class="crowd-count">人群总数：<strong>{{ item.count }}</strong></div>
                            <div class="crowd-actions">
                                <button type="button" class="crm-btn crm-btn-default" @click="goCrowdUsers(item)">查看用户</button>
                                <button type="button" class="crm-btn crm-btn-outline" @click="openCreatePlan(item)">创建运营计划</button>
                            </div>
                        </div>
                    </div>
                </div>
            </template>

            <!-- 自定义人群：1:1 对齐 data_crm_custom.png -->
            <template v-else-if="activeTab === 'custom'">
                <div class="custom-header">
                    <div class="custom-title">筛选目标人群，精细化运营，提高下单转化</div>
                    <div class="banner-sub">每个人群总数上限为50000人</div>
                    <div class="custom-action-row">
                        <!-- 「新建人群」弹窗无原站截图，不臆造弹窗内容（见 PR「未能验证的项」） -->
                        <el-button type="primary" color="#07c160">新建人群</el-button>
                        <span class="banner-sub">（已创建{{ customCrowds.length }}个人群，最多可创建10个）</span>
                    </div>
                </div>
                <el-table :data="customCrowds" border stripe empty-text="暂无数据">
                    <el-table-column prop="name" label="人群名称" min-width="150" />
                    <el-table-column prop="desc" label="人群定义" min-width="220" />
                    <el-table-column prop="createdAt" label="创建时间" width="170" align="center" />
                    <el-table-column prop="count" label="人群总数" width="110" align="center" />
                    <el-table-column prop="firstPlan" label="首次运营计划" min-width="150" />
                    <el-table-column label="操作" width="210" align="center">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="goCrowdUsers(row)">查看用户</el-button>
                            <el-button link type="primary" @click="openCreatePlan(row)">创建运营计划</el-button>
                            <el-button link type="danger" @click="deleteCustomCrowd(row.key)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </template>

            <!-- 运营记录：1:1 对齐 data_crm_plans.png（9 列表头） -->
            <template v-else>
                <div class="plans-header">
                    <span class="plans-title">运营记录</span>
                </div>
                <el-table :data="plans" border stripe empty-text="暂无数据">
                    <el-table-column prop="planName" label="计划名称" min-width="150" />
                    <el-table-column prop="crowdName" label="计划人群" width="120" />
                    <el-table-column prop="crowdDef" label="人群定义" min-width="160" />
                    <el-table-column prop="userCount" label="人数" width="80" align="center" />
                    <el-table-column prop="createdAt" label="创建时间" width="160" align="center" />
                    <el-table-column prop="operateWay" label="运营方式" width="120" />
                    <el-table-column prop="notifyChannel" label="通知渠道" width="130" />
                    <el-table-column label="计划状态" width="100" align="center">
                        <template #default="{ row }">
                            <el-tag :type="row.status === '进行中' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="130" align="center">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="togglePlanStatus(row)">
                                {{ row.status === '进行中' ? '暂停' : '启用' }}
                            </el-button>
                            <el-button link type="danger" @click="deletePlan(row.id)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </template>
        </div>

    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'
import { formatChinaDate } from '@/utils/dttFormat'

interface CrowdCard {
    key: string
    sn: number
    name: string
    tag?: string
    desc: string
    count: number
    createdAt?: string
    firstPlan?: string
}

interface CrmPlan {
    id: number
    planName: string
    crowdName: string
    crowdDef: string
    userCount: number
    createdAt: string
    operateWay: string
    notifyChannel: string
    status: '进行中' | '已暂停'
}

const router = useRouter()
const activeTab = ref<'recommended' | 'custom' | 'plans'>('recommended')
const crowdUpdatedAt = `${formatChinaDate()} 00:00:00`

const recommendedCrowds: CrowdCard[] = [
    { key: 'potential_new', sn: 1, name: '潜在新用户', tag: '拉新客', desc: '近3天浏览团购≥3次，历史未下单', count: 0 },
    { key: 'high_intent', sn: 2, name: '高潜下单用户', tag: '促下单', desc: '历史下过单，近3天有加购行为，但未下单', count: 0 },
    { key: 'new_paid', sn: 3, name: '新成交用户', tag: '促活跃', desc: '近3天首次下单', count: 0 },
    { key: 'repeat_old', sn: 4, name: '回头老用户', desc: '历史下单≥5次，近30天有下单', count: 0 },
    { key: 'pre_churn', sn: 5, name: '预流失用户', desc: '历史下过单，近30天没浏览过团，近60天浏览过团', count: 0 },
    { key: 'churned', sn: 6, name: '流失用户', desc: '历史下过单，近60天没浏览过团，近90天浏览过团', count: 0 },
    { key: 'subscribed', sn: 7, name: '已订阅用户', desc: '历史下过单，且已订阅的用户', count: 0 },
    { key: 'vip', sn: 8, name: '会员用户', tag: '促复购', desc: '历史下过单，且已成为会员的用户', count: 0 }
]

const CUSTOM_KEY = 'crm_custom_crowds_v2'
const PLANS_KEY = 'crm_plans_v2'

const customCrowds = ref<CrowdCard[]>(loadMockData<CrowdCard[]>(CUSTOM_KEY, []))
const plans = ref<CrmPlan[]>(loadMockData<CrmPlan[]>(PLANS_KEY, []))

function goCrowdUsers(item: CrowdCard) {
    router.push({
        path: '/data/crm/detail',
        query: {
            type: 'member_list',
            user_group_sn: String(item.sn),
            name: item.name,
            desc: item.desc,
            count: String(item.count)
        }
    })
}

function openCreatePlan(item: CrowdCard) {
    if (item.count <= 0) {
        ElMessage.warning('当前人群总数为0，不可创建计划')
        return
    }
    // 人群总数 > 0 时的「创建运营计划」弹窗/流程无原站截图，不臆造内容（见 PR「未能验证的项」）
}

function togglePlanStatus(row: CrmPlan) {
    row.status = row.status === '进行中' ? '已暂停' : '进行中'
    saveMockData(PLANS_KEY, plans.value)
    ElMessage.success(`计划已${row.status === '进行中' ? '启用' : '暂停'}`)
}

function deletePlan(id: number) {
    plans.value = plans.value.filter(p => p.id !== id)
    saveMockData(PLANS_KEY, plans.value)
    ElMessage.success('计划已删除')
}

function deleteCustomCrowd(key: string) {
    customCrowds.value = customCrowds.value.filter(c => c.key !== key)
    saveMockData(CUSTOM_KEY, customCrowds.value)
    ElMessage.success('人群已删除')
}
</script>

<style scoped lang="scss">
/* 推荐人群顶部说明：原站为白底，无底色框 */
.crm-banner {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin: 4px 0 22px;
}
.banner-title {
    font-size: 16px;
    font-weight: 600;
    color: #1f2329;
    line-height: 24px;
}
.banner-sub {
    font-size: 13px;
    color: #909399;
    margin-top: 8px;
}
.banner-intro {
    position: relative;
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 30px;
    padding: 0 14px 0 16px;
    margin-top: 2px;
    border-radius: 15px 15px 15px 4px;
    background: linear-gradient(90deg, #06c167 0%, #2fd07f 60%, #9be8bf 100%);
    color: #fff;
    font-size: 14px;
    font-weight: 700;
    font-style: italic;
    white-space: nowrap;
}
.banner-intro-play {
    font-size: 10px;
    font-style: normal;
}
.banner-intro-coin {
    position: absolute;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, #ffe7a3, #f2b23c 70%);
    opacity: 0.9;
}
.coin-left {
    left: -8px;
    bottom: -4px;
    width: 16px;
    height: 16px;
}
.coin-right {
    right: -4px;
    top: -6px;
}
.crowd-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
}
.crowd-card {
    border: 1px solid #eef0f3;
    border-radius: 4px;
    background: #fff;
    overflow: hidden;
    display: flex;
    flex-direction: column;
}
.crowd-top {
    background: #f5fdf9;
    padding: 22px 24px 20px;
    min-height: 94px;
    box-sizing: border-box;
}
.crowd-head {
    display: flex;
    align-items: baseline;
    gap: 10px;
}
.crowd-name {
    font-size: 16px;
    font-weight: 600;
    color: #1f2329;
}
.crowd-tag {
    font-size: 13px;
    color: #ff7a45;
}
.crowd-desc {
    font-size: 13px;
    color: #909399;
    margin-top: 10px;
    line-height: 1.5;
}
.crowd-bottom {
    padding: 18px 24px 22px;
}
.crowd-count {
    font-size: 14px;
    color: #606266;
    margin-bottom: 16px;
}
.crowd-count strong {
    color: #303133;
    font-weight: 600;
    margin-left: 4px;
}
.crowd-actions {
    display: flex;
    gap: 12px;
}
.crm-btn {
    height: 36px;
    padding: 0 16px;
    border-radius: 4px;
    font-size: 14px;
    cursor: pointer;
    background: #fff;
    line-height: 34px;
}
.crm-btn-default {
    border: 1px solid #dcdfe6;
    color: #606266;
}
.crm-btn-default:hover {
    border-color: #c0c4cc;
}
.crm-btn-outline {
    border: 1px solid var(--el-color-primary);
    color: var(--el-color-primary);
}
.crm-btn-outline:hover {
    background: var(--el-color-primary-light-9);
}
.custom-header {
    margin-bottom: 14px;
}
.custom-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2937;
}
.custom-action-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 12px;
}
.plans-header {
    margin-bottom: 14px;
}
.plans-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2937;
}
</style>
