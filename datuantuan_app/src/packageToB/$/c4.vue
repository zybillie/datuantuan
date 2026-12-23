<template>
    <view>
        <v class="hot-feeds external-class" v-if="show && (activityFeedList.length || showEmptyList)">
            <slot name="header" v-if="customHotFeedsHeader"></slot>
            <v class="abx" v-else-if="inAllFollowerGray"></v>
            <v class="abu" v-else>
                <v class="abv"></v>
                <v class="abw">团长更多好货</v>
            </v>
            <s
                @loadMore="loadHotFeeds"
                :hasMore="hasMoreHotFeeds"
                :loading="isLoadingHotFeeds"
                noMoreBgColor="transparent"
                noMoreText="没有更多团购了"
                :rootMargin="250"
                v-if="activityFeedList.length"
            >
                <v @tap.native="navToGroupDetail($event, { index })" class="aby" :data-index="index" v-for="(hotFeedsActivity, index) in activityFeedList" :key="index">
                    <e @onImpr="fb($event, { activityNo: hotFeedsActivity.activityNo })" :data-activity-no="hotFeedsActivity.activityNo">
                        <v class="abz">
                            <text
                                :class="'ab0 ' + (hotFeedsActivity.subActivityType === SUB_ACTIVITY_TYPE.LOTTERY ? 'ab1' : '')"
                                v-if="hotFeedsActivity.subActivityType === SUB_ACTIVITY_TYPE.LOTTERY || hotFeedsActivity.subActivityType === SUB_ACTIVITY_TYPE.SIGN_UP"
                            >
                                {{ hotFeedsActivity.subActivityType === SUB_ACTIVITY_TYPE.LOTTERY ? '抽奖' : '报名' }}
                            </text>
                            {{ hotFeedsActivity.activityTitle }}
                        </v>
                        <v class="ab2">
                            <v>
                                <text class="ab3">¥</text>
                                <text class="ab4">{{ hotFeedsActivity.goodsPriceRange }}</text>
                            </v>
                            <v class="ab5">{{ hotFeedsActivity.participateCount }}次跟团</v>
                        </v>
                        <v class="ab6" v-if="hotFeedsActivity.discountInfoList.length || hotFeedsActivity.redPacketGroup">
                            <v class="j0">
                                <v class="ab7" v-if="hotFeedsActivity.redPacketGroup"></v>
                                <v :class="'dd ' + (coupon.isFirstRedPacket ? 'ab8' : '')" v-for="(coupon, index1) in hotFeedsActivity.discountInfoList" :key="index1">
                                    {{ coupon.discountDesc }}
                                </v>
                            </v>
                        </v>
                        <v class="ab9" v-if="hotFeedsActivity.goodsPicList && hotFeedsActivity.goodsPicList.length">
                            <v class="ab_" v-for="(item, index1) in hotFeedsActivity.goodsPicList" :key="index1">
                                <j externalClass="ab-" mode="aspectFill" :src="item.picUrl"></j>

                                <v class="aca" v-if="img.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON && img.picUrl"></v>
                            </v>
                        </v>
                    </e>
                </v>
            </s>
            <v class="acb" v-else-if="showEmptyList">
                <v class="acc"></v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import __wtu_imp_e from '../../e/b1/b';
import s from '../../e/b4/h/b';
import a from '../../e/bv/e';
var e = require('../../c');
var t = require('./c5.js');
(0, e.p)({
    externalClasses: ['external-class'],
    options: {
        multipleSlots: true
    },
    b: [t.b],
    p: {
        show: [2, true],
        customLoad: [2, false],
        customHotFeedsHeader: [2, false],
        TRACKING_INFO: [3, {}],
        collectionActivityNo: [0, ''],
        ownerUserNo: [0, ''],
        showEmptyList: [2, false],
        recSceneKey: [0, '']
    },
    d: {},
    lifetimes: {
        attached: (0, e._)(function () {
            var that = this;
            return (0, e.D)(function () {
                if (!that.customLoad) {
                    return (0, e.f)(that.reloadHotFeeds(), function (e) {
                        that.t('loaded', e);
                    });
                }
            });
        })
    },
    m: {}
});
</script>
<style>
.abu {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: center;
}
.abu .abv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2e47.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-right: 8rpx;
    width: 40rpx;
}
.abu .abw {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.abx {
    background: #fff;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c944.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 114rpx;
    position: relative;
    width: 100%;
    width: 750rpx;
}
.aby:not(:first-child) {
    margin-top: 24rpx;
}
.aby {
    background-color: #fff;
    padding: 32rpx;
}
.abz {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 44rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.abz .ab0 {
    background-color: #07c160;
    border-radius: 4rpx;
    color: #fff;
    display: inline-block;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 32rpx;
    margin-right: 8rpx;
    padding: 0 8rpx;
    position: relative;
    top: -6rpx;
    vertical-align: bottom;
}
.abz .ab0.ab1 {
    background: linear-gradient(135deg, #ffbb02, #ff8716);
}
.ab2 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 16rpx 0 0;
}
.ab2 .ab3 {
    font-size: 28rpx;
    font-weight: 700;
    padding-right: 4rpx;
}
.ab2 .ab3,
.ab2 .ab4 {
    color: #ff6722;
    line-height: 1;
}
.ab2 .ab4 {
    font-family: ktt-number;
    font-size: 40rpx;
}
.ab2 .ab5 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    padding-bottom: 4rpx;
    text-align: right;
}
.ab6 {
    display: flex;
    margin-bottom: -8rpx;
    padding: 16rpx 0 0;
    position: relative;
}
.ab6 .ab7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/81ab.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 4rpx;
    height: 34rpx;
    margin: 0 8rpx 8rpx 0;
    width: 124rpx;
}
.ab6 .j0 {
    flex-wrap: wrap;
}
.ab6 .j0,
.ab6 .j0 .dd {
    align-items: center;
    display: flex;
}
.ab6 .j0 .dd {
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    box-sizing: border-box;
    color: #ff6722;
    font-size: 22rpx;
    height: 34rpx;
    justify-content: center;
    line-height: 1;
    margin: 0 8rpx 8rpx 0;
    padding: 0 8rpx;
}
.ab6 .j0 .ab8 {
    background: #ff6722;
    color: #fff;
}
.ab9 {
    column-gap: 8rpx;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding: 16rpx 0 0;
}
.ab_ {
    border-radius: 8rpx;
    overflow: hidden;
    padding-bottom: 100%;
    position: relative;
}
.ab_::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    pointer-events: none;
}
.ab_ .ab-,
.ab_::after {
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
}
.ab_ .ab- {
    bottom: 0;
    display: block;
    right: 0;
}
.ab_ .aca {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/59db.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
.acb {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    position: relative;
}
.acb .acc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4dfa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 284rpx;
    margin-bottom: 400rpx;
    margin-top: 126rpx;
    width: 260rpx;
}
</style>
