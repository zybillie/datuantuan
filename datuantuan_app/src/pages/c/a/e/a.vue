<template>
    <view>
        <scroll-view scrollWithAnimation scrollY class="column-classification-search-container" :scrollTop="scrollTop" :style="'max-height:' + goodsScrollCtnHeight + 'rpx'">
            <v id="goods-detail-column-tabs">
                <v
                    @tap.native="nn($event, { index, value: item })"
                    :class="'tab-container ' + (selectTabKey === item ? 'bs2' : '')"
                    :data-index="index"
                    :data-value="item"
                    v-for="(item, index) in tabs"
                    :key="index"
                >
                    <v class="tab-item">
                        <block v-if="isDebug">{{ index }}-</block>
                        {{ tabsMap[item].formatColumnName }}
                    </v>
                </v>
                <v class="h92"></v>
            </v>
        </scroll-view>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/a');
var e = require('../../../../@babel/runtime/w');
var i = require('../../../../c');
(0, i.p)({
    p: {
        isDebug: [2, false],
        tabs: [4, []],
        tabsMap: [3, {}],
        goodsScrollCtnHeight: [1, 0],
        selectTabKey: [
            0,
            '',
            function (t) {
                if (this.domInfo && t && this.domInfo[t]) {
                    var { tabHeight: e, tabTop: i } = this.domInfo[t];
                    this.s({
                        scrollTop: i + e / 2 - this.rootH / 2
                    });
                }
            }
        ]
    },
    domInfo: {},
    rootH: 0,
    lifetimes: {
        ready() {
            this.getLeft();
        }
    },
    d: {
        scrollTop: 0
    },
    m: {
        getLeft() {
            var i = uni.createSelectorQuery().in(this);
            i.select('.column-classification-search-container').boundingClientRect();
            i.selectAll('.tab-container').boundingClientRect();
            i.exec((i) => {
                if (i && 2 === i.length && i[0] && i[1]) {
                    var { top: o, height: a } = i[0];
                    this.rootH = a;
                    i[1].map((i) => {
                        var { height: a, top: n } = i;
                        var r = i.dataset.value;
                        this.domInfo = e(
                            e({}, this.domInfo),
                            {},
                            t({}, r, {
                                tabHeight: a,
                                tabTop: n - o
                            })
                        );
                    });
                }
            });
        },
        nn(t) {
            var { value: e, index: o } = (0, i.g)(t);
            this.t('onTabSelect', {
                value: e,
                index: o
            });
        }
    }
});
</script>
<style>
.column-classification-search-container {
    background: #fff;
    background: #f4f4f4;
    border-bottom: 2rpx solid #f4f4f4;
    display: flex;
    flex-direction: column;
    width: 160rpx;
}
.column-classification-search-container .tab-container {
    border-left: 6rpx solid transparent;
    padding: 32rpx 13rpx;
}
.column-classification-search-container .tab-container.bs2 {
    background: #fff;
    border-left: 6rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.column-classification-search-container .tab-container .tab-item {
    color: #151516;
    font-size: 26rpx;
    line-height: 32rpx;
    margin-left: -3rpx;
    max-height: 64rpx;
    overflow: hidden;
    position: relative;
    text-align: center;
    word-break: break-all;
}
.h92 {
    height: 118rpx;
}
::-webkit-scrollbar {
    color: transparent;
    height: 0;
    width: 0;
}
</style>
