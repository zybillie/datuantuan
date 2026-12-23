<template>
    <view>
        <r style="display: contents">
            <el usePlace title="使用案例"></el>
            <v class="ck-">
                <v class="t gnr">什么是帮卖群发功能</v>
                <v class="gns"></v>
                <v class="dd dac">群发功能作为您批量触达团长的工具，可帮助您传达重要商品信息，以及激发其他帮卖团长开团，提升团购销量。</v>
                <v class="t gnt">群发优势</v>
                <v class="gnu">
                    <v class="item">
                        <v class="e6o gnv"></v>
                        <v class="c_a">及时通知</v>
                        <v class="dxh">传达售后信息</v>
                    </v>
                    <v class="item">
                        <v class="e6o gnw"></v>
                        <v class="c_a">营销触达</v>
                        <v class="dxh">转化帮卖，提升开团数量</v>
                    </v>
                </v>
            </v>
            <v class="ck-">
                <v class="t gnx">群发注意事项</v>
                <v class="dd v1">
                    <v class="gny">1、群发消息中包括文字（必填）、图片（选填）、供货团链接。您的群发消息将通过聊天系统，以及公众号通知发送至帮卖团长。</v>
                    <v class="gny">2、每天可以给已帮卖团长和未帮卖团长各发1次群发消息</v>
                    <v class="gny">3、帮卖团长可在聊天对话-设置-拒收该团长群发消息中屏蔽您的群发信息，建议您合理使用群发次数。</v>
                </v>
            </v>
            <t></t>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var r = require('../../../c');
var a = require('../../c');
var i = (0, r.u)('wx/401c');
(0, e.p)({
    pageProperties: a.bw,
    onShareAppMessage(e) {
        return r.gk.call(
            this,
            {},
            {
                shareinfo: {
                    imageUrl: i,
                    title: '点击查看帮卖群发规则',
                    path: r.L.msgGroupSendLanding
                }
            }
        );
    }
});
</script>
<style>
.ck- {
    background: #fff;
    border-radius: 12rpx;
    margin: 24rpx;
    padding: 0 32rpx;
}
.ck- .t {
    color: var(--theme-color-green, #07c160);
    font-size: 36rpx;
    font-weight: 700;
    line-height: 36rpx;
    text-align: center;
}
.ck- .dd {
    color: #58595b;
    font-size: 30rpx;
    line-height: 46rpx;
}
.gnr {
    padding: 60rpx 0 90rpx;
}
.gns {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/10de.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 262rpx;
    margin: 0 auto;
    width: 502rpx;
}
.gnt {
    padding: 56rpx 0 48rpx;
}
.gnu {
    padding-bottom: 44rpx;
}
.gnu,
.gnu .item {
    align-items: center;
    display: flex;
}
.gnu .item {
    flex: 1;
    flex-direction: column;
}
.gnu .c_a {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 42rpx;
    padding-top: 16rpx;
}
.gnu .dxh {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding-top: 8rpx;
}
.dac {
    padding-top: 58rpx;
}
.gnv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7618.png.slim.png');
}
.gnv,
.gnw {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 88rpx;
    width: 88rpx;
}
.gnw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b2c3.png.slim.png');
}
.gnx {
    padding: 48rpx 0 40rpx;
}
.v1 {
    padding-bottom: 48rpx;
}
.gny:not(:first-child) {
    padding-top: 32rpx;
}
</style>
