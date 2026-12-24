$gwx3_XC_80 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_80 || [];
        function gz$gwx3_XC_80_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_80_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_80_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_80_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'a52']);
                Z([3, 't']);
                Z([3, '消息订阅升级']);
                Z([3, 'dl']);
                Z([3, '以下团长需要重新订阅']);
                Z([3, 'a4m']);
                Z([[7], [3, 'fmtCaptainList']]);
                Z([3, 'goToCaptain']);
                Z([3, 'item']);
                Z([[7], [3, 'item']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([[7], [3, 'remainAmount']]);
                Z(z[10]);
                Z(z[12]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/cddc.png.slim.png']);
                Z(z[14]);
                Z([3, 'color:#9C9C9C;']);
                Z([a, [3, '等'], [[7], [3, 'remainAmount']], [3, '位']]);
                Z([[6], [[7], [3, 'tracking']], [3, 'reSubcribe']]);
                Z([3, 'handleSubscribe']);
                Z([3, 'btn']);
                Z([3, '重新一键订阅']);
                Z([3, 'af0']);
                Z([3, 'ah-']);
                Z([3, '查看详情']);
                Z([3, 'onSubscribeChange']);
                Z([3, 'follow']);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([3, '0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_80_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_80_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_80 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_80 = true;
        var x = ['./mainAsy/a/8.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_80_1();
            var oRYB = _mz(z, 'c', ['showClose', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var cSYB = _n('v');
            _rz(z, cSYB, 'class', 2, e, s, gg);
            var oTYB = _n('v');
            _rz(z, oTYB, 'class', 3, e, s, gg);
            var lUYB = _oz(z, 4, e, s, gg);
            _(oTYB, lUYB);
            _(cSYB, oTYB);
            var aVYB = _n('v');
            _rz(z, aVYB, 'class', 5, e, s, gg);
            var tWYB = _oz(z, 6, e, s, gg);
            _(aVYB, tWYB);
            _(cSYB, aVYB);
            var eXYB = _n('v');
            _rz(z, eXYB, 'class', 7, e, s, gg);
            var oZYB = _v();
            _(eXYB, oZYB);
            var x1YB = function (f3YB, o2YB, c4YB, gg) {
                var o6YB = _mz(z, 'v', ['bind:tap', 9, 'class', 1, 'data-item', 2], [], f3YB, o2YB, gg);
                var c7YB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 12, 'src', 1], [], f3YB, o2YB, gg);
                _(o6YB, c7YB);
                var o8YB = _n('v');
                _rz(z, o8YB, 'class', 14, f3YB, o2YB, gg);
                var l9YB = _oz(z, 15, f3YB, o2YB, gg);
                _(o8YB, l9YB);
                _(o6YB, o8YB);
                _(c4YB, o6YB);
                return c4YB;
            };
            oZYB.wxXCkey = 4;
            _2z(z, 8, x1YB, e, s, gg, oZYB, 'item', 'index', '');
            var bYYB = _v();
            _(eXYB, bYYB);
            if (_oz(z, 16, e, s, gg)) {
                bYYB.wxVkey = 1;
                var a0YB = _n('v');
                _rz(z, a0YB, 'class', 17, e, s, gg);
                var tAZB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 18, 'src', 1], [], e, s, gg);
                _(a0YB, tAZB);
                var eBZB = _mz(z, 'v', ['class', 20, 'style', 1], [], e, s, gg);
                var bCZB = _oz(z, 22, e, s, gg);
                _(eBZB, bCZB);
                _(a0YB, eBZB);
                _(bYYB, a0YB);
            }
            bYYB.wxXCkey = 1;
            bYYB.wxXCkey = 3;
            _(cSYB, eXYB);
            var oDZB = _mz(z, 'e', ['useNew', -1, 'log', 23], [], e, s, gg);
            var xEZB = _mz(z, 'v', ['bindtap', 24, 'class', 1], [], e, s, gg);
            var oFZB = _oz(z, 26, e, s, gg);
            _(xEZB, oFZB);
            _(oDZB, xEZB);
            _(cSYB, oDZB);
            var fGZB = _mz(z, 'v', ['bind:tap', 27, 'class', 1], [], e, s, gg);
            var cHZB = _oz(z, 29, e, s, gg);
            _(fGZB, cHZB);
            _(cSYB, fGZB);
            _(oRYB, cSYB);
            _(r, oRYB);
            var hIZB = _mz(z, 'bp', ['bind:onSubscribeChange', 30, 'id', 1, 'locationSubscribeMessage', 2, 'useExternal', 3], [], e, s, gg);
            _(r, hIZB);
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
                g = '$gwx3_XC_80';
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
    $gwx3_XC_80();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/8.wxml'] = [$gwx3_XC_80, './mainAsy/a/8.wxml'];
} else {
    __wxAppCode__['mainAsy/a/8.wxml'] = $gwx3_XC_80('./mainAsy/a/8.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/8.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a52{align-items:center;background:#fff;border-radius:8px;display:flex;flex-direction:column;font-size:',
            [0, 24],
            ';height:auto;line-height:1;padding-bottom:',
            [0, 40],
            ';padding-top:',
            [0, 48],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'a52 .',
            [1],
            't{color:#151516;font-size:',
            [0, 36],
            ';font-weight:700;margin-bottom:',
            [0, 16],
            ';text-align:center}\n.',
            [1],
            'a52 .',
            [1],
            'dl{color:#58595b;font-size:',
            [0, 30],
            ';margin-bottom:',
            [0, 56],
            '}\n.',
            [1],
            'a52 .',
            [1],
            'a4m{width:',
            [0, 478],
            '}\n.',
            [1],
            'a52 .',
            [1],
            'a4m,.',
            [1],
            'a52 .',
            [1],
            'a4m .',
            [1],
            'item{display:flex;justify-content:center}\n.',
            [1],
            'a52 .',
            [1],
            'a4m .',
            [1],
            'item{align-items:center;flex-direction:column;margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'a52 .',
            [1],
            'a4m .',
            [1],
            'item:last-of-type{margin-right:0}\n.',
            [1],
            'a52 .',
            [1],
            'a4m .',
            [1],
            'item .',
            [1],
            'h{border-radius:4px;height:',
            [0, 56],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'a52 .',
            [1],
            'a4m .',
            [1],
            'item .',
            [1],
            'j2{color:#58595b;font-size:',
            [0, 26],
            ';margin-top:',
            [0, 16],
            ';text-align:center;width:',
            [0, 104],
            '}\n.',
            [1],
            'a52 .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin-top:',
            [0, 56],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'a52 .',
            [1],
            'ah-{color:#07c160;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin-top:',
            [0, 32],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/8.wxss'
        }
    );
}
