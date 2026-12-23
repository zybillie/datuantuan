<template>
    <view>
        <v class="r5">
            <v @tap.native="handleSelectGoods" class="a8x">
                <v class="byy">
                    <m :select="isSelected"></m>
                    <v class="t byz">{{ item.title }}</v>
                </v>
                <v @tap.native.stop.prevent="handleDetail" class="by0" v-if="isPageItem">
                    <v class="im"></v>
                </v>
                <v class="byy" v-else-if="!isOnlyShow">
                    <v @tap.native.stop.prevent="handleMove($event, { type: 'up' })" :class="'by1 ' + (isFirst ? 'ab' : '')" data-type="up">上移</v>
                    <v @tap.native.stop.prevent="handleMove($event, { type: 'down' })" :class="'by1 ' + (isLast ? 'ab' : '')" data-type="down">下移</v>
                    <v @tap.native.stop.prevent="handleMove($event, { type: 'top' })" :class="'by1 ' + (isFirst ? 'ab' : '')" data-type="top">置顶</v>
                </v>
            </v>
            <v @tap.native="handleClick" class="adc">
                <v class="dh">
                    <v class="g5">
                        <text>¥</text>
                        {{ item.goodsInfo.fmtPrice }}
                    </v>
                    <v class="by2">
                        <text class="e2" v-if="item.status === ActivityStatus.PREVIEW">未发布</text>
                        <text class="e3" v-else-if="item.status === ActivityStatus.STOPPED">已结束</text>
                        <text class="e3" v-else-if="item.status === ActivityStatus.DELETE">已删除</text>
                        <text class="e4" v-else-if="item.status === ActivityStatus.NOT_STARTED">未开始</text>
                        <text v-else>正在跟团中</text>
                    </v>
                </v>
                <v class="adg" v-if="item.redPacketGroup || discountInfoList.length">
                    <v class="abm gz" v-if="item.redPacketGroup"></v>
                    <v :class="'abm j0 ' + (couponItem.isFirstRedPacket ? 'by3' : '')" v-for="(couponItem, index) in discountInfoList" :key="index">
                        {{ couponItem.discountDesc }}
                    </v>
                </v>
                <v class="e9" v-if="item.displayImageList && item.displayImageList.length">
                    <v class="sk" v-for="(goodsImg, index) in item.displayImageList" :key="index">
                        <j>
                            <g lazyLoad externalClass="by4" mode="aspectFill" resizeWidth="318" :src="goodsImg.picUrl"></g>
                        </j>

                        <g externalClass="ea" :src="playIcon" v-if="goodsImg.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON && goodsImg.picUrl"></g>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import g from '../../../e/bz/d';
import m from '../../../e/b4/c/a';
import a from '../../../e/bv/e';
var t = require('../../../c');
(0, t.p)({
    p: {
        item: [3, {}],
        isPageItem: [2, false],
        isSelected: [2, false],
        isFirst: [2, false],
        isLast: [2, false],
        index: [1, 0],
        isOnlyShow: [2, false]
    },
    d: {
        feedsImgDisplayType: t.a0,
        ActivityStatus: t.M,
        playIcon: (0, t.u)('wx/3138')
    },
    m: {
        handleSelectGoods() {
            var { isSelected: t, item: e, isOnlyShow: i } = this;
            if (!i) {
                var { activityNo: a } = e;
                this.t('handleSelectGoods', {
                    activityNo: a,
                    select: !t
                });
            }
        },
        handleClick() {
            if (this.isPageItem) {
                this.handleSelectGoods();
            }
        },
        handleMove(e) {
            var { type: i } = (0, t.g)(e);
            var { index: a, isOnlyShow: s } = this;
            s ||
                this.t('handleMove', {
                    type: i,
                    index: a
                });
        },
        handleDetail() {
            var { activityNo: e } = this.item;
            (0, t.O)({
                url: t.L.chainDetail,
                params: {
                    collection_activity_no: e
                }
            });
        }
    }
});
</script>
<style>
.r5 {
    background: #fff;
    margin-top: 24rpx;
}
.r5 .a8x {
    height: 76rpx;
    justify-content: space-between;
    padding-left: 24rpx;
}
.r5 .a8x,
.r5 .a8x .byy {
    align-items: center;
    display: flex;
}
.r5 .a8x .t {
    color: #151516;
    flex-grow: 1;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin-left: 8rpx;
    max-width: 520rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.r5 .a8x .t.byz {
    margin-right: 6rpx;
    max-width: 398rpx;
}
.r5 .a8x .by0 {
    align-items: center;
    display: flex;
    height: 76rpx;
    padding: 0 24rpx 0 50rpx;
}
.r5 .a8x .im {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3efb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.r5 .a8x .by1 {
    align-items: center;
    border: 1px solid #9c9c9c;
    border-radius: 4rpx;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    margin-right: 16rpx;
    padding: 0 12rpx;
}
.r5 .a8x .by1.ab {
    color: #9c9c9c;
}
.r5 .adc {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 16rpx 24rpx 26rpx;
}
.r5 .adc .dh {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.r5 .adc .dh .g5 {
    color: #ff6722;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 1;
}
.r5 .adc .dh .g5 text {
    font-size: 24rpx;
    line-height: 1;
    margin-right: 4rpx;
}
.r5 .adc .dh .by2 {
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    line-height: 1;
}
.r5 .adc .dh .by2 .e2,
.r5 .adc .dh .by2 .e4 {
    color: #ff6722;
}
.r5 .adc .dh .by2 .e3 {
    color: #9c9c9c;
}
.r5 .adc .adg {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
}
.r5 .adc .adg .abm {
    margin-top: 12rpx;
}
.r5 .adc .adg .gz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aa4d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 32rpx;
    margin-right: 8rpx;
    width: 134rpx;
}
.r5 .adc .adg .j0 {
    align-items: center;
    background: #fff;
    border: 2rpx solid rgba(255, 103, 34, 0.5);
    border-radius: 4rpx;
    color: #ff6722;
    display: flex;
    font-size: 22rpx;
    height: 34rpx;
    padding: 0 8rpx;
}
.r5 .adc .adg .by3 {
    background: #ff6722;
    border: none;
    color: #fff;
}
.r5 .adc .e9 {
    align-items: center;
    display: flex;
    margin-top: 20rpx;
}
.r5 .adc .e9 .sk {
    border-radius: 4rpx;
    height: 228rpx;
    margin-left: 8rpx;
    position: relative;
    width: 228rpx;
}
.r5 .adc .e9 .sk:first-child {
    margin-left: 0;
}
.r5 .adc .e9 .sk .ea {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
.r5 .adc .e9 .by4 {
    border-radius: 4rpx;
    height: 228rpx;
    width: 228rpx;
}
</style>
