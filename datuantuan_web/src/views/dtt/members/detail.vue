<template>
    <div class="dtt-page">
        <div class="breadcrumb-bar">
            <span class="crumb-link" @click="router.push('/members/list')">我的团员</span>
            <span class="crumb-sep">&gt;</span>
            <span class="crumb-current">查看详情</span>
        </div>

        <!-- 顶部用户信息卡片 -->
        <div class="dtt-card member-header-card">
            <el-avatar :size="48" style="background: #07c160">{{ member.nickname.slice(0, 1) }}</el-avatar>
            <div class="header-info">
                <div class="header-name">{{ member.nickname }}</div>
                <div class="header-type">客户类型：{{ member.customerLevel || '普通团员' }}</div>
            </div>
        </div>

        <!-- 7 项核心指标 -->
        <div class="dtt-card metrics-grid">
            <div class="metric-item">
                <div class="metric-label">消费总额(元)</div>
                <div class="metric-value">{{ formatNumber(member.totalSpend) }}</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">退款金额(元)</div>
                <div class="metric-value">{{ formatNumber(member.refundAmount) }}</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">跟团次数</div>
                <div class="metric-value">{{ member.groupCount }}</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">浏览次数</div>
                <div class="metric-value">{{ member.viewCount }}</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">带来人数</div>
                <div class="metric-value">{{ member.inviteCount }}</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">最近购买时间</div>
                <div class="metric-value">{{ member.lastBuyShort || '12/23' }}</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">可用积分</div>
                <div class="metric-value">{{ member.points }}</div>
            </div>
        </div>

        <!-- 4 Tab 内容区 -->
        <div class="dtt-card">
            <el-tabs v-model="activeTab">
                <el-tab-pane label="动态" name="activity">
                    <div class="timeline-group">
                        <div class="timeline-date">2026-12-23</div>
                        <div class="timeline-item">
                            <span class="timeline-dot"></span>
                            <div>
                                <div class="timeline-text">跟团下单 取快递 方便</div>
                                <div class="timeline-time">2026-12-23 11:32</div>
                            </div>
                        </div>
                        <div class="timeline-item">
                            <span class="timeline-dot"></span>
                            <div>
                                <div class="timeline-text">浏览了你的团购 取快递 方便</div>
                                <div class="timeline-time">2026-12-23 11:32</div>
                            </div>
                        </div>
                        <div class="timeline-tip">仅保留最近三个月的动态</div>
                    </div>
                </el-tab-pane>

                <el-tab-pane label="订单记录" name="orders">
                    <el-table :data="orderRows" border stripe empty-text="暂无订单记录">
                        <el-table-column prop="activityTitle" label="活动标题" min-width="140" />
                        <el-table-column prop="leaderName" label="所属团长" width="120" />
                        <el-table-column prop="groupNoNick" label="跟团号/昵称" width="130" />
                        <el-table-column prop="receiver" label="收件人" min-width="150" />
                        <el-table-column prop="goodsInfo" label="商品信息" min-width="180" />
                        <el-table-column prop="orderAmount" label="订单金额" width="95" align="right" />
                        <el-table-column prop="logisticsType" label="物流类型" width="100" align="center" />
                        <el-table-column prop="remark" label="备注" width="100" />
                        <el-table-column prop="createdAt" label="下单时间" width="150" align="center" />
                        <el-table-column prop="status" label="订单状态" width="95" align="center" />
                    </el-table>
                    <div class="simple-pager">
                        <el-button size="small" disabled>上一页</el-button>
                        <el-button size="small" disabled>下一页</el-button>
                    </div>
                </el-tab-pane>

                <el-tab-pane label="优惠券" name="coupons">
                    <el-radio-group v-model="couponSubTab" size="small" style="margin-bottom: 14px">
                        <el-radio-button label="未使用" />
                        <el-radio-button label="已使用" />
                        <el-radio-button label="已过期" />
                    </el-radio-group>
                    <el-table v-if="filteredCoupons.length" :data="filteredCoupons" border stripe>
                        <el-table-column prop="type" label="优惠券类型" width="140" />
                        <el-table-column label="金额" width="120">
                            <template #default="{ row }">￥{{ row.amount }}</template>
                        </el-table-column>
                        <el-table-column label="有效期" width="120">
                            <template #default="{ row }">{{ row.validDays }} 天</template>
                        </el-table-column>
                        <el-table-column prop="sentAt" label="发放时间" min-width="160" />
                        <el-table-column prop="status" label="状态" width="100" />
                    </el-table>
                    <div v-else class="empty-block">暂无优惠券</div>
                </el-tab-pane>

                <el-tab-pane label="常买商品" name="goods">
                    <div class="empty-block">暂无常买商品</div>
                </el-tab-pane>
            </el-tabs>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { loadMockData } from '@/api/dtt/mockStore'
import type { MemberItem } from './list.vue'

const route = useRoute()
const router = useRouter()

const fallbackMember: MemberItem = {
    id: 1,
    userNo: 'u_biubiu_01',
    nickname: 'Biu biu',
    phone: '180****5055',
    remark: '',
    totalSpend: 1,
    refundAmount: 0,
    groupCount: 1,
    viewCount: 1,
    inviteCount: 0,
    lastView: '14分钟前 浏览 取快递 方便',
    lastDate: '2026-12-23',
    lastBuyShort: '12/23',
    points: 1,
    customerLevel: '尝鲜客',
    customerTypes: [],
    subscribed: false,
    isAdmin: false,
    blocked: false,
    coupons: []
}

const allMembers = loadMockData<MemberItem[]>('members_list_v2', [fallbackMember])
const userNo = computed(() => String(route.query.user_no || ''))
const member = computed(() => allMembers.find(m => m.userNo === userNo.value) || allMembers[0] || fallbackMember)

const activeTab = ref<'activity' | 'orders' | 'coupons' | 'goods'>('activity')
const couponSubTab = ref<'未使用' | '已使用' | '已过期'>('未使用')

const orderRows = computed(() => {
    if (member.value.groupCount <= 0) return []
    return [
        {
            activityTitle: '取快递 方便',
            leaderName: '鲜果邻里严选',
            groupNoNick: `1 ${member.value.nickname}`,
            receiver: `尹* ${member.value.phone}`,
            goodsInfo: '邻里代取快递服务 ¥1 x1 = ¥1',
            orderAmount: '￥1',
            logisticsType: '快递发货',
            remark: member.value.remark || '-',
            createdAt: '2026-12-23 11:32',
            status: '已支付'
        }
    ]
})

const filteredCoupons = computed(() =>
    (member.value.coupons || []).filter(c => c.status === couponSubTab.value)
)

function formatNumber(val: number) {
    return Number.isInteger(val) ? String(val) : val.toFixed(2)
}
</script>

<style scoped lang="scss">
.breadcrumb-bar {
    font-size: 13px;
    color: #606266;
    margin-bottom: 12px;
}
.crumb-link {
    cursor: pointer;
    color: #606266;
    &:hover { color: #07c160; }
}
.crumb-sep {
    margin: 0 8px;
    color: #c0c4cc;
}
.crumb-current {
    color: #1f2937;
    font-weight: 600;
}
.member-header-card {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 12px;
}
.header-name {
    font-size: 16px;
    font-weight: 600;
    color: #1f2937;
}
.header-type {
    font-size: 13px;
    color: #6b7280;
    margin-top: 4px;
}
.metrics-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 12px;
    margin-bottom: 12px;
}
.metric-label {
    font-size: 12px;
    color: #909399;
    margin-bottom: 8px;
}
.metric-value {
    font-size: 20px;
    font-weight: 600;
    color: #1f2937;
}
.timeline-group {
    padding: 8px 4px;
}
.timeline-date {
    font-size: 14px;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 14px;
}
.timeline-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 16px;
}
.timeline-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #d1d5db;
    margin-top: 6px;
    flex-shrink: 0;
}
.timeline-text {
    font-size: 13px;
    color: #374151;
}
.timeline-time {
    font-size: 12px;
    color: #9ca3af;
    margin-top: 4px;
}
.timeline-tip {
    font-size: 12px;
    color: #9ca3af;
    margin-top: 8px;
}
.simple-pager {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 14px;
}
.empty-block {
    padding: 48px 0;
    text-align: center;
    color: #9ca3af;
    font-size: 13px;
}
</style>
