$gwx3_XC_92 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_92 || [];
        function gz$gwx3_XC_92_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_92_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_92_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_92_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'lt']);
                Z([3, 'a4l']);
                Z([3, 'beHelpSellDialog']);
                Z([3, 'a4k']);
                Z([3, '恭喜您已经成为']);
                Z([3, 'll']);
                Z([a, [[7], [3, 'customA']]]);
                Z([a, [[7], [3, 'customB']], [3, '的帮卖团长，赶快前往帮卖吧']]);
                Z([3, 'a4m']);
                Z([[7], [3, 'avatars']]);
                Z([3, 'h']);
                Z([[7], [3, 'item']]);
                Z([3, 'm4']);
                Z([3, 'j']);
                Z([a, [[7], [3, 'nickNames']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_92_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_92_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_92 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_92 = true;
        var x = ['./mainAsy/a/n.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_92_1();
            var a45B = _mz(z, 'i', ['overDialog', -1, 'showClose', -1, 'bind:close', 0, 'contentClass', 1, 'highLightClass', 1, 'id', 2, 'wrapClass', 3], [], e, s, gg);
            var t55B = _n('v');
            var e65B = _oz(z, 5, e, s, gg);
            _(t55B, e65B);
            var b75B = _n('text');
            _rz(z, b75B, 'class', 6, e, s, gg);
            var o85B = _oz(z, 7, e, s, gg);
            _(b75B, o85B);
            _(t55B, b75B);
            var x95B = _oz(z, 8, e, s, gg);
            _(t55B, x95B);
            _(a45B, t55B);
            var o05B = _n('v');
            _rz(z, o05B, 'class', 9, e, s, gg);
            var fA6B = _v();
            _(o05B, fA6B);
            var cB6B = function (oD6B, hC6B, cE6B, gg) {
                var lG6B = _n('v');
                _rz(z, lG6B, 'class', 11, oD6B, hC6B, gg);
                var aH6B = _mz(z, 'a', ['src', 12, 'vClass', 1], [], oD6B, hC6B, gg);
                _(lG6B, aH6B);
                _(cE6B, lG6B);
                return cE6B;
            };
            fA6B.wxXCkey = 4;
            _2z(z, 10, cB6B, e, s, gg, fA6B, 'item', 'index', '');
            var tI6B = _n('v');
            _rz(z, tI6B, 'class', 14, e, s, gg);
            var eJ6B = _oz(z, 15, e, s, gg);
            _(tI6B, eJ6B);
            _(o05B, tI6B);
            _(a45B, o05B);
            _(r, a45B);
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
                g = '$gwx3_XC_92';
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
    $gwx3_XC_92();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/n.wxml'] = [$gwx3_XC_92, './mainAsy/a/n.wxml'];
} else {
    __wxAppCode__['mainAsy/a/n.wxml'] = $gwx3_XC_92('./mainAsy/a/n.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/n.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a4k .',
            [1],
            'lt{padding:',
            [0, 40],
            '}\n.',
            [1],
            'a4k .',
            [1],
            'a4l{margin:0 ',
            [0, 40],
            ' ',
            [0, 40],
            '}\n.',
            [1],
            'a4k .',
            [1],
            'll{color:#151516}\n.',
            [1],
            'a4m{align-items:center;background-color:#f6f6f6;border-radius:',
            [0, 8],
            ';display:flex;justify-content:flex-start;margin-top:',
            [0, 24],
            ';padding:',
            [0, 24],
            '}\n.',
            [1],
            'a4m .',
            [1],
            'h{flex-shrink:0}\n.',
            [1],
            'a4m .',
            [1],
            'h:not(:first-child){margin-left:',
            [0, -32],
            '}\n.',
            [1],
            'a4m .',
            [1],
            'h .',
            [1],
            'm4{border:1px solid #fff;border-radius:',
            [0, 8],
            ';display:block;height:',
            [0, 56],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'a4m .',
            [1],
            'j{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 64],
            ';margin-left:',
            [0, 16],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/n.wxss'
        }
    );
}
