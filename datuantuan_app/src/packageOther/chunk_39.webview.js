$gwx15_XC_33 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_33 || [];
        function gz$gwx15_XC_33_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_33_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_33_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_33_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '注销账号需处理订单']);
                Z([3, 'lq']);
                Z([3, '为了避免注销账号后团员投诉问题无法追溯，需要您处理完以下订单才可注销账号，订单处理完后列表次日更新。']);
                Z([
                    [2, '==='],
                    [[7], [3, 'hasDataStatus']],
                    [1, 0]
                ]);
                Z([3, 'tt']);
                Z([3, 'dd']);
                Z([3, 'aspectFit']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/9948.png.slim.png']);
                Z([3, '$onPageViewTouchEnd']);
                Z([
                    [2, '==='],
                    [[7], [3, 'hasDataStatus']],
                    [1, 1]
                ]);
                Z([3, 'tab-wrap']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']], [3, 'px']]);
                Z([3, 'item']);
                Z([[7], [3, 'TAB_LIST']]);
                Z([3, 'type']);
                Z([3, 'handleTapTab']);
                Z([
                    a,
                    [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'currentTab']], [3, 'type']],
                            [[6], [[7], [3, 'item']], [3, 'type']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([3, 'a97']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'content']]]);
                Z([3, 'loadMoreOrderList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'list']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 1000]);
                Z([[7], [3, 'list']]);
                Z([3, 'parentOrderSn']);
                Z([3, 'updateListItem']);
                Z([3, 'updateListItemWithData']);
                Z([[7], [3, 'index']]);
                Z(z[18]);
                Z([3, 'item-wrap']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'list']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, 'fm9']);
                Z([3, '暂无相关订单~']);
                Z([3, 'order']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_33_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_33_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_33 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_33 = true;
        var x = ['./packageOther/pages/mallLogoutOrder/mallLogoutOrder.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_33_1();
            var hIKC = _n('r');
            _rz(z, hIKC, 'style', 0, e, s, gg);
            var cKKC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hIKC, cKKC);
            var oLKC = _n('v');
            _rz(z, oLKC, 'class', 2, e, s, gg);
            var lMKC = _oz(z, 3, e, s, gg);
            _(oLKC, lMKC);
            _(hIKC, oLKC);
            var oJKC = _v();
            _(hIKC, oJKC);
            if (_oz(z, 4, e, s, gg)) {
                oJKC.wxVkey = 1;
                var aNKC = _n('v');
                _rz(z, aNKC, 'class', 5, e, s, gg);
                var tOKC = _mz(z, 'g', ['externalClass', 6, 'mode', 1, 'src', 2], [], e, s, gg);
                _(aNKC, tOKC);
                _(oJKC, aNKC);
            } else {
                oJKC.wxVkey = 2;
                var ePKC = _n('v');
                _rz(z, ePKC, 'bind:touchend', 9, e, s, gg);
                var bQKC = _v();
                _(ePKC, bQKC);
                if (_oz(z, 10, e, s, gg)) {
                    bQKC.wxVkey = 1;
                    var xSKC = _mz(z, 'v', ['class', 11, 'style', 1], [], e, s, gg);
                    var oTKC = _v();
                    _(xSKC, oTKC);
                    var fUKC = function (hWKC, cVKC, oXKC, gg) {
                        var oZKC = _mz(z, 'v', ['bind:tap', 16, 'class', 1, 'data-tab', 2], [], hWKC, cVKC, gg);
                        var l1KC = _n('v');
                        _rz(z, l1KC, 'class', 19, hWKC, cVKC, gg);
                        var a2KC = _oz(z, 20, hWKC, cVKC, gg);
                        _(l1KC, a2KC);
                        _(oZKC, l1KC);
                        _(oXKC, oZKC);
                        return oXKC;
                    };
                    oTKC.wxXCkey = 2;
                    _2z(z, 14, fUKC, e, s, gg, oTKC, 'item', 'index', 'type');
                    _(bQKC, xSKC);
                }
                var t3KC = _mz(z, 's', ['bind:loadMore', 21, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var e4KC = _v();
                _(t3KC, e4KC);
                var b5KC = function (x7KC, o6KC, o8KC, gg) {
                    var c0KC = _mz(z, 'b2', ['bind:updateListItem', 29, 'bind:updateListItemWithData', 1, 'index', 2, 'item', 3, 'itemWrapClass', 4], [], x7KC, o6KC, gg);
                    _(o8KC, c0KC);
                    return o8KC;
                };
                e4KC.wxXCkey = 4;
                _2z(z, 27, b5KC, e, s, gg, e4KC, 'item', 'index', 'parentOrderSn');
                _(ePKC, t3KC);
                var oRKC = _v();
                _(ePKC, oRKC);
                if (_oz(z, 34, e, s, gg)) {
                    oRKC.wxVkey = 1;
                    var hALC = _n('v');
                    _rz(z, hALC, 'class', 35, e, s, gg);
                    var oBLC = _mz(z, 'bw', ['hintText', 36, 'type', 1], [], e, s, gg);
                    _(hALC, oBLC);
                    _(oRKC, hALC);
                }
                bQKC.wxXCkey = 1;
                oRKC.wxXCkey = 1;
                oRKC.wxXCkey = 3;
                _(oJKC, ePKC);
            }
            var cCLC = _n('t');
            _(hIKC, cCLC);
            var oDLC = _n('an');
            _rz(z, oDLC, 'id', 38, e, s, gg);
            _(hIKC, oDLC);
            oJKC.wxXCkey = 1;
            oJKC.wxXCkey = 3;
            oJKC.wxXCkey = 3;
            _(r, hIKC);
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
                g = '$gwx15_XC_33';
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
    $gwx15_XC_33();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/mallLogoutOrder/mallLogoutOrder.wxml'] = [$gwx15_XC_33, './packageOther/pages/mallLogoutOrder/mallLogoutOrder.wxml'];
} else {
    __wxAppCode__['packageOther/pages/mallLogoutOrder/mallLogoutOrder.wxml'] = $gwx15_XC_33('./packageOther/pages/mallLogoutOrder/mallLogoutOrder.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/mallLogoutOrder/mallLogoutOrder.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'lq{background-color:#fff9e4;color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';padding:',
            [0, 18],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'tab-wrap{background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;position:sticky;position:-webkit-sticky;z-index:20}\n.',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{display:flex;flex:1;height:',
            [0, 96],
            ';justify-content:center}\n.',
            [1],
            'tab-wrap .',
            [1],
            'tab-item .',
            [1],
            'a97{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 32],
            '}\n.',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'lz .',
            [1],
            'a97{color:var(--theme-color-green,#07c160);font-weight:500;position:relative}\n.',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'lz .',
            [1],
            'a97:after{background-color:var(--theme-color-green,#07c160);bottom:0;content:"";height:',
            [0, 4],
            ';left:0;position:absolute;width:100%}\n.',
            [1],
            'item-wrap{border-radius:',
            [0, 16],
            ';margin:',
            [0, 16],
            ' ',
            [0, 24],
            ';width:auto!important}\n.',
            [1],
            'tt{align-items:center;display:flex;flex-direction:column;justify-content:center;left:0;position:fixed;top:33vh;width:100vw}\n.',
            [1],
            'tt .',
            [1],
            'dd{height:',
            [0, 232],
            ';width:',
            [0, 384],
            '}\n.',
            [1],
            'fm9{height:50vh;position:relative}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/mallLogoutOrder/mallLogoutOrder.wxss'
        }
    );
}
