<template>
    <view>
        <p overHeader slow @close="handleItemCountPanelClose" :show="show" title="设置限购">
            <v class="gk" slot="body">
                <v class="_t">
                    <v
                        @tap.native.stop.prevent="handleMultiLimitBuyOption($event, { value: itemIndex })"
                        :class="'dn_ ' + (values[0] === itemIndex ? 'lz' : '')"
                        :data-value="itemIndex"
                        v-for="(item, itemIndex) in options[0]"
                        :key="itemIndex"
                    >
                        {{ item }}
                    </v>
                </v>
                <v class="_t dj" v-if="values[0] > 1">
                    <v class="dn-">商品数量</v>
                    <lc @change="handleLimitBuyCntChange" @prevent="Fn" :max="range[values[0]][1] || 200" :min="range[values[0]][0] || 1" :value="values[1] + 1"></lc>
                </v>
                <v class="ha">
                    <v @tap.native.stop.prevent="handleLimitBuyConfirm" class="aa">确定</v>
                    <v class="doa" :style="'height: ' + ($appData.areaBottom || 0) + 'rpx'"></v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import lc from '../../$/ds';
import __wtu_imp_a from '../../../e/bv/e';
var a = require('../../../@babel/runtime/w');
var t = require('../../../c');
var e = require('../../c');
(0, t.p)({
    p: {
        options: [4, [e.L, e.b[0]]],
        values: [4, [0, 0]],
        show: [2, false],
        extParams: [3, {}],
        range: [4, [[], [], [1, 200], [1, 200]]]
    },
    d: {
        MAX: void 0,
        MIN: void 0
    },
    m: {
        handleItemCountPanelClose() {
            this.t('close');
        },
        handleMultiLimitBuyOption(e) {
            var { extParams: i = {} } = this;
            var { value: s } = (0, t.g)(e);
            var h = 0 === s || 1 === s ? 0 : this.values[1];
            this.t(
                'optChange',
                a(
                    a({}, i),
                    {},
                    {
                        value: s,
                        values: [s, h]
                    }
                )
            );
        },
        handleLimitBuyCntChange(e) {
            var { extParams: i = {} } = this;
            var { value: s } = (0, t.g)(e);
            var { values: h } = this;
            this.t(
                'numChange',
                a(
                    a({}, i),
                    {},
                    {
                        value: s - 1,
                        values: [h[0], s - 1]
                    }
                )
            );
        },
        handleLimitBuyConfirm() {
            this.t('confirm');
        },
        Fn(a) {
            var { value: e } = (0, t.g)(a);
            var { MAX: i, MIN: s } = this;
            if (e > i) {
                this.$showToast({
                    title: '商品数量不能大于' + i
                });
            }
            if (e < s) {
                this.$showToast({
                    title: '商品数量不能小于' + s
                });
            }
        }
    }
});
</script>
<style>
.gk {
    z-index: 9999;
}
.gk ._t {
    background: #fff;
    display: flex;
    justify-content: space-around;
    padding: 40rpx 32rpx;
    width: 100%;
}
.gk ._t .dn_ {
    align-items: center;
    background: #f8f8f8;
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 52rpx;
    justify-content: center;
    width: 25%;
}
.gk ._t .dn_.lz {
    background: rgba(7, 193, 96, 0.12);
    color: #07c160;
    font-weight: 500;
}
.gk ._t .dn_:not(:last-child) {
    margin-right: 16rpx;
}
.gk .dj {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
}
.gk .dj .dn- {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
}
.gk .ha {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.gk .ha .aa {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.gk .ha .doa {
    width: 100%;
}
</style>
