$gwx10_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_5 || [];
        function gz$gwx10_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '更换分类']);
                Z([3, 'dnl']);
                Z([3, 'body']);
                Z([[7], [3, 'isPromotion']]);
                Z([[7], [3, 'showBatchBtn']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'batchBtn']]);
                Z([3, 'promotionCatChangeModal']);
                Z([[7], [3, 'showAddCategory']]);
                Z([3, 'handleCreateNewCate']);
                Z([3, 'agL']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_5 = true;
        var x = ['./packageCreate/a/e/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_5_1();
            var oNR = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var lOR = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var aPR = _v();
            _(lOR, aPR);
            if (_oz(z, 5, e, s, gg)) {
                aPR.wxVkey = 1;
            }
            var tQR = _v();
            _(lOR, tQR);
            if (_oz(z, 6, e, s, gg)) {
                tQR.wxVkey = 1;
                var eRR = _mz(z, 'e', ['useNew', -1, 'log', 7], [], e, s, gg);
                _(tQR, eRR);
            }
            var bSR = _n('t');
            _(lOR, bSR);
            aPR.wxXCkey = 1;
            tQR.wxXCkey = 1;
            tQR.wxXCkey = 3;
            _(oNR, lOR);
            _(r, oNR);
            var oTR = _mz(z, 'i', ['overDialog', -1, 'wxModal', -1, 'id', 8], [], e, s, gg);
            _(r, oTR);
            var cMR = _v();
            _(r, cMR);
            if (_oz(z, 9, e, s, gg)) {
                cMR.wxVkey = 1;
                var xUR = _mz(z, 'la', ['bind:add', 10, 'bind:close', 1], [], e, s, gg);
                _(cMR, xUR);
            }
            cMR.wxXCkey = 1;
            cMR.wxXCkey = 3;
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
                g = '$gwx10_XC_5';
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
    $gwx10_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/e/a.wxml'] = [$gwx10_XC_5, './packageCreate/a/e/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/e/a.wxml'] = $gwx10_XC_5('./packageCreate/a/e/a.wxml');
}
__wxRoute = 'packageCreate/a/e/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/a/e/a.js';
define(
    'packageCreate/a/e/a.js',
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

        var t = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        var a = require('../../c');
        var s = {
            batchBtn: 6422256
        };
        (0, e.p)({
            p: {
                showChangeCategory: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.initData();
                        }
                    }
                ],
                categoryList: [4, []],
                goods: [3, {}],
                showBatchBtn: [2, false]
            },
            d: {
                show: false,
                hasSelected: false,
                isPromotion: false,
                selectCategoryName: '',
                selectOriginCategoryName: '',
                showAddCategory: false,
                trackingData: s
            },
            lifetimes: {
                created() {
                    this.handleCreateNewCate = (0, e.bM)(this.handleCreateNewCate);
                }
            },
            m: {
                initData: (0, e._)(function () {
                    var that = this;
                    var { goods: s } = that;
                    var { categoryName: o } = that.goods || {};
                    var i = (0, a.g)(s);
                    var r = !!i;
                    var c = true;
                    return (0, e.d)(
                        function () {
                            if (r) {
                                that.s({
                                    catChangePromotionName: i
                                });
                                return (0, e.f)(
                                    that.$showModal({
                                        title: '确定更换商品分类吗？',
                                        id: 'promotionCatChangeModal'
                                    }),
                                    function (t) {
                                        c = (t || {}).confirm;
                                    }
                                );
                            }
                        },
                        function () {
                            if (c) {
                                that.s({
                                    show: true,
                                    selectOriginCategoryName: o,
                                    selectCategoryName: r ? '' : o,
                                    isPromotion: r
                                });
                            } else {
                                that.t('close');
                            }
                        }
                    );
                }),
                changeType(t) {
                    var { index: a } = (0, e.g)(t);
                    this.s({
                        selectCategoryName: this.categoryList[a].categoryName,
                        hasSelected: true
                    });
                },
                submit() {
                    var { selectCategoryName: t } = this;
                    t
                        ? (this.close(),
                          this.t('submit', {
                              categoryName: t
                          }))
                        : (0, e.h)({
                              title: '请选择分类'
                          });
                },
                close() {
                    this.s({
                        show: false,
                        hasSelected: false
                    });
                    this.t('close');
                },
                agL() {
                    this.s({
                        showAddCategory: !this.showAddCategory
                    });
                },
                handleCreateNewCate: (0, e._)(function (s) {
                    var that = this;
                    var { value: i } = (0, e.g)(s);
                    return (0, e.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, a.a),
                                    {},
                                    {
                                        data: {
                                            categoryName: i
                                        }
                                    }
                                )
                            )
                            .catch(e.e),
                        function (t) {
                            if ((t = t || {}).result) {
                                that.$showToast({
                                    title: '添加成功',
                                    icon: 'none'
                                });
                                that.agL();
                                that.t('update');
                            }
                        }
                    );
                }),
                IT() {
                    this.$click({
                        page_el_sn: s.batchBtn
                    });
                    this.t('batch', {
                        isBatch: true
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/a/e/a.js'
    }
);
require('./packageCreate/a/e/a.js');
