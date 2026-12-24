<template>
    <view>
        <p show slow @close="close" :title="batterySpecItem.specName">
            <v class="hqv" slot="body">
                <v class="ds7">
                    <v
                        @tap.native="G5($event, { name: item })"
                        :class="'ds9 ' + (selectedFixedSpecMap[item] ? 'lz' : '')"
                        :data-name="item"
                        v-for="(item, index) in batterySpecItem.specAttrs"
                        :key="index"
                    >
                        {{ item }}
                    </v>
                </v>
                <v class="jr">
                    <v @tap.native="handleConfirm" class="btn">确认</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import __wtu_imp_t from '../../../../e/b4/a/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/a');
var t = require('../../../../c');
(0, t.p)({
    p: {
        batterySpecItem: [3, {}],
        selectedFixedSpecMap: [3, {}]
    },
    d: {},
    lifetimes: {
        attached() {}
    },
    m: {
        G5(a) {
            var { name: s } = (0, t.g)(a);
            var { selectedFixedSpecMap: i } = this;
            this.s(e({}, 'selectedFixedSpecMap.' + s, !i[s]));
        },
        handleConfirm() {
            var { batterySpecItem: e, selectedFixedSpecMap: t } = this;
            var a = (e.specAttrs || []).filter((e) => t[e]);
            if (a.length) {
                this.t('handleAdd', {
                    selectList: a,
                    parentName: e.specName
                });
            } else {
                this.$showToast({
                    title: '请至少选择一个规格属性'
                });
            }
        },
        close() {
            this.t('handleClose');
        }
    }
});
</script>
<style>
.hqv {
    background: #fff;
}
.hqv .ds7 {
    flex-wrap: wrap;
    padding: 32rpx;
}
.hqv .ds7,
.hqv .ds9 {
    align-items: center;
    display: flex;
}
.hqv .ds9 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 16rpx;
    width: 218rpx;
}
.hqv .ds9:nth-child(3n + 1) {
    margin-left: 0;
}
.hqv .ds9:nth-child(n + 4) {
    margin-top: 16rpx;
}
.hqv .ds9.lz {
    background: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.hqv .jr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.hqv .jr .btn {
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
