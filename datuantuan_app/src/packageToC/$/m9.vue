<template>
    <view>
        <v class="ghm">
            <v class="g0-">支付成功</v>
            <v class="g1a">再邀请{{ orderGroupInfo.remainGroupNum }}人参与拼团，成团即可获得商品</v>
            <v class="g1b">
                <v class="g1c">时间剩余</v>
                <v class="g1d">
                    <cz :endTime="orderGroupInfo.expireTime" secAccuracy="1"></cz>
                </v>
            </v>
            <v class="g1e">
                <v
                    class="g1f"
                    :style="
                        orderGroupInfo.joinGroupUsers[index]
                            ? 'background: url(+orderGroupInfo.joinGroupUsers[index].avatar+); background-size: contain; display:block'
                            : 'border: 2rpx dotted #979797'
                    "
                    v-for="(item, index) in orderGroupInfo.totalGroupNum"
                    :key="index"
                >
                    <v class="g1g" v-if="orderGroupInfo.joinGroupUsers[index]"></v>

                    <v class="g1h" v-if="index === 0">团长</v>

                    <v class="c1o" v-if="!orderGroupInfo.joinGroupUsers[index]"></v>
                </v>
            </v>
            <button @tap="gotoShare" class="g1i" openType="share">立即邀请好友</button>
        </v>
    </view>
</template>

<script>
import cz from '../../e/bl/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        orderGroupInfo: [3, {}]
    },
    m: {
        close() {
            this.t('subscribe');
        },
        gotoShare() {
            this.t('gotoShare');
        }
    }
});
</script>
<style>
.ghm {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 24rpx 0rpx;
    position: relative;
}
.ghm button::after {
    border: 0rpx;
}
.ghm .g0- {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    height: 44rpx;
    line-height: 44rpx;
    margin-bottom: 8rpx;
}
.ghm .g1a {
    color: #151516;
}
.ghm .g1a,
.ghm .g1b {
    font-size: 28rpx;
    font-weight: 400;
    height: 40rpx;
    line-height: 40rpx;
}
.ghm .g1b {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: center;
    margin-top: 4rpx;
}
.ghm .g1b .g1c {
    color: #58595b;
}
.ghm .g1b .g1d {
    color: #ff6722;
    width: 130rpx;
}
.ghm .g1e {
    flex-direction: row;
    justify-content: space-around;
    margin-top: 34rpx;
    padding: 0rpx 44rpx;
    width: 600rpx;
}
.ghm .g1e,
.ghm .g1e .g1f {
    align-items: center;
    display: flex;
}
.ghm .g1e .g1f {
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 16rpx;
    height: 96rpx;
    justify-content: center;
    position: relative;
    width: 96rpx;
}
.ghm .g1e .g1f .c1o {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/6e6e.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.ghm .g1e .g1f .g1g {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    height: 100%;
    width: 100%;
}
.ghm .g1e .g1f .g1h {
    background: #ff6722;
    border: 2rpx solid #fff;
    border-radius: 18rpx;
    color: #fff;
    font-size: 24rpx;
    height: 38rpx;
    position: relative;
    right: -45rpx;
    text-align: center;
    top: -108rpx;
    width: 78rpx;
    z-index: 1;
}
.ghm .g1i {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 32rpx;
    height: 92rpx;
    line-height: 92rpx;
    margin: 24rpx 46rpx 0rpx;
    text-align: center;
    width: 500rpx;
}
</style>
