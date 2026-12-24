<template>
    <view>
        <el
            enableScrollTop
            hideBack
            hideHome
            needResetOnShow
            @showHeaderChange="Mp"
            @tap.native="Mq"
            :hiddenBorder="hsTabsStickied || !isBannerInHeader"
            :showHeader="false"
            :usePlace="!isBannerInHeader"
            :v2="!isBannerInHeader"
        >
            <v :class="'bhv ' + (showGrayModal ? 'b2j' : '')">
                <v class="ibo ibq">
                    <g
                        externalClass="un"
                        :src="
                            isBannerInHeader && !headerShown
                                ? 'https://promotion.pddpic.com/promo/ktt/wx/a095.png.slim.png'
                                : 'https://promotion.pddpic.com/promo/ktt/wx/615b.png.slim.png'
                        "
                    ></g>
                    <v
                        @tap.native.stop.prevent="Mn($event, { log: '4683512' })"
                        :class="'epk ' + (isBannerInHeader && !headerShown ? 'lw' : '')"
                        data-log="4683512"
                        :style="headerStyle.newSearchStyle"
                    >
                        <g externalClass="e2g" :src="imgUtil.getCDNImgURL('wx/ab4a')"></g>
                        <block v-if="ifShowText">
                            <swiper
                                circular
                                vertical
                                :autoplay="searchScrollWord.length > 1"
                                @animationfinish="Mo"
                                @touchmove.stop.prevent="doNothing"
                                class="kr"
                                :current="current"
                                interval="3000"
                                v-if="showScroll && searchScrollWord.length"
                            >
                                <swiper-item skipHiddenItemLayout class="l0" v-for="(item, index) in searchScrollWord" :key="index">
                                    <v class="bu3">{{ item.value }}</v>
                                </swiper-item>
                            </swiper>
                            <text v-else-if="!searchScrollWord.length">搜索</text>
                        </block>
                    </v>
                </v>
            </v>
        </el>
    </view>
</template>

<script>
import el from '../../../../../e/b5/c';
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var r = require('../../../../../c');
(0, r.p)({
    options: {
        styleIsolation: 'apply-shared'
    },
    b: [r.gO, r.cd],
    p: {
        isBannerInHeader: [2, false],
        headerShown: [2, false],
        headerStyle: [3, {}],
        navBarHeight: [1, 0],
        showGrayModal: [2, false],
        hsTabsStickied: [2, false]
    },
    d: {
        searchScrollWord: [],
        current: 0,
        showScroll: false,
        ifShowText: false
    },
    m: {
        Mn(e) {
            var s;
            var o;
            this.standardLogClick(e);
            var { searchScrollWord: a, current: h } = this;
            null === (s = this.$currentPage) ||
                void 0 === s ||
                s.$eventChannel.onceOnShow(320, (r) => {
                    this.s({
                        searchScrollWord: r,
                        current: 0,
                        showScroll: true
                    });
                });
            null === (o = this.$currentPage) || void 0 === o || o.$eventChannel.emitPromise(319, this.bk(a, h));
            (0, r.O)({
                url: r.L.indexSearch,
                params: {
                    search_page_from: r.e0.index
                },
                success: () => {
                    this.s({
                        showScroll: false
                    });
                }
            });
            (0, r.cr)();
        },
        Mo(r) {
            if ('autoplay' === r.detail.source) {
                this.s({
                    current: r.detail.current
                });
            }
        },
        Mp(e) {
            var { show: s } = (0, r.g)(e);
            this.t('headerShowChange', {
                show: s
            });
        },
        Mq() {
            this.t('pageClick');
        },
        refreshSearchWord() {
            this.Cg();
        },
        doNothing() {},
        Cg: (0, r._)(function () {
            var that = this;
            return (0, r.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_search_rec/shadow_words/shadow_words_list',
                        method: 'POST',
                        $e: true,
                        data: {
                            scene: 1
                        },
                        noRequestLog: true
                    })
                    .catch(() => {}),
                function (s) {
                    if (s && s.success) {
                        var o = s.result || {};
                        var { shadow_word_list: a = [] } = o;
                        that.s({
                            searchScrollWord:
                                a.map((e) => ({
                                    value: e,
                                    scene: r.g9.homepageRolling
                                })) || [],
                            current: 0
                        });
                    }
                    that.s({
                        showScroll: true,
                        ifShowText: true
                    });
                }
            );
        }),
        getCacheData() {
            var { searchScrollWord: r, showScroll: e } = this;
            return {
                searchScrollWord: r,
                showScroll: e
            };
        },
        restoreCacheData(r) {
            if (r && r.searchScrollWord && r.searchScrollWord.length) {
                this.s({
                    searchScrollWord: r.searchScrollWord,
                    showScroll: true,
                    ifShowText: true
                });
            }
        }
    }
});
</script>
<style></style>
