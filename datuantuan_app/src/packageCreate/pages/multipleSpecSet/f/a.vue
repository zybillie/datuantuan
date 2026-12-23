<template>
    <view>
        <v class="hq7">
            <v class="aga" v-for="(item, index) in skuPropertyList" :key="index">
                <v class="bz0">
                    {{ item.desc }}
                    <text v-if="skuPropRequire.isPropertyRequired(item, goodsPropDataMp)">*</text>
                </v>

                <input
                    @blur="handleStandardBlur"
                    @input="L"
                    class="dlx"
                    data-maxlength="100"
                    data-maxlength-message="不能超过100个字"
                    :data-path="'skuPropMap.' + item.name"
                    :placeholder="'请输入' + item.desc"
                    placeholderClass="aam"
                    :value="skuPropMap[item.name]"
                />
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../e/bv/e';
var r = require('../../../../c');
var a = require('../../../c');
(0, r.p)({
    b: [r.s],
    p: {
        skuPropertyList: [4, []],
        goodsPropDataMp: [3, {}],
        curSkuPropMap: [
            3,
            {},
            function (r) {
                if (r) {
                    this.s({
                        skuPropMap: r
                    });
                }
            }
        ]
    },
    d: {
        skuPropMap: {}
    },
    m: {
        checkPropertyValue() {
            var { skuPropertyList: e, skuPropMap: t, goodsPropDataMp: p } = this;
            var s = new r.bN();
            (e || []).forEach((r) => {
                var { name: e, desc: u } = r;
                var o = t[e] || '';
                if ((0, a.dy)(r, p)) {
                    s.add('required', o, '请输入' + u);
                }
            });
            return s.validate();
        },
        getSubmitData() {
            var { skuPropMap: r, skuPropertyList: a } = this;
            return (a || []).map((a) => {
                var { name: e } = a;
                return {
                    name: e,
                    values: r[e] || ''
                };
            });
        }
    }
});
</script>
<style>
.hq7 {
    background: #fff;
}
.aga {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx 32rpx;
}
.aga .bz0 {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
    padding-right: 40rpx;
    width: 176rpx;
}
.aga .bz0 text {
    color: #ff6722;
}
.aga .dlx {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 42rpx;
    line-height: 1;
    width: 500rpx;
}
.aga .aam {
    color: #9c9c9c;
}
</style>
