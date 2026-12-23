$gwx7_XC_96 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_96 || [];
        function gz$gwx7_XC_96_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_96_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_96_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_96_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '操作日志']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'list']], [3, 'length']],
                    [[7], [3, 'loading']]
                ]);
                Z([3, 'grf']);
                Z([3, 'fqe']);
                Z([3, 'gl6']);
                Z([3, 'grg']);
                Z([a, [[7], [3, 'activityName']]]);
                Z([3, 'gdj']);
                Z([[6], [[7], [3, 'list']], [3, 'length']]);
                Z([3, 'getList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([3, 'index']);
                Z([[7], [3, 'list']]);
                Z([3, 'updateDate']);
                Z([3, 'f1j']);
                Z([
                    a,
                    [3, 'height: '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [
                                [2, '-'],
                                [[6], [[7], [3, 'list']], [3, 'length']],
                                [1, 1]
                            ]
                        ],
                        [1, 32],
                        [1, 54]
                    ],
                    [3, 'rpx;']
                ]);
                Z([3, 'hs']);
                Z([3, 'gri']);
                Z([3, 'grj']);
                Z([3, 'grk']);
                Z([3, 'grl grm']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([3, 'grl grn']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'displayType']],
                        [[6], [[7], [3, 'item']], [3, 'operateType']]
                    ]
                ]);
                Z([3, 'grl gro']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'displayTime']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'loading']]
                ]);
                Z([3, 'grp']);
                Z([3, '暂无操作记录']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_96_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_96_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_96 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_96 = true;
        var x = ['./packageToB/pages/operationLog/operationLog.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_96_1();
            var xSMH = _n('r');
            _rz(z, xSMH, 'style', 0, e, s, gg);
            var fUMH = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xSMH, fUMH);
            var oTMH = _v();
            _(xSMH, oTMH);
            if (_oz(z, 2, e, s, gg)) {
                oTMH.wxVkey = 1;
                var cVMH = _n('v');
                _rz(z, cVMH, 'class', 3, e, s, gg);
                var hWMH = _n('v');
                _rz(z, hWMH, 'class', 4, e, s, gg);
                var oXMH = _n('v');
                _rz(z, oXMH, 'class', 5, e, s, gg);
                var cYMH = _n('v');
                _rz(z, cYMH, 'class', 6, e, s, gg);
                var oZMH = _oz(z, 7, e, s, gg);
                _(cYMH, oZMH);
                _(oXMH, cYMH);
                _(hWMH, oXMH);
                _(cVMH, hWMH);
                var l1MH = _n('v');
                _rz(z, l1MH, 'class', 8, e, s, gg);
                var a2MH = _v();
                _(l1MH, a2MH);
                if (_oz(z, 9, e, s, gg)) {
                    a2MH.wxVkey = 1;
                    var t3MH = _mz(z, 's', ['bind:loadMore', 10, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    var e4MH = _v();
                    _(t3MH, e4MH);
                    var b5MH = function (x7MH, o6MH, o8MH, gg) {
                        var c0MH = _mz(z, 'v', ['class', 19, 'style', 1], [], x7MH, o6MH, gg);
                        var hANH = _n('v');
                        _rz(z, hANH, 'class', 21, x7MH, o6MH, gg);
                        var oBNH = _n('v');
                        _rz(z, oBNH, 'class', 22, x7MH, o6MH, gg);
                        _(hANH, oBNH);
                        var cCNH = _n('v');
                        _rz(z, cCNH, 'class', 23, x7MH, o6MH, gg);
                        _(hANH, cCNH);
                        _(c0MH, hANH);
                        var oDNH = _n('v');
                        _rz(z, oDNH, 'class', 24, x7MH, o6MH, gg);
                        var lENH = _n('v');
                        _rz(z, lENH, 'class', 25, x7MH, o6MH, gg);
                        var aFNH = _oz(z, 26, x7MH, o6MH, gg);
                        _(lENH, aFNH);
                        _(oDNH, lENH);
                        var tGNH = _n('v');
                        _rz(z, tGNH, 'class', 27, x7MH, o6MH, gg);
                        var eHNH = _oz(z, 28, x7MH, o6MH, gg);
                        _(tGNH, eHNH);
                        _(oDNH, tGNH);
                        var bINH = _n('v');
                        _rz(z, bINH, 'class', 29, x7MH, o6MH, gg);
                        var oJNH = _oz(z, 30, x7MH, o6MH, gg);
                        _(bINH, oJNH);
                        _(oDNH, bINH);
                        _(c0MH, oDNH);
                        _(o8MH, c0MH);
                        return o8MH;
                    };
                    e4MH.wxXCkey = 2;
                    _2z(z, 17, b5MH, e, s, gg, e4MH, 'item', 'index', 'updateDate');
                    _(a2MH, t3MH);
                }
                a2MH.wxXCkey = 1;
                a2MH.wxXCkey = 3;
                _(cVMH, l1MH);
                _(oTMH, cVMH);
            } else if (_oz(z, 31, e, s, gg)) {
                oTMH.wxVkey = 2;
                var xKNH = _n('v');
                _rz(z, xKNH, 'class', 32, e, s, gg);
                var oLNH = _oz(z, 33, e, s, gg);
                _(xKNH, oLNH);
                _(oTMH, xKNH);
            }
            oTMH.wxXCkey = 1;
            oTMH.wxXCkey = 3;
            _(r, xSMH);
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
                g = '$gwx7_XC_96';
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
    $gwx7_XC_96();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/operationLog/operationLog.wxml'] = [$gwx7_XC_96, './packageToB/pages/operationLog/operationLog.wxml'];
} else {
    __wxAppCode__['packageToB/pages/operationLog/operationLog.wxml'] = $gwx7_XC_96('./packageToB/pages/operationLog/operationLog.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/operationLog/operationLog.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'grf{font-family:PingFangSC-Regular,PingFang SC;padding-bottom:',
            [0, 138],
            '}\n.',
            [1],
            'grf .',
            [1],
            'fqe{background-color:#fff;box-shadow:',
            [0, 0],
            ' ',
            [0, -2],
            ' ',
            [0, 0],
            ' ',
            [0, 0],
            ' rgba(0,0,0,.05);color:#151516;font-size:',
            [0, 32],
            ';font-weight:400;height:',
            [0, 92],
            ';width:100%;z-index:99}\n.',
            [1],
            'grf .',
            [1],
            'fqe .',
            [1],
            'gl6{align-items:center;display:flex;height:',
            [0, 92],
            ';justify-content:center}\n.',
            [1],
            'grf .',
            [1],
            'fqe .',
            [1],
            'gl6 .',
            [1],
            'grg{display:block;max-width:',
            [0, 600],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'grf .',
            [1],
            'gdj{background-color:#fff;display:flex;flex-direction:column;margin-top:',
            [0, 2],
            ';padding:',
            [0, 40],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'grf .',
            [1],
            'gdj .',
            [1],
            'f1j{align-items:stretch;display:flex;height:',
            [0, 54],
            '}\n.',
            [1],
            'grf .',
            [1],
            'gdj .',
            [1],
            'f1j .',
            [1],
            'hs{border-color:#409eff;color:#409eff;display:flex}\n.',
            [1],
            'grf .',
            [1],
            'gdj .',
            [1],
            'f1j .',
            [1],
            'hs .',
            [1],
            'gri{background-color:#e0e0e0;bottom:0;display:block;height:100%;left:',
            [0, 7],
            ';position:relative;top:',
            [0, 2],
            ';width:',
            [0, 2],
            '}\n.',
            [1],
            'grf .',
            [1],
            'gdj .',
            [1],
            'f1j .',
            [1],
            'hs .',
            [1],
            'grj{align-items:center;background:#d8d8d8;border-radius:50%;box-sizing:border-box;display:inline-flex;height:',
            [0, 10],
            ';justify-content:center;position:relative;top:',
            [0, 2],
            ';transition:.15s ease-out;width:',
            [0, 10],
            '}\n.',
            [1],
            'grf .',
            [1],
            'gdj .',
            [1],
            'f1j .',
            [1],
            'grk{display:flex;font-size:',
            [0, 26],
            ';font-weight:400;margin-left:',
            [0, 22],
            '}\n.',
            [1],
            'grf .',
            [1],
            'gdj .',
            [1],
            'f1j .',
            [1],
            'grk .',
            [1],
            'grl{display:inline;margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'grf .',
            [1],
            'gdj .',
            [1],
            'f1j .',
            [1],
            'grk .',
            [1],
            'grm{color:#58595b;display:inline-block;max-width:',
            [0, 220],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'grf .',
            [1],
            'gdj .',
            [1],
            'f1j .',
            [1],
            'grk .',
            [1],
            'grn{color:#151516}\n.',
            [1],
            'grf .',
            [1],
            'gdj .',
            [1],
            'f1j .',
            [1],
            'grk .',
            [1],
            'gro,.',
            [1],
            'grp{color:#58595b}\n.',
            [1],
            'grp{align-items:center;background-color:#fff;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 60],
            ';justify-content:center}\n'
        ],
        undefined,
        {
            path: './packageToB/pages/operationLog/operationLog.wxss'
        }
    );
}
