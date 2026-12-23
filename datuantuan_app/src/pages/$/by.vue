<template>
    <view>
        <p overHeader slow @close="close" :show="show">
            <v class="rn" slot="body">
                <v class="m7">
                    <v class="rq">
                        <a src="wx/5a46" vClass="lj"></a>
                        <v class="rr">首单无忧</v>
                    </v>
                    <a @tap.native="close" src="wx/b849" vClass="bq"></a>
                </v>
                <scroll-view scrollY class="ro">
                    <v class="rp">
                        <v class="t" v-if="groupServicePromiseInfo.afterSaleService">售后标准</v>
                        <v class="dd" v-if="groupServicePromiseInfo.afterSaleService">
                            <text>{{ groupServicePromiseInfo.afterSaleService }}</text>
                        </v>
                    </v>
                </scroll-view>
            </v>
            <t></t>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import t from '../../e/b4/a/a';
import a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    p: {
        show: [2, false],
        firstOrderPromiseInfo: [
            3,
            {},
            function (r) {
                if (r) {
                    var i = (0, e.k)(r, 'servicePromiseVo') || {};
                    var s = (0, e.k)(i, 'groupServicePromiseInfo') || {};
                    this.s({
                        groupServicePromiseInfo: s
                    });
                }
            }
        ]
    },
    d: {},
    lifetimes: {},
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.rn {
    background-color: #fff;
    height: 50vh;
}
.rn .ro {
    max-height: 592rpx;
}
.rn .ro .rp {
    padding: 32rpx;
}
.rn .ro .rp .t {
    color: #151516;
    font-family: PingFangSC-Medium;
    font-weight: 700;
    line-height: 26rpx;
}
.rn .ro .rp .dd,
.rn .ro .rp .t {
    font-size: 26rpx;
    margin-bottom: 24rpx;
}
.rn .ro .rp .dd {
    color: #58595b;
    font-family: PingFangSC-Regular;
    font-weight: 400;
    line-height: 38rpx;
}
.m7 {
    background: #fff;
    border-radius: 24rpx 24rpx 0 0;
    box-shadow: inset 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.03);
    height: 108rpx;
    justify-content: space-between;
    padding: 36rpx;
    width: 750rpx;
}
.m7,
.m7 .rq {
    display: flex;
}
.m7 .rq {
    align-items: center;
}
.m7 .rq .lj {
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.m7 .rq .rr {
    color: #151516;
    font-family: PingFangSC-Medium;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
}
.m7 .bq {
    height: 48rpx;
    position: relative;
    top: -2rpx;
    width: 48rpx;
}
</style>
