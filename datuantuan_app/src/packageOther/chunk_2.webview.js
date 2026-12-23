$gwx15_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_12 || [];
        function gz$gwx15_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '仍然创建']);
                Z([3, '去修改']);
                Z([3, 'lt']);
                Z([3, 'dd']);
                Z([3, 'dl']);
                Z([3, '满减优惠比例低于']);
                Z([3, '5%']);
                Z([3, '可能会损伤客户体验，建议修改哦']);
                Z([3, 'oG']);
                Z([3, 'gm']);
                Z([[7], [3, 'noNotice']]);
                Z([3, 'v1']);
                Z([3, '不再提醒']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_12 = true;
        var x = ['./packageOther/$/cl.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_12_1();
            var h3FB = _mz(z, 'i', ['overDialog', -1, 'bind:cancel', 0, 'bind:confirm', 1, 'cancelText', 1, 'confirmText', 2, 'contentClass', 3], [], e, s, gg);
            var o4FB = _n('v');
            _rz(z, o4FB, 'class', 5, e, s, gg);
            var c5FB = _n('v');
            _rz(z, c5FB, 'class', 6, e, s, gg);
            var o6FB = _oz(z, 7, e, s, gg);
            _(c5FB, o6FB);
            var l7FB = _n('text');
            var a8FB = _oz(z, 8, e, s, gg);
            _(l7FB, a8FB);
            _(c5FB, l7FB);
            var t9FB = _oz(z, 9, e, s, gg);
            _(c5FB, t9FB);
            _(o4FB, c5FB);
            var e0FB = _mz(z, 'v', ['catchtap', 10, 'class', 1], [], e, s, gg);
            var bAGB = _n('m');
            _rz(z, bAGB, 'select', 12, e, s, gg);
            _(e0FB, bAGB);
            var oBGB = _n('text');
            _rz(z, oBGB, 'class', 13, e, s, gg);
            var xCGB = _oz(z, 14, e, s, gg);
            _(oBGB, xCGB);
            _(e0FB, oBGB);
            _(o4FB, e0FB);
            _(h3FB, o4FB);
            _(r, h3FB);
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
                g = '$gwx15_XC_12';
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
    $gwx15_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/$/cl.wxml'] = [$gwx15_XC_12, './packageOther/$/cl.wxml'];
} else {
    __wxAppCode__['packageOther/$/cl.wxml'] = $gwx15_XC_12('./packageOther/$/cl.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/$/cl.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'lt{padding:',
            [0, 48],
            ' ',
            [0, 32],
            '!important}\n.',
            [1],
            'dl{color:#151516;font-size:',
            [0, 34],
            ';line-height:',
            [0, 46],
            ';text-align:center}\n.',
            [1],
            'dl wx-text{color:#ff6722}\n.',
            [1],
            'gm{align-items:center;display:flex;justify-content:center;margin-top:',
            [0, 26],
            '}\n.',
            [1],
            'gm .',
            [1],
            'v1{color:#9c9c9c;font-size:',
            [0, 32],
            ';line-height:1;margin-left:',
            [0, 8],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageOther/$/cl.wxss:1:109)',
        {
            path: './packageOther/$/cl.wxss'
        }
    );
}
