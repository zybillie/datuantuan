<template>
    <view>
        <v @tap.native="n4" :class="'br1 ' + (item.aggregateStatus === ORDER_STATUS.CANCEL ? 'ant' : '') + ' ' + (item.displayType === DISPLAY_TYPE.wheel ? 'h_9' : '')">
            <v class="h1y" v-if="item.displayType === DISPLAY_TYPE.localLifeServer && subOrderList.length > 0">
                <v class="left">
                    <j v-if="subOrderList[0].thumbUrl">
                        <g lazyLoad externalClass="fj" mode="aspectFill" :resizeWidth="124" :src="subOrderList[0].thumbUrl"></g>
                    </j>
                    <v class="d0">{{ subOrderList[0].goodsName }}</v>
                </v>
                <v class="gg5" v-if="subOrderList[0].goodsAmountYuan">￥{{ subOrderList[0].goodsAmountYuan }}</v>
            </v>
            <v class="abd" v-else>
                <v :class="'abe ' + (subOrder.cancelStatus === suborderCancelStatus.CANCELLED ? 'ant' : '')" v-for="(subOrder, index) in subOrderList" :key="index">
                    <v class="h__" v-if="item.displayType === DISPLAY_TYPE.wheel">
                        <v class="al8">转盘奖品</v>
                        <v class="al9">{{ subOrder.goodsName }}</v>
                    </v>

                    <v class="d0" v-else-if="subOrder.isGift">
                        <text class="fuh">赠品</text>
                        {{ subOrder.goodsName }}
                    </v>

                    <v class="d0" v-else>
                        {{ subOrder.goodsName }}
                        <text class="goods-name-after" v-if="subOrder.goodsSpecification">({{ subOrder.goodsSpecification }})</text>
                        <text class="goods-name-after" v-if="item.aggregateStatus !== ORDER_STATUS.CANCEL">
                            {{ orderUtil.getGoodsNumberDetail(subOrder, item.aggregateStatus === ORDER_STATUS.CANCEL, SHIPPING_STATUS) }}
                        </text>
                    </v>

                    <v class="h_-" v-if="item.displayType !== DISPLAY_TYPE.wheel || subOrder.goodsAmountYuan">
                        <text class="bn5" v-if="item.displayType !== DISPLAY_TYPE.wheel">+{{ subOrder.goodsNumber }}件{{ subOrder.goodsAmountYuan ? '，' : '' }}</text>
                        <text class="gg5" v-if="subOrder.goodsAmountYuan">¥{{ subOrder.goodsAmountYuan }}</text>
                    </v>
                </v>
            </v>
            <block v-if="!isFold">
                <v class="fl"></v>
                <wz :item="item"></wz>
            </block>
        </v>
        <v @tap.native.stop.prevent="n5" class="vz" v-if="item.displayType !== DISPLAY_TYPE.wheel">
            <v class="dkl">
                <v class="left">
                    <v class="alo">{{ item.payTimeStr }}</v>
                </v>
                <v :class="'right ' + (item.aggregateStatus === ORDER_STATUS.CANCEL ? 'ant' : '')">
                    <v class="abh">共{{ item.subActivityType !== 9 ? item.totalGoodsQuantity : item.validGoodsQuantity }}件</v>
                    <v class="h2l">{{ item.subActivityType !== 9 ? '实收' : '应收' }}¥{{ item.orderAmount }}</v>
                    <g :externalClass="'d ' + (!isFold && 'ccw')" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/c687.png.slim.png"></g>
                </v>
            </v>
            <v class="h37" v-if="item.platformDiscountYuan > 0">含平台补贴{{ item.platformDiscountYuan }}元</v>
        </v>
    </view>
</template>

<script>
import wz from '../../../../cw/a';
import g from '../../../../bz/d';
import j from '../../../../b6/b';
import a from '../../../../bv/e';
var i = require('../../../../../@babel/runtime/w');
var t = require('../../../../../c');
(0, t.p)({
    p: {
        item: [
            3,
            {},
            function (i) {
                if (null == i ? void 0 : i.parentOrderSn) {
                    this.n6();
                }
            }
        ],
        tracking: [3, {}],
        ignoreEmoji: [2, false]
    },
    d: {
        suborderCancelStatus: t.d8,
        DISPLAY_TYPE: t.bG,
        ORDER_STATUS: t.U,
        SHIPPING_STATUS: t.d9,
        isFold: true,
        subOrderList: []
    },
    m: {
        n4() {
            this.t('onTapWrap');
        },
        n5() {
            var { isFold: i, tracking: t = {} } = this;
            if (t && t.foldAmountBtn) {
                this.$click({
                    page_el_sn: t.foldAmountBtn
                });
            }
            this.s({
                isFold: !i
            });
        },
        n6() {
            var { hasGift: s, giftOrderMap: a = {}, subOrderList: r = [] } = this.item;
            var e = s
                ? Object.values(a).map((t) =>
                      i(
                          i({}, t),
                          {},
                          {
                              isGift: true
                          }
                      )
                  )
                : [];
            var d = r.concat(e).map((s) =>
                i(
                    i({}, s),
                    {},
                    {
                        goodsName: (0, t.da)(s.goodsName, this.ignoreEmoji),
                        goodsSpecification: (0, t.da)(s.goodsSpecification, this.ignoreEmoji)
                    }
                )
            );
            (0, t.db)(d, this.subOrderList) ||
                this.s({
                    subOrderList: d
                });
        }
    }
});
</script>
<style></style>
