$gwx3_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_30 || [];
        function gz$gwx3_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([1, false]);
                Z([3, 'top: 55%;']);
                Z([a, [3, 'a7x __'], [[7], [3, 'backGroundClass']]]);
                Z(z[0]);
                Z([3, 'bq']);
                Z([
                    a,
                    [3, 'rr '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isPenaltyCoupon']],
                        [1, 'a7z'],
                        [1, '']
                    ]
                ]);
                Z([3, 'a7y']);
                Z([[7], [3, 'couponList']]);
                Z([3, 'index']);
                Z([3, '60']);
                Z([[7], [3, 'item']]);
                Z([3, 'akd']);
                Z([3, 'dialog']);
                Z([[7], [3, 'isExpiredCoupon']]);
                Z([3, 'af3']);
                Z([3, 'im']);
                Z([[7], [3, 'index']]);
                Z([3, 'right']);
                Z([3, 'abi']);
                Z([3, 'bt-']);
                Z([a, [[7], [3, 'aboveButtonText']]]);
                Z([3, 'onUseCoupon']);
                Z([3, 'ahu']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_30 = true;
        var x = ['./mainAsy/a/bo.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_30_1();
            var tCY = _mz(z, 'c', ['bind:close', 0, 'showClose', 1, 'styles', 1], [], e, s, gg);
            var eDY = _n('v');
            _rz(z, eDY, 'class', 3, e, s, gg);
            var bEY = _mz(z, 'v', ['bindtap', 4, 'class', 1], [], e, s, gg);
            _(eDY, bEY);
            var oFY = _n('v');
            _rz(z, oFY, 'class', 6, e, s, gg);
            _(eDY, oFY);
            var xGY = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 7], [], e, s, gg);
            var oHY = _v();
            _(xGY, oHY);
            var fIY = function (hKY, cJY, oLY, gg) {
                var oNY = _mz(z, 'ed', ['baseFontSize', 10, 'item', 1, 'itemClass', 2, 'style', 3], [], hKY, cJY, gg);
                var lOY = _v();
                _(oNY, lOY);
                if (_oz(z, 14, hKY, cJY, gg)) {
                    lOY.wxVkey = 1;
                    var aPY = _mz(z, 'v', ['bind:tap', 15, 'class', 1, 'data-index', 2, 'slot', 3], [], hKY, cJY, gg);
                    _(lOY, aPY);
                }
                lOY.wxXCkey = 1;
                _(oLY, oNY);
                return oLY;
            };
            oHY.wxXCkey = 4;
            _2z(z, 8, fIY, e, s, gg, oHY, 'item', 'index', 'index');
            _(eDY, xGY);
            var tQY = _n('v');
            _rz(z, tQY, 'class', 19, e, s, gg);
            var eRY = _n('v');
            _rz(z, eRY, 'class', 20, e, s, gg);
            var bSY = _oz(z, 21, e, s, gg);
            _(eRY, bSY);
            _(tQY, eRY);
            _(eDY, tQY);
            var oTY = _mz(z, 'v', ['bind:tap', 22, 'class', 1], [], e, s, gg);
            _(eDY, oTY);
            _(tCY, eDY);
            _(r, tCY);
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
                g = '$gwx3_XC_30';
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
    $gwx3_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bo.wxml'] = [$gwx3_XC_30, './mainAsy/a/bo.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bo.wxml'] = $gwx3_XC_30('./mainAsy/a/bo.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bo.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a7x{background-repeat:no-repeat;background-size:100% 100%;border-radius:',
            [0, 24],
            ';padding:',
            [0, 216],
            ' 0 0;position:relative;width:',
            [0, 670],
            '}\n.',
            [1],
            'a7x.',
            [1],
            '__num-1{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/66d0.png.slim.png");height:',
            [0, 644],
            '}\n.',
            [1],
            'a7x.',
            [1],
            '__num-2{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e9c3.png.slim.png");height:',
            [0, 822],
            '}\n.',
            [1],
            'a7x.',
            [1],
            '__num-3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/f8cc.png.slim.png");height:',
            [0, 1002],
            '}\n.',
            [1],
            'a7x.',
            [1],
            '__massive{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/747b.png.slim.png");height:',
            [0, 1042],
            '}\n.',
            [1],
            'a7x.',
            [1],
            '__massive .',
            [1],
            'a7y{height:',
            [0, 566],
            '}\n.',
            [1],
            'a7x .',
            [1],
            'a7y{margin:auto;width:',
            [0, 506],
            '}\n.',
            [1],
            'a7x .',
            [1],
            'rr{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ebf7.png.slim.png");height:',
            [0, 116],
            ';left:',
            [0, 111],
            ';position:absolute;top:',
            [0, 100],
            ';width:',
            [0, 448],
            '}\n.',
            [1],
            'a7x .',
            [1],
            'rr,.',
            [1],
            'a7x .',
            [1],
            'rr.',
            [1],
            'a7z{background-repeat:no-repeat;background-size:cover}\n.',
            [1],
            'a7x .',
            [1],
            'rr.',
            [1],
            'a7z{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/eed6.png.slim.png")}\n.',
            [1],
            'a7x .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/baaa.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 40],
            ';top:',
            [0, -52],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'a7x .',
            [1],
            'akd{margin-bottom:',
            [0, 14],
            ';position:relative}\n.',
            [1],
            'a7x .',
            [1],
            'im{height:100%;right:0;top:0}\n.',
            [1],
            'a7x .',
            [1],
            'abi,.',
            [1],
            'a7x .',
            [1],
            'im{position:absolute;width:100%}\n.',
            [1],
            'a7x .',
            [1],
            'abi{bottom:',
            [0, 174],
            ';color:#fff;font-size:',
            [0, 24],
            ';left:0;line-height:',
            [0, 24],
            ';margin-top:',
            [0, 20],
            ';opacity:.8;text-align:center}\n.',
            [1],
            'a7x .',
            [1],
            'ahu{bottom:',
            [0, 50],
            ';height:',
            [0, 100],
            ';left:',
            [0, 82],
            ';margin-top:',
            [0, 20],
            ';position:absolute;width:',
            [0, 506],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/bo.wxss'
        }
    );
}
