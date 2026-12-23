$gwx10_XC_77 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_77 || [];
        function gz$gwx10_XC_77_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'move']);
                Z([3, 'ba3']);
                Z([3, 'aw2']);
                Z([3, 'ba4']);
                Z([a, [[7], [3, 'title']]]);
                Z([3, 'ha']);
                Z([3, 'cancel']);
                Z([3, 'u6']);
                Z([a, [[7], [3, 'cancelText']]]);
                Z([3, 'confirm']);
                Z([3, 'lf']);
                Z([a, [[7], [3, 'confirmText']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1;
        }
        function gz$gwx10_XC_77_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_77_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([3, '设置阶梯价']);
                Z([3, 'b9e']);
                Z([3, 'bt-']);
                Z([3, '阶梯价说明：']);
                Z([3, 'bua']);
                Z([3, '当商品跟团数量≥设置跟团数量时，所有跟团用户将自动获得对应阶梯价（与支付金额的差价原路退回）；']);
                Z([3, '阶梯价将在活动']);
                Z([3, '截团后自动退款']);
                Z([3, '，请确保账户余额充足。']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'goodsInfo']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'unique']]
                ]);
                Z([3, 'a61']);
                Z([3, 't']);
                Z([3, '已选商品']);
                Z([[7], [3, 'goodsInfo']]);
                Z([3, 'deo']);
                Z([3, 'det']);
                Z([3, 'edk']);
                Z([3, '设置阶梯价']);
                Z([3, 'edl']);
                Z([3, 'handleAllClear']);
                Z([
                    a,
                    [3, 'btn '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [
                                    [2, '==='],
                                    [[6], [[7], [3, 'stepList']], [3, 'length']],
                                    [1, 1]
                                ],
                                [
                                    [2, '!'],
                                    [[6], [[6], [[7], [3, 'stepList']], [1, 0]], [3, 'priceYuan']]
                                ]
                            ],
                            [
                                [2, '!'],
                                [[6], [[6], [[7], [3, 'stepList']], [1, 0]], [3, 'buyNum']]
                            ]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([3, '清空']);
                Z([3, 'handleUseTemplate']);
                Z([3, 'btn']);
                Z([3, '推荐模版']);
                Z([[7], [3, 'stepList']]);
                Z([3, 'index']);
                Z([3, 'cr-']);
                Z([3, 'edi']);
                Z([3, 'dh3']);
                Z([
                    a,
                    [3, '阶梯价'],
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'handleStepDelete']);
                Z([
                    a,
                    [3, 'dph '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [
                                    [2, '!'],
                                    [[6], [[7], [3, 'item']], [3, 'priceYuan']]
                                ],
                                [
                                    [2, '!'],
                                    [[6], [[7], [3, 'item']], [3, 'buyNum']]
                                ]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'stepList']], [3, 'length']],
                                [1, 1]
                            ]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([3, '删除']);
                Z([3, 'edj']);
                Z([3, 'bq3']);
                Z([3, 'lj']);
                Z([3, '金额']);
                Z([3, '(¥)']);
                Z([3, 'ckq']);
                Z([3, 'handlePriceBlur']);
                Z([3, 'handlePriceChange']);
                Z([3, 'y4 ep']);
                Z(z[35]);
                Z([3, '请输入阶梯价金额（需小于团购价）']);
                Z([3, 'aam']);
                Z([3, 'digit']);
                Z([[6], [[7], [3, 'item']], [3, 'priceYuan']]);
                Z(z[38]);
                Z(z[39]);
                Z([3, '跟团数量']);
                Z(z[42]);
                Z([3, 'handleBuyNumBlur']);
                Z([3, 'handleBuyNumChange']);
                Z([3, 'y4']);
                Z(z[35]);
                Z([3, '请输入对应的跟团数量']);
                Z(z[48]);
                Z([3, 'number']);
                Z([[6], [[7], [3, 'item']], [3, 'buyNum']]);
                Z([
                    [2, '<'],
                    [[6], [[7], [3, 'stepList']], [3, 'length']],
                    [[7], [3, 'MAX_STEP_NUM']]
                ]);
                Z([3, 'handleAddStep']);
                Z([3, 'a1a']);
                Z([3, 'ax3']);
                Z([3, '继续添加 ']);
                Z([3, 'edm']);
                Z([3, '如要设置多个阶梯价，请按阶梯价 ']);
                Z([3, '从高到低']);
                Z([3, ' 添加']);
                Z([3, 'edg']);
                Z([3, 'fe']);
                Z([3, 'handleConfirm']);
                Z([
                    a,
                    [3, 'zw '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '!'],
                                [[7], [3, 'isSettedBefore']]
                            ],
                            [
                                [2, '!'],
                                [[7], [3, 'hasEdit']]
                            ]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([3, '确定']);
                Z([[7], [3, 'showBackConfirmDialog']]);
                Z([3, 'handleBackConfirm']);
                Z([3, '']);
                Z([3, 'handleBackCancel']);
                Z([3, '确认退出']);
                Z([3, '返回保存']);
                Z([3, '您还未保存编辑，退出后本次修改不会保存']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_77_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_77 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_77 = true;
        var x = ['./packageCreate/pages/stepPriceSetting/a/a.wxml', './packageCreate/pages/stepPriceSetting/stepPriceSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_77_1();
            var xKUH = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var oLUH = _mz(z, 'v', ['catchtap', 2, 'class', 1], [], e, s, gg);
            var fMUH = _n('v');
            _rz(z, fMUH, 'class', 4, e, s, gg);
            var cNUH = _n('v');
            _rz(z, cNUH, 'class', 5, e, s, gg);
            var hOUH = _oz(z, 6, e, s, gg);
            _(cNUH, hOUH);
            _(fMUH, cNUH);
            _(oLUH, fMUH);
            var oPUH = _n('v');
            _rz(z, oPUH, 'class', 7, e, s, gg);
            var cQUH = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], e, s, gg);
            var oRUH = _oz(z, 10, e, s, gg);
            _(cQUH, oRUH);
            _(oPUH, cQUH);
            var lSUH = _mz(z, 'v', ['bindtap', 11, 'class', 1], [], e, s, gg);
            var aTUH = _oz(z, 13, e, s, gg);
            _(lSUH, aTUH);
            _(oPUH, lSUH);
            _(oLUH, oPUH);
            _(xKUH, oLUH);
            _(r, xKUH);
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
            var z = gz$gwx10_XC_77_2();
            var eVUH = _n('r');
            _rz(z, eVUH, 'style', 0, e, s, gg);
            var xYUH = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'title', 1], [], e, s, gg);
            _(eVUH, xYUH);
            var oZUH = _n('v');
            _rz(z, oZUH, 'class', 3, e, s, gg);
            var f1UH = _n('v');
            _rz(z, f1UH, 'class', 4, e, s, gg);
            var c2UH = _oz(z, 5, e, s, gg);
            _(f1UH, c2UH);
            _(oZUH, f1UH);
            var h3UH = _n('v');
            _rz(z, h3UH, 'class', 6, e, s, gg);
            var o4UH = _n('v');
            var c5UH = _oz(z, 7, e, s, gg);
            _(o4UH, c5UH);
            _(h3UH, o4UH);
            var o6UH = _n('v');
            var l7UH = _oz(z, 8, e, s, gg);
            _(o6UH, l7UH);
            var a8UH = _n('text');
            var t9UH = _oz(z, 9, e, s, gg);
            _(a8UH, t9UH);
            _(o6UH, a8UH);
            var e0UH = _oz(z, 10, e, s, gg);
            _(o6UH, e0UH);
            _(h3UH, o6UH);
            _(oZUH, h3UH);
            _(eVUH, oZUH);
            var bWUH = _v();
            _(eVUH, bWUH);
            if (_oz(z, 11, e, s, gg)) {
                bWUH.wxVkey = 1;
                var bAVH = _n('v');
                _rz(z, bAVH, 'class', 12, e, s, gg);
                var oBVH = _n('v');
                _rz(z, oBVH, 'class', 13, e, s, gg);
                var xCVH = _oz(z, 14, e, s, gg);
                _(oBVH, xCVH);
                _(bAVH, oBVH);
                var oDVH = _mz(z, 'm2', ['onlyDisplay', -1, 'goodsInfo', 15], [], e, s, gg);
                _(bAVH, oDVH);
                _(bWUH, bAVH);
            }
            var fEVH = _n('v');
            _rz(z, fEVH, 'class', 16, e, s, gg);
            var hGVH = _n('v');
            _rz(z, hGVH, 'class', 17, e, s, gg);
            var oHVH = _n('v');
            _rz(z, oHVH, 'class', 18, e, s, gg);
            var cIVH = _oz(z, 19, e, s, gg);
            _(oHVH, cIVH);
            _(hGVH, oHVH);
            var oJVH = _n('v');
            _rz(z, oJVH, 'class', 20, e, s, gg);
            var lKVH = _mz(z, 'v', ['bindtap', 21, 'class', 1], [], e, s, gg);
            var aLVH = _oz(z, 23, e, s, gg);
            _(lKVH, aLVH);
            _(oJVH, lKVH);
            var tMVH = _mz(z, 'v', ['bindtap', 24, 'class', 1], [], e, s, gg);
            var eNVH = _oz(z, 26, e, s, gg);
            _(tMVH, eNVH);
            _(oJVH, tMVH);
            _(hGVH, oJVH);
            _(fEVH, hGVH);
            var bOVH = _v();
            _(fEVH, bOVH);
            var oPVH = function (oRVH, xQVH, fSVH, gg) {
                var hUVH = _n('v');
                _rz(z, hUVH, 'class', 29, oRVH, xQVH, gg);
                var oVVH = _n('v');
                _rz(z, oVVH, 'class', 30, oRVH, xQVH, gg);
                var cWVH = _n('v');
                _rz(z, cWVH, 'class', 31, oRVH, xQVH, gg);
                var oXVH = _oz(z, 32, oRVH, xQVH, gg);
                _(cWVH, oXVH);
                _(oVVH, cWVH);
                var lYVH = _mz(z, 'v', ['bindtap', 33, 'class', 1, 'data-step-idx', 2], [], oRVH, xQVH, gg);
                var aZVH = _oz(z, 36, oRVH, xQVH, gg);
                _(lYVH, aZVH);
                _(oVVH, lYVH);
                _(hUVH, oVVH);
                var t1VH = _n('v');
                _rz(z, t1VH, 'class', 37, oRVH, xQVH, gg);
                var e2VH = _n('v');
                _rz(z, e2VH, 'class', 38, oRVH, xQVH, gg);
                var b3VH = _n('v');
                _rz(z, b3VH, 'class', 39, oRVH, xQVH, gg);
                var o4VH = _oz(z, 40, oRVH, xQVH, gg);
                _(b3VH, o4VH);
                var x5VH = _n('text');
                var o6VH = _oz(z, 41, oRVH, xQVH, gg);
                _(x5VH, o6VH);
                _(b3VH, x5VH);
                _(e2VH, b3VH);
                var f7VH = _n('v');
                _rz(z, f7VH, 'class', 42, oRVH, xQVH, gg);
                var c8VH = _mz(
                    z,
                    'input',
                    ['bindblur', 43, 'bindinput', 1, 'class', 2, 'data-step-idx', 3, 'placeholder', 4, 'placeholderClass', 5, 'type', 6, 'value', 7],
                    [],
                    oRVH,
                    xQVH,
                    gg
                );
                _(f7VH, c8VH);
                _(e2VH, f7VH);
                _(t1VH, e2VH);
                var h9VH = _n('v');
                _rz(z, h9VH, 'class', 51, oRVH, xQVH, gg);
                var o0VH = _n('v');
                _rz(z, o0VH, 'class', 52, oRVH, xQVH, gg);
                var cAWH = _oz(z, 53, oRVH, xQVH, gg);
                _(o0VH, cAWH);
                _(h9VH, o0VH);
                var oBWH = _n('v');
                _rz(z, oBWH, 'class', 54, oRVH, xQVH, gg);
                var lCWH = _mz(
                    z,
                    'input',
                    ['bindblur', 55, 'bindinput', 1, 'class', 2, 'data-step-idx', 3, 'placeholder', 4, 'placeholderClass', 5, 'type', 6, 'value', 7],
                    [],
                    oRVH,
                    xQVH,
                    gg
                );
                _(oBWH, lCWH);
                _(h9VH, oBWH);
                _(t1VH, h9VH);
                _(hUVH, t1VH);
                _(fSVH, hUVH);
                return fSVH;
            };
            bOVH.wxXCkey = 2;
            _2z(z, 27, oPVH, e, s, gg, bOVH, 'item', 'index', 'index');
            var cFVH = _v();
            _(fEVH, cFVH);
            if (_oz(z, 63, e, s, gg)) {
                cFVH.wxVkey = 1;
                var aDWH = _mz(z, 'v', ['bindtap', 64, 'class', 1], [], e, s, gg);
                var tEWH = _n('v');
                _rz(z, tEWH, 'class', 66, e, s, gg);
                _(aDWH, tEWH);
                var eFWH = _oz(z, 67, e, s, gg);
                _(aDWH, eFWH);
                _(cFVH, aDWH);
            }
            cFVH.wxXCkey = 1;
            _(eVUH, fEVH);
            var bGWH = _n('v');
            _rz(z, bGWH, 'class', 68, e, s, gg);
            var oHWH = _oz(z, 69, e, s, gg);
            _(bGWH, oHWH);
            var xIWH = _n('text');
            var oJWH = _oz(z, 70, e, s, gg);
            _(xIWH, oJWH);
            _(bGWH, xIWH);
            var fKWH = _oz(z, 71, e, s, gg);
            _(bGWH, fKWH);
            _(eVUH, bGWH);
            var cLWH = _n('v');
            _rz(z, cLWH, 'class', 72, e, s, gg);
            var hMWH = _n('t');
            _(cLWH, hMWH);
            _(eVUH, cLWH);
            var oNWH = _n('v');
            _rz(z, oNWH, 'class', 73, e, s, gg);
            var cOWH = _mz(z, 'v', ['bindtap', 74, 'class', 1], [], e, s, gg);
            var oPWH = _oz(z, 76, e, s, gg);
            _(cOWH, oPWH);
            _(oNWH, cOWH);
            var lQWH = _n('t');
            _(oNWH, lQWH);
            _(eVUH, oNWH);
            var oXUH = _v();
            _(eVUH, oXUH);
            if (_oz(z, 77, e, s, gg)) {
                oXUH.wxVkey = 1;
                var aRWH = _mz(z, 'm3', ['bindcancel', 78, 'bindclose', 1, 'bindconfirm', 2, 'cancelText', 3, 'confirmText', 4, 'title', 5], [], e, s, gg);
                _(oXUH, aRWH);
            }
            bWUH.wxXCkey = 1;
            bWUH.wxXCkey = 3;
            oXUH.wxXCkey = 1;
            oXUH.wxXCkey = 3;
            _(r, eVUH);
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
                g = '$gwx10_XC_77';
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
    $gwx10_XC_77();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/stepPriceSetting/a/a.wxml'] = [$gwx10_XC_77, './packageCreate/pages/stepPriceSetting/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/stepPriceSetting/a/a.wxml'] = $gwx10_XC_77('./packageCreate/pages/stepPriceSetting/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/stepPriceSetting/stepPriceSetting.wxml'] = [$gwx10_XC_77, './packageCreate/pages/stepPriceSetting/stepPriceSetting.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/stepPriceSetting/stepPriceSetting.wxml'] = $gwx10_XC_77('./packageCreate/pages/stepPriceSetting/stepPriceSetting.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/stepPriceSetting/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ba3{background:#fff;border-radius:',
            [0, 16],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'aw2{color:#151516;padding:',
            [0, 72],
            ' ',
            [0, 36],
            ';text-align:center}\n.',
            [1],
            'aw2 .',
            [1],
            'ba4{font-size:',
            [0, 34],
            ';line-height:1.5}\n.',
            [1],
            'ha{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'ha .',
            [1],
            'lf,.',
            [1],
            'ha .',
            [1],
            'u6{display:inline-block;font-size:',
            [0, 34],
            ';line-height:',
            [0, 108],
            ';text-align:center;width:50%}\n.',
            [1],
            'ha .',
            [1],
            'lf{color:var(--theme-color-green,#07c160);font-weight:700}\n.',
            [1],
            'ha .',
            [1],
            'u6{border-right:1px solid rgba(0,0,0,.03);color:#9c9c9c}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/stepPriceSetting/a/a.wxss'
        }
    );
    __wxAppCode__['packageCreate/pages/stepPriceSetting/stepPriceSetting.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'b9e{background-color:#fff9e4;padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 26],
            '}\n.',
            [1],
            'b9e .',
            [1],
            'bt-{color:#151516;font-size:',
            [0, 30],
            ';line-height:1;margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'b9e .',
            [1],
            'bua{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 36],
            '}\n.',
            [1],
            'b9e .',
            [1],
            'bua wx-text{color:#ff6722}\n.',
            [1],
            'a61{background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'a61 .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';line-height:1;margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'deo{background-color:#fff;padding:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'deo .',
            [1],
            'cr-{background-color:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';margin-bottom:',
            [0, 24],
            ';overflow:hidden;width:100%}\n.',
            [1],
            'deo .',
            [1],
            'cr-:last-of-type{margin-bottom:0}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edi{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 100],
            ';justify-content:space-between;padding:0 ',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edi .',
            [1],
            'dh3{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edi .',
            [1],
            'dph{align-items:center;background-color:hsla(0,0%,100%,.5);border:1px solid hsla(0,0%,61%,.5);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 44],
            ';justify-content:center;width:',
            [0, 82],
            '}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edi .',
            [1],
            'dph.',
            [1],
            'b{opacity:.3}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edj{padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edj .',
            [1],
            'bq3{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 94],
            ';width:100%}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edj .',
            [1],
            'bq3:last-child{border-bottom:none}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edj .',
            [1],
            'bq3 .',
            [1],
            'lj{color:#151516;flex-shrink:0;font-size:',
            [0, 30],
            ';width:',
            [0, 152],
            '}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edj .',
            [1],
            'bq3 .',
            [1],
            'lj wx-text{font-size:',
            [0, 24],
            '}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edj .',
            [1],
            'bq3 .',
            [1],
            'ckq{flex-grow:1;height:100%}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edj .',
            [1],
            'bq3 .',
            [1],
            'ckq .',
            [1],
            'y4{color:#58595b;display:block;font-size:',
            [0, 30],
            ';height:100%;width:100%}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edj .',
            [1],
            'bq3 .',
            [1],
            'ckq .',
            [1],
            'y4.',
            [1],
            'ep{color:#ff6722}\n.',
            [1],
            'deo .',
            [1],
            'cr- .',
            [1],
            'edj .',
            [1],
            'bq3 .',
            [1],
            'ckq .',
            [1],
            'aam{color:#9c9c9c;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'deo .',
            [1],
            'a1a{align-items:center;background:#fff;border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 92],
            ';justify-content:center;margin-top:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'deo .',
            [1],
            'a1a .',
            [1],
            'ax3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/f82d.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 28],
            ';margin-right:',
            [0, 12],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'det{align-items:center;display:flex;justify-content:space-between;padding-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'edk{color:#151516;font-size:',
            [0, 32],
            ';line-height:1}\n.',
            [1],
            'edl{align-items:center;display:flex;justify-content:flex-end}\n.',
            [1],
            'edl .',
            [1],
            'btn{border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 28],
            ';line-height:1;min-width:',
            [0, 136],
            ';padding:',
            [0, 12],
            ';text-align:center}\n.',
            [1],
            'edl .',
            [1],
            'btn:not(:first-child){margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'edl .',
            [1],
            'btn.',
            [1],
            'b{opacity:.3}\n.',
            [1],
            'edm{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 48],
            '}\n.',
            [1],
            'edm wx-text{color:#151516}\n.',
            [1],
            'edg{padding:',
            [0, 24],
            ' 0 ',
            [0, 114],
            '}\n.',
            [1],
            'edg,.',
            [1],
            'fe{width:100%}\n.',
            [1],
            'fe{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;padding:',
            [0, 24],
            ';position:fixed;z-index:10}\n.',
            [1],
            'fe .',
            [1],
            'zw{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n.',
            [1],
            'fe .',
            [1],
            'zw.',
            [1],
            'b{opacity:.3}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/stepPriceSetting/stepPriceSetting.wxss:1:2616)',
        {
            path: './packageCreate/pages/stepPriceSetting/stepPriceSetting.wxss'
        }
    );
}
