<template>
    <view>
        <v @tap.native.stop.prevent="Pu" class="aiy">
            <v class="t">{{ fmtMessageItem.info.data.title }}</v>
            <v class="kk">
                <v class="left">
                    <v class="g5" :style="'font-size:' + tools.getAmountFontSize(fmtMessageItem.info.data.coupon.amount) + 'rpx;'">
                        <text class="a4o" :style="'font-size: ' + tools.getSubFontSize(fmtMessageItem.info.data.coupon.amount) + 'rpx;'">¥</text>
                        {{ fmtMessageItem.info.data.coupon.amount }}
                    </v>
                </v>
                <v class="right">
                    <v class="ib4">
                        <block v-if="fmtMessageItem.info.data.coupon.type === EXCLUSIVE_COUPON_TYPE.reduce">
                            满
                            <text class="g5">{{ fmtMessageItem.info.data.coupon.threshold }}</text>
                            元可用
                        </block>
                        <block v-else>无门槛</block>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../../e/bv/e';
var a = require('../../../../../c');
var e = require('../../../../$/gb');
require('../../../../../n/bh/a');
var t = require('../../../../c');
(0, a.p)({
    p: {
        messageItem: [
            3,
            {},
            function (e) {
                if (!(0, a.aE)(e)) {
                    var t = (0, a.k)(e, 'info.data.coupon.amount');
                    var i = (0, a.k)(e, 'info.data.coupon.threshold');
                    var o = a.N.price(t || 0, 100);
                    var c = false;
                    if (('' + o).length > 2) {
                        c = true;
                    }
                    (0, a.c5)(e, 'info.data.coupon.amount', o);
                    (0, a.c5)(e, 'info.data.coupon.threshold', a.N.price(i || 0, 100));
                    this.s({
                        fmtMessageItem: e,
                        isSmall: c
                    });
                }
            }
        ]
    },
    d: {
        EXCLUSIVE_COUPON_TYPE: e.E,
        fmtMessageItem: {},
        isSmall: false
    },
    m: {
        Pu() {
            var { fmtMessageItem: e } = this;
            var i = (0, a.k)(e, 'info.data.clickAction.params.webKey');
            var o = (0, a.k)(e, 'info.data.clickAction.params.search');
            var c = (0, a.k)(e, 'info.data.coupon.type');
            (0, a.O)({
                url: i + '?' + o
            });
            this.$click({
                page_el_sn: t.T.FLOOR_CARD,
                extParams: {
                    card_name: t.C.KTT_CS_SEND_EXCLUSIVE_COUPON_DETAIL_CARD,
                    coupon_type: c
                }
            });
        }
    }
});
</script>
<style>
.aiy {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.aiy .t {
    font-size: 30rpx;
    line-height: 40rpx;
    width: 402rpx;
}
.aiy .kk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e73d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 140rpx;
    margin-top: 12rpx;
    padding: 8rpx;
    position: relative;
    width: 402rpx;
}
.aiy .kk,
.aiy .kk .left {
    align-items: center;
    display: flex;
}
.aiy .kk .left {
    justify-content: center;
    width: 130rpx;
}
.aiy .kk .left .g5 {
    align-items: baseline;
    color: #ff6720;
    display: flex;
    font-family: ktt-number;
    font-size: 62rpx;
}
.aiy .kk .left .g5 .a4o {
    font-size: 34rpx;
    margin-right: 6rpx;
}
.aiy .kk .right {
    display: flex;
    flex-grow: 1;
    justify-content: center;
}
.aiy .kk .right .ib4 {
    color: #6c513c;
    font-size: 28rpx;
    line-height: 40rpx;
    position: absolute;
    top: 26rpx;
}
.aiy .kk .right .ib4 .g5 {
    font-family: ktt-number;
}
</style>
