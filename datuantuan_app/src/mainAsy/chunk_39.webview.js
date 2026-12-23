$gwx3_XC_35 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_35 || [];
        function gz$gwx3_XC_35_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'a8n']);
                Z([a, [3, 'width: '], [[7], [3, 'size']], [3, 'rpx; height: '], [[7], [3, 'size']], [3, 'rpx;']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'noAnim']]
                ]);
                Z([3, 'a8o']);
                Z([
                    a,
                    [3, 'a8p '],
                    [
                        [2, '?:'],
                        [[7], [3, 'noAnim']],
                        [1, 'a8r'],
                        [1, 'a8q']
                    ]
                ]);
                Z([[7], [3, 'showText']]);
                Z([3, 'a8s']);
                Z([[7], [3, 'statusStyle']]);
                Z([3, '直播中']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_35 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_35 = true;
        var x = ['./mainAsy/a/bt.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_35_1();
            var f91 = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var c01 = _v();
            _(f91, c01);
            if (_oz(z, 2, e, s, gg)) {
                c01.wxVkey = 1;
                var oB2 = _n('v');
                _rz(z, oB2, 'class', 3, e, s, gg);
                _(c01, oB2);
            }
            var cC2 = _n('v');
            _rz(z, cC2, 'class', 4, e, s, gg);
            _(f91, cC2);
            var hA2 = _v();
            _(f91, hA2);
            if (_oz(z, 5, e, s, gg)) {
                hA2.wxVkey = 1;
                var oD2 = _mz(z, 'v', ['class', 6, 'style', 1], [], e, s, gg);
                var lE2 = _oz(z, 8, e, s, gg);
                _(oD2, lE2);
                _(hA2, oD2);
            }
            c01.wxXCkey = 1;
            hA2.wxXCkey = 1;
            _(r, f91);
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
                g = '$gwx3_XC_35';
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
    $gwx3_XC_35();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bt.wxml'] = [$gwx3_XC_35, './mainAsy/a/bt.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bt.wxml'] = $gwx3_XC_35('./mainAsy/a/bt.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bt.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a8n{border-radius:',
            [0, 10],
            ';position:relative}\n.',
            [1],
            'a8o,.',
            [1],
            'a8p{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e9c8.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:cover;bottom:-1px;left:-1px;position:absolute;right:-1px;top:-1px}\n.',
            [1],
            'a8q{animation:heartBeat .83s steps(1) 0s infinite normal none;transform:scale(1,1)}\n.',
            [1],
            'a8r{transform:scale(1.16,1.16)}\n.',
            [1],
            'a8s{background:#ff6722;border-radius:0 0 ',
            [0, 8],
            ' ',
            [0, 8],
            ';bottom:0;color:#fff;display:flex;font-size:',
            [0, 16],
            ';height:',
            [0, 20],
            ';justify-content:center;left:0;line-height:',
            [0, 20],
            ';position:absolute;right:0}\n@keyframes heartBeat{0.00%{opacity:1;transform:scale(1,1)}\n10.00%{opacity:.88;transform:scale(1.042,1.042)}\n20.00%{opacity:.75;transform:scale(1.083,1.083)}\n30.00%{opacity:.62;transform:scale(1.125,1.125)}\n40.00%{opacity:.5;transform:scale(1.167,1.167)}\n50.00%{opacity:.38;transform:scale(1.208,1.208)}\n60.00%{opacity:.25;transform:scale(1.25,1.25)}\n70.00%{opacity:.12;transform:scale(1.25,1.25)}\n100.00%,80.00%{opacity:0;transform:scale(1.25,1.25)}\n}'
        ],
        undefined,
        {
            path: './mainAsy/a/bt.wxss'
        }
    );
}
