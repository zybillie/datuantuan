$gwx14_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_30 || [];
        function gz$gwx14_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '邀请团员收货']);
                Z([3, 'g2l']);
                Z([3, 'h']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'curUserInfo']], [3, 'avatar']]);
                Z([3, 'j']);
                Z([a, [[6], [[7], [3, 'curUserInfo']], [3, 'nickName']]]);
                Z([3, 'dc2']);
                Z([3, '团员仅可看到在您的团购买的订单，下图为示例']);
                Z([3, '已收到货的订单可提醒团员点击确认收货']);
                Z([3, 'fw8']);
                Z([3, 'zu']);
                Z([3, 'fe']);
                Z([3, 'handleShareBtnClick']);
                Z([3, 'b-']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'pushTicket']],
                    [1, 'share'],
                    [1, '']
                ]);
                Z([[6], [[7], [3, 'tracking']], [3, 'shareBtn']]);
                Z([3, 'a1u']);
                Z([3, 'fd']);
                Z([3, ' 分享给团员 ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_30 = true;
        var x = ['./packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_30_1();
            var xW1D = _n('r');
            _rz(z, xW1D, 'style', 0, e, s, gg);
            var oX1D = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xW1D, oX1D);
            var fY1D = _n('v');
            _rz(z, fY1D, 'class', 2, e, s, gg);
            var cZ1D = _mz(z, 'g', ['externalClass', 3, 'mode', 1, 'src', 2], [], e, s, gg);
            _(fY1D, cZ1D);
            var h11D = _n('v');
            _rz(z, h11D, 'class', 6, e, s, gg);
            var o21D = _oz(z, 7, e, s, gg);
            _(h11D, o21D);
            _(fY1D, h11D);
            _(xW1D, fY1D);
            var c31D = _n('v');
            _rz(z, c31D, 'class', 8, e, s, gg);
            var o41D = _n('v');
            var l51D = _oz(z, 9, e, s, gg);
            _(o41D, l51D);
            _(c31D, o41D);
            var a61D = _n('v');
            var t71D = _oz(z, 10, e, s, gg);
            _(a61D, t71D);
            _(c31D, a61D);
            _(xW1D, c31D);
            var e81D = _n('v');
            _rz(z, e81D, 'class', 11, e, s, gg);
            _(xW1D, e81D);
            var b91D = _n('v');
            _rz(z, b91D, 'class', 12, e, s, gg);
            var o01D = _n('t');
            _(b91D, o01D);
            _(xW1D, b91D);
            var xA2D = _n('v');
            _rz(z, xA2D, 'class', 13, e, s, gg);
            var oB2D = _mz(z, 'button', ['bindtap', 14, 'class', 1, 'openType', 2], [], e, s, gg);
            var fC2D = _mz(z, 'e', ['useNew', -1, 'log', 17, 'observerClass', 1], [], e, s, gg);
            var cD2D = _n('v');
            _rz(z, cD2D, 'class', 19, e, s, gg);
            _(fC2D, cD2D);
            var hE2D = _oz(z, 20, e, s, gg);
            _(fC2D, hE2D);
            _(oB2D, fC2D);
            _(xA2D, oB2D);
            var oF2D = _n('t');
            _(xA2D, oF2D);
            _(xW1D, xA2D);
            _(r, xW1D);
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
                g = '$gwx14_XC_30';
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
    $gwx14_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxml'] = [$gwx14_XC_30, './packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxml'];
} else {
    __wxAppCode__['packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxml'] = $gwx14_XC_30('./packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxss'] = setCssToHead(
        [
            'body{background-color:#fff}\n.',
            [1],
            'g2l{align-items:center;display:flex;justify-content:center;margin:',
            [0, 64],
            ' ',
            [0, 40],
            ' 0;overflow:hidden}\n.',
            [1],
            'g2l .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';display:block;flex-shrink:0;height:',
            [0, 46],
            ';width:',
            [0, 46],
            '}\n.',
            [1],
            'g2l .',
            [1],
            'j{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 46],
            ';margin-left:',
            [0, 16],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'dc2{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 42],
            ';margin-top:',
            [0, 24],
            ';text-align:center}\n.',
            [1],
            'fw8{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/aef5.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 600],
            ';margin:',
            [0, 36],
            ' auto 0;width:',
            [0, 670],
            '}\n.',
            [1],
            'zu{padding-top:',
            [0, 138],
            '}\n.',
            [1],
            'fe,.',
            [1],
            'zu{width:100%}\n.',
            [1],
            'fe{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed}\n.',
            [1],
            'fe .',
            [1],
            'b-{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';padding:0}\n.',
            [1],
            'fe .',
            [1],
            'b-,.',
            [1],
            'fe .',
            [1],
            'b-:after{border:none}\n.',
            [1],
            'fe .',
            [1],
            'b- .',
            [1],
            'a1u{align-items:center;color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:100%}\n.',
            [1],
            'fe .',
            [1],
            'b- .',
            [1],
            'fd{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e56b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 50],
            ';margin-right:',
            [0, 10],
            ';width:',
            [0, 50],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxss:1:1)',
        {
            path: './packageToC/pages/helpSellPushReceive/helpSellPushReceive.wxss'
        }
    );
}
