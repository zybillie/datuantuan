<template>
    <div class="dtt-page">
        <el-alert
            v-if="pageError"
            type="error"
            :title="pageError"
            show-icon
            :closable="false"
            style="margin-bottom: 12px"
        />

        <template v-if="loaded">
            <div class="dtt-card profile-card">
                <div class="profile-avatar">{{ memberName.slice(0, 1) }}</div>
                <div>
                    <div class="profile-name">{{ memberName }}</div>
                    <div class="profile-type">客户类型：{{ customerType }}</div>
                </div>
            </div>

            <div class="dtt-card metrics-row">
                <div class="metric-item">
                    <div class="metric-label">消费总额(元)</div>
                    <div class="metric-val">{{ spendText }}</div>
                </div>
                <div class="metric-item">
                    <div class="metric-label">退款金额(元)</div>
                    <div class="metric-val">{{ refundText }}</div>
                </div>
                <div class="metric-item">
                    <div class="metric-label">跟团次数</div>
                    <div class="metric-val">{{ groupCountText }}</div>
                </div>
                <div class="metric-item">
                    <div class="metric-label">浏览次数</div>
                    <div class="metric-val">{{ viewCountText }}</div>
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
                        <div v-if="!activityItems.length" class="empty-block">暂无动态</div>
                        <template v-else>
                            <div v-for="item in activityItems" :key="item.key" class="timeline-list">
                                <div class="timeline-node">
                                    <span class="dot" />
                                    <div>
                                        <div class="node-title">{{ item.title }}</div>
                                        <div class="node-time">{{ item.time }}</div>
                                    </div>
                                </div>
                            </div>
                        </template>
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
                    </el-tab-pane>

                    <el-tab-pane label="优惠券" name="coupons">
                        <div class="empty-block">暂无优惠券</div>
                    </el-tab-pane>

                    <el-tab-pane label="常买商品" name="goods">
                        <div class="empty-block">暂无常买商品</div>
                    </el-tab-pane>
                </el-tabs>
            </div>
        </template>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { fetchMemberDetail } from '@/api/dtt/realApi'
import { fenToYuanText } from '@/api/dtt/money'

const route = useRoute()
const loaded = ref(false)
const pageError = ref('')
const memberName = ref('')
const customerType = ref('尝鲜客')
const spendText = ref('0.00')
const refundText = ref('0.00')
const groupCountText = ref('0')
const viewCountText = ref('0')
const lastBuyText = ref('--')
const pointsText = ref('0')
const activeTab = ref('dynamic')
const orderRecords = ref<any[]>([])
const activityItems = ref<{ key: string; title: string; time: string }[]>([])

function errorMessage(err: unknown, fallback: string): string {
    return err instanceof Error && err.message ? err.message : fallback
}

function orderStatusText(status: unknown): string {
    const n = Number(status)
    if (n === 10) return '待支付'
    if (n === 20) return '待发货'
    if (n === 30) return '已发货'
    if (n === 40) return '已完成'
    if (n === 50) return '已取消'
    if (n === 60) return '已退款'
    return String(status || '--')
}

onMounted(async () => {
    const id = String(route.query.id || '')
    if (!id) {
        pageError.value = '缺少团员 ID，无法加载团员详情'
        ElMessage.error(pageError.value)
        return
    }
    try {
        const detail = await fetchMemberDetail(id)
        memberName.value = String(detail.nickname || detail.real_name || '团员')
        const orders = Array.isArray(detail.recentOrders) ? detail.recentOrders : []
        spendText.value = fenToYuanText(detail.total_spent_fen)
        refundText.value = fenToYuanText(detail.refund_amount_fen)
        groupCountText.value = String(Number(detail.order_count || orders.length || 0))
        viewCountText.value = String(Number(detail.visit_count || 0))
        pointsText.value = String(Number(detail.points_balance || 0))
        lastBuyText.value = orders[0]?.created_at ? String(orders[0].created_at) : '--'
        customerType.value = Number(detail.order_count || orders.length || 0) > 0 ? '复购客' : '尝鲜客'
        orderRecords.value = orders.map((o: any) => ({
            activityTitle: String(o.activity_title || o.order_sn || '--'),
            owner: '本团',
            followNo: o.id,
            nickname: memberName.value,
            receiver: String(o.receiver_name || detail.real_name || memberName.value),
            phone: String(o.receiver_phone || detail.phone || ''),
            goods: String(o.activity_title || '--'),
            goodsCalc: `¥${fenToYuanText(o.total_amount_fen)}`,
            amount: `¥${fenToYuanText(o.total_amount_fen)}`,
            logisticsType: '--',
            remark: String(o.remark || ''),
            orderedAt: o.created_at,
            status: orderStatusText(o.status)
        }))
        const items: { key: string; title: string; time: string }[] = []
        if (detail.last_visit_at) {
            items.push({
                key: 'visit',
                title: '最近浏览本团',
                time: String(detail.last_visit_at)
            })
        }
        for (const o of orders) {
            items.push({
                key: `order-${o.id}`,
                title: `跟团下单 ${o.activity_title || o.order_sn || ''}`.trim(),
                time: String(o.created_at || '')
            })
        }
        activityItems.value = items
        loaded.value = true
    } catch (err) {
        loaded.value = false
        pageError.value = errorMessage(err, '团员详情加载失败')
        ElMessage.error(pageError.value)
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
.timeline-list {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding-left: 6px;
    margin-bottom: 14px;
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
.empty-block {
    padding: 56px 0;
    text-align: center;
    font-size: 13px;
    color: #909399;
}
</style>
