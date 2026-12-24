<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="bv2">
                <v class="t">管制说明</v>
                <v class="dd">
                    <text>北京市：</text>
                    根据《北京市无人驾驶航空器管理规定》，禁止向在北京行政区域内的单位和个人销售、出租无人驾驶航空器及其核心部件。同时根据《无人驾驶航空器飞行管理暂行条例》第十九条及北京、上海地区相关规定，北京市行政区全域为无人驾驶航空器管制空域，未经空中交通管理机构批准，不得在管制空域内实施无人驾驶航空器飞行活动。
                </v>
                <v class="dd">
                    <text>上海市：</text>
                    上海市行政区域内须通过“随申办”APP（含支付宝、微信小程序）完成线上实名登记，每次飞行前通过“随申办”APP进行飞行报备，限飞高度120米。
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.bv2 {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.bv2 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.bv2 .dd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 42rpx;
    margin-top: 32rpx;
}
.bv2 .dd:last-child {
    margin-top: 16rpx;
}
.bv2 .dd text {
    color: #151516;
    font-weight: 700;
}
</style>
