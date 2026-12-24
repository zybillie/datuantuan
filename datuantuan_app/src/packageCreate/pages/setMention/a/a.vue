<template>
    <view>
        <v class="hq9">
            <scroll-view scrollWithAnimation scrollX class="hq_" :scrollLeft="scrollLeft">
                <v class="hra">
                    <v
                        @tap.native="nn($event, { index })"
                        :class="'category-item ' + (selectCategoryId === item.categoryId + '' ? 'b8a' : '')"
                        :data-index="index"
                        v-for="(item, index) in tabs"
                        :key="index"
                    >
                        {{ item.categoryName }}
                    </v>
                </v>
            </scroll-view>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/a');
var e = require('../../../../@babel/runtime/w');
var i = require('../../../../c');
require('../../../../n/bh/a');
var a = (0, i.b4)().windowWidth;
(0, i.p)({
    p: {
        selectCategoryId: [0, ''],
        tabs: [4, [], function () {}]
    },
    d: {
        scrollLeft: 0
    },
    domInfo: {},
    lifetimes: {
        ready() {
            this.getLeft();
        }
    },
    m: {
        getLeft() {
            uni.createSelectorQuery()
                .in(this)
                .selectAll('.category-item')
                .boundingClientRect((i) => {
                    if (i) {
                        i.map((i) => {
                            var { width: a, left: r } = i;
                            var s = i.dataset.index;
                            this.domInfo = e(
                                e({}, this.domInfo || {}),
                                {},
                                t({}, s, {
                                    tabWidth: a,
                                    tabLeft: r
                                })
                            );
                        });
                    }
                })
                .exec();
        },
        nn(t) {
            var { index: e } = (0, i.g)(t);
            var { tabs: r } = this;
            if (r[e]) {
                this.t('select', {
                    category: r[e]
                });
            }
            if (this.domInfo && this.domInfo[e]) {
                var { tabWidth: s, tabLeft: o } = this.domInfo[e];
                this.s({
                    scrollLeft: o + s / 2 - a / 2
                });
            }
        }
    }
});
</script>
<style>
.hq9 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 80rpx;
    position: relative;
    width: 100%;
}
.hq9 .hq_,
.hra {
    height: 100%;
    white-space: nowrap;
}
.hra {
    color: #151516;
    font-size: 30rpx;
    padding-left: 30rpx;
    padding-right: 50rpx;
}
.hra .category-item {
    color: #58595b;
    display: inline-block;
    height: 100%;
    line-height: 80rpx;
    margin-right: 48rpx;
    position: relative;
}
.hra .b8a {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.hra .b8a::after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    right: 0;
}
::-webkit-scrollbar {
    color: transparent;
    height: 0;
    width: 0;
}
</style>
