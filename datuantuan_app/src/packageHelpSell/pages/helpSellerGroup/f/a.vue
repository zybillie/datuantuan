<template>
    <view>
        <p slow @close="close" :show="show" title="选择要添加的帮卖团长">
            <v class="hs8" slot="body">
                <scroll-view scrollY class="arz">
                    <ws @onChange="handleSelectChange" :curSelectMap="curSelectMap" :statusMap="statusMap"></ws>
                </scroll-view>
                <v class="jr">
                    <v @tap.native="submit" class="btn hk">
                        确定
                        <text v-if="curSelectSize">({{ curSelectSize }})</text>
                    </v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import __wtu_imp_t from '../../../../e/b4/a/a';
import ws from '../d/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
require('../../../../n/bh/a');
var t = require('../../../c');
(0, e.p)({
    b: [t.aQ],
    p: {
        show: [2, false],
        statusMap: [3, {}]
    },
    m: {
        close() {
            this.t('close');
        },
        submit() {
            var { curSelectMap: t, curSelectSize: c } = this;
            if (c <= 0) {
                (0, e.h)({
                    title: '请选择帮卖团长',
                    icon: 'none'
                });
            } else {
                this.s({
                    curSelectMap: {},
                    curSelectSize: 0
                });
                this.t('submit', {
                    curSelectMap: t
                });
            }
        }
    }
});
</script>
<style>
.hs8 {
    background: #fff;
    width: 100%;
}
.hs8 .arz {
    height: 960rpx;
}
.hs8 .jr {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.hs8 .jr .hk {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 702rpx;
}
</style>
