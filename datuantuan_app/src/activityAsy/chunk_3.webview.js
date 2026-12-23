$gwx4_XC_23 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_23 || [];
        function gz$gwx4_XC_23_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_23_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_23_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_23_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'blj']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'isAcceptedRecoHelpSell']],
                        [[6], [[7], [3, 'RECOMMEND_HELP_SELL']], [3, 'CAN_SELL']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'isAcceptedRecoHelpSell']],
                        [[6], [[7], [3, 'RECOMMEND_HELP_SELL']], [3, 'FIRST_ACCEPT']]
                    ]
                ]);
                Z([3, 't blk']);
                Z([
                    [2, '==='],
                    [[7], [3, 'isAcceptedRecoHelpSell']],
                    [[6], [[7], [3, 'RECOMMEND_HELP_SELL']], [3, 'CAN_SELL']]
                ]);
                Z([a, [3, '你已经成为'], [[6], [[7], [3, 'organizer']], [3, 'userName']], [3, '的帮卖团长，立即帮卖赚佣金吧']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'isAcceptedRecoHelpSell']],
                    [[6], [[7], [3, 'RECOMMEND_HELP_SELL']], [3, 'FIRST_ACCEPT']]
                ]);
                Z([a, [3, '已申请成为'], z[5][2], [3, '的帮卖团长，等待通过']]);
                Z(z[0]);
                Z([3, 'fp']);
                Z([3, '我知道了']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'hasFollow']],
                    [[7], [3, 'subscribeStatus']]
                ]);
                Z([[6], [[7], [3, 'organizer']], [3, 'avatar']]);
                Z([3, 'tj']);
                Z([3, 'gn']);
                Z([a, z[5][1], z[5][2], [3, '的帮卖团长']]);
                Z([3, 'dl']);
                Z([3, '现在就卖货赚佣金吧']);
                Z(z[0]);
                Z(z[9]);
                Z([3, '好的']);
                Z([3, 't']);
                Z([3, '恭喜成为帮卖团长']);
                Z([3, 'dd']);
                Z([a, z[5][1], z[5][2], [3, '的帮卖团长，订阅'], z[5][2], [3, '，获取最新团购消息']]);
                Z([3, 'subscribe']);
                Z(z[9]);
                Z([3, '一键订阅']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_23_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_23_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_23 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_23 = true;
        var x = ['./activityAsy/a/1/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_23_1();
            var oNY = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0], [], e, s, gg);
            var lOY = _n('v');
            _rz(z, lOY, 'class', 1, e, s, gg);
            var aPY = _v();
            _(lOY, aPY);
            if (_oz(z, 2, e, s, gg)) {
                aPY.wxVkey = 1;
                var tQY = _n('v');
                _rz(z, tQY, 'class', 3, e, s, gg);
                var eRY = _v();
                _(tQY, eRY);
                if (_oz(z, 4, e, s, gg)) {
                    eRY.wxVkey = 1;
                    var bSY = _oz(z, 5, e, s, gg);
                    _(eRY, bSY);
                } else if (_oz(z, 6, e, s, gg)) {
                    eRY.wxVkey = 2;
                    var oTY = _oz(z, 7, e, s, gg);
                    _(eRY, oTY);
                }
                eRY.wxXCkey = 1;
                _(aPY, tQY);
                var xUY = _mz(z, 'v', ['bind:tap', 8, 'class', 1], [], e, s, gg);
                var oVY = _oz(z, 10, e, s, gg);
                _(xUY, oVY);
                _(aPY, xUY);
            } else if (_oz(z, 11, e, s, gg)) {
                aPY.wxVkey = 2;
                var fWY = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
                _(aPY, fWY);
                var cXY = _n('text');
                _rz(z, cXY, 'class', 14, e, s, gg);
                var hYY = _oz(z, 15, e, s, gg);
                _(cXY, hYY);
                _(aPY, cXY);
                var oZY = _n('text');
                _rz(z, oZY, 'class', 16, e, s, gg);
                var c1Y = _oz(z, 17, e, s, gg);
                _(oZY, c1Y);
                _(aPY, oZY);
                var o2Y = _mz(z, 'v', ['bind:tap', 18, 'class', 1], [], e, s, gg);
                var l3Y = _oz(z, 20, e, s, gg);
                _(o2Y, l3Y);
                _(aPY, o2Y);
            } else {
                aPY.wxVkey = 3;
                var a4Y = _n('v');
                _rz(z, a4Y, 'class', 21, e, s, gg);
                var t5Y = _oz(z, 22, e, s, gg);
                _(a4Y, t5Y);
                _(aPY, a4Y);
                var e6Y = _n('v');
                _rz(z, e6Y, 'class', 23, e, s, gg);
                var b7Y = _oz(z, 24, e, s, gg);
                _(e6Y, b7Y);
                _(aPY, e6Y);
                var o8Y = _mz(z, 'v', ['bind:tap', 25, 'class', 1], [], e, s, gg);
                var x9Y = _oz(z, 27, e, s, gg);
                _(o8Y, x9Y);
                _(aPY, o8Y);
            }
            aPY.wxXCkey = 1;
            aPY.wxXCkey = 3;
            _(oNY, lOY);
            _(r, oNY);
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
                g = '$gwx4_XC_23';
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
    $gwx4_XC_23();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/1/a.wxml'] = [$gwx4_XC_23, './activityAsy/a/1/a.wxml'];
} else {
    __wxAppCode__['activityAsy/a/1/a.wxml'] = $gwx4_XC_23('./activityAsy/a/1/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/1/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'blj{align-items:center;display:flex;flex-direction:column;padding:',
            [0, 48],
            ' 0}\n.',
            [1],
            'blj .',
            [1],
            'tj{border-radius:',
            [0, 52],
            ';height:',
            [0, 104],
            ';width:',
            [0, 104],
            '}\n.',
            [1],
            'blj .',
            [1],
            'gn{color:#151516;font-size:',
            [0, 34],
            ';margin-top:',
            [0, 32],
            ';max-width:',
            [0, 520],
            ';min-height:',
            [0, 34],
            ';text-align:center}\n.',
            [1],
            'blj .',
            [1],
            'dl,.',
            [1],
            'blj .',
            [1],
            'gn{font-weight:400;line-height:',
            [0, 34],
            '}\n.',
            [1],
            'blj .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 30],
            ';height:34px;margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'blj .',
            [1],
            'fp{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-weight:400;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';width:',
            [0, 502],
            '}\n.',
            [1],
            'blj .',
            [1],
            'fp,.',
            [1],
            'blj .',
            [1],
            't{font-size:',
            [0, 34],
            ';text-align:center}\n.',
            [1],
            'blj .',
            [1],
            't{color:#151516;font-weight:500;line-height:1}\n.',
            [1],
            'blj .',
            [1],
            't.',
            [1],
            'blk{line-height:',
            [0, 46],
            ';margin-bottom:',
            [0, 48],
            ';width:',
            [0, 516],
            '}\n.',
            [1],
            'blj .',
            [1],
            'dd{color:#58595b;font-size:',
            [0, 28],
            ';font-weight:400;line-height:',
            [0, 40],
            ';margin:',
            [0, 24],
            ' auto ',
            [0, 48],
            ';text-align:center;width:',
            [0, 516],
            '}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/1/a.wxss'
        }
    );
}
