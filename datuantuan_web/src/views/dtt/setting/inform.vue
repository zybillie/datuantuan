<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <div class="setting-section-title">通知设置</div>

            <div class="inform-list">
                <div class="inform-row">
                    <div class="inform-meta">
                        <div class="inform-name">新订单通知</div>
                    </div>
                    <el-select v-model="form.newOrderFreq" style="width: 190px">
                        <el-option v-for="opt in freqOptions" :key="opt" :label="opt" :value="opt" />
                    </el-select>
                </div>

                <div class="inform-row">
                    <div class="inform-meta">
                        <div class="inform-name">供货团长开团定时通知</div>
                        <div class="inform-desc">供货团长开团定时通知，可自定义频次</div>
                    </div>
                    <el-switch v-model="form.supplySchedule" />
                </div>

                <div class="inform-row">
                    <div class="inform-meta">
                        <div class="inform-name">订单状态类消息</div>
                        <div class="inform-desc">订单发货&amp;提货通知、订单取消、退款通知等</div>
                    </div>
                    <el-switch v-model="form.orderStatusMsg" />
                </div>

                <div class="inform-row">
                    <div class="inform-meta">
                        <div class="inform-name">物流动态类消息</div>
                        <div class="inform-desc">物流发货、派送、签收等消息</div>
                    </div>
                    <el-switch v-model="form.logisticsMsg" />
                </div>

                <div class="inform-row">
                    <div class="inform-meta">
                        <div class="inform-name">运营日报&amp;月报通知</div>
                        <div class="inform-desc">每天9:00或月初推送</div>
                    </div>
                    <el-switch v-model="form.reportMsg" />
                </div>

                <div class="inform-row">
                    <div class="inform-meta">
                        <div class="inform-name">供货商商品变更通知</div>
                        <div class="inform-desc">商品变更等</div>
                    </div>
                    <el-switch v-model="form.supplierGoodsMsg" />
                </div>

                <div class="inform-row">
                    <div class="inform-meta">
                        <div class="inform-name">核销通知</div>
                        <div class="inform-desc">订单已核销请及时确认收货</div>
                    </div>
                    <el-switch v-model="form.verifyMsg" />
                </div>

                <div class="inform-row">
                    <div class="inform-meta">
                        <div class="inform-name">物流助手</div>
                        <div class="inform-desc">物流助手</div>
                    </div>
                    <el-switch v-model="form.logisticsHelper" />
                </div>
            </div>

            <div class="inform-save">
                <el-button type="primary" @click="ElMessage.error('通知设置接口尚未接通，未保存')">保存</el-button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const freqOptions = [
    '不推送',
    '及时推送',
    '每5分钟推送1次',
    '每10分钟推送1次',
    '每30分钟推送1次',
    '每60分钟推送1次'
]

const form = reactive({
    newOrderFreq: '每30分钟推送1次',
    supplySchedule: true,
    orderStatusMsg: true,
    logisticsMsg: true,
    reportMsg: true,
    supplierGoodsMsg: true,
    verifyMsg: true,
    logisticsHelper: false
})
</script>

<style scoped lang="scss">
.setting-section-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2329;
    margin-bottom: 16px;
}
.inform-list {
    max-width: 720px;
}
.inform-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 0;
    border-bottom: 1px solid #f0f2f5;
}
.inform-name {
    font-size: 14px;
    color: #1f2329;
    font-weight: 500;
}
.inform-desc {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
}
.inform-save {
    margin-top: 20px;
}
</style>
