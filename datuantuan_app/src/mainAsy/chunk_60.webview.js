$gwx3_XC_59 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_59 || [];
        function gz$gwx3_XC_59_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_59_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_59_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_59_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'changeSubscribeGuide']);
                Z([3, 'o2']);
                Z([3, 'handleSubscribeInfo']);
                Z([3, 'subscribeGuideV2']);
                Z([[7], [3, 'unAuthGuideSrc']]);
                Z([[7], [3, 'scene']]);
                Z([[7], [3, 'templateName']]);
                Z([[7], [3, 'unAuthGuideTitle']]);
                Z([[7], [3, 'triggerSubscribe']]);
                Z([3, '0']);
                Z([3, 'emptyFunction']);
                Z([
                    a,
                    [3, 'zy '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showSubscribeGuidePanel']],
                        [1, 'h4'],
                        [1, '']
                    ]
                ]);
                Z([3, 'switchGuidePanel']);
                Z([3, 'h5']);
                Z(z[10]);
                Z([3, 'ih']);
                Z([3, 'widthFix']);
                Z([[7], [3, 'guideSrc']]);
                Z([3, 'goToSetting']);
                Z([3, 'b-']);
                Z([3, 'width:512rpx;']);
                Z([3, '去设置']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_59_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_59_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_59 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_59 = true;
        var x = ['./mainAsy/a/cj.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_59_1();
            var c6IB = _mz(
                z,
                'cd',
                [
                    'bind:changeSubscribeGuide',
                    0,
                    'bind:subscribe',
                    1,
                    'bind:subscribeInfo',
                    1,
                    'id',
                    2,
                    'imgSrc',
                    3,
                    'scene',
                    4,
                    'templateName',
                    5,
                    'title',
                    6,
                    'trigger',
                    7,
                    'useExternal',
                    8
                ],
                [],
                e,
                s,
                gg
            );
            _(r, c6IB);
            var h7IB = _mz(z, 'v', ['catch:touchmove', 10, 'class', 1], [], e, s, gg);
            var o8IB = _mz(z, 'v', ['catch:tap', 12, 'class', 1], [], e, s, gg);
            var c9IB = _n('v');
            _rz(z, c9IB, 'catch:tap', 14, e, s, gg);
            var o0IB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 15, 'mode', 1, 'src', 2], [], e, s, gg);
            _(c9IB, o0IB);
            var lAJB = _mz(z, 'button', ['catch:tap', 18, 'class', 1, 'style', 2], [], e, s, gg);
            var aBJB = _oz(z, 21, e, s, gg);
            _(lAJB, aBJB);
            _(c9IB, lAJB);
            _(o8IB, c9IB);
            _(h7IB, o8IB);
            _(r, h7IB);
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
                g = '$gwx3_XC_59';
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
    $gwx3_XC_59();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cj.wxml'] = [$gwx3_XC_59, './mainAsy/a/cj.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cj.wxml'] = $gwx3_XC_59('./mainAsy/a/cj.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/cj.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'zy{align-items:center;background:rgba(0,0,0,.8);display:flex;flex-direction:column;height:100%;justify-content:center;left:0;opacity:0;position:fixed;top:0;transition:opacity .3s;visibility:hidden;width:100%;z-index:999999}\n.',
            [1],
            'zy.',
            [1],
            'h4{opacity:1;visibility:visible}\n.',
            [1],
            'zy .',
            [1],
            'h5{align-items:center;display:flex;flex-direction:column;height:100%;justify-content:center;width:100%}\n.',
            [1],
            'zy .',
            [1],
            'h5 .',
            [1],
            'b-{background:#07c160;border-radius:4px;color:#fff;flex:1;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin-top:',
            [0, 24],
            ';text-align:center;width:',
            [0, 520],
            '}\n.',
            [1],
            'zy .',
            [1],
            'h5 .',
            [1],
            'ih{width:',
            [0, 512],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/cj.wxss'
        }
    );
}
