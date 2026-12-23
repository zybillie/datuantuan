<template>
    <view>
        <v class="a8n" :style="'width: ' + size + 'rpx; height: ' + size + 'rpx;'">
            <v class="a8o" v-if="!noAnim"></v>
            <v :class="'a8p ' + (noAnim ? 'a8r' : 'a8q')"></v>
            <v class="a8s" :style="statusStyle" v-if="showText">直播中</v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        size: [1, 72],
        showText: [2, true],
        noAnim: [2, false],
        statusStyle: [0, '']
    }
});
</script>
<style>
.a8n {
    border-radius: 10rpx;
    position: relative;
}
.a8o,
.a8p {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e9c8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    bottom: -1px;
    left: -1px;
    position: absolute;
    right: -1px;
    top: -1px;
}
.a8q {
    animation: heartBeat 0.83s steps(1) 0s infinite normal none;
    transform: scale(1, 1);
}
.a8r {
    transform: scale(1.16, 1.16);
}
.a8s {
    background: #ff6722;
    border-radius: 0 0 8rpx 8rpx;
    bottom: 0;
    color: #fff;
    display: flex;
    font-size: 16rpx;
    height: 20rpx;
    justify-content: center;
    left: 0;
    line-height: 20rpx;
    position: absolute;
    right: 0;
}
@keyframes heartBeat {
    0.00% {
        opacity: 1;
        transform: scale(1, 1);
    }
    10.00% {
        opacity: 0.88;
        transform: scale(1.042, 1.042);
    }
    20.00% {
        opacity: 0.75;
        transform: scale(1.083, 1.083);
    }
    30.00% {
        opacity: 0.62;
        transform: scale(1.125, 1.125);
    }
    40.00% {
        opacity: 0.5;
        transform: scale(1.167, 1.167);
    }
    50.00% {
        opacity: 0.38;
        transform: scale(1.208, 1.208);
    }
    60.00% {
        opacity: 0.25;
        transform: scale(1.25, 1.25);
    }
    70.00% {
        opacity: 0.12;
        transform: scale(1.25, 1.25);
    }
    100.00%,
    80.00% {
        opacity: 0;
        transform: scale(1.25, 1.25);
    }
}
</style>
