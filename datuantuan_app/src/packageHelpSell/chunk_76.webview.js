$gwx19_XC_74 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_74 || [];
        function gz$gwx19_XC_74_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_74_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_74_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_74_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([a, [[7], [3, 'nickname']], [3, '的推荐佣金']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'hasMore']],
                    [[6], [[7], [3, 'list']], [3, 'length']]
                ]);
                Z([3, 't']);
                Z([3, '推荐的供货团长']);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'item']);
                Z([3, 'gh']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'dy']);
                Z([3, 'j']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([3, 'e0b']);
                Z([3, ' 佣金比例']);
                Z([3, 'e0c']);
                Z([
                    a,
                    [
                        [2, '/'],
                        [[6], [[7], [3, 'item']], [3, 'recCommissionRate']],
                        [1, 1000]
                    ],
                    [3, '%']
                ]);
                Z([3, ' 推荐佣金']);
                Z([3, 'e0c ll']);
                Z([a, [3, '￥'], [[6], [[7], [3, 'item']], [3, 'recCommission']]]);
                Z([[6], [[7], [3, 'item']], [3, 'inProtectTime']]);
                Z([3, 'e0a']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无数据']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_74_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_74_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_74 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_74 = true;
        var x = ['./packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_74_1();
            var f15E = _n('r');
            _rz(z, f15E, 'style', 0, e, s, gg);
            var h35E = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(f15E, h35E);
            var c25E = _v();
            _(f15E, c25E);
            if (_oz(z, 2, e, s, gg)) {
                c25E.wxVkey = 1;
                var o45E = _n('v');
                _rz(z, o45E, 'class', 3, e, s, gg);
                var c55E = _oz(z, 4, e, s, gg);
                _(o45E, c55E);
                _(c25E, o45E);
                var o65E = _mz(z, 's', ['bind:loadMore', 5, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var l75E = _v();
                _(o65E, l75E);
                var a85E = function (e05E, t95E, bA6E, gg) {
                    var xC6E = _n('v');
                    _rz(z, xC6E, 'class', 13, e05E, t95E, gg);
                    var fE6E = _n('v');
                    _rz(z, fE6E, 'class', 14, e05E, t95E, gg);
                    var cF6E = _mz(z, 'j', ['externalClass', 15, 'src', 1], [], e05E, t95E, gg);
                    _(fE6E, cF6E);
                    _(xC6E, fE6E);
                    var hG6E = _n('v');
                    _rz(z, hG6E, 'class', 17, e05E, t95E, gg);
                    var oH6E = _n('v');
                    _rz(z, oH6E, 'class', 18, e05E, t95E, gg);
                    var cI6E = _oz(z, 19, e05E, t95E, gg);
                    _(oH6E, cI6E);
                    _(hG6E, oH6E);
                    var oJ6E = _n('v');
                    _rz(z, oJ6E, 'class', 20, e05E, t95E, gg);
                    var lK6E = _oz(z, 21, e05E, t95E, gg);
                    _(oJ6E, lK6E);
                    var aL6E = _n('text');
                    _rz(z, aL6E, 'class', 22, e05E, t95E, gg);
                    var tM6E = _oz(z, 23, e05E, t95E, gg);
                    _(aL6E, tM6E);
                    _(oJ6E, aL6E);
                    var eN6E = _oz(z, 24, e05E, t95E, gg);
                    _(oJ6E, eN6E);
                    var bO6E = _n('text');
                    _rz(z, bO6E, 'class', 25, e05E, t95E, gg);
                    var oP6E = _oz(z, 26, e05E, t95E, gg);
                    _(bO6E, oP6E);
                    _(oJ6E, bO6E);
                    _(hG6E, oJ6E);
                    _(xC6E, hG6E);
                    var oD6E = _v();
                    _(xC6E, oD6E);
                    if (_oz(z, 27, e05E, t95E, gg)) {
                        oD6E.wxVkey = 1;
                        var xQ6E = _n('v');
                        _rz(z, xQ6E, 'class', 28, e05E, t95E, gg);
                        _(oD6E, xQ6E);
                    }
                    oD6E.wxXCkey = 1;
                    _(bA6E, xC6E);
                    return bA6E;
                };
                l75E.wxXCkey = 4;
                _2z(z, 11, a85E, e, s, gg, l75E, 'item', 'index', 'index');
                _(c25E, o65E);
            } else if (_oz(z, 29, e, s, gg)) {
                c25E.wxVkey = 2;
                var oR6E = _n('v');
                _rz(z, oR6E, 'class', 30, e, s, gg);
                var fS6E = _n('bw');
                _rz(z, fS6E, 'hintText', 31, e, s, gg);
                _(oR6E, fS6E);
                _(c25E, oR6E);
            }
            c25E.wxXCkey = 1;
            c25E.wxXCkey = 3;
            c25E.wxXCkey = 3;
            _(r, f15E);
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
                g = '$gwx19_XC_74';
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
    $gwx19_XC_74();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxml'] = [
        $gwx19_XC_74,
        './packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxml'] = $gwx19_XC_74(
        './packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\nbody{background:#fff}\n.',
            [1],
            't{font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 96],
            ';line-height:1;padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'item,.',
            [1],
            't{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex}\n.',
            [1],
            'item{padding:',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'item .',
            [1],
            'e0a{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/684d.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;bottom:0;height:',
            [0, 104],
            ';position:absolute;right:',
            [0, 12],
            ';width:',
            [0, 126],
            ';z-index:11}\n.',
            [1],
            'item .',
            [1],
            'gh,.',
            [1],
            'item .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';flex-shrink:0;height:',
            [0, 76],
            ';overflow:hidden;width:',
            [0, 76],
            '}\n.',
            [1],
            'item .',
            [1],
            'dy{margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'item .',
            [1],
            'dy .',
            [1],
            'j{color:#151516;font-size:',
            [0, 30],
            ';height:',
            [0, 40],
            ';max-width:',
            [0, 560],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'item .',
            [1],
            'dy .',
            [1],
            'e0b,.',
            [1],
            'item .',
            [1],
            'dy .',
            [1],
            'j{align-items:center;display:flex}\n.',
            [1],
            'item .',
            [1],
            'dy .',
            [1],
            'e0b{color:#9c9c9c;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'item .',
            [1],
            'dy .',
            [1],
            'e0c{margin-left:',
            [0, 8],
            ';margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'item .',
            [1],
            'dy .',
            [1],
            'll{color:#ff6722}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxss:1:121)',
        {
            path: './packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxss'
        }
    );
}
