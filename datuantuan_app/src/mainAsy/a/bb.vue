<template>
    <view>
        <c showClose @close="close" closeType="inner">
            <v class="a6e">
                <v class="t">风险提醒</v>
                <v class="dd">{{ content }}</v>
                <v @tap.native="handleConfirm" class="btn">去提交资料</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../@babel/runtime/a');
var i = require('../../c');
var e = t(t({}, 4, '您的店铺存在风险，请提交相关材料资质审核'), 5, '您的资质审核被驳回，请修改后重新提交');
(0, i.p)({
    p: {
        content: [0, ''],
        type: [
            1,
            0,
            function (t) {
                this.initData(t);
            }
        ]
    },
    m: {
        initData(t) {
            this.s({
                content: e[t]
            });
        },
        close() {
            this.t('close');
        },
        handleConfirm() {
            this.close();
            (0, i.O)({
                url: i.L.riskCaptainReview
            });
        }
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    }
});
</script>
<style>
.a6e {
    align-items: center;
    background: #fff;
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    font-size: 24rpx;
    height: auto;
    padding: 48rpx 0;
    width: 580rpx;
}
.a6e .t {
    color: #151516;
    font-size: 34rpx;
    margin-bottom: 24rpx;
    text-align: center;
}
.a6e .t::before {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/711b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 43rpx 43rpx;
    content: '';
    display: inline-block;
    height: 43rpx;
    margin-right: 6.75rpx;
    vertical-align: bottom;
    width: 43rpx;
}
.a6e .dd {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 40rpx;
    margin-bottom: 40rpx;
    text-align: center;
    width: 500rpx;
}
.a6e .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 500rpx;
}
</style>
