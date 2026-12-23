<template>
    <view>
        <p show slow @close="close" title="规格属性">
            <v class="hqw" slot="body">
                <v class="af-">
                    <mv :curSkuPropMap="curSkuPropMap" :goodsPropDataMp="goodsPropDataMp" id="skuPropertyFeatures" :skuPropertyList="skuPropertyList"></mv>
                </v>
                <v class="jr">
                    <v @tap.native="confirm" class="btn">确认</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import mv from '../f/a';
import p from '../../../../e/b7/c';
import __wtu_imp_t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        curSkuPropMap: [3, {}],
        skuPropertyList: [4, []],
        goodsPropDataMp: [3, {}]
    },
    skuPropertyContent: null,
    d: {},
    m: {
        close() {
            this.t('close');
        },
        confirm() {
            var t = this.G6();
            if (t) {
                var r = t.checkPropertyValue();
                if (r) {
                    return void this.$showToast({
                        title: r
                    });
                }
                var e = t.getSubmitData();
                this.t('submit', {
                    skuPropertyList: e
                });
            }
        },
        G6() {
            this.skuPropertyContent || (this.skuPropertyContent = this.zpSelectComponent('#skuPropertyFeatures'));
            return this.skuPropertyContent;
        }
    }
});
</script>
<style>
.hqw {
    background: #fff;
}
.af- {
    min-height: 500rpx;
}
.jr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 702rpx;
}
</style>
