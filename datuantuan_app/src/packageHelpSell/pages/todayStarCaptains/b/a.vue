<template>
    <view>
        <v class="f_9">
            <v class="b5g">{{ day }}</v>
            <text>天</text>
            <v class="b5g">{{ hour }}</v>
            <text>:</text>
            <v class="b5g">{{ min }}</v>
            <text>:</text>
            <v class="b5g">{{ sec }}</v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var r = require('../../../../c');
(0, r.p)({
    b: [r.du],
    d: {},
    m: {}
});
</script>
<style>
.f_9 {
    color: #ff6722;
    font-size: 24rpx;
    line-height: 1;
}
.f_9,
.f_9 .b5g {
    align-items: center;
    display: flex;
}
.f_9 .b5g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5529.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    color: #fff;
    font-weight: 700;
    height: 36rpx;
    justify-content: center;
    margin: 0 6rpx;
    width: 40rpx;
}
</style>
