$gwx8_XC_76 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_76 || [];
        function gz$gwx8_XC_76_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_76_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_76_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_76_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '库存不足的团']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadActivityData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'activityNo']);
                Z([3, 'handleClick']);
                Z([3, 'ack']);
                Z([[6], [[7], [3, 'item']], [3, 'activityNo']]);
                Z([[7], [3, 'index']]);
                Z(z[12]);
                Z([3, 'd5']);
                Z([[7], [3, 'item']]);
                Z(z[13]);
                Z(z[16]);
                Z([1, false]);
                Z([[7], [3, 'viewGroupbalance']]);
                Z([[7], [3, 'viewSupplyInfo']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无库存不足的团']);
                Z([3, 'closeChooseMask']);
                Z([3, 'onChooseChange']);
                Z([[7], [3, 'groupOptDisabledMap']]);
                Z([[7], [3, 'operateList']]);
                Z([[7], [3, 'chooseMaskVisible']]);
                Z(z[19]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_76_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_76_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_76 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_76 = true;
        var x = ['./packageCenter/pages/manageStockActivity/manageStockActivity.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_76_1();
            var eD7G = _n('r');
            _rz(z, eD7G, 'style', 0, e, s, gg);
            var oF7G = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eD7G, oF7G);
            var bE7G = _v();
            _(eD7G, bE7G);
            if (_oz(z, 2, e, s, gg)) {
                bE7G.wxVkey = 1;
                var xG7G = _n('v');
                var oH7G = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var fI7G = _v();
                _(oH7G, fI7G);
                var cJ7G = function (oL7G, hK7G, cM7G, gg) {
                    var lO7G = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-activity-no', 2, 'data-index', 3], [], oL7G, hK7G, gg);
                    var aP7G = _mz(
                        z,
                        'hz',
                        ['activityNo', 14, 'bind:moreOperate', 1, 'data-item', 2, 'index', 3, 'item', 4, 'showShare', 5, 'viewGroupbalance', 6, 'viewSupplyInfo', 7],
                        [],
                        oL7G,
                        hK7G,
                        gg
                    );
                    _(lO7G, aP7G);
                    _(cM7G, lO7G);
                    return cM7G;
                };
                fI7G.wxXCkey = 4;
                _2z(z, 8, cJ7G, e, s, gg, fI7G, 'item', 'index', 'activityNo');
                _(xG7G, oH7G);
                var tQ7G = _n('t');
                _(xG7G, tQ7G);
                _(bE7G, xG7G);
            } else if (_oz(z, 22, e, s, gg)) {
                bE7G.wxVkey = 2;
                var eR7G = _n('v');
                _rz(z, eR7G, 'class', 23, e, s, gg);
                var bS7G = _n('bw');
                _rz(z, bS7G, 'hintText', 24, e, s, gg);
                _(eR7G, bS7G);
                _(bE7G, eR7G);
            }
            var oT7G = _mz(z, 'fe', ['bind:cancel', 25, 'bind:chooseChange', 1, 'disabledMap', 2, 'options', 3, 'show', 4, 'showBottomArea', 5], [], e, s, gg);
            _(eD7G, oT7G);
            var xU7G = _n('an');
            _rz(z, xU7G, 'id', 31, e, s, gg);
            _(eD7G, xU7G);
            bE7G.wxXCkey = 1;
            bE7G.wxXCkey = 3;
            bE7G.wxXCkey = 3;
            _(r, eD7G);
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
                g = '$gwx8_XC_76';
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
    $gwx8_XC_76();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/manageStockActivity/manageStockActivity.wxml'] = [$gwx8_XC_76, './packageCenter/pages/manageStockActivity/manageStockActivity.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/manageStockActivity/manageStockActivity.wxml'] = $gwx8_XC_76('./packageCenter/pages/manageStockActivity/manageStockActivity.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/manageStockActivity/manageStockActivity.wxss'] = setCssToHead(
        ['.', [1], 'ack{border-radius:', [0, 16], ';margin:', [0, 16], ' auto 0;width:', [0, 702], '}\n'],
        undefined,
        {
            path: './packageCenter/pages/manageStockActivity/manageStockActivity.wxss'
        }
    );
}
