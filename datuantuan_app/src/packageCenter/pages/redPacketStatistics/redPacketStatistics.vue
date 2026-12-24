<template>
    <view>
        <r style="display: contents">
            <el usePlace title="数据统计"></el>
            <v class="ddp">
                <v class="ddq">
                    <v class="dcb">
                        <v class="ddr">
                            <text>¥</text>
                            {{ totalStatInfo.mallCouponUsedAmountYuan || 0 }}
                        </v>
                        <v class="dds">
                            <text>团长成本</text>
                            <v @tap.native="handleShowIntr($event, { text: TEXT_CONTENT.GROUP })" class="cqr" :data-text="TEXT_CONTENT.GROUP"></v>
                        </v>
                    </v>
                    <v class="dcb">
                        <v class="ddr">
                            <text>¥</text>
                            {{ totalStatInfo.platformCouponUsedAmountYuan || 0 }}
                        </v>
                        <v class="dds">
                            <text>官方成本</text>
                            <v @tap.native="handleShowIntr($event, { text: TEXT_CONTENT.KTT })" class="cqr" :data-text="TEXT_CONTENT.KTT"></v>
                        </v>
                    </v>
                </v>
                <v class="bzt">
                    <v class="bzu">
                        团员专属红包
                        <v @tap.native="handleToUseDetail($event, { sceneId: '2', title: '团员专属红包' })" class="awe" data-scene-id="2" data-title="团员专属红包">查看明细</v>
                    </v>
                    <v class="bzj">
                        <v class="ah-">
                            <v class="g5">¥{{ exclusiveRdStatInfo.sendAmountYuan || 0 }}</v>
                            <v class="dl">已被领取</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">¥{{ exclusiveRdStatInfo.usedAmountYuan || 0 }}</v>
                            <v class="dl">已被使用</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">¥{{ exclusiveRdStatInfo.orderAmountYuan || 0 }}</v>
                            <v class="dl">促进下单</v>
                        </v>
                    </v>
                </v>
                <v class="bzt">
                    <v class="bzu">
                        订阅红包
                        <v @tap.native="handleToUseDetail($event, { sceneId: '3', title: '订阅红包' })" class="awe" data-scene-id="3" data-title="订阅红包">查看明细</v>
                    </v>
                    <v class="bzj">
                        <v class="ah-">
                            <v class="g5">¥{{ subscribeRdStatInfo.sendAmountYuan || 0 }}</v>
                            <v class="dl">已被领取</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">¥{{ subscribeRdStatInfo.usedAmountYuan || 0 }}</v>
                            <v class="dl">已被使用</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">¥{{ subscribeRdStatInfo.orderAmountYuan || 0 }}</v>
                            <v class="dl">促进下单</v>
                        </v>
                    </v>
                </v>
                <v class="bzt">
                    <v class="bzu">
                        首单优惠
                        <v @tap.native="handleToUseDetail($event, { sceneId: '5', title: '首单优惠' })" class="awe" data-scene-id="5" data-title="首单优惠">查看明细</v>
                    </v>
                    <v class="bzj">
                        <v class="ah-">
                            <v class="g5">{{ globalFirstDiscountStatInfo.sendNum || 0 }}</v>
                            <v class="dl">领取人数</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">{{ globalFirstDiscountStatInfo.usedNum || 0 }}</v>
                            <v class="dl">使用人数</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">¥{{ globalFirstDiscountStatInfo.usedAmountYuan || 0 }}</v>
                            <v class="dl">已被使用</v>
                        </v>
                    </v>
                </v>
                <v class="bzt">
                    <v class="bzu">
                        团购惊喜红包
                        <v @tap.native="handleToUseDetail($event, { sceneId: '4', title: '团购惊喜红包' })" class="awe" data-scene-id="4" data-title="团购惊喜红包">查看明细</v>
                    </v>
                    <v class="bzj">
                        <v class="ah-">
                            <v class="g5">¥{{ groupRdStatInfo.sendAmountYuan || 0 }}</v>
                            <v class="dl">已被领取</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">¥{{ groupRdStatInfo.usedAmountYuan || 0 }}</v>
                            <v class="dl">已被使用</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">¥{{ groupRdStatInfo.orderAmountYuan || 0 }}</v>
                            <v class="dl">促进下单</v>
                        </v>
                    </v>
                </v>
                <v class="bzt">
                    <v class="bzu">
                        团购优惠券
                        <v @tap.native="handleToUseDetail($event, { sceneId: '1', title: '团购优惠券' })" class="awe" data-scene-id="1" data-title="团购优惠券">查看明细</v>
                    </v>
                    <v class="bzj">
                        <v class="ah-">
                            <v class="g5">¥{{ inputMethodRdStatInfo.sendAmountYuan || 0 }}</v>
                            <v class="dl">已被领取</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">¥{{ inputMethodRdStatInfo.usedAmountYuan || 0 }}</v>
                            <v class="dl">已被使用</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">¥{{ inputMethodRdStatInfo.orderAmountYuan || 0 }}</v>
                            <v class="dl">促进下单</v>
                        </v>
                    </v>
                </v>
            </v>
            <t></t>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var e = require('../../$/a5');
var a = require('../../c');
(0, e.p)({
    pageProperties: a.cO,
    data: {
        groupRdStatInfo: {},
        subscribeRdStatInfo: {},
        exclusiveRdStatInfo: {},
        globalFirstDiscountStatInfo: {},
        totalStatInfo: {},
        TEXT_CONTENT: {
            RECEIVED: '所有已被领取的红包金额合计',
            USED: '所有已被使用的红包金额合计',
            ORDER: '使用红包下单的订单金额合计',
            GROUP: '由团长承担的红包成本合计',
            KTT: '由官方承担的红包成本合计'
        },
        inputMethodRdStatInfo: {}
    },
    onLoad() {
        this.queryRedPacket();
    },
    queryRedPacket: (0, t._)(function () {
        var that = this;
        return (0, t.f)(that.$baseRequest(a.cF).catch(t.e), function (t) {
            if (t && t.result) {
                var {
                    groupRdStatInfo: o,
                    subscribeRdStatInfo: n,
                    exclusiveRdStatInfo: r,
                    globalFirstDiscountStatInfo: s,
                    totalStatInfo: i,
                    inputMethodRdStatInfo: u
                } = (0, a.cK)(t.result);
                that.setData({
                    groupRdStatInfo: o,
                    subscribeRdStatInfo: n,
                    globalFirstDiscountStatInfo: s,
                    exclusiveRdStatInfo: r,
                    totalStatInfo: i,
                    inputMethodRdStatInfo: u
                });
            }
        });
    }),
    handleShowIntr(e) {
        var { text: a } = (0, t.g)(e);
        this.$impr({
            page_el_sn: 5397134
        });
        this.$showModal({
            content: a,
            confirmText: '知道了',
            showCancel: false
        });
    },
    handleToUseDetail(e) {
        var { sceneId: a, title: o } = (0, t.g)(e);
        (0, t.O)({
            url: t.L.redPacketUseDetail,
            params: {
                scene_id: a,
                title: o
            }
        });
    }
});
</script>
<style>
.ddp {
    padding-bottom: 24rpx;
}
.ddp .ddq {
    background: #fff;
    flex-wrap: wrap;
    padding: 40rpx 24rpx;
    width: 100%;
}
.ddp .ddq,
.ddp .ddq .dcb {
    align-items: center;
    display: flex;
}
.ddp .ddq .dcb {
    flex-direction: column;
    height: 116rpx;
    justify-content: center;
    margin-left: 6rpx;
    width: 226rpx;
}
.ddp .ddq .dcb:nth-child(3n + 1) {
    margin-left: 0;
}
.ddp .ddq .dcb:nth-child(n + 4) {
    margin-top: 24rpx;
}
.ddp .ddq .dcb .ddr {
    color: #151516;
    font-family: ktt-number;
    font-size: 48rpx;
    line-height: 1;
}
.ddp .ddq .dcb .ddr text {
    font-size: 32rpx;
}
.ddp .ddq .dcb .dds {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    margin-top: 16rpx;
}
.ddp .ddq .dcb .dds .cqr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e7bc.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 2rpx;
    width: 32rpx;
}
.ddp .bzt {
    background: #fff;
    border-radius: 8rpx;
    margin: 24rpx auto 0;
    width: 702rpx;
}
.ddp .bzt .bzu {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    justify-content: space-between;
    padding-left: 24rpx;
}
.ddp .bzt .awe,
.ddp .bzt .bzu {
    align-items: center;
    display: flex;
}
.ddp .bzt .awe {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
    padding-right: 22rpx;
}
.ddp .bzt .awe::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6e46.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 20rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.ddp .bzt .bzj {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 16rpx 4rpx;
}
.ddp .bzt .bzj .ah- {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 100rpx;
    justify-content: center;
    width: 226rpx;
}
.ddp .bzt .bzj .ah- .g5 {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.ddp .bzt .bzj .ah- .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 16rpx;
}
</style>
