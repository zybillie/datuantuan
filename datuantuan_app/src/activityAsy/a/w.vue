<template>
    <view>
        <p @close="hide" :show="show">
            <v class="hq" slot="body">
                <v class="cj">
                    <v class="t">快团团认证产品</v>
                    <v @tap.native="hide" class="bq"></v>
                </v>
                <v class="dd">
                    <v class="hr">
                        <text>6道</text>
                        流程严选，仅
                        <text>1%</text>
                        的商品能成为认证商品
                    </v>
                    <v class="hs">
                        <v class="ht" data-text="商家精选">
                            <a src="wx/e84b" vClass="hu"></a>
                        </v>
                        <v class="hv"></v>
                        <v class="ht">
                            <a src="wx/cafb" vClass="hu"></a>
                        </v>
                        <v class="hv"></v>
                        <v class="ht special">
                            <a src="wx/b391" vClass="hu"></a>
                        </v>
                        <v class="hv"></v>
                        <v class="ht">
                            <a src="wx/5358" vClass="hu"></a>
                        </v>
                        <v class="hv"></v>
                        <v class="ht">
                            <a src="wx/4a7b" vClass="hu"></a>
                        </v>
                    </v>
                    <v class="hw">
                        <v class="hx">商家精选</v>
                        <v class="hx">寄样试用</v>
                        <v class="hx">选品团队严选</v>
                        <v class="hx">用户试买</v>
                        <v class="hx">好评95%+</v>
                    </v>
                    <v class="hy">
                        <a src="wx/ffd9" vClass="hz"></a>
                    </v>
                    <v class="h0"></v>
                    <v class="h1">
                        成为认证商品，
                        <text>官方认证，品质百里挑一</text>
                    </v>
                    <a src="wx/ef22" vClass="h2"></a>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        show: [2, false]
    },
    m: {
        hide() {
            this.t('hide');
        }
    }
});
</script>
<style>
.hq {
    background-color: #fff;
    position: relative;
}
.hq .cj {
    align-items: center;
    border-bottom: 1px solid #f4f4f4;
    border-radius: 20rpx 20rpx 0 0;
    display: flex;
    height: 108rpx;
    justify-content: space-between;
    padding: 32rpx;
}
.hq .cj .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 48rpx;
}
.hq .cj .bq {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/1a4b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.hq .dd {
    padding: 32rpx;
}
.hq .dd .hr {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 42rpx;
}
.hq .dd .hr text {
    color: #07c160;
}
.hq .dd .hs {
    justify-content: space-between;
    margin-top: 48rpx;
}
.hq .dd .hs,
.hq .dd .hs .ht {
    align-items: center;
    display: flex;
}
.hq .dd .hs .ht {
    flex-direction: column;
    justify-content: center;
    position: relative;
}
.hq .dd .hs .ht .hu {
    height: 88rpx;
    width: 88rpx;
}
.hq .dd .hs .hv {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/92ad.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    width: 20rpx;
}
.hq .dd .hw {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.hq .dd .hw .hx {
    color: #58595b;
    font-size: 24rpx;
    left: 12rpx;
    line-height: 34rpx;
    margin-top: 16rpx;
    position: relative;
}
.hq .dd .hw .hx:first-child {
    left: 0;
}
.hq .dd .hy {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 32rpx;
}
.hq .dd .hy .hz {
    height: 32rpx;
    width: 48rpx;
}
.hq .dd .h0 {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/183e.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 42rpx;
    margin: 32rpx auto 0;
    width: 180rpx;
}
.hq .dd .h1 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 34rpx;
    margin-top: 24rpx;
    text-align: center;
}
.hq .dd .h1 text {
    color: #07c160;
}
.hq .dd .h2 {
    bottom: 0;
    height: 176rpx;
    position: absolute;
    right: 0;
    width: 156rpx;
}
</style>
