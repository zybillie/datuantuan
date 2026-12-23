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
                <div class="crm-banner">
                    <div class="banner-title">批量给潜力团员发券，刺激下单转化</div>
                    <div class="banner-sub">每个人群总数上限为50000人，人群更新时间：2026-12-22 00:00:00</div>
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
                            <el-button size="small" @click="openCrowdUsers(item)">查看用户</el-button>
                            <el-button size="small" type="primary" plain @click="openCreatePlan(item)">创建运营计划</el-button>
                        </div>
                    </div>
                </div>
            </template>

            <!-- 自定义人群 -->
            <template v-else-if="activeTab === 'custom'">
                <div class="dtt-toolbar">
                    <div class="dtt-toolbar-left">
                        <span class="banner-sub">按消费频次、客单价或标签圈选自定义团员人群</span>
                    </div>
                    <div class="dtt-toolbar-right">
                        <el-button type="primary" @click="customDialogVisible = true">新建自定义人群</el-button>
                    </div>
                </div>
                <el-table :data="customCrowds" border stripe empty-text="暂无自定义人群">
                    <el-table-column prop="name" label="人群名称" min-width="160" />
                    <el-table-column prop="desc" label="圈选规则" min-width="240" />
                    <el-table-column prop="count" label="人群总数" width="110" align="center" />
                    <el-table-column prop="updatedAt" label="更新时间" width="170" align="center" />
                    <el-table-column label="操作" width="210" align="center">
                        <template #default="{ row }">
                            <el-button link type="primary" @click="openCrowdUsers(row)">查看用户</el-button>
                            <el-button link type="primary" @click="openCreatePlan(row)">创建运营计划</el-button>
                            <el-button link type="danger" @click="deleteCustomCrowd(row.key)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </template>

            <!-- 运营计划 -->
            <template v-else>
                <div class="dtt-toolbar">
                    <div class="dtt-toolbar-left">
                        <span class="banner-sub">已创建的定向发券与社群触达计划</span>
                    </div>
                    <div class="dtt-toolbar-right">
                        <el-button type="primary" @click="openCreatePlan(recommendedCrowds[0])">创建运营计划</el-button>
                    </div>
                </div>
                <el-table :data="plans" border stripe empty-text="暂无运营计划">
                    <el-table-column prop="planName" label="计划名称" min-width="170" />
                    <el-table-column prop="crowdName" label="目标人群" width="140" />
                    <el-table-column prop="couponName" label="发放优惠券" min-width="160" />
                    <el-table-column prop="sendChannel" label="触达方式" width="130" />
                    <el-table-column label="状态" width="100" align="center">
                        <template #default="{ row }">
                            <el-tag :type="row.status === '进行中' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column prop="createdAt" label="创建时间" width="170" align="center" />
                    <el-table-column label="操作" width="140" align="center">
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

        <!-- 查看用户弹窗（对齐 /data/crm/detail 8 列结构） -->
        <el-dialog v-model="usersVisible" :title="`${selectedCrowd?.name || ''} - 人群用户明细`" width="980px">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px">
                <span class="banner-sub">共匹配 {{ crowdUserSamples.length }} 位团员</span>
                <el-button type="primary" size="small" @click="selectedCrowd && (usersVisible = false, openCreatePlan(selectedCrowd))">
                    创建运营计划
                </el-button>
            </div>
            <el-table :data="crowdUserSamples" border stripe empty-text="当前人群暂无匹配团员">
                <el-table-column label="账号信息" min-width="170">
                    <template #default="{ row }">
                        <div>{{ row.nickname }}</div>
                        <div style="font-size: 12px; color: #909399">{{ row.phone }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="支付金额" width="105" align="right">
                    <template #default="{ row }">￥{{ row.payAmount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="groupCount" label="跟团次数" width="90" align="center" />
                <el-table-column prop="viewCount" label="浏览次数" width="90" align="center" />
                <el-table-column prop="lastView" label="最近浏览" width="140" align="center" />
                <el-table-column prop="lastOrder" label="最近下单" width="140" align="center" />
                <el-table-column prop="remark" label="备注" min-width="110" />
                <el-table-column label="操作" width="90" align="center">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="ElMessage.info(`团员：${row.nickname}（${row.phone}）`)">查看详情</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-dialog>

        <!-- 创建运营计划 -->
        <el-dialog v-model="planVisible" title="创建运营计划" width="480px">
            <el-form :model="planForm" label-width="96px">
                <el-form-item label="计划名称">
                    <el-input v-model="planForm.planName" placeholder="例如：高潜用户满50减5促单" />
                </el-form-item>
                <el-form-item label="目标人群">
                    <el-input v-model="planForm.crowdName" disabled />
                </el-form-item>
                <el-form-item label="发放优惠券">
                    <el-select v-model="planForm.couponName" style="width: 100%">
                        <el-option label="5元无门槛券（30天有效）" value="5元无门槛券（30天有效）" />
                        <el-option label="满59减8元生鲜券" value="满59减8元生鲜券" />
                        <el-option label="满99减15元复购券" value="满99减15元复购券" />
                    </el-select>
                </el-form-item>
                <el-form-item label="触达方式">
                    <el-radio-group v-model="planForm.sendChannel">
                        <el-radio label="小程序订阅消息">小程序订阅消息</el-radio>
                        <el-radio label="主页弹窗领券">主页弹窗领券</el-radio>
                    </el-radio-group>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="planVisible = false">取消</el-button>
                <el-button type="primary" @click="submitPlan">确认创建</el-button>
            </template>
        </el-dialog>

        <!-- 新建自定义人群 -->
        <el-dialog v-model="customDialogVisible" title="新建自定义人群" width="460px">
            <el-form :model="customForm" label-width="90px">
                <el-form-item label="人群名称">
                    <el-input v-model="customForm.name" placeholder="例如：近30天消费满200元团员" />
                </el-form-item>
                <el-form-item label="圈选规则">
                    <el-input v-model="customForm.desc" type="textarea" :rows="3" placeholder="请输入消费次数/金额/标签条件" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="customDialogVisible = false">取消</el-button>
                <el-button type="primary" @click="submitCustomCrowd">保存人群</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

interface CrowdCard {
    key: string
    name: string
    tag?: string
    desc: string
    count: number
    updatedAt?: string
}

interface CrmPlan {
    id: number
    planName: string
    crowdName: string
    couponName: string
    sendChannel: string
    status: '进行中' | '已暂停'
    createdAt: string
}

const activeTab = ref<'recommended' | 'custom' | 'plans'>('recommended')

const recommendedCrowds: CrowdCard[] = [
    { key: 'potential_new', name: '潜在新用户', tag: '拉新客', desc: '近3天浏览团购≥3次，历史未下单', count: 0 },
    { key: 'high_intent', name: '高潜下单用户', tag: '促下单', desc: '历史下过单，近3天有加购行为，但未下单', count: 0 },
    { key: 'new_paid', name: '新成交用户', tag: '促活跃', desc: '近3天首次下单', count: 0 },
    { key: 'repeat_old', name: '回头老用户', desc: '历史下单≥5次，近30天有下单', count: 0 },
    { key: 'pre_churn', name: '预流失用户', desc: '历史下过单，近30天没浏览过团，近60天浏览过团', count: 0 },
    { key: 'churned', name: '流失用户', desc: '历史下过单，近60天没浏览过团，近90天浏览过团', count: 0 },
    { key: 'subscribed', name: '已订阅用户', desc: '历史下过单，且已订阅的用户', count: 0 },
    { key: 'vip', name: '会员用户', tag: '促复购', desc: '历史下过单，且已成为会员的用户', count: 0 }
]

const CUSTOM_KEY = 'crm_custom_crowds'
const PLANS_KEY = 'crm_plans'

const customCrowds = ref<CrowdCard[]>(
    loadMockData<CrowdCard[]>(CUSTOM_KEY, [
        {
            key: 'custom_1',
            name: '生鲜高复购邻里',
            desc: '近30天下单≥3次且客单价≥50元',
            count: 18,
            updatedAt: '2026-12-22 00:00:00'
        }
    ])
)

const plans = ref<CrmPlan[]>(
    loadMockData<CrmPlan[]>(PLANS_KEY, [
        {
            id: 1,
            planName: '老客周末鲜果复购券',
            crowdName: '回头老用户',
            couponName: '满59减8元生鲜券',
            sendChannel: '小程序订阅消息',
            status: '进行中',
            createdAt: '2026-12-22 10:30:00'
        }
    ])
)

const usersVisible = ref(false)
const selectedCrowd = ref<CrowdCard | null>(null)
interface CrowdUserSample {
    nickname: string
    phone: string
    payAmount: number
    groupCount: number
    viewCount: number
    lastView: string
    lastOrder: string
    remark: string
}

const crowdUserSamples = ref<CrowdUserSample[]>([])

function openCrowdUsers(item: CrowdCard) {
    selectedCrowd.value = item
    crowdUserSamples.value =
        item.count > 0
            ? [
                  {
                      nickname: '南通崇川-林女士',
                      phone: '139****6128',
                      payAmount: 688.5,
                      groupCount: 9,
                      viewCount: 34,
                      lastView: '2026-12-22 18:40',
                      lastOrder: '2026-12-22 12:15',
                      remark: '28幢常客'
                  },
                  {
                      nickname: '爱吃车厘子的小周',
                      phone: '150****8831',
                      payAmount: 312.0,
                      groupCount: 4,
                      viewCount: 19,
                      lastView: '2026-12-21 20:05',
                      lastOrder: '2026-12-20 19:30',
                      remark: '偏好水果生鲜'
                  }
              ]
            : []
    usersVisible.value = true
}

const planVisible = ref(false)
const planForm = reactive({
    planName: '',
    crowdName: '',
    couponName: '5元无门槛券（30天有效）',
    sendChannel: '小程序订阅消息'
})

function openCreatePlan(item: CrowdCard) {
    planForm.crowdName = item.name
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
        couponName: planForm.couponName,
        sendChannel: planForm.sendChannel,
        status: '进行中',
        createdAt: new Date().toISOString().slice(0, 19).replace('T', ' ')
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
    customCrowds.value.unshift({
        key: `custom_${Date.now()}`,
        name: customForm.name.trim(),
        desc: customForm.desc.trim() || '自定义条件圈选',
        count: 0,
        updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' ')
    })
    saveMockData(CUSTOM_KEY, customCrowds.value)
    customForm.name = ''
    customForm.desc = ''
    customDialogVisible.value = false
    ElMessage.success('自定义人群已保存')
}

function deleteCustomCrowd(key: string) {
    customCrowds.value = customCrowds.value.filter(c => c.key !== key)
    saveMockData(CUSTOM_KEY, customCrowds.value)
    ElMessage.success('人群已删除')
}
</script>

<style scoped lang="scss">
.crm-banner {
    background: #fff7f6;
    border: 1px solid #fadbd8;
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
</style>