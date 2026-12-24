<template>
    <view>
        <scroll-view scrollWithAnimation scrollX class="ary external-class" :scrollLeft="scrollLeft">
            <v class="arz scroll-content-class">
                <v @tap.native="handleChange($event, { idx: index })" class="tab-item" :data-idx="index" v-for="(item, index) in tabs" :key="index">
                    <slot :name="index"></slot>
                </v>
                <slot name="sort-after-content"></slot>
            </v>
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
    externalClasses: ['external-class', 'scroll-content-class'],
    options: {
        multipleSlots: true
    },
    p: {
        tabs: [
            4,
            [],
            function (t) {
                if (null == t ? void 0 : t.length) {
                    this.getLeft();
                }
            }
        ],
        tabKeyName: [0, 'tabKey'],
        activeKey: [
            6,
            void 0,
            function () {
                this.scroll();
            }
        ]
    },
    d: {
        scrollLeft: 0
    },
    domInfo: null,
    lifetimes: {
        ready() {
            this.getLeft();
        }
    },
    m: {
        getLeft() {
            uni.createSelectorQuery()
                .in(this)
                .selectAll('.tab-item')
                .boundingClientRect((a) => {
                    if (a) {
                        a.map((a) => {
                            var { width: i, left: s } = a;
                            var l = a.dataset.idx;
                            this.domInfo = e(
                                e({}, this.domInfo),
                                {},
                                t({}, l, {
                                    tabWidth: i,
                                    tabLeft: s
                                })
                            );
                        });
                    }
                })
                .exec();
        },
        handleChange(t) {
            var { idx: e } = (0, a.g)(t);
            var { tabs: i } = this;
            this.t('change', {
                tab: i[e]
            });
        },
        scroll() {
            var { tabs: t, activeKey: e, tabKeyName: a } = this;
            var s = t.findIndex((t) => t[a] === e);
            if (this.domInfo && this.domInfo[s]) {
                var { tabWidth: l, tabLeft: n } = this.domInfo[s];
                this.s({
                    scrollLeft: n + l / 2 - i / 2
                });
            }
        }
    }
});
</script>
<style>
.ary {
    background-color: #fff;
    border-bottom: 1px solid #f4f4f4;
    width: 100%;
}
.ary .arz {
    align-items: stretch;
    display: flex;
}
.ary .arz .tab-item {
    flex-shrink: 0;
    position: relative;
}
</style>
