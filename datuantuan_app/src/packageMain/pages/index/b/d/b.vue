<template>
    <view>
        <v class="hq9">
            <e useNew log="7354991">
                <v class="ibr" style="width: 100vw">
                    <scroll-view enableFlex scrollWithAnimation scrollX :scrollLeft="innerScrollLeft" style="display: flex; height: 60rpx">
                        <e useNew @onImpr="onImpr($event, { cateId: item.cateId })" :data-cate-id="item.cateId" v-for="(item, index) in list" :key="index">
                            <v
                                @tap.native="onItemClick($event, { cateId: item.cateId, index, tagId: 'item-' + index })"
                                :class="'ibt ' + (active === item.cateId ? 'category-item-active' : '')"
                                :data-cate-id="item.cateId"
                                :data-index="index"
                                :id="'item-' + index"
                                :style="active === item.cateId ? item.activeTabStyle : item.tabStyle"
                            >
                                <g externalClass="a0n" :externalStyle="item.iconStyle || ''" :src="item.icon" v-if="item.icon"></g>
                                <g :externalStyle="item.textImgStyle" :src="item.textImg" v-if="item.textImg"></g>
                                <text :style="item.textStyle" v-else>{{ item.cateName }}</text>
                            </v>
                        </e>
                        <v class="ibu">1</v>
                    </scroll-view>
                </v>
            </e>
        </v>
    </view>
</template>

<script>
import g from '../../../../../e/bz/d';
import e from '../../../../../e/b1/b';
import a from '../../../../../e/bv/e';
var t = require('../../../../../c');
(0, t.p)({
    options: {
        styleIsolation: 'apply-shared'
    },
    p: {
        tab: [1, 0],
        list: [4, []],
        active: [1, 0],
        scrollLeft: [1, 0]
    },
    d: {
        innerScrollLeft: 0
    },
    observers: {
        scrollLeft(t) {
            if (t !== this.innerScrollLeft) {
                this.s({
                    innerScrollLeft: t
                });
            }
        }
    },
    m: {
        onItemClick(e) {
            var { cateId: r, index: i } = (0, t.g)(e);
            if (r !== this.active) {
                this.Mr(i, e.currentTarget.offsetLeft);
                this.t('select', {
                    cateId: r
                });
            }
        },
        onImpr(e) {
            var { cateId: r } = (0, t.g)(e);
            this.t('impr', {
                cateId: r
            });
        },
        Mr(e, r) {
            var { windowWidth: i } = uni.getSystemInfoSync();
            var s = uni.createSelectorQuery().in(this);
            s.select('#item-' + e).boundingClientRect();
            s.exec((e) => {
                if (e[0]) {
                    var { width: s } = e[0];
                    var c = r + s / 2 - i / 2 + (0, t.I)(20);
                    this.s({
                        innerScrollLeft: c
                    });
                }
            });
        }
    }
});
</script>
<style></style>
