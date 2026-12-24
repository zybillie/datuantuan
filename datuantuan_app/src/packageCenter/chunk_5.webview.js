$gwx8_XC_55 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_55 || [];
        function gz$gwx8_XC_55_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_55_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_55_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_55_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'u-']);
                Z([3, 'va']);
                Z([3, 'wx/0949']);
                Z([3, '团购链接 ']);
                Z([3, 'n1']);
                Z([3, 'vb']);
                Z([3, 'vc']);
                Z([[7], [3, 'shortLinkList']]);
                Z([3, 'index']);
                Z([3, 'vd']);
                Z([3, 'link-name']);
                Z([
                    a,
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ],
                    [3, '、'],
                    [[6], [[7], [3, 'item']], [3, 'pageTitle']]
                ]);
                Z([3, 've']);
                Z([3, '点击下单']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'shortLink']]]);
                Z([3, 'vf']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showLinkMask']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'shortLinkList']], [3, 'length']],
                        [1, 3]
                    ]
                ]);
                Z([3, 'vg']);
                Z([3, 'copyLink']);
                Z([3, 'ga']);
                Z([3, '立即复制']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_55_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_55_1;
        }
        function gz$gwx8_XC_55_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_55_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_55_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_55_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '批量生成团购链接']);
                Z([3, 'search-view-container']);
                Z([
                    a,
                    [3, 'top: '],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']],
                        [1, 1]
                    ],
                    [3, 'rpx']
                ]);
                Z([3, 't7']);
                Z([3, 'background-color: rgba(0,0,0,0.03);']);
                Z([3, 'handleSearch']);
                Z([3, 'cp3']);
                Z([3, '搜索']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'b3']);
                Z([3, 'a-4']);
                Z([3, 'byv']);
                Z([a, [[7], [3, 'categoryName']]]);
                Z([3, 'byw']);
                Z([[7], [3, 'groupFeedsFixedFilterVisible']]);
                Z([3, 'cy3']);
                Z([[7], [3, 'openedActivityTabsConfigs']]);
                Z([3, 'index']);
                Z([3, 'handleSwitchOpenedActivityTabs']);
                Z([
                    a,
                    [3, 'cy4 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isActive']],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'releaseList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'bah']);
                Z([3, 'loadActivityData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'releaseList']]);
                Z([3, 'collectionActivityNo']);
                Z([3, 'handleSelectActivity']);
                Z([3, 'ack']);
                Z([[6], [[7], [3, 'item']], [3, 'collectionActivityNo']]);
                Z([[7], [3, 'item']]);
                Z(z[35]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'selectedActivityNoMap']], [[6], [[7], [3, 'item']], [3, 'collectionActivityNo']]]);
                Z(z[36]);
                Z([[7], [3, 'viewGroupbalance']]);
                Z([[7], [3, 'viewSupplyInfo']]);
                Z([3, '138']);
                Z([3, 'cy5']);
                Z([3, 'cy6']);
                Z([3, 'BW']);
                Z([3, 'aru']);
                Z([[7], [3, 'isBatchSelect']]);
                Z([3, 'cy7']);
                Z([3, 'BT']);
                Z([3, 'cy8']);
                Z([a, [3, '选中前'], [[7], [3, 'batchNum']], [3, '条']]);
                Z([3, 'cy9']);
                Z([3, 'BX']);
                Z([
                    a,
                    [3, 'lm '],
                    [
                        [2, '?:'],
                        [[7], [3, 'activityNoListCacheLength']],
                        [1, ''],
                        [1, 'b']
                    ]
                ]);
                Z([
                    a,
                    [3, '生成链接'],
                    [
                        [2, '?:'],
                        [[7], [3, 'activityNoListCacheLength']],
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [1, '(已选'],
                                [[7], [3, 'activityNoListCacheLength']]
                            ],
                            [1, ')']
                        ],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, 'tt']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, '暂无搜索结果'],
                    [1, '暂无团购']
                ]);
                Z([[7], [3, 'activityCategory']]);
                Z([[7], [3, 'activityCategoryStatList']]);
                Z(z[11]);
                Z([3, 'vY']);
                Z([[7], [3, 'showGroupCatePanel']]);
                Z(z[50]);
                Z([3, 'dbj']);
                Z([[7], [3, 'batchPanelVisible']]);
                Z([3, '请选择选中条数']);
                Z([3, 'czc']);
                Z([3, 'body']);
                Z([[7], [3, 'BATCH_LIST']]);
                Z(z[19]);
                Z([3, 'BV']);
                Z([3, 'czd']);
                Z(z[38]);
                Z([3, 'cze']);
                Z([a, z[52][1], [[7], [3, 'item']], z[52][3]]);
                Z([
                    a,
                    [3, 'r8 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'batchNum']],
                            [[7], [3, 'item']]
                        ],
                        [1, 'b4-'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'showLinkDialog']]);
                Z([[7], [3, 'batchTracking']]);
                Z([3, 'Ai']);
                Z([[7], [3, 'shortLinkList']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_55_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_55_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_55 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_55 = true;
        var x = ['./packageCenter/$/cd.wxml', './packageCenter/pages/batchPersonCenterActivity/batchPersonCenterActivity.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_55_1();
            var cJ1F = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var hK1F = _n('v');
            _rz(z, hK1F, 'class', 2, e, s, gg);
            var cM1F = _n('v');
            _rz(z, cM1F, 'class', 3, e, s, gg);
            var oN1F = _n('a');
            _rz(z, oN1F, 'src', 4, e, s, gg);
            _(cM1F, oN1F);
            var lO1F = _oz(z, 5, e, s, gg);
            _(cM1F, lO1F);
            _(hK1F, cM1F);
            var aP1F = _mz(z, 'scroll-view', ['scrollY', -1, 'bindscrolltolower', 6, 'class', 1], [], e, s, gg);
            var tQ1F = _n('v');
            _rz(z, tQ1F, 'class', 8, e, s, gg);
            var eR1F = _v();
            _(tQ1F, eR1F);
            var bS1F = function (xU1F, oT1F, oV1F, gg) {
                var cX1F = _n('v');
                _rz(z, cX1F, 'class', 11, xU1F, oT1F, gg);
                var hY1F = _n('v');
                _rz(z, hY1F, 'class', 12, xU1F, oT1F, gg);
                var oZ1F = _oz(z, 13, xU1F, oT1F, gg);
                _(hY1F, oZ1F);
                _(cX1F, hY1F);
                var c11F = _n('v');
                _rz(z, c11F, 'class', 14, xU1F, oT1F, gg);
                var o21F = _oz(z, 15, xU1F, oT1F, gg);
                _(c11F, o21F);
                var l31F = _n('text');
                var a41F = _oz(z, 16, xU1F, oT1F, gg);
                _(l31F, a41F);
                _(c11F, l31F);
                _(cX1F, c11F);
                _(oV1F, cX1F);
                return oV1F;
            };
            eR1F.wxXCkey = 2;
            _2z(z, 9, bS1F, e, s, gg, eR1F, 'item', 'index', 'index');
            _(aP1F, tQ1F);
            var t51F = _n('v');
            _rz(z, t51F, 'class', 17, e, s, gg);
            _(aP1F, t51F);
            _(hK1F, aP1F);
            var oL1F = _v();
            _(hK1F, oL1F);
            if (_oz(z, 18, e, s, gg)) {
                oL1F.wxVkey = 1;
                var e61F = _n('v');
                _rz(z, e61F, 'class', 19, e, s, gg);
                _(oL1F, e61F);
            }
            var b71F = _mz(z, 'v', ['bindtap', 20, 'class', 1], [], e, s, gg);
            var o81F = _oz(z, 22, e, s, gg);
            _(b71F, o81F);
            _(hK1F, b71F);
            oL1F.wxXCkey = 1;
            _(cJ1F, hK1F);
            _(r, cJ1F);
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
            var z = gz$gwx8_XC_55_2();
            var o01F = _n('r');
            _rz(z, o01F, 'style', 0, e, s, gg);
            var hC2F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o01F, hC2F);
            var oD2F = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var oF2F = _n('v');
            _rz(z, oF2F, 'class', 4, e, s, gg);
            var lG2F = _mz(z, 'cq', ['backStyle', 5, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
            _(oF2F, lG2F);
            var aH2F = _mz(z, 'v', ['bind:tap', 11, 'class', 1], [], e, s, gg);
            var tI2F = _n('v');
            _rz(z, tI2F, 'class', 13, e, s, gg);
            var eJ2F = _oz(z, 14, e, s, gg);
            _(tI2F, eJ2F);
            _(aH2F, tI2F);
            var bK2F = _n('v');
            _rz(z, bK2F, 'class', 15, e, s, gg);
            _(aH2F, bK2F);
            _(oF2F, aH2F);
            _(oD2F, oF2F);
            var cE2F = _v();
            _(oD2F, cE2F);
            if (_oz(z, 16, e, s, gg)) {
                cE2F.wxVkey = 1;
                var oL2F = _n('v');
                _rz(z, oL2F, 'class', 17, e, s, gg);
                var xM2F = _v();
                _(oL2F, xM2F);
                var oN2F = function (cP2F, fO2F, hQ2F, gg) {
                    var cS2F = _mz(z, 'v', ['bindtap', 20, 'class', 1, 'data-type', 2], [], cP2F, fO2F, gg);
                    var oT2F = _oz(z, 23, cP2F, fO2F, gg);
                    _(cS2F, oT2F);
                    _(hQ2F, cS2F);
                    return hQ2F;
                };
                xM2F.wxXCkey = 2;
                _2z(z, 18, oN2F, e, s, gg, xM2F, 'item', 'index', 'index');
                _(cE2F, oL2F);
            }
            cE2F.wxXCkey = 1;
            _(o01F, oD2F);
            var fA2F = _v();
            _(o01F, fA2F);
            if (_oz(z, 24, e, s, gg)) {
                fA2F.wxVkey = 1;
                var lU2F = _n('v');
                _rz(z, lU2F, 'class', 25, e, s, gg);
                var aV2F = _mz(z, 's', ['bind:loadMore', 26, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var tW2F = _v();
                _(aV2F, tW2F);
                var eX2F = function (oZ2F, bY2F, x12F, gg) {
                    var f32F = _mz(z, 'v', ['bindtap', 33, 'class', 1, 'data-activity-no', 2, 'data-item', 3], [], oZ2F, bY2F, gg);
                    var c42F = _mz(
                        z,
                        'hz',
                        ['isFeedsEditing', -1, 'activityNo', 37, 'index', 1, 'isActive', 2, 'item', 3, 'viewGroupbalance', 4, 'viewSupplyInfo', 5],
                        [],
                        oZ2F,
                        bY2F,
                        gg
                    );
                    _(f32F, c42F);
                    _(x12F, f32F);
                    return x12F;
                };
                tW2F.wxXCkey = 4;
                _2z(z, 31, eX2F, e, s, gg, tW2F, 'item', 'index', 'collectionActivityNo');
                _(lU2F, aV2F);
                var h52F = _n('t');
                _rz(z, h52F, 'deltaHeight', 43, e, s, gg);
                _(lU2F, h52F);
                var o62F = _n('v');
                _rz(z, o62F, 'class', 44, e, s, gg);
                var c72F = _n('v');
                _rz(z, c72F, 'class', 45, e, s, gg);
                var o82F = _mz(z, 'v', ['bindtap', 46, 'class', 1], [], e, s, gg);
                var l92F = _n('m');
                _rz(z, l92F, 'select', 48, e, s, gg);
                _(o82F, l92F);
                var a02F = _n('v');
                _rz(z, a02F, 'class', 49, e, s, gg);
                var tA3F = _mz(z, 'v', ['catchtap', 50, 'class', 1], [], e, s, gg);
                var eB3F = _oz(z, 52, e, s, gg);
                _(tA3F, eB3F);
                _(a02F, tA3F);
                var bC3F = _n('v');
                _rz(z, bC3F, 'class', 53, e, s, gg);
                _(a02F, bC3F);
                _(o82F, a02F);
                _(c72F, o82F);
                var oD3F = _mz(z, 'v', ['bindtap', 54, 'class', 1], [], e, s, gg);
                var xE3F = _oz(z, 56, e, s, gg);
                _(oD3F, xE3F);
                _(c72F, oD3F);
                _(o62F, c72F);
                var oF3F = _n('t');
                _(o62F, oF3F);
                _(lU2F, o62F);
                _(fA2F, lU2F);
            } else if (_oz(z, 57, e, s, gg)) {
                fA2F.wxVkey = 2;
                var fG3F = _n('v');
                _rz(z, fG3F, 'class', 58, e, s, gg);
                var cH3F = _n('bw');
                _rz(z, cH3F, 'hintText', 59, e, s, gg);
                _(fG3F, cH3F);
                _(fA2F, fG3F);
            }
            var hI3F = _mz(z, 'gw', ['activityCategory', 60, 'activityCategoryStatList', 1, 'bind:close', 2, 'bind:handleSelectCate', 3, 'showGroupCatePanel', 4], [], e, s, gg);
            _(o01F, hI3F);
            var oJ3F = _mz(z, 'p', ['slow', -1, 'bindclose', 65, 'bodyClass', 1, 'show', 2, 'title', 3], [], e, s, gg);
            var cK3F = _mz(z, 'v', ['class', 69, 'slot', 1], [], e, s, gg);
            var oL3F = _v();
            _(cK3F, oL3F);
            var lM3F = function (tO3F, aN3F, eP3F, gg) {
                var oR3F = _mz(z, 'v', ['bindtap', 73, 'class', 1, 'data-index', 2], [], tO3F, aN3F, gg);
                var xS3F = _n('v');
                _rz(z, xS3F, 'class', 76, tO3F, aN3F, gg);
                var oT3F = _oz(z, 77, tO3F, aN3F, gg);
                _(xS3F, oT3F);
                _(oR3F, xS3F);
                var fU3F = _n('v');
                _rz(z, fU3F, 'class', 78, tO3F, aN3F, gg);
                _(oR3F, fU3F);
                _(eP3F, oR3F);
                return eP3F;
            };
            oL3F.wxXCkey = 2;
            _2z(z, 71, lM3F, e, s, gg, oL3F, 'item', 'index', 'index');
            var cV3F = _n('t');
            _(cK3F, cV3F);
            _(oJ3F, cK3F);
            _(o01F, oJ3F);
            var cB2F = _v();
            _(o01F, cB2F);
            if (_oz(z, 79, e, s, gg)) {
                cB2F.wxVkey = 1;
                var hW3F = _mz(z, 'i9', ['batchTracking', 80, 'bind:close', 1, 'shortLinkList', 2], [], e, s, gg);
                _(cB2F, hW3F);
            }
            fA2F.wxXCkey = 1;
            fA2F.wxXCkey = 3;
            fA2F.wxXCkey = 3;
            cB2F.wxXCkey = 1;
            cB2F.wxXCkey = 3;
            _(r, o01F);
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
                g = '$gwx8_XC_55';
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
    $gwx8_XC_55();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/cd.wxml'] = [$gwx8_XC_55, './packageCenter/$/cd.wxml'];
} else {
    __wxAppCode__['packageCenter/$/cd.wxml'] = $gwx8_XC_55('./packageCenter/$/cd.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/batchPersonCenterActivity/batchPersonCenterActivity.wxml'] = [
        $gwx8_XC_55,
        './packageCenter/pages/batchPersonCenterActivity/batchPersonCenterActivity.wxml'
    ];
} else {
    __wxAppCode__['packageCenter/pages/batchPersonCenterActivity/batchPersonCenterActivity.wxml'] = $gwx8_XC_55(
        './packageCenter/pages/batchPersonCenterActivity/batchPersonCenterActivity.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/$/cd.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'u-{background:#fff;border-radius:',
            [0, 16],
            ';flex-direction:column;padding:',
            [0, 40],
            ' 0;position:relative;width:',
            [0, 580],
            '}\n.',
            [1],
            'u-,.',
            [1],
            'u- .',
            [1],
            'va{align-items:center;display:flex}\n.',
            [1],
            'u- .',
            [1],
            'va{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'u- .',
            [1],
            'va wx-image{height:',
            [0, 46],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 46],
            '}\n.',
            [1],
            'u- .',
            [1],
            'vb{border-radius:',
            [0, 8],
            ';margin-top:',
            [0, 24],
            ';max-height:',
            [0, 734],
            ';overflow:hidden;width:',
            [0, 500],
            '}\n.',
            [1],
            'u- .',
            [1],
            'vb .',
            [1],
            'vc{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            '}\n.',
            [1],
            'u- .',
            [1],
            'vb .',
            [1],
            'vd{color:#151516;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';margin:0 auto;padding:',
            [0, 20],
            ' 0;width:',
            [0, 454],
            '}\n.',
            [1],
            'u- .',
            [1],
            'vb .',
            [1],
            'vd:not(:first-child){border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'u- .',
            [1],
            'vb .',
            [1],
            'vd .',
            [1],
            've{margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'u- .',
            [1],
            'vb .',
            [1],
            'vd .',
            [1],
            've wx-text{color:#5c7099}\n.',
            [1],
            'u- .',
            [1],
            'vb .',
            [1],
            'vf{height:',
            [0, 40],
            ';width:100%}\n.',
            [1],
            'u- .',
            [1],
            'vg{background:linear-gradient(180deg,hsla(0,0%,100%,0),#fff);bottom:',
            [0, 130],
            ';height:',
            [0, 80],
            ';left:0;position:absolute;width:',
            [0, 580],
            ';z-index:9}\n.',
            [1],
            'u- .',
            [1],
            'ga{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 500],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/$/cd.wxss:1:646)',
        {
            path: './packageCenter/$/cd.wxss'
        }
    );
    __wxAppCode__['packageCenter/pages/batchPersonCenterActivity/batchPersonCenterActivity.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'search-view-container{background-color:#fff;left:0;position:-webkit-sticky;position:sticky;z-index:99}\n.',
            [1],
            'search-view-container .',
            [1],
            't7{align-items:center;display:flex;height:',
            [0, 112],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'search-view-container .',
            [1],
            't7 .',
            [1],
            'cp3{margin:0 auto!important;width:',
            [0, 496],
            '}\n.',
            [1],
            'search-view-container .',
            [1],
            't7 .',
            [1],
            'a-4{align-items:center;display:flex}\n.',
            [1],
            'search-view-container .',
            [1],
            't7 .',
            [1],
            'a-4 .',
            [1],
            'byv{color:#58595b;font-size:',
            [0, 26],
            ';line-height:1;text-align:end;width:',
            [0, 156],
            '}\n.',
            [1],
            'search-view-container .',
            [1],
            't7 .',
            [1],
            'a-4 .',
            [1],
            'byw{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5d43.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 20],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'search-view-container .',
            [1],
            'cy3{align-items:center;background-color:#fff;display:flex;flex-wrap:wrap;height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'search-view-container .',
            [1],
            'cy3 .',
            [1],
            'cy4{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;width:',
            [0, 218],
            '}\n.',
            [1],
            'search-view-container .',
            [1],
            'cy3 .',
            [1],
            'cy4.',
            [1],
            'lz{background-color:rgba(7,193,96,.12);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'bah{padding-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'bah .',
            [1],
            'ack{margin:',
            [0, 16],
            ' auto 0;position:relative;width:',
            [0, 702],
            '}\n.',
            [1],
            'cy5{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;right:0;z-index:100}\n.',
            [1],
            'cy5 .',
            [1],
            'cy6{justify-content:space-between}\n.',
            [1],
            'cy5 .',
            [1],
            'cy6,.',
            [1],
            'cy5 .',
            [1],
            'cy6 .',
            [1],
            'aru,.',
            [1],
            'cy5 .',
            [1],
            'cy6 .',
            [1],
            'aru .',
            [1],
            'cy7{align-items:center;display:flex}\n.',
            [1],
            'cy5 .',
            [1],
            'cy6 .',
            [1],
            'aru .',
            [1],
            'cy7 .',
            [1],
            'cy8{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1;margin:0 ',
            [0, 4],
            ' 0 ',
            [0, 12],
            '}\n.',
            [1],
            'cy5 .',
            [1],
            'cy6 .',
            [1],
            'aru .',
            [1],
            'cy7 .',
            [1],
            'cy9{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/bc64.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 20],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'cy5 .',
            [1],
            'lm{align-items:center;background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 390],
            '}\n.',
            [1],
            'cy5 .',
            [1],
            'lm.',
            [1],
            'b{opacity:.3}\n.',
            [1],
            'czc{background:#fff}\n.',
            [1],
            'czc .',
            [1],
            'czd{align-items:center;display:flex;justify-content:space-between;min-height:',
            [0, 112],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'czc .',
            [1],
            'czd:not(:first-child){border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'czc .',
            [1],
            'czd .',
            [1],
            'cze{align-items:flex-end;color:#151516;display:flex;font-size:',
            [0, 32],
            ';line-height:1}\n.',
            [1],
            'czc .',
            [1],
            'czd .',
            [1],
            'r8{flex:none}\n.',
            [1],
            'czc .',
            [1],
            'czd .',
            [1],
            'r8.',
            [1],
            'b4-{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c948.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 44],
            ';width:',
            [0, 44],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/batchPersonCenterActivity/batchPersonCenterActivity.wxss:1:1)',
        {
            path: './packageCenter/pages/batchPersonCenterActivity/batchPersonCenterActivity.wxss'
        }
    );
}
