$gwx4_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_12 || [];
        function gz$gwx4_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_12_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'aq4']);
                Z([3, 'aq5']);
                Z([3, '邮箱地址']);
                Z([3, 'bdt']);
                Z([3, 'lC']);
                Z([3, 'y4']);
                Z([3, '请输入邮箱地址']);
                Z([3, 'c']);
                Z([3, 'text']);
                Z([[7], [3, 'emailValue']]);
                Z([3, 'submit']);
                Z([3, 'aq8']);
                Z([3, '发送']);
                Z([[7], [3, 'lastEmailDownloadUrl']]);
                Z([3, 'blh']);
                Z([3, ' 无法收到邮件？点击 ']);
                Z([3, 'T']);
                Z([3, 'bli']);
                Z([3, '复制下载链接']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_12_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_12 = true;
        var x = ['./activityAsy/a/0/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_12_1();
            var o8J = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var c9J = _n('v');
            _rz(z, c9J, 'class', 2, e, s, gg);
            var lAK = _n('v');
            _rz(z, lAK, 'class', 3, e, s, gg);
            var aBK = _oz(z, 4, e, s, gg);
            _(lAK, aBK);
            _(c9J, lAK);
            var tCK = _n('v');
            _rz(z, tCK, 'class', 5, e, s, gg);
            var eDK = _mz(z, 'input', ['bindinput', 6, 'class', 1, 'placeholder', 2, 'placeholderClass', 3, 'type', 4, 'value', 5], [], e, s, gg);
            _(tCK, eDK);
            _(c9J, tCK);
            var bEK = _mz(z, 'v', ['bindtap', 12, 'class', 1], [], e, s, gg);
            var oFK = _oz(z, 14, e, s, gg);
            _(bEK, oFK);
            _(c9J, bEK);
            var o0J = _v();
            _(c9J, o0J);
            if (_oz(z, 15, e, s, gg)) {
                o0J.wxVkey = 1;
                var xGK = _n('v');
                _rz(z, xGK, 'class', 16, e, s, gg);
                var oHK = _oz(z, 17, e, s, gg);
                _(xGK, oHK);
                var fIK = _mz(z, 'v', ['catch:tap', 18, 'class', 1], [], e, s, gg);
                var cJK = _oz(z, 20, e, s, gg);
                _(fIK, cJK);
                _(xGK, fIK);
                _(o0J, xGK);
            }
            o0J.wxXCkey = 1;
            _(o8J, c9J);
            _(r, o8J);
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
                g = '$gwx4_XC_12';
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
    $gwx4_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/0/a.wxml'] = [$gwx4_XC_12, './activityAsy/a/0/a.wxml'];
} else {
    __wxAppCode__['activityAsy/a/0/a.wxml'] = $gwx4_XC_12('./activityAsy/a/0/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/0/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'aq4{align-items:center;background:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;height:auto;padding:',
            [0, 40],
            ';width:',
            [0, 590],
            '}\n.',
            [1],
            'aq4 .',
            [1],
            'aq5{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            ';margin-bottom:',
            [0, 40],
            '}\n.',
            [1],
            'aq4 .',
            [1],
            'bdt{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 90],
            ';margin-bottom:',
            [0, 40],
            ';padding:0 ',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'aq4 .',
            [1],
            'bdt .',
            [1],
            'y4{color:#151516;height:',
            [0, 30],
            ';width:100%}\n.',
            [1],
            'aq4 .',
            [1],
            'bdt .',
            [1],
            'c{color:#9c9c9c}\n.',
            [1],
            'aq4 .',
            [1],
            'aq8{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';width:',
            [0, 502],
            '}\n.',
            [1],
            'aq4 .',
            [1],
            'aq8,.',
            [1],
            'aq4 .',
            [1],
            'blh{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'aq4 .',
            [1],
            'blh{color:#9c9c9c;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin-top:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'aq4 .',
            [1],
            'blh .',
            [1],
            'bli{color:var(--theme-color-green,#07c160);margin-left:',
            [0, 6],
            '}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/0/a.wxss'
        }
    );
}
