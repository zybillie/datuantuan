<template>
    <view>
        <c useDefaultBg @close="handleClose" closeType="inner">
            <v class="bxb">
                <v class="t">帮卖关系迁移邀请</v>
                <v class="dl">{{ bizToastData.originInfo.nickName }}邀请你继续为其新账号帮卖</v>
                <a mode="aspectFill" :src="bizToastData.originInfo.avatar" vClass="h"></a>
                <v class="j">{{ bizToastData.originInfo.nickName }}</v>
                <v @tap.native="vz" class="bxc">
                    <v class="bxd">去迁移</v>
                </v>
                <v @tap.native="vy" class="bxe">
                    <v class="skip-text">暂不处理</v>
                    <a src="https://promotion.pddpic.com/promo/ktt/779c55fd-be52-4397-a108-a8a0102e497b.png.slim.png" vClass="d"></a>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
var t = require('../../../c');
(0, t.p)({
    p: {
        bizToastData: [3, {}]
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        handleClose() {
            this.t('close');
        },
        vy() {
            this.handleClose();
            this.$showToast({
                title: '可在【个人中心-团长管理-我的供货团长】页面重新查看邀请通知',
                icon: 'none',
                duration: 3000
            });
        },
        vz() {
            this.handleClose();
            (0, t.fL)('ktt_help_sell_invite');
        }
    }
});
</script>
<style>
.bxb {
    padding: 40rpx 40rpx 30rpx;
}
.bxb .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 600;
    line-height: 46rpx;
}
.bxb .dl,
.bxb .t {
    text-align: center;
}
.bxb .dl {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 42rpx;
    margin-top: 16rpx;
}
.bxb .h {
    border: 2rpx solid #ddd;
    border-radius: 12rpx;
    display: block;
    height: 136rpx;
    margin: 36rpx auto 0;
    width: 136rpx;
}
.bxb .j {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
    margin: 18rpx auto 0;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 156rpx;
}
.bxb .bxc {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    display: flex;
    height: 90rpx;
    justify-content: center;
    margin-top: 36rpx;
}
.bxb .bxc .bxd {
    color: #fff;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 46rpx;
    text-align: center;
}
.bxb .bxe {
    align-items: center;
    color: #797979;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 28rpx;
    margin-top: 30rpx;
}
.bxb .bxe .d {
    height: 20rpx;
    margin-left: 6rpx;
    margin-top: 4rpx;
    width: 12rpx;
}
</style>
