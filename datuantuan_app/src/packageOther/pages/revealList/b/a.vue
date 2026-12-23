<template>
    <view>
        <v class="ctl">
            <v class="dy4">
                <v class="t">{{ itemData.activityTitle }}</v>
                <v class="ad3">{{ itemData.fmtExpiredAt }}</v>
            </v>
            <v class="main-content">
                <a :src="itemData.firstGoodsImg" vClass="e_"></a>
                <v class="aw2">
                    <v class="apx">
                        <v class="d4">投诉内容：{{ itemData.content || '' }}</v>
                        <v class="d4">投诉订单：{{ itemData.orderSn || '' }}</v>
                    </v>
                    <v class="s-">
                        <v class="countdown-container">
                            <block v-if="status === 'pending'">
                                <v class="hxp" v-if="day > 0">
                                    距处理截止
                                    <text class="dj">{{ day }}</text>
                                    天
                                </v>
                                <v class="hxp" v-else>
                                    距处理截止
                                    <text class="dj">{{ hour === '00' ? '0' : hour }}</text>
                                    时
                                    <text class="dj">{{ min === '00' ? '0' : min }}</text>
                                    分
                                    <text class="dj">{{ sec === '00' ? '0' : sec }}</text>
                                    秒
                                </v>
                            </block>
                        </v>
                        <v class="btn">{{ status === 'pending' ? '去处理' : '去查看' }}</v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var t = require('../../../../c');
(0, t.p)({
    b: [t.du],
    p: {
        itemData: [3, {}],
        status: [0, '']
    }
});
</script>
<style>
.ctl {
    background-color: #fff;
    box-shadow: inset 0-2rpx 0 0 rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.ctl .dy4 {
    align-items: center;
    display: flex;
    flex-wrap: nowrap;
}
.ctl .dy4 .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 75%;
}
.ctl .dy4 .ad3 {
    color: #9c9c9c;
    flex: 1 0;
    font-size: 24rpx;
    line-height: 24rpx;
    text-align: right;
    white-space: nowrap;
}
.ctl .main-content {
    display: flex;
    flex-wrap: nowrap;
    margin-top: 30rpx;
}
.ctl .main-content .e_ {
    border: 2rpx solid rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 170rpx;
    width: 170rpx;
}
.ctl .main-content .aw2 {
    display: flex;
    flex: 1;
    flex-direction: column;
    height: 170rpx;
    justify-content: space-between;
    margin-left: 24rpx;
    padding-top: 8rpx;
}
.ctl .main-content .aw2 .d4 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 494rpx;
}
.ctl .main-content .aw2 .d4:not(:first-child) {
    margin-top: 16rpx;
}
.ctl .main-content .aw2 .s- {
    align-items: center;
    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;
}
.ctl .main-content .aw2 .s- .countdown-container {
    flex: 1;
}
.ctl .main-content .aw2 .s- .hxp {
    background: linear-gradient(#fff5f0, hsla(0, 0%, 95%, 0));
    background-image: linear-gradient(90deg, #fff5f0, hsla(0, 0%, 95%, 0));
    border-radius: 10rpx;
    height: 60rpx;
    padding-left: 16rpx;
    width: 100%;
}
.ctl .main-content .aw2 .s- .hxp,
.ctl .main-content .aw2 .s- .hxp .dj {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 22rpx;
    line-height: 22rpx;
}
.ctl .main-content .aw2 .s- .hxp .dj {
    background: rgba(255, 103, 34, 0.12);
    border-radius: 4rpx;
    font-weight: 700;
    height: 30rpx;
    justify-content: center;
    margin: 4rpx;
    width: 36rpx;
}
.ctl .main-content .aw2 .s- .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 28rpx;
    width: 120rpx;
}
</style>
