<template>
    <view>
        <v class="cf external-class" v-if="showIcon">
            <v @tap.native="openLuckyWheel" :class="'cg ' + (chance === 0 && orderChance > 0 ? 'ch' : '')"></v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    externalClasses: ['external-class'],
    p: {
        chance: [1, 0],
        status: [1, e.M.DOING],
        orderChance: [1, 1]
    },
    d: {
        ActivityStatus: e.M,
        showIcon: true
    },
    lifetimes: {
        attached() {
            this.t('fixedIconShow', {
                lwWidget: true
            });
        }
    },
    m: {
        openLuckyWheel() {
            this.t('openLuckyWheel');
        },
        ac1() {
            this.s({
                showIcon: false
            });
        }
    }
});
</script>
<style>
.cf {
    display: flex;
    justify-content: center;
}
.cf .cg {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5540.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    width: 108rpx;
}
.cf .cg.ch {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/adeb.png.slim.png');
}
</style>
