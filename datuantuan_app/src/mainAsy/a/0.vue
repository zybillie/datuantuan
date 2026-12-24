<template>
    <view>
        <v class="a5c">
            <v class="a5d a04">{{ hour }}</v>
            <v class="a5e">时</v>
            <v class="a5d a04">{{ min }}</v>
            <v class="a5e">分</v>
            <v class="a5d a04">{{ sec }}</v>
            <v class="a5f">秒</v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var r = require('../../c');
(0, r.p)({
    b: [r.du],
    d: {},
    m: {}
});
</script>
<style>
.a5c {
    color: #58595b;
    display: flex;
    font-family: ktt-number;
    font-size: 28rpx;
    justify-content: center;
    line-height: 40rpx;
    margin-top: 16rpx;
}
.a5c .a5d {
    color: #fff;
    font-size: 40rpx;
    position: relative;
    top: -2px;
}
.a5c .a04 {
    color: #ff6722;
}
.a5c .a5e {
    margin: 0 8rpx;
}
.a5c .a5f {
    margin: 0 4rpx;
}
</style>
