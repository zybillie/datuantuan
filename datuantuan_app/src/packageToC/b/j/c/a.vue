<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsImg" v-if="false">
            <v class="sk">
                <j>
                    <g externalClass="o8" mode="aspectFill" :src="subOrder.thumbUrl || DEFAULT_GOODS_IMG"></g>
                </j>
                <v class="ft8" v-if="subOrder.cancelStatus"></v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="chatBtn" v-if="false">
            <v @tap.native.stop.prevent="callCaptain" class="e5" v-if="showCall">
                <v :class="'ak- ' + (true ? 'h8t' : '')" v-if="showCallHint">
                    点击可联系团长
                    <v @tap.native.stop.prevent="closeCallHint" class="ala"></v>
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="gift-order" v-if="false">
            <v class="fub">
                <v :class="'fud ' + (giftOrderMap[subOrder.subOrderSn].crudeStatus === GIFT_ORDER_STATUS.FAIL ? 'fuc' : '')" v-if="giftOrderMap[subOrder.subOrderSn].thumbUrl">
                    <j>
                        <g externalClass="fue" mode="aspectFill" :src="giftOrderMap[subOrder.subOrderSn].thumbUrl"></g>
                    </j>
                </v>
                <v :class="'fuf ' + (giftOrderMap[subOrder.subOrderSn].crudeStatus === GIFT_ORDER_STATUS.FAIL ? 'fuc' : '')">
                    <v class="fug">
                        <text class="fuh">赠品</text>
                        {{ giftOrder.goodsName }}
                    </v>
                    <v class="fui">共{{ giftOrderMap[subOrder.subOrderSn].goodsNumber }}件</v>
                </v>
                <v class="fuj">
                    <text v-if="giftOrderMap[subOrder.subOrderSn].crudeStatus === GIFT_ORDER_STATUS.FAIL">赠品发放失败</text>
                </v>
            </v>
        </block>
        <v class="cjf aiy">
            <v class="h1s" v-if="orderInfo.displayType === DISPLAY_TYPE.localLifeServer">
                <block v-if="orderInfo.activityNo">
                    <v @tap.native.stop.prevent="q4" class="left">
                        <j externalClass="h" :src="orderInfo.ownerAvatar"></j>
                        <v class="ahj">
                            <v class="g4">{{ orderInfo.ownerNickName }}</v>
                        </v>
                    </v>
                    <v class="right">
                        <!-- parse <template is="chatBtn" :data="{showCall:showCall,showCallHint:showCallHint,rightSide:true}"></template> -->
                        <block name="chatBtn">
                            <v @tap.native.stop.prevent="callCaptain" class="e5" v-if="showCall">
                                <v :class="'ak- ' + (true ? 'h8t' : '')" v-if="showCallHint">
                                    点击可联系团长
                                    <v @tap.native.stop.prevent="closeCallHint" class="ala"></v>
                                </v>
                            </v>
                        </block>
                    </v>
                </block>
            </v>
            <v class="h8u" v-else>
                <v class="ft3">
                    <v @tap.native.stop.prevent="q4" class="left" v-if="orderInfo.activityNo">
                        <g externalClass="tj" :src="orderInfo.ownerAvatar"></g>
                        <text class="aki">{{ orderInfo.ownerNickName }}</text>
                        <!-- parse <template is="chatBtn" :data="{showCall:showCall,showCallHint:showCallHint}"></template> -->
                        <block name="chatBtn" v-if="false">
                            <v @tap.native.stop.prevent="callCaptain" class="e5" v-if="showCall">
                                <v :class="'ak- ' + (true ? 'h8t' : '')" v-if="showCallHint">
                                    点击可联系团长
                                    <v @tap.native.stop.prevent="closeCallHint" class="ala"></v>
                                </v>
                            </v>
                        </block>
                    </v>
                    <v @tap.native="goToActivity" class="right" v-if="orderInfo.activityNo && orderInfo.displayType !== DISPLAY_TYPE.wheel">
                        <v class="cln" v-if="orderInfo.displayType === DISPLAY_TYPE.mall">{{ orderInfo.ownerNickName }}的小店</v>
                        <v class="cln" v-else>{{ fmtOrderInfo.activityTitle }}</v>
                        <v class="ft5"></v>
                    </v>
                </v>
                <v @tap.native="handleFansCard" class="h8v" v-if="hasFansCard">
                    <g externalClass="h8w" src="https://promotion.pddpic.com/promo/ktt/wx/bc47.png.slim.png"></g>
                    <v class="cck">扫码添加团长</v>
                    <v class="ft5"></v>
                </v>
            </v>
            <v @tap.native.stop.prevent="goToActivity" class="ft6">
                <v class="ft7" v-for="(subOrder, index) in orderInfo.subOrderList" :key="index">
                    <v class="al-" v-if="orderInfo.displayType === DISPLAY_TYPE.localLifeServer">
                        <!-- parse <template is="goodsImg" :data="{subOrder:subOrder}"></template> -->
                        <block name="goodsImg">
                            <v class="sk">
                                <j>
                                    <g externalClass="o8" mode="aspectFill" :src="subOrder.thumbUrl || DEFAULT_GOODS_IMG"></g>
                                </j>
                                <v class="ft8" v-if="subOrder.cancelStatus"></v>
                            </v>
                        </block>
                        <v :class="'anh ' + (subOrder.cancelStatus ? 'ant' : '')">
                            <v class="bnk">
                                <v class="ayt" v-if="orderInfo.subActivityType === SUB_ACTIVITY_TYPE.LOCAL_LIFE">兑换券</v>
                                <text class="d0">{{ subOrder.goodsName }}</text>
                            </v>
                            <v class="ep">
                                <text>￥</text>
                                {{ subOrder.goodsAmountStr }}
                            </v>
                        </v>
                    </v>

                    <block v-else>
                        <v class="abe">
                            <!-- parse <template is="goodsImg" :data="{subOrder:subOrder}"></template> -->
                            <block name="goodsImg" v-if="false">
                                <v class="sk">
                                    <j>
                                        <g externalClass="o8" mode="aspectFill" :src="subOrder.thumbUrl || DEFAULT_GOODS_IMG"></g>
                                    </j>
                                    <v class="ft8" v-if="subOrder.cancelStatus"></v>
                                </v>
                            </block>
                            <v :class="'anh ' + (subOrder.cancelStatus ? 'ant' : '')">
                                <v class="bnk">
                                    <v class="bnl" v-if="subOrder.hasTierPrice"></v>
                                    <v class="ayt" v-if="orderInfo.subActivityType === SUB_ACTIVITY_TYPE.LOCAL_LIFE">兑换券</v>
                                    <text class="d0">{{ subOrder.goodsName }}</text>
                                </v>
                                <v class="bsr" v-if="subOrder.goodsSpecification.length">{{ subOrder.goodsSpecification || '' }}</v>
                                <v class="bn5">
                                    共{{ subOrder.goodsNumber }}件
                                    <v class="ft-" v-if="orderUtils.getGoodsNumberDetail(subOrder, orderInfo.aggregateStatus === ORDER_STATUS.CANCEL, SHIPPING_STATUS)">
                                        {{ orderUtils.getGoodsNumberDetail(subOrder, orderInfo.aggregateStatus === ORDER_STATUS.CANCEL, SHIPPING_STATUS) }}
                                    </v>
                                </v>
                                <v class="ep">
                                    <text>￥</text>
                                    {{ subOrder.goodsAmountStr }}
                                </v>
                            </v>
                        </v>
                        <v class="fua" v-if="giftOrderMap[subOrder.subOrderSn]">
                            <!-- parse <template is="gift-order" :data="giftOrder:giftOrderMap[subOrder.subOrderSn]"></template> -->
                            <block name="gift-order">
                                <v class="fub">
                                    <v
                                        :class="'fud ' + (giftOrderMap[subOrder.subOrderSn].crudeStatus === GIFT_ORDER_STATUS.FAIL ? 'fuc' : '')"
                                        v-if="giftOrderMap[subOrder.subOrderSn].thumbUrl"
                                    >
                                        <j>
                                            <g externalClass="fue" mode="aspectFill" :src="giftOrderMap[subOrder.subOrderSn].thumbUrl"></g>
                                        </j>
                                    </v>
                                    <v :class="'fuf ' + (giftOrderMap[subOrder.subOrderSn].crudeStatus === GIFT_ORDER_STATUS.FAIL ? 'fuc' : '')">
                                        <v class="fug">
                                            <text class="fuh">赠品</text>
                                            {{ giftOrder.goodsName }}
                                        </v>
                                        <v class="fui">共{{ giftOrderMap[subOrder.subOrderSn].goodsNumber }}件</v>
                                    </v>
                                    <v class="fuj">
                                        <text v-if="giftOrderMap[subOrder.subOrderSn].crudeStatus === GIFT_ORDER_STATUS.FAIL">赠品发放失败</text>
                                    </v>
                                </v>
                            </block>
                        </v>
                    </block>
                </v>
            </v>
            <v :class="'fuk ' + (orderInfo.aggregateStatus === ORDER_STATUS.CANCEL && 'ant')">
                <v class="bz6" v-if="orderInfo.subActivityType !== SUB_ACTIVITY_TYPE.ACG_GOODS">
                    <v class="dl">商品金额</v>
                    <text class="g5">￥{{ orderInfo.goodsAmountStr }}</text>
                </v>
                <v class="bz6 an0" v-if="orderInfo.subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS && acgCancelAmount">
                    <v class="dl">已取消商品金额</v>
                    <text class="g5">-{{ totalCancelNumber }}件，￥{{ acgCancelAmount }}</text>
                </v>
                <v class="bz6 f14" v-if="shippingAmountStr > 0">
                    <v class="dl">运费</v>
                    <text class="g5">￥{{ shippingAmountStr }}</text>
                </v>
                <v class="bz6 f14" v-if="serviceAmountStr > 0">
                    <v class="dl">运费</v>
                    <text class="g5">￥{{ serviceAmountStr }}</text>
                </v>
                <v class="bz6 an2" v-if="merchantFirstOrderDiscountStr > 0">
                    <v class="dl">
                        <v class="any an3"></v>
                        新人立减
                    </v>
                    <text class="g5">-￥{{ merchantFirstOrderDiscountStr }}</text>
                </v>
                <v class="bz6 an2" v-if="merchantAssistOrderDiscountStr > 0">
                    <v class="dl">
                        <v class="any an3"></v>
                        助力优惠
                    </v>
                    <text class="g5">-￥{{ merchantAssistOrderDiscountStr }}</text>
                </v>
                <v class="bz6 an2" v-if="merchantNoThresholdCouponStr > 0">
                    <v class="dl">
                        <v class="anz an3"></v>
                        无门槛券
                    </v>
                    <text class="g5">-￥{{ merchantNoThresholdCouponStr }}</text>
                </v>
                <v class="bz6 an2" v-if="merchantGoodsCouponStr > 0">
                    <v class="dl">
                        <v class="anz an3"></v>
                        无门槛券
                    </v>
                    <text class="g5">-￥{{ merchantGoodsCouponStr }}</text>
                </v>
                <v class="bz6 an2" v-if="merchantFullReductionCouponStr > 0">
                    <v class="dl">
                        <v class="anz an3"></v>
                        满减券
                    </v>
                    <text class="g5">-￥{{ merchantFullReductionCouponStr }}</text>
                </v>
                <v class="bz6 an2" v-if="merchantFullReductionDiscountStr > 0">
                    <v class="dl">
                        <v class="anu an3"></v>
                        满减优惠
                    </v>
                    <text class="g5">-￥{{ merchantFullReductionDiscountStr }}</text>
                </v>
                <v class="bz6 an2" v-if="merchantMultiDiscountStr > 0">
                    <v class="dl">
                        <v class="anv an3"></v>
                        多件多折
                    </v>
                    <text class="g5">-￥{{ merchantMultiDiscountStr }}</text>
                </v>
                <v class="bz6 an2" v-if="merchantMemberDiscountStr > 0">
                    <v class="dl">
                        <v class="anw an3"></v>
                        会员折扣
                    </v>
                    <text class="g5">-￥{{ merchantMemberDiscountStr }}</text>
                </v>
                <v class="bz6 an2" v-if="platformDiscountAmountStr > 0">
                    <v class="dl">
                        <v class="anx an3"></v>
                        红包优惠
                    </v>
                    <text class="g5">-￥{{ platformDiscountAmountStr }}</text>
                </v>
            </v>
            <v :class="'dlw ' + (orderInfo.aggregateStatus === ORDER_STATUS.CANCEL && 'ant')">
                <text class="vz">共{{ orderInfo.subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS ? orderInfo.validGoodsQuantity : orderInfo.goodsNumber }}件</text>
                <text class="h8x" v-if="orderInfo.discountAmount">
                    ，总优惠
                    <text class="h8y">￥{{ discountAmountStr }}</text>
                </text>
                <text class="j2">
                    <block v-if="orderInfo.subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS">应付:</block>
                    <block v-else>实际支付:</block>
                </text>
                <text class="al2">
                    <text class="ful">￥</text>
                    {{ orderInfo.orderAmountStr }}
                </text>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import g from '../../../../e/bz/d';
import __wtu_imp_a from '../../../../e/bv/e';
var r = require('../../../../c');
require('../../../../n/bh/a');
var t = (t) => r.N.price(t, 100);
var e = function (r) {
    if (void 0 === r) {
        r = {};
    }
    return Object.values(r).reduce((r, t) => ((r[t.hostSubOrderSn] = t), r), {});
};
(0, r.p)({
    p: {
        orderInfo: [3, {}],
        showCall: [2, true],
        showCallHint: Boolean,
        hasFansCard: Boolean
    },
    d: {
        CUSTOM_TYPE: r.bF,
        DISPLAY_TYPE: r.bG,
        ORDER_STATUS: r.U,
        SHIPPING_STATUS: r.d9,
        SUB_ACTIVITY_TYPE: r.S,
        GIFT_ORDER_STATUS: {},
        DEFAULT_GOODS_IMG: (0, r.ed)(),
        giftOrderMap: {},
        acgCancelAmountStr: ''
    },
    lifetimes: {
        ready() {
            this.QA();
        }
    },
    m: {
        Qm() {
            var { orderInfo: r } = this;
            return r.parentOrderSn;
        },
        callCaptain() {
            this.t('callCaptain');
        },
        closeCallHint() {
            this.t('closeCallHint');
        },
        q4() {
            var { orderInfo: t = {} } = this;
            var { ownerUserNo: e } = t;
            this.$click({
                page_el_sn: 9515300
            });
            (0, r.O)({
                url: r.L.captain,
                params: {
                    user_no: e
                }
            });
        },
        goToActivity() {
            var t;
            var e;
            var { orderInfo: o = {} } = this;
            var { activityNo: n, displayType: a, ownerUserNo: i } = o;
            if (n) {
                if ('ktt_orderdetail' === ((0, r.k)(this, '$currentPage.pageProperties.page_name') || '')) {
                    this.i({
                        _x_rec_universal_src: '8'
                    });
                }
                if (a !== r.bG.localLifeServer) {
                    (0, r.bK)(n, {
                        ownerUserNo: i,
                        displayType: a
                    });
                } else {
                    if (i && (null === (e = null === (t = o.subOrderList) || void 0 === t ? void 0 : t[0]) || void 0 === e ? void 0 : e.goodsId)) {
                        (0, r.O)({
                            url: r.L.localLivingActivity,
                            params: {
                                owner_user_no: i,
                                goods_id: o.subOrderList[0].goodsId
                            }
                        });
                    }
                }
            }
        },
        QA() {
            var { orderInfo: r } = this;
            var { subOrderList: o = [] } = r;
            var n = 0;
            var a = 0;
            o.forEach((r) => {
                var { alreadyCancelNumber: t, goodsPrice: e } = r;
                if (t) {
                    n += t * e;
                    a += t;
                }
            });
            var i = t(n);
            this.s({
                giftOrderMap: e(r.giftOrderMap || {}),
                discountAmountStr: t(r.discountAmount),
                shippingAmountStr: t(r.shippingAmount),
                serviceAmountStr: t(r.serviceAmount),
                merchantGoodsCouponStr: t(r.merchantGoodsCoupon),
                merchantMemberDiscountStr: t(r.merchantMemberDiscount),
                platformDiscountAmountStr: t(r.platformDiscountAmount),
                merchantFirstOrderDiscountStr: t(r.merchantFirstOrderDiscount),
                merchantAssistOrderDiscountStr: t(r.merchantAssistOrderDiscount),
                merchantNoThresholdCouponStr: t(r.merchantNoThresholdCoupon),
                merchantMultiDiscountStr: t(r.merchantMultiDiscount),
                merchantFullReductionDiscountStr: t(r.merchantFullReductionDiscount),
                merchantFullReductionCouponStr: t(r.merchantFullReductionCoupon),
                acgCancelAmount: Number(i),
                totalCancelNumber: a
            });
        },
        handleFansCard() {
            this.t('handleFansCard');
        }
    }
});
</script>
<style>
.sk {
    border-radius: 8rpx;
    flex-basis: 132rpx;
    flex-grow: 0;
    flex-shrink: 0;
    height: 132rpx;
    overflow: hidden;
    position: relative;
    width: 132rpx;
}
.sk .o8 {
    height: 100%;
    width: 100%;
}
.sk .ft8 {
    background-color: hsla(0, 0%, 100%, 0.5);
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.e5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e44e.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    flex-shrink: 0;
    height: 44rpx;
    position: relative;
    width: 44rpx;
}
.e5 .ak- {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.8);
    border-radius: 6rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    line-height: 24rpx;
    padding: 8rpx;
    position: absolute;
    right: -80rpx;
    top: -16rpx;
    transform: translateY(-100%);
    white-space: nowrap;
}
.e5 .ak-::after {
    border: 6rpx solid transparent;
    border-top-color: rgba(0, 0, 0, 0.8);
    content: '';
    display: block;
    height: 0;
    position: absolute;
    right: 102rpx;
    top: 100%;
    transform: translateX(50%);
    width: 0;
}
.e5 .ak- .ala {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/58f8.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 24rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.e5 .ak-.h8t {
    right: -24rpx;
}
.e5 .ak-.h8t::after {
    border: 6rpx solid transparent;
    border-top-color: rgba(0, 0, 0, 0.8);
    content: '';
    display: block;
    height: 0;
    position: absolute;
    right: 44rpx;
    top: 100%;
    transform: translateX(50%);
    width: 0;
}
.ayt {
    background-color: rgba(255, 103, 34, 0.1);
    border-radius: 4rpx;
    color: #ff6722;
    display: inline-block;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-right: 8rpx;
    text-align: center;
    vertical-align: initial;
    width: 88rpx;
}
.cjf {
    background-color: #fff;
}
.cjf .h1s {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 24rpx 32rpx;
}
.cjf .h1s,
.cjf .h1s .left {
    align-items: center;
    display: flex;
}
.cjf .h1s .left {
    overflow: hidden;
}
.cjf .h1s .left .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 48rpx;
    overflow: hidden;
    width: 48rpx;
}
.cjf .h1s .left .ahj {
    align-items: center;
    display: flex;
    margin-left: 8rpx;
    min-width: 0;
}
.cjf .h1s .left .ahj .g4 {
    color: #151516;
    font-size: 28rpx;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.cjf .h1s .right {
    align-items: center;
    display: flex;
}
.cjf .h1s .right .e5 {
    margin-left: 10rpx;
}
.cjf .h8u {
    border-bottom: 1px solid #f5f5f5;
    padding: 22rpx 0;
}
.cjf .h8u .h8v {
    align-items: center;
    background: #f7f7f7;
    border-radius: 8rpx;
    display: flex;
    height: 64rpx;
    margin: 16rpx auto 0;
    padding: 0 16rpx;
    width: 686rpx;
}
.cjf .h8u .h8v .h8w {
    height: 32rpx;
    width: 32rpx;
}
.cjf .h8u .h8v .cck {
    color: #58595b;
    flex-grow: 1;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.cjf .ft5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4249.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 6rpx;
    width: 18rpx;
}
.cjf .ft3 {
    font-size: 28rpx;
    justify-content: space-between;
    line-height: 48rpx;
    margin: 0 auto;
    width: 686rpx;
}
.cjf .ft3,
.cjf .ft3 .left {
    align-items: center;
    display: flex;
}
.cjf .ft3 .left .tj {
    border-radius: 4rpx;
    height: 48rpx;
    margin-right: 8rpx;
    position: relative;
    width: 48rpx;
}
.cjf .ft3 .left .tj::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.cjf .ft3 .left .aki {
    color: #151516;
    margin-right: 14rpx;
    max-width: 252rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.cjf .ft3 .right {
    align-items: center;
    display: flex;
}
.cjf .ft3 .right .cln {
    max-width: 252rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.cjf .ft6 {
    padding: 30rpx 32rpx 36rpx;
}
.cjf .ft6 .al- {
    align-items: flex-start;
    display: flex;
}
.cjf .ft6 .al- .sk {
    border-radius: 8rpx;
    flex-basis: 148rpx;
    height: 148rpx;
    margin-right: 12rpx;
    width: 148rpx;
}
.cjf .ft6 .al- .anh {
    flex-grow: 1;
    position: relative;
}
.cjf .ft6 .al- .anh .bnk {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 336rpx;
    word-break: break-all;
}
.cjf .ft6 .al- .anh .bnk .d0 {
    font-size: 28rpx;
    line-height: 36rpx;
}
.cjf .ft6 .al- .anh .ep {
    color: #151516;
    font-size: 28rpx;
    line-height: 28rpx;
    position: absolute;
    right: 0;
    top: 4rpx;
}
.cjf .ft6 .ft7 .abe {
    align-items: flex-start;
    display: flex;
    min-height: 132rpx;
}
.cjf .ft6 .ft7 .sk {
    margin-right: 16rpx;
}
.cjf .ft6 .ft7 .anh {
    flex-grow: 1;
    position: relative;
    word-break: break-all;
}
.cjf .ft6 .ft7 .anh .bnk {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    margin-bottom: 12rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 336rpx;
    word-break: break-all;
}
.cjf .ft6 .ft7 .anh .bnk .bnl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ffeb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 88rpx 32rpx;
    display: inline-block;
    height: 40rpx;
    margin-right: 8rpx;
    vertical-align: bottom;
    width: 88rpx;
}
.cjf .ft6 .ft7 .anh .bnk .d0 {
    font-size: 28rpx;
    line-height: 36rpx;
}
.cjf .ft6 .ft7 .anh .bsr {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-bottom: 12rpx;
}
.cjf .ft6 .ft7 .anh .bn5 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
}
.cjf .ft6 .ft7 .anh .bn5 .ft- {
    display: inline;
}
.cjf .ft6 .ft7 .anh .ep {
    color: #151516;
    font-size: 28rpx;
    line-height: 28rpx;
    position: absolute;
    right: 0;
    top: 4rpx;
}
.cjf .ft6 .ft7:not(:last-of-type) {
    margin-bottom: 26rpx;
}
.cjf .ft6 .ft7 .fua {
    line-height: 1;
    margin-left: 148rpx;
    margin-top: 24rpx;
}
.cjf .ft6 .ft7 .fua .fub {
    display: flex;
}
.cjf .ft6 .ft7 .fua .fub .fuc {
    opacity: 0.4;
}
.cjf .ft6 .ft7 .fua .fub .fud {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 68rpx;
    margin-right: 12rpx;
    overflow: hidden;
    width: 68rpx;
}
.cjf .ft6 .ft7 .fua .fub .fud .fue {
    height: 68rpx;
    width: 68rpx;
}
.cjf .ft6 .ft7 .fua .fub .fuf {
    color: #58595b;
    flex: 1;
    font-size: 24rpx;
}
.cjf .ft6 .ft7 .fua .fub .fuf .fug {
    font-size: 26rpx;
    line-height: 36rpx;
    max-height: 72rpx;
    overflow: hidden;
}
.cjf .ft6 .ft7 .fua .fub .fuf .fug .fuh {
    background: rgba(255, 103, 34, 0.14);
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 24rpx;
    line-height: 28rpx;
    padding: 0 4rpx;
}
.cjf .ft6 .ft7 .fua .fub .fuf .fui {
    margin-top: 8rpx;
}
.cjf .ft6 .ft7 .fua .fub .fuj {
    color: #151516;
    font-size: 24rpx;
    line-height: 36rpx;
    margin-left: 4rpx;
}
.cjf .fuk {
    padding: 0 32rpx 34rpx;
}
.cjf .fuk .bz6 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    font-weight: 400;
    justify-content: space-between;
    line-height: 28rpx;
}
.cjf .fuk .bz6:not(:last-of-type) {
    margin-bottom: 20rpx;
}
.cjf .fuk .bz6.an0 .dl,
.cjf .fuk .bz6.an0 .g5 {
    color: #ff6722;
}
.cjf .fuk .bz6 .dl {
    align-items: center;
    display: flex;
    line-height: 1;
}
.cjf .fuk .bz6 .dl > .an3 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    background-size: 36rpx 32rpx;
    flex-basis: 32rpx;
    flex-shrink: 0;
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.cjf .fuk .bz6 .dl > .an3.anu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1732.png.slim.png');
}
.cjf .fuk .bz6 .dl > .an3.anv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d049.png.slim.png');
}
.cjf .fuk .bz6 .dl > .an3.anw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2fce.png.slim.png');
}
.cjf .fuk .bz6 .dl > .an3.anx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5244.png.slim.png');
}
.cjf .fuk .bz6 .dl > .an3.any {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0a48.png.slim.png');
    background-size: 32rpx 32rpx;
}
.cjf .fuk .bz6 .dl > .an3.anz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c548.png.slim.png');
    background-size: 32rpx 32rpx;
}
.cjf .fuk .an2 .g5 {
    color: #ff6722;
}
.cjf .dlw {
    align-items: center;
    border-top: 1px solid #f5f5f5;
    display: flex;
    font-size: 28rpx;
    justify-content: flex-end;
    line-height: 28rpx;
    padding: 36rpx 32rpx;
}
.cjf .dlw .h8x,
.cjf .dlw .vz {
    color: #58595b;
}
.cjf .dlw .al2,
.cjf .dlw .h8y {
    color: #ff6722;
}
.cjf .dlw .j2 {
    color: #151516;
    margin-left: 24rpx;
}
.cjf .dlw .al2 {
    font-size: 34rpx;
    font-weight: 700;
}
.cjf .dlw .al2 .ful {
    font-size: 24rpx;
}
.cjf .ant text,
.cjf .ant v,
.cjf .ant view {
    color: #9c9c9c !important;
}
.cjf .ant .anu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0448.png.slim.png') !important;
}
.cjf .ant .anw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9c7f.png.slim.png') !important;
}
.cjf .ant .anx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2d4b.png.slim.png') !important;
}
.cjf .ant .any {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c494.png.slim.png') !important;
}
.cjf .ant .ayt {
    color: #ff6722 !important;
}
@import '@/packageToC/b/j/c/a.css';
</style>
