<template>
    <view>
        <scroll-view scrollWithAnimation scrollX class="bs0 tabs-class" :scrollLeft="scrollLeft" :style="'height: ' + height + 'rpx'" v-if="!halfBetween">
            <slot v-if="customTabItem"></slot>
            <block v-else>
                <v
                    @tap.native="nn($event, { index, log: tabsMap[item].log, value: item })"
                    class="tab-container tab-item-container"
                    :data-index="index"
                    :data-log="tabsMap[item].log"
                    :data-value="item"
                    v-for="(item, index) in tabs"
                    :key="index"
                >
                    <v
                        :class="
                            'tab-item tab-item-class ' +
                            (selectTabKey === item ? ' bs2 active-tab-item' : ' normal-font inactive-tab-item') +
                            ' ' +
                            (showPop && tabsMap[item].popText ? 'bs1' : '')
                        "
                        :style="'height: ' + height + 'rpx; line-height: ' + height + 'rpx;'"
                    >
                        {{ tabsMap[item].formatName }}
                        <block v-if="showCnt">({{ tabsMap[item].visibleCount }})</block>
                        <v class="bs3" :style="'top: ' + (height / 2 - 21) + 'rpx'" v-if="showPop && tabsMap[item].popText">{{ tabsMap[item].popText }}</v>
                    </v>
                </v>
            </block>
        </scroll-view>
        <scroll-view scrollWithAnimation scrollX class="bs0 tabs-class" :scrollLeft="scrollLeft" :style="'height: ' + height + 'rpx'" v-if="halfBetween">
            <slot v-if="customTabItem"></slot>
            <block v-else>
                <v class="bs4" v-for="(item, index) in tabs" :key="index">
                    <v @tap.native="nn($event, { index, value: item })" class="tab-container tab-item-container" :data-index="index" :data-value="item">
                        <v
                            :class="
                                'tab-item tab-item-class ' +
                                (selectTabKey === item ? 'bs2' : ' normal-font inactive-tab-item') +
                                ' ' +
                                (showPop && tabsMap[item].popText ? 'bs1' : '')
                            "
                            :style="'height: ' + height + 'rpx; line-height: ' + height + 'rpx;'"
                        >
                            {{ tabsMap[item].formatName }}
                            <block v-if="showCnt">({{ tabsMap[item].visibleCount }})</block>
                            <v class="bs3" :style="'top: ' + (height / 2 - 15) + 'rpx'" v-if="showPop && tabsMap[item].popText">{{ tabsMap[item].popText }}</v>
                        </v>
                    </v>
                </v>
            </block>
        </scroll-view>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/a');
var e = require('../../@babel/runtime/w');
var a = require('../../c');
require('../../n/bh/a');
var i = (0, a.b4)().windowWidth;
(0, a.p)({
    externalClasses: ['tab-item-class', 'tab-item-container', 'normal-font', 'tabs-class', 'active-tab-item', 'inactive-tab-item'],
    p: {
        halfBetween: [2, false],
        showPop: [2, false],
        tabs: [4, []],
        tabsMap: [3, {}],
        selectTabKey: [
            0,
            '',
            function (t) {
                this.nm(t);
            }
        ],
        height: [1, 92],
        showCnt: [2, true],
        isInitScollLeft: [2, false],
        inPanel: [2, false],
        show: [
            2,
            false,
            function (t) {
                if (t && this.inPanel) {
                    this.getLeft();
                }
            }
        ],
        customTabItem: [2, false]
    },
    lifetimes: {
        ready() {
            this.domInfo = {};
            this.getLeft();
        }
    },
    d: {
        scrollLeft: 0
    },
    domInfo: {},
    m: {
        nm(t) {
            var e = this.domInfo;
            if (e && t && e[t]) {
                var { tabWidth: a, tabLeft: s } = e[t];
                this.s({
                    scrollLeft: s + a / 2 - i / 2
                });
            }
        },
        getLeft() {
            var { customTabItem: a, tabs: i } = this;
            uni.createSelectorQuery()
                .in(a ? wx : this)
                .selectAll('.tab-container')
                .boundingClientRect((s) => {
                    if (s) {
                        s.map((s) => {
                            var { width: n, left: l } = s;
                            var o = s.dataset.value;
                            (a && !(null == i ? void 0 : i.includes(o))) ||
                                (this.domInfo = e(
                                    e({}, this.domInfo),
                                    {},
                                    t({}, o, {
                                        tabWidth: n,
                                        tabLeft: l
                                    })
                                ));
                        });
                        if (this.isInitScollLeft) {
                            this.nm(this.selectTabKey);
                        }
                    }
                })
                .exec();
        },
        nn(t) {
            var { value: e, index: i, log: s } = (0, a.g)(t);
            this.t('onTabSelect', {
                value: e,
                index: i,
                log: s
            });
        }
    }
});
</script>
<style>
.bs0 {
    background: #fff;
    border-bottom: 1px solid #f4f4f4;
    padding: 0 32rpx;
    vertical-align: middle;
    white-space: nowrap;
}
.tab-container {
    display: inline-block;
    padding: 0 36rpx;
}
.tab-item {
    color: #9c9c9c;
    font-family: PingFangSC-Medium, PingFangSC;
    font-size: 32rpx;
    font-weight: 500;
    height: 32rpx;
    overflow: hidden;
    position: relative;
    word-break: break-all;
}
.bs1 {
    padding-right: 85rpx;
}
.tab-item.bs2 {
    color: var(--theme-color-green, #07c160);
}
.tab-item.bs2::after {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 2rpx;
    bottom: 2rpx;
    content: '';
    height: 4rpx;
    left: 0;
    width: 100%;
}
.bs3,
.tab-item.bs2::after {
    display: inline-block;
    position: absolute;
}
.bs3 {
    align-items: center;
    background: #ff6722;
    border-radius: 200rpx 200rpx 200rpx 0;
    color: #fff;
    display: flex;
    font-size: 22rpx;
    height: 30rpx;
    justify-content: center;
    right: 0;
    width: 80rpx;
}
::-webkit-scrollbar {
    color: transparent;
    height: 0;
    width: 0;
}
.bs4 {
    display: inline-block;
    display: inline-flex;
    justify-content: center;
    padding: 0 auto;
    width: 340rpx;
}
</style>
