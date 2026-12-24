<template>
    <view>
        <v class="h67">
            <v @tap.native.stop.prevent="Yf" :class="'h68 ' + (number <= min ? 'ab' : '')"></v>
            <v class="h6_">
                <f3 customInput focus @blur="handleBlur" @input="handleInput" class="item-input" :inputValue="numValue" inputareaClass="h6-" type="number"></f3>
            </v>
            <v @tap.native.stop.prevent="Ye" :class="'h69 ' + (number >= max ? 'ab' : '')"></v>
        </v>
    </view>
</template>

<script>
import f3 from '../../../$/de';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        min: [1, 0],
        max: [1, 0],
        number: [
            1,
            0,
            function (e) {
                this.s({
                    numValue: e
                });
            }
        ]
    },
    d: {
        numValue: 0
    },
    m: {
        handleInput(a) {
            var { value: u } = (0, e.g)(a);
            this.s({
                numValue: Number(u)
            });
        },
        Ye() {
            var { number: e, max: a } = this;
            var u = Number(e);
            if (u < a) {
                this.t('change', {
                    number: u + 1
                });
            }
        },
        Yf() {
            var { number: e, min: a } = this;
            var u = Number(e);
            if (u > a) {
                this.t('change', {
                    number: u - 1
                });
            }
        },
        handleBlur(a) {
            var { value: u } = (0, e.g)(a);
            var { min: n, max: m } = this;
            var t = Number(u);
            if (t <= m && t >= n) {
                this.t('change', {
                    number: t
                });
            } else {
                this.s({
                    numValue: m
                });
                this.t('change', {
                    number: m
                });
            }
        }
    }
});
</script>
<style>
.h67 {
    align-items: center;
    display: flex;
}
.h67 .h68 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5dce.png.slim.png');
}
.h67 .h68,
.h67 .h69 {
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 44rpx;
    width: 48rpx;
}
.h67 .h69 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f8d6.png.slim.png');
}
.h67 .ab {
    opacity: 0.3;
}
.h67 .h6_ {
    padding: 0 8rpx;
    width: 92rpx;
}
.h6-,
.h67 .h6_ {
    font-size: 28rpx;
    font-weight: 700;
    text-align: center;
}
.h6- {
    background-color: initial;
    min-width: 68rpx;
    width: 76rpx;
}
</style>
