<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="dd">
                <v class="t">
                    <a src="wx/dc4d" vClass="gp"></a>
                    开播提醒
                </v>
                <v class="a46">您的直播「{{ bizToastData.title }}」快到开播时间了，请提前做好开播准备</v>
                <v class="a5g">
                    <v class="lj">距开播还有</v>
                    <ec :endTime="bizToastData.liveShowStartTime"></ec>
                </v>
                <v @tap.native="tR" class="btn">去开播</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import ec from './0';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        bizToastData: [3, {}]
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    d: {},
    m: {
        close() {
            this.t('close');
        },
        tR() {
            this.close();
            var { bizToastData: a } = this;
            (0, t.O)({
                url: t.L.liveBroadcastPreview,
                params: {
                    ktt_show_id: a.kttShowId,
                    live_extra_id: a.externalSourceId
                }
            });
        }
    }
});
</script>
<style>
.dd {
    background-color: #fff;
    border-radius: 12rpx;
    padding: 40rpx;
    width: 580rpx;
}
.t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
}
.t .gp {
    height: 50rpx;
    margin-right: 12rpx;
    width: 48rpx;
}
.a46 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 38rpx;
    text-align: center;
}
.a46,
.a5g {
    margin-top: 24rpx;
}
.a5g {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    padding: 24rpx 24rpx 18rpx;
}
.a5g .lj {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    text-align: center;
}
.btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 40rpx;
}
</style>
