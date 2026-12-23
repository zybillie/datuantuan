<template>
    <view>
        <c @close="P0" closeType="inner" :showClose="false">
            <v @tap.native="P0" class="hvi">
                <v class="hvj">团长已开通「微信客服」可点击按钮立即发起咨询</v>
                <a src="/static/packageOther/pages/chatDetail/c/wx/8f46.png" vClass="hvk"></a>
                <v class="hvl">立即咨询</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
var t = require('../../../../c');
(0, t.p)({
    p: {
        contactUrl: [0, '']
    },
    d: {},
    m: {
        P0() {
            (0, t.gr)({
                contactUrl: this.contactUrl
            });
        }
    }
});
</script>
<style>
.hvi {
    align-items: center;
    background-color: #fff;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.hvi .hvj {
    color: #151516;
    font-size: 34rpx;
    padding: 0 70rpx;
}
.hvi .hvk {
    height: 320rpx;
    margin-top: 40rpx;
    width: 500rpx;
}
.hvi .hvl {
    background-color: #07c160;
    border-radius: 4px;
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 40rpx;
    text-align: center;
    width: 516rpx;
}
</style>
