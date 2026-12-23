<template>
    <view>
        <v class="h6e" v-if="show">
            <v class="dd">{{ toShipRemindCount }}个快递/同城配送订单超72小时未发货</v>
            <v class="right">
                <v @tap.native="XB" class="h6f">
                    <e @onImpr="XD">去发货</e>
                </v>
                <v @tap.native="XC" class="bq"></v>
            </v>
        </v>
    </view>
</template>

<script>
import e from '../../../../e/b1/b';
import __wtu_imp_a from '../../../../e/bv/e';
var a = require('../../../../c');
(0, a.p)({
    p: {
        currentTab: [
            3,
            {},
            function (t, i) {
                if (i.id !== t.id) {
                    this.manualClose72ToShip ||
                        (t.id === a.cE.ALL || t.id === a.cE.TO_SHIP || t.id === a.cE.SHIP
                            ? this.s({
                                  show: true
                              })
                            : this.s({
                                  show: false
                              }));
                }
            }
        ],
        toShipRemindCount: [1, 0],
        trackingData: [3, {}]
    },
    d: {
        show: true,
        manualClose72ToShip: false
    },
    m: {
        XB() {
            var { trackingData: a } = this;
            if (a.deal72Btn) {
                this.$click({
                    page_el_sn: a.deal72Btn
                });
            }
            this.t('onDeal72ToShip');
        },
        XC() {
            var { trackingData: a } = this;
            if (a.close72Btn) {
                this.$click({
                    page_el_sn: a.close72Btn
                });
            }
            this.s({
                show: false,
                manualClose72ToShip: true
            });
            this.t('onCloseToShip');
        },
        XD() {
            var { trackingData: a } = this;
            if (a.deal72Btn) {
                this.$impr({
                    page_el_sn: a.deal72Btn
                });
            }
        }
    }
});
</script>
<style>
.h6e {
    align-items: center;
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    justify-content: space-between;
    padding: 16rpx 32rpx;
}
.h6e:empty {
    background-color: initial;
    display: none;
}
.h6e .dd {
    font-size: 26rpx;
    line-height: 34rpx;
}
.h6e .right {
    align-items: center;
    display: flex;
    flex-shrink: 0;
}
.h6e .right .h6f {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 4rpx;
    color: #fff;
    font-size: 26rpx;
    line-height: 1;
    padding: 10rpx 12rpx;
}
.h6e .right .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8fb4.png.slim.png');
    background-size: contain;
    flex-shrink: 0;
    height: 26rpx;
    margin-left: 24rpx;
    width: 26rpx;
}
</style>
