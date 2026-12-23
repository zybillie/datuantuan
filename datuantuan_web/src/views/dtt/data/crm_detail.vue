<template>
    <div class="dtt-page">
        <div class="breadcrumb-bar">
            <span class="crumb-link" @click="router.push('/data/crm')">团员运营</span>
            <span class="crumb-sep">&gt;</span>
            <span class="crumb-current">查看用户</span>
        </div>

        <div class="dtt-card">
            <div class="detail-top-bar">
                <div>
                    <div class="detail-title">"{{ crowdName }}"的用户列表 共{{ rows.length }}人</div>
                    <div class="detail-sub">{{ crowdDesc }}</div>
                </div>
                <el-button type="primary" color="#07c160" plain @click="handleCreatePlan">创建运营计划</el-button>
            </div>

            <div class="role-legend">
                <span class="legend-item"><i class="badge-icon badge-owner">团</i>团长</span>
                <span class="legend-item"><i class="badge-icon badge-admin">管</i>管理员</span>
                <span class="legend-item"><i class="badge-icon badge-helper">帮</i>帮卖团长</span>
                <span class="legend-item"><i class="badge-icon badge-sub">订</i>已订阅</span>
                <span class="legend-item"><i class="badge-icon badge-quit">退</i>已退社群</span>
            </div>

            <el-table :data="rows" border stripe empty-text="暂无数据" style="margin-top: 10px">
                <el-table-column prop="nickname" label="账号信息" min-width="160" />
                <el-table-column label="支付金额" width="110" align="right">
                    <template #default="{ row }">￥{{ row.payAmount.toFixed(2) }}</template>
                </el-table-column>
                <el-table-column prop="groupCount" label="跟团次数" width="95" align="center" />
                <el-table-column prop="viewCount" label="浏览次数" width="95" align="center" />
                <el-table-column prop="lastView" label="最近浏览" width="145" align="center" />
                <el-table-column prop="lastOrder" label="最近下单" width="145" align="center" />
                <el-table-column prop="remark" label="备注" min-width="120" />
                <el-table-column label="操作" width="100" align="center">
                    <template #default="{ row }">
                        <el-button link type="primary" @click="router.push({ path: '/members/detail', query: { user_no: row.userNo } })">
                            查看详情
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="detail-pager-text">
                共{{ rows.length }}条，每页15条，当前第1页
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

interface CrmUserRow {
    userNo: string
    nickname: string
    payAmount: number
    groupCount: number
    viewCount: number
    lastView: string
    lastOrder: string
    remark: string
}

const route = useRoute()
const router = useRouter()

const SN_MAP: Record<string, { name: string; desc: string }> = {
    '1': { name: '潜在新用户', desc: '近3天浏览团购≥3次，历史未下单' },
    '2': { name: '高潜下单用户', desc: '历史下过单，近3天有加购行为，但未下单' },
    '3': { name: '新成交用户', desc: '近3天首次下单' },
    '4': { name: '回头老用户', desc: '历史下单≥5次，近30天有下单' },
    '5': { name: '预流失用户', desc: '历史下过单，近30天没浏览过团，近60天浏览过团' },
    '6': { name: '流失用户', desc: '历史下过单，近60天没浏览过团，近90天浏览过团' },
    '7': { name: '已订阅用户', desc: '历史下过单，且已订阅的用户' },
    '8': { name: '会员用户', desc: '历史下过单，且已成为会员的用户' }
}

const sn = computed(() => String(route.query.user_group_sn || '1'))
const crowdName = computed(() => String(route.query.name || SN_MAP[sn.value]?.name || '潜在新用户'))
const crowdDesc = computed(() => String(route.query.desc || SN_MAP[sn.value]?.desc || '近3天浏览团购≥3次，历史未下单'))
const countNum = computed(() => Number(route.query.count || 0))

const rows = computed<CrmUserRow[]>(() => {
    if (countNum.value <= 0) return []
    return [
        {
            userNo: 'u_biubiu_01',
            nickname: 'Biu biu',
            payAmount: 1.0,
            groupCount: 1,
            viewCount: 1,
            lastView: '2026-12-23 11:32',
            lastOrder: '2026-12-23 11:32',
            remark: ''
        }
    ]
})

function handleCreatePlan() {
    if (rows.value.length <= 0) {
        ElMessage.warning('当前人群总数为0，不可创建计划')
        return
    }
    ElMessage.success(`已为「${crowdName.value}」创建运营计划`)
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
.detail-top-bar {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 12px;
}
.detail-title {
    font-size: 16px;
    font-weight: 600;
    color: #1f2937;
}
.detail-sub {
    font-size: 12px;
    color: #6b7280;
    margin-top: 6px;
}
.role-legend {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 12px;
    font-size: 12px;
    color: #606266;
}
.legend-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
}
.badge-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border-radius: 3px;
    font-size: 11px;
    font-style: normal;
    color: #fff;
}
.badge-owner { background: #ef4444; }
.badge-admin { background: #3b82f6; }
.badge-helper { background: #f59e0b; }
.badge-sub { background: #10b981; }
.badge-quit { background: #9ca3af; }
.detail-pager-text {
    text-align: right;
    font-size: 12px;
    color: #606266;
    margin-top: 14px;
}
</style>
