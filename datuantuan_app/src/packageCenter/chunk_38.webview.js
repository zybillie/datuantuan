$gwx8_XC_42 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_42 || [];
        function gz$gwx8_XC_42_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_42_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_42_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_42_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([[7], [3, 'headerTitle']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'showCategory']],
                    [[7], [3, 'groupFeedsFixedFilterVisible']]
                ]);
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
                Z([[7], [3, 'showCategory']]);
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
                Z([3, 'loadRelease']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'releaseList']]);
                Z([3, 'collectionActivityNo']);
                Z([3, 'handleClick']);
                Z([3, 'ack']);
                Z([[6], [[7], [3, 'item']], [3, 'collectionActivityNo']]);
                Z([[6], [[7], [3, 'item']], [3, 'participateCount']]);
                Z(z[39]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'activityNoListCacheMap']], [[6], [[7], [3, 'item']], [3, 'collectionActivityNo']]]);
                Z(z[42]);
                Z([[7], [3, 'viewGroupbalance']]);
                Z([[7], [3, 'viewSupplyInfo']]);
                Z([3, '138']);
                Z([[7], [3, 'isFinishLoading']]);
                Z([3, 'tt']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, '暂无搜索结果'],
                    [1, '暂无团购']
                ]);
                Z([3, 'cy5']);
                Z([3, 'cy6']);
                Z([
                    [2, '==='],
                    [[7], [3, 'activityTabType']],
                    [1, 5]
                ]);
                Z([3, 'cy_']);
                Z([3, '已选']);
                Z([3, 'a4t']);
                Z([a, [[7], [3, 'activityNoListCacheLength']]]);
                Z([3, '个']);
                Z([3, 'aru']);
                Z([3, 'BQ']);
                Z([[7], [3, 'batchDeleteChecked']]);
                Z([3, 'cy7']);
                Z([3, 'showBatchDelete']);
                Z([3, 'cy8']);
                Z([a, [3, '选中前'], [[7], [3, 'curBatchDeleteAmount']], [3, '条']]);
                Z([3, 'cy9']);
                Z([3, 'cy-']);
                Z([3, 'BR']);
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
                Z([a, [3, '隐藏('], z[58][1], [3, ')']]);
                Z([3, 'handleBatchDeleteGroup']);
                Z([
                    a,
                    [3, 'lm czb '],
                    z[70][2],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activityTabType']],
                            [1, 5]
                        ],
                        [1, 'cza'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activityTabType']],
                            [1, 5]
                        ],
                        [1, '永久删除'],
                        [1, '删除']
                    ],
                    [3, '('],
                    z[58][1],
                    z[71][3]
                ]);
                Z([[7], [3, 'activityCategory']]);
                Z([[7], [3, 'activityCategoryStatList']]);
                Z(z[14]);
                Z([3, 'vY']);
                Z([[7], [3, 'showGroupCatePanel']]);
                Z([3, 'hideBatchDelete']);
                Z([3, 'dbj']);
                Z([[7], [3, 'batchDeleteVisible']]);
                Z([3, '请选择选中条数']);
                Z([3, 'czc']);
                Z([3, 'body']);
                Z([[7], [3, 'BATCH_DELETE_CONF']]);
                Z(z[22]);
                Z([3, 'handleSelectBatchDeleteOption']);
                Z([3, 'czd']);
                Z(z[43]);
                Z([3, 'cze']);
                Z([a, z[66][1], [[7], [3, 'item']], z[66][3]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'curBatchDeleteAmount']],
                    [[7], [3, 'item']]
                ]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_42_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_42_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_42 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_42 = true;
        var x = ['./packageCenter/pages/batchEditCenterActivity/batchEditCenterActivity.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_42_1();
            var oPPF = _n('r');
            _rz(z, oPPF, 'style', 0, e, s, gg);
            var lSPF = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(oPPF, lSPF);
            var cQPF = _v();
            _(oPPF, cQPF);
            if (_oz(z, 3, e, s, gg)) {
                cQPF.wxVkey = 1;
                var aTPF = _mz(z, 'v', ['class', 4, 'style', 1], [], e, s, gg);
                var tUPF = _v();
                _(aTPF, tUPF);
                if (_oz(z, 6, e, s, gg)) {
                    tUPF.wxVkey = 1;
                    var bWPF = _n('v');
                    _rz(z, bWPF, 'class', 7, e, s, gg);
                    var oXPF = _mz(z, 'cq', ['backStyle', 8, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                    _(bWPF, oXPF);
                    var xYPF = _mz(z, 'v', ['bind:tap', 14, 'class', 1], [], e, s, gg);
                    var oZPF = _n('v');
                    _rz(z, oZPF, 'class', 16, e, s, gg);
                    var f1PF = _oz(z, 17, e, s, gg);
                    _(oZPF, f1PF);
                    _(xYPF, oZPF);
                    var c2PF = _n('v');
                    _rz(z, c2PF, 'class', 18, e, s, gg);
                    _(xYPF, c2PF);
                    _(bWPF, xYPF);
                    _(tUPF, bWPF);
                }
                var eVPF = _v();
                _(aTPF, eVPF);
                if (_oz(z, 19, e, s, gg)) {
                    eVPF.wxVkey = 1;
                    var h3PF = _n('v');
                    _rz(z, h3PF, 'class', 20, e, s, gg);
                    var o4PF = _v();
                    _(h3PF, o4PF);
                    var c5PF = function (l7PF, o6PF, a8PF, gg) {
                        var e0PF = _mz(z, 'v', ['bindtap', 23, 'class', 1, 'data-type', 2], [], l7PF, o6PF, gg);
                        var bAQF = _oz(z, 26, l7PF, o6PF, gg);
                        _(e0PF, bAQF);
                        _(a8PF, e0PF);
                        return a8PF;
                    };
                    o4PF.wxXCkey = 2;
                    _2z(z, 21, c5PF, e, s, gg, o4PF, 'item', 'index', 'index');
                    _(eVPF, h3PF);
                }
                tUPF.wxXCkey = 1;
                tUPF.wxXCkey = 3;
                eVPF.wxXCkey = 1;
                _(cQPF, aTPF);
            }
            var oRPF = _v();
            _(oPPF, oRPF);
            if (_oz(z, 27, e, s, gg)) {
                oRPF.wxVkey = 1;
                var oBQF = _n('v');
                _rz(z, oBQF, 'class', 28, e, s, gg);
                var xCQF = _mz(z, 's', ['reload', -1, 'bind:loadMore', 29, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var oDQF = _v();
                _(xCQF, oDQF);
                var fEQF = function (hGQF, cFQF, oHQF, gg) {
                    var oJQF = _mz(z, 'v', ['bindtap', 37, 'class', 1, 'data-no', 2, 'data-participate-count', 3], [], hGQF, cFQF, gg);
                    var lKQF = _mz(
                        z,
                        'hz',
                        ['isFeedsEditing', -1, 'activityNo', 41, 'data-item', 1, 'index', 2, 'isActive', 3, 'item', 4, 'viewGroupbalance', 5, 'viewSupplyInfo', 6],
                        [],
                        hGQF,
                        cFQF,
                        gg
                    );
                    _(oJQF, lKQF);
                    _(oHQF, oJQF);
                    return oHQF;
                };
                oDQF.wxXCkey = 4;
                _2z(z, 35, fEQF, e, s, gg, oDQF, 'item', 'index', 'collectionActivityNo');
                _(oBQF, xCQF);
                var aLQF = _n('t');
                _rz(z, aLQF, 'deltaHeight', 48, e, s, gg);
                _(oBQF, aLQF);
                _(oRPF, oBQF);
            } else if (_oz(z, 49, e, s, gg)) {
                oRPF.wxVkey = 2;
                var tMQF = _n('v');
                _rz(z, tMQF, 'class', 50, e, s, gg);
                var eNQF = _n('bw');
                _rz(z, eNQF, 'hintText', 51, e, s, gg);
                _(tMQF, eNQF);
                _(oRPF, tMQF);
            }
            var bOQF = _n('v');
            _rz(z, bOQF, 'class', 52, e, s, gg);
            var oPQF = _n('v');
            _rz(z, oPQF, 'class', 53, e, s, gg);
            var xQQF = _v();
            _(oPQF, xQQF);
            if (_oz(z, 54, e, s, gg)) {
                xQQF.wxVkey = 1;
                var oRQF = _n('v');
                _rz(z, oRQF, 'class', 55, e, s, gg);
                var fSQF = _n('text');
                var cTQF = _oz(z, 56, e, s, gg);
                _(fSQF, cTQF);
                _(oRQF, fSQF);
                var hUQF = _n('text');
                _rz(z, hUQF, 'class', 57, e, s, gg);
                var oVQF = _oz(z, 58, e, s, gg);
                _(hUQF, oVQF);
                _(oRQF, hUQF);
                var cWQF = _n('text');
                var oXQF = _oz(z, 59, e, s, gg);
                _(cWQF, oXQF);
                _(oRQF, cWQF);
                _(xQQF, oRQF);
            } else {
                xQQF.wxVkey = 2;
                var lYQF = _n('v');
                _rz(z, lYQF, 'class', 60, e, s, gg);
                var aZQF = _mz(z, 'm', ['bind:onClick', 61, 'select', 1], [], e, s, gg);
                _(lYQF, aZQF);
                var t1QF = _n('v');
                _rz(z, t1QF, 'class', 63, e, s, gg);
                var e2QF = _mz(z, 'v', ['bindtap', 64, 'class', 1], [], e, s, gg);
                var b3QF = _oz(z, 66, e, s, gg);
                _(e2QF, b3QF);
                _(t1QF, e2QF);
                var o4QF = _n('v');
                _rz(z, o4QF, 'class', 67, e, s, gg);
                _(t1QF, o4QF);
                _(lYQF, t1QF);
                _(xQQF, lYQF);
            }
            var x5QF = _n('v');
            _rz(z, x5QF, 'class', 68, e, s, gg);
            var o6QF = _mz(z, 'v', ['bindtap', 69, 'class', 1], [], e, s, gg);
            var f7QF = _oz(z, 71, e, s, gg);
            _(o6QF, f7QF);
            _(x5QF, o6QF);
            var c8QF = _mz(z, 'v', ['bindtap', 72, 'class', 1], [], e, s, gg);
            var h9QF = _oz(z, 74, e, s, gg);
            _(c8QF, h9QF);
            _(x5QF, c8QF);
            _(oPQF, x5QF);
            xQQF.wxXCkey = 1;
            xQQF.wxXCkey = 3;
            _(bOQF, oPQF);
            var o0QF = _n('t');
            _(bOQF, o0QF);
            _(oPPF, bOQF);
            var cARF = _mz(z, 'gw', ['activityCategory', 75, 'activityCategoryStatList', 1, 'bind:close', 2, 'bind:handleSelectCate', 3, 'showGroupCatePanel', 4], [], e, s, gg);
            _(oPPF, cARF);
            var oBRF = _mz(z, 'p', ['slow', -1, 'bindclose', 80, 'bodyClass', 1, 'show', 2, 'title', 3], [], e, s, gg);
            var lCRF = _mz(z, 'v', ['class', 84, 'slot', 1], [], e, s, gg);
            var aDRF = _v();
            _(lCRF, aDRF);
            var tERF = function (bGRF, eFRF, oHRF, gg) {
                var oJRF = _mz(z, 'v', ['bindtap', 88, 'class', 1, 'data-index', 2], [], bGRF, eFRF, gg);
                var fKRF = _n('v');
                _rz(z, fKRF, 'class', 91, bGRF, eFRF, gg);
                var cLRF = _oz(z, 92, bGRF, eFRF, gg);
                _(fKRF, cLRF);
                _(oJRF, fKRF);
                var hMRF = _n('m');
                _rz(z, hMRF, 'select', 93, bGRF, eFRF, gg);
                _(oJRF, hMRF);
                _(oHRF, oJRF);
                return oHRF;
            };
            aDRF.wxXCkey = 4;
            _2z(z, 86, tERF, e, s, gg, aDRF, 'item', 'index', 'index');
            var oNRF = _n('t');
            _(lCRF, oNRF);
            _(oBRF, lCRF);
            _(oPPF, oBRF);
            var cORF = _n('an');
            _rz(z, cORF, 'id', 94, e, s, gg);
            _(oPPF, cORF);
            cQPF.wxXCkey = 1;
            cQPF.wxXCkey = 3;
            oRPF.wxXCkey = 1;
            oRPF.wxXCkey = 3;
            oRPF.wxXCkey = 3;
            _(r, oPPF);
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
                g = '$gwx8_XC_42';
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
    $gwx8_XC_42();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/batchEditCenterActivity/batchEditCenterActivity.wxml'] = [
        $gwx8_XC_42,
        './packageCenter/pages/batchEditCenterActivity/batchEditCenterActivity.wxml'
    ];
} else {
    __wxAppCode__['packageCenter/pages/batchEditCenterActivity/batchEditCenterActivity.wxml'] = $gwx8_XC_42(
        './packageCenter/pages/batchEditCenterActivity/batchEditCenterActivity.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/batchEditCenterActivity/batchEditCenterActivity.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            '}\n.',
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
            ';line-height:1;overflow:hidden;text-align:end;text-overflow:ellipsis;white-space:nowrap;width:',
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
            ' auto 0;width:',
            [0, 702],
            '}\n.',
            [1],
            'bah .',
            [1],
            'ack,.',
            [1],
            'tt{position:relative}\n.',
            [1],
            'tt{border-radius:',
            [0, 16],
            ';height:',
            [0, 826],
            ';margin:',
            [0, 16],
            ' ',
            [0, 24],
            ' 0}\n.',
            [1],
            'cy5,.',
            [1],
            'tt{background-color:#fff}\n.',
            [1],
            'cy5{border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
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
            [0, 16],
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
            'cy6 .',
            [1],
            'cy_{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            'cy5 .',
            [1],
            'cy6 .',
            [1],
            'cy_ .',
            [1],
            'a4t{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'cy5 .',
            [1],
            'cy6 .',
            [1],
            'cy-{align-items:center;display:flex}\n.',
            [1],
            'cy5 .',
            [1],
            'cy6 .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:',
            [0, 196],
            '}\n.',
            [1],
            'cy5 .',
            [1],
            'cy6 .',
            [1],
            'lm.',
            [1],
            'cza{width:',
            [0, 390],
            '!important}\n.',
            [1],
            'cy5 .',
            [1],
            'cy6 .',
            [1],
            'lm.',
            [1],
            'b{opacity:.3}\n.',
            [1],
            'cy5 .',
            [1],
            'cy6 .',
            [1],
            'lm.',
            [1],
            'czb{margin-left:',
            [0, 24],
            '}\n.',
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
            ';line-height:1}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/batchEditCenterActivity/batchEditCenterActivity.wxss:1:1)',
        {
            path: './packageCenter/pages/batchEditCenterActivity/batchEditCenterActivity.wxss'
        }
    );
}
