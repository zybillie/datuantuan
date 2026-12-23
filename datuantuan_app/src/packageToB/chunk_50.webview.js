$gwx7_XC_60 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_60 || [];
        function gz$gwx7_XC_60_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_60_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_60_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_60_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [3, '选择'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isTopicActivity']],
                        [1, '专题团'],
                        [1, '团购']
                    ]
                ]);
                Z([3, 'b51']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx;']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isTopicActivity']]
                ]);
                Z([3, 'handleSearchActivity']);
                Z([3, 'bys']);
                Z([3, '搜索团购标题']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchKeyword']]);
                Z([[7], [3, 'isHelpSellAct']]);
                Z([3, 'tab-wrap']);
                Z([[7], [3, 'tabList']]);
                Z([3, 'index']);
                Z([3, 'changeTabType']);
                Z([
                    a,
                    [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'value']],
                            [[7], [3, 'tabKey']]
                        ],
                        [1, 'a0l'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'value']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([[6], [[7], [3, 'activityFeeds']], [3, 'length']]);
                Z([3, 'loadFeeds']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '没有更多了~']);
                Z([1, 500]);
                Z([3, 'bah']);
                Z([[7], [3, 'activityFeeds']]);
                Z(z[13]);
                Z([3, 'handleSelectActivity']);
                Z([
                    a,
                    [3, 'tr '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isTopicActivity']],
                        [1, 'gk8'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[6], [[7], [3, 'item']], [3, 'imageUrlList']],
                            [
                                [2, '>'],
                                [[6], [[6], [[7], [3, 'item']], [3, 'imageUrlList']], [3, 'length']],
                                [1, 0]
                            ]
                        ],
                        [1, 'gk9'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([
                    a,
                    [3, 'r8 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isDisabled']],
                        [1, 'b'],
                        [
                            [2, '?:'],
                            [[6], [[7], [3, 'item']], [3, 'isActive']],
                            [1, 'lz'],
                            [1, '']
                        ]
                    ]
                ]);
                Z([[7], [3, 'isTopicActivity']]);
                Z([3, 'navToTopic']);
                Z([3, 'cml']);
                Z(z[29]);
                Z([[7], [3, 'item']]);
                Z([3, 'small']);
                Z(z[33]);
                Z([3, 'cln']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'activityTitle']]]);
                Z([3, 'gk7']);
                Z([3, 'ep']);
                Z([3, 'eo']);
                Z([3, '¥']);
                Z([3, 'g5']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'fmtPrice']]]);
                Z([3, 'a6l']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'createTime']]]);
                Z([3, 'clo']);
                Z([3, 'picIndex']);
                Z([3, 'picItem']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsPicList']]);
                Z(z[49]);
                Z([3, 'a0i']);
                Z([3, 'aco']);
                Z([[6], [[7], [3, 'picItem']], [3, 'picUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'picItem']], [3, 'type']],
                        [[6], [[7], [3, 'FEEDS_IMG_DISPLAY_TYPE']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'picItem']], [3, 'picUrl']]
                ]);
                Z([3, 'ea']);
                Z([[7], [3, 'ICON_PLAY']]);
                Z([3, 'clp']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'activityStatus']],
                        [[6], [[7], [3, 'ACTIVITY_STATUS']], [3, 'DOING']]
                    ],
                    [1, 'cmm'],
                    [1, '']
                ]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'ACTIVITY_STATUS_MAP']], [[6], [[7], [3, 'item']], [3, 'activityStatus']]],
                        [1, '']
                    ]
                ]);
                Z([3, 'tt']);
                Z(z[9]);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isTopicActivity']],
                    [1, '暂无专题团'],
                    [1, '暂无团购']
                ]);
                Z([3, 'goods']);
                Z(z[18]);
                Z([3, '164']);
                Z(z[18]);
                Z([3, 'ha']);
                Z([[7], [3, 'showOneOnlyHint']]);
                Z([3, 'm2']);
                Z([3, '最多可选一个团购']);
                Z([3, 'cl5']);
                Z([3, 'handleConfirm']);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [[7], [3, 'activeCount']],
                        [[7], [3, 'canCancel']]
                    ],
                    [1, ''],
                    [1, 'b']
                ]);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_60_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_60_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_60 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_60 = true;
        var x = ['./packageToB/pages/crmSelectActivity/crmSelectActivity.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_60_1();
            var e61F = _n('r');
            _rz(z, e61F, 'style', 0, e, s, gg);
            var o01F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(e61F, o01F);
            var fA2F = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var cB2F = _v();
            _(fA2F, cB2F);
            if (_oz(z, 4, e, s, gg)) {
                cB2F.wxVkey = 1;
                var oD2F = _mz(z, 'eg', ['bindonSearch', 5, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
                _(cB2F, oD2F);
            }
            var hC2F = _v();
            _(fA2F, hC2F);
            if (_oz(z, 10, e, s, gg)) {
                hC2F.wxVkey = 1;
                var cE2F = _n('v');
                _rz(z, cE2F, 'class', 11, e, s, gg);
                var oF2F = _v();
                _(cE2F, oF2F);
                var lG2F = function (tI2F, aH2F, eJ2F, gg) {
                    var oL2F = _mz(z, 'v', ['bindtap', 14, 'class', 1, 'data-key', 2], [], tI2F, aH2F, gg);
                    var xM2F = _oz(z, 17, tI2F, aH2F, gg);
                    _(oL2F, xM2F);
                    _(eJ2F, oL2F);
                    return eJ2F;
                };
                oF2F.wxXCkey = 2;
                _2z(z, 12, lG2F, e, s, gg, oF2F, 'item', 'index', 'index');
                _(hC2F, cE2F);
            }
            cB2F.wxXCkey = 1;
            cB2F.wxXCkey = 3;
            hC2F.wxXCkey = 1;
            _(e61F, fA2F);
            var b71F = _v();
            _(e61F, b71F);
            if (_oz(z, 18, e, s, gg)) {
                b71F.wxVkey = 1;
                var oN2F = _mz(z, 's', ['bindloadMore', 19, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var fO2F = _n('v');
                _rz(z, fO2F, 'class', 24, e, s, gg);
                var cP2F = _v();
                _(fO2F, cP2F);
                var hQ2F = function (cS2F, oR2F, oT2F, gg) {
                    var aV2F = _mz(z, 'v', ['bindtap', 27, 'class', 1, 'data-index', 2], [], cS2F, oR2F, gg);
                    var eX2F = _n('v');
                    _rz(z, eX2F, 'class', 30, cS2F, oR2F, gg);
                    _(aV2F, eX2F);
                    var tW2F = _v();
                    _(aV2F, tW2F);
                    if (_oz(z, 31, cS2F, oR2F, gg)) {
                        tW2F.wxVkey = 1;
                        var bY2F = _mz(z, 'v', ['catchtap', 32, 'class', 1, 'data-index', 2], [], cS2F, oR2F, gg);
                        var oZ2F = _mz(z, 'ny', ['item', 35, 'size', 1], [], cS2F, oR2F, gg);
                        _(bY2F, oZ2F);
                        _(tW2F, bY2F);
                    } else {
                        tW2F.wxVkey = 2;
                        var x12F = _n('v');
                        _rz(z, x12F, 'class', 37, cS2F, oR2F, gg);
                        var o22F = _n('v');
                        _rz(z, o22F, 'class', 38, cS2F, oR2F, gg);
                        var f32F = _oz(z, 39, cS2F, oR2F, gg);
                        _(o22F, f32F);
                        _(x12F, o22F);
                        var c42F = _n('v');
                        _rz(z, c42F, 'class', 40, cS2F, oR2F, gg);
                        var h52F = _n('v');
                        _rz(z, h52F, 'class', 41, cS2F, oR2F, gg);
                        var o62F = _n('text');
                        _rz(z, o62F, 'class', 42, cS2F, oR2F, gg);
                        var c72F = _oz(z, 43, cS2F, oR2F, gg);
                        _(o62F, c72F);
                        _(h52F, o62F);
                        var o82F = _n('text');
                        _rz(z, o82F, 'class', 44, cS2F, oR2F, gg);
                        var l92F = _oz(z, 45, cS2F, oR2F, gg);
                        _(o82F, l92F);
                        _(h52F, o82F);
                        _(c42F, h52F);
                        var a02F = _n('v');
                        _rz(z, a02F, 'class', 46, cS2F, oR2F, gg);
                        var tA3F = _oz(z, 47, cS2F, oR2F, gg);
                        _(a02F, tA3F);
                        _(c42F, a02F);
                        _(x12F, c42F);
                        var eB3F = _n('v');
                        _rz(z, eB3F, 'class', 48, cS2F, oR2F, gg);
                        var bC3F = _v();
                        _(eB3F, bC3F);
                        var oD3F = function (oF3F, xE3F, fG3F, gg) {
                            var hI3F = _n('v');
                            _rz(z, hI3F, 'class', 53, oF3F, xE3F, gg);
                            var cK3F = _mz(z, 'g', ['externalClass', 54, 'src', 1], [], oF3F, xE3F, gg);
                            _(hI3F, cK3F);
                            var oJ3F = _v();
                            _(hI3F, oJ3F);
                            if (_oz(z, 56, oF3F, xE3F, gg)) {
                                oJ3F.wxVkey = 1;
                                var oL3F = _mz(z, 'g', ['externalClass', 57, 'src', 1], [], oF3F, xE3F, gg);
                                _(oJ3F, oL3F);
                            }
                            oJ3F.wxXCkey = 1;
                            oJ3F.wxXCkey = 3;
                            _(fG3F, hI3F);
                            return fG3F;
                        };
                        bC3F.wxXCkey = 4;
                        _2z(z, 51, oD3F, cS2F, oR2F, gg, bC3F, 'picItem', 'picIndex', 'picIndex');
                        _(x12F, eB3F);
                        var lM3F = _n('v');
                        _rz(z, lM3F, 'class', 59, cS2F, oR2F, gg);
                        var aN3F = _n('v');
                        _rz(z, aN3F, 'class', 60, cS2F, oR2F, gg);
                        var tO3F = _oz(z, 61, cS2F, oR2F, gg);
                        _(aN3F, tO3F);
                        _(lM3F, aN3F);
                        _(x12F, lM3F);
                        _(tW2F, x12F);
                    }
                    tW2F.wxXCkey = 1;
                    tW2F.wxXCkey = 3;
                    tW2F.wxXCkey = 3;
                    _(oT2F, aV2F);
                    return oT2F;
                };
                cP2F.wxXCkey = 4;
                _2z(z, 25, hQ2F, e, s, gg, cP2F, 'item', 'index', 'index');
                _(oN2F, fO2F);
                _(b71F, oN2F);
            } else {
                b71F.wxVkey = 2;
                var eP3F = _n('v');
                _rz(z, eP3F, 'class', 62, e, s, gg);
                var bQ3F = _v();
                _(eP3F, bQ3F);
                if (_oz(z, 63, e, s, gg)) {
                    bQ3F.wxVkey = 1;
                    var oR3F = _mz(z, 'bw', ['hintText', 64, 'type', 1], [], e, s, gg);
                    _(bQ3F, oR3F);
                } else {
                    bQ3F.wxVkey = 2;
                    var xS3F = _mz(z, 'bw', ['hintText', 66, 'type', 1], [], e, s, gg);
                    _(bQ3F, xS3F);
                }
                bQ3F.wxXCkey = 1;
                bQ3F.wxXCkey = 3;
                bQ3F.wxXCkey = 3;
                _(b71F, eP3F);
            }
            var o81F = _v();
            _(e61F, o81F);
            if (_oz(z, 68, e, s, gg)) {
                o81F.wxVkey = 1;
                var oT3F = _n('t');
                _rz(z, oT3F, 'deltaHeight', 69, e, s, gg);
                _(o81F, oT3F);
            }
            var x91F = _v();
            _(e61F, x91F);
            if (_oz(z, 70, e, s, gg)) {
                x91F.wxVkey = 1;
                var fU3F = _n('v');
                _rz(z, fU3F, 'class', 71, e, s, gg);
                var cV3F = _v();
                _(fU3F, cV3F);
                if (_oz(z, 72, e, s, gg)) {
                    cV3F.wxVkey = 1;
                    var hW3F = _n('v');
                    _rz(z, hW3F, 'class', 73, e, s, gg);
                    var oX3F = _oz(z, 74, e, s, gg);
                    _(hW3F, oX3F);
                    _(cV3F, hW3F);
                }
                var cY3F = _n('v');
                _rz(z, cY3F, 'class', 75, e, s, gg);
                var oZ3F = _mz(z, 'button', ['bindtap', 76, 'class', 1], [], e, s, gg);
                var l13F = _oz(z, 78, e, s, gg);
                _(oZ3F, l13F);
                _(cY3F, oZ3F);
                _(fU3F, cY3F);
                var a23F = _n('t');
                _(fU3F, a23F);
                cV3F.wxXCkey = 1;
                _(x91F, fU3F);
            }
            b71F.wxXCkey = 1;
            b71F.wxXCkey = 3;
            b71F.wxXCkey = 3;
            o81F.wxXCkey = 1;
            o81F.wxXCkey = 3;
            x91F.wxXCkey = 1;
            x91F.wxXCkey = 3;
            _(r, e61F);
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
                g = '$gwx7_XC_60';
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
    $gwx7_XC_60();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/crmSelectActivity/crmSelectActivity.wxml'] = [$gwx7_XC_60, './packageToB/pages/crmSelectActivity/crmSelectActivity.wxml'];
} else {
    __wxAppCode__['packageToB/pages/crmSelectActivity/crmSelectActivity.wxml'] = $gwx7_XC_60('./packageToB/pages/crmSelectActivity/crmSelectActivity.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/crmSelectActivity/crmSelectActivity.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\nwx-button,wx-button::after{border:none}\n.',
            [1],
            'b51{position:-webkit-sticky;position:sticky;z-index:99}\n.',
            [1],
            'b51,.',
            [1],
            'tab-wrap{background:#fff}\n.',
            [1],
            'tab-wrap{border-bottom:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:',
            [0, 18],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;width:',
            [0, 218],
            '}\n.',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'a0l{background:rgba(7,193,96,.12);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'bah{background-color:#fff}\n.',
            [1],
            'bah .',
            [1],
            'tr{align-items:center;display:flex;overflow:hidden;padding:',
            [0, 32],
            '}\n.',
            [1],
            'bah .',
            [1],
            'tr:not(:first-child){border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'r8{flex:none;position:relative}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'r8::after{box-sizing:initial;content:"";display:block;height:100%;left:50%;padding:',
            [0, 20],
            ';position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'r8{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4a4f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'r8.',
            [1],
            'b,.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'r8.',
            [1],
            'lz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4df6.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'r8.',
            [1],
            'b{opacity:.3}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml{flex-grow:1;margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'cln{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 48],
            ';line-height:1.5;margin:',
            [0, -12],
            ' 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 626],
            '}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'gk7{align-items:center;display:flex;justify-content:space-between;line-height:1;padding:',
            [0, 16],
            ' 0}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'ep{color:#ff6722;font-family:ktt-number}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'ep .',
            [1],
            'eo{font-weight:',
            [0, 28],
            '}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'ep .',
            [1],
            'g5{font-size:',
            [0, 40],
            ';line-height:',
            [0, 32],
            '}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'a6l{color:#9c9c9c;font-size:',
            [0, 26],
            '}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'clo{align-items:center;display:flex}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'a0i{height:',
            [0, 200],
            ';width:',
            [0, 200],
            '}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'a0i:not(:first-child){margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'a0i{border-radius:',
            [0, 8],
            ';overflow:hidden;position:relative}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'a0i::after{background:rgba(0,0,0,.03);content:"";height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'a0i .',
            [1],
            'aco{display:block;height:100%;width:100%}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'a0i .',
            [1],
            'ea{height:',
            [0, 62],
            ';left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:',
            [0, 62],
            '}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'clp{align-items:center;display:flex;font-size:',
            [0, 26],
            ';justify-content:space-between;line-height:1;padding-top:',
            [0, 28],
            ';width:100%}\n.',
            [1],
            'bah .',
            [1],
            'tr .',
            [1],
            'cml .',
            [1],
            'clp .',
            [1],
            'cmm{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'bah .',
            [1],
            'tr.',
            [1],
            'gk8{position:relative}\n.',
            [1],
            'bah .',
            [1],
            'tr.',
            [1],
            'gk8:not(:first-child){border-top:none}\n.',
            [1],
            'bah .',
            [1],
            'tr.',
            [1],
            'gk8:not(:first-child):after{background-color:rgba(0,0,0,.03);content:"";height:1px;left:',
            [0, 92],
            ';position:absolute;right:0;top:0}\n.',
            [1],
            'bah .',
            [1],
            'tr.',
            [1],
            'gk8.',
            [1],
            'gk9{align-items:flex-start}\n.',
            [1],
            'bah .',
            [1],
            'tr.',
            [1],
            'gk8.',
            [1],
            'gk9 .',
            [1],
            'r8{margin-top:',
            [0, 124],
            '}\n.',
            [1],
            'ha .',
            [1],
            'm2{background:#fff9e4;color:#58595b;font-size:',
            [0, 26],
            ';height:',
            [0, 70],
            ';line-height:',
            [0, 34],
            ';padding:',
            [0, 18],
            ';text-align:center}\n.',
            [1],
            'ha{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;position:fixed;right:0}\n.',
            [1],
            'ha .',
            [1],
            'cl5{padding:',
            [0, 24],
            '}\n.',
            [1],
            'ha .',
            [1],
            'cl5 wx-button{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            '}\n.',
            [1],
            'ha .',
            [1],
            'cl5 .',
            [1],
            'b{opacity:.3}\n.',
            [1],
            'bys{border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 16],
            ' ',
            [0, 32],
            '!important}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/crmSelectActivity/crmSelectActivity.wxss:1:3256)',
        {
            path: './packageToB/pages/crmSelectActivity/crmSelectActivity.wxss'
        }
    );
}
