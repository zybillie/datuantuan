$gwx7_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_31 || [];
        function gz$gwx7_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'starInfo']],
                    [[6], [[7], [3, 'starInfo']], [3, 'showChatEntrance']]
                ]);
                Z([3, 'Uj']);
                Z([
                    a,
                    [3, 'btn '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'starInfo']], [3, 'chatEntranceCountDown']],
                            [1, 0]
                        ],
                        [1, 'b'],
                        [1, '']
                    ],
                    [3, ' external-class']
                ]);
                Z([3, 'ge3']);
                Z([3, ' 专属客服 ']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'starInfo']], [3, 'chatEntranceCountDown']],
                    [1, 0]
                ]);
                Z([3, 'handleEnd']);
                Z([[6], [[7], [3, 'starInfo']], [3, 'endTime']]);
                Z([3, 'ge4']);
                Z([[7], [3, 'showConcatStarServiceModal']]);
                Z([3, 'Uk']);
                Z(z[1]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'starInfo']],
                    [[6], [[7], [3, 'starInfo']], [3, 'endTime']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1;
        }
        function gz$gwx7_XC_31_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_31_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'confirm']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'ended']],
                    [1, '联系客服'],
                    [1, '我知道了']
                ]);
                Z([3, 'lt']);
                Z([3, 'h1o']);
                Z([3, 'iv']);
                Z([3, 't']);
                Z([3, 'ccq']);
                Z([3, 'b7f']);
                Z([3, '若供货团长12小时内未完成明星团订单售后，可联系专属客服售后']);
                Z([[7], [3, 'ended']]);
                Z([3, 'h1p']);
                Z([3, '点击下方按钮即可联系「专属客服」']);
                Z(z[11]);
                Z([3, '该订单']);
                Z([3, 'end']);
                Z([[7], [3, 'endTime']]);
                Z([3, 'kd']);
                Z([3, '后可联系「专属客服」']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_31_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_31 = true;
        var x = ['./packageToB/a/i/a.wxml', './packageToB/a/i/b/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_31_1();
            var c2DD = _v();
            _(r, c2DD);
            if (_oz(z, 0, e, s, gg)) {
                c2DD.wxVkey = 1;
                var o4DD = _mz(z, 'v', ['catch:tap', 1, 'class', 1], [], e, s, gg);
                var o6DD = _n('v');
                _rz(z, o6DD, 'class', 3, e, s, gg);
                _(o4DD, o6DD);
                var l7DD = _oz(z, 4, e, s, gg);
                _(o4DD, l7DD);
                var c5DD = _v();
                _(o4DD, c5DD);
                if (_oz(z, 5, e, s, gg)) {
                    c5DD.wxVkey = 1;
                    var a8DD = _mz(z, 'cx', ['bind:end', 6, 'endTime', 1, 'externalClass', 2], [], e, s, gg);
                    _(c5DD, a8DD);
                }
                c5DD.wxXCkey = 1;
                c5DD.wxXCkey = 3;
                _(c2DD, o4DD);
            }
            var h3DD = _v();
            _(r, h3DD);
            if (_oz(z, 9, e, s, gg)) {
                h3DD.wxVkey = 1;
                var t9DD = _mz(z, 'to', ['bind:close', 10, 'bind:concatService', 1, 'endTime', 2], [], e, s, gg);
                _(h3DD, t9DD);
            }
            c2DD.wxXCkey = 1;
            c2DD.wxXCkey = 3;
            h3DD.wxXCkey = 1;
            h3DD.wxXCkey = 3;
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
            var z = gz$gwx7_XC_31_2();
            var bAED = _mz(z, 'i', ['showClose', -1, 'bind:close', 0, 'bind:confirm', 1, 'confirmText', 1, 'contentClass', 2, 'wrapClass', 3], [], e, s, gg);
            var oBED = _n('v');
            _rz(z, oBED, 'class', 5, e, s, gg);
            var oDED = _n('v');
            _rz(z, oDED, 'class', 6, e, s, gg);
            var fEED = _n('v');
            _rz(z, fEED, 'class', 7, e, s, gg);
            _(oDED, fEED);
            _(oBED, oDED);
            var cFED = _n('v');
            _rz(z, cFED, 'class', 8, e, s, gg);
            var hGED = _oz(z, 9, e, s, gg);
            _(cFED, hGED);
            _(oBED, cFED);
            var xCED = _v();
            _(oBED, xCED);
            if (_oz(z, 10, e, s, gg)) {
                xCED.wxVkey = 1;
                var oHED = _n('v');
                _rz(z, oHED, 'class', 11, e, s, gg);
                var cIED = _oz(z, 12, e, s, gg);
                _(oHED, cIED);
                _(xCED, oHED);
            } else {
                xCED.wxVkey = 2;
                var oJED = _n('v');
                _rz(z, oJED, 'class', 13, e, s, gg);
                var lKED = _oz(z, 14, e, s, gg);
                _(oJED, lKED);
                var aLED = _mz(z, 'cx', ['bind:end', 15, 'endTime', 1, 'externalClass', 2], [], e, s, gg);
                _(oJED, aLED);
                var tMED = _oz(z, 18, e, s, gg);
                _(oJED, tMED);
                _(xCED, oJED);
            }
            xCED.wxXCkey = 1;
            xCED.wxXCkey = 3;
            _(bAED, oBED);
            _(r, bAED);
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
                g = '$gwx7_XC_31';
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
    $gwx7_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/i/a.wxml'] = [$gwx7_XC_31, './packageToB/a/i/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/i/a.wxml'] = $gwx7_XC_31('./packageToB/a/i/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/i/b/a.wxml'] = [$gwx7_XC_31, './packageToB/a/i/b/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/i/b/a.wxml'] = $gwx7_XC_31('./packageToB/a/i/b/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/a/i/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'btn{align-items:center;border:1px solid rgba(126,61,0,.24);border-radius:',
            [0, 8],
            ';color:#7e3d00;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';line-height:1;overflow:hidden;padding:0 ',
            [0, 16],
            ';position:relative}\n.',
            [1],
            'btn .',
            [1],
            'ge3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0f0a.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'btn.',
            [1],
            'b{opacity:.3}\n.',
            [1],
            'btn .',
            [1],
            'ge4{opacity:0;pointer-events:none;position:absolute}\n'
        ],
        undefined,
        {
            path: './packageToB/a/i/a.wxss'
        }
    );
    __wxAppCode__['packageToB/a/i/b/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'h1o{overflow:hidden}\n.',
            [1],
            'lt{padding:0!important}\n.',
            [1],
            'iv{background-image:linear-gradient(179deg,#fffdf5,rgba(255,249,232,0) 24%);flex-direction:column;padding:',
            [0, 40],
            '}\n.',
            [1],
            'iv,.',
            [1],
            'iv .',
            [1],
            't{align-items:center;display:flex}\n.',
            [1],
            'iv .',
            [1],
            't{margin-bottom:',
            [0, 40],
            '}\n.',
            [1],
            'iv .',
            [1],
            't .',
            [1],
            'ccq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/8249.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 34],
            ';width:',
            [0, 416],
            '}\n.',
            [1],
            'iv .',
            [1],
            'b7f{margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'iv .',
            [1],
            'b7f,.',
            [1],
            'iv .',
            [1],
            'h1p{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';text-align:center}\n.',
            [1],
            'iv .',
            [1],
            'h1p{white-space:nowrap}\n.',
            [1],
            'iv .',
            [1],
            'h1p .',
            [1],
            'kd{color:#ff6722;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin:0 ',
            [0, 10],
            '}\n'
        ],
        undefined,
        {
            path: './packageToB/a/i/b/a.wxss'
        }
    );
}
