<template>
    <view>
        <v class="akq" :style="'background-image:url(' + item.backgroundImage + ')'">
            <v :class="'__notice-title-' + item.index">{{ item.title }}</v>
            <v :class="'__notice-line1-' + item.index">{{ item.textLine1 }}</v>
            <v :class="'__notice-line2-' + item.index">{{ item.textLine2 }}</v>
            <v :class="'__notice-line3-' + item.index">{{ item.textLine3 }}</v>
            <v :class="'__notice-line4-' + item.index">{{ item.textLine4 }}</v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        item: [3, {}]
    },
    d: {},
    lifetimes: {
        attached() {}
    },
    m: {}
});
</script>
<style>
.akq {
    align-items: center;
    background-size: contain;
    display: flex;
    flex-direction: column;
    height: 220rpx;
    justify-content: flex-start;
    padding: 16rpx;
    text-align: center;
    white-space: nowrap;
    width: 168rpx;
}
.akq v,
.akq view {
    overflow: hidden;
    width: 142rpx;
}
.akq .__notice-title-0,
.akq .__notice-title-1,
.akq .__notice-title-2 {
    color: #fff;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 18rpx;
}
.akq .__notice-title-1,
.akq .__notice-title-2 {
    margin-top: 2rpx;
}
.akq .__notice-line1-0,
.akq .__notice-line1-1 {
    color: #fe7544;
    font-size: 18rpx;
    line-height: 18rpx;
    margin-top: 24rpx;
}
.akq .__notice-line1-1 {
    color: #58595b;
    margin-top: 36rpx;
}
.akq .__notice-line2-0,
.akq .__notice-line2-1 {
    color: #fe7544;
    font-size: 22rpx;
    font-weight: 500;
    line-height: 22rpx;
    margin-top: 8rpx;
}
.akq .__notice-line3-0,
.akq .__notice-line3-1 {
    color: #fe7544;
    font-size: 18rpx;
    line-height: 18rpx;
    margin-top: 16rpx;
}
.akq .__notice-line3-1 {
    color: #58595b;
}
.akq .__notice-line4-0,
.akq .__notice-line4-1 {
    color: #fe7544;
    font-size: 22rpx;
    font-weight: 500;
    line-height: 22rpx;
    margin-top: 8rpx;
}
.akq .__notice-line1-2,
.akq .__notice-line2-2,
.akq .__notice-line3-2,
.akq .__notice-line4-2 {
    color: #58595b;
    font-size: 20rpx;
    font-weight: 400;
    line-height: 28rpx;
    text-align: left;
}
.akq .__notice-line1-2 {
    margin-top: 36rpx;
}
.akq .__notice-title-3 {
    color: #07c160;
    font-size: 24rpx;
    font-weight: 500;
    line-height: 24rpx;
    margin-top: 18rpx;
    text-align: center;
}
.akq .__notice-line1-3,
.akq .__notice-line2-3,
.akq .__notice-line3-3,
.akq .__notice-line4-3 {
    color: #58595b;
    font-size: 20rpx;
    font-weight: 400;
    line-height: 28rpx;
    text-align: left;
}
.akq .__notice-line1-3 {
    margin-top: 10rpx;
}
.akq .__notice-title-4 {
    color: #f05f29;
    font-size: 22rpx;
    font-weight: 500;
    line-height: 22rpx;
    margin-top: 6rpx;
    text-align: center;
}
.akq .__notice-line1-4,
.akq .__notice-line2-4,
.akq .__notice-line3-4,
.akq .__notice-line4-4 {
    color: #f05f29;
    font-size: 18rpx;
    font-weight: 400;
    line-height: 26rpx;
    text-align: center;
}
.akq .__notice-line1-4 {
    margin-top: 18rpx;
}
.akq .__notice-title-5 {
    color: #ffe1a3;
    font-size: 24rpx;
    font-weight: 500;
    line-height: 24rpx;
    margin-top: 2rpx;
    text-align: center;
}
.akq .__notice-line1-5,
.akq .__notice-line2-5,
.akq .__notice-line3-5,
.akq .__notice-line4-5 {
    color: #fff;
    font-size: 20rpx;
    font-weight: 400;
    line-height: 32rpx;
    text-align: center;
}
.akq .__notice-line1-5 {
    margin-top: 30rpx;
}
</style>
