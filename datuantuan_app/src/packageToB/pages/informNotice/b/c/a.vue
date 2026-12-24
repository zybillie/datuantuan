<template>
    <view>
        <c @close="close" :canBgClose="false" closeType="inner">
            <v class="ak3">
                <v class="cj">短信确认</v>
                <v class="dt3">
                    <v class="bq3 ghc">
                        <v class="lj">预计发送：</v>
                        <v class="ghb">
                            <v>
                                <text class="gg-">{{ smsBalanceInfo.expectSmsCnt }}</text>
                                条
                            </v>
                        </v>
                    </v>
                    <v class="bq3 ghd">
                        <v class="ghb">
                            <g externalClass="h" :src="curUserInfo.avatar"></g>
                            <v class="amt">{{ curUserInfo.nickName }}</v>
                            <v class="gxe">
                                账户余额：
                                <text class="ghe">
                                    <text class="gg-">{{ smsBalanceInfo.balanceSmsCnt }}</text>
                                    条
                                </text>
                            </v>
                            <v @tap.native.stop.prevent="openBalanceExplainModal" class="d3_" v-if="isSelf"></v>
                        </v>
                    </v>
                </v>
                <v @tap.native="handleConfirm" class="ban">确认</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../../e/b4/e/a';
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var e = require('../../../../../c');
(0, e.p)({
    p: {
        smsBalanceInfo: [3, {}],
        curUserInfo: [3, {}],
        isSelf: [2, false]
    },
    d: {},
    lifetimes: {
        attached() {
            this.handleConfirm = (0, e.t)(this.handleConfirm);
        }
    },
    m: {
        close() {
            this.t('close');
        },
        openBalanceExplainModal() {
            this.$showModal({
                content: '历史发送失败的短信条数会归还到账户余额',
                showCancel: false,
                confirmText: '我知道了',
                isInPage: true
            });
        },
        handleConfirm() {
            this.t('confirm');
        }
    }
});
</script>
<style>
.ak3 {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.ak3 .cj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.ak3 .dt3 {
    margin-top: 40rpx;
}
.ak3 .dt3 .bq3 {
    align-items: center;
    display: flex;
}
.ak3 .dt3 .bq3:not(:first-child) {
    margin-top: 24rpx;
}
.ak3 .dt3 .bq3 .lj {
    color: #58595b;
    flex-shrink: 0;
    font-size: 28rpx;
    line-height: 1;
    white-space: nowrap;
    width: 136rpx;
}
.ak3 .dt3 .bq3 .ghb {
    flex-grow: 1;
}
.ak3 .dt3 .bq3.ghc .ghb {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.ak3 .dt3 .bq3.ghd .ghb {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    line-height: 36rpx;
    overflow: hidden;
    white-space: nowrap;
}
.ak3 .dt3 .bq3.ghd .ghb .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 40rpx;
    overflow: hidden;
    width: 40rpx;
}
.ak3 .dt3 .bq3.ghd .ghb .amt {
    color: #151516;
    margin-left: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ak3 .dt3 .bq3.ghd .ghb .gxe {
    color: #58595b;
    flex-shrink: 0;
    font-weight: 700;
}
.ak3 .dt3 .bq3.ghd .ghb .gxe .ghe {
    color: #151516;
}
.ak3 .dt3 .bq3.ghd .ghb .d3_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ade8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 36rpx;
    margin-left: 8rpx;
    width: 36rpx;
}
.ak3 .ban {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 32rpx;
    text-align: center;
}
.gg- {
    font-family: ktt-number;
    font-weight: 400;
}
</style>
