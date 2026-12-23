$gwx8_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_15 || [];
        function gz$gwx8_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'observer v-class']);
                Z([[7], [3, 'style']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1;
        }
        function gz$gwx8_XC_15_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '余额详情']);
                Z([3, 'br1']);
                Z([3, 'tab-wrap']);
                Z([3, 'tab-item']);
                Z([3, 'EW']);
                Z([
                    a,
                    [3, 'a1f '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isIncomeTab']],
                        [1, 'a0l'],
                        [1, '']
                    ]
                ]);
                Z([3, '收支明细']);
                Z(z[4]);
                Z([3, 'EY']);
                Z([
                    a,
                    z[6][1],
                    [
                        [2, '?:'],
                        [[7], [3, 'isIncomeTab']],
                        [1, ''],
                        [1, 'a0l']
                    ]
                ]);
                Z([3, '限时有效的余额 ']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'hasExpiredAmount']],
                    [[7], [3, 'isIncomeTab']]
                ]);
                Z([3, 'ddb']);
                Z([3, 'bzq']);
                Z([[7], [3, 'isIncomeTab']]);
                Z([3, 'ddd']);
                Z([[7], [3, 'typeList']]);
                Z([3, 'index']);
                Z([3, 'changeTabType']);
                Z([
                    a,
                    [3, 'dde '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'typeTab']],
                            [[6], [[7], [3, 'item']], [3, 'type']]
                        ],
                        [1, 'ddf'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'tracking']]);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([[7], [3, 'hasExpiredAmount']]);
                Z([3, 'ddc']);
                Z([3, '余额即将到期，请尽快使用']);
                Z([3, 'qq']);
                Z([3, 'ahu']);
                Z([3, '去使用']);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'isIncomeLoading']],
                    [[7], [3, 'isValidLoading']]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isIncomeTab']],
                    [1, '没有更多了~'],
                    [1, '仅展示最近一年领取的红包~']
                ]);
                Z([3, '#f0f0f0']);
                Z([1, 200]);
                Z(z[15]);
                Z([3, '5397090']);
                Z([[7], [3, 'incomeList']]);
                Z(z[18]);
                Z([3, 'ddg']);
                Z([3, 'income-left']);
                Z([3, 'ddh']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'operateDesc']]]);
                Z([3, 'ddi']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'dateDesc']]]);
                Z([3, 'ddj']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'operateBudgetDesc']]]);
                Z([3, '5397106']);
                Z([[7], [3, 'validList']]);
                Z(z[18]);
                Z([
                    a,
                    [3, 'ddk '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isExpired']],
                        [1, 'crr'],
                        [1, '']
                    ]
                ]);
                Z([3, 'valid-wrap']);
                Z([3, 'ddl']);
                Z([a, [3, '¥'], [[6], [[7], [3, 'item']], [3, 'budgetRemainAmountYuan']]]);
                Z([[6], [[7], [3, 'item']], [3, 'needsExpireRemind']]);
                Z([3, 'abm expired-remind']);
                Z([3, '即将到期']);
                Z([[6], [[7], [3, 'item']], [3, 'isExpired']]);
                Z([3, 'abm ddm']);
                Z([3, '已过期']);
                Z([3, 'ddn']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'budgetDesc']]]);
                Z([3, 'ddo']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'expireTimeDesc']], [3, '过期']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_15 = true;
        var x = ['./packageCenter/$/dd.wxml', './packageCenter/pages/redPacketDetail/redPacketDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_15_1();
            var t9KD = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var e0KD = _n('slot');
            _(t9KD, e0KD);
            _(r, t9KD);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_15_2();
            var oBLD = _n('r');
            _rz(z, oBLD, 'style', 0, e, s, gg);
            var xCLD = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oBLD, xCLD);
            var oDLD = _n('v');
            _rz(z, oDLD, 'class', 2, e, s, gg);
            var fELD = _n('v');
            _rz(z, fELD, 'class', 3, e, s, gg);
            var cFLD = _n('v');
            _rz(z, cFLD, 'class', 4, e, s, gg);
            var hGLD = _mz(z, 'v', ['bindtap', 5, 'class', 1], [], e, s, gg);
            var oHLD = _oz(z, 7, e, s, gg);
            _(hGLD, oHLD);
            _(cFLD, hGLD);
            _(fELD, cFLD);
            var cILD = _n('v');
            _rz(z, cILD, 'class', 8, e, s, gg);
            var oJLD = _mz(z, 'v', ['bindtap', 9, 'class', 1], [], e, s, gg);
            var aLLD = _oz(z, 11, e, s, gg);
            _(oJLD, aLLD);
            var lKLD = _v();
            _(oJLD, lKLD);
            if (_oz(z, 12, e, s, gg)) {
                lKLD.wxVkey = 1;
                var tMLD = _n('v');
                _rz(z, tMLD, 'class', 13, e, s, gg);
                _(lKLD, tMLD);
            }
            lKLD.wxXCkey = 1;
            _(cILD, oJLD);
            _(fELD, cILD);
            _(oDLD, fELD);
            var eNLD = _n('v');
            _rz(z, eNLD, 'class', 14, e, s, gg);
            var bOLD = _v();
            _(eNLD, bOLD);
            if (_oz(z, 15, e, s, gg)) {
                bOLD.wxVkey = 1;
                var oPLD = _n('v');
                _rz(z, oPLD, 'class', 16, e, s, gg);
                var xQLD = _v();
                _(oPLD, xQLD);
                var oRLD = function (cTLD, fSLD, hULD, gg) {
                    var cWLD = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-tracking', 2, 'data-type', 3], [], cTLD, fSLD, gg);
                    var oXLD = _oz(z, 23, cTLD, fSLD, gg);
                    _(cWLD, oXLD);
                    _(hULD, cWLD);
                    return hULD;
                };
                xQLD.wxXCkey = 2;
                _2z(z, 17, oRLD, e, s, gg, xQLD, 'item', 'index', 'index');
                _(bOLD, oPLD);
            } else if (_oz(z, 24, e, s, gg)) {
                bOLD.wxVkey = 2;
                var lYLD = _n('v');
                _rz(z, lYLD, 'class', 25, e, s, gg);
                var aZLD = _n('text');
                var t1LD = _oz(z, 26, e, s, gg);
                _(aZLD, t1LD);
                _(lYLD, aZLD);
                var e2LD = _mz(z, 'v', ['bindtap', 27, 'class', 1], [], e, s, gg);
                var b3LD = _oz(z, 29, e, s, gg);
                _(e2LD, b3LD);
                _(lYLD, e2LD);
                _(bOLD, lYLD);
            }
            var o4LD = _mz(z, 's', ['bind:loadMore', 30, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'observerBgColor', 4, 'rootMargin', 5], [], e, s, gg);
            var x5LD = _v();
            _(o4LD, x5LD);
            if (_oz(z, 36, e, s, gg)) {
                x5LD.wxVkey = 1;
                var o6LD = _n('ku');
                _rz(z, o6LD, 'log', 37, e, s, gg);
                var f7LD = _v();
                _(o6LD, f7LD);
                var c8LD = function (o0LD, h9LD, cAMD, gg) {
                    var lCMD = _n('v');
                    _rz(z, lCMD, 'class', 40, o0LD, h9LD, gg);
                    var aDMD = _n('v');
                    _rz(z, aDMD, 'class', 41, o0LD, h9LD, gg);
                    var tEMD = _n('v');
                    _rz(z, tEMD, 'class', 42, o0LD, h9LD, gg);
                    var eFMD = _oz(z, 43, o0LD, h9LD, gg);
                    _(tEMD, eFMD);
                    _(aDMD, tEMD);
                    var bGMD = _n('v');
                    _rz(z, bGMD, 'class', 44, o0LD, h9LD, gg);
                    var oHMD = _oz(z, 45, o0LD, h9LD, gg);
                    _(bGMD, oHMD);
                    _(aDMD, bGMD);
                    _(lCMD, aDMD);
                    var xIMD = _n('v');
                    _rz(z, xIMD, 'class', 46, o0LD, h9LD, gg);
                    var oJMD = _oz(z, 47, o0LD, h9LD, gg);
                    _(xIMD, oJMD);
                    _(lCMD, xIMD);
                    _(cAMD, lCMD);
                    return cAMD;
                };
                f7LD.wxXCkey = 2;
                _2z(z, 38, c8LD, e, s, gg, f7LD, 'item', 'index', 'index');
                _(x5LD, o6LD);
            } else {
                x5LD.wxVkey = 2;
                var fKMD = _n('ku');
                _rz(z, fKMD, 'log', 48, e, s, gg);
                var cLMD = _v();
                _(fKMD, cLMD);
                var hMMD = function (cOMD, oNMD, oPMD, gg) {
                    var aRMD = _n('v');
                    _rz(z, aRMD, 'class', 51, cOMD, oNMD, gg);
                    var tSMD = _n('v');
                    _rz(z, tSMD, 'class', 52, cOMD, oNMD, gg);
                    var eTMD = _n('v');
                    _rz(z, eTMD, 'class', 53, cOMD, oNMD, gg);
                    var oVMD = _n('text');
                    var xWMD = _oz(z, 54, cOMD, oNMD, gg);
                    _(oVMD, xWMD);
                    _(eTMD, oVMD);
                    var bUMD = _v();
                    _(eTMD, bUMD);
                    if (_oz(z, 55, cOMD, oNMD, gg)) {
                        bUMD.wxVkey = 1;
                        var oXMD = _n('v');
                        _rz(z, oXMD, 'class', 56, cOMD, oNMD, gg);
                        var fYMD = _oz(z, 57, cOMD, oNMD, gg);
                        _(oXMD, fYMD);
                        _(bUMD, oXMD);
                    } else if (_oz(z, 58, cOMD, oNMD, gg)) {
                        bUMD.wxVkey = 2;
                        var cZMD = _n('v');
                        _rz(z, cZMD, 'class', 59, cOMD, oNMD, gg);
                        var h1MD = _oz(z, 60, cOMD, oNMD, gg);
                        _(cZMD, h1MD);
                        _(bUMD, cZMD);
                    }
                    bUMD.wxXCkey = 1;
                    _(tSMD, eTMD);
                    var o2MD = _n('v');
                    _rz(z, o2MD, 'class', 61, cOMD, oNMD, gg);
                    var c3MD = _oz(z, 62, cOMD, oNMD, gg);
                    _(o2MD, c3MD);
                    _(tSMD, o2MD);
                    _(aRMD, tSMD);
                    var o4MD = _n('v');
                    _rz(z, o4MD, 'class', 63, cOMD, oNMD, gg);
                    var l5MD = _oz(z, 64, cOMD, oNMD, gg);
                    _(o4MD, l5MD);
                    _(aRMD, o4MD);
                    _(oPMD, aRMD);
                    return oPMD;
                };
                cLMD.wxXCkey = 2;
                _2z(z, 49, hMMD, e, s, gg, cLMD, 'item', 'index', 'index');
                _(x5LD, fKMD);
            }
            x5LD.wxXCkey = 1;
            x5LD.wxXCkey = 3;
            x5LD.wxXCkey = 3;
            _(eNLD, o4LD);
            bOLD.wxXCkey = 1;
            _(oDLD, eNLD);
            _(oBLD, oDLD);
            var a6MD = _n('t');
            _(oBLD, a6MD);
            _(r, oBLD);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx8_XC_15';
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
    $gwx8_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/dd.wxml'] = [$gwx8_XC_15, './packageCenter/$/dd.wxml'];
} else {
    __wxAppCode__['packageCenter/$/dd.wxml'] = $gwx8_XC_15('./packageCenter/$/dd.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/redPacketDetail/redPacketDetail.wxml'] = [$gwx8_XC_15, './packageCenter/pages/redPacketDetail/redPacketDetail.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/redPacketDetail/redPacketDetail.wxml'] = $gwx8_XC_15('./packageCenter/pages/redPacketDetail/redPacketDetail.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/$/dd.wxss'] = setCssToHead([], undefined, {
        path: './packageCenter/$/dd.wxss'
    });
    __wxAppCode__['packageCenter/pages/redPacketDetail/redPacketDetail.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'br1{background:#fff}\n.',
            [1],
            'br1 .',
            [1],
            'tab-wrap{align-items:center;display:flex;width:100%}\n.',
            [1],
            'br1 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{align-items:center;display:flex;justify-content:center;width:50%}\n.',
            [1],
            'br1 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item .',
            [1],
            'a1f{color:#58595b;font-size:',
            [0, 30],
            ';height:',
            [0, 96],
            ';line-height:',
            [0, 96],
            ';position:relative}\n.',
            [1],
            'br1 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item .',
            [1],
            'a1f.',
            [1],
            'a0l{color:var(--theme-color-green,#07c160);font-weight:700;position:relative}\n.',
            [1],
            'br1 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item .',
            [1],
            'a1f.',
            [1],
            'a0l::after{background:var(--theme-color-green,#07c160);bottom:0;content:"";height:',
            [0, 4],
            ';left:0;position:absolute;width:100%}\n.',
            [1],
            'br1 .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item .',
            [1],
            'a1f .',
            [1],
            'ddb{background:#fa5151;border-radius:50%;height:',
            [0, 16],
            ';position:absolute;right:',
            [0, -8],
            ';top:',
            [0, 22],
            ';width:',
            [0, 16],
            '}\n.',
            [1],
            'br1 .',
            [1],
            'ddc{align-items:center;background:#fff9e4;color:#ff6722;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 70],
            ';justify-content:space-between;padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'br1 .',
            [1],
            'ddc .',
            [1],
            'ahu{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 26],
            ';line-height:1;padding:',
            [0, 12],
            ' ',
            [0, 16],
            '}\n.',
            [1],
            'br1 .',
            [1],
            'ddd{border-top:1px solid rgba(0,0,0,.03);height:',
            [0, 96],
            ';justify-content:space-between;padding:',
            [0, 20],
            ' ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'br1 .',
            [1],
            'ddd,.',
            [1],
            'br1 .',
            [1],
            'ddd .',
            [1],
            'dde{align-items:center;display:flex}\n.',
            [1],
            'br1 .',
            [1],
            'ddd .',
            [1],
            'dde{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#9c9c9c;font-size:',
            [0, 26],
            ';height:',
            [0, 58],
            ';justify-content:center;width:',
            [0, 218],
            '}\n.',
            [1],
            'br1 .',
            [1],
            'ddd .',
            [1],
            'dde.',
            [1],
            'ddf{background:rgba(7,193,96,.12);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'br1 .',
            [1],
            'ddg{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:',
            [0, 30],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'br1 .',
            [1],
            'ddg .',
            [1],
            'ddh{color:#151516;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'br1 .',
            [1],
            'ddg .',
            [1],
            'ddi{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'br1 .',
            [1],
            'ddg .',
            [1],
            'ddj{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700;line-height:1.2}\n.',
            [1],
            'br1 .',
            [1],
            'ddk{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'br1 .',
            [1],
            'ddk.',
            [1],
            'crr{color:#9c9c9c!important}\n.',
            [1],
            'br1 .',
            [1],
            'ddk .',
            [1],
            'ddl{align-items:center;display:flex;font-size:',
            [0, 36],
            ';line-height:1}\n.',
            [1],
            'br1 .',
            [1],
            'ddk .',
            [1],
            'ddl wx-text{font-family:ktt-number}\n.',
            [1],
            'br1 .',
            [1],
            'ddk .',
            [1],
            'ddl .',
            [1],
            'abm{background:#fa5151;border-radius:',
            [0, 16],
            ' ',
            [0, 16],
            ' ',
            [0, 16],
            ' 0;color:#fff;font-size:',
            [0, 20],
            ';line-height:1;margin-left:',
            [0, 8],
            ';padding:',
            [0, 6],
            ' ',
            [0, 8],
            '}\n.',
            [1],
            'br1 .',
            [1],
            'ddk .',
            [1],
            'ddl .',
            [1],
            'abm.',
            [1],
            'ddm{background:rgba(0,0,0,.05);color:#9c9c9c}\n.',
            [1],
            'br1 .',
            [1],
            'ddk .',
            [1],
            'ddn{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'br1 .',
            [1],
            'ddk .',
            [1],
            'ddo{color:#58595b;font-size:',
            [0, 24],
            ';line-height:1}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/redPacketDetail/redPacketDetail.wxss:1:1971)',
        {
            path: './packageCenter/pages/redPacketDetail/redPacketDetail.wxss'
        }
    );
}
