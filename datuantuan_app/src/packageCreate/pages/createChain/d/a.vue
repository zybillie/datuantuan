<template>
    <view>
        <scroll-view scrollWithAnimation scrollX class="bs0" :scrollLeft="scrollLeft">
            <v @tap.native="nn($event, { idx: index, value: item })" class="tab-container" :data-idx="index" :data-value="item" v-for="(item, index) in tabs" :key="index">
                <v :class="'tab-item ' + (selectTabKey === item ? 'bs2' : '')">{{ tabsInfo[item] }}({{ tabsMap[item].list.length }})</v>
            </v>
        </scroll-view>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../c');
require('../../../../n/bh/a');
var e = (0, t.b4)().windowWidth;
(0, t.p)({
    p: {
        tabs: [
            4,
            [],
            function () {
                this.GD();
            }
        ],
        tabsMap: [
            3,
            {},
            function (e) {
                var i = Object.keys(e);
                if (i.length) {
                    var s = {};
                    i.forEach((i) => {
                        var { displayCategoryName: a, categoryName: r } = e[i] || {};
                        var f = a || r || '';
                        var n = (0, t.eK)(f, 5);
                        s[i] = f === n ? f : n + '...';
                    });
                    this.s({
                        tabsInfo: s
                    });
                }
            }
        ],
        selectTabKey: [
            0,
            '',
            function (t) {
                this.GC({
                    idx: this.tabs.indexOf(t)
                });
            }
        ]
    },
    d: {
        scrollLeft: 0,
        tabsInfo: {}
    },
    m: {
        GC(t) {
            var { idx: i, offsetLeft: s = 0 } = t;
            if (0 === s) {
                for (var a = 0; a < i; a++) {
                    s += (this.widths || [])[a] || 0;
                }
            }
            var r = s + ((this.widths || [])[i] || 0) / 2 - e / 2;
            this.s({
                scrollLeft: r
            });
        },
        nn(e) {
            var { value: i, idx: s } = (0, t.g)(e);
            var a = e.currentTarget.offsetLeft || 0;
            this.GC({
                idx: s,
                offsetLeft: a
            });
            this.t('selectTabs', {
                value: i
            });
        },
        GD() {
            uni.createSelectorQuery()
                .in(this)
                .selectAll('.tab-container')
                .boundingClientRect((t) => {
                    if (t) {
                        this.widths = t.map((t) => t.width);
                    }
                })
                .exec();
        }
    },
    ready() {
        this.GD();
    }
});
</script>
<style>
.bs0 {
    background: #fff;
    height: 80rpx;
    vertical-align: middle;
    white-space: nowrap;
}
.tab-container {
    display: inline-block;
    padding: 0 36rpx;
}
.tab-item {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 80rpx;
    line-height: 80rpx;
    overflow: hidden;
    position: relative;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.tab-item.bs2 {
    color: var(--theme-color-green, #07c160);
    font-weight: 500;
}
.tab-item.bs2::after {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 2rpx;
    bottom: 0;
    content: '';
    display: inline-block;
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
::-webkit-scrollbar {
    color: transparent;
    height: 0;
    width: 0;
}
</style>
