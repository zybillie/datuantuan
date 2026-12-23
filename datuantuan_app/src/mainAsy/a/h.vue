<template>
    <view>
        <c @close="handleClose" :showClose="false">
            <v :class="'a4c ' + (!rewardAuth ? 'a4d' : '')">
                <v class="a4e">
                    <text class="ka">{{ currBonus }}</text>
                    元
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
        bizToastData: [
            3,
            {},
            function (t) {
                var { currBonus: r = 0, rewardAuth: s = false } = t;
                this.s({
                    currBonus: r,
                    rewardAuth: s
                });
            }
        ]
    },
    d: {
        rewardAuth: false,
        currBonus: 0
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
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8fa7.png.slim.png');
    background-size: contain;
    height: 644rpx;
    position: relative;
    width: 586rpx;
}
.a4c.a4d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6e2a.png.slim.png');
}
.g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0de2.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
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
.a4e {
    align-items: baseline;
    color: #ee5f45;
    display: flex;
    font-size: 40rpx;
    font-weight: 700;
    justify-content: center;
    position: absolute;
    top: 262rpx;
    width: 100%;
}
.a4e .ka {
    font-size: 84rpx;
}
</style>
