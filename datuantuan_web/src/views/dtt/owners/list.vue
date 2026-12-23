<template>
    <div class="dtt-page">
        <template v-if="!exclusiveMode">
            <div class="dtt-card">
                <el-tabs v-model="activeTab" class="owner-tabs" @tab-change="page = 1">
                    <el-tab-pane :label="'帮卖团长(' + helperList.length + ')'" name="helper" />
                    <el-tab-pane :label="'供货团长(' + supplierList.length + ')'" name="supplier" />
                </el-tabs>

                <div class="owner-actions">
                    <el-button type="primary" plain @click="auditVisible = true">待审核帮卖团长(0)</el-button>
                    <el-button @click="commissionVisible = true">
                        {{ recommendRate ? '推荐赚佣金比例：' + recommendRate + '%' : '未设置推荐赚佣金比例' }}
                    </el-button>
                    <el-button @click="rankVisible = true">设置帮卖龙虎榜</el-button>
                    <el-button @click="exclusiveMode = true">专属佣金管理</el-button>
                </div>

                <div class="owner-filter-box">
                    <div class="owner-filter-row">
                        <div class="f-item">
                            <span class="f-label">时间</span>
                            <el-select v-model="filters.timeRange" style="width: 150px">
                                <el-option v-for="t in timeOptions" :key="t" :label="t" :value="t" />
                            </el-select>
                        </div>
                        <div class="f-item">
                            <span class="f-label">排序</span>
                            <el-select v-model="filters.sortBy" style="width: 165px">
                                <el-option v-for="s in sortOptions" :key="s" :label="s" :value="s" />
                            </el-select>
                        </div>
                        <div class="f-item">
                            <span class="f-label">帮卖团长昵称</span>
                            <el-input v-model="filters.nickname" placeholder="请输入帮卖团长昵称" clearable style="width: 165px" />
                        </div>
                        <div class="f-item">
                            <span class="f-label">分层</span>
                            <el-select v-model="filters.tier" style="width: 120px">
                                <el-option label="全部" value="全部" />
                            </el-select>
                        </div>
                        <div class="f-item">
                            <span class="f-label">帮卖金额</span>
                            <el-input v-model="filters.minAmount" placeholder="最小金额" style="width: 82px" />
                            <span class="dash">-</span>
                            <el-input v-model="filters.maxAmount" placeholder="最大金额" style="width: 82px" />
                        </div>
                    </div>
                    <div class="owner-filter-btns">
                        <el-button type="primary" @click="page = 1">查询</el-button>
                        <el-button @click="resetFilters">重置</el-button>
                    </div>
                </div>
            </div>

            <div class="dtt-card">
                <el-table :data="currentList" border style="width: 100%" empty-text="暂无数据">
                    <el-table-column prop="account" label="账号" min-width="90" />
                    <el-table-column prop="memberCount" label="成员数量" width="90" />
                    <el-table-column prop="totalHelp" label="总帮卖" width="85" />
                    <el-table-column prop="recentHelp" label="近30天帮卖金额" width="132" />
                    <el-table-column prop="recentRefund" label="近30天帮卖退款金额" width="162" />
                    <el-table-column prop="groupTimes" label="开团次数" width="86" />
                    <el-table-column prop="recommendCount" label="推荐团长数" width="100" />
                    <el-table-column prop="exclusiveRate" label="团长专属佣金" width="110" />
                    <el-table-column prop="lastGroup" label="最近开团" width="86" />
                    <el-table-column prop="lastView" label="最近浏览" width="86" />
                    <el-table-column label="操作" width="70" align="center" />
                </el-table>

                <div class="ktt-pagination-bar">
                    <span class="ktt-page-text">共有 {{ currentList.length }} 条</span>
                    <span class="ktt-page-text">每页</span>
                    <el-select v-model="pageSize" size="small" style="width: 68px">
                        <el-option v-for="s in [10, 20, 50]" :key="s" :label="String(s)" :value="s" />
                    </el-select>
                    <span class="ktt-page-text">条</span>
                </div>
            </div>
        </template>

        <template v-else>
            <div class="dtt-card">
                <div class="sub-breadcrumb">
                    <el-button link @click="exclusiveMode = false">我的团长</el-button>
                    <span>&gt;</span>
                    <span class="current">专属佣金设置</span>
                </div>
                <div class="exclusive-filter-row">
                    <div class="f-item">
                        <span class="f-label">排序</span>
                        <el-select v-model="exclusiveSort" placeholder="请选择排序方式" style="width: 190px">
                            <el-option label="帮卖金额降序" value="帮卖金额降序" />
                            <el-option label="帮卖金额升序" value="帮卖金额升序" />
                        </el-select>
                    </div>
                    <div class="f-item">
                        <span class="f-label">筛选分组</span>
                        <el-select v-model="exclusiveGroup" style="width: 180px">
                            <el-option label="全部" value="全部" />
                        </el-select>
                    </div>
                    <el-button type="primary" @click="ElMessage.success('已查询')">查询</el-button>
                    <el-button @click="exclusiveSort = ''; exclusiveGroup = '全部'">重置</el-button>
                </div>
            </div>

            <div class="dtt-card">
                <div style="margin-bottom: 14px">
                    <el-button type="primary" @click="ElMessage.info('请先选择需要设置专属佣金的团长')">批量设置佣金</el-button>
                </div>
                <el-table :data="[]" border style="width: 100%" empty-text="暂无数据">
                    <el-table-column prop="account" label="账号" min-width="150" />
                    <el-table-column prop="memberCount" label="成员数量" width="140" />
                    <el-table-column prop="totalHelp" label="总帮卖" width="140" />
                    <el-table-column prop="exclusiveGrant" label="专属佣金发放" min-width="160" />
                    <el-table-column prop="exclusiveRate" label="团长专属佣金" min-width="160" />
                </el-table>
                <div class="ktt-pagination-bar">
                    <span class="ktt-page-text">共有 0 条</span>
                    <span class="ktt-page-text">每页</span>
                    <el-select v-model="exclusivePageSize" size="small" style="width: 68px">
                        <el-option v-for="s in [10, 20, 50]" :key="s" :label="String(s)" :value="s" />
                    </el-select>
                    <span class="ktt-page-text">条</span>
                </div>
            </div>

            <div class="exclusive-save-bar sticky-bottom-bar">
                <el-button type="primary" @click="saveExclusive">保存设置</el-button>
            </div>
        </template>

        <!-- 1. 待审核帮卖团长(0) -->
        <el-dialog v-model="auditVisible" title="待审核帮卖团长(0)" width="640px">
            <el-table :data="[]" border style="width: 100%" empty-text="暂无数据">
                <el-table-column label="头像" width="80" />
                <el-table-column label="昵称" width="100" />
                <el-table-column label="成员" width="80" />
                <el-table-column label="开团数" width="85" />
                <el-table-column label="推荐人" width="100" />
                <el-table-column label="操作" min-width="110" />
            </el-table>
            <div class="ktt-pagination-bar">
                <span class="ktt-page-text">共有 0 条</span>
                <span class="ktt-page-text">每页</span>
                <el-select v-model="auditPageSize" size="small" style="width: 68px">
                    <el-option v-for="s in [10, 20, 50]" :key="s" :label="String(s)" :value="s" />
                </el-select>
                <span class="ktt-page-text">条</span>
            </div>
        </el-dialog>

        <!-- 2. 设置推荐佣金比例 -->
        <el-dialog v-model="commissionVisible" title="设置推荐佣金比例" width="560px">
            <div class="info-tip-box">
                推荐佣金比例≥1%时，更有机会出现在推荐人的批量推荐池里哦，推荐佣金越高关注度越高哦~
            </div>
            <el-input v-model="commissionDraft" placeholder="输入佣金比例，最高10%" style="width: 240px; margin-bottom: 10px">
                <template #append>%</template>
            </el-input>
            <div class="quick-pills">
                <button type="button" class="quick-pill" @click="commissionDraft = '3'">3%（更多曝光）</button>
                <button type="button" class="quick-pill" @click="commissionDraft = '1'">1%（基础门槛）</button>
            </div>
            <div class="rule-block">
                <div class="rule-title">一、推荐规则</div>
                <div>1. 推荐人邀请新团长加入成为你的帮卖团长</div>
                <div>2. 新团长开团卖货</div>
                <div>3. 你发放推荐佣金给推荐人</div>
                <div class="rule-title" style="margin-top: 10px">二、推荐佣金计算</div>
                <div>推荐佣金 = 新团长帮卖金额 * 推荐佣金比例</div>
                <div class="rule-muted">例：推荐人A邀请新团长B加入成为你的帮卖团长，B作为你的帮卖团长卖货共2000元，若你设置的推荐佣金比例为2%，则你需要给推荐人A发放40元的推荐佣金。</div>
                <div class="rule-muted">注：当推荐人成功推荐新团长成为你的帮卖团长后，以推荐生效时间为起点，你需要按照推荐生效时的推荐佣金比例发放365天推荐佣金给到推荐人，有效期内不受佣金比例调整影响，不受供货-帮卖关系调整影响，保护期外则以实时三方关系的推荐佣金比例发放推荐佣金给到推荐人。</div>
            </div>
            <template #footer>
                <el-button type="primary" @click="saveCommission">保存</el-button>
                <el-button @click="commissionVisible = false">取消</el-button>
            </template>
        </el-dialog>

        <!-- 3. 设置帮卖龙虎榜 -->
        <el-dialog v-model="rankVisible" title="设置帮卖龙虎榜" width="580px" class="rank-dialog">
            <div class="info-tip-box">
                帮卖龙虎榜是一种帮卖奖励，可在设定周期内设置帮卖团长的可领取奖励的帮卖金额，从而激励帮卖团长更积极帮卖。
            </div>
            <el-form :model="rankForm" label-width="130px" class="rank-form">
                <el-form-item label="设置龙虎榜类型" required>
                    <el-radio-group v-model="rankForm.type">
                        <el-radio value="周期通用">周期通用</el-radio>
                        <el-radio value="单个团购">单个团购</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="统计时间" required>
                    <el-date-picker
                        v-model="rankForm.dateRange"
                        type="daterange"
                        range-separator="~"
                        start-placeholder="开始时间"
                        end-placeholder="结束时间"
                        value-format="YYYY-MM-DD"
                        style="width: 100%"
                    />
                </el-form-item>
                <el-form-item label="奖励设置" required>
                    <div style="width: 100%">
                        <el-radio-group v-model="rankForm.rewardType" style="margin-bottom: 8px">
                            <el-radio value="其他奖励">其他奖励</el-radio>
                            <el-radio value="选择金额">选择金额</el-radio>
                        </el-radio-group>
                        <div class="tier-box">
                            <div class="tier-head">在统计时间内帮卖金额</div>
                            <div v-for="(tier, idx) in rankForm.tiers" :key="idx" class="tier-row">
                                <span>满</span>
                                <el-input v-model="tier.threshold" placeholder="请输入" style="width: 140px">
                                    <template #append>元</template>
                                </el-input>
                                <span>得</span>
                                <el-input v-model="tier.prize" placeholder="请输入奖品名称" style="flex: 1" />
                            </div>
                            <el-button size="small" @click="rankForm.tiers.push({ threshold: '', prize: '' })">+ 添加阶梯奖励</el-button>
                            <div class="tier-tip">阶梯式奖励请按照金额由少到多、奖励由小到大进行设置</div>
                        </div>
                    </div>
                </el-form-item>
                <el-form-item label="领奖微信" required>
                    <el-input v-model="rankForm.wechat" placeholder="请输入微信号或同号手机" />
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="rank-footer">
                    <el-button link type="primary" @click="ElMessage.info('暂无历史龙虎榜记录')">查看历史龙虎榜</el-button>
                    <el-button type="primary" @click="saveRank">确定</el-button>
                    <el-button @click="rankVisible = false">取消</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'

const timeOptions = ['近30天', '全部', '前日', '昨日', '上周', '本周', '上月', '本月']
const sortOptions = [
    '帮卖金额升序',
    '帮卖金额降序',
    '成员数升序',
    '成员数降序',
    '开帮卖团时间升序',
    '开帮卖团时间降序',
    '访问帮卖团时间升序',
    '访问帮卖团时间降序'
]

const activeTab = ref('helper')
const exclusiveMode = ref(false)
const exclusiveSort = ref('')
const exclusiveGroup = ref('全部')
const page = ref(1)
const pageSize = ref(10)
const auditPageSize = ref(10)
const exclusivePageSize = ref(10)

const helperList = ref<any[]>([])
const supplierList = ref<any[]>([])
const currentList = computed(() => (activeTab.value === 'helper' ? helperList.value : supplierList.value))

const filters = reactive({
    timeRange: '近30天',
    sortBy: '帮卖金额降序',
    nickname: '',
    tier: '全部',
    minAmount: '',
    maxAmount: ''
})

const auditVisible = ref(false)
const commissionVisible = ref(false)
const recommendRate = ref('')
const commissionDraft = ref('')

const rankVisible = ref(false)
const rankForm = reactive({
    type: '周期通用',
    dateRange: [] as string[],
    rewardType: '其他奖励',
    tiers: [{ threshold: '', prize: '' }],
    wechat: ''
})

function resetFilters() {
    filters.timeRange = '近30天'
    filters.sortBy = '帮卖金额降序'
    filters.nickname = ''
    filters.tier = '全部'
    filters.minAmount = ''
    filters.maxAmount = ''
    page.value = 1
}

function saveCommission() {
    const num = Number(commissionDraft.value)
    if (Number.isNaN(num) || num < 0 || num > 10) {
        ElMessage.warning('请输入 0~10 之间的佣金比例')
        return
    }
    recommendRate.value = commissionDraft.value
    commissionVisible.value = false
    ElMessage.success('推荐佣金比例已保存')
}

function saveRank() {
    if (!rankForm.wechat.trim()) {
        ElMessage.warning('请填写领奖微信')
        return
    }
    rankVisible.value = false
    ElMessage.success('帮卖龙虎榜设置已保存')
}

function saveExclusive() {
    ElMessage.success('专属佣金设置已保存')
    exclusiveMode.value = false
}
</script>

<style scoped lang="scss">
.owner-tabs {
    :deep(.el-tabs__header) {
        margin-bottom: 12px;
    }
}
.owner-actions {
    display: flex;
    gap: 10px;
    margin-bottom: 14px;
}
.owner-filter-box {
    background: #f8f9fb;
    border-radius: 4px;
    padding: 14px 16px;
}
.owner-filter-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px 18px;
}
.f-item {
    display: flex;
    align-items: center;
    gap: 8px;
}
.f-label {
    font-size: 13px;
    color: #303133;
    white-space: nowrap;
}
.dash {
    color: #c0c4cc;
}
.owner-filter-btns {
    margin-top: 12px;
    padding-left: 36px;
    display: flex;
    gap: 10px;
}
.sub-breadcrumb {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: #909399;
    margin-bottom: 14px;
    .current {
        color: #303133;
        font-weight: 500;
    }
}
.exclusive-filter-row {
    display: flex;
    align-items: center;
    gap: 16px;
}
.exclusive-save-bar {
    display: flex;
    justify-content: center;
    padding: 12px 0;
}
.rank-form :deep(.el-form-item__label) {
    white-space: nowrap;
}
.sticky-bottom-bar {
    position: fixed;
    left: var(--dtt-sidebar-width, 220px);
    right: 0;
    bottom: 0;
    z-index: 90;
    background: #fff;
    border-top: 1px solid #ebeef5;
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
    padding: 12px 24px;
}
.info-tip-box {
    background: #ecf5ff;
    border: 1px solid #d9ecff;
    color: #303133;
    padding: 10px 12px;
    border-radius: 4px;
    font-size: 12px;
    line-height: 1.6;
    margin-bottom: 14px;
}
.quick-pills {
    display: flex;
    gap: 10px;
    margin-bottom: 14px;
}
.quick-pill {
    padding: 4px 10px;
    border-radius: 3px;
    border: none;
    background: #fff3e6;
    color: #e67e22;
    font-size: 12px;
    cursor: pointer;
}
.rule-block {
    font-size: 12px;
    line-height: 1.8;
    color: #303133;
}
.rule-title {
    font-weight: 600;
    margin-bottom: 4px;
}
.rule-muted {
    color: #909399;
    margin-top: 6px;
}
.tier-box {
    background: #f8f9fb;
    border-radius: 4px;
    padding: 12px;
}
.tier-head {
    font-size: 12px;
    color: #303133;
    margin-bottom: 8px;
}
.tier-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
}
.tier-tip {
    margin-top: 8px;
    font-size: 12px;
    color: #909399;
}
.rank-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
}
.ktt-pagination-bar {
    margin-top: 14px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
}
.ktt-page-text {
    font-size: 13px;
    color: #606266;
}
</style>
