<template>
    <view>
        <r style="display: contents">
            <el>
                <v @tap.native="Y6" class="a8x">
                    领券中心
                    <a src="wx/2a45" vClass="ia"></a>
                    <v @tap.native.stop.prevent="Y6" class="g0v" v-if="showTitleTip"></v>
                </v>
            </el>
            <v class="cxc" v-if="receiveCouponList.length || receiveHasMore">
                <v class="bww">
                    <v class="ezd">领券跟团更优惠</v>
                    <v @tap.native="Y5" class="b9t">
                        我的优惠券
                        <a src="wx/9c24" vClass="duq"></a>
                    </v>
                </v>
                <s @loadMore="queryReceiveCouponList" :hasMore="receiveHasMore" :loading="isReceiveLoading" noMoreText="没有更多了" :rootMargin="250">
                    <vh :item="item" v-for="(item, index) in receiveCouponList" :key="index"></vh>
                </s>
            </v>
            <v :class="'tt ' + (hotFeedsListData.length ? 'g0x' : '')" v-else-if="!isReceiveLoading">
                <bw hintText="暂无可领的优惠券" type="goods"></bw>
            </v>
            <block v-if="!receiveCouponList.length && !receiveHasMore && !isReceiveLoading && hotFeedsListData.length">
                <e useNew log="9483694">
                    <v class="e46"></v>
                </e>
                <v class="e47" id="activity-container">
                    <s @loadMore="bs" :hasMore="hotFeedsHasMore" :loading="hotFeedsLoading" noMoreText="没有更多了" :rootMargin="200">
                        <h0
                            enableFeedsHpV1G2
                            showHelpSellSelfGroup
                            @onClick="navToGroupByEvent($event, { listName: 'hotFeedsListData' })"
                            @onShare="bt($event, { listName: 'hotFeedsListData' })"
                            @updateFeedsItemEvent="ci($event, { listName: 'hotFeedsListData' })"
                            data-list-name="hotFeedsListData"
                            :externalClass="index === 0 ? 'e48' : ''"
                            :index="index"
                            :item="item"
                            :trackingInfo="hotTrackingInfo"
                            v-for="(item, index) in hotFeedsListData"
                            :key="index"
                        ></h0>
                    </s>
                </v>
            </block>
            <t></t>
            <eu
                canShowShortLink
                externalLink
                newVersion
                @close="bu"
                :shareParams="hotShareParams"
                sharePosition="sharepanelc"
                :show="hotShowShare"
                :type="hotShareParams.shareScene"
            ></eu>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var i = require('../../c');
require('../../../n/bh/a');
(0, e.f_)({
    pageProperties: i.p,
    behaviors: [e.j0, e.ge, i.r],
    initProperties: {},
    data: {
        showTitleTip: false
    },
    methods: {
        onSign() {
            this.queryReceiveCouponList();
            this.bs();
        },
        navToGroupByEvent(i) {
            var { activityNo: t, displayType: r } = (0, e.g)(i);
            (0, e.bK)(t, {
                displayType: r
            });
        },
        Y5() {
            (0, e.O)({
                url: e.L.couponCenter
            });
        },
        Y6() {
            this.s({
                showTitleTip: !this.showTitleTip
            });
        }
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
}
.a8x,
.tt {
    position: relative;
}
.a8x {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 36rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 1;
    margin: 0 auto;
}
.a8x .ia {
    height: 36rpx;
    margin-left: 4rpx;
    width: 36rpx;
}
.a8x .g0v {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/596a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    bottom: -54rpx;
    height: 46rpx;
    position: absolute;
    right: -230rpx;
    width: 496rpx;
    z-index: 9;
}
.bww {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 24rpx 24rpx 8rpx;
}
.bww .ezd {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
}
.bww .b9t {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
}
.bww .b9t .duq {
    height: 24rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.tt.g0x {
    height: 406rpx !important;
}
.e46 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0d2f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 736rpx;
    margin-top: 16rpx;
    width: 750rpx;
}
.e47 {
    margin-top: -626rpx;
    width: 100%;
    z-index: 199;
}
.e47 .e48 {
    border: 1px solid rgba(0, 0, 0, 0.03);
}
</style>
