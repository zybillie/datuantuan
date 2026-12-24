$gwx3_XC_83 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_83 || [];
        function gz$gwx3_XC_83_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_83_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_83_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_83_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '团购分类']);
                Z([3, 'a3_']);
                Z([3, 'body']);
                Z([[7], [3, 'categoryList']]);
                Z([3, 'categoryId']);
                Z([3, 'handleChangeGroupCategory']);
                Z([
                    a,
                    [3, 'item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'categoryId']],
                            [[7], [3, 'activityCategory']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'isAddBtn']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_83_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_83_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_83 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_83 = true;
        var x = ['./mainAsy/a/e.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_83_1();
            var x1Z = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var o2Z = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var f3Z = _v();
            _(o2Z, f3Z);
            var c4Z = function (o6Z, h5Z, c7Z, gg) {
                var l9Z = _mz(z, 'v', ['bindtap', 7, 'class', 1, 'data-index', 2], [], o6Z, h5Z, gg);
                var a0Z = _v();
                _(l9Z, a0Z);
                if (_oz(z, 10, o6Z, h5Z, gg)) {
                    a0Z.wxVkey = 1;
                }
                a0Z.wxXCkey = 1;
                _(c7Z, l9Z);
                return c7Z;
            };
            f3Z.wxXCkey = 2;
            _2z(z, 5, c4Z, e, s, gg, f3Z, 'item', 'index', 'categoryId');
            var tA1 = _n('t');
            _(o2Z, tA1);
            _(x1Z, o2Z);
            _(r, x1Z);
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
                g = '$gwx3_XC_83';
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
    $gwx3_XC_83();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/e.wxml'] = [$gwx3_XC_83, './mainAsy/a/e.wxml'];
} else {
    __wxAppCode__['mainAsy/a/e.wxml'] = $gwx3_XC_83('./mainAsy/a/e.wxml');
}
__wxRoute = 'mainAsy/a/e';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/e.js';
define(
    'mainAsy/a/e.js',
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

        var t = require('../../@babel/runtime/w');
        var e = require('../../c');
        var a = {
            url: '/api/ktt_group/activity_operate/change_activity_category',
            $c: true,
            $s: true
        };
        (0, e.p)({
            p: {
                show: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.tL();
                        }
                    }
                ],
                activityInfo: [
                    3,
                    {},
                    function (t) {
                        if (t) {
                            var { activityCategory: e } = t;
                            this.s({
                                activityCategory: e
                            });
                        }
                    }
                ]
            },
            d: {
                activityCategory: 0,
                categoryList: []
            },
            lifetimes: {
                attached() {
                    this.tK();
                    this.tL();
                },
                detached() {
                    this.removeChangeCustomCategoryListener();
                }
            },
            m: {
                removeChangeCustomCategoryListener() {},
                tK() {
                    this.removeChangeCustomCategoryListener = e.J.listen(275, (t) => {
                        var { type: e, activityCategory: a = {} } = t;
                        if (['add', 'delete', 'modify', 'sort'].includes(e)) {
                            this.tL().then(() => {
                                var t = a.activityCategoryId === this.activityCategory;
                                if ('delete' === e && t) {
                                    this.s({
                                        activityCategory: 0
                                    });
                                }
                            });
                        }
                    });
                },
                tL: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/activity_category/query_category_list',
                                $e: true,
                                $c: true,
                                $s: true
                            })
                            .catch(() => {}),
                        function (e) {
                            if (e && e.result) {
                                var { activityCategoryVolist: a = [] } = e.result || {};
                                that.s({
                                    categoryList: a.map((t) => ({
                                        categoryId: t.activityCategoryId,
                                        categoryName: t.activityCategoryName,
                                        activityCount: t.activityCount
                                    }))
                                });
                            }
                        }
                    );
                }),
                handleChangeGroupCategory: (0, e._)(function (i) {
                    var that = this;
                    var { index: o } = (0, e.g)(i);
                    var { categoryList: c, activityInfo: y } = that;
                    var { categoryId: s, categoryName: g } = c[o];
                    return (0, e.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, a),
                                    {},
                                    {
                                        data: {
                                            collectionActivityNo: y.activityNo,
                                            activityCategoryId: s
                                        }
                                    }
                                )
                            )
                            .catch(() => {}),
                        function (t) {
                            if (t && t.success) {
                                that.$showToast({
                                    title: '已移动至' + g + '分类'
                                });
                                that.t('afterChangeCategory', {
                                    categoryId: s
                                });
                            }
                        }
                    );
                }),
                handleJump2CategoryManage() {
                    (0, e.O)({
                        url: e.L.groupCateShowSetting
                    });
                },
                close() {
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/e.js'
    }
);
require('./mainAsy/a/e.js');
