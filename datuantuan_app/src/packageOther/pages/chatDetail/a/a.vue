<template>
    <view>
        <v class="fi">
            <v class="l_">
                <v class="e9">
                    <a mode="aspectFill" :src="activityCardInfo.imgList[0]"></a>
                </v>
                <v class="dl">
                    <v class="t">{{ activityCardInfo.title }}</v>
                    <v class="ep" v-if="activityCardInfo.priceStr">
                        <text>¥</text>
                        {{ activityCardInfo.priceStr }}
                    </v>
                </v>
            </v>
            <v class="l-">
                <text class="fhl">开团时间: {{ activityCardInfo.timeStr }}</text>
                <text @tap.stop.prevent="send" class="fhp">发送</text>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../e/bv/e';
var i = require('../../../c');
(0, require('../../../../c').p)({
    p: {
        activityCardInfo: [3, {}]
    },
    m: {
        send() {
            var { activityCardInfo: t } = this;
            var a = {
                methodName: i.C.VISITOR_SEND_GROUP_CARD,
                methodParam: JSON.stringify({
                    activity_no: t.collectionActivityNo
                }),
                additionalParams: {
                    activityNo: t.collectionActivityNo
                }
            };
            this.t('send', {
                clickAction: a
            });
        }
    }
});
</script>
<style>
.fi {
    background: #fff;
    border-radius: 12rpx;
    height: 282rpx;
    margin: 0 auto;
    padding: 26rpx 0 20rpx;
    width: 702rpx;
}
.fi .l_ {
    border-bottom: 2rpx solid #f8f8f8;
    display: flex;
    padding: 0 32rpx 26rpx;
}
.fi .l_ .e9 {
    margin-top: 6rpx;
    position: relative;
}
.fi .l_ .e9,
.fi .l_ .e9::after {
    border-radius: 4rpx;
    height: 120rpx;
    width: 120rpx;
}
.fi .l_ .e9::after {
    background: rgba(0, 0, 0, 0.04);
    content: '';
    display: block;
    left: 0;
    position: absolute;
    top: 0;
}
.fi .l_ .e9 image {
    border-radius: 4rpx;
    height: 120rpx;
    width: 120rpx;
}
.fi .l_ .dl {
    margin-left: 16rpx;
    max-width: 494rpx;
}
.fi .l_ .dl .t {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    height: 84rpx;
    line-height: 42rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.fi .l_ .dl .ep {
    color: #ff6722;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
    margin-top: 12rpx;
}
.fi .l_ .dl .ep text {
    font-size: 24rpx;
    line-height: 24rpx;
}
.fi .l- {
    align-items: center;
    display: flex;
    height: 64rpx;
    justify-content: space-between;
    margin-top: 18rpx;
    padding: 0 32rpx;
}
.fi .l- .fhl {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
}
.fi .l- .fhp {
    align-items: center;
    background: #f1f1f1;
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 28rpx;
    font-weight: 500;
    height: 64rpx;
    justify-content: center;
    width: 136rpx;
}
</style>
