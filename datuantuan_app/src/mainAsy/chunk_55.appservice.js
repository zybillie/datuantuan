$gwx3_XC_53 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_53 || [];
        function gz$gwx3_XC_53_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_53_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_53_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_53_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'vh']);
                Z([3, 'bae']);
                Z([[7], [3, 'activityList']]);
                Z([3, 'index']);
                Z(z[0]);
                Z([3, 'fi']);
                Z([[6], [[7], [3, 'item']], [3, 'activityNo']]);
                Z([3, 'fs']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsPic']]);
                Z([3, 'e_']);
                Z([3, 'aspectFill']);
                Z([1, 156]);
                Z(z[8]);
                Z([[6], [[7], [3, 'item']], [3, 'tagName']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_53_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_53_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_53 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_53 = true;
        var x = ['./mainAsy/a/ce.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_53_1();
            var tEP = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var eFP = _v();
            _(tEP, eFP);
            var bGP = function (xIP, oHP, oJP, gg) {
                var cLP = _mz(z, 'v', ['catchtap', 4, 'class', 1, 'data-activity-no', 2], [], xIP, oHP, gg);
                var hMP = _n('v');
                _rz(z, hMP, 'class', 7, xIP, oHP, gg);
                var cOP = _n('j');
                var oPP = _v();
                _(cOP, oPP);
                if (_oz(z, 8, xIP, oHP, gg)) {
                    oPP.wxVkey = 1;
                    var lQP = _mz(z, 'g', ['externalClass', 9, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], xIP, oHP, gg);
                    _(oPP, lQP);
                }
                oPP.wxXCkey = 1;
                oPP.wxXCkey = 3;
                _(hMP, cOP);
                var oNP = _v();
                _(hMP, oNP);
                if (_oz(z, 13, xIP, oHP, gg)) {
                    oNP.wxVkey = 1;
                }
                oNP.wxXCkey = 1;
                _(cLP, hMP);
                _(oJP, cLP);
                return oJP;
            };
            eFP.wxXCkey = 4;
            _2z(z, 2, bGP, e, s, gg, eFP, 'item', 'index', 'index');
            _(r, tEP);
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
                g = '$gwx3_XC_53';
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
    $gwx3_XC_53();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/ce.wxml'] = [$gwx3_XC_53, './mainAsy/a/ce.wxml'];
} else {
    __wxAppCode__['mainAsy/a/ce.wxml'] = $gwx3_XC_53('./mainAsy/a/ce.wxml');
}
__wxRoute = 'mainAsy/a/ce';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/ce.js';
define(
    'mainAsy/a/ce.js',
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

        var t = require('../../c');
        var i = 7790450;
        (0, t.p)({
            p: {
                activityList: [4, []],
                hotSellRecommendSn: [0, ''],
                hotSellRequestId: [
                    0,
                    '',
                    function (t) {
                        if (t) {
                            this.onImpr();
                        }
                    }
                ],
                hotSellListId: [0, ''],
                hotSellUseCache: [2, false]
            },
            d: {
                HOT_SELL_CARD_EL_SN: i
            },
            lifetimes: {},
            m: {
                onImpr() {
                    this.hotSellUseCache ||
                        this.$impr({
                            page_el_sn: i,
                            extParams: {
                                activity_no_list: this.activityList.map((t) => t.activityNo),
                                request_id: this.hotSellRequestId,
                                list_id: this.hotSellListId
                            }
                        });
                },
                vh(e) {
                    var { activityNo: s } = (0, t.g)(e);
                    var { hotSellRequestId: a, hotSellListId: l } = this;
                    this.$click({
                        page_el_sn: i,
                        extParams: s
                            ? {
                                  hot_activity_no: s,
                                  request_id: a,
                                  list_id: l
                              }
                            : {
                                  request_id: a,
                                  list_id: l
                              }
                    });
                    this.$addNextShowCallback(() => {
                        this.t('reload');
                    });
                    (0, t.O)({
                        url: t.L.hotSellActivityList,
                        params: {
                            hot_sell_recommend_sn: this.hotSellRecommendSn || '',
                            activity_no: s || '',
                            _x_request_id: a || ''
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/ce.js'
    }
);
require('./mainAsy/a/ce.js');
