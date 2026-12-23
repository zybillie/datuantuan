<template>
    <view>
        <v class="hca">
            <v class="hcb">
                <v class="alu">
                    <g externalClass="h" :src="activityInfo.ownerInfo && activityInfo.ownerInfo.avatar"></g>
                    <v class="gn">
                        <text class="alw">{{ activityInfo.ownerInfo && activityInfo.ownerInfo.nickname }}</text>
                        <text class="beh">{{ activityInfo.serverTime }}</text>
                    </v>
                </v>
                <text class="d0">{{ item.activityInfo.activityTitle }}</text>
                <text class="ai0">{{ activityInfo.activityFirstText }}</text>
                <g externalClass="fj" mode="widthFix" :src="activityInfo.mainImage || imgUtil.getCDNImgURL('wx/95ed')"></g>
                <v class="agy">
                    <v class="a62">¥</v>
                    <v class="ep" v-if="activityInfo.maxOnSaleNormalPrice != activityInfo.minOnSaleNormalPrice">
                        {{ activityInfo.minOnSaleNormalPrice }}-{{ activityInfo.maxOnSaleNormalPrice }}
                    </v>
                    <v class="ep" v-else>{{ activityInfo.minOnSaleNormalPrice }}</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var i = require('../../../@babel/runtime/w');
var e = require('../../../c');
require('../../../n/bh/a');
var r = require('..');
(0, e.p)({
    p: {
        collectionActivityNo: [
            0,
            '',
            function (i) {
                if (i) {
                    this.aid();
                }
            }
        ]
    },
    d: {
        activityInfo: {}
    },
    lifetimes: {
        ready() {
            this.aid();
        },
        detached() {}
    },
    m: {
        aid: (0, e._)(function () {
            var that = this;
            var a = {};
            if (that.collectionActivityNo) {
                return (0, e.G)(
                    (0, e.o)(
                        function () {
                            return (0, e.f)(
                                (0, e.b)(
                                    i(
                                        i({}, r.a3),
                                        {},
                                        {
                                            data: {
                                                activity_no: that.collectionActivityNo
                                            }
                                        }
                                    )
                                ),
                                function (i) {
                                    a = i;
                                    var r = (0, e.k)(a || {}, 'result') || {};
                                    r.serverTime = e.N.formatTime(r.serverTime / 1000, 'YYYY-MM-dd hh:mm');
                                    r.minOnSaleNormalPrice = e.N.price(r.minOnSaleNormalPrice, 100);
                                    r.maxOnSaleNormalPrice = e.N.price(r.maxOnSaleNormalPrice, 100);
                                    that.s({
                                        activityInfo: r
                                    });
                                    console.log(a);
                                }
                            );
                        },
                        function (i) {
                            console.log(i);
                        }
                    )
                );
            }
        })
    }
});
</script>
<style>
page {
    min-height: 100vh;
}
.hca {
    height: 100%;
    padding-top: 138rpx;
}
.hca,
.hca .hcb {
    background: #fff;
}
.hca .hcb {
    border-radius: 12rpx;
    padding: 50rpx 32rpx 30rpx;
    width: 100%;
}
.hca .hcb .alu {
    align-items: center;
    display: flex;
}
.hca .hcb .alu .h {
    border-radius: 8rpx;
    height: 72rpx;
    width: 72rpx;
}
.hca .hcb .alu .gn {
    margin-left: 12rpx;
}
.hca .hcb .alu .gn .alw {
    color: #151516;
    display: block;
    font-size: 28rpx;
    line-height: 32rpx;
}
.hca .hcb .alu .gn .beh {
    color: #9c9c9c;
    display: block;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 12rpx;
}
.hca .hcb .d0 {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 48rpx;
    margin-top: 26rpx;
}
.hca .hcb .ai0,
.hca .hcb .d0 {
    display: block;
    word-break: break-all;
}
.hca .hcb .ai0 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 12rpx;
}
.hca .hcb .fj {
    border-radius: 8rpx;
    margin-top: 32rpx;
    vertical-align: middle;
    width: 686rpx;
}
.hca .agy {
    color: #ff6722;
    display: flex;
    flex-direction: row;
    margin-top: 24rpx;
}
.hca .agy .ep {
    display: block;
    font-size: 46rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.hca .agy .a62 {
    font-size: 32rpx;
}
</style>
