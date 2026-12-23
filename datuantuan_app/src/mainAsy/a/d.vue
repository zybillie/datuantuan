<template>
    <view>
        <c @close="close" :canBgClose="false" closeType="inner" :showClose="showClose">
            <v class="a38">
                <v class="t">服务协议</v>
                <v class="d4">
                    <text>请您尽快签署</text>
                    <text @tap="read" :data-type="item" style="color: #07c160" v-for="(item, index) in checkItems" :key="index">{{ PROTOCOL_NAME[item] }}</text>
                    <text>，签署后可正常进行开团、帮卖等操作，更好保证您的合法权益。</text>
                </v>
                <v @tap.native="handleConfirm" class="uo">同意并继续</v>
                <v @tap.native="close" class="a39" v-if="showClose">不同意</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    p: {
        checkItems: [4, e.c9],
        showClose: [2, true],
        scene: [0, '']
    },
    d: {
        PROTOCOL_NAME: e.cv
    },
    lifetimes: {
        detached() {
            var e;
            null === (e = this.$currentPage) ||
                void 0 === e ||
                e.$eventChannel.emit('signProtocolSuccess', {
                    success: false
                });
        }
    },
    m: {
        close() {
            this.t('close');
        },
        read(s) {
            var { type: c } = (0, e.g)(s);
            (0, e.a5)(c);
        },
        handleConfirm() {
            this.t('success');
        }
    }
});
</script>
<style>
.a38 {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.a38 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 40rpx;
}
.a38 .d4,
.a38 .t {
    text-align: center;
}
.a38 .d4 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 16rpx;
}
.a38 .uo {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 40rpx;
    text-align: center;
}
.a38 .a39 {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 40rpx;
    margin-top: 32rpx;
    text-align: center;
}
</style>
