$gwx3_XC_90 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_90 || [];
        function gz$gwx3_XC_90_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_90_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_90_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_90_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'move']);
                Z([3, 'a4h']);
                Z(z[0]);
                Z([3, 'a4i']);
                Z([3, 't']);
                Z([3, '你已被“']);
                Z([3, 'j']);
                Z([a, [[7], [3, 'invitor']]]);
                Z([3, '”设置为管理员']);
                Z([3, 'dl']);
                Z([3, ' 前往“个人中心页”点击切换身份按钮，以团长身份进行团购管理 ']);
                Z([3, '']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/e678']]]);
                Z([3, 'a4j']);
                Z([3, 'close']);
                Z([3, 'lm']);
                Z([3, '好的']);
                Z(z[14]);
                Z([3, 'bq']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_90_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_90_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_90 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_90 = true;
        var x = ['./mainAsy/a/m.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_90_1();
            var xA4B = _mz(z, 'v', ['catchtouchmove', 0, 'class', 1], [], e, s, gg);
            var oB4B = _mz(z, 'v', ['catchtap', 2, 'class', 1], [], e, s, gg);
            var fC4B = _n('v');
            _rz(z, fC4B, 'class', 4, e, s, gg);
            var cD4B = _n('v');
            var hE4B = _oz(z, 5, e, s, gg);
            _(cD4B, hE4B);
            _(fC4B, cD4B);
            var oF4B = _n('v');
            _rz(z, oF4B, 'class', 6, e, s, gg);
            var cG4B = _oz(z, 7, e, s, gg);
            _(oF4B, cG4B);
            _(fC4B, oF4B);
            var oH4B = _n('v');
            var lI4B = _oz(z, 8, e, s, gg);
            _(oH4B, lI4B);
            _(fC4B, oH4B);
            _(oB4B, fC4B);
            var aJ4B = _n('v');
            _rz(z, aJ4B, 'class', 9, e, s, gg);
            var tK4B = _oz(z, 10, e, s, gg);
            _(aJ4B, tK4B);
            _(oB4B, aJ4B);
            var eL4B = _mz(z, 'a', ['alt', 11, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(oB4B, eL4B);
            var bM4B = _mz(z, 'v', ['bindtap', 14, 'class', 1], [], e, s, gg);
            var oN4B = _oz(z, 16, e, s, gg);
            _(bM4B, oN4B);
            _(oB4B, bM4B);
            var xO4B = _mz(z, 'v', ['bindtap', 17, 'class', 1], [], e, s, gg);
            _(oB4B, xO4B);
            _(xA4B, oB4B);
            _(r, xA4B);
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
                g = '$gwx3_XC_90';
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
    $gwx3_XC_90();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/m.wxml'] = [$gwx3_XC_90, './mainAsy/a/m.wxml'];
} else {
    __wxAppCode__['mainAsy/a/m.wxml'] = $gwx3_XC_90('./mainAsy/a/m.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/m.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a4h{background:rgba(0,0,0,.8);bottom:0;left:0;position:fixed;right:0;top:0;z-index:200}\n.',
            [1],
            'a4h .',
            [1],
            'a4i{background:#fff;border-radius:',
            [0, 16],
            ';left:50%;padding-bottom:',
            [0, 32],
            ';padding-top:',
            [0, 64],
            ';position:absolute;top:50%;transform:translate(-50%,-50%);width:',
            [0, 580],
            '}\n.',
            [1],
            'a4h .',
            [1],
            'a4i .',
            [1],
            't{align-items:center;color:#151516;display:flex;font-size:',
            [0, 34],
            ';justify-content:center;line-height:',
            [0, 40],
            ';margin:0 auto ',
            [0, 24],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'a4h .',
            [1],
            'a4i .',
            [1],
            't wx-v,.',
            [1],
            'a4h .',
            [1],
            'a4i .',
            [1],
            't wx-view{flex-shrink:0}\n.',
            [1],
            'a4h .',
            [1],
            'a4i .',
            [1],
            't .',
            [1],
            'j{flex-shrink:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'a4h .',
            [1],
            'a4i .',
            [1],
            'dl{color:#58505b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 36],
            ';margin:0 auto ',
            [0, 30],
            ';text-align:center;width:',
            [0, 394],
            '}\n.',
            [1],
            'a4h .',
            [1],
            'a4i .',
            [1],
            'a4j{display:block;height:',
            [0, 262],
            ';margin:0 auto ',
            [0, 38],
            ';width:',
            [0, 390],
            '}\n.',
            [1],
            'a4h .',
            [1],
            'a4i .',
            [1],
            'lm{align-items:center;background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin:0 auto;width:',
            [0, 500],
            '}\n.',
            [1],
            'a4h .',
            [1],
            'a4i .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/cb41.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 48],
            ' ',
            [0, 48],
            ';height:',
            [0, 80],
            ';position:absolute;right:0;top:0;width:',
            [0, 80],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./mainAsy/a/m.wxss:1:415)',
        {
            path: './mainAsy/a/m.wxss'
        }
    );
}
