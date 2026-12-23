<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsImg" v-if="false">
            <v class="sk">
                <j externalClass="o8" mode="aspectFill" :src="subOrder.thumbUrl"></j>
                <v class="ft8" v-if="subOrder.cancelStatus"></v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="gift-order" v-if="false">
            <v class="fub">
                <v class="fud" v-if="giftOrderMap[subOrder.subOrderSn].thumbUrl">
                    <j>
                        <g externalClass="fue" mode="aspectFill" :src="giftOrderMap[subOrder.subOrderSn].thumbUrl"></g>
                    </j>
                </v>
                <v class="fuf">
                    <v class="fug">
                        <text class="fuh">赠品</text>
                        {{ giftOrder.goodsName }}
                    </v>
                    <v class="fui">共{{ giftOrderMap[subOrder.subOrderSn].goodsNumber }}件</v>
                </v>
            </v>
        </block>
        <v class="gm">
            <v class="ft7" v-for="(subOrder, index) in item.subOrderList" :key="index">
                <v class="al-" v-if="item.displayType === DISPLAY_TYPE.localLifeServer">
                    <!-- parse <template is="goodsImg" :data="{subOrder:subOrder}"></template> -->
                    <block name="goodsImg">
                        <v class="sk">
                            <j externalClass="o8" mode="aspectFill" :src="subOrder.thumbUrl"></j>
                            <v class="ft8" v-if="subOrder.cancelStatus"></v>
                        </v>
                    </block>
                    <v :class="'anh ' + (subOrder.cancelStatus ? 'ant' : '')">
                        <v class="bnk">
                            <text class="d0">{{ subOrder.goodsName }}</text>
                        </v>
                        <v class="ep">
                            <text>￥</text>
                            {{ subOrder.goodsAmountYuan }}
                        </v>
                    </v>
                </v>

                <block v-else>
                    <v class="abe">
                        <!-- parse <template is="goodsImg" :data="{subOrder:subOrder}"></template> -->
                        <block name="goodsImg" v-if="false">
                            <v class="sk">
                                <j externalClass="o8" mode="aspectFill" :src="subOrder.thumbUrl"></j>
                                <v class="ft8" v-if="subOrder.cancelStatus"></v>
                            </v>
                        </block>
                        <v :class="'anh ' + (subOrder.cancelStatus ? 'ant' : '')">
                            <v class="bnk">
                                <text class="d0">{{ subOrder.goodsName }}</text>
                            </v>
                            <v class="bsr" v-if="subOrder.goodsSpecification.length">{{ subOrder.goodsSpecification || '' }}</v>
                            <v class="bn5">
                                共{{ subOrder.goodsNumber }}件
                                <v class="ft-">{{ orderUtils.getGoodsNumberDetail(subOrder, item.aggregateStatus === ORDER_STATUS.CANCEL, SHIPPING_STATUS) }}</v>
                            </v>
                            <v class="ep">
                                <text>￥</text>
                                {{ subOrder.goodsAmountYuan }}
                            </v>
                        </v>
                    </v>
                    <v class="fua" v-if="giftOrderMap[subOrder.subOrderSn]">
                        <!-- parse <template is="gift-order" :data="giftOrder:giftOrderMap[subOrder.subOrderSn]"></template> -->
                        <block name="gift-order">
                            <v class="fub">
                                <v class="fud" v-if="giftOrderMap[subOrder.subOrderSn].thumbUrl">
                                    <j>
                                        <g externalClass="fue" mode="aspectFill" :src="giftOrderMap[subOrder.subOrderSn].thumbUrl"></g>
                                    </j>
                                </v>
                                <v class="fuf">
                                    <v class="fug">
                                        <text class="fuh">赠品</text>
                                        {{ giftOrder.goodsName }}
                                    </v>
                                    <v class="fui">共{{ giftOrderMap[subOrder.subOrderSn].goodsNumber }}件</v>
                                </v>
                            </v>
                        </block>
                    </v>
                </block>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var r = require('../../../../c');
var e = function (r) {
    if (void 0 === r) {
        r = {};
    }
    return Object.values(r).reduce((r, e) => ((r[e.hostSubOrderSn] = e), r), {});
};
(0, r.p)({
    p: {
        item: [
            3,
            {},
            function (r) {
                this.s({
                    giftOrderMap: e(r.giftOrderMap || {})
                });
            }
        ]
    },
    d: {
        ORDER_STATUS: r.U,
        SHIPPING_STATUS: r.d9,
        DISPLAY_TYPE: r.bG,
        giftOrderMap: {}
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
.gm .ft7:not(:last-of-type) {
    margin-bottom: 26rpx;
}
.gm .ft7 .abe {
    align-items: flex-start;
    display: flex;
}
.gm .ft7 .abe .sk {
    border-radius: 8rpx;
    flex-basis: 132rpx;
    height: 132rpx;
    margin-right: 16rpx;
    width: 132rpx;
}
.gm .ft7 .abe .anh {
    flex-grow: 1;
    position: relative;
}
.gm .ft7 .abe .anh .bnk {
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
.gm .ft7 .abe .anh .bnk .d0 {
    font-size: 28rpx;
    line-height: 36rpx;
}
.gm .ft7 .abe .anh .bsr {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-bottom: 12rpx;
}
.gm .ft7 .abe .anh .bn5 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
}
.gm .ft7 .abe .anh .bn5 .ft- {
    display: inline;
}
.gm .ft7 .abe .anh .ep {
    color: #151516;
    font-size: 28rpx;
    line-height: 28rpx;
    position: absolute;
    right: 0;
    top: 4rpx;
}
.gm .ft7 .fua {
    line-height: 1;
    margin-left: 148rpx;
    margin-top: 24rpx;
}
.gm .ft7 .fua .fub {
    display: flex;
}
.gm .ft7 .fua .fub .fud {
    border-radius: 8rpx;
    flex-shrink: 0;
    margin-right: 12rpx;
    overflow: hidden;
}
.gm .ft7 .fua .fub .fud,
.gm .ft7 .fua .fub .fud .fue {
    height: 68rpx;
    width: 68rpx;
}
.gm .ft7 .fua .fub .fuf {
    color: #58595b;
    font-size: 24rpx;
}
.gm .ft7 .fua .fub .fuf .fug {
    font-size: 26rpx;
    line-height: 36rpx;
    max-height: 72rpx;
    overflow: hidden;
}
.gm .ft7 .fua .fub .fuf .fug .fuh {
    background: rgba(255, 103, 34, 0.14);
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 24rpx;
    line-height: 28rpx;
    padding: 0 4rpx;
}
.gm .ft7 .fua .fub .fuf .fui {
    margin-top: 8rpx;
}
.gm .ft7 .al- {
    align-items: flex-start;
    display: flex;
}
.gm .ft7 .al- .sk {
    border-radius: 8rpx;
    flex-basis: 148rpx;
    height: 148rpx;
    margin-right: 12rpx;
    width: 148rpx;
}
.gm .ft7 .al- .anh {
    flex-grow: 1;
    position: relative;
}
.gm .ft7 .al- .anh .bnk {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 336rpx;
    word-break: break-all;
}
.gm .ft7 .al- .anh .bnk .d0 {
    font-size: 28rpx;
    line-height: 36rpx;
}
.gm .ft7 .al- .anh .ep {
    color: #151516;
    font-size: 28rpx;
    line-height: 28rpx;
    position: absolute;
    right: 0;
    top: 4rpx;
}
.gm .ant text,
.gm .ant v,
.gm .ant view {
    color: #9c9c9c !important;
}
@import '@/packageToB/pages/orderDetailB/d/a.css';
</style>
