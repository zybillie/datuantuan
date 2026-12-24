<template>
    <view>
        <c useDefaultBg @close="handleClose" :showClose="false">
            <v class="a4c"></v>
            <v @tap.native="handleClose" class="g0"></v>
            <v class="gr">仅团长可见</v>
            <v class="jr">
                <button @tap="afZ" class="gx" :data-invite-action="inviteAction.INVITE" openType="share" v-if="canShare">
                    <v class="at3"></v>
                    <v class="a1v">绑定团长赚钱</v>
                </button>
                <button @tap="afZ" class="gx" v-else>
                    <v class="at3"></v>
                    <v class="a1v">绑定团长赚钱</v>
                </button>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var i = require('../../c');
(0, i.p)({
    p: {
        canShare: [2, true]
    },
    d: {
        inviteAction: i.f6
    },
    m: {
        handleClose() {
            this.t('close');
        },
        afZ() {
            this.$click({
                page_el_sn: 4552169
            });
            this.t('invite');
        }
    },
    lifetimes: {
        attached() {
            this.$impr({
                page_el_sn: 4552168
            });
            this.t('onConfirmCommonToast');
        }
    }
});
</script>
<style>
.a4c {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a028.png.slim.png');
    border-radius: 16rpx;
    height: 934rpx;
    width: 590rpx;
}
.a4c,
.g0 {
    background-size: 100% 100%;
}
.g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d124.png.slim.png');
    height: 58rpx;
    right: -34rpx;
    top: -28rpx;
    width: 58rpx;
}
.g0,
.gr {
    position: absolute;
}
.gr {
    background-color: #ffd089;
    border-radius: 16rpx 0 16rpx 0;
    color: #ff4a00;
    font-size: 22rpx;
    left: 0;
    line-height: 1;
    padding: 6rpx 12rpx;
    top: 0;
}
.jr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/90d0.png.slim.png');
    background-size: 100% 100%;
    bottom: 28rpx;
    height: 126rpx;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 522rpx;
}
.jr .gx {
    align-items: flex-start;
    background-color: initial;
    border: none;
    display: flex;
    height: 100%;
    justify-content: center;
    width: 100%;
}
.jr .gx::after {
    content: none;
}
.jr .gx .at3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3535.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 50rpx;
    margin-right: 14rpx;
    top: 30rpx;
    width: 50rpx;
}
.jr .gx .a1v,
.jr .gx .at3 {
    display: inline-block;
    position: relative;
}
.jr .gx .a1v {
    color: #fff;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 34rpx;
    top: 40rpx;
}
</style>
