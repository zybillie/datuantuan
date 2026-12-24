<template>
    <view>
        <v class="hn1">
            <v @tap.native="E4" class="t">
                设置会员成长值
                <v class="d3_"></v>
            </v>
            <v class="ep2">
                <v class="gk">
                    <v class="dl">首次订阅</v>
                    <v class="aga">
                        <text>奖励</text>
                        <input @blur="E3" @input="changeSubscribeValue" class="hn2" placeholder="请输入" placeholderClass="c" type="number" :value="subscribeValue" />
                        <text>成长值</text>
                    </v>
                </v>
            </v>
            <v class="ep2">
                <v class="gk">
                    <v class="dl">每购买1元</v>
                    <v class="aga">
                        <text>奖励</text>
                        <input @blur="E2" @input="changeBuyValue" class="hn2" placeholder="请输入" placeholderClass="c" type="number" :value="buyValue" />
                        <text>成长值</text>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = require('../../../../c');
require('../../../../n/bh/a');
(0, e.p)({
    p: {
        buyValue: [0, ''],
        subscribeValue: [0, '']
    },
    m: {
        changeBuyValue(e) {
            this.t('changeBuyValue', {
                value: e.detail.value
            });
        },
        E2(a) {
            var { value: l } = a.detail;
            if (!/^\+?[1-9]\d*$/.test(l) || parseFloat(l) > 100 || parseFloat(l) < 1) {
                (0, e.h)({
                    title: '请输入1-100之内的整数成长值',
                    icon: 'none'
                });
            }
            this.t('changeBuyValue', {
                value: a.detail.value
            });
        },
        changeSubscribeValue(e) {
            this.t('changeSubscribeValue', {
                value: e.detail.value
            });
        },
        E3(a) {
            var { value: l } = a.detail;
            if (!/^\+?[1-9]\d*$/.test(l) || parseFloat(l) > 999 || parseFloat(l) < 1) {
                (0, e.h)({
                    title: '请输入1-999内的整数成长值',
                    icon: 'none'
                });
            }
            this.t('changeSubscribeValue', {
                value: a.detail.value
            });
        },
        E4() {
            e.w.showModal({
                title: '成长值是什么？',
                content: '成长值就像是超市购物积分，购买金额越多，获得的成长值也就越多。此处可设置成长值的获得方式。',
                showCancel: false,
                confirmText: '知道了',
                confirmColor: '#07C160'
            });
        }
    }
});
</script>
<style>
.hn1 {
    background: #fff;
    margin-top: 24rpx;
    padding: 32rpx;
    width: 100%;
}
.hn1 .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
    margin-bottom: 24rpx;
}
.hn1 .t .d3_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b4e0.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    margin-left: 8rpx;
    width: 36rpx;
}
.hn1 .ep2 {
    margin-bottom: 24rpx;
}
.hn1 .ep2,
.hn1 .ep2 .gk {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.hn1 .ep2 .gk {
    background: rgba(0, 0, 0, 0.04);
    border-radius: 8rpx;
    padding: 20rpx 24rpx;
    width: 100%;
}
.hn1 .ep2 .gk .dl {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
}
.hn1 .ep2 .gk .aga {
    align-items: center;
    background: #fff;
    border-radius: 4px;
    display: flex;
    height: 86rpx;
    justify-content: space-between;
    padding: 0 16rpx;
}
.hn1 .ep2 .gk .aga text {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
}
.hn1 .ep2 .gk .aga .hn2 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 86rpx;
    margin-left: 16rpx;
    margin-right: 8rpx;
    padding: 28rpx 0;
    text-align: right;
    width: 144rpx;
}
.hn1 .ep2 .gk .aga .c {
    color: #9c9c9c;
}
</style>
