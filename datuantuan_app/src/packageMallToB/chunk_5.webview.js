$gwx16_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_8 || [];
        function gz$gwx16_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '帮卖分销设置']);
                Z([3, 'a6o']);
                Z([3, 'lj']);
                Z([3, 't']);
                Z([3, '帮卖分销']);
                Z([3, 'a_-']);
                Z([3, '开启后，可设置店铺商品为可帮卖商品、设置佣金，让更多人帮你卖货；也可帮卖他人的商品，丰富货品，赚取佣金。']);
                Z([3, 'handleDistributionChange']);
                Z([3, 'NZ']);
                Z([[7], [3, 'distributionOn']]);
                Z([3, 'deu']);
                Z([3, '#07C160']);
                Z([3, 'switch']);
                Z(z[10]);
                Z([3, 'fec']);
                Z([3, 'e_8']);
                Z(z[4]);
                Z([3, '佣金说明']);
                Z(z[6]);
                Z([3, '*交易服务费由供货团长支付']);
                Z([3, 'fed']);
                Z(z[4]);
                Z([3, '佣金类型：固定佣金']);
                Z(z[6]);
                Z([
                    3,
                    '\u4F60\u8BBE\u7F6E\u5546\u54C1\u552E\u4EF7\u548C\u4F63\u91D1\u6BD4\u4F8B\u540E\uFF0C\u5E2E\u5356\u56E2\u957F\u5356\u51FA\u4F60\u7684\u6536\u76CA=\u552E\u4EF7-\u4F63\u91D1\uFF0C\u5E2E\u5356\u56E2\u957F\u83B7\u5F97\u76F8\u5E94\u4F63\u91D1\u3002'
                ]);
                Z(z[21]);
                Z(z[4]);
                Z([3, '佣金发放方式：实时结款']);
                Z(z[6]);
                Z([3, '帮卖团长每每卖出1单，就能立即获得1笔帮卖佣金。']);
                Z(z[21]);
                Z(z[4]);
                Z([3, '设置佣金比例']);
                Z(z[6]);
                Z([3, '编辑商品时，可设置佣金比例；批量管理多个商品时，可批量设置佣金比例。']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'activityNo']],
                        [[7], [3, 'distributionOn']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'noRequest']]
                    ]
                ]);
                Z([3, 'ha']);
                Z([3, 'cy6']);
                Z([3, 'handleShareBtnClick']);
                Z([3, 'lf']);
                Z([3, '邀请帮卖']);
                Z([[7], [3, 'showConfirmForShutdown']]);
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '确定']);
                Z([3, 'fd1']);
                Z([3, '确定关闭帮卖分销吗？']);
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[7], [3, 'helpSellGoodsCount']],
                        [1, 0]
                    ],
                    [
                        [2, '>'],
                        [[7], [3, 'supplyGoodsCount']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'dd']);
                Z([
                    [2, '>'],
                    [[7], [3, 'helpSellGoodsCount']],
                    [1, 0]
                ]);
                Z([3, 'fee']);
                Z([a, [3, '帮卖商品'], [[7], [3, 'helpSellGoodsCount']], [3, '个，关闭后将下架商品']]);
                Z([
                    [2, '>'],
                    [[7], [3, 'supplyGoodsCount']],
                    [1, 0]
                ]);
                Z(z[52]);
                Z([a, [3, '被帮卖商品'], [[7], [3, 'supplyGoodsCount']], [3, '个，关闭后将不支持帮卖']]);
                Z([3, 'hideSharePanel']);
                Z([1, false]);
                Z([[6], [[7], [3, '$shareInfoPosterMap']], [[6], [[7], [3, '$shareConfig']], [3, 'type']]]);
                Z([[7], [3, 'sharePanelShown']]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_8 = true;
        var x = ['./packageMallToB/pages/distributionSetting/distributionSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_8_1();
            var t7P = _n('r');
            _rz(z, t7P, 'style', 0, e, s, gg);
            var oBQ = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(t7P, oBQ);
            var fCQ = _n('v');
            _rz(z, fCQ, 'class', 2, e, s, gg);
            var cDQ = _n('v');
            _rz(z, cDQ, 'class', 3, e, s, gg);
            var hEQ = _n('v');
            _rz(z, hEQ, 'class', 4, e, s, gg);
            var oFQ = _oz(z, 5, e, s, gg);
            _(hEQ, oFQ);
            _(cDQ, hEQ);
            var cGQ = _n('v');
            _rz(z, cGQ, 'class', 6, e, s, gg);
            var oHQ = _oz(z, 7, e, s, gg);
            _(cGQ, oHQ);
            _(cDQ, cGQ);
            _(fCQ, cDQ);
            var lIQ = _mz(z, 'switch', ['disabled', -1, 'bindchange', 8, 'bindtap', 1, 'checked', 2, 'class', 3, 'color', 4, 'type', 5], [], e, s, gg);
            _(fCQ, lIQ);
            _(t7P, fCQ);
            var e8P = _v();
            _(t7P, e8P);
            if (_oz(z, 14, e, s, gg)) {
                e8P.wxVkey = 1;
                var aJQ = _n('v');
                _rz(z, aJQ, 'class', 15, e, s, gg);
                var tKQ = _n('v');
                _rz(z, tKQ, 'class', 16, e, s, gg);
                var eLQ = _n('v');
                _rz(z, eLQ, 'class', 17, e, s, gg);
                var bMQ = _oz(z, 18, e, s, gg);
                _(eLQ, bMQ);
                _(tKQ, eLQ);
                var oNQ = _n('v');
                _rz(z, oNQ, 'class', 19, e, s, gg);
                var xOQ = _oz(z, 20, e, s, gg);
                _(oNQ, xOQ);
                _(tKQ, oNQ);
                _(aJQ, tKQ);
                var oPQ = _n('v');
                _rz(z, oPQ, 'class', 21, e, s, gg);
                var fQQ = _n('v');
                _rz(z, fQQ, 'class', 22, e, s, gg);
                var cRQ = _oz(z, 23, e, s, gg);
                _(fQQ, cRQ);
                _(oPQ, fQQ);
                var hSQ = _n('v');
                _rz(z, hSQ, 'class', 24, e, s, gg);
                var oTQ = _oz(z, 25, e, s, gg);
                _(hSQ, oTQ);
                _(oPQ, hSQ);
                _(aJQ, oPQ);
                var cUQ = _n('v');
                _rz(z, cUQ, 'class', 26, e, s, gg);
                var oVQ = _n('v');
                _rz(z, oVQ, 'class', 27, e, s, gg);
                var lWQ = _oz(z, 28, e, s, gg);
                _(oVQ, lWQ);
                _(cUQ, oVQ);
                var aXQ = _n('v');
                _rz(z, aXQ, 'class', 29, e, s, gg);
                var tYQ = _oz(z, 30, e, s, gg);
                _(aXQ, tYQ);
                _(cUQ, aXQ);
                _(aJQ, cUQ);
                var eZQ = _n('v');
                _rz(z, eZQ, 'class', 31, e, s, gg);
                var b1Q = _n('v');
                _rz(z, b1Q, 'class', 32, e, s, gg);
                var o2Q = _oz(z, 33, e, s, gg);
                _(b1Q, o2Q);
                _(eZQ, b1Q);
                var x3Q = _n('v');
                _rz(z, x3Q, 'class', 34, e, s, gg);
                var o4Q = _oz(z, 35, e, s, gg);
                _(x3Q, o4Q);
                _(eZQ, x3Q);
                _(aJQ, eZQ);
                _(e8P, aJQ);
            }
            var b9P = _v();
            _(t7P, b9P);
            if (_oz(z, 36, e, s, gg)) {
                b9P.wxVkey = 1;
                var f5Q = _n('v');
                _rz(z, f5Q, 'class', 37, e, s, gg);
                var c6Q = _n('v');
                _rz(z, c6Q, 'class', 38, e, s, gg);
                var h7Q = _mz(z, 'v', ['bindtap', 39, 'class', 1], [], e, s, gg);
                var o8Q = _oz(z, 41, e, s, gg);
                _(h7Q, o8Q);
                _(c6Q, h7Q);
                _(f5Q, c6Q);
                var c9Q = _n('t');
                _(f5Q, c9Q);
                _(b9P, f5Q);
            }
            var o0P = _v();
            _(t7P, o0P);
            if (_oz(z, 42, e, s, gg)) {
                o0P.wxVkey = 1;
                var o0Q = _mz(z, 'i', ['overHeader', -1, 'bind:cancel', 43, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4, 'title', 5], [], e, s, gg);
                var lAR = _v();
                _(o0Q, lAR);
                if (_oz(z, 49, e, s, gg)) {
                    lAR.wxVkey = 1;
                    var aBR = _n('v');
                    _rz(z, aBR, 'class', 50, e, s, gg);
                    var tCR = _v();
                    _(aBR, tCR);
                    if (_oz(z, 51, e, s, gg)) {
                        tCR.wxVkey = 1;
                        var bER = _n('v');
                        _rz(z, bER, 'class', 52, e, s, gg);
                        var oFR = _oz(z, 53, e, s, gg);
                        _(bER, oFR);
                        _(tCR, bER);
                    }
                    var eDR = _v();
                    _(aBR, eDR);
                    if (_oz(z, 54, e, s, gg)) {
                        eDR.wxVkey = 1;
                        var xGR = _n('v');
                        _rz(z, xGR, 'class', 55, e, s, gg);
                        var oHR = _oz(z, 56, e, s, gg);
                        _(xGR, oHR);
                        _(eDR, xGR);
                    }
                    tCR.wxXCkey = 1;
                    eDR.wxXCkey = 1;
                    _(lAR, aBR);
                }
                lAR.wxXCkey = 1;
                _(o0P, o0Q);
            }
            var fIR = _mz(z, 'eu', ['bindclose', 57, 'preLoad', 1, 'shareParams', 2, 'show', 3], [], e, s, gg);
            _(t7P, fIR);
            var cJR = _n('an');
            _rz(z, cJR, 'id', 61, e, s, gg);
            _(t7P, cJR);
            var xAQ = _v();
            _(t7P, xAQ);
            if (_oz(z, 62, e, s, gg)) {
                xAQ.wxVkey = 1;
                var hKR = _mz(z, 'a1', ['bind:close', 63, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(xAQ, hKR);
            }
            e8P.wxXCkey = 1;
            b9P.wxXCkey = 1;
            b9P.wxXCkey = 3;
            o0P.wxXCkey = 1;
            o0P.wxXCkey = 3;
            xAQ.wxXCkey = 1;
            xAQ.wxXCkey = 3;
            _(r, t7P);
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
                g = '$gwx16_XC_8';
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
    $gwx16_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/distributionSetting/distributionSetting.wxml'] = [$gwx16_XC_8, './packageMallToB/pages/distributionSetting/distributionSetting.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/distributionSetting/distributionSetting.wxml'] = $gwx16_XC_8('./packageMallToB/pages/distributionSetting/distributionSetting.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageMallToB/pages/distributionSetting/distributionSetting.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a6o{align-items:center;background:#fff;color:#58595b;display:flex;justify-content:space-between;padding:',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'a6o:not(:last-child){border-bottom:',
            [0, 2],
            ' solid rgba(0,0,0,.03)}\n.',
            [1],
            'a6o .',
            [1],
            'lj{align-items:flex-start;display:flex;flex-direction:column;margin-right:',
            [0, 52],
            '}\n.',
            [1],
            'a6o .',
            [1],
            'lj .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:500;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'a6o .',
            [1],
            'lj .',
            [1],
            'a_-{color:#9c9c9c;font-size:',
            [0, 26],
            ';font-weight:400;line-height:',
            [0, 36],
            ';margin-top:',
            [0, 16],
            ';text-align:justify}\n.',
            [1],
            'fec{background:#fff;display:flex;flex-direction:column;margin-top:',
            [0, 24],
            ';width:100vw}\n.',
            [1],
            'fec .',
            [1],
            'e_8{align-items:center;box-shadow:inset 0 ',
            [0, -2],
            ' 0 0 rgba(0,0,0,.03);display:flex;flex-direction:row;justify-content:space-between;padding:',
            [0, 32],
            '}\n.',
            [1],
            'fec .',
            [1],
            'e_8 .',
            [1],
            'a_-{color:#9c9c9c;font-size:',
            [0, 26],
            ';font-weight:400;line-height:',
            [0, 36],
            ';text-align:right}\n.',
            [1],
            'fed{align-items:flex-start;display:flex;flex-direction:column;margin:0 ',
            [0, 32],
            ';padding:',
            [0, 32],
            ' 0}\n.',
            [1],
            'fed:not(:last-child){box-shadow:inset 0 ',
            [0, -2],
            ' 0 0 rgba(0,0,0,.06)}\n.',
            [1],
            'fed .',
            [1],
            'a_-{color:#9c9c9c;font-size:',
            [0, 26],
            ';font-weight:400;line-height:',
            [0, 36],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:500;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'dd{align-items:center;display:flex;flex-direction:column}\n.',
            [1],
            'dd .',
            [1],
            'fee{color:#58595b;font-size:',
            [0, 30],
            ';font-weight:400;line-height:',
            [0, 42],
            ';text-align:center}\n.',
            [1],
            'fd1{padding:',
            [0, 48],
            ' 0 ',
            [0, 60],
            '!important}\n.',
            [1],
            'ha{border-top:1px solid #f5f5f5;bottom:0;left:0;position:fixed;z-index:11}\n.',
            [1],
            'ha,.',
            [1],
            'ha .',
            [1],
            'cy6{background-color:#fff;width:100%}\n.',
            [1],
            'ha .',
            [1],
            'cy6{height:',
            [0, 134],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'ha .',
            [1],
            'cy6,.',
            [1],
            'ha .',
            [1],
            'cy6 .',
            [1],
            'lf{align-items:center;display:flex}\n.',
            [1],
            'ha .',
            [1],
            'cy6 .',
            [1],
            'lf{background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';font-weight:400;height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 34],
            ';text-align:center;width:',
            [0, 702],
            '}\n'
        ],
        undefined,
        {
            path: './packageMallToB/pages/distributionSetting/distributionSetting.wxss'
        }
    );
}
