<template>
    <view>
        <v class="hw2">
            <v class="t">积分规则</v>
            <v class="ak1">
                <v class="h1">团员积分获得方式</v>
                <v class="b_0">
                    每消费
                    <text class="ka">1</text>
                    元，奖励
                    <text class="ka">{{ pointPerYuan }}</text>
                    积分
                </v>
                <v class="b_0">
                    首次订阅，奖励
                    <text class="ka">{{ subscribePoint }}</text>
                    积分
                </v>
                <v class="b_0">
                    {{ shareConditionType === 1 ? '跟团后分享' : '跟团后分享至群聊' }}，奖励
                    <text class="ka">{{ shareAfterOrderPoint }}</text>
                    积分
                </v>
                <v class="b_0" v-if="canSetCommentsPoint">
                    收货后晒单，奖励
                    <text class="ka">{{ commentsPoint }}</text>
                    积分
                </v>
                <v class="b_0">
                    每日打卡团长主页，奖励
                    <text class="ka">{{ signInPoint }}</text>
                    积分
                </v>
            </v>
            <v class="ak1">
                <v class="h1">团员积分使用限制</v>
                <v class="b_0">
                    每天每位团员最多兑换
                    <text class="ka">{{ prizeLimitPerDay }}</text>
                    次奖品
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        pointPerYuan: [0, ''],
        subscribePoint: [0, ''],
        prizeLimitPerDay: [0, ''],
        canSetCommentsPoint: [2, false],
        commentsPoint: [0, ''],
        shareAfterOrderPoint: [0, ''],
        signInPoint: [0, ''],
        hasChatPointProgram: [2, false],
        shareConditionType: [1, 0]
    },
    d: {},
    lifetimes: {},
    m: {}
});
</script>
<style>
.hw2 {
    background-color: #fff;
    color: #151516;
    margin-top: 24rpx;
    padding: 32rpx;
    width: 100%;
}
.hw2 .t {
    font-size: 34rpx;
    font-weight: 700;
    text-align: center;
}
.hw2 .ak1 {
    margin-top: 40rpx;
}
.hw2 .ak1 .h1 {
    font-size: 30rpx;
    font-weight: 700;
}
.hw2 .ak1 .b_0 {
    color: #58595b;
    font-size: 28rpx;
    margin-top: 24rpx;
    padding-left: 18rpx;
    position: relative;
}
.hw2 .ak1 .b_0:before {
    background-color: #58595b;
    border-radius: 8rpx;
    content: '';
    height: 8rpx;
    left: 0;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 8rpx;
}
.hw2 .ak1 .b_0 .ka {
    color: #ff6722;
}
</style>
