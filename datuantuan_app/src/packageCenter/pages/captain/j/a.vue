<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="hla">
                <v class="t">
                    <text>{{ helpInfo.nickname }}</text>
                    邀请你成为他的专属帮卖团长
                </v>
                <v class="e1_">
                    <v class="gm">
                        <j externalClass="h" :src="helpInfo.avatar"></j>
                        <v class="j2">{{ helpInfo.nickname }}</v>
                    </v>
                    <v class="bbm">
                        <v class="gn">
                            <v class="ka">
                                {{ helpInfo.extraSupplyRate }}
                                <text>%</text>
                            </v>
                            <v>专属佣金比例</v>
                        </v>
                        <v class="h9"></v>
                        <v class="gn">
                            <v class="ka">
                                <text>￥</text>
                                {{ helpInfo.helpSellAmount }}
                            </v>
                            <v>已为他帮卖金额</v>
                        </v>
                    </v>
                </v>
                <v class="ct1">
                    成为专属帮卖后，可享有
                    <text>{{ helpInfo.extraSupplyRate }}%</text>
                    的专属佣金，但专属帮卖最多拥有
                    <text>2位</text>
                    供货团长
                </v>
                <v class="jr">
                    <v @tap.native="close" class="btn _">我再想想</v>
                    <v @tap.native="Da" class="btn">接受邀请</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import j from '../../../../e/b6/b';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        helpInfo: [3, {}]
    },
    m: {
        Da() {
            this.t('confirm');
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.hla {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
}
.hla .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin: 0 auto;
    text-align: center;
    width: 420rpx;
}
.hla .t text {
    display: inline-block;
    max-width: 340rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: top;
    white-space: nowrap;
}
.hla .e1_ {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 32rpx;
    padding: 32rpx 0;
    width: 500rpx;
}
.hla .e1_ .gm {
    align-items: center;
    display: flex;
    padding: 0 24rpx;
}
.hla .e1_ .gm .h {
    border-radius: 8rpx;
    height: 72rpx;
    width: 72rpx;
}
.hla .e1_ .gm .j2 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 42rpx;
    margin-left: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 360rpx;
}
.hla .e1_ .bbm {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 52rpx;
}
.hla .e1_ .bbm .gn {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex: 1;
    flex-direction: column;
    font-size: 26rpx;
    line-height: 1;
}
.hla .e1_ .bbm .gn .ka {
    color: #151516;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 1;
    margin-bottom: 12rpx;
}
.hla .e1_ .bbm .gn .ka text {
    font-size: 30rpx;
    font-weight: 700;
}
.hla .e1_ .bbm .h9 {
    background: rgba(0, 0, 0, 0.03);
    height: 56rpx;
    width: 2rpx;
}
.hla .ct1 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 20rpx;
}
.hla .ct1 text {
    color: #ff6722;
}
.hla .jr {
    justify-content: space-between;
    margin-top: 40rpx;
    width: 100%;
}
.hla .jr,
.hla .jr .btn {
    align-items: center;
    display: flex;
}
.hla .jr .btn {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 240rpx;
}
.hla .jr .btn._ {
    background: #fff;
    border: 2rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
</style>
