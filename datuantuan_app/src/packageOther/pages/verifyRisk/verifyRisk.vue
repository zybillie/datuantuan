<template>
    <view>
        <r style="display: contents">
            <el hideHome usePlace title=""></el>
            <v class="foo">
                <a src="/static/packageOther/pages/verifyRisk/wx/93e7.png" vClass="fop"></a>
                <v class="foq">出错了~</v>
            </v>
            <c :showClose="false">
                <v class="bpd">
                    <v class="bgt">温馨提示</v>
                    <v class="bgv" v-if="isFakedOrders">
                        因
                        <text class="for">低金额异常订单较多</text>
                        等异常交易行为，您的账号目前已被限制。您可进入快团团电脑端进行退货退款等售后处理，详情可咨询城市经理或联系快团团官方客服。
                    </v>
                    <v class="bgv" v-else-if="isGroupCommanderRisk || isFinanceRisk">
                        因违反
                        <text @tap="handleViewBanRule" class="ll">《快团团禁发商品和信息管理规范》</text>
                        ，您的账号目前已被限制。您可进入快团团电脑端进行退货退款等售后处理，详情可咨询快团团官方客服。
                    </v>
                    <v class="bgv" v-else>
                        系统检测到您的账户
                        <text @tap="handleCopy" class="bgu">{{ userInfo.uin }}</text>
                        存在风险，为不影响正常业务的开展，请您与客服联系解决
                    </v>
                    <v class="fos">
                        <v @tap.native="handleForwardFinance" class="bgw u6" v-if="isFinanceRisk || isFakedOrders">查看资金</v>
                        <v @tap.native="forwardChatDetail" class="bgw">联系客服</v>
                    </v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var r = require('../../c');
var i = require('../../../c');
require('../../../n/bh/a');
(0, e.p)({
    pageProperties: r.bN,
    mixins: [i.hv],
    data: {
        $gray: {
            kttOfficalCustomerServiceUserNo: ''
        },
        userInfo: {
            uin: ''
        },
        isGroupCommanderRisk: false,
        isFinanceRisk: false,
        isFakedOrders: false
    },
    onLoadNoLogin() {
        if (uni.hideHomeButton) {
            uni.hideHomeButton();
        }
        var e = parseInt(this.$query.error_code, 10);
        this.setData({
            isGroupCommanderRisk: 960010 === e,
            isFinanceRisk: 960011 === e,
            isFakedOrders: 960012 === e
        });
    },
    forwardChatDetail() {
        (0, i.es)();
    },
    handleForwardFinance() {
        (0, i.O)({
            url: i.L.finance
        });
    },
    handleCopy() {
        (0, i.P)({
            data: this.userInfo.uin
        });
    }
});
</script>
<style>
.foo {
    padding-top: 156rpx;
}
.fop {
    display: block;
    height: 260rpx;
    margin: auto;
    width: 260rpx;
}
.foq {
    color: #9c9c9c;
    font-size: 26rpx;
}
.bpd,
.foq {
    line-height: 1;
    text-align: center;
}
.bpd {
    background-color: #fff;
    border-radius: 20rpx;
    width: 580rpx;
}
.bpd .bgt {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    padding-top: 48rpx;
}
.bpd .bgu {
    text-decoration: underline;
}
.bpd .bgv {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 24rpx 32rpx 48rpx;
    word-break: break-all;
}
.bpd .ll {
    color: var(--theme-color-green, #07c160);
}
.bpd .for {
    color: #000;
    font-weight: 500;
}
.bpd .fos {
    align-items: center;
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: center;
}
.bpd .bgw {
    background: transparent;
    border-radius: 0;
    color: var(--theme-color-green, #07c160);
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    padding: 40rpx 0 38rpx;
    width: 50%;
}
.bpd .bgw:after {
    content: unset;
}
.bpd .u6 {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    font-weight: 400;
}
</style>
