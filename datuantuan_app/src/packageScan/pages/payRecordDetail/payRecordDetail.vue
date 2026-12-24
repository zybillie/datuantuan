<template>
    <view>
        <r style="display: contents">
            <el usePlace title="交易详情"></el>
            <v class="fqa">
                <v class="fqb">
                    <v class="fjl">
                        <v class="fqc">
                            <j externalClass="h" :src="recordDetail.avatar"></j>
                        </v>
                        <v class="fqd">{{ recordDetail.nickName }}</v>
                        <v class="ej5">+{{ recordDetail.orderAmount }}</v>
                    </v>
                    <v class="adq">
                        <v class="dd">
                            <v class="alk">付款备注</v>
                            <v class="all">{{ recordDetail.buyerMemo || '暂无' }}</v>
                        </v>
                        <v class="dd">
                            <v class="alk">付款方</v>
                            <v class="all">{{ recordDetail.nickName }}</v>
                        </v>
                        <v class="dd">
                            <v class="alk">收款码</v>
                            <v class="all">{{ recordDetail.codeName }}</v>
                        </v>
                        <v class="dd">
                            <v class="alk">收款码编号</v>
                            <v class="all">{{ recordDetail.payCode }}</v>
                        </v>
                        <v class="dd">
                            <v class="alk">支付时间</v>
                            <v class="all">{{ recordDetail.payTime }}</v>
                        </v>
                    </v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var r = require('../../$/a5');
var t = require('../../c');
(0, r.p)({
    pageProperties: t.l,
    data: {
        recordDetail: {}
    },
    onSignIn() {
        var { order_sn: e } = this.$query;
        this.orderSn = e;
        this.initData();
    },
    initData() {
        this.$baseRequest(
            e(
                e({}, t.n),
                {},
                {
                    data: {
                        orderSn: this.orderSn
                    }
                }
            )
        ).then((e) => {
            var r;
            if (e && e.result) {
                this.setData({
                    recordDetail: ((r = e.result), (r.payTime = (0, t.a)(r.date, 'YYYY-MM-dd hh:mm')), r)
                });
            }
        });
    }
});
</script>
<style>
.fqa {
    line-height: 1;
}
.fqa .fqb {
    background-color: #fff;
}
.fqa .fqb .fjl {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: column;
    height: 400rpx;
    justify-content: center;
    padding: 80rpx 0;
}
.fqa .fqb .fjl .fqc {
    border-radius: 8rpx;
    margin-bottom: 20rpx;
    overflow: hidden;
}
.fqa .fqb .fjl .fqc,
.fqa .fqb .fjl .fqc .h {
    height: 80rpx;
    width: 80rpx;
}
.fqa .fqb .fjl .fqd {
    color: #151516;
    font-size: 32rpx;
    line-height: 40rpx;
}
.fqa .fqb .fjl .ej5 {
    color: #151516;
    font-size: 64rpx;
    margin-top: 36rpx;
}
.fqa .fqb .adq {
    font-size: 28rpx;
    line-height: 36rpx;
    padding: 40rpx 32rpx;
}
.fqa .fqb .adq .dd {
    display: flex;
    margin-bottom: 24rpx;
}
.fqa .fqb .adq .dd:last-child {
    margin-bottom: 0;
}
.fqa .fqb .adq .dd .alk {
    color: #58595b;
    flex-shrink: 0;
    margin-right: 20rpx;
    width: 160rpx;
}
.fqa .fqb .adq .dd .all {
    color: #151517;
}
</style>
