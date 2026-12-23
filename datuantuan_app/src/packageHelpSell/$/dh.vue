<template>
    <view>
        <p show @close="close" title="帮卖龙虎榜活动说明">
            <v class="af8" slot="body">
                <scroll-view scrollY class="dd" style="height: 840rpx">
                    <v class="t af9">1.什么是帮卖龙虎榜</v>
                    <v class="dl">是一种帮卖奖励，可在一个设定的周期内帮卖团长的帮卖金额，对达标的帮卖团长进行奖励。</v>
                    <v class="dl">1.给帮卖团长设置对应的激励，使其可以为你帮卖更多金额；</v>
                    <v class="dl">2.使现有帮卖团长持续给你帮卖，提高帮卖团长粘性</v>
                    <v class="t">2.三大优势</v>
                    <v class="item-wrap">
                        <v class="item">
                            <a :src="imgUtil.getCDNImgURL('wx/9ccb')"></a>
                            <v>刺激帮卖</v>
                        </v>
                        <v class="item">
                            <a :src="imgUtil.getCDNImgURL('wx/030a')"></a>
                            <v>增强粘性</v>
                        </v>
                        <v class="item">
                            <a :src="imgUtil.getCDNImgURL('wx/f8ae')"></a>
                            <v>灵活配置</v>
                        </v>
                    </v>
                    <v class="t">3.如何设置</v>
                    <v class="item-wrap af-">
                        <v class="item aga">
                            <a :src="imgUtil.getCDNImgURL('wx/41a3')"></a>
                            <v>设置帮卖金额与统计区间</v>
                        </v>
                        <v class="ly"></v>
                        <v class="item aga">
                            <a :src="imgUtil.getCDNImgURL('wx/50e4')"></a>
                            <v>设置活动奖励</v>
                        </v>
                        <v class="ly"></v>
                        <v class="item aga">
                            <a :src="imgUtil.getCDNImgURL('wx/e79b')"></a>
                            <v>预览发布</v>
                        </v>
                    </v>
                    <block v-if="isGroupLhb">
                        <v class="t">4.如何发奖</v>
                        <v class="dl af_">
                            <text class="dm">1、发放奖励为(金额)：</text>
                            您将收到开奖通知消息，前往团长-我的帮卖团长-帮卖龙虎榜-龙虎榜详情，
                            <text>直接支付奖励金额，</text>
                            帮卖团长获奖后在余额内提现将
                            <text>收取千六手续费。</text>
                        </v>
                        <v class="dl">
                            <text class="dm">2、发放奖励为(其他)：</text>
                            您将收到开奖通知消息，前往团长-我的帮卖团长-帮卖龙虎榜-龙虎榜详情查看获奖名单，自行联系帮卖团长发放。
                        </v>
                    </block>
                </scroll-view>
                <v class="jr" v-if="showSetBtn">
                    <v @tap.native="handleSetLhb" class="agb">立即设置</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import t from '../../e/b4/a/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        showSetBtn: [2, true],
        isGroupLhb: [2, false]
    },
    d: {},
    m: {
        close() {
            this.t('close');
        },
        handleSetLhb() {
            this.t('handleSetLhb');
        }
    }
});
</script>
<style>
.af8 {
    background: #fff;
}
.af8 .dd {
    padding: 32rpx 32rpx 40rpx;
}
.af8 .dd .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 32rpx;
}
.af8 .dd .t.af9 {
    margin-bottom: 20rpx;
    margin-top: 0;
}
.af8 .dd .dl {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
}
.af8 .dd .dl text {
    color: #ff6722;
}
.af8 .dd .dl .dm {
    color: #58595b;
    font-weight: 700;
}
.af8 .dd .af_ {
    margin-top: 24rpx;
}
.af8 .dd .item-wrap {
    align-items: flex-start;
    display: flex;
    justify-content: space-between;
    margin-top: 32rpx;
    padding: 0 68rpx;
}
.af8 .dd .item-wrap.af- {
    padding: 0 4rpx;
}
.af8 .dd .item-wrap.af- .aga {
    width: 160rpx;
}
.af8 .dd .item-wrap.af- .ly {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f58d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 10rpx;
    margin: 32rpx 30rpx 0;
    width: 46rpx;
}
.af8 .dd .item-wrap .item {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.af8 .dd .item-wrap .item image {
    height: 84rpx;
    width: 84rpx;
}
.af8 .dd .item-wrap .item v,
.af8 .dd .item-wrap .item view {
    color: #58595b;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 12rpx;
}
.af8 .jr {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.af8 .jr .agb {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
</style>
