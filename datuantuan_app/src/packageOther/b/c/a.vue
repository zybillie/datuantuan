<template>
    <view>
        <image @longpress="hD" @error="Pn" @load="imgLoad" @tap="handleviewImg" class="external-class" :mode="mode" :src="src" :style="style"></image>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var s = require('../../../c');
var t = 'https://promotion.pddpic.com/promo/ktt/wx/405e.png.slim.png';
(0, s.p)({
    externalClasses: ['external-class'],
    p: {
        src: [0, ''],
        mode: [0],
        style: [0, '']
    },
    d: {},
    m: {
        Pn() {
            var { src: s } = this;
            if (s !== t) {
                this.s({
                    src: t
                });
            }
        },
        imgLoad() {
            this.t('load');
        }
    }
});
</script>
<style></style>
