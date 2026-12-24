$gwx19_XC_45 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_45 || [];
        function gz$gwx19_XC_45_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_45_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_45_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_45_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ad0']);
                Z([3, 'background-color: rgba(0,0,0,0.03);']);
                Z([3, 'handleSearch']);
                Z([3, 'no-margin-search']);
                Z([3, '搜索帮卖团长昵称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([[7], [3, 'showDateSelectorTab']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_45_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_45_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_45 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_45 = true;
        var x = ['./packageHelpSell/$/dc.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_45_1();
            var cSKB = _n('v');
            _rz(z, cSKB, 'class', 0, e, s, gg);
            var lUKB = _mz(z, 'cq', ['backStyle', 1, 'bind:onSearch', 1, 'customClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
            _(cSKB, lUKB);
            var oTKB = _v();
            _(cSKB, oTKB);
            if (_oz(z, 7, e, s, gg)) {
                oTKB.wxVkey = 1;
            }
            oTKB.wxXCkey = 1;
            _(r, cSKB);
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
                g = '$gwx19_XC_45';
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
    $gwx19_XC_45();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/$/dc.wxml'] = [$gwx19_XC_45, './packageHelpSell/$/dc.wxml'];
} else {
    __wxAppCode__['packageHelpSell/$/dc.wxml'] = $gwx19_XC_45('./packageHelpSell/$/dc.wxml');
}
__wxRoute = 'packageHelpSell/$/dc';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/$/dc.js';
define(
    'packageHelpSell/$/dc.js',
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

        var e = require('../../@babel/runtime/w');
        var a = require('../../c');
        var t = {
            amountUp: 1,
            amountDown: 2,
            orderUp: 3,
            orderDown: 4
        };
        var r = {
            HELP_SELLER_MANAGE: 'help_seller_manager',
            HELP_SELL_MEMBER: 'help_sell_member'
        };
        (0, a.p)({
            p: {
                sourceType: [
                    0,
                    '',
                    function (e) {
                        this.s({
                            showDateSelectorTab: [r.HELP_SELLER_MANAGE, r.HELP_SELL_MEMBER].includes(e)
                        });
                    }
                ],
                dateRangeVo: [
                    3,
                    {
                        isCustomDate: false,
                        displayLabel: '全部日期'
                    }
                ],
                trackingData: [3, {}]
            },
            d: {
                SOURCE_TYPE: r,
                HELP_TAB: t,
                helpActiveTab: t.amountDown,
                searchValue: '',
                showDateSelectorTab: false
            },
            m: {
                handleSearch(e) {
                    var { value: a } = e.detail || {};
                    var { trackingData: t } = this;
                    if (t.searchEle) {
                        this.$click({
                            page_el_sn: t.searchEle
                        });
                    }
                    this.query({
                        searchValue: a
                    });
                },
                pP() {
                    var { helpActiveTab: e } = this;
                    var { trackingData: a } = this;
                    e = e === t.amountDown ? t.amountUp : t.amountDown;
                    this.query({
                        helpActiveTab: e
                    });
                    if (a.amountEle) {
                        this.$click({
                            page_el_sn: a.amountEle
                        });
                    }
                },
                pQ(e) {
                    var { sourceType: s } = (0, a.g)(e);
                    var { trackingData: i } = this;
                    if (s !== r.HELP_SELLER_MANAGE) {
                        var { helpActiveTab: l } = this;
                        l = l === t.orderDown ? t.orderUp : t.orderDown;
                        this.query({
                            helpActiveTab: l
                        });
                        if (i.orderEle) {
                            this.$click({
                                page_el_sn: i.orderEle
                            });
                        }
                    } else {
                        this.query({
                            sourceType: r.HELP_SELLER_MANAGE
                        });
                    }
                },
                query(a) {
                    var { helpActiveTab: t, sourceType: r, searchValue: s } = this;
                    this.t('query', {
                        setParams: e(
                            {
                                helpActiveTab: t,
                                sourceType: r,
                                searchValue: s
                            },
                            a
                        )
                    });
                    this.s(a);
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/$/dc.js'
    }
);
require('./packageHelpSell/$/dc.js');
