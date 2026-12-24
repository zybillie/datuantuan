$gwx3_XC_43 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_43 || [];
        function gz$gwx3_XC_43_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([1, false]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'loaded']],
                    [1, ''],
                    [1, 'display: none']
                ]);
                Z([3, 'aia']);
                Z([[7], [3, 'showClose']]);
                Z([3, 'close']);
                Z([3, 'bq']);
                Z([3, 'tV']);
                Z([3, 't0']);
                Z([3, 'agd']);
                Z([a, [3, 'width: '], [[7], [3, 'width']], [3, 'rpx; height: '], [[7], [3, 'height']], [3, 'rpx;']]);
                Z([[7], [3, 'isPressScan']]);
                Z([[7], [3, 'imageUrl']]);
                Z([[7], [3, 'showDownload']]);
                Z([3, 'download']);
                Z([3, 'bw2']);
                Z([3, 'bw3']);
                Z([3, '点击保存图片']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isPressScan']],
                    [
                        [2, '!'],
                        [[7], [3, 'pureImage']]
                    ]
                ]);
                Z(z[14]);
                Z(z[15]);
                Z([3, '若无法添加，请']);
                Z(z[13]);
                Z([3, '下载二维码']);
                Z([3, '，发到微信添加']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_43 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_43 = true;
        var x = ['./mainAsy/a/c/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_43_1();
            var hQ7 = _mz(z, 'c', ['showClose', 0, 'style', 1], [], e, s, gg);
            var oR7 = _n('v');
            _rz(z, oR7, 'class', 2, e, s, gg);
            var cS7 = _v();
            _(oR7, cS7);
            if (_oz(z, 3, e, s, gg)) {
                cS7.wxVkey = 1;
                var aV7 = _mz(z, 'v', ['bindtap', 4, 'class', 1], [], e, s, gg);
                _(cS7, aV7);
            }
            var tW7 = _mz(z, 'a', ['bind:imgLoadFinish', 6, 'bind:longpress', 1, 'bindtap', 2, 'externalStyle', 3, 'showMenuByLongpress', 4, 'src', 5], [], e, s, gg);
            _(oR7, tW7);
            var oT7 = _v();
            _(oR7, oT7);
            if (_oz(z, 12, e, s, gg)) {
                oT7.wxVkey = 1;
                var eX7 = _mz(z, 'v', ['catchtap', 13, 'class', 1], [], e, s, gg);
                var bY7 = _n('v');
                _rz(z, bY7, 'class', 15, e, s, gg);
                var oZ7 = _n('text');
                var x17 = _oz(z, 16, e, s, gg);
                _(oZ7, x17);
                _(bY7, oZ7);
                _(eX7, bY7);
                _(oT7, eX7);
            }
            var lU7 = _v();
            _(oR7, lU7);
            if (_oz(z, 17, e, s, gg)) {
                lU7.wxVkey = 1;
                var o27 = _n('v');
                _rz(z, o27, 'class', 18, e, s, gg);
                var f37 = _n('v');
                _rz(z, f37, 'class', 19, e, s, gg);
                var c47 = _oz(z, 20, e, s, gg);
                _(f37, c47);
                var h57 = _n('text');
                _rz(z, h57, 'catchtap', 21, e, s, gg);
                var o67 = _oz(z, 22, e, s, gg);
                _(h57, o67);
                _(f37, h57);
                var c77 = _oz(z, 23, e, s, gg);
                _(f37, c77);
                _(o27, f37);
                _(lU7, o27);
            }
            cS7.wxXCkey = 1;
            oT7.wxXCkey = 1;
            lU7.wxXCkey = 1;
            _(hQ7, oR7);
            _(r, hQ7);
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
                g = '$gwx3_XC_43';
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
    $gwx3_XC_43();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/c/a.wxml'] = [$gwx3_XC_43, './mainAsy/a/c/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/c/a.wxml'] = $gwx3_XC_43('./mainAsy/a/c/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/c/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'aia{position:relative}\n.',
            [1],
            'aia .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9b16.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:absolute;right:0;top:',
            [0, -16],
            ';transform:translateY(-100%);width:',
            [0, 48],
            '}\n.',
            [1],
            'aia .',
            [1],
            'bw2{align-items:center;display:flex;flex-direction:column;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'aia .',
            [1],
            'bw2 .',
            [1],
            'bw3{color:#fff;font-size:',
            [0, 24],
            ';line-height:1}\n.',
            [1],
            'aia .',
            [1],
            'bw2 .',
            [1],
            'bw3 wx-text{color:#10ff82}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./mainAsy/a/c/a.wxss:1:435)',
        {
            path: './mainAsy/a/c/a.wxss'
        }
    );
}
