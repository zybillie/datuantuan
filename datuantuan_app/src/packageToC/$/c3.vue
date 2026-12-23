<template>
    <view>
        <v class="_5">
            <v class="abq">
                <v class="abr">¥</v>
                <v :class="isGroupBuyPriceTag ? 'abt' : 'abs'">{{ groupPriceInYuan || minPrice }}{{ needStartTag ? '起' : '' }}</v>
            </v>
            <v class="_2" v-if="needProvince">
                <text :class="isAndroid ? '_3' : ''">立省¥{{ spare }}{{ needStartTag ? '起' : '' }}</text>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var r = require('../../c');
require('../../n/bh/a');
var { platform: e } = (0, r.b4)();
(0, r.p)({
    p: {
        groupPriceInYuan: [
            0,
            '',
            function (e) {
                if (e) {
                    this.pJ();
                } else {
                    this.s({
                        minPrice: r.N.price(this.minOnSaleGroupPrice, 100)
                    });
                }
            }
        ],
        isGroupBuyPriceTag: [2, true],
        needProvince: [2, true],
        needStartTag: [2, false],
        minOnSaleGroupPrice: [
            1,
            0,
            function (e) {
                var i;
                if (e) {
                    i = r.N.price(e, 100);
                    this.s({
                        groupPriceInYuan: i
                    });
                }
            }
        ],
        skuPriceText: [
            0,
            '',
            function (r) {
                if (r) {
                    this.pJ();
                }
            }
        ],
        parentSpare: [
            1,
            0,
            function (e) {
                if (e) {
                    var { parentSpare: i } = this;
                    var a = r.N.price(i, 100);
                    this.s({
                        spare: a
                    });
                }
            }
        ]
    },
    observers: {},
    d: {
        spare: 0,
        minPrice: 0,
        isAndroid: 'android' === e
    },
    m: {
        pJ() {
            var { skuPriceText: r, groupPriceInYuan: e } = this;
            if (r && e) {
                var i = parseFloat(r) - parseFloat(e) || 0;
                i = parseFloat(i.toFixed(2));
                this.s({
                    spare: i
                });
            }
        },
        handleCheckBuySimple() {},
        handleCheckBuyGroup() {}
    }
});
</script>
<style>
._5 {
    align-content: space-between;
    align-items: center;
    background: transparent;
    color: #ff6722;
    flex-wrap: wrap;
    justify-content: flex-start;
    min-height: auto;
}
._5,
._5 .abq {
    display: flex;
    flex-direction: row;
}
._5 .abq {
    align-items: baseline;
    font-weight: 700;
    line-height: 30rpx;
    margin-right: 8rpx;
}
._5 .abq .abr {
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
    line-height: calc(24rpx * var(--ktt-font-scale, 1));
}
._5 .abq .abr,
._5 .abq .abs {
    font-weight: 700;
    margin-bottom: 8rpx;
}
._5 .abq .abs {
    font-size: 36rpx;
    line-height: 30rpx;
}
._5 .abq .abt {
    font-size: calc(36rpx * var(--ktt-font-scale, 1));
    font-weight: 700;
    line-height: calc(32rpx * var(--ktt-font-scale, 1));
    margin-bottom: 8rpx;
}
._5 ._2 {
    align-items: center;
    border: 1px solid rgba(255, 103, 34, 0.5);
    border-radius: 4rpx;
    color: #ff722c;
    display: inline-flex;
    font-size: 22rpx;
    height: 28rpx;
    justify-content: center;
    margin-bottom: 8rpx;
    padding: 0 4rpx;
}
._5 ._2 ._3 {
    position: relative;
    top: -1px;
}
</style>
