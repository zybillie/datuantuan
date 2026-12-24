<template>
    <view>
        <c @close="handleClose" :showClose="false">
            <v class="a4c">
                <v class="a4f">
                    <v class="a4e">
                        <text class="ka">{{ bizToastData.finalBonus }}</text>
                        元
                    </v>
                    <v class="abi">奖金2周内到账，可至个人中心账户查看</v>
                </v>
                <v @tap.native="handleClose" class="g0"></v>
                <v @tap.native="tM" class="btn"></v>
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
        handleClose() {
            this.t('close');
        },
        tM() {
            this.handleClose();
            (0, t.O)({
                url: t.L.summerRankActivity
            });
        }
    }
});
</script>
<style>
.a4c {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ebba.png.slim.png');
    height: 644rpx;
    position: relative;
    width: 586rpx;
}
.a4c,
.g0 {
    background-size: contain;
}
.g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0de2.png.slim.png');
    background-repeat: no-repeat;
    height: 48rpx;
    right: 0;
    top: -80rpx;
    width: 48rpx;
}
.btn,
.g0 {
    position: absolute;
}
.btn {
    bottom: 32rpx;
    height: 100rpx;
    left: 32rpx;
    right: 32rpx;
}
.a4f {
    position: absolute;
    top: 230rpx;
    width: 100%;
}
.abi {
    font-size: 20rpx;
    margin: 0 auto;
    text-align: center;
}
.a4e,
.abi {
    color: #ee5f45;
}
.a4e {
    align-items: baseline;
    display: flex;
    font-size: 40rpx;
    font-weight: 700;
    justify-content: center;
}
.a4e .ka {
    font-size: 84rpx;
    line-height: 1;
}
</style>
