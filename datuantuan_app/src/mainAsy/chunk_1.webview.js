$gwx3_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_1 || [];
        function gz$gwx3_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'dd']);
                Z([3, 't']);
                Z([3, 'wx/dc4d']);
                Z([3, 'gp']);
                Z([3, '开播提醒 ']);
                Z([3, 'a46']);
                Z([a, [3, '您的直播「'], [[6], [[7], [3, 'bizToastData']], [3, 'title']], [3, '」快到开播时间了，请提前做好开播准备']]);
                Z([3, 'a5g']);
                Z([3, 'lj']);
                Z([3, '距开播还有']);
                Z([[6], [[7], [3, 'bizToastData']], [3, 'liveShowStartTime']]);
                Z([3, 'tR']);
                Z([3, 'btn']);
                Z([3, '去开播']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_1 = true;
        var x = ['./mainAsy/a/1.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_1_1();
            var oP = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var xQ = _n('v');
            _rz(z, xQ, 'class', 2, e, s, gg);
            var oR = _n('v');
            _rz(z, oR, 'class', 3, e, s, gg);
            var fS = _mz(z, 'a', ['src', 4, 'vClass', 1], [], e, s, gg);
            _(oR, fS);
            var cT = _oz(z, 6, e, s, gg);
            _(oR, cT);
            _(xQ, oR);
            var hU = _n('v');
            _rz(z, hU, 'class', 7, e, s, gg);
            var oV = _oz(z, 8, e, s, gg);
            _(hU, oV);
            _(xQ, hU);
            var cW = _n('v');
            _rz(z, cW, 'class', 9, e, s, gg);
            var oX = _n('v');
            _rz(z, oX, 'class', 10, e, s, gg);
            var lY = _oz(z, 11, e, s, gg);
            _(oX, lY);
            _(cW, oX);
            var aZ = _n('ec');
            _rz(z, aZ, 'endTime', 12, e, s, gg);
            _(cW, aZ);
            _(xQ, cW);
            var t1 = _mz(z, 'v', ['bind:tap', 13, 'class', 1], [], e, s, gg);
            var e2 = _oz(z, 15, e, s, gg);
            _(t1, e2);
            _(xQ, t1);
            _(oP, xQ);
            _(r, oP);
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
                g = '$gwx3_XC_1';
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
    $gwx3_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/1.wxml'] = [$gwx3_XC_1, './mainAsy/a/1.wxml'];
} else {
    __wxAppCode__['mainAsy/a/1.wxml'] = $gwx3_XC_1('./mainAsy/a/1.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/1.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'dd{background-color:#fff;border-radius:',
            [0, 12],
            ';padding:',
            [0, 40],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            't{align-items:center;color:#151516;display:flex;font-size:',
            [0, 34],
            ';font-weight:700;justify-content:center}\n.',
            [1],
            't .',
            [1],
            'gp{height:',
            [0, 50],
            ';margin-right:',
            [0, 12],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'a46{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 38],
            ';text-align:center}\n.',
            [1],
            'a46,.',
            [1],
            'a5g{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'a5g{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';padding:',
            [0, 24],
            ' ',
            [0, 24],
            ' ',
            [0, 18],
            '}\n.',
            [1],
            'a5g .',
            [1],
            'lj{color:#58595b;font-size:',
            [0, 26],
            ';line-height:1;text-align:center}\n.',
            [1],
            'btn{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin-top:',
            [0, 40],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/1.wxss'
        }
    );
}
