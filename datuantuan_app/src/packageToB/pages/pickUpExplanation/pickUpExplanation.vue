<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <v class="gus" v-if="introduce">
                <v class="t">“上门取件”是一种寄件方式，预约后快递员将上门来取退货包裹</v>
                <v class="cr-">
                    <v class="gut">
                        <v class="guu a6a"></v>
                        <v class="csb">预约寄件</v>
                    </v>
                    <v class="ht">点击按钮“立即寄回”，核对取件地址、填写快递员上门取件时间后，提交预约</v>
                    <v class="ckh guw"></v>
                </v>
                <v class="cr-">
                    <v class="gut">
                        <v class="guu epg"></v>
                        <v class="csb">快递员上门取件</v>
                    </v>
                    <v class="ht">点击按钮“立即寄回”，核对取件地址、填写快递员上门取件时间后，提交预约</v>
                    <v class="ckh gux"></v>
                </v>
                <v class="cr-">
                    <v class="gut">
                        <v class="guu guv"></v>
                        <v class="csb">支付运费</v>
                    </v>
                    <v class="ht">快递员确认重量后将把运费金额放回到小程序上，您需支付本次退货运费</v>
                    <v class="ckh guy"></v>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var r = require('../../$/a5');
var t = require('../../c');
(0, r.p)({
    pageProperties: t.dz,
    data: {
        title: '上门取件介绍',
        introduce: false
    },
    onLoad() {
        var { type: r } = this.$query;
        var t = parseInt(r);
        if (1 === t) {
            (0, e.eA)(e.a6.KTT_EXPRESS_PROTOCOL);
            this.registerBack();
        } else {
            if (2 === t) {
                (0, e.eA)(e.a6.KTT_EXPRESS_BAN_NOTE), this.registerBack();
            } else {
                this.setData({
                    introduce: true
                });
            }
        }
    },
    registerBack() {
        this.$addNextShowCallback(() => {
            (0, e.dy)();
        });
    }
});
</script>
<style>
.gus {
    background-color: #fff;
}
.gus .t {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 48rpx;
    margin-bottom: 26rpx;
    padding: 20rpx 32rpx;
}
.gus .cr- {
    margin-bottom: 48rpx;
    padding: 0 32rpx;
}
.gus .cr- .gut {
    align-items: center;
    display: flex;
    margin-bottom: 20rpx;
}
.gus .cr- .gut .guu {
    background-repeat: no-repeat;
    background-size: cover;
    height: 42rpx;
    margin-right: 12rpx;
    width: 32rpx;
}
.gus .cr- .gut .guu.a6a {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8f0d.png.slim.png');
}
.gus .cr- .gut .guu.epg {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0e88.png.slim.png');
}
.gus .cr- .gut .guu.guv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/25c8.png.slim.png');
}
.gus .cr- .gut .csb {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.gus .cr- .ht {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-bottom: 32rpx;
}
.gus .cr- .ckh {
    background-repeat: no-repeat;
    background-size: cover;
    width: 100%;
}
.gus .cr- .ckh.guw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9a44.png.slim.png');
    height: 406rpx;
}
.gus .cr- .ckh.gux {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3f28.png.slim.png');
    height: 306rpx;
}
.gus .cr- .ckh.guy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9592.png.slim.png');
    height: 254rpx;
}
</style>
