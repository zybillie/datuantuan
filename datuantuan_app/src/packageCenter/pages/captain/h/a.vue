<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="ak3">
                <v class="eim"></v>
                <v class="dm4"></v>
                <v class="main-content">
                    <v class="deh">
                        <v class="t">成功打卡团长主页</v>
                        <v class="dl">
                            获得
                            <v class="ll">{{ point }}</v>
                            积分
                        </v>
                    </v>
                    <v @tap.native="close" class="btn">去看看</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        point: [1, 0]
    },
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.ak3 {
    background-color: #fff;
    border-radius: 32rpx;
    height: 408rpx;
    position: relative;
    width: 580rpx;
}
.ak3 .eim {
    background: linear-gradient(#ffef8a, #fff);
    background-image: linear-gradient(180deg, #ffef8a, #fff);
    border-radius: 32rpx 32rpx 0 0;
    height: 180rpx;
    left: 0;
    opacity: 0.4;
    position: absolute;
    top: 0;
    width: 100%;
}
.ak3 .dm4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5438.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 166rpx;
    left: 50%;
    position: absolute;
    top: -96rpx;
    transform: translateX(-50%);
    width: 258rpx;
}
.ak3 .main-content {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: space-between;
    padding: 108rpx 40rpx 40rpx;
}
.ak3 .main-content .deh {
    z-index: 1;
}
.ak3 .main-content .deh .t {
    color: #151516;
    font-family: PingFangSC-Medium;
    font-size: 38rpx;
    font-weight: 700;
    line-height: 38rpx;
    text-align: center;
}
.ak3 .main-content .deh .dl {
    align-items: baseline;
    color: #58595b;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
    justify-content: center;
    line-height: 30rpx;
    margin-top: 16rpx;
}
.ak3 .main-content .deh .dl .ll {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 60rpx;
    line-height: 60rpx;
    margin: 0 8rpx;
    transform: translateY(2rpx);
}
.ak3 .main-content .btn {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-family: PingFangSC-Regular;
    font-size: 34rpx;
    line-height: 46rpx;
    padding: 22rpx 0;
    text-align: center;
    width: 100%;
}
</style>
