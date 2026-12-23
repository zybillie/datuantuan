<template>
    <view>
        <v class="dr9">
            <v class="dr_" v-if="disabled">{{ marketPriceYuan }}</v>
            <input
                @blur="agU"
                @input="marketPriceInput"
                class="dr_"
                :data-min="priceInterval[1]"
                data-min-message="划线价建议高于商品价格"
                data-target="marketPriceYuan"
                :data-unique="unique"
                placeholder="划线价建议高于商品价格"
                placeholderClass="c"
                style="font-size: 30rpx"
                type="digit"
                :value="marketPriceYuan"
                v-else
            />
        </v>
    </view>
</template>

<script>
import a from '../../../../../e/bv/e';
var i = require('../../../../../c');
(0, i.p)({
    b: [i.s],
    p: {
        disabled: [2, false],
        marketPriceYuan: [
            0,
            '',
            function (i) {
                this.s({
                    showThroughLine: !i
                });
            }
        ],
        priceInterval: [4, []],
        unique: [0, '']
    },
    d: {
        showThroughLine: true
    },
    m: {
        marketPriceInput(e) {
            var { value: h } = (0, i.g)(e);
            this.agV(h);
        },
        agU(e) {
            var { value: h, unique: r, target: s } = (0, i.g)(e);
            this.M(e);
            this.agV(h);
            this.t('onGoodsPriceModifyBlur', {
                value: h,
                unique: r,
                target: s
            });
        },
        agV(i) {
            var { showThroughLine: e } = this;
            if (e) {
                this.s({
                    showThroughLine: !i
                });
            }
            e ||
                i ||
                this.s({
                    showThroughLine: !i
                });
        }
    }
});
</script>
<style>
.dr9 {
    align-items: center;
    display: flex;
    position: relative;
    width: 400rpx;
}
.dr9 .dr_ {
    color: #58505b;
    font-size: 30rpx;
    line-height: 44rpx;
    padding: 0;
    width: 100%;
}
.dr9 .c {
    color: #9c9c9c;
    font-weight: 400 !important;
}
</style>
