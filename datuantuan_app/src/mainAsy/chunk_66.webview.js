$gwx3_XC_65 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_65 || [];
        function gz$gwx3_XC_65_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_65_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_65_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_65_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'topingList']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'topingList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, 'bxf external-class']);
                Z([3, 't']);
                Z([3, '常帮卖团长']);
                Z([[7], [3, 'scrollLeft']]);
                Z([3, 'bxg']);
                Z([[7], [3, 'topingList']]);
                Z([3, 'index']);
                Z([3, 'clickTopingItem']);
                Z([3, 'bxh']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([a, [3, 'toping-'], z[11]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'oftenSoldSupplyOwnerUerNo']],
                    [[6], [[7], [3, 'item']], [3, 'userNo']]
                ]);
                Z([3, 'bxi']);
                Z([3, 'wx/59f9']);
                Z([3, 'd']);
                Z([3, 'bxj']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([
                    a,
                    [3, 'bxk '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'oftenSoldSupplyOwnerUerNo']],
                            [[6], [[7], [3, 'item']], [3, 'userNo']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickName']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_65_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_65_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_65 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_65 = true;
        var x = ['./mainAsy/a/cp/b.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_65_1();
            var xSLB = _v();
            _(r, xSLB);
            if (_oz(z, 0, e, s, gg)) {
                xSLB.wxVkey = 1;
                var oTLB = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 1], [], e, s, gg);
                var fULB = _n('v');
                _rz(z, fULB, 'class', 2, e, s, gg);
                var cVLB = _n('text');
                _rz(z, cVLB, 'class', 3, e, s, gg);
                var hWLB = _oz(z, 4, e, s, gg);
                _(cVLB, hWLB);
                _(fULB, cVLB);
                var oXLB = _mz(z, 'scroll-view', ['enableFlex', -1, 'scrollWithAnimation', -1, 'scrollX', -1, 'scrollLeft', 5], [], e, s, gg);
                var cYLB = _n('v');
                _rz(z, cYLB, 'class', 6, e, s, gg);
                var oZLB = _v();
                _(cYLB, oZLB);
                var l1LB = function (t3LB, a2LB, e4LB, gg) {
                    var o6LB = _mz(z, 'v', ['bind:tap', 9, 'class', 1, 'data-index', 2, 'data-user-no', 3, 'id', 4], [], t3LB, a2LB, gg);
                    var x7LB = _v();
                    _(o6LB, x7LB);
                    if (_oz(z, 14, t3LB, a2LB, gg)) {
                        x7LB.wxVkey = 1;
                        var o8LB = _n('v');
                        _rz(z, o8LB, 'class', 15, t3LB, a2LB, gg);
                        var f9LB = _mz(z, 'a', ['src', 16, 'vClass', 1], [], t3LB, a2LB, gg);
                        _(o8LB, f9LB);
                        _(x7LB, o8LB);
                    }
                    var c0LB = _mz(z, 'j', ['externalClass', 18, 'src', 1], [], t3LB, a2LB, gg);
                    _(o6LB, c0LB);
                    var hAMB = _n('text');
                    _rz(z, hAMB, 'class', 20, t3LB, a2LB, gg);
                    var oBMB = _oz(z, 21, t3LB, a2LB, gg);
                    _(hAMB, oBMB);
                    _(o6LB, hAMB);
                    x7LB.wxXCkey = 1;
                    x7LB.wxXCkey = 3;
                    _(e4LB, o6LB);
                    return e4LB;
                };
                oZLB.wxXCkey = 4;
                _2z(z, 7, l1LB, e, s, gg, oZLB, 'item', 'index', 'index');
                _(oXLB, cYLB);
                _(fULB, oXLB);
                _(oTLB, fULB);
                _(xSLB, oTLB);
            }
            xSLB.wxXCkey = 1;
            xSLB.wxXCkey = 3;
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
                g = '$gwx3_XC_65';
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
    $gwx3_XC_65();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cp/b.wxml'] = [$gwx3_XC_65, './mainAsy/a/cp/b.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cp/b.wxml'] = $gwx3_XC_65('./mainAsy/a/cp/b.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/cp/b.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bxf{background:#fff;border-radius:',
            [0, 16],
            ';margin-left:auto;margin-right:auto;margin-top:',
            [0, 16],
            ';position:relative;width:',
            [0, 702],
            '}\n.',
            [1],
            'bxf .',
            [1],
            'bxg{align-items:center;display:flex;flex-wrap:nowrap;padding-bottom:',
            [0, 24],
            ';padding-top:',
            [0, 12],
            '}\n.',
            [1],
            'bxf .',
            [1],
            'bxg,.',
            [1],
            'bxf .',
            [1],
            't{padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'bxf .',
            [1],
            't{color:#9c9c9c;display:block;font-size:',
            [0, 22],
            ';padding-top:',
            [0, 24],
            '}\n.',
            [1],
            'bxf .',
            [1],
            'bxh{align-items:center;display:flex;flex-direction:column;margin-right:',
            [0, 16],
            ';position:relative;width:',
            [0, 130],
            '}\n.',
            [1],
            'bxf .',
            [1],
            'bxh .',
            [1],
            'bxi{background:rgba(7,193,96,.08);border:',
            [0, 2],
            ' solid #07c160;border-radius:',
            [0, 8],
            ';height:',
            [0, 88],
            ';left:50%;position:absolute;top:',
            [0, -8],
            ';transform:translateX(-50%);width:',
            [0, 88],
            ';z-index:2}\n.',
            [1],
            'bxf .',
            [1],
            'bxh .',
            [1],
            'bxi .',
            [1],
            'd{height:',
            [0, 32],
            ';position:absolute;right:',
            [0, -2],
            ';top:',
            [0, -2],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'bxf .',
            [1],
            'bxh .',
            [1],
            'bxj{border-radius:',
            [0, 7.2],
            ';height:',
            [0, 72],
            '!important;width:',
            [0, 72],
            '!important}\n.',
            [1],
            'bxf .',
            [1],
            'bxh .',
            [1],
            'bxk{color:#58595b;font-size:',
            [0, 22],
            ';line-height:1.5;margin-top:',
            [0, 10],
            ';overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 130],
            '}\n.',
            [1],
            'bxf .',
            [1],
            'bxh .',
            [1],
            'bxk.',
            [1],
            'lz{color:#07c160}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/cp/b.wxss'
        }
    );
}
