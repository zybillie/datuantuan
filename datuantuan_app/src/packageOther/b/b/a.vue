<template>
    <view>
        <v class="a6h external-class">
            <v class="fgr">
                <v class="alu" v-if="orderInfo.ownerAvatar || orderInfo.ownerNickName">
                    <j externalClass="h" :src="orderInfo.ownerAvatar"></j>
                    <v class="alw">{{ orderInfo.ownerNickName }}</v>
                </v>
                <v class="ek">{{ fmtOrderInfo.activityTitle }}</v>
            </v>
            <block v-if="orderInfo.subOrderList && orderInfo.subOrderList.length > 0">
                <v class="fgs" v-if="orderInfo.subOrderList.length === 1">
                    <j externalClass="fj" :src="orderInfo.subOrderList[0].thumbUrl || DEFAULT_GOODS_IMG"></j>
                    <v class="ai0">
                        <text>{{ orderInfo.subOrderList[0].goodsName }}</text>
                        <text v-if="order.goodsSpecification">({{ orderInfo.subOrderList[0].goodsSpecification || '' }})</text>
                    </v>
                    <v class="ej5">
                        <v class="g5">
                            ¥
                            <text class="azy">{{ orderInfo.subOrderList[0].orderAmountStr }}</text>
                        </v>
                        <v class="ame">共{{ orderInfo.subOrderList[0].goodsNumber }}件</v>
                    </v>
                </v>
                <scroll-view v-else>
                    <v class="abd">
                        <v class="abe" v-for="(item, index) in orderInfo.subOrderList" :key="index">
                            <j externalClass="fj" :src="item.thumbUrl || DEFAULT_GOODS_IMG"></j>

                            <v class="ai0">{{ item.goodsName }}</v>

                            <v class="g5">
                                ¥
                                <text class="azy">{{ item.orderAmountStr }}</text>
                            </v>

                            <v class="ame">共{{ item.goodsNumber }}件</v>
                        </v>
                    </v>
                </scroll-view>
            </block>
            <v class="fgt">
                <v class="d1">下单时间：{{ orderInfo.confirmAtStr || orderInfo.createdAtStr }}</v>
                <c0 :status="orderInfo.aggregateStatus"></c0>
            </v>
        </v>
    </view>
</template>

<script>
import c0 from '../../../e/c0/a';
import j from '../../../e/b6/b';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    externalClasses: ['external-class'],
    p: {
        orderInfo: [3, {}]
    },
    d: {
        DEFAULT_GOODS_IMG: (0, e.ed)()
    },
    m: {}
});
</script>
<style>
.a6h {
    background-color: #fff;
    padding: 24rpx 32rpx;
    width: 100%;
}
.a6h .fgr {
    color: #151516;
    font-size: 26rpx;
    justify-content: space-between;
    line-height: 48rpx;
    margin-bottom: 20rpx;
}
.a6h .fgr,
.a6h .fgr .alu {
    align-items: center;
    display: flex;
}
.a6h .fgr .alu {
    margin-right: 32rpx;
}
.a6h .fgr .alu .h {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 12rpx;
    width: 48rpx;
}
.a6h .fgr .alu .alw {
    max-width: 156rpx;
}
.a6h .fgr .alu .alw,
.a6h .fgr .ek {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.a6h .fgs {
    align-items: center;
    display: flex;
    width: 100%;
}
.a6h .fgs .fj {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 130rpx;
    margin-right: 20rpx;
    width: 130rpx;
}
.a6h .fgs .ai0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 36rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 408rpx;
    word-break: break-all;
}
.a6h .fgs .ej5 {
    flex-grow: 1;
    text-align: right;
}
.a6h .fgs .ej5 .g5 {
    color: #151516;
    font-size: 20rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 10rpx;
}
.a6h .fgs .ej5 .g5 .azy {
    font-family: ktt-number;
    font-size: 28rpx;
}
.a6h .fgs .ej5 .ame {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.a6h .abd {
    align-items: center;
    display: flex;
}
.a6h .abd .abe {
    width: 130rpx;
}
.a6h .abd .abe:not(:last-child) {
    margin-right: 20rpx;
}
.a6h .abd .abe .fj {
    border-radius: 4rpx;
    height: 130rpx;
    width: 130rpx;
}
.a6h .abd .abe .ai0 {
    color: #151516;
    font-size: 26rpx;
    line-height: 50rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.a6h .abd .abe .g5 {
    color: #151516;
    font-size: 24rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 8rpx;
}
.a6h .abd .abe .g5 .azy {
    font-family: ktt-number;
    font-size: 26rpx;
}
.a6h .abd .abe .ame {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.a6h .fgt {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 24rpx;
}
.a6h .fgt .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
}
</style>
