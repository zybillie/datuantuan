$gwx10_XC_50 = (function (
    _,
    _v,
    _n,
    _p,
    _s,
    _wp,
    _wl,
    $gwn,
    $gwl,
    $gwh,
    wh,
    $gstack,
    $gwrt,
    gra,
    grb,
    TestTest,
    wfor,
    _ca,
    _da,
    _r,
    _rz,
    _o,
    _oz,
    _1,
    _1z,
    _2,
    _2z,
    _m,
    _mz,
    nv_getDate,
    nv_getRegExp,
    nv_console,
    nv_parseInt,
    nv_parseFloat,
    nv_isNaN,
    nv_isFinite,
    nv_decodeURI,
    nv_decodeURIComponent,
    nv_encodeURI,
    nv_encodeURIComponent,
    $gdc,
    nv_JSON,
    _af,
    _gv,
    _ai,
    _grp,
    _gd,
    _gapi,
    $ixc,
    _ic,
    _w,
    _ev,
    _tsd
) {
    return function (path, global) {
        if (typeof global === 'undefined') {
            if (typeof __GWX_GLOBAL__ === 'undefined') {
                global = {};
            } else {
                global = __GWX_GLOBAL__;
            }
        }
        if (typeof __WXML_GLOBAL__ === 'undefined') {
            __WXML_GLOBAL__ = {};
        }
        __WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
        var e_ = {};
        if (typeof global.entrys === 'undefined') {
            global.entrys = {};
        }
        e_ = global.entrys;
        var d_ = {};
        if (typeof global.defines === 'undefined') {
            global.defines = {};
        }
        d_ = global.defines;
        var f_ = {};
        if (typeof global.modules === 'undefined') {
            global.modules = {};
        }
        f_ = global.modules || {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_50 || [];
        function gz$gwx10_XC_50_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '拼团功能介绍']);
                Z([
                    [2, '!'],
                    [[7], [3, 'onlyC']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'tab']],
                    [1, 'b']
                ]);
                Z([3, 'd8j']);
                Z([3, 'handleRuleBtnImpr']);
                Z(z[2]);
                Z(z[4]);
                Z(z[2]);
                Z([[7], [3, 'showRule']]);
                Z([3, 'closeRuleDialog']);
                Z([3, 'inner']);
                Z([1, false]);
                Z([3, 'border-radius: 16rpx;overflow: hidden;']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_50 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_50 = true;
        var x = ['./packageCreate/pages/groupBuyGuide/groupBuyGuide.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_50_1();
            var eJ6B = _n('r');
            _rz(z, eJ6B, 'style', 0, e, s, gg);
            var oN6B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eJ6B, oN6B);
            var bK6B = _v();
            _(eJ6B, bK6B);
            if (_oz(z, 2, e, s, gg)) {
                bK6B.wxVkey = 1;
            }
            var oL6B = _v();
            _(eJ6B, oL6B);
            if (_oz(z, 3, e, s, gg)) {
                oL6B.wxVkey = 1;
                var fO6B = _n('v');
                _rz(z, fO6B, 'class', 4, e, s, gg);
                var hQ6B = _n('e');
                _rz(z, hQ6B, 'bind:onImpr', 5, e, s, gg);
                _(fO6B, hQ6B);
                var oR6B = _n('t');
                _(fO6B, oR6B);
                var cP6B = _v();
                _(fO6B, cP6B);
                if (_oz(z, 6, e, s, gg)) {
                    cP6B.wxVkey = 1;
                    var cS6B = _n('t');
                    _(cP6B, cS6B);
                }
                cP6B.wxXCkey = 1;
                cP6B.wxXCkey = 3;
                _(oL6B, fO6B);
            } else {
                oL6B.wxVkey = 2;
                var oT6B = _n('v');
                _rz(z, oT6B, 'class', 7, e, s, gg);
                var aV6B = _n('t');
                _(oT6B, aV6B);
                var lU6B = _v();
                _(oT6B, lU6B);
                if (_oz(z, 8, e, s, gg)) {
                    lU6B.wxVkey = 1;
                    var tW6B = _n('t');
                    _(lU6B, tW6B);
                }
                lU6B.wxXCkey = 1;
                lU6B.wxXCkey = 3;
                _(oL6B, oT6B);
            }
            var xM6B = _v();
            _(eJ6B, xM6B);
            if (_oz(z, 9, e, s, gg)) {
                xM6B.wxVkey = 1;
                var eX6B = _mz(z, 'c', ['bindclose', 10, 'closeType', 1, 'disableScroll', 2, 'styles', 3], [], e, s, gg);
                _(xM6B, eX6B);
            }
            bK6B.wxXCkey = 1;
            oL6B.wxXCkey = 1;
            oL6B.wxXCkey = 3;
            oL6B.wxXCkey = 3;
            xM6B.wxXCkey = 1;
            xM6B.wxXCkey = 3;
            _(r, eJ6B);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        if (path && e_[path]) {
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx10_XC_50';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                try {
                    main(env, {}, root, global);
                    _tsd(root);
                } catch (err) {
                    console.log('CatchClause', err);
                    console.log('CatchClause', err);
                    console.log(err);
                }
                g = '';
                return root;
            };
        }
    };
})(
    __g.a,
    __g.b,
    __g.c,
    __g.d,
    __g.e,
    __g.f,
    __g.g,
    __g.h,
    __g.i,
    __g.j,
    __g.k,
    __g.l,
    __g.m,
    __g.n,
    __g.o,
    __g.p,
    __g.q,
    __g.r,
    __g.s,
    __g.t,
    __g.u,
    __g.v,
    __g.w,
    __g.x,
    __g.y,
    __g.z,
    __g.A,
    __g.B,
    __g.C,
    __g.D,
    __g.E,
    __g.F,
    __g.G,
    __g.H,
    __g.I,
    __g.J,
    __g.K,
    __g.L,
    __g.M,
    __g.N,
    __g.O,
    __g.P,
    __g.Q,
    __g.R,
    __g.S,
    __g.T,
    __g.U,
    __g.V,
    __g.W,
    __g.X,
    __g.Y,
    __g.Z,
    __g.aa
);
if (__vd_version_info__.delayedGwx || false) {
    $gwx10_XC_50();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/groupBuyGuide/groupBuyGuide.wxml'] = [$gwx10_XC_50, './packageCreate/pages/groupBuyGuide/groupBuyGuide.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/groupBuyGuide/groupBuyGuide.wxml'] = $gwx10_XC_50('./packageCreate/pages/groupBuyGuide/groupBuyGuide.wxml');
}
__wxRoute = 'packageCreate/pages/groupBuyGuide/groupBuyGuide';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/groupBuyGuide/groupBuyGuide.js';
define(
    'packageCreate/pages/groupBuyGuide/groupBuyGuide.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var e = require('../../$/a5');
        var a = require('../../c');
        var t = require('../../../c');
        (0, e.p)({
            pageProperties: a.cQ,
            data: {
                tab: 'b',
                onlyC: false,
                showRule: false
            },
            onLoad() {
                if (this.$query.group_buy_guide_c) {
                    this.setData({
                        onlyC: true,
                        tab: 'c'
                    });
                }
                this._tabImpr(true);
            },
            onTabTap(e) {
                var { tab: a } = (0, t.g)(e);
                this.setData(
                    {
                        tab: a
                    },
                    () => {
                        t.w.pageScrollTo({
                            scrollTop: 0,
                            duration: 0
                        });
                    }
                );
                this._tabImpr();
            },
            handleRuleBtnImpr() {
                this.$impr({
                    page_el_sn: a.a_.groupBuyGuideRule
                });
            },
            handleShowRule() {
                this.setData({
                    showRule: true
                });
                this.$click({
                    page_el_sn: a.a_.groupBuyGuideRule
                });
            },
            closeRuleDialog() {
                this.setData({
                    showRule: false
                });
            },
            handleGotoSetting(e) {
                var { type: i } = (0, t.g)(e);
                if (this.$query.from_group_buy_setting) {
                    (0, t.dy)();
                } else {
                    (0, t.dz)({
                        url: t.L.goodsPicker,
                        params: {
                            goods_pick_type: a.b2.GROUP_BUY_GOODS_SETTING
                        }
                    });
                }
                this.$click({
                    page_el_sn: 'btn' === i ? a.a_.groupBuyGuideSettingBtn : a.a_.groupBuyGuideSettingText
                });
            },
            handleSavePic() {
                (0, t.Q)('https://promotion.pddpic.com/promo/ktt/wx/9b2b.png.slim.png').catch(t.e);
                this.$click({
                    page_el_sn: a.a_.groupBuyGuideSavePic
                });
            },
            handleShare() {
                this.$click({
                    page_el_sn: a.a_.groupBuyGuideShare
                });
            },
            onShareAppMessage(e) {
                var a = {
                    title: '拼团怎么用，点这里快速了解',
                    imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/8e99.png.slim.png',
                    path: t.L.groupBuyGuide,
                    params: {
                        group_buy_guide_c: 1
                    }
                };
                return t.gk.call(
                    this,
                    {},
                    {
                        shareinfo: a
                    }
                );
            },
            _tabImpr(e) {
                if (void 0 === e) {
                    e = false;
                }
                var t = e
                    ? {
                          group_buy_guide_c: !!this.$query.group_buy_guide_c
                      }
                    : {};
                var i = 'b' === this.tab;
                this.$impr({
                    page_el_sn: i ? a.a_.groupBuyGuideBTab : a.a_.groupBuyGuideCTab,
                    extParams: t
                });
                i
                    ? this.$impr({
                          page_el_sn: a.a_.groupBuyGuideSettingBtn
                      })
                    : (this.$impr({
                          page_el_sn: a.a_.groupBuyGuideSettingText
                      }),
                      this.$impr({
                          page_el_sn: a.a_.groupBuyGuideSavePic
                      }),
                      this.$impr({
                          page_el_sn: a.a_.groupBuyGuideShare
                      }));
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/groupBuyGuide/groupBuyGuide.js'
    }
);
require('./packageCreate/pages/groupBuyGuide/groupBuyGuide.js');
