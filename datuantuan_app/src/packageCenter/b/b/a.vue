<template>
    <view>
        <v class="cs_">
            <v class="j2">温馨提示</v>
            <v class="gk">
                <v class="dd">
                    <v class="ky">1.</v>
                    <v class="by0">
                        技术服务费全网最低，仅千分之六（特殊场景可能有调整，具体以执行费率为准），而且您还可享受快团团提供的技术服务费返还奖励，
                        <v @tap.native="agB" class="a42">点击查看</v>
                        返还奖励详情
                    </v>
                </v>
                <v class="dd">
                    <v class="ky">2.</v>
                    <v class="by0">微信零钱提现0手续费，每天限额{{ withdrawLimitAmount || 3000 }}，到账时间以微信支付处理时间为准</v>
                </v>
                <v class="dd">
                    <v class="ky">3.</v>
                    <v class="by0">银行卡极速到账期间{{ limitAmountYuan ? '，零钱累计额度' + limitAmountYuan : '' }}，为了保障您的账户资金安全，建议使用银行卡提现</v>
                </v>
                <v class="dd">
                    <v class="ky">4.</v>
                    <v class="by0">
                        <v>银行卡提现全面升级资金风控系统</v>
                        <v class="ct1">
                            <v class="ly"></v>
                            <v class="ct2">账号安全情况下，提现可以免手机验证</v>
                        </v>
                        <v class="ct1">
                            <v class="ly"></v>
                            <v class="ct2">如果检测到账户有风险，提现需验证手机号，账户资金安全更有保证</v>
                        </v>
                    </v>
                </v>
                <v class="dd">
                    <v class="ky">5.</v>
                    <v class="by0">{{ withdrawGuide5Text }}</v>
                </v>
                <v class="dd">
                    <v class="ky">6.</v>
                    <v class="by0">
                        <v>提现手机号为银行卡预留手机号，解绑手机号为实名认证手机号(若主体为企业则为管理员手机号)</v>
                        <v class="ct1">
                            <v class="ly"></v>
                            <v class="ct2">若提现手机号变更，则需解绑银行卡后重新绑卡</v>
                        </v>
                        <v class="ct1">
                            <v class="ly"></v>
                            <v class="ct2">
                                若实名认证手机号变更，则需提交
                                <button @tap="agC" class="ct3" v-if="isAuditPass">变更手机号</button>
                                <block v-else>变更手机号</block>
                                ，若原手机号已失效，则
                                <button @tap="openContact" class="ct3">联系客服</button>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="dd">
                    <v class="ky">7.</v>
                    <v class="by0">
                        手续费补贴，大额提现申请，认证和绑定对公帐号等有疑问可
                        <button @tap="openContact" class="ct3">联系客服</button>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var t = require('../../../c');
(0, t.p)({
    p: {
        withdrawLimitAmount: [0, ''],
        limitAmountYuan: [0, ''],
        withdrawGuide5Text: [0, ''],
        isAuditPass: [2, false]
    },
    d: {},
    m: {
        openContact() {
            (0, t.es)();
        },
        agB() {
            (0, t.T)({
                pageName: 'ktt_free_charge'
            });
        },
        agC() {
            (0, t.O)({
                url: t.L.modifyMallMobile
            });
        }
    }
});
</script>
<style>
.cs_ {
    background: #fff;
    margin: 24rpx 0 0;
    width: 100%;
}
.cs_ .j2 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    padding-left: 32rpx;
}
.cs_ .gk {
    padding: 16rpx 32rpx 32rpx;
}
.cs_ .gk .dd {
    align-items: flex-start;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 42rpx;
    margin-top: 24rpx;
}
.cs_ .gk .dd .ky {
    width: 50rpx;
}
.cs_ .gk .dd .by0 {
    width: 636rpx;
}
.cs_ .gk .dd .by0 .a42 {
    color: var(--theme-color-green, #07c160);
    display: inline-block;
}
.cs_ .gk .dd .by0 .ct1 {
    align-items: flex-start;
    display: flex;
    justify-content: space-between;
    margin-top: 16rpx;
}
.cs_ .gk .dd .by0 .ct1 .ly {
    background: #ccc;
    border-radius: 50%;
    height: 8rpx;
    margin-top: 18rpx;
    width: 8rpx;
}
.cs_ .gk .dd .by0 .ct1 .ct2 {
    width: 608rpx;
}
.cs_ .gk .dd .by0 .ct3 {
    align-items: center;
    background-color: #fff;
    border: none;
    color: var(--theme-color-green, #07c160);
    display: inline-flex;
    font-size: 30rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 42rpx;
    margin-left: 0;
    padding: 0;
}
.cs_ .gk .dd .by0 .ct3::after {
    display: none;
}
</style>
