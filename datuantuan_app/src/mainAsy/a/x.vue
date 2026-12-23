<template>
    <view>
        <c @close="handleClose" closeType="act" exClsCloseIconStyle="a44">
            <v class="a43">
                <v class="dd">恭喜您本周在{{ bizToastData.cnt || '' }}个帮卖龙虎榜中成功上榜，赶快联系供货团长领取奖励吧！</v>
                <v @tap.native="handleConfirm" class="uo">去看看</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        bizToastData: [3, {}]
    },
    d: {},
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        handleConfirm() {
            this.t('close');
            (0, t.O)({
                url: t.L.helpSellRewardList
            });
        },
        handleClose() {
            this.t('close');
        }
    }
});
</script>
<style>
.a43 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4f42.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 742rpx;
    width: 620rpx;
}
.a43 .dd {
    color: #6e350a;
    font-size: 30rpx;
    line-height: 40rpx;
    padding: 434rpx 84rpx 0;
}
.a43 .uo {
    background: #07c160;
    border-radius: 12rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: 46rpx auto;
    text-align: center;
    width: 496rpx;
}
.a44 {
    right: 27rpx !important;
    top: 0 !important;
}
</style>
