$gwx15_XC_24 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_24 || [];
        function gz$gwx15_XC_24_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_24_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_24_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_24_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '']);
                Z([[7], [3, 'showAuthPhonePage']]);
                Z([3, 'ul']);
                Z([a, [3, ' height: calc(100vh - '], [[7], [3, 'navBarHeight']], [3, 'px);']]);
                Z([3, 'um']);
                Z([3, 't']);
                Z([a, [[7], [3, 'name']], [3, '邀请你授权快团团']]);
                Z([3, 'dl']);
                Z([3, '完成快团团授权后才可获取完整服务，准确定位分享或购买信息']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hasAccount']],
                    [1, 'handleHasAccount'],
                    [1, '']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hasAccount']],
                    [1, ''],
                    [1, 'phoneRiskAuthOverload']
                ]);
                Z([[7], [3, 'loading']]);
                Z([
                    a,
                    [3, 'uo '],
                    [
                        [2, '?:'],
                        [[7], [3, 'loading']],
                        [1, 'flb'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hasAccount']],
                    [1, ''],
                    [1, 'getPhoneNumber']
                ]);
                Z([3, 'display: contents;']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'loading']],
                    [1, '加载中...'],
                    [1, '授权快团团']
                ]);
                Z([3, 'gw']);
                Z([3, '授权后即表示您同意']);
                Z([3, 'readProtocol']);
                Z([3, 'j2']);
                Z([3, '《用户授权协议》']);
                Z([3, 'up']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_24_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_24_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_24 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_24 = true;
        var x = ['./packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_24_1();
            var eXCC = _n('r');
            _rz(z, eXCC, 'style', 0, e, s, gg);
            var oZCC = _mz(z, 'el', ['hideHome', -1, 'usePlace', -1, 'title', 1], [], e, s, gg);
            _(eXCC, oZCC);
            var bYCC = _v();
            _(eXCC, bYCC);
            if (_oz(z, 2, e, s, gg)) {
                bYCC.wxVkey = 1;
                var x1CC = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                var o2CC = _n('v');
                _rz(z, o2CC, 'class', 5, e, s, gg);
                _(x1CC, o2CC);
                var f3CC = _n('v');
                _rz(z, f3CC, 'class', 6, e, s, gg);
                var c4CC = _oz(z, 7, e, s, gg);
                _(f3CC, c4CC);
                _(x1CC, f3CC);
                var h5CC = _n('v');
                _rz(z, h5CC, 'class', 8, e, s, gg);
                var o6CC = _oz(z, 9, e, s, gg);
                _(h5CC, o6CC);
                _(x1CC, h5CC);
                var c7CC = _mz(z, 'b8', ['bind:btnTap', 10, 'bind:getPhoneNumber', 1, 'disabled', 2, 'externalClass', 3, 'openType', 4, 'style', 5], [], e, s, gg);
                var o8CC = _n('b9');
                _rz(z, o8CC, 'text', 16, e, s, gg);
                _(c7CC, o8CC);
                _(x1CC, c7CC);
                var l9CC = _n('v');
                _rz(z, l9CC, 'class', 17, e, s, gg);
                var a0CC = _oz(z, 18, e, s, gg);
                _(l9CC, a0CC);
                var tADC = _mz(z, 'text', ['bind:tap', 19, 'class', 1], [], e, s, gg);
                var eBDC = _oz(z, 21, e, s, gg);
                _(tADC, eBDC);
                _(l9CC, tADC);
                _(x1CC, l9CC);
                var bCDC = _n('v');
                _rz(z, bCDC, 'class', 22, e, s, gg);
                _(x1CC, bCDC);
                _(bYCC, x1CC);
            }
            var oDDC = _n('an');
            _rz(z, oDDC, 'id', 23, e, s, gg);
            _(eXCC, oDDC);
            bYCC.wxXCkey = 1;
            bYCC.wxXCkey = 3;
            _(r, eXCC);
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
                g = '$gwx15_XC_24';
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
    $gwx15_XC_24();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.wxml'] = [$gwx15_XC_24, './packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.wxml'];
} else {
    __wxAppCode__['packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.wxml'] = $gwx15_XC_24('./packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ul{align-items:center;background-color:#fff;display:flex;flex-direction:column}\n.',
            [1],
            'um{flex:1}\n.',
            [1],
            't{color:#151516;font-size:',
            [0, 40],
            ';font-weight:500;line-height:',
            [0, 40],
            ';margin-top:',
            [0, 48],
            '}\n.',
            [1],
            'dl,.',
            [1],
            't{text-align:center}\n.',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';margin-top:',
            [0, 16],
            ';width:',
            [0, 458],
            '}\n@media only screen and (min-device-width:390px){.',
            [1],
            'dl{width:',
            [0, 440],
            '}\n}.',
            [1],
            'uo{border:none;display:block;margin-top:',
            [0, 56],
            ';padding:0;width:',
            [0, 670],
            '}\n.',
            [1],
            'uo.',
            [1],
            'flb{opacity:.5}\n.',
            [1],
            'gw{color:#58595b;font-size:',
            [0, 26],
            ';margin-top:',
            [0, 40],
            ';text-align:center}\n.',
            [1],
            'gw .',
            [1],
            'j2{color:#07c160}\n.',
            [1],
            'uo::after{content:unset}\n.',
            [1],
            'up{flex:2}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/deliveryFlowAuth/deliveryFlowAuth.wxss'
        }
    );
}
