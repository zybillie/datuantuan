<template>
    <view>
        <v class="fo">
            相册素材库
            <v @tap.native="setDataBooleanChange($event, { path: 'show' })" class="cvy" data-path="show">
                <v class="lq" v-if="show">素材内容来自快团团App</v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    b: [e.a],
    p: {},
    d: {
        show: false
    },
    lifetimes: {
        attached() {}
    },
    m: {}
});
</script>
<style>
.fo {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    width: 100%;
}
.fo,
.lq {
    align-items: center;
    display: flex;
    justify-content: center;
}
.lq {
    background: rgba(0, 0, 0, 0.8);
    border-radius: 8rpx;
    bottom: -12rpx;
    color: #fff;
    font-size: 24rpx;
    height: 38rpx;
    left: 50%;
    transform: translate(-50%, 100%);
    width: 256rpx;
}
.lq,
.lq::before {
    position: absolute;
}
.lq::before {
    border-color: transparent transparent rgba(0, 0, 0, 0.8);
    border-style: solid;
    border-width: 0 12rpx 8rpx;
    content: '';
    height: 0;
    left: 50%;
    top: -8rpx;
    transform: translateX(-50%);
    width: 0;
}
.cvy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6d79.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    position: relative;
    width: 32rpx;
}
</style>
