$gwx11_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_16 || [];
        function gz$gwx11_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '!'],
                    [[7], [3, 'useWXPreview']]
                ]);
                Z([3, 'gk']);
                Z([
                    [2, '||'],
                    [[7], [3, 'showBack']],
                    [[7], [3, 'showIndex']]
                ]);
                Z([3, 'fo']);
                Z([a, [3, 'height: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx']]);
                Z([[7], [3, 'showBack']]);
                Z([3, 'close']);
                Z([3, 'dml']);
                Z([[7], [3, 'showIndex']]);
                Z([3, 'an_']);
                Z([
                    a,
                    [
                        [2, '+'],
                        [[7], [3, 'current']],
                        [1, 1]
                    ],
                    [3, ' / '],
                    [[6], [[7], [3, 'sources']], [3, 'length']]
                ]);
                Z([3, 'header']);
                Z([
                    [2, '!=='],
                    [[6], [[6], [[7], [3, 'sources']], [[7], [3, 'current']]], [3, 'type']],
                    [1, 'video']
                ]);
                Z(z[6]);
                Z([3, 'touchend']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'disableScroll']],
                    [1, 'move'],
                    [1, '']
                ]);
                Z([3, 'touchstart']);
                Z([3, 'aspectFit']);
                Z([[6], [[6], [[7], [3, 'sources']], [[7], [3, 'current']]], [3, 'url']]);
                Z([3, 'm4']);
                Z([3, 'e-']);
                Z([[6], [[6], [[7], [3, 'sources']], [[7], [3, 'current']]], [3, 'poster']]);
                Z(z[18]);
                Z([3, 'footer']);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_16 = true;
        var x = ['./packageCreateSub/b/c/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_16_1();
            var aH7 = _v();
            _(r, aH7);
            if (_oz(z, 0, e, s, gg)) {
                aH7.wxVkey = 1;
                var tI7 = _n('v');
                _rz(z, tI7, 'class', 1, e, s, gg);
                var eJ7 = _v();
                _(tI7, eJ7);
                if (_oz(z, 2, e, s, gg)) {
                    eJ7.wxVkey = 1;
                    var oL7 = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                    var xM7 = _v();
                    _(oL7, xM7);
                    if (_oz(z, 5, e, s, gg)) {
                        xM7.wxVkey = 1;
                        var fO7 = _mz(z, 'v', ['bindtap', 6, 'class', 1], [], e, s, gg);
                        _(xM7, fO7);
                    }
                    var oN7 = _v();
                    _(oL7, oN7);
                    if (_oz(z, 8, e, s, gg)) {
                        oN7.wxVkey = 1;
                        var cP7 = _n('v');
                        _rz(z, cP7, 'class', 9, e, s, gg);
                        var hQ7 = _oz(z, 10, e, s, gg);
                        _(cP7, hQ7);
                        _(oN7, cP7);
                    }
                    xM7.wxXCkey = 1;
                    oN7.wxXCkey = 1;
                    _(eJ7, oL7);
                }
                var oR7 = _n('slot');
                _rz(z, oR7, 'name', 11, e, s, gg);
                _(tI7, oR7);
                var bK7 = _v();
                _(tI7, bK7);
                if (_oz(z, 12, e, s, gg)) {
                    bK7.wxVkey = 1;
                    var cS7 = _mz(z, 'a', ['bindtap', 13, 'catchtouchend', 1, 'catchtouchmove', 2, 'catchtouchstart', 3, 'mode', 4, 'src', 5, 'vClass', 6], [], e, s, gg);
                    _(bK7, cS7);
                } else {
                    bK7.wxVkey = 2;
                    var oT7 = _mz(z, 'video', ['class', 20, 'poster', 1, 'src', 2], [], e, s, gg);
                    _(bK7, oT7);
                }
                var lU7 = _n('slot');
                _rz(z, lU7, 'name', 23, e, s, gg);
                _(tI7, lU7);
                eJ7.wxXCkey = 1;
                bK7.wxXCkey = 1;
                bK7.wxXCkey = 3;
                _(aH7, tI7);
            }
            aH7.wxXCkey = 1;
            aH7.wxXCkey = 3;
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
                g = '$gwx11_XC_16';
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
    $gwx11_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/b/c/a.wxml'] = [$gwx11_XC_16, './packageCreateSub/b/c/a.wxml'];
} else {
    __wxAppCode__['packageCreateSub/b/c/a.wxml'] = $gwx11_XC_16('./packageCreateSub/b/c/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreateSub/b/c/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gk{background-color:#101112;bottom:0;display:flex;height:100vh;left:0;position:fixed;right:0;top:0;width:100vw;z-index:502}\n.',
            [1],
            'e-,.',
            [1],
            'm4{height:',
            [0, 1624],
            ';width:',
            [0, 750],
            '}\n.',
            [1],
            'fo{background-color:#202122;position:absolute;top:0;width:100%;z-index:202}\n.',
            [1],
            'fo .',
            [1],
            'dml{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/392a.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 24],
            ' ',
            [0, 48],
            ';left:0;width:',
            [0, 88],
            '}\n.',
            [1],
            'fo .',
            [1],
            'an_,.',
            [1],
            'fo .',
            [1],
            'dml{bottom:0;height:',
            [0, 88],
            ';position:absolute}\n.',
            [1],
            'fo .',
            [1],
            'an_{color:#9c9c9c;font-size:',
            [0, 28],
            ';left:50%;line-height:',
            [0, 88],
            ';transform:translateX(-50%)}\n'
        ],
        undefined,
        {
            path: './packageCreateSub/b/c/a.wxss'
        }
    );
}
