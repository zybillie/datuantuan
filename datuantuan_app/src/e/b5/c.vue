<template>
    <view>
        <v @tap.native="qg" :class="'dw ' + (v2 ? 'ae1' : '') + ' '" :style="'height: ' + (usePlace ? navBarHeight : 0) + 'px'" v-if="show">
            <v
                :class="'fo ' + (_showHeader ? 'h4' : 'ae2') + ' ' + (hiddenBorder ? 'ae4' : '') + ' ' + (notFixed ? '' : 'ae3') + ' '"
                :style="
                    'padding-top: ' +
                    statusBarHeight +
                    'px; height: ' +
                    navBarHeight +
                    'px; ' +
                    (setHeaderPointerEventNone && !_showHeader ? 'pointer-events: none;' : '') +
                    ' ' +
                    (_showHeader && backgroundColor ? 'background-color:' + backgroundColor + ';' : '') +
                    ' ' +
                    (customeIndex ? 'z-index:' + customeIndex : '')
                "
            >
                <v class="ae5" :style="'padding-left: ' + (88 + boundaryPadding) + 'rpx;padding-right: ' + (menuSpace + boundaryPadding) + 'rpx;'" v-if="contentBoundary">
                    <v class="ae6" :style="'width: ' + (menuSpace - 88 - boundaryPadding) + 'rpx;'"></v>
                    <slot></slot>
                </v>
                <slot v-else></slot>
                <v
                    :class="'ae7 ' + (!_showHeader && !noHideTitleWithTop ? 'ae2' : '')"
                    :style="'color: ' + (titleColor && !_showHeader ? titleColor : showHeaderTitleColor ? showHeaderTitleColor : '#151516') + ';'"
                    v-if="title"
                >
                    {{ '个人主页' }}
                </v>
                <v class="ae8" v-else-if="useTitleLogo">
                    <a :src="imgUtil.getCDNImgURL('wx/e09a')" vClass="ae9"></a>
                </v>
                <v
                    @tap.native.stop.prevent="qf"
                    class="ae_"
                    :style="'padding-top: ' + statusBarHeight + 'px; height: ' + navBarHeight + 'px;'"
                    v-if="(!hideHome && !hasLastUrl) || showNvHomeButton"
                >
                    <v class="wk">
                        <v :class="useBottomHomeTip ? 'afb' : 'afa'" v-if="showHomeTip && !contentBoundary">{{ customHomeText || '回到首页' }}</v>
                        <a :src="avatar || imgUtil.getCDNImgURL('wx/e38a')" vClass="afc"></a>
                    </v>
                </v>
                <block v-if="(back || hasLastUrl) && !hideBack">
                    <v class="afe" v-if="showHeaderNavigationCapsule">
                        <v class="aff">
                            <v @tap.native.stop.prevent="backHandle" class="afh"></v>
                            <v @tap.native.stop.prevent="qd" class="afi"></v>
                            <a src="wx/0348" vClass="afg"></a>
                        </v>
                        <bq arrowClass="oe" @close="qc" popoverClass="afj" v-if="headerNavigationCapsuleVisible">
                            <e useNew @onImpr="lT($event, { nav: item })" :data-nav="item" v-for="(item, index) in headerNavList" :key="index">
                                <v @tap.native="qb($event, { nav: item })" class="afk" :data-nav="item">
                                    <a :src="item.image"></a>
                                    <text>{{ item.text }}</text>
                                </v>
                            </e>
                        </bq>
                    </v>
                    <v @tap.native.stop.prevent="backHandle" class="wj" :style="'padding-top: ' + statusBarHeight + 'px; height: ' + navBarHeight + 'px;'" v-else>
                        <v :class="'gp ' + (immersiveBack ? 'ae-' : '')"></v>
                    </v>
                </block>
            </v>
            <v class="observer-line"></v>
            <v class="afd" v-if="$gray.panduoduo">已染色</v>
            <a @tap.native="qh" src="wx/53d0" vClass="afl" v-if="showFontScaleGuide"></a>
        </v>
    </view>
</template>

<script>
import bq from '../c6/a';
import __wtu_imp_e from '../b1/b';
import __wtu_imp_a from '../bv/e';
var e;
var t;
var a = require('../../@babel/runtime/w');
var i = require('../../c');
var { store: s = {}, $apiCategory: r } = getApp();
var {
    main: { isCustom: o }
} = s.getState && s.getState();
var { statusBarHeight: n, titleBarHeight: p, navBarHeight: d, menuLeftRpx: h } = (0, i.H)();
var l = 'windows' === ((0, i.b4)() || {}).platform;
var m = 750 - h;
(t = e || (e = {}))[(t.NAV1000 = 1000)] = 'NAV1000';
t[(t.NAV1001 = 1001)] = 'NAV1001';
t[(t.NAV1002 = 1002)] = 'NAV1002';
t[(t.NAV1003 = 1003)] = 'NAV1003';
t[(t.NAV1004 = 1004)] = 'NAV1004';
t[(t.NAV1005 = 1005)] = 'NAV1005';
t[(t.NAV1006 = 1006)] = 'NAV1006';
t[(t.NAV1007 = 1007)] = 'NAV1007';
t[(t.NAV1008 = 1008)] = 'NAV1008';
t[(t.NAV1009 = 1009)] = 'NAV1009';
t[(t.NAV1010 = 1010)] = 'NAV1010';
var c = {
    id: e.NAV1009,
    text: '调大字体',
    image: 'https://promotion.pddpic.com/promo/ktt/wx/3d0d.png.slim.png',
    tracking: {
        extParams: {
            table_name: 9
        }
    }
};
var g = {
    id: e.NAV1010,
    text: '调小字体',
    image: 'https://promotion.pddpic.com/promo/ktt/wx/3d0d.png.slim.png',
    tracking: {
        extParams: {
            table_name: 10
        }
    }
};
(0, i.p)({
    b: [i.x],
    lastClickTime: void 0,
    observer: void 0,
    p: {
        v2: [2, false],
        noHideTitleWithTop: [2, false],
        notFixed: [2, false],
        useTitleLogo: [2, false],
        showHeader: [
            2,
            true,
            function (e) {
                e || this.hideHeader || this.resetObserver();
            }
        ],
        hideHeader: [2, false],
        usePlace: [2, false],
        isFixedTop: [2, true],
        back: [2, false],
        title: [0, ''],
        hideHome: [2, false],
        avatar: [0, ''],
        customBackHandle: [2, false],
        customHomeHandle: [2, false],
        customHomeText: [0, ''],
        hideBack: [2, false],
        useBottomHomeTip: [2, false],
        showHomeTip: [2, true],
        hiddenBorder: [2, false],
        titleColor: [0, '#151516'],
        enableScrollTop: [2, false],
        needResetOnShow: [2, false],
        setHeaderPointerEventNone: [2, false],
        immersiveBack: [2, false],
        showNvHomeButton: [2, false],
        backgroundColor: [0, ''],
        showHeaderTitleColor: [0, ''],
        customeIndex: [1, 0],
        observeTop: [1, 0],
        contentBoundary: [2, false],
        boundaryPadding: [1, 24],
        showHeaderNavigationCapsule: [2, false],
        headerNavigationCapsuleData: [
            3,
            {},
            function (t) {
                if (t) {
                    var s = ((t) => {
                        var { helpSellCopyActivity: s, isB: r, organizer: o } = t;
                        var n = (0, i.k)(o, 'userNo');
                        var p = {
                            id: e.NAV1000,
                            text: '首页',
                            image: 'https://promotion.pddpic.com/promo/ktt/wx/0539.png.slim.png',
                            pageUrl: i.L.index,
                            tracking: {
                                extParams: {
                                    table_name: 0
                                }
                            }
                        };
                        var d = {
                            id: e.NAV1001,
                            text: '联系团长',
                            image: 'https://promotion.pddpic.com/promo/ktt/wx/3b48.png.slim.png',
                            params: {
                                toUserNo: n
                            },
                            tracking: {
                                extParams: {
                                    table_name: 1
                                }
                            }
                        };
                        var h = {
                            id: e.NAV1002,
                            text: '搜索团购',
                            image: 'https://promotion.pddpic.com/promo/ktt/wx/ae46.png.slim.png',
                            pageUrl: i.L.indexSearch,
                            params: {
                                search_page_from: i.e0.captain,
                                user_no: n
                            },
                            tracking: {
                                extParams: {
                                    table_name: 2
                                }
                            }
                        };
                        var l = {
                            id: e.NAV1003,
                            text: '收藏与浏览',
                            image: 'https://promotion.pddpic.com/promo/ktt/wx/3706.png.slim.png',
                            pageUrl: i.L.viewHistory,
                            tracking: {
                                table_name: 3
                            }
                        };
                        var m = {
                            id: e.NAV1004,
                            text: '我的购物车',
                            image: 'https://promotion.pddpic.com/promo/ktt/wx/391b.png.slim.png',
                            pageUrl: i.L.shoppingCart,
                            tracking: {
                                extParams: {
                                    table_name: 4
                                }
                            }
                        };
                        var u = {
                            id: e.NAV1005,
                            text: '我的主页',
                            image: 'https://promotion.pddpic.com/promo/ktt/wx/e09f.png.slim.png',
                            pageUrl: i.L.captain,
                            params: {
                                user_no: n
                            },
                            tracking: {
                                extParams: {
                                    table_name: 5
                                }
                            }
                        };
                        var v = {
                            id: e.NAV1006,
                            text: '团长主页',
                            image: 'https://promotion.pddpic.com/promo/ktt/wx/e09f.png.slim.png',
                            pageUrl: i.L.captain,
                            params: {
                                user_no: n
                            },
                            tracking: {
                                extParams: {
                                    table_name: 8
                                }
                            }
                        };
                        var N = {
                            id: e.NAV1007,
                            text: '客服消息',
                            image: 'https://promotion.pddpic.com/promo/ktt/wx/3b48.png.slim.png',
                            pageUrl: i.L.chatCenter,
                            tracking: {
                                extParams: {
                                    table_name: 6
                                }
                            }
                        };
                        var b = {
                            id: e.NAV1008,
                            text: '我的团购',
                            image: 'https://promotion.pddpic.com/promo/ktt/wx/10fb.png.slim.png',
                            pageUrl: i.L.personal,
                            params: {
                                postion_to_activity_list: true
                            },
                            tracking: {
                                extParams: {
                                    table_name: 7
                                }
                            }
                        };
                        var k = [];
                        var x = [p, d, h, l, m];
                        var V = [v, d, h];
                        k = r ? [u, N, b] : s && s.status ? V : x;
                        Number((0, i.aF)(() => uni.getStorageSync('ktt-font-scale'), 0)) > 1 ? k.push(g) : k.push(c);
                        k.forEach((e) => {
                            var { tracking: t } = e;
                            if (t) {
                                e.tracking = a(
                                    a({}, t),
                                    {},
                                    {
                                        page_el_sn: r ? 9548390 : 9548389
                                    }
                                );
                            }
                        });
                        return k;
                    })(t);
                    this.s({
                        headerNavList: s
                    });
                    this.qi();
                }
            }
        ]
    },
    d: {
        show: o || l,
        statusBarHeight: n,
        titleBarHeight: p,
        navBarHeight: d,
        menuSpace: m,
        hasLastUrl: false,
        noHomeBtn: false,
        $gray: {
            panduoduo: false
        },
        _showHeader: false,
        headerNavigationCapsuleVisible: false,
        headerNavList: [],
        showFontScaleGuide: false
    },
    pageLifetimes: {
        show: function () {
            if (this.needResetOnShow) {
                this.resetObserver();
            }
        }
    },
    attached() {
        this.backHandle = (0, i.t)(this.backHandle);
        this.lastClickTime = null;
        var { lastUrl: e = '' } = (0, i.d$)() || {};
        if (e) {
            this.s({
                hasLastUrl: true
            });
        }
        if ('embedded' === r) {
            this.s({
                hideHome: true
            });
        }
        this.s({
            _showHeader: this.showHeader
        });
        this.showHeader || this.hideHeader || this.resetObserver();
    },
    detached() {
        this.lastClickTime = null;
        if (this.observer) {
            this.observer.disconnect();
        }
    },
    m: {
        lT(e) {
            var { nav: t } = (0, i.g)(e);
            var { tracking: a } = t;
            if (a) {
                this.$impr(a);
            }
        },
        qa() {
            var { headerNavList: t } = this;
            var a = t.map((t) => {
                var { id: a } = t;
                return a === e.NAV1010 ? c : a === e.NAV1009 ? g : t;
            });
            this.s({
                headerNavList: a
            });
        },
        qb(t) {
            var { nav: a } = (0, i.g)(t);
            var { pageUrl: s, params: r, id: o, tracking: n } = a;
            if (n) {
                this.$click(n);
            }
            s
                ? (0, i.O)({
                      url: a.pageUrl,
                      params: r
                  })
                : o === e.NAV1001
                ? this.t('goToChat')
                : o == e.NAV1009
                ? (this.t('enlargeFontScale'), this.qa())
                : o == e.NAV1010 && (this.t('resetFontScale'), this.qa());
            this.s({
                headerNavigationCapsuleVisible: false
            });
        },
        qc() {
            this.s({
                headerNavigationCapsuleVisible: false
            });
        },
        qd() {
            this.s({
                headerNavigationCapsuleVisible: true
            });
        },
        resetObserver() {
            this.observer = this.createIntersectionObserver({});
            this.observer
                .relativeToViewport({
                    top: (0, i.I)(this.observeTop) || 0
                })
                .observe('.observer-line', (e) => {
                    var { intersectionRatio: t } = e || {};
                    0 === t ? this.qe(true) : this.qe(false);
                });
        },
        qe(e) {
            var { _showHeader: t, showHeader: a, hideHeader: i } = this;
            (a && !i) ||
                t === e ||
                (this.s({
                    _showHeader: e
                }),
                this.t('showHeaderChange', {
                    show: e
                }));
        },
        qf() {
            this.customHomeHandle
                ? this.t('home')
                : (0, i.dz)({
                      url: i.L.index
                  });
        },
        backHandle() {
            if (this.customBackHandle) {
                this.t('back');
            } else {
                var { lastUrl: e } = (0, i.d$)();
                if (e) {
                    return (0, i.dy)();
                }
                (0, i.dz)({
                    url: i.L.index
                });
            }
        },
        qg() {
            var { enableScrollTop: e } = this;
            if (e) {
                if (this.lastClickTime) {
                    var t = Date.now();
                    if (t - this.lastClickTime < 300) {
                        this.handleScrollTop();
                    }
                    this.lastClickTime = t;
                } else {
                    this.lastClickTime = Date.now();
                }
            }
        },
        handleScrollTop() {
            var { _showHeader: e } = this;
            if (e) {
                uni.pageScrollTo({
                    scrollTop: 0
                });
            }
        },
        qh() {
            this.s({
                showFontScaleGuide: false
            });
            this.setCloudStorage({
                scene: 127,
                data: 1
            });
        },
        qi: (0, i._)(function () {
            var that = this;
            var t = (0, i.b4)();
            var a = 1;
            if ((0, i.aK)(t.SDKVersion, '2.20.1') >= 0) {
                var { fontSizeScaleFactor: s } = uni.getAppBaseInfo();
                a = s || 1;
            }
            if (!(a <= 1)) {
                return (0, i.G)(
                    (0, i.o)(function () {
                        return (0, i.f)(that.getCloudStorage(127), function (t) {
                            if (1 !== Number(t)) {
                                that.s({
                                    showFontScaleGuide: true
                                });
                            }
                        });
                    }, i.q)
                );
            }
        })
    }
});
</script>
<style></style>
