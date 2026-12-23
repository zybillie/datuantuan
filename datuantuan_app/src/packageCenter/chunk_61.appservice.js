$gwx8_XC_68 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_68 || [];
        function gz$gwx8_XC_68_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_68_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_68_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_68_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '店优惠记录']);
                Z([3, 'c28']);
                Z([[6], [[7], [3, 'recordList']], [3, 'length']]);
                Z([3, 'queryDiscountRecord']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'recordList']]);
                Z([3, 'index']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'recordList']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无优惠记录']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_68_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_68_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_68 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_68 = true;
        var x = ['./packageCenter/pages/firstDiscountRecord/firstDiscountRecord.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_68_1();
            var oD8B = _n('r');
            _rz(z, oD8B, 'style', 0, e, s, gg);
            var aF8B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oD8B, aF8B);
            var tG8B = _n('v');
            _rz(z, tG8B, 'class', 2, e, s, gg);
            var eH8B = _v();
            _(tG8B, eH8B);
            if (_oz(z, 3, e, s, gg)) {
                eH8B.wxVkey = 1;
                var bI8B = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var oJ8B = _v();
                _(bI8B, oJ8B);
                var xK8B = function (fM8B, oL8B, cN8B, gg) {
                    var oP8B = _n('j9');
                    _rz(z, oP8B, 'discountItem', 11, fM8B, oL8B, gg);
                    _(cN8B, oP8B);
                    return cN8B;
                };
                oJ8B.wxXCkey = 4;
                _2z(z, 9, xK8B, e, s, gg, oJ8B, 'item', 'index', 'index');
                _(eH8B, bI8B);
            }
            var cQ8B = _n('t');
            _(tG8B, cQ8B);
            eH8B.wxXCkey = 1;
            eH8B.wxXCkey = 3;
            _(oD8B, tG8B);
            var lE8B = _v();
            _(oD8B, lE8B);
            if (_oz(z, 12, e, s, gg)) {
                lE8B.wxVkey = 1;
                var oR8B = _n('bw');
                _rz(z, oR8B, 'hintText', 13, e, s, gg);
                _(lE8B, oR8B);
            }
            lE8B.wxXCkey = 1;
            lE8B.wxXCkey = 3;
            _(r, oD8B);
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
                g = '$gwx8_XC_68';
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
    $gwx8_XC_68();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/firstDiscountRecord/firstDiscountRecord.wxml'] = [$gwx8_XC_68, './packageCenter/pages/firstDiscountRecord/firstDiscountRecord.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/firstDiscountRecord/firstDiscountRecord.wxml'] = $gwx8_XC_68('./packageCenter/pages/firstDiscountRecord/firstDiscountRecord.wxml');
}
__wxRoute = 'packageCenter/pages/firstDiscountRecord/firstDiscountRecord';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/firstDiscountRecord/firstDiscountRecord.js';
define(
    'packageCenter/pages/firstDiscountRecord/firstDiscountRecord.js',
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

        var e = require('../../../@babel/runtime/w');
        var t = require('../../$/a5');
        var a = require('../../../c');
        var r = require('../../c');
        class i extends a.B {
            constructor(t) {
                super({
                    requestConfig: e(e({}, r.aV), t),
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 10,
                    key: 'eventNo',
                    name: 'DiscountModel'
                });
            }
            formatData(e) {
                var { discountInfoList: t } = e.result;
                return t.map(r.aW);
            }
        }
        (0, t.p)({
            pageProperties: r.aU,
            data: {
                hasMore: false,
                isLoading: true,
                recordList: []
            },
            onLoad() {
                this.queryDiscountRecord();
            },
            getModel() {
                this.discountModel || (this.discountModel = new i());
                return this.discountModel;
            },
            queryDiscountRecord() {
                var e = this.getModel();
                this.setData({
                    isLoading: true
                });
                e.getNextPage()
                    .then((e) => {
                        var { list: t, pageNumber: a, abort: r, originList: i } = e;
                        r ||
                            this.setData({
                                hasMore: i.length > 0,
                                recordList: 1 === a ? t : this.recordList.concat(t),
                                isLoading: false
                            });
                    })
                    .catch(() => {
                        this.setData({
                            isLoading: false,
                            hasMore: false
                        });
                    });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/firstDiscountRecord/firstDiscountRecord.js'
    }
);
require('./packageCenter/pages/firstDiscountRecord/firstDiscountRecord.js');
