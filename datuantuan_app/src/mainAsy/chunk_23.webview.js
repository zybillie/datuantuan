$gwx3_XC_18 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_18 || [];
        function gz$gwx3_XC_18_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'a6e']);
                Z([3, 't']);
                Z([3, '风险提醒']);
                Z([3, 'dd']);
                Z([a, [[7], [3, 'content']]]);
                Z([3, 'handleConfirm']);
                Z([3, 'btn']);
                Z([3, ' 去提交资料 ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_18 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_18 = true;
        var x = ['./mainAsy/a/bb.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_18_1();
            var cAP = _mz(z, 'c', ['showClose', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var oBP = _n('v');
            _rz(z, oBP, 'class', 2, e, s, gg);
            var lCP = _n('v');
            _rz(z, lCP, 'class', 3, e, s, gg);
            var aDP = _oz(z, 4, e, s, gg);
            _(lCP, aDP);
            _(oBP, lCP);
            var tEP = _n('v');
            _rz(z, tEP, 'class', 5, e, s, gg);
            var eFP = _oz(z, 6, e, s, gg);
            _(tEP, eFP);
            _(oBP, tEP);
            var bGP = _mz(z, 'v', ['bindtap', 7, 'class', 1], [], e, s, gg);
            var oHP = _oz(z, 9, e, s, gg);
            _(bGP, oHP);
            _(oBP, bGP);
            _(cAP, oBP);
            _(r, cAP);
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
                g = '$gwx3_XC_18';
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
    $gwx3_XC_18();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bb.wxml'] = [$gwx3_XC_18, './mainAsy/a/bb.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bb.wxml'] = $gwx3_XC_18('./mainAsy/a/bb.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bb.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a6e{align-items:center;background:#fff;border-radius:',
            [0, 8],
            ';display:flex;flex-direction:column;font-size:',
            [0, 24],
            ';height:auto;padding:',
            [0, 48],
            ' 0;width:',
            [0, 580],
            '}\n.',
            [1],
            'a6e .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';margin-bottom:',
            [0, 24],
            ';text-align:center}\n.',
            [1],
            'a6e .',
            [1],
            't::before{background:url("https://promotion.pddpic.com/promo/ktt/wx/711b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 43],
            ' ',
            [0, 43],
            ';content:"";display:inline-block;height:',
            [0, 43],
            ';margin-right:',
            [0, 6.75],
            ';vertical-align:bottom;width:',
            [0, 43],
            '}\n.',
            [1],
            'a6e .',
            [1],
            'dd{color:#9c9c9c;font-size:',
            [0, 30],
            ';line-height:',
            [0, 40],
            ';margin-bottom:',
            [0, 40],
            ';text-align:center;width:',
            [0, 500],
            '}\n.',
            [1],
            'a6e .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 500],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/bb.wxss'
        }
    );
}
