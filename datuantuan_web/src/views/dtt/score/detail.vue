<template>
    <div class="dtt-page">
        <div class="dtt-card status-card">
            <span class="status-dot unknown">!</span>
            <div class="status-copy">
                <span class="status-title">积分商城状态未知</span>
                <span class="status-hint">后端尚未提供积分商城启停状态，页面不能显示已开启或已停用</span>
            </div>
            <el-button type="primary" plain size="small" @click="disableVisible = true">停用积分商城</el-button>
        </div>

        <el-alert
            type="warning"
            show-icon
            :closable="false"
            title="积分商城启停、规则和三类奖品接口尚未提供。相关按钮会明确提示能力缺失，不会假装保存成功，也不会展示写死的假奖品。"
        />

        <div class="dtt-card">
            <el-tabs v-model="activeTab" @tab-change="onTabChange">
                <el-tab-pane label="积分商城规则" name="rules">
                    <div class="section-block">
                        <div class="section-head">
                            <span class="section-title">团员积分获得方式</span>
                            <el-button link type="primary" @click="promptMissing('无法修改积分规则', '积分商城规则')">修改</el-button>
                        </div>
                        <p class="rule-missing">后端尚未提供积分规则，下列项目暂无真实数值。</p>
                        <ul class="rule-list">
                            <li>首次订阅，奖励<span class="num-accent">--</span>积分</li>
                            <li>每消费1元，奖励<span class="num-accent">--</span>积分</li>
                            <li>跟团后分享至群聊，奖励<span class="num-accent">--</span>积分</li>
                            <li>
                                每日打卡团长主页，奖励<span class="num-accent">--</span>积分
                                <el-button
                                    link
                                    type="primary"
                                    style="margin-left: 6px"
                                    @click="promptMissing('无法分享到社群', '积分商城分享')"
                                >
                                    分享到社群
                                </el-button>
                                <div class="rule-sub">(只有从积分商城分享打卡才生效)</div>
                            </li>
                            <li>每天每位团员最多兑换<span class="num-accent">--</span>次奖品</li>
                        </ul>
                    </div>

                    <div class="section-divider" />

                    <div class="section-block">
                        <div class="section-title" style="margin-bottom: 14px">商城奖品</div>

                        <div class="prize-sub-title">设置无门槛券</div>
                        <el-table :data="noThresholdCoupons" border style="width: 100%; margin-bottom: 12px" empty-text="暂无数据">
                            <el-table-column prop="amountText" label="优惠金额" min-width="140" />
                            <el-table-column prop="total" label="总数量" width="110" />
                            <el-table-column prop="exchanged" label="已兑换数量" width="120" />
                            <el-table-column prop="validText" label="使用期限" width="110" />
                            <el-table-column prop="points" label="兑换所需积分" width="130" />
                            <el-table-column prop="onlineAt" label="上架时间" width="165" />
                            <el-table-column label="操作" width="175">
                                <template #default>
                                    <el-button link type="primary" @click="promptMissing('无法置顶无门槛券', '三类奖品')">置顶</el-button>
                                    <el-button link type="primary" @click="promptMissing('无法修改无门槛券', '三类奖品')">修改</el-button>
                                    <el-button link type="primary" @click="promptMissing('无法删除无门槛券', '三类奖品')">删除</el-button>
                                </template>
                            </el-table-column>
                        </el-table>
                        <el-button @click="promptMissing('无法新增无门槛券', '三类奖品')">新增无门槛券</el-button>

                        <div class="prize-sub-title" style="margin-top: 22px">设置满减券</div>
                        <el-table :data="fullReduceCoupons" border style="width: 100%; margin-bottom: 12px" empty-text="暂无数据">
                            <el-table-column prop="amountText" label="优惠金额" min-width="140" />
                            <el-table-column prop="thresholdText" label="使用门槛" width="120" />
                            <el-table-column prop="total" label="总数量" width="110" />
                            <el-table-column prop="exchanged" label="已兑换数量" width="120" />
                            <el-table-column prop="validText" label="使用期限" width="110" />
                            <el-table-column prop="points" label="兑换所需积分" width="130" />
                            <el-table-column prop="onlineAt" label="上架时间" width="165" />
                            <el-table-column label="操作" width="175">
                                <template #default>
                                    <el-button link type="primary" @click="promptMissing('无法置顶满减券', '三类奖品')">置顶</el-button>
                                    <el-button link type="primary" @click="promptMissing('无法修改满减券', '三类奖品')">修改</el-button>
                                    <el-button link type="primary" @click="promptMissing('无法删除满减券', '三类奖品')">删除</el-button>
                                </template>
                            </el-table-column>
                        </el-table>
                        <el-button @click="promptMissing('无法新增满减券', '三类奖品')">新增满减券</el-button>

                        <div class="prize-sub-title" style="margin-top: 22px">设置实物奖品</div>
                        <div class="logistics-tip-pill">
                            <span>新增实物奖品前请先设置奖品物流方式</span>
                            <el-button link type="primary" @click="promptMissing('无法设置奖品物流方式', '三类奖品')">去设置</el-button>
                        </div>
                        <el-table :data="physicalPrizes" border style="width: 100%; margin-bottom: 12px" empty-text="暂无数据">
                            <el-table-column prop="name" label="奖品名称" min-width="160" />
                            <el-table-column prop="total" label="总数量" width="110" />
                            <el-table-column prop="exchanged" label="已兑换数量" width="120" />
                            <el-table-column prop="points" label="兑换所需积分" width="130" />
                            <el-table-column prop="onlineAt" label="上架时间" width="165" />
                            <el-table-column label="操作" width="175">
                                <template #default>
                                    <el-button link type="primary" @click="promptMissing('无法置顶实物奖品', '三类奖品')">置顶</el-button>
                                    <el-button link type="primary" @click="promptMissing('无法修改实物奖品', '三类奖品')">修改</el-button>
                                    <el-button link type="primary" @click="promptMissing('无法删除实物奖品', '三类奖品')">删除</el-button>
                                </template>
                            </el-table-column>
                        </el-table>
                        <el-button @click="promptMissing('无法新增实物奖品', '三类奖品')">新增实物奖品</el-button>
                    </div>
                </el-tab-pane>

                <el-tab-pane label="团员积分" name="members">
                    <el-alert
                        v-if="memberError"
                        type="error"
                        :title="memberError"
                        show-icon
                        :closable="false"
                        style="margin-bottom: 12px"
                    />
                    <el-table v-loading="memberLoading" :data="memberScores" border style="width: 100%" empty-text="暂无数据">
                        <el-table-column prop="nickname" label="团员昵称" min-width="180" />
                        <el-table-column prop="points" label="可用积分" width="140" />
                        <el-table-column prop="totalEarned" label="累计获得积分" width="140" />
                        <el-table-column label="已兑换次数" width="120">
                            <template #default>--</template>
                        </el-table-column>
                    </el-table>
                    <div class="dtt-pagination">
                        <el-pagination
                            v-model:current-page="memberPage"
                            v-model:page-size="memberPageSize"
                            :page-sizes="[10, 20, 50]"
                            layout="total, sizes, prev, pager, next"
                            :total="memberTotal"
                            @current-change="loadMembers"
                            @size-change="onMemberPageSizeChange"
                        />
                    </div>
                </el-tab-pane>
            </el-tabs>
        </div>

        <el-dialog v-model="disableVisible" width="420px" :show-close="false">
            <div class="disable-title">
                <span class="warn-icon">!</span>
                <span>确认停用积分商城吗？</span>
            </div>
            <ul class="disable-list">
                <li>停用后团员看不到入口</li>
                <li>停用期间不累计积分、不能兑奖</li>
                <li>原有积分不消失</li>
            </ul>
            <template #footer>
                <div class="disable-footer">
                    <el-button type="primary" @click="confirmDisable">确认停用</el-button>
                    <el-button @click="disableVisible = false">再想想</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchMembershipMembers } from '@/api/dtt/membershipPoints'

interface MemberScoreRow {
    nickname: string
    points: number
    totalEarned: number
}

const activeTab = ref('rules')
const disableVisible = ref(false)

const noThresholdCoupons = ref<Record<string, never>[]>([])
const fullReduceCoupons = ref<Record<string, never>[]>([])
const physicalPrizes = ref<Record<string, never>[]>([])

const memberLoading = ref(false)
const memberError = ref('')
const memberScores = ref<MemberScoreRow[]>([])
const memberPage = ref(1)
const memberPageSize = ref(20)
const memberTotal = ref(0)
const membersLoaded = ref(false)

function promptMissing(action: string, capability: string) {
    ElMessage.warning(`${action}：后端尚未提供${capability}能力，本次没有提交任何变更。`)
}

function confirmDisable() {
    disableVisible.value = false
    promptMissing('无法停用积分商城', '积分商城启停')
}

function errorMessage(err: unknown, fallback: string): string {
    return err instanceof Error && err.message ? err.message : fallback
}

async function loadMembers() {
    memberLoading.value = true
    memberError.value = ''
    try {
        const result = await fetchMembershipMembers({
            page: memberPage.value,
            pageSize: memberPageSize.value,
        })
        memberScores.value = result.list.map((row) => ({
            nickname: row.nickname || '--',
            points: row.pointsBalance,
            totalEarned: row.totalPointsEarned,
        }))
        memberTotal.value = result.total
        memberPage.value = result.page
        memberPageSize.value = result.pageSize
        membersLoaded.value = true
    } catch (err) {
        memberScores.value = []
        memberTotal.value = 0
        memberError.value = errorMessage(err, '团员积分加载失败')
        ElMessage.error(memberError.value)
    } finally {
        memberLoading.value = false
    }
}

function onMemberPageSizeChange() {
    memberPage.value = 1
    void loadMembers()
}

function onTabChange(name: string | number) {
    if (name === 'members' && !membersLoaded.value) {
        void loadMembers()
    }
}
</script>

<style scoped lang="scss">
.status-card {
    display: flex;
    align-items: center;
    gap: 10px;
}
.status-dot {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--el-color-primary);
    color: #fff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 700;
    flex-shrink: 0;
    &.unknown {
        background: #e6a23c;
    }
}
.status-copy {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-right: 6px;
}
.status-title {
    font-size: 14px;
    font-weight: 600;
    color: #1f2329;
}
.status-hint {
    font-size: 12px;
    color: #909399;
}
.section-block {
    padding: 4px 0;
}
.section-head {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
}
.section-title {
    font-size: 14px;
    font-weight: 600;
    color: #1f2329;
}
.rule-missing {
    margin: 0 0 8px;
    font-size: 12px;
    color: #909399;
}
.rule-list {
    margin: 0;
    padding-left: 16px;
    font-size: 13px;
    line-height: 2;
    color: #303133;
}
.num-accent {
    color: var(--el-color-primary);
    margin: 0 2px;
}
.rule-sub {
    font-size: 12px;
    color: #909399;
    line-height: 1.5;
}
.section-divider {
    height: 1px;
    background: #f0f2f5;
    margin: 18px 0;
}
.prize-sub-title {
    font-size: 13px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 10px;
}
.logistics-tip-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: #f5f7fa;
    padding: 6px 12px;
    border-radius: 4px;
    font-size: 12px;
    color: #606266;
    margin-bottom: 10px;
}
.disable-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    font-weight: 600;
    color: #1f2329;
    margin-bottom: 12px;
}
.warn-icon {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #faad14;
    color: #fff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 700;
}
.disable-list {
    margin: 0;
    padding-left: 20px;
    font-size: 13px;
    line-height: 2;
    color: #606266;
}
.disable-footer {
    display: flex;
    justify-content: center;
    gap: 12px;
}
.dtt-pagination {
    display: flex;
    justify-content: flex-end;
    margin-top: 12px;
}
</style>
