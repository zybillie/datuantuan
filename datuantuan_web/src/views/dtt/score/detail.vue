<template>
    <div class="dtt-page">
        <div class="dtt-card status-card">
            <span class="status-dot" :class="{ off: !enabled }">{{ enabled ? '✓' : '!' }}</span>
            <span class="status-title">{{ enabled ? '积分商城已开启' : '积分商城已停用' }}</span>
            <el-button v-if="enabled" type="primary" plain size="small" @click="disableVisible = true">停用积分商城</el-button>
            <el-button v-else type="primary" size="small" @click="enabled = true; ElMessage.success('积分商城已开启')">开启积分商城</el-button>
        </div>

        <div class="dtt-card">
            <el-tabs v-model="activeTab">
                <el-tab-pane label="积分商城规则" name="rules">
                    <div class="section-block">
                        <div class="section-head">
                            <span class="section-title">团员积分获得方式</span>
                            <el-button link type="primary" @click="ruleVisible = true">修改</el-button>
                        </div>
                        <ul class="rule-list">
                            <li>首次订阅，奖励<span class="num-accent">{{ rules.subscribe }}</span>积分</li>
                            <li>每消费1元，奖励<span class="num-accent">{{ rules.perYuan }}</span>积分</li>
                            <li>跟团后分享至群聊，奖励<span class="num-accent">{{ rules.share }}</span>积分</li>
                            <li>
                                每日打卡团长主页，奖励<span class="num-accent">{{ rules.checkin }}</span>积分
                                <el-button link type="primary" style="margin-left: 6px" @click="ElMessage.success('打卡分享链接已复制')">分享到社群</el-button>
                                <div class="rule-sub">(只有从积分商城分享打卡才生效)</div>
                            </li>
                            <li>每天每位团员最多兑换<span class="num-accent">{{ rules.maxExchange }}</span>次奖品</li>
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
                                <template #default="{ row, $index }">
                                    <el-button link type="primary" @click="pinCoupon($index)">置顶</el-button>
                                    <el-button link type="primary" @click="ElMessage.info('修改：' + row.amountText)">修改</el-button>
                                    <el-button link type="primary" @click="removeCoupon(row.id)">删除</el-button>
                                </template>
                            </el-table-column>
                        </el-table>
                        <el-button @click="addNoThresholdCoupon">新增无门槛券</el-button>

                        <div class="prize-sub-title" style="margin-top: 22px">设置满减券</div>
                        <el-button @click="ElMessage.info('请先配置满减券面额与门槛')">新增满减券</el-button>

                        <div class="prize-sub-title" style="margin-top: 22px">设置实物奖品</div>
                        <div class="logistics-tip-pill">
                            <span>新增实物奖品前请先设置奖品物流方式</span>
                            <el-button link type="primary" @click="ElMessage.info('请配置实物奖品物流方式')">去设置</el-button>
                        </div>
                        <div>
                            <el-button @click="ElMessage.info('请先设置奖品物流方式后再新增实物奖品')">新增实物奖品</el-button>
                        </div>
                    </div>
                </el-tab-pane>

                <el-tab-pane label="团员积分" name="members">
                    <el-table :data="memberScores" border style="width: 100%" empty-text="暂无数据">
                        <el-table-column prop="nickname" label="团员昵称" min-width="180" />
                        <el-table-column prop="points" label="可用积分" width="140" />
                        <el-table-column prop="totalEarned" label="累计获得积分" width="140" />
                        <el-table-column prop="exchanged" label="已兑换次数" width="120" />
                    </el-table>
                </el-tab-pane>
            </el-tabs>
        </div>

        <el-dialog v-model="disableVisible" width="420px" :show-close="false">
            <div class="disable-title">
                <span class="warn-icon">!</span>
                <span>确认停用积分商城吗?</span>
            </div>
            <ul class="disable-list">
                <li>停用后团员将看不到积分商城入口</li>
                <li>停用期间团员不会累计积分，无法兑换奖品</li>
                <li>团员原有的积分不会消失</li>
            </ul>
            <template #footer>
                <div class="disable-footer">
                    <el-button type="primary" @click="confirmDisable">确认停用</el-button>
                    <el-button @click="disableVisible = false">再想想</el-button>
                </div>
            </template>
        </el-dialog>

        <el-dialog v-model="ruleVisible" title="修改团员积分获得方式" width="440px">
            <el-form :model="rules" label-width="140px">
                <el-form-item label="首次订阅奖励积分">
                    <el-input-number v-model="rules.subscribe" :min="0" />
                </el-form-item>
                <el-form-item label="每消费1元奖励积分">
                    <el-input-number v-model="rules.perYuan" :min="0" />
                </el-form-item>
                <el-form-item label="跟团分享奖励积分">
                    <el-input-number v-model="rules.share" :min="0" />
                </el-form-item>
                <el-form-item label="每日打卡奖励积分">
                    <el-input-number v-model="rules.checkin" :min="0" />
                </el-form-item>
                <el-form-item label="每日最多兑换次数">
                    <el-input-number v-model="rules.maxExchange" :min="1" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="ruleVisible = false">取消</el-button>
                <el-button type="primary" @click="ruleVisible = false; ElMessage.success('积分规则已更新')">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'

const enabled = ref(true)
const activeTab = ref('rules')
const disableVisible = ref(false)
const ruleVisible = ref(false)

const rules = reactive({
    subscribe: 10,
    perYuan: 1,
    share: 1,
    checkin: 1,
    maxExchange: 1
})

const noThresholdCoupons = ref([
    {
        id: 'c_1',
        amountText: '5元无门槛',
        total: 100,
        exchanged: 0,
        validText: '30天',
        points: 500,
        onlineAt: '2026-12-23 00:00:00'
    }
])

const memberScores = ref([
    { nickname: '呵呵', points: 11, totalEarned: 11, exchanged: 0 },
    { nickname: 'Biu biu', points: 1, totalEarned: 1, exchanged: 0 }
])

function confirmDisable() {
    enabled.value = false
    disableVisible.value = false
    ElMessage.success('积分商城已停用')
}

function pinCoupon(index: number) {
    if (index <= 0) return
    const [item] = noThresholdCoupons.value.splice(index, 1)
    noThresholdCoupons.value.unshift(item)
    ElMessage.success('已置顶')
}

function removeCoupon(id: string) {
    noThresholdCoupons.value = noThresholdCoupons.value.filter(c => c.id !== id)
    ElMessage.success('已删除')
}

function addNoThresholdCoupon() {
    noThresholdCoupons.value.push({
        id: 'c_' + Date.now(),
        amountText: '10元无门槛',
        total: 50,
        exchanged: 0,
        validText: '30天',
        points: 1000,
        onlineAt: '2026-12-23 00:00:00'
    })
    ElMessage.success('已新增无门槛券')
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
    &.off {
        background: #909399;
    }
}
.status-title {
    font-size: 14px;
    font-weight: 600;
    color: #1f2329;
    margin-right: 6px;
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
</style>
