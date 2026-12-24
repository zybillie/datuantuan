<template>
    <view>
        <v class="ggi">
            <v class="h-">
                <v class="t">团员晒单说明</v>
                <v class="ggj">设置晒单奖励，邀请团员晒单，提高复购</v>
            </v>
            <v @tap.native="yj" class="ggk">
                查看玩法
                <v class="efl"></v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    p: {},
    d: {},
    m: {
        yj() {
            (0, e.T)({
                pageName: 'ktt_share_order_guide',
                params: {
                    hide_setting_btn: 1
                }
            });
        }
    }
});
</script>
<style>
.ggi {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 30rpx 32rpx 32rpx;
}
.ggi .h- .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1.1;
}
.ggi .h- .ggj {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    padding-top: 14rpx;
}
.ggi .ggk {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
}
.ggi .ggk .efl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e26a.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-left: 8rpx;
    width: 36rpx;
}
</style>
