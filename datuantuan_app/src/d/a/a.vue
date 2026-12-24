<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="swiperItem" v-if="false">
            <v class="l0">
                <e useNew @onImpr="lT($event, { bannerId: displayBanners[index].id, idx: 0 })" :data-banner-id="displayBanners[index].id" :data-idx="0">
                    <v
                        @tap.native="lU($event, { bannerInfo: displayBanners[index], idx: 0 })"
                        :class="'l1 ' + (!isInHeader ? 'l2' : '')"
                        :data-banner-info="displayBanners[index]"
                        :data-idx="0"
                        :style="'background-image: url(' + displayBanners[index].imageUrl + ')'"
                    ></v>
                    <v
                        @tap.native="lV($event, { bannerId: displayBanners[index].id, idx: 0 })"
                        :class="'fp ' + (isInHeader ? 'lw' : '')"
                        :data-banner-id="displayBanners[index].id"
                        :data-idx="0"
                        v-if="displayBanners[index].canClose"
                    ></v>
                </e>
            </v>
        </block>
        <v
            :class="'lv external-class ' + (isInHeader ? 'lw' : '')"
            :style="isInHeader ? 'margin-top: ' + (kttHeader.navBarHeightRpx > 168 ? 0 : kttHeader.navBarHeightRpx - 168) + 'rpx' : ''"
            v-if="displayBanners && displayBanners.length > 0"
        >
            <block v-if="displayBanners.length > 1">
                <swiper circular :autoplay="autoPlay" @change="handleChange" :class="'e7 ' + (isInHeader ? 'lw' : '')" :indicatorDots="false">
                    <swiper-item v-for="(item, index) in displayBanners" :key="index">
                        <!-- parse <template is="swiperItem" :data="{displayBanners:displayBanners,index:index,isInHeader:isInHeader}"></template> -->
                        <block name="swiperItem">
                            <v class="l0">
                                <e useNew @onImpr="lT($event, { bannerId: displayBanners[index].id, idx: index })" :data-banner-id="displayBanners[index].id" :data-idx="index">
                                    <v
                                        @tap.native="lU($event, { bannerInfo: displayBanners[index], idx: index })"
                                        :class="'l1 ' + (!isInHeader ? 'l2' : '')"
                                        :data-banner-info="displayBanners[index]"
                                        :data-idx="index"
                                        :style="'background-image: url(' + displayBanners[index].imageUrl + ')'"
                                    ></v>
                                    <v
                                        @tap.native="lV($event, { bannerId: displayBanners[index].id, idx: index })"
                                        :class="'fp ' + (isInHeader ? 'lw' : '')"
                                        :data-banner-id="displayBanners[index].id"
                                        :data-idx="index"
                                        v-if="displayBanners[index].canClose"
                                    ></v>
                                </e>
                            </v>
                        </block>
                    </swiper-item>
                </swiper>
                <v :class="'lx ' + (isInHeader ? 'lw' : '')">
                    <v :class="'ly ' + (current === index ? 'lz' : '')" v-for="(item, index) in displayBanners" :key="index"></v>
                </v>
            </block>
            <!-- parse <template is="swiperItem" :data="{displayBanners:displayBanners,index:0,isInHeader:isInHeader}" v-else></template> -->
            <block name="swiperItem" v-if="false" v-else>
                <v class="l0">
                    <e useNew @onImpr="lT($event, { bannerId: displayBanners[index].id, idx: 0 })" :data-banner-id="displayBanners[index].id" :data-idx="0">
                        <v
                            @tap.native="lU($event, { bannerInfo: displayBanners[index], idx: 0 })"
                            :class="'l1 ' + (!isInHeader ? 'l2' : '')"
                            :data-banner-info="displayBanners[index]"
                            :data-idx="0"
                            :style="'background-image: url(' + displayBanners[index].imageUrl + ')'"
                        ></v>
                        <v
                            @tap.native="lV($event, { bannerId: displayBanners[index].id, idx: 0 })"
                            :class="'fp ' + (isInHeader ? 'lw' : '')"
                            :data-banner-id="displayBanners[index].id"
                            :data-idx="0"
                            v-if="displayBanners[index].canClose"
                        ></v>
                    </e>
                </v>
            </block>
        </v>
    </view>
</template>

<script>
import __wtu_imp_e from '../../e/b1/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/a');
var a = require('../../c');
require('../../n/bh/a');
var r = e(e({}, +a.bA.page_sn, a.bC.activityBanner), +a.bD.page_sn, 3584168);
(0, a.p)({
    b: [a.Z],
    externalClasses: ['external-class'],
    p: {
        displayBanners: [
            4,
            [],
            function () {
                this.reset();
            }
        ],
        isInHeader: [2, false]
    },
    d: {
        current: 0,
        autoPlay: true
    },
    pageLifetimes: {
        show() {
            this.s({
                autoPlay: false
            });
        },
        hide() {
            this.s({
                autoPlay: false
            });
        }
    },
    closedBannerIds: [],
    m: {
        lT(e) {
            var n;
            var { bannerId: s, idx: i } = (0, a.g)(e);
            var t = +((null === (n = this.$currentPage) || void 0 === n ? void 0 : n.pageProperties.page_sn) || a.bA.page_sn);
            this.$impr({
                page_el_sn: r[t],
                extParams: {
                    banner_id: s,
                    bidx: i
                }
            });
        },
        lU(e) {
            var n;
            var { bannerInfo: s, idx: i } = (0, a.g)(e);
            var t = +((null === (n = this.$currentPage) || void 0 === n ? void 0 : n.pageProperties.page_sn) || a.bA.page_sn);
            this.$click({
                page_el_sn: r[t],
                extParams: {
                    banner_id: s.id,
                    bidx: i
                }
            });
            if (s && s.jumpUrl && 0 === s.jumpUrl.indexOf('/')) {
                if (uni.canIUse('showRedPackage')) {
                    var l = (0, a.bB)(s.jumpUrl).rp_url || '';
                    if (l) {
                        return void uni.showRedPackage({
                            url: l
                        });
                    }
                }
                (0, a.O)({
                    url: s.jumpUrl
                });
            }
        },
        reset() {
            var { displayBanners: e, current: a } = this;
            this.s({
                displayBanners: e,
                current: a > e.length - 1 ? 0 : a,
                autoPlay: (null == e ? void 0 : e.length) > 1
            });
        },
        handleChange(e) {
            var { current: r } = (0, a.g)(e);
            this.s({
                current: r
            });
        },
        lV(e) {
            var { bannerId: r } = (0, a.g)(e);
            a.J.trigger(326, r);
            var n = (0, a.aF)(() => JSON.parse(a.w.getStorageSync('103')), []);
            a.w.setStorageSync('103', JSON.stringify(n.concat([r])));
        }
    }
});
</script>
<style>
@import '@/d/a/a.css';
</style>
