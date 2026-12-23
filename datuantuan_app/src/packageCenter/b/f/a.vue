<template>
    <view>
        <v class="ck0">
            <v class="t">开启会员功能，仅需3步</v>
            <v class="ct-">
                <v :class="'cr- ' + (step === 1 ? 'cuc' : '')">
                    <v class="cua">1</v>
                    <v class="cub">设置成长值</v>
                </v>
                <v class="d"></v>
                <v :class="'cr- ' + (step === 2 ? 'cuc' : '')">
                    <v class="cua">2</v>
                    <v class="cub">设置会员等级权益</v>
                </v>
                <v class="d"></v>
                <v :class="'cr- ' + (step === 3 ? 'cuc' : '')">
                    <v class="cua">3</v>
                    <v class="cub">预览分组</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var t = require('../../../c');
var p = require('../../c');
(0, t.p)({
    p: {
        step: [1, 1]
    },
    d: {},
    attached() {
        this.onImpr();
    },
    m: {
        onImpr() {
            var t;
            var { step: e } = this;
            if (1 === e) {
                t = p.t.imprStep1;
            } else {
                if (2 === e) {
                    t = p.t.imprStep2;
                } else {
                    if (3 === e) {
                        t = p.t.imprStep3;
                    }
                }
            }
            if (t) {
                this.$impr({
                    page_el_sn: t
                });
            }
        }
    }
});
</script>
<style>
.ck0 {
    background-color: #fff;
}
.ck0 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    padding: 28rpx 0;
    text-align: center;
}
.ck0 .ct- {
    display: flex;
    justify-content: space-between;
    padding: 0 56rpx 28rpx;
}
.ck0 .ct- .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cf48.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.ck0 .ct- .cr- {
    flex-direction: column;
}
.ck0 .ct- .cr-,
.ck0 .ct- .cr- .cua {
    align-items: center;
    display: flex;
    justify-content: center;
}
.ck0 .ct- .cr- .cua {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4737.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    color: #fff;
    font-size: 28rpx;
    font-weight: 500;
    height: 40rpx;
    width: 40rpx;
}
.ck0 .ct- .cr- .cub {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 500;
    margin-top: 16rpx;
}
.ck0 .ct- .cr-.cuc .cub {
    color: var(--theme-color-green, #07c160);
}
.ck0 .ct- .cr-.cuc .cua {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b028.png.slim.png');
}
</style>
