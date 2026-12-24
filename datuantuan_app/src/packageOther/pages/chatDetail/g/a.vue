<template>
    <view>
        <v class="hvp">
            <v :class="'hvq ' + (showExtendsText ? 'hvu' : '')">
                <v
                    @tap.native.stop.prevent="handleSelect($event, { index })"
                    :class="'fhn ' + (subOrderList.length > 1 ? 'hvt' : '') + ' ' + (showExtendsText ? 'frd' : '')"
                    :data-index="index"
                    v-for="(item, index) in subOrderList"
                    :key="index"
                >
                    <v :class="'vr ' + (item.isChecked ? 'lz' : '')" v-if="subOrderList.length > 1"></v>

                    <v class="dd">
                        <j externalClass="e9" :src="item.thumbUrl"></j>
                        <v :class="'adg ' + (subOrderList.length > 1 ? 'hvr' : '')">
                            <v class="d0">{{ item.goodsName }}</v>
                            <v class="fho">
                                <text class="ep">
                                    <text>¥</text>
                                    {{ item.goodsPrice }}
                                </text>
                                <text class="g5">+{{ item.goodsNumber }}件</text>
                            </v>
                        </v>
                    </v>

                    <v :class="'h9 ' + (index === 0 || (showExtendsText && index === 2) ? 'hvs' : '')" v-if="subOrderList.length > 1"></v>
                </v>
            </v>
            <v @tap.native.stop.prevent="handleOpen" class="hvv" v-if="showExtendsText">展开</v>
            <v @tap.native.stop.prevent="send" class="fhp">
                <v class="btn">发送该订单</v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../c');
require('../../../../n/bh/a');
var r = require('../../../c');
(0, e.p)({
    p: {
        subOrderList: [
            4,
            [],
            function (e) {
                this.formatData(e);
            }
        ],
        parentOrderSn: [0, ''],
        isB: [2, false]
    },
    d: {
        showExtendsText: false
    },
    m: {
        formatData(r) {
            r.forEach((r) => {
                r.goodsPrice = r.goodsPriceExcludeMerchantDiscountYuan || e.N.price(r.goodsPrice, 100);
            });
            this.s({
                subOrderList: r
            });
            if (r.length > 2) {
                this.s({
                    showExtendsText: true
                });
            }
        },
        handleSelect(r) {
            var { index: s } = (0, e.g)(r);
            var { subOrderList: t } = this;
            (0, e.c5)(t[s], 'isChecked', !t[s].isChecked);
            this.s({
                subOrderList: t
            });
        },
        send() {
            var { subOrderList: s, isB: t, parentOrderSn: i } = this;
            var n = [];
            var d = (n = 1 === s.length ? s : s.filter((e) => !!e.isChecked)).filter((e) => !!e.skuId);
            var a = '';
            d.length <= 0 ? (a = '请选择要发送的订单') : d.length > 3 && (a = '一次最多可发送三个商品');
            if (a) {
                (0, e.h)({
                    title: a,
                    icon: 'none'
                });
            } else {
                var h = n.map((e) => e.subOrderSn);
                var o = {
                    methodName: t ? r.C.CS_SEND_ORDER_CARD : r.C.VISITOR_SEND_ORDER_CARD,
                    methodParam: JSON.stringify({
                        parent_order_sn: i,
                        sub_order_sn_list: h
                    }),
                    additionalParams: {
                        parentOrderSn: i,
                        subOrderSnList: h
                    }
                };
                this.t('send', {
                    clickAction: o
                });
            }
        },
        handleOpen() {
            this.s({
                showExtendsText: false
            });
        }
    }
});
</script>
<style>
.hvp {
    background: #fff;
    border-radius: 16rpx;
    margin: 0 auto;
    width: 702rpx;
}
.hvp .hvq .fhn {
    overflow: hidden;
    padding: 32rpx 24rpx 22rpx;
    position: relative;
}
.hvp .hvq .fhn,
.hvp .hvq .fhn .dd {
    align-items: center;
    display: flex;
}
.hvp .hvq .fhn .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bb4a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 24rpx;
    width: 36rpx;
}
.hvp .hvq .fhn .lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/758b.png.slim.png');
}
.hvp .hvq .fhn .e9 {
    border-radius: 4rpx;
    height: 120rpx;
    margin-right: 16rpx;
    position: relative;
    width: 120rpx;
}
.hvp .hvq .fhn .e9::after {
    background: rgba(0, 0, 0, 0.04);
    content: '';
    display: block;
    height: 120rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 120rpx;
}
.hvp .hvq .fhn .e9 image {
    border-radius: 8rpx;
    height: 120rpx;
    width: 120rpx;
}
.hvp .hvq .fhn .adg {
    width: 502rpx;
}
.hvp .hvq .fhn .adg .d0 {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hvp .hvq .fhn .adg .fho {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 18rpx;
}
.hvp .hvq .fhn .adg .fho .ep {
    color: #ff6722;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
}
.hvp .hvq .fhn .adg .fho .ep text {
    font-size: 24rpx;
    line-height: 24rpx;
}
.hvp .hvq .fhn .adg .fho .g5 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.hvp .hvq .fhn .hvr {
    width: 450rpx;
}
.hvp .hvq .h9 {
    background: #fafafa;
    height: 1px;
    left: 84rpx;
    position: absolute;
    top: 0;
    width: 100%;
}
.hvp .hvq .hvs {
    background: #fff;
}
.hvp .hvq .hvt {
    padding: 32rpx 32rpx 32rpx 24rpx;
}
.hvp .hvq .frd:nth-of-type(3) {
    border: none;
}
.hvp .hvu {
    max-height: 372rpx;
    overflow: hidden;
}
.hvp .hvv {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-bottom: 32rpx;
    text-align: center;
}
.hvp .hvv::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: inline-block;
    height: 22rpx;
    margin-left: 4rpx;
    transform: rotate(90deg);
    width: 22rpx;
}
.hvp .fhp {
    border-top: 2rpx solid #fafafa;
    display: flex;
    justify-content: flex-end;
    padding: 22rpx 24rpx;
    width: 100%;
}
.hvp .fhp .btn {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 28rpx;
    width: 172rpx;
}
</style>
