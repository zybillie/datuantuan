$gwx8_XC_51 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_51 || [];
        function gz$gwx8_XC_51_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_51_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_51_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_51_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'act']);
                Z([3, 'hlg']);
                Z([3, 'ess']);
                Z([3, 'left']);
                Z([3, 'j2']);
                Z([3, '店铺优惠券']);
                Z([3, 'd1']);
                Z([a, [3, '领取后'], [[6], [[7], [3, 'couponInfo']], [3, 'duration']], [3, '天内有效']]);
                Z([3, 'right']);
                Z([3, 'g5']);
                Z([3, '¥']);
                Z([a, [[6], [[7], [3, 'couponInfo']], [3, 'couponAmountYuan']]]);
                Z([3, 'dde']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'couponInfo']], [3, 'eventType']],
                            [1, 35]
                        ],
                        [1, '无门槛'],
                        [
                            [2, '+'],
                            [1, '满'],
                            [[6], [[7], [3, 'couponInfo']], [3, 'couponThresholdYuan']]
                        ]
                    ]
                ]);
                Z([3, 'dl']);
                Z([3, '该优惠可在该团长的团购中使用']);
                Z(z[0]);
                Z([3, 'wx/d837']);
                Z([3, 'btn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_51_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_51_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_51 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_51 = true;
        var x = ['./packageCenter/pages/captain/o/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_51_1();
            var t1XF = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var e2XF = _n('v');
            _rz(z, e2XF, 'class', 2, e, s, gg);
            var b3XF = _n('v');
            _rz(z, b3XF, 'class', 3, e, s, gg);
            var o4XF = _n('v');
            _rz(z, o4XF, 'class', 4, e, s, gg);
            var x5XF = _n('v');
            _rz(z, x5XF, 'class', 5, e, s, gg);
            var o6XF = _oz(z, 6, e, s, gg);
            _(x5XF, o6XF);
            _(o4XF, x5XF);
            var f7XF = _n('v');
            _rz(z, f7XF, 'class', 7, e, s, gg);
            var c8XF = _oz(z, 8, e, s, gg);
            _(f7XF, c8XF);
            _(o4XF, f7XF);
            _(b3XF, o4XF);
            var h9XF = _n('v');
            _rz(z, h9XF, 'class', 9, e, s, gg);
            var o0XF = _n('v');
            _rz(z, o0XF, 'class', 10, e, s, gg);
            var cAYF = _n('text');
            var oBYF = _oz(z, 11, e, s, gg);
            _(cAYF, oBYF);
            _(o0XF, cAYF);
            var lCYF = _oz(z, 12, e, s, gg);
            _(o0XF, lCYF);
            _(h9XF, o0XF);
            var aDYF = _n('v');
            _rz(z, aDYF, 'class', 13, e, s, gg);
            var tEYF = _oz(z, 14, e, s, gg);
            _(aDYF, tEYF);
            _(h9XF, aDYF);
            _(b3XF, h9XF);
            _(e2XF, b3XF);
            var eFYF = _n('v');
            _rz(z, eFYF, 'class', 15, e, s, gg);
            var bGYF = _oz(z, 16, e, s, gg);
            _(eFYF, bGYF);
            _(e2XF, eFYF);
            var oHYF = _mz(z, 'a', ['bindtap', 17, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(e2XF, oHYF);
            _(t1XF, e2XF);
            _(r, t1XF);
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
                g = '$gwx8_XC_51';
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
    $gwx8_XC_51();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/o/a.wxml'] = [$gwx8_XC_51, './packageCenter/pages/captain/o/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/o/a.wxml'] = $gwx8_XC_51('./packageCenter/pages/captain/o/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/captain/o/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'hlg{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7dc1.png.slim.png");flex-direction:column;height:',
            [0, 654],
            ';padding-top:',
            [0, 288],
            ';width:',
            [0, 640],
            '}\n.',
            [1],
            'hlg,.',
            [1],
            'hlg .',
            [1],
            'ess{align-items:center;background-position:50%;background-repeat:no-repeat;background-size:contain;display:flex}\n.',
            [1],
            'hlg .',
            [1],
            'ess{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/437a.png.slim.png");height:',
            [0, 160],
            ';justify-content:space-between;padding:0 ',
            [0, 56],
            ' 0 ',
            [0, 160],
            ';width:',
            [0, 576],
            '}\n.',
            [1],
            'hlg .',
            [1],
            'ess .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'hlg .',
            [1],
            'ess .',
            [1],
            'd1{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'hlg .',
            [1],
            'ess .',
            [1],
            'g5{color:#f83f46;font-family:ktt-number;font-size:',
            [0, 52],
            ';line-height:1}\n.',
            [1],
            'hlg .',
            [1],
            'ess .',
            [1],
            'g5 wx-text{font-size:',
            [0, 36],
            '}\n.',
            [1],
            'hlg .',
            [1],
            'ess .',
            [1],
            'dde{color:#f83f46;margin-top:',
            [0, 14],
            '}\n.',
            [1],
            'hlg .',
            [1],
            'dl,.',
            [1],
            'hlg .',
            [1],
            'ess .',
            [1],
            'dde{font-size:',
            [0, 24],
            ';line-height:1}\n.',
            [1],
            'hlg .',
            [1],
            'dl{color:#fff;margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'hlg .',
            [1],
            'btn{height:',
            [0, 96],
            ';margin-top:',
            [0, 24],
            ';width:',
            [0, 576],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/captain/o/a.wxss:1:701)',
        {
            path: './packageCenter/pages/captain/o/a.wxss'
        }
    );
}
