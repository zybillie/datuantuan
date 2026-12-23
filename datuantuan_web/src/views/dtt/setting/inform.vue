<template>
    <div class="dtt-page">
        <div class="dtt-card">
            <h3 class="page-title">通知设置</h3>
            <div class="inform-list">
                <div class="inform-item">
                    <div>
                        <div class="item-title">新订单通知</div>
                        <div class="item-desc">有团员新下单付款时实时推送提醒</div>
                    </div>
                    <el-switch v-model="form.newOrder" />
                </div>

                <div class="inform-item">
                    <div>
                        <div class="item-title">供货团长开团定时通知</div>
                        <div class="item-desc">供货团长开团定时通知，可自定义频次</div>
                    </div>
                    <div class="inline-ctrl">
                        <el-select v-model="form.supplyNotifyFreq" style="width: 170px" :disabled="!form.supplyGroupNotify">
                            <el-option v-for="opt in pushFreqOptions" :key="opt" :label="opt" :value="opt" />
                        </el-select>
                        <el-switch v-model="form.supplyGroupNotify" />
                    </div>
                </div>

                <div class="inform-item">
                    <div>
                        <div class="item-title">订单状态类消息</div>
                        <div class="item-desc">订单发货&amp;提货通知、订单取消、退款通知等</div>
                    </div>
                    <el-switch v-model="form.orderStatus" />
                </div>

                <div class="inform-item">
                    <div>
                        <div class="item-title">物流动态类消息</div>
                        <div class="item-desc">物流发货、派送、签收等消息</div>
                    </div>
                    <el-switch v-model="form.logisticsStatus" />
                </div>

                <div class="inform-item">
                    <div>
                        <div class="item-title">运营日报&amp;月报通知</div>
                        <div class="item-desc">每天9:00或月初推送</div>
                    </div>
                    <el-switch v-model="form.dailyMonthlyReport" />
                </div>

                <div class="inform-item">
                    <div>
                        <div class="item-title">供货商商品变更通知</div>
                        <div class="item-desc">商品变更等</div>
                    </div>
                    <el-switch v-model="form.supplierGoodsChange" />
                </div>

                <div class="inform-item">
                    <div>
                        <div class="item-title">核销通知</div>
                        <div class="item-desc">订单已核销请及时确认收货</div>
                    </div>
                    <el-switch v-model="form.verifyNotify" />
                </div>

                <div class="inform-item">
                    <div>
                        <div class="item-title">物流助手</div>
                        <div class="item-desc">开启后向团员同步微信物流助手快递轨迹卡片</div>
                    </div>
                    <el-switch v-model="form.logisticsAssistant" />
                </div>
            </div>

            <div style="margin-top: 20px">
                <el-button type="primary" @click="save">保存</el-button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { dttRequest } from '@/api/dtt/request'
import { loadMockData, saveMockData } from '@/api/dtt/mockStore'

const STORAGE_KEY = 'setting_inform'
const pushFreqOptions = ['不推送', '及时推送', '每5分钟推送1次', '每10分钟推送1次', '每30分钟推送1次', '每60分钟推送1次']

const loadedInform = loadMockData(STORAGE_KEY, {
    newOrder: true,
    supplyGroupNotify: true,
    supplyNotifyFreq: '每30分钟推送1次',
    orderStatus: true,
    logisticsStatus: true,
    dailyMonthlyReport: true,
    supplierGoodsChange: true,
    verifyNotify: true,
    logisticsAssistant: false
})
if (!pushFreqOptions.includes(loadedInform.supplyNotifyFreq)) {
    loadedInform.supplyNotifyFreq = '每30分钟推送1次'
}
const form = reactive(loadedInform)

async function save() {
    await dttRequest({ url: '/setting/inform/save', method: 'post', data: { ...form } }, () => {
        saveMockData(STORAGE_KEY, JSON.parse(JSON.stringify(form)))
        return true
    })
    ElMessage.success('通知设置已保存')
}
</script>

<style scoped lang="scss">
.page-title {
    margin: 0 0 12px;
    font-size: 16px;
    font-weight: 600;
}
.inform-list {
    display: flex;
    flex-direction: column;
}
.inform-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 4px;
    border-bottom: 1px solid #f0f2f5;
    gap: 16px;
}
.item-title {
    font-size: 14px;
    font-weight: 500;
    color: #1f2329;
}
.item-desc {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
}
.inline-ctrl {
    display: flex;
    align-items: center;
    gap: 12px;
}
</style>