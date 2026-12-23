$gwx7_XC_64 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_64 || [];
        function gz$gwx7_XC_64_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_64_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_64_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_64_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '引导团员关注']);
                Z([3, 'glw']);
                Z([3, 'glx']);
                Z([3, '引导订阅用户关注“快团团+”公众号']);
                Z([3, 'gly']);
                Z([3, '关注后即可收到开团提醒']);
                Z([3, 'glz']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'userInfo']], [3, 'avatar']]);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'userInfo']], [3, 'nickName']]]);
                Z([3, 'handleSaveQRCode']);
                Z([3, 'x4']);
                Z([3, ' 保存图片，发送给团员 ']);
                Z([[7], [3, 'showCanvas']]);
                Z([3, 'generatePoster']);
                Z([3, 'generatePosterFail']);
                Z([1, 864]);
                Z([[7], [3, 'imageData']]);
                Z(z[15]);
                Z([3, 'scanCode']);
                Z([1, 718]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_64_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_64_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_64 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_64 = true;
        var x = ['./packageToB/pages/guideFollow/guideFollow.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_64_1();
            var eR8F = _n('r');
            _rz(z, eR8F, 'style', 0, e, s, gg);
            var oT8F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eR8F, oT8F);
            var xU8F = _n('v');
            _rz(z, xU8F, 'class', 2, e, s, gg);
            var oV8F = _n('v');
            _rz(z, oV8F, 'class', 3, e, s, gg);
            var fW8F = _oz(z, 4, e, s, gg);
            _(oV8F, fW8F);
            _(xU8F, oV8F);
            var cX8F = _n('v');
            _rz(z, cX8F, 'class', 5, e, s, gg);
            var hY8F = _oz(z, 6, e, s, gg);
            _(cX8F, hY8F);
            _(xU8F, cX8F);
            var oZ8F = _n('v');
            _rz(z, oZ8F, 'class', 7, e, s, gg);
            var c18F = _mz(z, 'g', ['externalClass', 8, 'src', 1], [], e, s, gg);
            _(oZ8F, c18F);
            var o28F = _n('v');
            _rz(z, o28F, 'class', 10, e, s, gg);
            var l38F = _oz(z, 11, e, s, gg);
            _(o28F, l38F);
            _(oZ8F, o28F);
            _(xU8F, oZ8F);
            var a48F = _mz(z, 'v', ['bind:tap', 12, 'class', 1], [], e, s, gg);
            var t58F = _oz(z, 14, e, s, gg);
            _(a48F, t58F);
            _(xU8F, a48F);
            _(eR8F, xU8F);
            var bS8F = _v();
            _(eR8F, bS8F);
            if (_oz(z, 15, e, s, gg)) {
                bS8F.wxVkey = 1;
                var e68F = _mz(
                    z,
                    'dg',
                    ['bind:generatePoster', 16, 'bind:generatePosterFail', 1, 'height', 2, 'imageData', 3, 'show', 4, 'trackShareType', 5, 'width', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(bS8F, e68F);
            }
            bS8F.wxXCkey = 1;
            bS8F.wxXCkey = 3;
            _(r, eR8F);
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
                g = '$gwx7_XC_64';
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
    $gwx7_XC_64();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/guideFollow/guideFollow.wxml'] = [$gwx7_XC_64, './packageToB/pages/guideFollow/guideFollow.wxml'];
} else {
    __wxAppCode__['packageToB/pages/guideFollow/guideFollow.wxml'] = $gwx7_XC_64('./packageToB/pages/guideFollow/guideFollow.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/guideFollow/guideFollow.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'glw{align-items:center;background-color:#fff;display:flex;flex-direction:column;padding:',
            [0, 32],
            ' 0}\n.',
            [1],
            'glw .',
            [1],
            'glx{color:#151516;font-size:',
            [0, 30],
            ';text-align:center}\n.',
            [1],
            'glw .',
            [1],
            'glx,.',
            [1],
            'glw .',
            [1],
            'gly{font-weight:400;height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'glw .',
            [1],
            'gly{color:#58595b;font-size:',
            [0, 26],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'glw .',
            [1],
            'glz{align-items:center;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6968.png.slim.png");background-repeat:no-repeat;background-size:contain;display:flex;flex-direction:column;height:',
            [0, 864],
            ';margin:',
            [0, 20],
            ' auto 0;width:',
            [0, 718],
            '}\n.',
            [1],
            'glw .',
            [1],
            'glz .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 88],
            ';margin-top:',
            [0, 52],
            ';width:',
            [0, 88],
            '}\n.',
            [1],
            'glw .',
            [1],
            'glz .',
            [1],
            'j2{font-size:',
            [0, 30],
            ';height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'glw .',
            [1],
            'glz .',
            [1],
            'j2,.',
            [1],
            'glw .',
            [1],
            'x4{color:#fff;font-weight:400}\n.',
            [1],
            'glw .',
            [1],
            'x4{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin-top:',
            [0, 12],
            ';width:',
            [0, 686],
            '}\n'
        ],
        undefined,
        {
            path: './packageToB/pages/guideFollow/guideFollow.wxss'
        }
    );
}
