$gwx7_XC_55 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_55 || [];
        function gz$gwx7_XC_55_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '运营记录']);
                Z([[6], [[7], [3, 'operationPlanList']], [3, 'length']]);
                Z([3, 'acj']);
                Z([3, 'loadOperationPlan']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '没有更多了~']);
                Z([1, 100]);
                Z([[7], [3, 'operationPlanList']]);
                Z([3, 'index']);
                Z([3, 'navToProjectDetail']);
                Z([3, 'ack']);
                Z([[6], [[7], [3, 'item']], [3, 'planId']]);
                Z([3, 'fs3']);
                Z([3, 'gke']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'planName']]]);
                Z([
                    a,
                    [3, 'em6 '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'status']],
                                [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'PAY_FAILED']]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'status']],
                                [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'PAYING']]
                            ]
                        ],
                        [1, 'bw8'],
                        [1, '']
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'PLAN_STATUS_MAP']], [[6], [[7], [3, 'item']], [3, 'status']]]]);
                Z([3, 'di5']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'planUserPkgName']], [3, '(共'], [[6], [[7], [3, 'item']], [3, 'planUserPkgCount']], [3, '人)']]);
                Z([3, 'gkd']);
                Z([3, 'd1']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'createTime']]]);
                Z([3, 'ah-']);
                Z([3, '查看详情']);
                Z([3, 'gkf']);
                Z([3, 'tt']);
                Z([3, '暂无数据']);
                Z([3, 'default']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_55 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_55 = true;
        var x = ['./packageToB/pages/crmHistory/crmHistory.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_55_1();
            var l14E = _n('r');
            _rz(z, l14E, 'style', 0, e, s, gg);
            var t34E = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(l14E, t34E);
            var a24E = _v();
            _(l14E, a24E);
            if (_oz(z, 2, e, s, gg)) {
                a24E.wxVkey = 1;
                var e44E = _n('v');
                _rz(z, e44E, 'class', 3, e, s, gg);
                var b54E = _mz(z, 's', ['bindloadMore', 4, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var o64E = _n('v');
                var x74E = _v();
                _(o64E, x74E);
                var o84E = function (c04E, f94E, hA5E, gg) {
                    var cC5E = _mz(z, 'v', ['bindtap', 12, 'class', 1, 'data-plan-id', 2], [], c04E, f94E, gg);
                    var oD5E = _n('v');
                    _rz(z, oD5E, 'class', 15, c04E, f94E, gg);
                    var lE5E = _n('v');
                    _rz(z, lE5E, 'class', 16, c04E, f94E, gg);
                    var aF5E = _oz(z, 17, c04E, f94E, gg);
                    _(lE5E, aF5E);
                    _(oD5E, lE5E);
                    var tG5E = _n('v');
                    _rz(z, tG5E, 'class', 18, c04E, f94E, gg);
                    var eH5E = _oz(z, 19, c04E, f94E, gg);
                    _(tG5E, eH5E);
                    _(oD5E, tG5E);
                    _(cC5E, oD5E);
                    var bI5E = _n('v');
                    _rz(z, bI5E, 'class', 20, c04E, f94E, gg);
                    var oJ5E = _oz(z, 21, c04E, f94E, gg);
                    _(bI5E, oJ5E);
                    _(cC5E, bI5E);
                    var xK5E = _n('v');
                    _rz(z, xK5E, 'class', 22, c04E, f94E, gg);
                    var oL5E = _n('v');
                    _rz(z, oL5E, 'class', 23, c04E, f94E, gg);
                    var fM5E = _oz(z, 24, c04E, f94E, gg);
                    _(oL5E, fM5E);
                    _(xK5E, oL5E);
                    var cN5E = _n('v');
                    _rz(z, cN5E, 'class', 25, c04E, f94E, gg);
                    var hO5E = _n('v');
                    var oP5E = _oz(z, 26, c04E, f94E, gg);
                    _(hO5E, oP5E);
                    _(cN5E, hO5E);
                    var cQ5E = _n('v');
                    _rz(z, cQ5E, 'class', 27, c04E, f94E, gg);
                    _(cN5E, cQ5E);
                    _(xK5E, cN5E);
                    _(cC5E, xK5E);
                    _(hA5E, cC5E);
                    return hA5E;
                };
                x74E.wxXCkey = 2;
                _2z(z, 10, o84E, e, s, gg, x74E, 'item', 'index', 'index');
                _(b54E, o64E);
                _(e44E, b54E);
                _(a24E, e44E);
            } else {
                a24E.wxVkey = 2;
                var oR5E = _n('v');
                _rz(z, oR5E, 'class', 28, e, s, gg);
                var lS5E = _mz(z, 'bw', ['hintText', 29, 'type', 1], [], e, s, gg);
                _(oR5E, lS5E);
                _(a24E, oR5E);
            }
            a24E.wxXCkey = 1;
            a24E.wxXCkey = 3;
            a24E.wxXCkey = 3;
            _(r, l14E);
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
                g = '$gwx7_XC_55';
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
    $gwx7_XC_55();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/crmHistory/crmHistory.wxml'] = [$gwx7_XC_55, './packageToB/pages/crmHistory/crmHistory.wxml'];
} else {
    __wxAppCode__['packageToB/pages/crmHistory/crmHistory.wxml'] = $gwx7_XC_55('./packageToB/pages/crmHistory/crmHistory.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/crmHistory/crmHistory.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'acj,.',
            [1],
            'ack{padding:',
            [0, 24],
            '}\n.',
            [1],
            'ack{background:#fff;border-radius:',
            [0, 8],
            ';overflow:hidden}\n.',
            [1],
            'ack:not(:first-child){margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'ack .',
            [1],
            'fs3,.',
            [1],
            'ack .',
            [1],
            'gkd{align-items:center;display:flex;justify-content:space-between}\n.',
            [1],
            'ack .',
            [1],
            'gke{color:#151516;flex:auto;font-size:',
            [0, 30],
            ';line-height:',
            [0, 32],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ack .',
            [1],
            'em6{color:#07c160;flex:none;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-left:',
            [0, 24],
            ';text-align:right}\n.',
            [1],
            'ack .',
            [1],
            'em6.',
            [1],
            'bw8{color:#ff6722}\n.',
            [1],
            'ack .',
            [1],
            'ah-{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'ack .',
            [1],
            'gkf{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3937.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';margin:',
            [0, -7],
            ' 0 ',
            [0, -7],
            ' ',
            [0, 8],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'ack .',
            [1],
            'di5{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';padding-top:',
            [0, 16],
            '}\n.',
            [1],
            'ack .',
            [1],
            'gkd{padding-top:',
            [0, 22],
            '}\n.',
            [1],
            'ack .',
            [1],
            'd1{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            '}\n.',
            [1],
            'tt{background-color:#fff}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/crmHistory/crmHistory.wxss:1:1)',
        {
            path: './packageToB/pages/crmHistory/crmHistory.wxss'
        }
    );
}
