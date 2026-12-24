$gwx4_XC_24 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_24 || [];
        function gz$gwx4_XC_24_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_24_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_24_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_24_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '||'],
                    [[7], [3, 'total']],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [[7], [3, 'isB']],
                            [[7], [3, 'collectionActivityNo']]
                        ],
                        [[7], [3, 'waitCopyMaterialNum']]
                    ]
                ]);
                Z([3, 'lb']);
                Z([3, 'fv']);
                Z([3, 'lc']);
                Z([[7], [3, 'total']]);
                Z([[7], [3, 'showBody']]);
                Z(z[4]);
                Z([[7], [3, 'postOrderList']]);
                Z([3, 'index']);
                Z([3, 'h']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'userInfo']], [3, 'avatar']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'isB']],
                        [[7], [3, 'collectionActivityNo']]
                    ],
                    [[7], [3, 'waitCopyMaterialNum']]
                ]);
                Z([[6], [[7], [3, 'postPicList']], [3, 'length']]);
                Z([3, 'le']);
                Z(z[2]);
                Z([[7], [3, 'postPicList']]);
                Z(z[8]);
                Z([3, 'ge']);
                Z([3, 'gf']);
                Z([3, 'aspectFill']);
                Z([3, '246']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'coverUrl']],
                    [[6], [[7], [3, 'item']], [3, 'url']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'img']], [3, 'type']],
                    [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                ]);
                Z([[6], [[7], [3, 'labelList']], [3, 'length']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isB']],
                    [1, 9148477],
                    [1, 9148475]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_24_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_24_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_24 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_24 = true;
        var x = ['./activityAsy/a/q.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_24_1();
            var cXK = _v();
            _(r, cXK);
            if (_oz(z, 0, e, s, gg)) {
                cXK.wxVkey = 1;
                var c1K = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
                var o2K = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 3], [], e, s, gg);
                var l3K = _v();
                _(o2K, l3K);
                if (_oz(z, 4, e, s, gg)) {
                    l3K.wxVkey = 1;
                }
                var a4K = _v();
                _(o2K, a4K);
                if (_oz(z, 5, e, s, gg)) {
                    a4K.wxVkey = 1;
                    var t5K = _v();
                    _(a4K, t5K);
                    if (_oz(z, 6, e, s, gg)) {
                        t5K.wxVkey = 1;
                        var e6K = _v();
                        _(t5K, e6K);
                        var b7K = function (x9K, o8K, o0K, gg) {
                            var cBL = _mz(z, 'j', ['externalClass', 9, 'src', 1], [], x9K, o8K, gg);
                            _(o0K, cBL);
                            return o0K;
                        };
                        e6K.wxXCkey = 4;
                        _2z(z, 7, b7K, e, s, gg, e6K, 'item', 'index', 'index');
                    } else if (_oz(z, 11, e, s, gg)) {
                        t5K.wxVkey = 2;
                    }
                    t5K.wxXCkey = 1;
                    t5K.wxXCkey = 3;
                }
                l3K.wxXCkey = 1;
                a4K.wxXCkey = 1;
                a4K.wxXCkey = 3;
                _(c1K, o2K);
                _(cXK, c1K);
            }
            var hYK = _v();
            _(r, hYK);
            if (_oz(z, 12, e, s, gg)) {
                hYK.wxVkey = 1;
                var hCL = _mz(z, 'v', ['bindtap', 13, 'class', 1], [], e, s, gg);
                var oDL = _v();
                _(hCL, oDL);
                var cEL = function (lGL, oFL, aHL, gg) {
                    var eJL = _n('v');
                    _rz(z, eJL, 'class', 17, lGL, oFL, gg);
                    var oLL = _mz(z, 'g', ['externalClass', 18, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], lGL, oFL, gg);
                    _(eJL, oLL);
                    var bKL = _v();
                    _(eJL, bKL);
                    if (_oz(z, 22, lGL, oFL, gg)) {
                        bKL.wxVkey = 1;
                    }
                    bKL.wxXCkey = 1;
                    _(aHL, eJL);
                    return aHL;
                };
                oDL.wxXCkey = 4;
                _2z(z, 15, cEL, e, s, gg, oDL, 'item', 'index', 'index');
                _(hYK, hCL);
            }
            var oZK = _v();
            _(r, oZK);
            if (_oz(z, 23, e, s, gg)) {
                oZK.wxVkey = 1;
                var xML = _mz(z, 'e', ['useNew', -1, 'log', 24], [], e, s, gg);
                _(oZK, xML);
            }
            cXK.wxXCkey = 1;
            cXK.wxXCkey = 3;
            hYK.wxXCkey = 1;
            hYK.wxXCkey = 3;
            oZK.wxXCkey = 1;
            oZK.wxXCkey = 3;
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
                g = '$gwx4_XC_24';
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
    $gwx4_XC_24();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/q.wxml'] = [$gwx4_XC_24, './activityAsy/a/q.wxml'];
} else {
    __wxAppCode__['activityAsy/a/q.wxml'] = $gwx4_XC_24('./activityAsy/a/q.wxml');
}
__wxRoute = 'activityAsy/a/q';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/q.js';
define(
    'activityAsy/a/q.js',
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
        var i = require('../$/a7');
        (0, t.p)({
            p: {
                collectionActivityNo: [
                    0,
                    '',
                    function (t) {
                        if (t) {
                            this.getCommentsList({
                                activityNo: t
                            });
                        }
                    }
                ],
                isB: [2, false],
                showBody: [2, true],
                captainUserNo: [0, '']
            },
            d: {
                displayLabelList: [],
                postOrderInfo: {},
                total: 0,
                waitCopyMaterialNum: 0,
                labelList: [],
                postOrderList: [],
                postPicList: [],
                feedsImgDisplayType: t.a0
            },
            m: {
                lb() {
                    var { isB: i, waitCopyMaterialNum: e, collectionActivityNo: s } = this;
                    this.$click({
                        page_el_sn: i ? t.a1.postOrderBtnEle : 4863540
                    });
                    var a = i && s && e;
                    this.$addNextShowCallback(() => {
                        var { collectionActivityNo: t } = this;
                        if (t) {
                            this.getCommentsList({
                                activityNo: t
                            });
                        }
                    });
                    (0, t.O)({
                        url: t.L.postList,
                        params: {
                            collection_activity_no: s,
                            tab_key: a ? 'material' : null
                        }
                    });
                },
                getCommentsList: (0, t._)(function (e) {
                    var { activityNo: s = '' } = e;
                    var that = this;
                    var { isB: o } = that;
                    return (0, t.G)(
                        (0, t.o)(
                            function () {
                                return (0, t.f)(
                                    that.$baseRequest({
                                        url: '/api/order_comments/user/comments_entry',
                                        $s: true,
                                        $c: true,
                                        $e: true,
                                        logFilter: t.a2,
                                        data: {
                                            activityNo: s,
                                            showType: t.a3.MULTIPLE
                                        }
                                    }),
                                    function (t) {
                                        var { result: e } = t;
                                        var {
                                            commentsList: s = [],
                                            total: l,
                                            waitCopyMaterialNum: r = 0,
                                            openCommentsMaterial: n = false,
                                            groupLabelList: c = [],
                                            groupShowUserEntryVo: m = {},
                                            commentsListV2: p,
                                            groupShowCommentsPicList: u
                                        } = e;
                                        var L = n ? r : 0;
                                        var d = (null == m ? void 0 : m.labelList) || [];
                                        var y = (p || []).slice(0, 2).map((t) => (0, i.f)(t, true));
                                        that.s({
                                            displayLabelList: s[0] ? c : [],
                                            postOrderInfo: s[0] ? (0, i.f)(s[0], true) : null,
                                            total: l || 0,
                                            waitCopyMaterialNum: L,
                                            labelList: d,
                                            postOrderList: y,
                                            postPicList: (u || []).slice(0, 4).map((t) => t.commentsElementsInfo)
                                        });
                                        that.t('onShowPostOrder', {
                                            visible: !!(l || (o && L) || d.length)
                                        });
                                    }
                                );
                            },
                            function (t) {
                                that.$error({
                                    e: t,
                                    msg: 'get comments list fail'
                                });
                            }
                        )
                    );
                }),
                lc() {
                    var { isB: i } = this;
                    this.$impr({
                        page_el_sn: i ? t.a1.postOrderBtnEle : 4863540
                    });
                },
                ld() {
                    var { captainUserNo: i, isB: e } = this;
                    this.$click({
                        page_el_sn: e ? 9148477 : 9148475
                    });
                    (0, t.O)({
                        url: t.L.postList,
                        params: {
                            owner_user_no: i
                        }
                    });
                },
                le() {
                    var { collectionActivityNo: i } = this;
                    (0, t.O)({
                        url: t.L.postFeaturedImage,
                        params: {
                            collection_activity_no: i
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/q.js'
    }
);
require('./activityAsy/a/q.js');
