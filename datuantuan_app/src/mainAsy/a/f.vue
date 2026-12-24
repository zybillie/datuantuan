<template>
    <view>
        <v class="gm wrap-class">
            <v
                @tap.native="afX($event, { value: index + 1 })"
                :class="'a4a star-class ' + (index + 1 <= value ? 'lz' : '')"
                :data-value="index + 1"
                v-for="(item, index) in MAX_STAR_NUMBER"
                :key="index"
            ></v>
            <v class="a4b text-class" v-if="COMMENTS_LEVEL_MAP[value]">{{ COMMENTS_LEVEL_MAP[value] }}</v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var a = require('../../c');
(0, a.p)({
    externalClasses: ['wrap-class', 'star-class', 'text-class'],
    p: {
        value: [1, 0],
        onlyLook: [2, false]
    },
    d: {
        MAX_STAR_NUMBER: 5,
        COMMENTS_LEVEL_MAP: {
            0: '',
            1: '非常差',
            2: '很差',
            3: '一般',
            4: '很好',
            5: '非常好'
        }
    },
    m: {
        afX(s) {
            if (!this.onlyLook) {
                var e = (0, a.g)(s, 'value');
                this.t('onValueChange', e);
            }
        }
    }
});
</script>
<style>
.gm {
    align-items: center;
    display: flex;
}
.gm .a4a {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0a28.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 56rpx;
    width: 56rpx;
}
.gm .a4a.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2049.png.slim.png');
}
.gm .a4a:not(:first-of-type) {
    margin-left: 16rpx;
}
.gm .a4b {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-left: 24rpx;
}
</style>
