$gwx6_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_15 || [];
        function gz$gwx6_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'r5']);
                Z([3, 'handleSelectGoods']);
                Z([3, 'a8x']);
                Z([[7], [3, 'isSelected']]);
                Z([3, 'handleClick']);
                Z([3, 'adc']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'redPacketGroup']],
                    [[6], [[7], [3, 'discountInfoList']], [3, 'length']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'redPacketGroup']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'displayImageList']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'displayImageList']], [3, 'length']]
                ]);
                Z([3, 'goodsImg']);
                Z([[6], [[7], [3, 'item']], [3, 'displayImageList']]);
                Z([3, 'index']);
                Z([3, 'sk']);
                Z([3, 'by4']);
                Z([3, 'aspectFill']);
                Z([3, '318']);
                Z([[6], [[7], [3, 'goodsImg']], [3, 'picUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'goodsImg']], [3, 'type']],
                        [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'goodsImg']], [3, 'picUrl']]
                ]);
                Z([3, 'ea']);
                Z([[7], [3, 'playIcon']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1;
        }
        function gz$gwx6_XC_15_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hidePanel']);
                Z([[7], [3, 'showPanel']]);
                Z([a, [3, '已选'], [[6], [[7], [3, 'selectList']], [3, 'length']], [3, '个团购']]);
                Z([3, 'b0k']);
                Z([3, 'scroll-container']);
                Z([3, 'body']);
                Z(z[2][2]);
                Z([[7], [3, 'selectList']]);
                Z([3, 'index']);
                Z([3, 'handleMove']);
                Z([3, 'handleSelectGoods']);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'selectList']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
                Z([[7], [3, 'isOnlyShow']]);
                Z([[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]]);
                Z([3, '暂无团购']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_2);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_15 = true;
        var x = ['./packageA/a/b/a.wxml', './packageA/a/f/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_15_1();
            var bQ1 = _n('v');
            _rz(z, bQ1, 'class', 0, e, s, gg);
            var oR1 = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
            var xS1 = _n('m');
            _rz(z, xS1, 'select', 3, e, s, gg);
            _(oR1, xS1);
            _(bQ1, oR1);
            var oT1 = _mz(z, 'v', ['bindtap', 4, 'class', 1], [], e, s, gg);
            var fU1 = _v();
            _(oT1, fU1);
            if (_oz(z, 6, e, s, gg)) {
                fU1.wxVkey = 1;
                var hW1 = _v();
                _(fU1, hW1);
                if (_oz(z, 7, e, s, gg)) {
                    hW1.wxVkey = 1;
                }
                hW1.wxXCkey = 1;
            }
            var cV1 = _v();
            _(oT1, cV1);
            if (_oz(z, 8, e, s, gg)) {
                cV1.wxVkey = 1;
                var oX1 = _v();
                _(cV1, oX1);
                var cY1 = function (l11, oZ1, a21, gg) {
                    var e41 = _n('v');
                    _rz(z, e41, 'class', 12, l11, oZ1, gg);
                    var o61 = _n('j');
                    var x71 = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 13, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], l11, oZ1, gg);
                    _(o61, x71);
                    _(e41, o61);
                    var b51 = _v();
                    _(e41, b51);
                    if (_oz(z, 17, l11, oZ1, gg)) {
                        b51.wxVkey = 1;
                        var o81 = _mz(z, 'g', ['externalClass', 18, 'src', 1], [], l11, oZ1, gg);
                        _(b51, o81);
                    }
                    b51.wxXCkey = 1;
                    b51.wxXCkey = 3;
                    _(a21, e41);
                    return a21;
                };
                oX1.wxXCkey = 4;
                _2z(z, 10, cY1, e, s, gg, oX1, 'goodsImg', 'index', 'index');
            }
            fU1.wxXCkey = 1;
            cV1.wxXCkey = 1;
            cV1.wxXCkey = 3;
            _(bQ1, oT1);
            _(r, bQ1);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_15_2();
            var c01 = _mz(z, 'p', ['bind:close', 0, 'show', 1, 'title', 1, 'titleClass', 2], [], e, s, gg);
            var hA2 = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 4, 'slot', 1], [], e, s, gg);
            var oB2 = _v();
            _(hA2, oB2);
            if (_oz(z, 6, e, s, gg)) {
                oB2.wxVkey = 1;
                var cC2 = _v();
                _(oB2, cC2);
                var oD2 = function (aF2, lE2, tG2, gg) {
                    var bI2 = _mz(
                        z,
                        'gx',
                        ['isSelected', -1, 'bind:handleMove', 9, 'bind:handleSelectGoods', 1, 'index', 2, 'isFirst', 3, 'isLast', 4, 'isOnlyShow', 5, 'item', 6],
                        [],
                        aF2,
                        lE2,
                        gg
                    );
                    _(tG2, bI2);
                    return tG2;
                };
                cC2.wxXCkey = 4;
                _2z(z, 7, oD2, e, s, gg, cC2, 'item', 'index', 'index');
            } else {
                oB2.wxVkey = 2;
                var oJ2 = _n('bw');
                _rz(z, oJ2, 'hintText', 16, e, s, gg);
                _(oB2, oJ2);
            }
            var xK2 = _n('t');
            _(hA2, xK2);
            oB2.wxXCkey = 1;
            oB2.wxXCkey = 3;
            oB2.wxXCkey = 3;
            _(c01, hA2);
            _(r, c01);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx6_XC_15';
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
    $gwx6_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/a/b/a.wxml'] = [$gwx6_XC_15, './packageA/a/b/a.wxml'];
} else {
    __wxAppCode__['packageA/a/b/a.wxml'] = $gwx6_XC_15('./packageA/a/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/a/f/a.wxml'] = [$gwx6_XC_15, './packageA/a/f/a.wxml'];
} else {
    __wxAppCode__['packageA/a/f/a.wxml'] = $gwx6_XC_15('./packageA/a/f/a.wxml');
}
__wxRoute = 'packageA/a/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/a/b/a.js';
define(
    'packageA/a/b/a.js',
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

        var t = require('../../../c');
        (0, t.p)({
            p: {
                item: [3, {}],
                isPageItem: [2, false],
                isSelected: [2, false],
                isFirst: [2, false],
                isLast: [2, false],
                index: [1, 0],
                isOnlyShow: [2, false]
            },
            d: {
                feedsImgDisplayType: t.a0,
                ActivityStatus: t.M,
                playIcon: (0, t.u)('wx/3138')
            },
            m: {
                handleSelectGoods() {
                    var { isSelected: t, item: e, isOnlyShow: i } = this;
                    if (!i) {
                        var { activityNo: a } = e;
                        this.t('handleSelectGoods', {
                            activityNo: a,
                            select: !t
                        });
                    }
                },
                handleClick() {
                    if (this.isPageItem) {
                        this.handleSelectGoods();
                    }
                },
                handleMove(e) {
                    var { type: i } = (0, t.g)(e);
                    var { index: a, isOnlyShow: s } = this;
                    s ||
                        this.t('handleMove', {
                            type: i,
                            index: a
                        });
                },
                handleDetail() {
                    var { activityNo: e } = this.item;
                    (0, t.O)({
                        url: t.L.chainDetail,
                        params: {
                            collection_activity_no: e
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/a/b/a.js'
    }
);
require('./packageA/a/b/a.js');
__wxRoute = 'packageA/a/f/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/a/f/a.js';
define(
    'packageA/a/f/a.js',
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

        (0, require('../../../c').p)({
            p: {
                showPanel: [2, false],
                selectList: [4, []],
                goodsMap: [3, {}],
                isOnlyShow: [2, false]
            },
            m: {
                handleSelectGoods(e) {
                    this.t('handleSelectGoods', e.detail);
                },
                handleMove(e) {
                    this.t('handleMove', e.detail);
                },
                hidePanel() {
                    this.t('hidePanel');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/a/f/a.js'
    }
);
require('./packageA/a/f/a.js');
