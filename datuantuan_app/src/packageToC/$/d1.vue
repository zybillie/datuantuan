<template>
    <view>
        <v class="price-style apv">
            <text class="samll-price-style j5">¥</text>
            <text class="large-price-style j6">{{ yuan }}</text>
            <text class="samll-price-style j5" v-if="jiao">{{ '.' + jiao }}</text>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        price: [
            1,
            0,
            function (e) {
                if (e) {
                    var i = String(e);
                    var [s, r] = i.split('.');
                    this.s({
                        yuan: s,
                        jiao: r || ''
                    });
                }
            }
        ]
    },
    externalClasses: ['price-style', 'samll-price-style', 'large-price-style'],
    d: {
        yuan: '',
        jiao: ''
    }
});
</script>
<style>
.apv {
    align-items: baseline;
    display: flex;
}
.apv text {
    font-family: ktt-number;
}
.apv .j5 {
    font-size: 26rpx;
}
.apv .j6 {
    font-size: 38rpx;
}
</style>
