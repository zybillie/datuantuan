$gwx7_XC_45 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_45 || [];
        function gz$gwx7_XC_45_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_45_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_45_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_45_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'toggleHeaderSelect']);
                Z([3, 'cbt']);
                Z([3, 'df7']);
                Z([a, [3, ' '], [[7], [3, 'headerText']], [3, ' ']]);
                Z([[7], [3, 'canSwitch']]);
                Z([3, 'aor']);
                Z([3, '$onPageViewTouchEnd']);
                Z([3, 'all-order-manage-page']);
                Z([3, 'e5e']);
                Z([3, 'top-tips-container']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'topTipsFixed']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'position:fixed;top:'],
                            [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']]
                        ],
                        [1, 'px']
                    ],
                    [1, '']
                ]);
                Z([[7], [3, 'showStarOrderTip']]);
                Z([3, 'star-order-tips']);
                Z([
                    a,
                    [3, 'e5g '],
                    [
                        [2, '?:'],
                        [
                            [2, '!=='],
                            [[7], [3, 'showStarOrderTip']],
                            [1, false]
                        ],
                        [1, 't6'],
                        [1, '']
                    ]
                ]);
                Z([3, 'ec']);
                Z(z[15]);
                Z([[6], [[7], [3, 'ACTION_PROP']], [3, 'ALL_ORDER_MANAGE']]);
                Z([[6], [[7], [3, 'userInfo']], [3, 'userNo']]);
                Z([[7], [3, 'topTipsFixed']]);
                Z([3, 'e5f']);
                Z([a, [3, 'height: '], [[7], [3, 'topTipsHeight']], [3, 'px']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectedPage']],
                    [[6], [[7], [3, 'PAGE_TYPE']], [3, 'TO_B']]
                ]);
                Z([3, 'order-list']);
                Z(z[12]);
                Z([[7], [3, 'query']]);
                Z(z[21][2]);
                Z([[7], [3, 'trackingData']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectedPage']],
                    [[6], [[7], [3, 'PAGE_TYPE']], [3, 'TO_B_ACG']]
                ]);
                Z([3, 'order-list-b-acg']);
                Z(z[12]);
                Z(z[25]);
                Z(z[21][2]);
                Z([[7], [3, 'toBTracingData']]);
                Z([[6], [[7], [3, 'ACTION_PROP']], [3, 'ALL_ORDER_MANAGE_DIALOG']]);
                Z(z[18]);
                Z([3, '_wxModal']);
                Z(z[13]);
                Z([3, 't-']);
                Z([3, 'dd']);
                Z([3, '您有明星团订单即将逾期发货，请尽快处理']);
                Z([3, 'ee']);
                Z([3, 'btn']);
                Z([3, '去处理']);
                Z([[7], [3, 'pageSelectPanelVisible']]);
                Z(z[1]);
                Z([3, 'preventTouchMove']);
                Z([3, 'aj8']);
                Z([a, [3, 'top: '], [[7], [3, 'navBarHeight']], z[21][3]]);
                Z([3, 'df8']);
                Z([[7], [3, 'pageList']]);
                Z([3, 'index']);
                Z([3, 'handlePageSelect']);
                Z([3, 'df9']);
                Z([[7], [3, 'item']]);
                Z([3, 'df_']);
                Z([a, z[4][1], [[6], [[7], [3, 'item']], [3, 'text']], z[4][1]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'PAGE_TYPE']], [3, 'TO_B']]
                    ],
                    [[6], [[6], [[7], [3, 'badgeData']], [[6], [[7], [3, 'BADGE_ID']], [3, 'COMPLEXT_ORDER_LIST']]], [3, 'number']]
                ]);
                Z([[6], [[6], [[7], [3, 'badgeData']], [[6], [[7], [3, 'BADGE_ID']], [3, 'COMPLEXT_ORDER_LIST']]], [3, 'number']]);
                Z([3, 'e5h']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_45_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_45_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_45 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_45 = true;
        var x = ['./packageToB/pages/allOrderManage/index.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['star-order-tips'] = function (e, s, r, gg) {
            var z = gz$gwx7_XC_45_1();
            var b = x[0] + ':star-order-tips';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToB/pages/allOrderManage/index.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 38, e, s, gg);
                var xC = _n('v');
                _rz(z, xC, 'class', 39, e, s, gg);
                var oD = _oz(z, 40, e, s, gg);
                _(xC, oD);
                _(oB, xC);
                var fE = _mz(z, 'v', ['catch:tap', 41, 'class', 1], [], e, s, gg);
                var cF = _oz(z, 43, e, s, gg);
                _(fE, cF);
                _(oB, fE);
                _(r, oB);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_45_1();
            var cSHE = _n('r');
            _rz(z, cSHE, 'style', 0, e, s, gg);
            var lUHE = _mz(z, 'el', ['hiddenBorder', -1, 'usePlace', -1], [], e, s, gg);
            var aVHE = _mz(z, 'v', ['catch:tap', 1, 'class', 1], [], e, s, gg);
            var tWHE = _n('v');
            _rz(z, tWHE, 'class', 3, e, s, gg);
            var bYHE = _oz(z, 4, e, s, gg);
            _(tWHE, bYHE);
            var eXHE = _v();
            _(tWHE, eXHE);
            if (_oz(z, 5, e, s, gg)) {
                eXHE.wxVkey = 1;
                var oZHE = _n('v');
                _rz(z, oZHE, 'class', 6, e, s, gg);
                _(eXHE, oZHE);
            }
            eXHE.wxXCkey = 1;
            _(aVHE, tWHE);
            _(lUHE, aVHE);
            _(cSHE, lUHE);
            var x1HE = _mz(z, 'v', ['bind:touchend', 7, 'class', 1], [], e, s, gg);
            var h5HE = _mz(z, 'v', ['class', 9, 'id', 1, 'style', 2], [], e, s, gg);
            var o6HE = _v();
            _(h5HE, o6HE);
            if (_oz(z, 12, e, s, gg)) {
                o6HE.wxVkey = 1;
                var c7HE = _v();
                _(o6HE, c7HE);
                var o8HE = _oz(z, 13, e, s, gg);
                var l9HE = _gd(x[0], o8HE, e_, d_);
                if (l9HE) {
                    var a0HE = {};
                    var cur_globalf = gg.f;
                    c7HE.wxXCkey = 3;
                    l9HE(a0HE, a0HE, c7HE, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(o8HE, x[0], 4, 247);
                }
            }
            var tAIE = _n('v');
            _rz(z, tAIE, 'class', 14, e, s, gg);
            var eBIE = _mz(z, 'cs', ['bind:closeDialog', 15, 'bind:update', 1, 'publicNumber', 2, 'userNo', 3], [], e, s, gg);
            _(tAIE, eBIE);
            _(h5HE, tAIE);
            o6HE.wxXCkey = 1;
            _(x1HE, h5HE);
            var o2HE = _v();
            _(x1HE, o2HE);
            if (_oz(z, 19, e, s, gg)) {
                o2HE.wxVkey = 1;
                var bCIE = _mz(z, 'v', ['class', 20, 'style', 1], [], e, s, gg);
                _(o2HE, bCIE);
            }
            var f3HE = _v();
            _(x1HE, f3HE);
            if (_oz(z, 22, e, s, gg)) {
                f3HE.wxVkey = 1;
                var oDIE = _mz(z, 'o3', ['id', 23, 'noTips', 1, 'query', 2, 'topTipsHeight', 3, 'trackingData', 4], [], e, s, gg);
                _(f3HE, oDIE);
            }
            var c4HE = _v();
            _(x1HE, c4HE);
            if (_oz(z, 28, e, s, gg)) {
                c4HE.wxVkey = 1;
                var xEIE = _mz(z, 'o4', ['id', 29, 'noTips', 1, 'query', 2, 'topTipsHeight', 3, 'trackingData', 4], [], e, s, gg);
                _(c4HE, xEIE);
            }
            o2HE.wxXCkey = 1;
            f3HE.wxXCkey = 1;
            f3HE.wxXCkey = 3;
            c4HE.wxXCkey = 1;
            c4HE.wxXCkey = 3;
            _(cSHE, x1HE);
            var oFIE = _mz(z, 'cs', ['publicNumber', 34, 'userNo', 1], [], e, s, gg);
            _(cSHE, oFIE);
            var fGIE = _n('an');
            _rz(z, fGIE, 'id', 36, e, s, gg);
            _(cSHE, fGIE);
            var oTHE = _v();
            _(cSHE, oTHE);
            if (_oz(z, 44, e, s, gg)) {
                oTHE.wxVkey = 1;
                var cHIE = _mz(z, 'v', ['catch:tap', 45, 'catch:touchmove', 1, 'class', 2, 'style', 3], [], e, s, gg);
                var hIIE = _n('v');
                _rz(z, hIIE, 'class', 49, e, s, gg);
                var oJIE = _v();
                _(hIIE, oJIE);
                var cKIE = function (lMIE, oLIE, aNIE, gg) {
                    var ePIE = _mz(z, 'v', ['catch:tap', 52, 'class', 1, 'data-page', 2], [], lMIE, oLIE, gg);
                    var bQIE = _n('v');
                    _rz(z, bQIE, 'class', 55, lMIE, oLIE, gg);
                    var xSIE = _oz(z, 56, lMIE, oLIE, gg);
                    _(bQIE, xSIE);
                    var oRIE = _v();
                    _(bQIE, oRIE);
                    if (_oz(z, 57, lMIE, oLIE, gg)) {
                        oRIE.wxVkey = 1;
                        var oTIE = _mz(z, 'b4', ['pureText', -1, 'content', 58, 'externalClass', 1], [], lMIE, oLIE, gg);
                        _(oRIE, oTIE);
                    }
                    oRIE.wxXCkey = 1;
                    oRIE.wxXCkey = 3;
                    _(ePIE, bQIE);
                    _(aNIE, ePIE);
                    return aNIE;
                };
                oJIE.wxXCkey = 4;
                _2z(z, 50, cKIE, e, s, gg, oJIE, 'item', 'index', 'index');
                _(cHIE, hIIE);
                _(oTHE, cHIE);
            }
            oTHE.wxXCkey = 1;
            oTHE.wxXCkey = 3;
            _(r, cSHE);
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
                g = '$gwx7_XC_45';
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
    $gwx7_XC_45();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/allOrderManage/index.wxml'] = [$gwx7_XC_45, './packageToB/pages/allOrderManage/index.wxml'];
} else {
    __wxAppCode__['packageToB/pages/allOrderManage/index.wxml'] = $gwx7_XC_45('./packageToB/pages/allOrderManage/index.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/allOrderManage/index.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh}\n.',
            [1],
            'e5e,.',
            [1],
            'e5f,body{width:100%}\n.',
            [1],
            'e5g.',
            [1],
            't6{display:none}\n.',
            [1],
            'cbt{align-items:center;color:#151516;display:flex;font-size:',
            [0, 34],
            ';font-weight:700;justify-content:center;width:100%}\n.',
            [1],
            'cbt,.',
            [1],
            'cbt .',
            [1],
            'df7{position:relative}\n.',
            [1],
            'cbt .',
            [1],
            'aor{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-repeat:no-repeat;background-size:cover;height:',
            [0, 22],
            ';margin-left:',
            [0, 10],
            ';position:absolute;right:',
            [0, -28],
            ';top:',
            [0, 15],
            ';transform:rotate(90deg);width:',
            [0, 22],
            '}\n.',
            [1],
            't-{align-items:center;background-color:#fff9e4;color:#ff6722;display:flex;height:',
            [0, 70],
            ';justify-content:space-between;padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            't- .',
            [1],
            'btn,.',
            [1],
            't- .',
            [1],
            'dd{font-size:',
            [0, 26],
            '}\n.',
            [1],
            't- .',
            [1],
            'btn{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 4],
            ';color:#fff;height:',
            [0, 46],
            ';line-height:',
            [0, 46],
            ';text-align:center;width:',
            [0, 102],
            '}\n.',
            [1],
            'df8{background-color:#fff}\n.',
            [1],
            'df8 .',
            [1],
            'df9{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 112],
            ';justify-content:center}\n.',
            [1],
            'df8 .',
            [1],
            'df9 .',
            [1],
            'df_{line-height:1;position:relative}\n.',
            [1],
            'df8 .',
            [1],
            'df9 .',
            [1],
            'df_ .',
            [1],
            'e5h{position:absolute;right:',
            [0, -8],
            ';top:50%}\n.',
            [1],
            'aj8{background-color:rgba(0,0,0,.5);height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:2000}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/allOrderManage/index.wxss:1:68)',
        {
            path: './packageToB/pages/allOrderManage/index.wxss'
        }
    );
}
