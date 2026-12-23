<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="a6f">
                <a src="wx/8bbc" vClass="auk"></a>
                <v class="t">订阅成功</v>
                <v class="ba-">为了避免错过消息提醒，点击继续订阅获取后续消息通知</v>
                <v class="dd">
                    <v class="bba">
                        <v class="bbe">
                            <v class="bbf" :style="'width: ' + (subscribeTimes / totalTimes) * 100 + '%;'"></v>
                        </v>
                    </v>
                    <v class="bbb">
                        <v class="bbc">通知次数</v>
                        <v class="bbd">{{ subscribeTimes }}</v>
                        <v class="bbc">/{{ totalTimes }}</v>
                    </v>
                </v>
                <v @tap.native="repeatSubscribe" class="btn">继续订阅</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        subscribeTimes: [1, 0],
        totalTimes: [1, 2]
    },
    m: {
        close() {
            this.t('close');
        },
        repeatSubscribe() {
            this.t('repeatSubscribe');
        }
    }
});
</script>
<style>
.a6f {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    font-size: 24rpx;
    height: auto;
    padding: 48rpx 0;
    width: 580rpx;
}
.a6f .auk {
    height: 96rpx;
    width: 96rpx;
}
.a6f .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    height: 46rpx;
    line-height: 46rpx;
    margin-top: 12rpx;
    text-align: center;
    width: 400rpx;
}
.a6f .ba- {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    height: 80rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
    text-align: center;
    width: 484rpx;
}
.a6f .dd {
    padding: 0rpx 48rpx;
    width: 580rpx;
}
.a6f .dd .bba {
    margin-bottom: 16rpx;
    margin-top: 48rpx;
}
.a6f .dd .bbb {
    display: flex;
    flex-direction: row;
    justify-content: center;
    margin-bottom: 48rpx;
}
.a6f .dd .bbb .bbc {
    color: #9c9c9c;
    margin-right: 2rpx;
}
.a6f .dd .bbb .bbd {
    color: #58595b;
}
.a6f .bbe {
    background-color: #ebebeb;
    border-radius: 8rpx;
    height: 16rpx;
    position: relative;
    width: 100%;
}
.a6f .bbe .bbf {
    background-color: #07c160;
    border-radius: 8rpx;
    height: 100%;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.a6f .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 500rpx;
}
</style>
