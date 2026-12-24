<template>
    <view>
        <c @close="cancel" closeType="act">
            <v class="a6p">
                <v @tap.native="li" class="ve">《售后保障规则协议》</v>
                <v @tap.native="tY" class="btn">点击签署</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {},
    d: {},
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        li() {
            (0, t.a5)(t.a6.ktt_star_panelty);
        },
        tY: (0, t._)(function () {
            var that = this;
            return (0, t.f)((0, t.f8)([t.a6.ktt_star_panelty]), function (t) {
                if (t) {
                    that.cancel();
                } else {
                    that.$showToast({
                        title: '签署协议失败，请重试'
                    });
                }
            });
        }),
        cancel() {
            this.t('close');
        }
    }
});
</script>
<style>
.a6p {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f5c9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    height: 674rpx;
    padding-top: 466rpx;
    width: 562rpx;
}
.a6p .ve {
    color: var(--theme-color-green, #07c160);
    font-size: 30rpx;
    line-height: 1;
}
.a6p .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 84rpx;
    justify-content: center;
    margin-top: 46rpx;
    width: 466rpx;
}
</style>
