$gwx7_XC_52 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_52 || [];
        function gz$gwx7_XC_52_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'cancelMark']],
                    [1, '批量取消标记'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isMarkGroup']],
                        [1, '我标记的团购'],
                        [1, '允许团长继续设置帮卖团']
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'list']], [3, 'length']],
                        [[7], [3, 'listHasMore']]
                    ],
                    [[7], [3, 'listLoadMoreError']]
                ]);
                Z([3, 'loadMoreList']);
                Z([[7], [3, 'listHasMore']]);
                Z([[7], [3, 'listLoadMoreError']]);
                Z([[7], [3, 'listLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'list']]);
                Z([3, 'collectionActivityNo']);
                Z([3, 'handleClick']);
                Z([3, 'ack']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'goodsId']]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'isCoronaGroup']]);
                Z([[6], [[7], [3, 'item']], [3, 'collectionActivityNo']]);
                Z([[6], [[7], [3, 'item']], [3, 'participateCount']]);
                Z(z[16]);
                Z([3, 'd5']);
                Z([[7], [3, 'item']]);
                Z(z[14]);
                Z([[6], [[7], [3, 'item']], [3, 'isActive']]);
                Z([[7], [3, 'cancelMark']]);
                Z(z[20]);
                Z([1, false]);
                Z([[7], [3, 'viewGroupbalance']]);
                Z([[7], [3, 'viewSupplyInfo']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'listLoading']]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无团购']);
                Z([[7], [3, 'isMarkGroup']]);
                Z([3, 'aya']);
                Z([3, 'jr']);
                Z(z[23]);
                Z([3, 'handleSelectAll']);
                Z([3, 'b0c']);
                Z([[7], [3, 'selectAll']]);
                Z([3, '选择当前页']);
                Z([3, 'handleBatchCancel']);
                Z([
                    a,
                    [3, 'btn '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectNum']],
                            [1, 0]
                        ],
                        [1, 'bk0'],
                        [1, '']
                    ]
                ]);
                Z([3, '取消标记']);
                Z([[7], [3, 'selectNum']]);
                Z([a, [3, '(已选'], [[7], [3, 'selectNum']], [3, ')']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'btn dnp']);
                Z([3, 'cancelMark']);
                Z([3, '批量取消标记']);
                Z([3, '138']);
                Z([3, 'closeChooseMask']);
                Z([3, 'onChooseChange']);
                Z([[7], [3, 'groupOptDisabledMap']]);
                Z([[7], [3, 'operateList']]);
                Z([[7], [3, 'chooseMaskVisible']]);
                Z(z[25]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_52 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_52 = true;
        var x = ['./packageToB/pages/continueHelpSell/continueHelpSell.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_52_1();
            var cLSE = _n('r');
            _rz(z, cLSE, 'style', 0, e, s, gg);
            var cOSE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cLSE, cOSE);
            var hMSE = _v();
            _(cLSE, hMSE);
            if (_oz(z, 2, e, s, gg)) {
                hMSE.wxVkey = 1;
                var oPSE = _mz(z, 's', ['reload', -1, 'bind:loadMore', 3, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var lQSE = _v();
                _(oPSE, lQSE);
                var aRSE = function (eTSE, tSSE, bUSE, gg) {
                    var xWSE = _mz(
                        z,
                        'v',
                        ['bindtap', 11, 'class', 1, 'data-id', 2, 'data-index', 3, 'data-is-corona-group', 4, 'data-no', 5, 'data-participate-count', 6],
                        [],
                        eTSE,
                        tSSE,
                        gg
                    );
                    var oXSE = _mz(
                        z,
                        'hz',
                        [
                            'activityNo',
                            18,
                            'bindmoreOperate',
                            1,
                            'data-item',
                            2,
                            'index',
                            3,
                            'isActive',
                            4,
                            'isFeedsEditing',
                            5,
                            'item',
                            6,
                            'showShare',
                            7,
                            'viewGroupbalance',
                            8,
                            'viewSupplyInfo',
                            9
                        ],
                        [],
                        eTSE,
                        tSSE,
                        gg
                    );
                    _(xWSE, oXSE);
                    _(bUSE, xWSE);
                    return bUSE;
                };
                lQSE.wxXCkey = 4;
                _2z(z, 9, aRSE, e, s, gg, lQSE, 'item', 'index', 'collectionActivityNo');
                _(hMSE, oPSE);
            } else if (_oz(z, 28, e, s, gg)) {
                hMSE.wxVkey = 2;
                var fYSE = _n('v');
                _rz(z, fYSE, 'class', 29, e, s, gg);
                var cZSE = _n('bw');
                _rz(z, cZSE, 'hintText', 30, e, s, gg);
                _(fYSE, cZSE);
                _(hMSE, fYSE);
            }
            var oNSE = _v();
            _(cLSE, oNSE);
            if (_oz(z, 31, e, s, gg)) {
                oNSE.wxVkey = 1;
                var h1SE = _n('v');
                _rz(z, h1SE, 'class', 32, e, s, gg);
                var o2SE = _n('v');
                _rz(z, o2SE, 'class', 33, e, s, gg);
                var c3SE = _v();
                _(o2SE, c3SE);
                if (_oz(z, 34, e, s, gg)) {
                    c3SE.wxVkey = 1;
                    var o4SE = _mz(z, 'v', ['bindtap', 35, 'class', 1], [], e, s, gg);
                    var l5SE = _n('m');
                    _rz(z, l5SE, 'select', 37, e, s, gg);
                    _(o4SE, l5SE);
                    var a6SE = _n('text');
                    var t7SE = _oz(z, 38, e, s, gg);
                    _(a6SE, t7SE);
                    _(o4SE, a6SE);
                    _(c3SE, o4SE);
                    var e8SE = _mz(z, 'v', ['bindtap', 39, 'class', 1], [], e, s, gg);
                    var o0SE = _oz(z, 41, e, s, gg);
                    _(e8SE, o0SE);
                    var b9SE = _v();
                    _(e8SE, b9SE);
                    if (_oz(z, 42, e, s, gg)) {
                        b9SE.wxVkey = 1;
                        var xATE = _n('text');
                        var oBTE = _oz(z, 43, e, s, gg);
                        _(xATE, oBTE);
                        _(b9SE, xATE);
                    }
                    b9SE.wxXCkey = 1;
                    _(c3SE, e8SE);
                } else {
                    c3SE.wxVkey = 2;
                    var fCTE = _mz(z, 'v', ['bindtap', 44, 'class', 1, 'data-path', 2], [], e, s, gg);
                    var cDTE = _oz(z, 47, e, s, gg);
                    _(fCTE, cDTE);
                    _(c3SE, fCTE);
                }
                c3SE.wxXCkey = 1;
                c3SE.wxXCkey = 3;
                _(h1SE, o2SE);
                var hETE = _n('t');
                _(h1SE, hETE);
                _(oNSE, h1SE);
                var oFTE = _n('t');
                _rz(z, oFTE, 'deltaHeight', 48, e, s, gg);
                _(oNSE, oFTE);
            }
            var cGTE = _mz(z, 'fe', ['bind:cancel', 49, 'bind:chooseChange', 1, 'disabledMap', 2, 'options', 3, 'show', 4, 'showBottomArea', 5], [], e, s, gg);
            _(cLSE, cGTE);
            var oHTE = _n('an');
            _rz(z, oHTE, 'id', 55, e, s, gg);
            _(cLSE, oHTE);
            hMSE.wxXCkey = 1;
            hMSE.wxXCkey = 3;
            hMSE.wxXCkey = 3;
            oNSE.wxXCkey = 1;
            oNSE.wxXCkey = 3;
            _(r, cLSE);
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
                g = '$gwx7_XC_52';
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
    $gwx7_XC_52();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/continueHelpSell/continueHelpSell.wxml'] = [$gwx7_XC_52, './packageToB/pages/continueHelpSell/continueHelpSell.wxml'];
} else {
    __wxAppCode__['packageToB/pages/continueHelpSell/continueHelpSell.wxml'] = $gwx7_XC_52('./packageToB/pages/continueHelpSell/continueHelpSell.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/continueHelpSell/continueHelpSell.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'ack{margin:',
            [0, 16],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'aya{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;position:fixed;width:100%;z-index:99}\n.',
            [1],
            'aya .',
            [1],
            'jr{align-items:center;display:flex;justify-content:space-between;padding:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'b0c{color:#58595b;display:flex;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'b0c wx-text{line-height:',
            [0, 36],
            ';margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 456],
            '}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'btn.',
            [1],
            'bk0{opacity:.3}\n.',
            [1],
            'aya .',
            [1],
            'jr .',
            [1],
            'btn.',
            [1],
            'dnp{width:',
            [0, 702],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/continueHelpSell/continueHelpSell.wxss:1:423)',
        {
            path: './packageToB/pages/continueHelpSell/continueHelpSell.wxss'
        }
    );
}
