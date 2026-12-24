<template>
    <view>
        <c @close="ak" closeType="inner" :showClose="pointShareData.role > 1 ? false : true">
            <e useNew :log="POINT_SHARE_LOG.SHARE_POINT_POP_GROUPER" observerClass="lg" v-if="pointShareData.role === 1">
                <v class="lh">{{ pointShareData.content }}</v>
                <v @tap.native="aj" class="lm" style="background: #07c160">复制文案去群内播报</v>
            </e>
            <e useNew :log="POINT_SHARE_LOG.SHARE_POINT_POP_SHARER" observerClass="lg" v-else>
                <v class="lh">{{ pointShareData.content }}</v>
                <v class="li">
                    <text class="lj">积分</text>
                    <text class="lk">+</text>
                    <text class="ll lk">{{ pointShareData.incrPoint }}</text>
                </v>
                <v @tap.native="aj" class="lm" style="background: #07c160">知道了</v>
            </e>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import e from '../../e/b1/b';
import a from '../../e/bv/e';
var _ = require('../../c');
var O = {
    SHARE_POINT_POP_GROUPER: 7871773,
    SHARE_POINT_POP_SHARER: 7871377,
    COPY_TEXT_BUTTON: 7871789,
    KNOW_BUTTON: 7871387
};
(0, _.p)({
    p: {
        pointShareData: [3]
    },
    d: {
        POINT_SHARE_LOG: O
    },
    m: {
        ak() {
            this.t('close');
        },
        aj() {
            var { pointShareData: _ } = this;
            this.$click({
                page_el_sn: 1 === _.role ? O.COPY_TEXT_BUTTON : O.KNOW_BUTTON
            });
            this.t('confirm');
        }
    }
});
</script>
<style>
.lg {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 66rpx 32rpx 48rpx;
    width: 580rpx;
}
.lg .lh {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 46rpx;
    padding: 0 12rpx;
    text-align: center;
}
.lg .li {
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 40rpx;
    justify-content: center;
    line-height: 40rpx;
    margin-top: 46rpx;
}
.lg .li .lj {
    margin-top: 2rpx;
}
.lg .li .lk {
    color: #ff6722;
    font-size: 48rpx;
    font-weight: 500;
}
.lg .li .ll {
    font-family: ktt-number;
    font-size: 56rpx;
}
.lg .lm {
    background-color: #fff;
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 48rpx;
    text-align: center;
    width: 516rpx;
}
</style>
