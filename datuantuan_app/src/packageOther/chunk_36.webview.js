$gwx15_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_30 || [];
        function gz$gwx15_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_30_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '反馈记录']);
                Z([[6], [[7], [3, 'feedBackList']], [3, 'length']]);
                Z([3, 'loadFeedBackList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '感谢您的反馈～']);
                Z([3, 'fmh']);
                Z([[7], [3, 'feedBackList']]);
                Z([3, 'index']);
                Z([3, 'forwardDetail']);
                Z([3, 'fmi']);
                Z([[6], [[7], [3, 'item']], [3, 'complaintId']]);
                Z([3, 'fmj']);
                Z([3, 'fmk']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'title']]]);
                Z([3, 'ev']);
                Z([3, 'fml']);
                Z([3, 'fmm']);
                Z([[6], [[7], [3, 'item']], [3, 'subTitle']]);
                Z([3, 'fmf']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'subTitle']]]);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'content']], [3, ' ']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'images']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'images']], [3, 'length']]
                ]);
                Z([3, 'si']);
                Z([3, 'img']);
                Z([[6], [[7], [3, 'item']], [3, 'images']]);
                Z(z[10]);
                Z([3, 'uz']);
                Z([3, 'e_']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'img']]);
                Z([3, 'fmn']);
                Z([3, 'd1']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'timeStr']]]);
                Z([3, 'handleCancel']);
                Z([3, 'u6']);
                Z(z[13]);
                Z([3, '取消投诉']);
                Z([
                    [2, '!'],
                    [[7], [3, 'loading']]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无数据']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_30 = true;
        var x = ['./packageOther/pages/feedBackList/feedBackList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_30_1();
            var oVHC = _n('r');
            _rz(z, oVHC, 'style', 0, e, s, gg);
            var aXHC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oVHC, aXHC);
            var lWHC = _v();
            _(oVHC, lWHC);
            if (_oz(z, 2, e, s, gg)) {
                lWHC.wxVkey = 1;
                var tYHC = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4], [], e, s, gg);
                var eZHC = _n('v');
                _rz(z, eZHC, 'class', 8, e, s, gg);
                var b1HC = _v();
                _(eZHC, b1HC);
                var o2HC = function (o4HC, x3HC, f5HC, gg) {
                    var h7HC = _mz(z, 'v', ['bindtap', 11, 'class', 1, 'data-feed-back-id', 2], [], o4HC, x3HC, gg);
                    var o8HC = _n('v');
                    _rz(z, o8HC, 'class', 14, o4HC, x3HC, gg);
                    var c9HC = _n('v');
                    _rz(z, c9HC, 'class', 15, o4HC, x3HC, gg);
                    var o0HC = _oz(z, 16, o4HC, x3HC, gg);
                    _(c9HC, o0HC);
                    _(o8HC, c9HC);
                    var lAIC = _n('v');
                    _rz(z, lAIC, 'class', 17, o4HC, x3HC, gg);
                    _(o8HC, lAIC);
                    _(h7HC, o8HC);
                    var aBIC = _n('v');
                    _rz(z, aBIC, 'class', 18, o4HC, x3HC, gg);
                    var eDIC = _n('v');
                    _rz(z, eDIC, 'class', 19, o4HC, x3HC, gg);
                    var bEIC = _v();
                    _(eDIC, bEIC);
                    if (_oz(z, 20, o4HC, x3HC, gg)) {
                        bEIC.wxVkey = 1;
                        var oFIC = _n('text');
                        _rz(z, oFIC, 'class', 21, o4HC, x3HC, gg);
                        var xGIC = _oz(z, 22, o4HC, x3HC, gg);
                        _(oFIC, xGIC);
                        _(bEIC, oFIC);
                    }
                    var oHIC = _oz(z, 23, o4HC, x3HC, gg);
                    _(eDIC, oHIC);
                    bEIC.wxXCkey = 1;
                    _(aBIC, eDIC);
                    var tCIC = _v();
                    _(aBIC, tCIC);
                    if (_oz(z, 24, o4HC, x3HC, gg)) {
                        tCIC.wxVkey = 1;
                        var fIIC = _n('v');
                        _rz(z, fIIC, 'class', 25, o4HC, x3HC, gg);
                        var cJIC = _v();
                        _(fIIC, cJIC);
                        var hKIC = function (cMIC, oLIC, oNIC, gg) {
                            var aPIC = _n('v');
                            _rz(z, aPIC, 'class', 29, cMIC, oLIC, gg);
                            var tQIC = _mz(z, 'g', ['externalClass', 30, 'mode', 1, 'src', 2], [], cMIC, oLIC, gg);
                            _(aPIC, tQIC);
                            _(oNIC, aPIC);
                            return oNIC;
                        };
                        cJIC.wxXCkey = 4;
                        _2z(z, 27, hKIC, o4HC, x3HC, gg, cJIC, 'img', 'index', 'index');
                        _(tCIC, fIIC);
                    }
                    tCIC.wxXCkey = 1;
                    tCIC.wxXCkey = 3;
                    _(h7HC, aBIC);
                    var eRIC = _n('v');
                    _rz(z, eRIC, 'class', 33, o4HC, x3HC, gg);
                    var bSIC = _n('v');
                    _rz(z, bSIC, 'class', 34, o4HC, x3HC, gg);
                    var oTIC = _oz(z, 35, o4HC, x3HC, gg);
                    _(bSIC, oTIC);
                    _(eRIC, bSIC);
                    var xUIC = _mz(z, 'v', ['catchtap', 36, 'class', 1, 'data-feed-back-id', 2], [], o4HC, x3HC, gg);
                    var oVIC = _oz(z, 39, o4HC, x3HC, gg);
                    _(xUIC, oVIC);
                    _(eRIC, xUIC);
                    _(h7HC, eRIC);
                    _(f5HC, h7HC);
                    return f5HC;
                };
                b1HC.wxXCkey = 4;
                _2z(z, 9, o2HC, e, s, gg, b1HC, 'item', 'index', 'index');
                _(tYHC, eZHC);
                _(lWHC, tYHC);
            } else if (_oz(z, 40, e, s, gg)) {
                lWHC.wxVkey = 2;
                var fWIC = _n('v');
                _rz(z, fWIC, 'class', 41, e, s, gg);
                var cXIC = _n('bw');
                _rz(z, cXIC, 'hintText', 42, e, s, gg);
                _(fWIC, cXIC);
                _(lWHC, fWIC);
            }
            var hYIC = _n('an');
            _rz(z, hYIC, 'id', 43, e, s, gg);
            _(oVHC, hYIC);
            lWHC.wxXCkey = 1;
            lWHC.wxXCkey = 3;
            lWHC.wxXCkey = 3;
            _(r, oVHC);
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
                g = '$gwx15_XC_30';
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
    $gwx15_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/feedBackList/feedBackList.wxml'] = [$gwx15_XC_30, './packageOther/pages/feedBackList/feedBackList.wxml'];
} else {
    __wxAppCode__['packageOther/pages/feedBackList/feedBackList.wxml'] = $gwx15_XC_30('./packageOther/pages/feedBackList/feedBackList.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/feedBackList/feedBackList.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{background-color:#fff;flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'fmh,.',
            [1],
            'fmh .',
            [1],
            'fmi{width:100%}\n.',
            [1],
            'fmh .',
            [1],
            'fmi{background-color:#fff}\n.',
            [1],
            'fmh .',
            [1],
            'fmi:not(:last-child){margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fmj{align-items:center;display:flex;height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fmj .',
            [1],
            'fmk{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fmj .',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fml{border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fml .',
            [1],
            'fmm{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fml .',
            [1],
            'fmm .',
            [1],
            'fmf{background-color:rgba(7,193,96,.12);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 26],
            ';line-height:',
            [0, 42],
            ';margin-right:',
            [0, 12],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fml .',
            [1],
            'si{align-items:center;display:flex;flex-wrap:wrap;overflow:hidden}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fml .',
            [1],
            'si .',
            [1],
            'uz{border-radius:',
            [0, 4],
            ';flex-shrink:0;height:',
            [0, 212],
            ';margin-top:',
            [0, 24],
            ';overflow:hidden;width:',
            [0, 212],
            '}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fml .',
            [1],
            'si .',
            [1],
            'uz:not(:nth-child(3n)){margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fml .',
            [1],
            'si .',
            [1],
            'uz .',
            [1],
            'e_{display:block;height:100%;width:100%}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fmn{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 82],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fmn .',
            [1],
            'd1{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 24],
            '}\n.',
            [1],
            'fmh .',
            [1],
            'fmi .',
            [1],
            'fmn .',
            [1],
            'u6{align-items:center;border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';color:#151516;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';justify-content:center;width:',
            [0, 128],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageOther/pages/feedBackList/feedBackList.wxss:1:1)',
        {
            path: './packageOther/pages/feedBackList/feedBackList.wxss'
        }
    );
}
