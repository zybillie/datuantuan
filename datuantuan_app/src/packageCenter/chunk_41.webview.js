$gwx8_XC_46 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_46 || [];
        function gz$gwx8_XC_46_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_46_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_46_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_46_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'ak3']);
                Z([3, 'eim']);
                Z([3, 'dm4']);
                Z([3, 'main-content']);
                Z([3, 'deh']);
                Z([3, 't']);
                Z([3, '成功打卡团长主页']);
                Z([3, 'dl']);
                Z([3, '获得']);
                Z([3, 'll']);
                Z([a, [[7], [3, 'point']]]);
                Z([3, '积分']);
                Z(z[0]);
                Z([3, 'btn']);
                Z([3, '去看看']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_46_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_46_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_46 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_46 = true;
        var x = ['./packageCenter/pages/captain/h/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_46_1();
            var f3UF = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var c4UF = _n('v');
            _rz(z, c4UF, 'class', 2, e, s, gg);
            var h5UF = _n('v');
            _rz(z, h5UF, 'class', 3, e, s, gg);
            _(c4UF, h5UF);
            var o6UF = _n('v');
            _rz(z, o6UF, 'class', 4, e, s, gg);
            _(c4UF, o6UF);
            var c7UF = _n('v');
            _rz(z, c7UF, 'class', 5, e, s, gg);
            var o8UF = _n('v');
            _rz(z, o8UF, 'class', 6, e, s, gg);
            var l9UF = _n('v');
            _rz(z, l9UF, 'class', 7, e, s, gg);
            var a0UF = _oz(z, 8, e, s, gg);
            _(l9UF, a0UF);
            _(o8UF, l9UF);
            var tAVF = _n('v');
            _rz(z, tAVF, 'class', 9, e, s, gg);
            var eBVF = _oz(z, 10, e, s, gg);
            _(tAVF, eBVF);
            var bCVF = _n('v');
            _rz(z, bCVF, 'class', 11, e, s, gg);
            var oDVF = _oz(z, 12, e, s, gg);
            _(bCVF, oDVF);
            _(tAVF, bCVF);
            var xEVF = _oz(z, 13, e, s, gg);
            _(tAVF, xEVF);
            _(o8UF, tAVF);
            _(c7UF, o8UF);
            var oFVF = _mz(z, 'v', ['bind:tap', 14, 'class', 1], [], e, s, gg);
            var fGVF = _oz(z, 16, e, s, gg);
            _(oFVF, fGVF);
            _(c7UF, oFVF);
            _(c4UF, c7UF);
            _(f3UF, c4UF);
            _(r, f3UF);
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
                g = '$gwx8_XC_46';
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
    $gwx8_XC_46();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/h/a.wxml'] = [$gwx8_XC_46, './packageCenter/pages/captain/h/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/h/a.wxml'] = $gwx8_XC_46('./packageCenter/pages/captain/h/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/captain/h/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ak3{background-color:#fff;border-radius:',
            [0, 32],
            ';height:',
            [0, 408],
            ';position:relative;width:',
            [0, 580],
            '}\n.',
            [1],
            'ak3 .',
            [1],
            'eim{background:linear-gradient(#ffef8a,#fff);background-image:linear-gradient(180deg,#ffef8a,#fff);border-radius:',
            [0, 32],
            ' ',
            [0, 32],
            ' 0 0;height:',
            [0, 180],
            ';left:0;opacity:.4;position:absolute;top:0;width:100%}\n.',
            [1],
            'ak3 .',
            [1],
            'dm4{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5438.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 166],
            ';left:50%;position:absolute;top:',
            [0, -96],
            ';transform:translateX(-50%);width:',
            [0, 258],
            '}\n.',
            [1],
            'ak3 .',
            [1],
            'main-content{align-items:center;display:flex;flex-direction:column;height:100%;justify-content:space-between;padding:',
            [0, 108],
            ' ',
            [0, 40],
            ' ',
            [0, 40],
            '}\n.',
            [1],
            'ak3 .',
            [1],
            'main-content .',
            [1],
            'deh{z-index:1}\n.',
            [1],
            'ak3 .',
            [1],
            'main-content .',
            [1],
            'deh .',
            [1],
            't{color:#151516;font-family:PingFangSC-Medium;font-size:',
            [0, 38],
            ';font-weight:700;line-height:',
            [0, 38],
            ';text-align:center}\n.',
            [1],
            'ak3 .',
            [1],
            'main-content .',
            [1],
            'deh .',
            [1],
            'dl{align-items:baseline;color:#58595b;display:flex;font-family:PingFangSC-Regular;font-size:',
            [0, 30],
            ';justify-content:center;line-height:',
            [0, 30],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'ak3 .',
            [1],
            'main-content .',
            [1],
            'deh .',
            [1],
            'dl .',
            [1],
            'll{color:#ff6722;font-family:ktt-number;font-size:',
            [0, 60],
            ';line-height:',
            [0, 60],
            ';margin:0 ',
            [0, 8],
            ';transform:translateY(',
            [0, 2],
            ')}\n.',
            [1],
            'ak3 .',
            [1],
            'main-content .',
            [1],
            'btn{background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-family:PingFangSC-Regular;font-size:',
            [0, 34],
            ';line-height:',
            [0, 46],
            ';padding:',
            [0, 22],
            ' 0;text-align:center;width:100%}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/captain/h/a.wxss'
        }
    );
}
