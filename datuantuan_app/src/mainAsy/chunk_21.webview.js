$gwx3_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_16 || [];
        function gz$gwx3_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'a-g']);
                Z([3, 't']);
                Z([
                    a,
                    [3, '是否'],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[7], [3, 'subActivityType']],
                                [1, 9]
                            ],
                            [[7], [3, 'toC']]
                        ],
                        [1, '撤排'],
                        [1, '取消']
                    ]
                ]);
                Z([3, 'dj']);
                Z([a, [[7], [3, 'selectedCancelNumber']]]);
                Z([3, '件商品']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'subActivityType']],
                        [1, 9]
                    ],
                    [[7], [3, 'toC']]
                ]);
                Z([3, 'a_-']);
                Z([3, '商品撤排后不可恢复，请谨慎操作']);
                Z(z[9]);
                Z([3, '商品取消后将归还库存，无法核销']);
                Z([3, 'a-h']);
                Z([[7], [3, 'selectedCancelSubOrder']]);
                Z([3, 'subOrderSn']);
                Z([3, 'a-i']);
                Z([3, 'a-j']);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'goodsName']], [3, ' ']]);
                Z([[6], [[7], [3, 'item']], [3, 'goodsSpecification']]);
                Z([a, [3, '('], [[6], [[7], [3, 'item']], [3, 'goodsSpecification']], [3, ')']]);
                Z([3, 'aqr']);
                Z([a, z[4][2], [[6], [[7], [3, 'item']], [3, 'operateCancelNumber']], [3, '件']]);
                Z([3, 's-']);
                Z(z[0]);
                Z([3, '_']);
                Z([3, '取消']);
                Z([3, 'submit']);
                Z([3, 'aa']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_16 = true;
        var x = ['./mainAsy/a/b9.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_16_1();
            var o4N = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'showClose', 1], [], e, s, gg);
            var c5N = _n('v');
            _rz(z, c5N, 'class', 2, e, s, gg);
            var l7N = _n('v');
            _rz(z, l7N, 'class', 3, e, s, gg);
            var a8N = _n('text');
            var t9N = _oz(z, 4, e, s, gg);
            _(a8N, t9N);
            var e0N = _n('text');
            _rz(z, e0N, 'class', 5, e, s, gg);
            var bAO = _oz(z, 6, e, s, gg);
            _(e0N, bAO);
            _(a8N, e0N);
            var oBO = _oz(z, 7, e, s, gg);
            _(a8N, oBO);
            _(l7N, a8N);
            _(c5N, l7N);
            var o6N = _v();
            _(c5N, o6N);
            if (_oz(z, 8, e, s, gg)) {
                o6N.wxVkey = 1;
                var xCO = _n('v');
                _rz(z, xCO, 'class', 9, e, s, gg);
                var oDO = _oz(z, 10, e, s, gg);
                _(xCO, oDO);
                _(o6N, xCO);
            } else {
                o6N.wxVkey = 2;
                var fEO = _n('v');
                _rz(z, fEO, 'class', 11, e, s, gg);
                var cFO = _oz(z, 12, e, s, gg);
                _(fEO, cFO);
                _(o6N, fEO);
            }
            var hGO = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 13], [], e, s, gg);
            var oHO = _v();
            _(hGO, oHO);
            var cIO = function (lKO, oJO, aLO, gg) {
                var eNO = _n('v');
                _rz(z, eNO, 'class', 16, lKO, oJO, gg);
                var bOO = _n('v');
                _rz(z, bOO, 'class', 17, lKO, oJO, gg);
                var xQO = _oz(z, 18, lKO, oJO, gg);
                _(bOO, xQO);
                var oPO = _v();
                _(bOO, oPO);
                if (_oz(z, 19, lKO, oJO, gg)) {
                    oPO.wxVkey = 1;
                    var oRO = _n('text');
                    var fSO = _oz(z, 20, lKO, oJO, gg);
                    _(oRO, fSO);
                    _(oPO, oRO);
                }
                oPO.wxXCkey = 1;
                _(eNO, bOO);
                var cTO = _n('v');
                _rz(z, cTO, 'class', 21, lKO, oJO, gg);
                var hUO = _n('text');
                var oVO = _oz(z, 22, lKO, oJO, gg);
                _(hUO, oVO);
                _(cTO, hUO);
                _(eNO, cTO);
                _(aLO, eNO);
                return aLO;
            };
            oHO.wxXCkey = 2;
            _2z(z, 14, cIO, e, s, gg, oHO, 'item', 'index', 'subOrderSn');
            _(c5N, hGO);
            var cWO = _n('v');
            _rz(z, cWO, 'class', 23, e, s, gg);
            var oXO = _mz(z, 'button', ['bindtap', 24, 'class', 1], [], e, s, gg);
            var lYO = _oz(z, 26, e, s, gg);
            _(oXO, lYO);
            _(cWO, oXO);
            var aZO = _mz(z, 'button', ['bindtap', 27, 'class', 1], [], e, s, gg);
            var t1O = _oz(z, 29, e, s, gg);
            _(aZO, t1O);
            _(cWO, aZO);
            _(c5N, cWO);
            o6N.wxXCkey = 1;
            _(o4N, c5N);
            _(r, o4N);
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
                g = '$gwx3_XC_16';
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
    $gwx3_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b9.wxml'] = [$gwx3_XC_16, './mainAsy/a/b9.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b9.wxml'] = $gwx3_XC_16('./mainAsy/a/b9.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/b9.wxss'] = setCssToHead(
        [
            'wx-button,wx-button::after{background-color:initial;border:none;border-radius:0;margin:0}\n.',
            [1],
            'a-g{background-color:#fff;border-radius:',
            [0, 16],
            ';width:',
            [0, 590],
            '}\n.',
            [1],
            'a-g .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:500;line-height:1;padding:',
            [0, 48],
            ' 0 ',
            [0, 20],
            ';text-align:center}\n.',
            [1],
            'a-g .',
            [1],
            't .',
            [1],
            'dj{color:#ff6722}\n.',
            [1],
            'a-g .',
            [1],
            'a_-{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1;text-align:center}\n.',
            [1],
            'a-g .',
            [1],
            'a-h,.',
            [1],
            'a-g .',
            [1],
            'a_-{padding-bottom:',
            [0, 48],
            '}\n.',
            [1],
            'a-g .',
            [1],
            'a-h{max-height:50vh;min-height:',
            [0, 100],
            '}\n.',
            [1],
            'a-g .',
            [1],
            'a-h .',
            [1],
            'a-i{align-items:center;display:flex;font-size:',
            [0, 26],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'a-g .',
            [1],
            'a-h .',
            [1],
            'a-i:not(:last-child){padding-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'a-g .',
            [1],
            'a-h .',
            [1],
            'a-i .',
            [1],
            'a-j{color:#58595b;flex:1;margin-right:',
            [0, 52],
            ';word-break:break-all}\n.',
            [1],
            'a-g .',
            [1],
            'a-h .',
            [1],
            'a-i .',
            [1],
            'aqr{color:#151516;flex:none}\n.',
            [1],
            'a-g .',
            [1],
            's-{align-items:center;border-radius:0 0 ',
            [0, 16],
            ' ',
            [0, 16],
            ';border-top:1px solid rgba(0,0,0,.03);display:flex;font-size:',
            [0, 34],
            ';overflow:hidden;width:100%}\n.',
            [1],
            'a-g .',
            [1],
            's- .',
            [1],
            '_{border-right:1px solid rgba(0,0,0,.03);color:#9c9c9c;flex:1;width:50%}\n.',
            [1],
            'a-g .',
            [1],
            's- .',
            [1],
            'aa{color:var(--theme-color-green,#07c160);flex:1;font-weight:500;width:50%}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./mainAsy/a/b9.wxss:1:1)',
        {
            path: './mainAsy/a/b9.wxss'
        }
    );
}
