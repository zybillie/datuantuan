$gwx10_XC_56 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_56 || [];
        function gz$gwx10_XC_56_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'akr']);
                Z([3, 'q0']);
                Z([
                    a,
                    [3, 'btn aks '],
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [[7], [3, 'value']],
                            [[7], [3, 'min']]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([3, '-']);
                Z([3, 'handleInputChange']);
                Z(z[4]);
                Z([3, 'handleKeyboardChange']);
                Z([3, 'y4']);
                Z([3, '19']);
                Z([3, 'number']);
                Z([[7], [3, 'value']]);
                Z([3, 'handleAdd']);
                Z([
                    a,
                    [3, 'btn akt '],
                    [
                        [2, '?:'],
                        [
                            [2, '>='],
                            [[7], [3, 'value']],
                            [[7], [3, 'max']]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([3, '+']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1;
        }
        function gz$gwx10_XC_56_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_56_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleItemCountPanelClose']);
                Z([[7], [3, 'show']]);
                Z([3, '设置限购']);
                Z([3, 'gk']);
                Z([3, 'body']);
                Z([3, '_t']);
                Z([3, 'itemIndex']);
                Z([3, 'item']);
                Z([[6], [[7], [3, 'options']], [1, 0]]);
                Z([3, 'handleMultiLimitBuyOption']);
                Z([
                    a,
                    [3, 'dn_ '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'values']], [1, 0]],
                            [[7], [3, 'itemIndex']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'itemIndex']]);
                Z([a, [[7], [3, 'item']]]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'values']], [1, 0]],
                    [1, 1]
                ]);
                Z([3, '_t dj']);
                Z([3, 'dn-']);
                Z([3, '商品数量']);
                Z([3, 'handleLimitBuyCntChange']);
                Z([3, 'Fn']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'range']], [[6], [[7], [3, 'values']], [1, 0]]], [1, 1]],
                    [1, 200]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'range']], [[6], [[7], [3, 'values']], [1, 0]]], [1, 0]],
                    [1, 1]
                ]);
                Z([
                    [2, '+'],
                    [[6], [[7], [3, 'values']], [1, 1]],
                    [1, 1]
                ]);
                Z([3, 'ha']);
                Z([3, 'handleLimitBuyConfirm']);
                Z([3, 'aa']);
                Z([3, '确定']);
                Z([3, 'doa']);
                Z([
                    a,
                    [3, 'height: '],
                    [
                        [2, '||'],
                        [[6], [[7], [3, '$appData']], [3, 'areaBottom']],
                        [1, 0]
                    ],
                    [3, 'rpx']
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_56_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_56 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_56 = true;
        var x = ['./packageCreate/$/ds.wxml', './packageCreate/a/k/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_56_1();
            var lKBG = _n('v');
            _rz(z, lKBG, 'class', 0, e, s, gg);
            var aLBG = _mz(z, 'v', ['catchtap', 1, 'class', 1], [], e, s, gg);
            var tMBG = _oz(z, 3, e, s, gg);
            _(aLBG, tMBG);
            _(lKBG, aLBG);
            var eNBG = _mz(z, 'input', ['bindblur', 4, 'bindconfirm', 1, 'bindkeyboardheightchange', 2, 'class', 3, 'cursorSpacing', 4, 'type', 5, 'value', 6], [], e, s, gg);
            _(lKBG, eNBG);
            var bOBG = _mz(z, 'v', ['catchtap', 11, 'class', 1], [], e, s, gg);
            var oPBG = _oz(z, 13, e, s, gg);
            _(bOBG, oPBG);
            _(lKBG, bOBG);
            _(r, lKBG);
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
            var z = gz$gwx10_XC_56_2();
            var oRBG = _mz(z, 'p', ['overHeader', -1, 'slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var fSBG = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var hUBG = _n('v');
            _rz(z, hUBG, 'class', 5, e, s, gg);
            var oVBG = _v();
            _(hUBG, oVBG);
            var cWBG = function (lYBG, oXBG, aZBG, gg) {
                var e2BG = _mz(z, 'v', ['catchtap', 9, 'class', 1, 'data-value', 2], [], lYBG, oXBG, gg);
                var b3BG = _oz(z, 12, lYBG, oXBG, gg);
                _(e2BG, b3BG);
                _(aZBG, e2BG);
                return aZBG;
            };
            oVBG.wxXCkey = 2;
            _2z(z, 8, cWBG, e, s, gg, oVBG, 'item', 'itemIndex', '');
            _(fSBG, hUBG);
            var cTBG = _v();
            _(fSBG, cTBG);
            if (_oz(z, 13, e, s, gg)) {
                cTBG.wxVkey = 1;
                var o4BG = _n('v');
                _rz(z, o4BG, 'class', 14, e, s, gg);
                var x5BG = _n('v');
                _rz(z, x5BG, 'class', 15, e, s, gg);
                var o6BG = _oz(z, 16, e, s, gg);
                _(x5BG, o6BG);
                _(o4BG, x5BG);
                var f7BG = _mz(z, 'lc', ['bind:change', 17, 'bind:prevent', 1, 'max', 2, 'min', 3, 'value', 4], [], e, s, gg);
                _(o4BG, f7BG);
                _(cTBG, o4BG);
            }
            var c8BG = _n('v');
            _rz(z, c8BG, 'class', 22, e, s, gg);
            var h9BG = _mz(z, 'v', ['catchtap', 23, 'class', 1], [], e, s, gg);
            var o0BG = _oz(z, 25, e, s, gg);
            _(h9BG, o0BG);
            _(c8BG, h9BG);
            var cACG = _mz(z, 'v', ['class', 26, 'style', 1], [], e, s, gg);
            _(c8BG, cACG);
            _(fSBG, c8BG);
            cTBG.wxXCkey = 1;
            cTBG.wxXCkey = 3;
            _(oRBG, fSBG);
            _(r, oRBG);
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
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx10_XC_56';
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
    $gwx10_XC_56();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/$/ds.wxml'] = [$gwx10_XC_56, './packageCreate/$/ds.wxml'];
} else {
    __wxAppCode__['packageCreate/$/ds.wxml'] = $gwx10_XC_56('./packageCreate/$/ds.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/k/a.wxml'] = [$gwx10_XC_56, './packageCreate/a/k/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/k/a.wxml'] = $gwx10_XC_56('./packageCreate/a/k/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/$/ds.wxss'] = setCssToHead(
        [
            'wx-input{caret-color:#07c160}\n.',
            [1],
            'akr{align-items:center;display:flex}\n.',
            [1],
            'akr .',
            [1],
            'aks{border:',
            [0, 1],
            ' solid #07c160;color:#07c160}\n.',
            [1],
            'akr .',
            [1],
            'aks.',
            [1],
            'b{border:',
            [0, 1],
            ' solid rgba(7,193,96,.12);color:rgba(7,193,96,.12)}\n.',
            [1],
            'akr .',
            [1],
            'y4{color:#151516;font-size:',
            [0, 28],
            ';margin:0 ',
            [0, 24],
            ';text-align:center;width:',
            [0, 54],
            '}\n.',
            [1],
            'akr .',
            [1],
            'akt{background:#07c160;color:#fff}\n.',
            [1],
            'akr .',
            [1],
            'akt.',
            [1],
            'b{background:rgba(7,193,96,.12)}\n.',
            [1],
            'akr .',
            [1],
            'btn{align-items:center;border-radius:',
            [0, 4],
            ';display:flex;font-size:',
            [0, 40],
            ';height:',
            [0, 44],
            ';justify-content:center;line-height:',
            [0, 44],
            ';padding-bottom:',
            [0, 4],
            ';width:',
            [0, 48],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/$/ds.wxss:1:1)',
        {
            path: './packageCreate/$/ds.wxss'
        }
    );
    __wxAppCode__['packageCreate/a/k/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gk{z-index:9999}\n.',
            [1],
            'gk .',
            [1],
            '_t{background:#fff;display:flex;justify-content:space-around;padding:',
            [0, 40],
            ' ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'gk .',
            [1],
            '_t .',
            [1],
            'dn_{align-items:center;background:#f8f8f8;border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 52],
            ';justify-content:center;width:25%}\n.',
            [1],
            'gk .',
            [1],
            '_t .',
            [1],
            'dn_.',
            [1],
            'lz{background:rgba(7,193,96,.12);color:#07c160;font-weight:500}\n.',
            [1],
            'gk .',
            [1],
            '_t .',
            [1],
            'dn_:not(:last-child){margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'gk .',
            [1],
            'dj{border-top:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between}\n.',
            [1],
            'gk .',
            [1],
            'dj .',
            [1],
            'dn-{color:#151516;font-size:',
            [0, 28],
            ';font-weight:400}\n.',
            [1],
            'gk .',
            [1],
            'ha{background:#fff;border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            '}\n.',
            [1],
            'gk .',
            [1],
            'ha .',
            [1],
            'aa{background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n.',
            [1],
            'gk .',
            [1],
            'ha .',
            [1],
            'doa{width:100%}\n'
        ],
        undefined,
        {
            path: './packageCreate/a/k/a.wxss'
        }
    );
}
