<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <el-tabs v-model="activeTab">
                <el-tab-pane label="推荐人群" name="recommended" />
                <el-tab-pane label="自定义人群" name="custom" />
                <el-tab-pane label="运营记录" name="plans" />
            </el-tabs>

            <!-- 推荐人群 -->
            <template v-if="activeTab === 'recommended'">
                <div class="crm-banner">
                    <div class="banner-title">批量给潜力团员发券，刺激下单转化</div>
                    <div class="banner-sub">每个人群总数上限为50000人，人群更新时间：2026-12-23 00:00:00</div>
                </div>

                <div class="crowd-grid">
                    <div v-for="item in recommendedCrowds" :key="item.key" class="crowd-card">
                        <div class="crowd-head">
                            <span class="crowd-name">{{ item.name }}</span>
                            <el-tag v-if="item.tag" size="small" type="danger" effect="light">{{ item.tag }}</el-tag>
                        </div>
                        <div class="crowd-desc">{{ item.desc }}</div>
                        <div class="crowd-count">人群总数：<strong>{{ item.count }}</strong></div>
                        <div class="crowd-actions">
                            <el-button size="small" @click="goCrowdUsers(item)">查看用户</el-button>
                            <el-button size="small" type="primary" color="#07c160" plain @click="openCreatePlan(item)">创建运营计划</el-button>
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
                        <el-button type="primary" color="#07c160" @click="customDialogVisible = true">新建人群</el-button>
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

        <!-- 创建运营计划 -->
        <el-dialog v-model="planVisible" title="创建运营计划" width="480px">
            <el-form :model="planForm" label-width="96px">
                <el-form-item label="计划名称">
                    <el-input v-model="planForm.planName" placeholder="例如：高潜用户满50减5促单" />
                </el-form-item>
                <el-form-item label="计划人群">
                    <el-input v-model="planForm.crowdName" disabled />
                </el-form-item>
                <el-form-item label="运营方式">
                    <el-select v-model="planForm.operateWay" style="width: 100%">
                        <el-option label="定向发优惠券" value="定向发优惠券" />
                        <el-option label="开团定向提醒" value="开团定向提醒" />
                    </el-select>
                </el-form-item>
                <el-form-item label="通知渠道">
                    <el-radio-group v-model="planForm.notifyChannel">
                        <el-radio label="小程序订阅消息">小程序订阅消息</el-radio>
                        <el-radio label="主页弹窗领券">主页弹窗领券</el-radio>
                    </el-radio-group>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="planVisible = false">取消</el-button>
                <el-button type="primary" color="#07c160" @click="submitPlan">确认创建</el-button>
            </template>
        </el-dialog>

        <!-- 新建人群 -->
        <el-dialog v-model="customDialogVisible" title="新建人群" width="460px">
            <el-form :model="customForm" label-width="90px">
                <el-form-item label="人群名称">
                    <el-input v-model="customForm.name" placeholder="例如：近30天消费满200元团员" />
                </el-form-item>
                <el-form-item label="人群定义">
                    <el-input v-model="customForm.desc" type="textarea" :rows="3" placeholder="请输入消费次数/金额/标签条件" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="customDialogVisible = false">取消</el-button>
                <el-button type="primary" color="#07c160" @click="submitCustomCrowd">保存人群</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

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

const planVisible = ref(false)
const selectedCrowd = ref<CrowdCard | null>(null)
const planForm = reactive({
    planName: '',
    crowdName: '',
    crowdDef: '',
    userCount: 0,
    operateWay: '定向发优惠券',
    notifyChannel: '小程序订阅消息'
})

function openCreatePlan(item: CrowdCard) {
    if (item.count <= 0) {
        ElMessage.warning('当前人群总数为0，不可创建计划')
        return
    }
    selectedCrowd.value = item
    planForm.crowdName = item.name
    planForm.crowdDef = item.desc
    planForm.userCount = item.count
    planForm.planName = `${item.name}发券计划`
    planVisible.value = true
}

async function submitPlan() {
    if (!planForm.planName.trim()) {
        ElMessage.warning('请输入计划名称')
        return
    }
    const newPlan: CrmPlan = {
        id: Date.now(),
        planName: planForm.planName.trim(),
        crowdName: planForm.crowdName,
        crowdDef: planForm.crowdDef,
        userCount: planForm.userCount,
        createdAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
        operateWay: planForm.operateWay,
        notifyChannel: planForm.notifyChannel,
        status: '进行中'
    }
    await dttRequest({ url: '/data/crm/plan/create', method: 'post', data: newPlan }, () => {
        plans.value.unshift(newPlan)
        saveMockData(PLANS_KEY, plans.value)
        return newPlan
    })
    planVisible.value = false
    activeTab.value = 'plans'
    ElMessage.success('运营计划已创建')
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

const customDialogVisible = ref(false)
const customForm = reactive({ name: '', desc: '' })

function submitCustomCrowd() {
    if (!customForm.name.trim()) {
        ElMessage.warning('请输入人群名称')
        return
    }
    if (customCrowds.value.length >= 10) {
        ElMessage.warning('最多可创建10个自定义人群')
        return
    }
    customCrowds.value.unshift({
        key: `custom_${Date.now()}`,
        sn: 100 + customCrowds.value.length + 1,
        name: customForm.name.trim(),
        desc: customForm.desc.trim() || '自定义条件圈选',
        count: 0,
        createdAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
        firstPlan: '-'
    })
    saveMockData(CUSTOM_KEY, customCrowds.value)
    customForm.name = ''
    customForm.desc = ''
    customDialogVisible.value = false
    ElMessage.success('人群已新建')
}

function deleteCustomCrowd(key: string) {
    customCrowds.value = customCrowds.value.filter(c => c.key !== key)
    saveMockData(CUSTOM_KEY, customCrowds.value)
    ElMessage.success('人群已删除')
}
</script>

<style scoped lang="scss">
.crm-banner {
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    border-radius: 6px;
    padding: 12px 16px;
    margin-bottom: 16px;
}
.banner-title {
    font-size: 14px;
    font-weight: 600;
    color: #1f2329;
}
.banner-sub {
    font-size: 12px;
    color: #606266;
    margin-top: 4px;
}
.crowd-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 14px;
}
.crowd-card {
    border: 1px solid #ebeef5;
    border-radius: 8px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: #fff;
    transition: box-shadow 0.2s;
    &:hover {
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
    }
}
.crowd-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
}
.crowd-name {
    font-size: 15px;
    font-weight: 600;
}
.crowd-desc {
    font-size: 13px;
    color: #606266;
    margin: 10px 0;
    min-height: 38px;
    line-height: 1.5;
}
.crowd-count {
    font-size: 13px;
    color: #303133;
    margin-bottom: 12px;
}
.crowd-actions {
    display: flex;
    gap: 8px;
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
