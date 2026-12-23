<template>
    <view>
        <v class="hcw">
            <v class="t">支付成功!</v>
            <v class="hcx">
                <v class="d5p">
                    <j externalClass="aco" :src="goodsInfo.thumbnailUrl"></j>
                </v>
                <v class="cml">
                    <v class="a8x">
                        <v class="bnl"></v>
                        <v class="_a">{{ goodsInfo.goodsName }}</v>
                    </v>
                    <v class="hcy">
                        <text class="acl">¥</text>
                        {{ goodsInfo.fmtSkuPrice || 0 }}
                    </v>
                </v>
            </v>
            <button class="b-" openType="share">立即分享</button>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        goodsInfo: [3, {}]
    }
});
</script>
<style>
button,
button::after {
    border: none;
}
.hcw {
    padding: 12rpx 0 0;
    position: relative;
}
.hcw .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 8rpx;
    text-align: center;
}
.hcw .hcx {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    margin: 25rpx 32rpx;
    padding: 16rpx;
}
.hcw .hcx .d5p {
    border-radius: 4rpx;
    flex: none;
    height: 130rpx;
    overflow: hidden;
    width: 130rpx;
}
.hcw .hcx .d5p .aco {
    display: block;
    height: 100%;
    width: 100%;
}
.hcw .hcx .cml {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    padding-left: 16rpx;
}
.hcw .hcx .cml .a8x {
    align-items: center;
    display: flex;
    padding-top: 6rpx;
}
.hcw .hcx .cml .a8x .bnl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ffeb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 16rpx;
    width: 88rpx;
}
.hcw .hcx .cml .a8x ._a {
    color: #151516;
    font-size: 30rpx;
    line-height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 242rpx;
}
.hcw .hcx .cml .hcy {
    color: #ff6722;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    padding-top: 14rpx;
}
.hcw .hcx .cml .hcy .acl {
    font-size: 18rpx;
}
.hcw .b- {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    margin: 48rpx 32rpx 12rpx;
}
</style>
