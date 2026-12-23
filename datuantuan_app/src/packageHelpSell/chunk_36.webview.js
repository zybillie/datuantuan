$gwx19_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_30 || [];
        function gz$gwx19_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_30_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '专属帮卖变更历史']);
                Z([3, 'history-page']);
                Z([[6], [[7], [3, 'listData']], [3, 'length']]);
                Z([3, 'loadHistoryRecord']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'a30']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'f6']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([3, 'gn']);
                Z([3, 'a6a']);
                Z([a, [3, '总帮卖 ¥'], [[6], [[7], [3, 'item']], [3, 'helpSellAmount']]]);
                Z([
                    a,
                    [3, '成员 '],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'followerCnt']],
                        [1, 0]
                    ]
                ]);
                Z([
                    a,
                    [3, '推荐 '],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'recUserCnt']],
                        [1, 0]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'openAt']],
                    [[6], [[7], [3, 'item']], [3, 'visitAt']]
                ]);
                Z(z[17]);
                Z([[6], [[7], [3, 'item']], [3, 'openAt']]);
                Z(z[18]);
                Z([a, [3, '最近开团 '], [[6], [[7], [3, 'item']], [3, 'openAt']], [3, '内']]);
                Z([[6], [[7], [3, 'item']], [3, 'visitAt']]);
                Z([a, [3, '最近浏览 '], [[6], [[7], [3, 'item']], [3, 'visitAt']], z[26][3]]);
                Z([3, 'elu']);
                Z([a, [3, '近7天：帮卖金额¥'], [[6], [[7], [3, 'item']], [3, 'filterHelpSellAmount']]]);
                Z([
                    a,
                    [3, '(开团'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'filterActivityCnt']],
                        [1, 0]
                    ],
                    [3, '次)']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'operateType']],
                    [[6], [[7], [3, 'OP_TYPE']], [3, 'CANCEL']]
                ]);
                Z([3, 'eqh']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'operateAt']], [3, '取消专属帮卖团长']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'operateType']],
                    [[6], [[7], [3, 'OP_TYPE']], [3, 'QUIT']]
                ]);
                Z([3, 'eqh c-v']);
                Z([a, z[34][1], [3, '主动退出专属帮卖']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'operateType']],
                    [[6], [[7], [3, 'OP_TYPE']], [3, 'BECOME']]
                ]);
                Z(z[36]);
                Z([a, z[34][1], [3, '成为专属帮卖团长']]);
                Z([3, 'goToChat']);
                Z([3, 'a13']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'listData']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无数据']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_30 = true;
        var x = ['./packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_30_1();
            var tEGC = _n('r');
            _rz(z, tEGC, 'style', 0, e, s, gg);
            var bGGC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tEGC, bGGC);
            var oHGC = _n('v');
            _rz(z, oHGC, 'class', 2, e, s, gg);
            var xIGC = _v();
            _(oHGC, xIGC);
            if (_oz(z, 3, e, s, gg)) {
                xIGC.wxVkey = 1;
                var oJGC = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var fKGC = _v();
                _(oJGC, fKGC);
                var cLGC = function (oNGC, hMGC, cOGC, gg) {
                    var lQGC = _n('v');
                    _rz(z, lQGC, 'class', 11, oNGC, hMGC, gg);
                    var aRGC = _mz(z, 'j', ['externalClass', 12, 'src', 1], [], oNGC, hMGC, gg);
                    _(lQGC, aRGC);
                    var tSGC = _n('v');
                    _rz(z, tSGC, 'class', 14, oNGC, hMGC, gg);
                    var oVGC = _n('v');
                    _rz(z, oVGC, 'class', 15, oNGC, hMGC, gg);
                    var xWGC = _oz(z, 16, oNGC, hMGC, gg);
                    _(oVGC, xWGC);
                    _(tSGC, oVGC);
                    var oXGC = _n('v');
                    _rz(z, oXGC, 'class', 17, oNGC, hMGC, gg);
                    var fYGC = _n('v');
                    _rz(z, fYGC, 'class', 18, oNGC, hMGC, gg);
                    var cZGC = _oz(z, 19, oNGC, hMGC, gg);
                    _(fYGC, cZGC);
                    _(oXGC, fYGC);
                    var h1GC = _n('v');
                    var o2GC = _oz(z, 20, oNGC, hMGC, gg);
                    _(h1GC, o2GC);
                    _(oXGC, h1GC);
                    var c3GC = _n('v');
                    var o4GC = _oz(z, 21, oNGC, hMGC, gg);
                    _(c3GC, o4GC);
                    _(oXGC, c3GC);
                    _(tSGC, oXGC);
                    var eTGC = _v();
                    _(tSGC, eTGC);
                    if (_oz(z, 22, oNGC, hMGC, gg)) {
                        eTGC.wxVkey = 1;
                        var l5GC = _n('v');
                        _rz(z, l5GC, 'class', 23, oNGC, hMGC, gg);
                        var a6GC = _v();
                        _(l5GC, a6GC);
                        if (_oz(z, 24, oNGC, hMGC, gg)) {
                            a6GC.wxVkey = 1;
                            var e8GC = _n('v');
                            _rz(z, e8GC, 'class', 25, oNGC, hMGC, gg);
                            var b9GC = _oz(z, 26, oNGC, hMGC, gg);
                            _(e8GC, b9GC);
                            _(a6GC, e8GC);
                        }
                        var t7GC = _v();
                        _(l5GC, t7GC);
                        if (_oz(z, 27, oNGC, hMGC, gg)) {
                            t7GC.wxVkey = 1;
                            var o0GC = _n('v');
                            var xAHC = _oz(z, 28, oNGC, hMGC, gg);
                            _(o0GC, xAHC);
                            _(t7GC, o0GC);
                        }
                        a6GC.wxXCkey = 1;
                        t7GC.wxXCkey = 1;
                        _(eTGC, l5GC);
                    }
                    var oBHC = _n('v');
                    _rz(z, oBHC, 'class', 29, oNGC, hMGC, gg);
                    var fCHC = _oz(z, 30, oNGC, hMGC, gg);
                    _(oBHC, fCHC);
                    var cDHC = _n('text');
                    var hEHC = _oz(z, 31, oNGC, hMGC, gg);
                    _(cDHC, hEHC);
                    _(oBHC, cDHC);
                    _(tSGC, oBHC);
                    var bUGC = _v();
                    _(tSGC, bUGC);
                    if (_oz(z, 32, oNGC, hMGC, gg)) {
                        bUGC.wxVkey = 1;
                        var oFHC = _n('v');
                        _rz(z, oFHC, 'class', 33, oNGC, hMGC, gg);
                        var cGHC = _oz(z, 34, oNGC, hMGC, gg);
                        _(oFHC, cGHC);
                        _(bUGC, oFHC);
                    } else if (_oz(z, 35, oNGC, hMGC, gg)) {
                        bUGC.wxVkey = 2;
                        var oHHC = _n('v');
                        _rz(z, oHHC, 'class', 36, oNGC, hMGC, gg);
                        var lIHC = _oz(z, 37, oNGC, hMGC, gg);
                        _(oHHC, lIHC);
                        _(bUGC, oHHC);
                    } else if (_oz(z, 38, oNGC, hMGC, gg)) {
                        bUGC.wxVkey = 3;
                        var aJHC = _n('v');
                        _rz(z, aJHC, 'class', 39, oNGC, hMGC, gg);
                        var tKHC = _oz(z, 40, oNGC, hMGC, gg);
                        _(aJHC, tKHC);
                        _(bUGC, aJHC);
                    }
                    eTGC.wxXCkey = 1;
                    bUGC.wxXCkey = 1;
                    _(lQGC, tSGC);
                    var eLHC = _mz(z, 'v', ['bindtap', 41, 'class', 1, 'data-user-no', 2], [], oNGC, hMGC, gg);
                    _(lQGC, eLHC);
                    _(cOGC, lQGC);
                    return cOGC;
                };
                fKGC.wxXCkey = 4;
                _2z(z, 9, cLGC, e, s, gg, fKGC, 'item', 'index', 'index');
                _(xIGC, oJGC);
            }
            var bMHC = _n('t');
            _(oHGC, bMHC);
            xIGC.wxXCkey = 1;
            xIGC.wxXCkey = 3;
            _(tEGC, oHGC);
            var eFGC = _v();
            _(tEGC, eFGC);
            if (_oz(z, 44, e, s, gg)) {
                eFGC.wxVkey = 1;
                var oNHC = _n('v');
                _rz(z, oNHC, 'class', 45, e, s, gg);
                var xOHC = _n('bw');
                _rz(z, xOHC, 'hintText', 46, e, s, gg);
                _(oNHC, xOHC);
                _(eFGC, oNHC);
            }
            eFGC.wxXCkey = 1;
            eFGC.wxXCkey = 3;
            _(r, tEGC);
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
                g = '$gwx19_XC_30';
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
    $gwx19_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxml'] = [
        $gwx19_XC_30,
        './packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxml'] = $gwx19_XC_30(
        './packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a30{align-items:flex-start;background:#fff;border-top:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'a30:first-child{border-top:none}\n.',
            [1],
            'a30 .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 80],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'a30 .',
            [1],
            'f6{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'a30 .',
            [1],
            'f6 .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 36],
            ';max-width:',
            [0, 480],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'a30 .',
            [1],
            'f6 .',
            [1],
            'gn{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'a30 .',
            [1],
            'f6 .',
            [1],
            'gn wx-v,.',
            [1],
            'a30 .',
            [1],
            'f6 .',
            [1],
            'gn wx-view{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'a30 .',
            [1],
            'f6 .',
            [1],
            'gn .',
            [1],
            'a6a{margin-left:0}\n.',
            [1],
            'a30 .',
            [1],
            'f6 .',
            [1],
            'elu{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 24],
            ';height:',
            [0, 56],
            ';line-height:',
            [0, 56],
            ';margin-top:',
            [0, 12],
            ';padding:0 ',
            [0, 16],
            '}\n.',
            [1],
            'a30 .',
            [1],
            'f6 .',
            [1],
            'elu wx-text{color:#9c9c9c}\n.',
            [1],
            'a30 .',
            [1],
            'f6 .',
            [1],
            'eqh{color:#ffbb62;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'a30 .',
            [1],
            'f6 .',
            [1],
            'eqh.',
            [1],
            'c-v{color:#ff6722}\n.',
            [1],
            'a30 .',
            [1],
            'a13{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/10da.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';position:absolute;right:',
            [0, 24],
            ';top:',
            [0, 24],
            ';width:',
            [0, 40],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxss:1:732)',
        {
            path: './packageHelpSell/pages/helpSellChangeHistory/helpSellChangeHistory.wxss'
        }
    );
}
