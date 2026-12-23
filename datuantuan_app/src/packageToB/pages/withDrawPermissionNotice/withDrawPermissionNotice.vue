<template>
    <view>
        <r style="display: contents">
            <el usePlace title="退款权限开通通知"></el>
            <v class="t">
                <v class="gya">
                    <v class="j2">{{ userInfo.nickName }}</v>
                    团长
                </v>
                <v class="abi">您好，您的退款权限已开通，可为团员处理退</v>
            </v>
            <v class="ach">
                <v class="ads" v-for="(item, index) in orderSns" :key="index">
                    <v class="w2">{{ item }}</v>

                    <v @tap.native="copy($event, { sn: item })" class="c-0" :data-sn="item">复制</v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var r = require('../../c');
var s = require('../../../c');
require('../../../n/bh/a');
(0, e.p)({
    enableStore: true,
    pageProperties: r.ev,
    data: {
        orderSns: [],
        userInfo: {}
    },
    onLoad() {
        this.queryOrderSnList();
    },
    queryOrderSnList() {
        this.$baseRequest({
            url: '/api/ktt/safe/refund_apply/list',
            $c: true
        }).then((e) => {
            console.log('res', e);
            var { orderSns: r } = e;
            this.setData({
                orderSns: r
            });
        });
    },
    copy(e) {
        var { sn: r } = (0, s.g)(e);
        (0, s.P)({
            data: r
        });
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.t {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    margin: 32rpx 32rpx 22rpx;
    padding-bottom: 22rpx;
}
.gya {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
}
.j2 {
    max-width: 600rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.abi {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 24rpx;
}
.ach {
    margin: 22rpx 32rpx;
}
.ads {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 36rpx;
}
.c-0 {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 16rpx;
    padding: 6rpx 8rpx;
}
</style>
