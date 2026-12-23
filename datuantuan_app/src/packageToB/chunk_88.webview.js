$gwx7_XC_101 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_101 || [];
        function gz$gwx7_XC_101_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_101_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_101_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_101_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '扫码核销']);
                Z([3, '$onPageViewTouchEnd']);
                Z([3, 'gty']);
                Z([[7], [3, 'order']]);
                Z([3, 'handleViewActivity']);
                Z([3, 'ed']);
                Z([3, 'cln']);
                Z([a, [[6], [[7], [3, 'order']], [3, 'activityTitle']]]);
                Z([3, 'ely']);
                Z([3, ' 查看']);
                Z([3, 'gp']);
                Z(z[4]);
                Z([3, 'a6h']);
                Z([3, 'handleOrderInfoChange']);
                Z([3, 'handleSelectChange']);
                Z([1, false]);
                Z([[7], [3, 'manageOrderInfo']]);
                Z(z[4]);
                Z([[7], [3, 'isSiteCommission']]);
                Z(z[4]);
                Z([3, 's-']);
                Z([3, 'd_w']);
                Z([3, 'handleSubmit']);
                Z([3, 'aa']);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'selectedNumber']],
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [1, '确认核销('],
                                [[7], [3, 'selectedNumber']]
                            ],
                            [1, '个商品)']
                        ],
                        [1, '请选择本次核销的商品']
                    ],
                    [3, ' ']
                ]);
                Z([1, 140]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_101_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_101_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_101 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_101 = true;
        var x = ['./packageToB/pages/orderScanConfirm/orderScanConfirm.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_101_1();
            var oN4H = _n('r');
            _rz(z, oN4H, 'style', 0, e, s, gg);
            var cO4H = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oN4H, cO4H);
            var oP4H = _mz(z, 'v', ['bind:touchend', 2, 'class', 1], [], e, s, gg);
            var lQ4H = _v();
            _(oP4H, lQ4H);
            if (_oz(z, 4, e, s, gg)) {
                lQ4H.wxVkey = 1;
                var tS4H = _mz(z, 'v', ['catch:tap', 5, 'class', 1], [], e, s, gg);
                var eT4H = _n('v');
                _rz(z, eT4H, 'class', 7, e, s, gg);
                var bU4H = _oz(z, 8, e, s, gg);
                _(eT4H, bU4H);
                _(tS4H, eT4H);
                var oV4H = _n('v');
                _rz(z, oV4H, 'class', 9, e, s, gg);
                var xW4H = _oz(z, 10, e, s, gg);
                _(oV4H, xW4H);
                var oX4H = _n('v');
                _rz(z, oX4H, 'class', 11, e, s, gg);
                _(oV4H, oX4H);
                _(tS4H, oV4H);
                _(lQ4H, tS4H);
            }
            var aR4H = _v();
            _(oP4H, aR4H);
            if (_oz(z, 12, e, s, gg)) {
                aR4H.wxVkey = 1;
                var fY4H = _n('v');
                _rz(z, fY4H, 'class', 13, e, s, gg);
                var cZ4H = _mz(
                    z,
                    'in',
                    ['bind:onOrderInfoChange', 14, 'bind:onSelectChange', 1, 'canOperate', 2, 'controlInfo', 3, 'info', 4, 'isSiteCommission', 5, 'item', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(fY4H, cZ4H);
                _(aR4H, fY4H);
            }
            var h14H = _n('v');
            _rz(z, h14H, 'class', 21, e, s, gg);
            var o24H = _n('v');
            _rz(z, o24H, 'class', 22, e, s, gg);
            var c34H = _mz(z, 'v', ['bind:tap', 23, 'class', 1], [], e, s, gg);
            var o44H = _oz(z, 25, e, s, gg);
            _(c34H, o44H);
            _(o24H, c34H);
            _(h14H, o24H);
            var l54H = _n('t');
            _(h14H, l54H);
            _(oP4H, h14H);
            lQ4H.wxXCkey = 1;
            aR4H.wxXCkey = 1;
            aR4H.wxXCkey = 3;
            _(oN4H, oP4H);
            var a64H = _n('t');
            _rz(z, a64H, 'deltaHeight', 26, e, s, gg);
            _(oN4H, a64H);
            _(r, oN4H);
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
                g = '$gwx7_XC_101';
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
    $gwx7_XC_101();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderScanConfirm/orderScanConfirm.wxml'] = [$gwx7_XC_101, './packageToB/pages/orderScanConfirm/orderScanConfirm.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderScanConfirm/orderScanConfirm.wxml'] = $gwx7_XC_101('./packageToB/pages/orderScanConfirm/orderScanConfirm.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/orderScanConfirm/orderScanConfirm.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gty .',
            [1],
            'ed{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:',
            [0, 32],
            ' ',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'gty .',
            [1],
            'ed .',
            [1],
            'cln{max-width:',
            [0, 472],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'gty .',
            [1],
            'ed .',
            [1],
            'ely{align-items:center;color:#9c9c9c;display:flex}\n.',
            [1],
            'gty .',
            [1],
            'ed .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ccb5.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 18],
            '}\n.',
            [1],
            'gty .',
            [1],
            'a6h{padding:',
            [0, 24],
            '}\n.',
            [1],
            'gty .',
            [1],
            's-{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;height:auto;left:0;position:fixed;right:0;text-align:center}\n.',
            [1],
            'gty .',
            [1],
            's- .',
            [1],
            'd_w{display:flex;padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'gty .',
            [1],
            's- .',
            [1],
            'aa{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;flex:1;font-size:',
            [0, 36],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            '}\n'
        ],
        undefined,
        {
            path: './packageToB/pages/orderScanConfirm/orderScanConfirm.wxss'
        }
    );
}
