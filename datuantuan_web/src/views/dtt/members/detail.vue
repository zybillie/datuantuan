<template>
    <div class="dtt-page">
        <div class="dtt-card profile-card">
            <div class="profile-avatar">{{ memberName.slice(0, 1) }}</div>
            <div>
                <div class="profile-name">{{ memberName }}</div>
                <div class="profile-type">客户类型：尝鲜客</div>
            </div>
        </div>

        <div class="dtt-card metrics-row">
            <div class="metric-item">
                <div class="metric-label">消费总额(元)</div>
                <div class="metric-val">{{ spendText }}</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">退款金额(元)</div>
                <div class="metric-val">0</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">跟团次数</div>
                <div class="metric-val">{{ groupCountText }}</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">浏览次数</div>
                <div class="metric-val">{{ loadError ? '--' : '0' }}</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">带来人数</div>
                <div class="metric-val">0</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">最近购买时间</div>
                <div class="metric-val">{{ lastBuyText }}</div>
            </div>
            <div class="metric-item">
                <div class="metric-label">可用积分</div>
                <div class="metric-val">{{ pointsText }}</div>
            </div>
        </div>

        <div class="dtt-card">
            <el-tabs v-model="activeTab">
                <el-tab-pane label="动态" name="dynamic">
                    <el-alert v-if="loadError" :title="loadError" type="error" show-icon :closable="false" style="margin-bottom: 12px" />
                    <template v-if="timelineGroups.length">
                        <div v-for="group in timelineGroups" :key="group.date" class="timeline-group">
                            <div class="timeline-date">{{ group.date }}</div>
                            <div class="timeline-list">
                                <div v-for="item in group.items" :key="item.key" class="timeline-node">
                                    <span class="dot" />
                                    <div>
                                        <div class="node-title">{{ item.title }}</div>
                                        <div class="node-time">{{ item.time }}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </template>
                    <div v-else class="empty-block">暂无动态</div>
                    <div class="timeline-tip">仅保留最近三个月的动态</div>
                </el-tab-pane>

                <el-tab-pane label="订单记录" name="orders">
                    <el-table :data="orderRecords" border style="width: 100%" empty-text="暂无订单记录">
                        <el-table-column prop="activityTitle" label="活动标题" min-width="130" />
                        <el-table-column prop="owner" label="所属团长" width="120" />
                        <el-table-column label="跟团号/昵称" width="110">
                            <template #default="{ row }">
                                <div>{{ row.followNo }}</div>
                                <div>{{ row.nickname }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column label="收件人" width="130">
                            <template #default="{ row }">
                                <div>{{ row.receiver }}</div>
                                <div class="sub-muted">{{ row.phone }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column label="商品信息" min-width="180">
                            <template #default="{ row }">
                                <div>{{ row.goods }}</div>
                                <div class="sub-muted">{{ row.goodsCalc }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column prop="amount" label="订单金额" width="90" />
                        <el-table-column prop="logisticsType" label="物流类型" width="95" />
                        <el-table-column prop="remark" label="备注" width="80" />
                        <el-table-column prop="orderedAt" label="下单时间" width="135" />
                        <el-table-column prop="status" label="订单状态" width="90" />
                    </el-table>
                    <div class="simple-pager">
                        <span>&lt; 上一页</span>
                        <span>下一页 &gt;</span>
                    </div>
                </el-tab-pane>

                <el-tab-pane label="优惠券" name="coupons">
                    <div class="coupon-pills">
                        <button
                            v-for="st in ['未使用', '已使用', '已过期']"
                            :key="st"
                            type="button"
                            class="c-pill"
                            :class="{ active: couponStatus === st }"
                            @click="couponStatus = st"
                        >
                            {{ st }}
                        </button>
                    </div>
                    <div class="empty-block">暂无优惠券</div>
                </el-tab-pane>

                <el-tab-pane label="常买商品" name="goods">
                    <div class="empty-block">暂无常买商品</div>
                </el-tab-pane>
            </el-tabs>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { fetchMemberDetail } from '@/api/dtt/realApi'
import { fenToYuanText } from '@/api/dtt/money'
import { formatApiDateTime } from '@/api/dtt/membershipPoints'

const route = useRoute()
const memberName = ref(String(route.query.name || '团员'))
const spendText = ref('--')
const groupCountText = ref('--')
const lastBuyText = ref('--')
const pointsText = ref('--')
const loadError = ref('')
const activeTab = ref('dynamic')
const couponStatus = ref('未使用')

const orderRecords = ref<any[]>([])

const timelineGroups = computed(() => {
    const groups: Array<{ date: string; items: Array<{ key: string; title: string; time: string }> }> = []
    for (const order of orderRecords.value) {
        const time = formatApiDateTime(order.orderedAt)
        const date = time === '--' ? '--' : time.slice(0, 10)
        let group = groups.find(item => item.date === date)
        if (!group) {
            group = { date, items: [] }
            groups.push(group)
        }
        group.items.push({
            key: String(order.followNo || order.activityTitle || time),
            title: `跟团下单 ${order.activityTitle || ''}`.trim(),
            time
        })
    }
    return groups
})

onMounted(async () => {
    const id = String(route.query.id || '')
    if (!id) {
        loadError.value = '缺少团员 ID，无法加载详情'
        ElMessage.error(loadError.value)
        return
    }
    try {
        const detail = await fetchMemberDetail(id)
        memberName.value = String(detail.nickname || detail.real_name || memberName.value)
        const orders = Array.isArray(detail.recentOrders) ? detail.recentOrders : []
        const spentFen = orders.reduce((sum: number, o: any) => sum + Number(o.total_amount_fen || 0), 0)
        spendText.value = fenToYuanText(spentFen)
        groupCountText.value = String(orders.length)
        lastBuyText.value = orders[0]?.created_at ? String(orders[0].created_at).slice(5, 10).replace('-', '/') : '--'
        pointsText.value = detail.points != null || detail.points_balance != null
            ? String(detail.points ?? detail.points_balance)
            : '--'
        orderRecords.value = orders.map((o: any) => ({
            activityTitle: String(o.activity_title || o.activityTitle || `订单 ${o.order_sn}`),
            owner: String(o.owner_name || o.ownerName || ''),
            followNo: o.id,
            nickname: memberName.value,
            receiver: String(detail.real_name || memberName.value),
            phone: String(detail.phone || ''),
            goods: String(o.goods_name || o.goodsName || ''),
            goodsCalc: `¥${fenToYuanText(o.total_amount_fen)}`,
            amount: `¥${fenToYuanText(o.total_amount_fen)}`,
            logisticsType: String(o.logistics_type || o.logisticsType || ''),
            remark: String(o.remark || ''),
            orderedAt: o.created_at,
            status: Number(o.status) === 30 ? '已发货' : '已支付'
        }))
        loadError.value = ''
    } catch (err: any) {
        orderRecords.value = []
        spendText.value = '--'
        groupCountText.value = '--'
        lastBuyText.value = '--'
        pointsText.value = '--'
        loadError.value = err?.message || '加载团员详情失败'
        ElMessage.error(loadError.value)
    }
})
</script>

<style scoped lang="scss">
.profile-card {
    display: flex;
    align-items: center;
    gap: 14px;
}
.profile-avatar {
    width: 44px;
    height: 44px;
    border-radius: 6px;
    background: #f0f2f5;
    color: #303133;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    font-weight: 600;
}
.profile-name {
    font-size: 16px;
    font-weight: 600;
    color: #1f2329;
}
.profile-type {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
}
.metrics-row {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 12px;
}
.metric-label {
    font-size: 12px;
    color: #909399;
    margin-bottom: 6px;
}
.metric-val {
    font-size: 20px;
    font-weight: 600;
    color: #1f2329;
}
.timeline-date {
    font-size: 14px;
    font-weight: 600;
    color: #303133;
    margin: 8px 0 12px;
}
.timeline-list {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding-left: 6px;
}
.timeline-node {
    display: flex;
    align-items: flex-start;
    gap: 10px;
}
.dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #dcdfe6;
    margin-top: 7px;
}
.node-title {
    font-size: 13px;
    color: #303133;
}
.node-time {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
}
.timeline-tip {
    margin-top: 16px;
    font-size: 12px;
    color: #909399;
}
.sub-muted {
    font-size: 12px;
    color: #909399;
}
.simple-pager {
    margin-top: 14px;
    display: flex;
    justify-content: flex-end;
    gap: 16px;
    font-size: 13px;
    color: #909399;
}
.coupon-pills {
    display: inline-flex;
    margin-bottom: 24px;
}
.c-pill {
    height: 30px;
    padding: 0 16px;
    border: 1px solid #dcdfe6;
    background: #fff;
    margin-left: -1px;
    font-size: 13px;
    color: #303133;
    cursor: pointer;
    &:first-child {
        margin-left: 0;
        border-radius: 3px 0 0 3px;
    }
    &:last-child {
        border-radius: 0 3px 3px 0;
    }
    &.active {
        position: relative;
        z-index: 1;
        border-color: var(--el-color-primary);
        color: var(--el-color-primary);
    }
}
.empty-block {
    padding: 56px 0;
    text-align: center;
    font-size: 13px;
    color: #909399;
}
</style>
