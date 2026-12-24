$gwx6_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_5 || [];
        function gz$gwx6_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '用户明细']);
                Z([[6], [[7], [3, 'userList']], [3, 'length']]);
                Z([3, 'loadUserList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 500]);
                Z([3, 'list']);
                Z([[7], [3, 'userList']]);
                Z([3, 'b1l']);
                Z([[7], [3, 'list']]);
                Z([3, 'userNo']);
                Z([3, 'a5o']);
                Z([3, 'left']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'amt']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickName']]]);
                Z([3, 'handle2Chat']);
                Z([3, 'b1m']);
                Z([[6], [[7], [3, 'item']], [3, 'fmtAmount']]);
                Z([[6], [[7], [3, 'item']], [3, 'orderCnt']]);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([3, 'a13']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/f828.png.slim.png']);
                Z([
                    a,
                    [3, 'right '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'orderAmount']],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'orderAmount']],
                        [
                            [2, '+'],
                            [1, '跟团¥'],
                            [[6], [[7], [3, 'item']], [3, 'fmtAmount']]
                        ],
                        [1, '未跟团']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'userList']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, '暂无数据']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_5 = true;
        var x = ['./packageA/pages/liveAudienceStat/liveAudienceStat.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_5_1();
            var eN0 = _n('r');
            _rz(z, eN0, 'style', 0, e, s, gg);
            var xQ0 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eN0, xQ0);
            var bO0 = _v();
            _(eN0, bO0);
            if (_oz(z, 2, e, s, gg)) {
                bO0.wxVkey = 1;
                var oR0 = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var fS0 = _v();
                _(oR0, fS0);
                var cT0 = function (oV0, hU0, cW0, gg) {
                    var lY0 = _n('v');
                    _rz(z, lY0, 'class', 10, oV0, hU0, gg);
                    var aZ0 = _v();
                    _(lY0, aZ0);
                    var t10 = function (b30, e20, o40, gg) {
                        var o60 = _n('v');
                        _rz(z, o60, 'class', 13, b30, e20, gg);
                        var f70 = _n('v');
                        _rz(z, f70, 'class', 14, b30, e20, gg);
                        var c80 = _mz(z, 'g', ['externalClass', 15, 'src', 1], [], b30, e20, gg);
                        _(f70, c80);
                        var h90 = _n('v');
                        _rz(z, h90, 'class', 17, b30, e20, gg);
                        var o00 = _oz(z, 18, b30, e20, gg);
                        _(h90, o00);
                        _(f70, h90);
                        var cAAB = _mz(z, 'v', ['bind:tap', 19, 'class', 1, 'data-order-amount', 2, 'data-order-cnt', 3, 'data-user-no', 4], [], b30, e20, gg);
                        var oBAB = _mz(z, 'g', ['externalClass', 24, 'src', 1], [], b30, e20, gg);
                        _(cAAB, oBAB);
                        _(f70, cAAB);
                        _(o60, f70);
                        var lCAB = _n('v');
                        _rz(z, lCAB, 'class', 26, b30, e20, gg);
                        var aDAB = _oz(z, 27, b30, e20, gg);
                        _(lCAB, aDAB);
                        _(o60, lCAB);
                        _(o40, o60);
                        return o40;
                    };
                    aZ0.wxXCkey = 4;
                    _2z(z, 11, t10, oV0, hU0, gg, aZ0, 'item', 'index', 'userNo');
                    _(cW0, lY0);
                    return cW0;
                };
                fS0.wxXCkey = 4;
                _2z(z, 9, cT0, e, s, gg, fS0, 'list', 'index', '');
                _(bO0, oR0);
            }
            var oP0 = _v();
            _(eN0, oP0);
            if (_oz(z, 28, e, s, gg)) {
                oP0.wxVkey = 1;
                var tEAB = _n('bw');
                _rz(z, tEAB, 'hintText', 29, e, s, gg);
                _(oP0, tEAB);
            }
            bO0.wxXCkey = 1;
            bO0.wxXCkey = 3;
            oP0.wxXCkey = 1;
            oP0.wxXCkey = 3;
            _(r, eN0);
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
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx6_XC_5';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                if (typeof outerGlobal.__webview_engine_version__ != 'undefined' && outerGlobal.__webview_engine_version__ + 0.000001 >= 0.020001 && outerGlobal.__mergeData__) {
                    env = outerGlobal.__mergeData__(env, dd);
                }
                try {
                    main(env, {}, root, global);
                    _tsd(root);
                    if (typeof outerGlobal.__webview_engine_version__ == 'undefined' || outerGlobal.__webview_engine_version__ + 0.000001 < 0.010001) {
                        return _ev(root);
                    }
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
    $gwx6_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/liveAudienceStat/liveAudienceStat.wxml'] = [$gwx6_XC_5, './packageA/pages/liveAudienceStat/liveAudienceStat.wxml'];
} else {
    __wxAppCode__['packageA/pages/liveAudienceStat/liveAudienceStat.wxml'] = $gwx6_XC_5('./packageA/pages/liveAudienceStat/liveAudienceStat.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageA/pages/liveAudienceStat/liveAudienceStat.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'b1l,body{background-color:#fff}\n.',
            [1],
            'a5o{border-bottom:',
            [0, 1],
            ' solid rgba(0,0,0,.06);display:flex;justify-content:space-between;padding:',
            [0, 32],
            '}\n.',
            [1],
            'a5o,.',
            [1],
            'a5o .',
            [1],
            'left{align-items:center}\n.',
            [1],
            'a5o .',
            [1],
            'left{display:inline-flex}\n.',
            [1],
            'a5o .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 72],
            ';width:',
            [0, 72],
            '}\n.',
            [1],
            'a5o .',
            [1],
            'amt{height:',
            [0, 32],
            ';line-height:1;margin-left:',
            [0, 12],
            ';max-width:',
            [0, 268],
            ';overflow:hidden;text-overflow:ellipsis;white-space:no-wrap;word-break:break-all}\n.',
            [1],
            'a5o .',
            [1],
            'b1m{align-items:center;display:flex;height:',
            [0, 72],
            ';justify-content:center;width:',
            [0, 72],
            '}\n.',
            [1],
            'a5o .',
            [1],
            'a13{height:',
            [0, 40],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'right{color:#151516;font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            'right.',
            [1],
            'lz{color:#07c160}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/pages/liveAudienceStat/liveAudienceStat.wxss:1:6)',
        {
            path: './packageA/pages/liveAudienceStat/liveAudienceStat.wxss'
        }
    );
}
