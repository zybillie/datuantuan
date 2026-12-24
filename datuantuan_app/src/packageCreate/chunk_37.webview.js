$gwx10_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_31 || [];
        function gz$gwx10_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '复制已有团']);
                Z([[7], [3, 'showSearch']]);
                Z([3, 'search-view-container']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']], [3, 'px']]);
                Z([3, 'handleSearch']);
                Z([3, 'search-input']);
                Z([3, '搜索团购标题']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'filterScene']],
                        [[6], [[7], [3, 'FILTER_SCENE']], [3, 'supply']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'filterScene']],
                        [[6], [[7], [3, 'FILTER_SCENE']], [3, 'onlyMaterial']]
                    ]
                ]);
                Z([3, 'm2']);
                Z([3, '仅复制图文素材，不影响该团已有商品/设置']);
                Z([[6], [[7], [3, 'releaseList']], [3, 'length']]);
                Z([3, 'loadRelease']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'releaseList']]);
                Z([3, 'collectionActivityNo']);
                Z([
                    a,
                    [3, 'tr '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'activityStatus']],
                                [[6], [[7], [3, 'ActivityStatus']], [3, 'STOPPED']]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'activityStatus']],
                                [[6], [[7], [3, 'ActivityStatus']], [3, 'DELETE']]
                            ]
                        ],
                        [1, 'dw5'],
                        [1, '']
                    ]
                ]);
                Z([3, 't']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'subActivityType']],
                    [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'LOTTERY']]
                ]);
                Z([3, 'dw6 dw7']);
                Z([3, '抽奖']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'subActivityType']],
                    [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'TEST']]
                ]);
                Z([3, 'dw6']);
                Z([3, '测评']);
                Z([[6], [[7], [3, 'item']], [3, 'isSignUpGroup']]);
                Z(z[27]);
                Z([3, '报名']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'subActivityType']],
                    [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'LOCAL_LIFE']]
                ]);
                Z(z[27]);
                Z([3, '卡券']);
                Z([
                    [2, '==='],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'subActivityType']],
                        [[7], [3, 'subActivityType']]
                    ],
                    [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'COMMUNITY_PUBLIC']]
                ]);
                Z(z[27]);
                Z([3, '小区']);
                Z([[6], [[7], [3, 'item']], [3, 'isPreSell']]);
                Z(z[27]);
                Z([3, '预售']);
                Z([3, 'cln']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'activityTitle']]]);
                Z([3, 'dw8']);
                Z([3, 'ep']);
                Z([3, 'azy']);
                Z([3, '￥']);
                Z([3, 'ka']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'fmtPrice']]]);
                Z([3, 'c7y']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'timeSpan']]]);
                Z([3, 'dw9']);
                Z([3, 'imageItem']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'imageUrls']],
                    [[4], [[5]]]
                ]);
                Z([3, '*this']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'imageItem']], [3, 'picUrl']]);
                Z([3, 'dw_']);
                Z([3, 'dw-']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'activityStatus']],
                    [[6], [[7], [3, 'ActivityStatus']], [3, 'DOING']]
                ]);
                Z([3, '正在跟团中']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'activityStatus']],
                    [[6], [[7], [3, 'ActivityStatus']], [3, 'NOT_STARTED']]
                ]);
                Z([3, 'cm8']);
                Z([3, '未开始']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'activityStatus']],
                    [[6], [[7], [3, 'ActivityStatus']], [3, 'PREVIEW']]
                ]);
                Z([3, 'dxa']);
                Z([3, '未发布']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'activityStatus']],
                    [[6], [[7], [3, 'ActivityStatus']], [3, 'STOPPED']]
                ]);
                Z([3, '已结束']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'activityStatus']],
                    [[6], [[7], [3, 'ActivityStatus']], [3, 'DELETE']]
                ]);
                Z([3, '已删除']);
                Z([3, 'copyHistoryOrder']);
                Z([3, 'btn']);
                Z([[7], [3, 'item']]);
                Z([3, ' 复制开团 ']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'releaseList']], [3, 'length']]
                    ],
                    [[7], [3, 'isFinishLoad']]
                ]);
                Z([3, 'tt']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, '暂无搜索结果'],
                    [1, '暂时还没有发布的团购']
                ]);
                Z([3, 'search']);
                Z([[7], [3, 'showCopyTypeDialog']]);
                Z([3, 'handleCloseCopyTypeDialog']);
                Z([3, 'inner']);
                Z([3, 'dxb']);
                Z([3, 'dxc']);
                Z([3, '复制团购确认']);
                Z([3, 'dxd']);
                Z([
                    a,
                    [3, '选择复制的团购类型为【'],
                    [[6], [[7], [3, 'SUB_TYPE_TEXT']], [[7], [3, 'selectSubType']]],
                    [3, '】，当前新建团为【'],
                    [[6], [[7], [3, 'SUB_TYPE_TEXT']], [[7], [3, 'curSubType']]],
                    [3, '】，请选择复制方式']
                ]);
                Z([3, 'dxe']);
                Z([3, 'handleSelectCopyType']);
                Z([3, 'dxf']);
                Z([3, 'select']);
                Z([3, 'dxg']);
                Z([3, 'c_a']);
                Z([a, [3, '复制为'], z[86][2]]);
                Z([3, 'dxh']);
                Z([a, [3, '跳转复制为'], z[86][2]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectedCopyType']],
                    [1, 'select']
                ]);
                Z(z[88]);
                Z(z[89]);
                Z([3, 'cur']);
                Z(z[91]);
                Z(z[92]);
                Z([a, z[93][1], z[86][4]]);
                Z(z[94]);
                Z([a, [3, '复制团购内容，并切换为'], z[86][4]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectedCopyType']],
                    [1, 'cur']
                ]);
                Z([3, 'handleConfirmCopyType']);
                Z([3, 'dxi']);
                Z([3, '确认']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_31 = true;
        var x = ['./packageCreate/pages/copyHistoryActivity/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_31_1();
            var cGTE = _n('r');
            _rz(z, cGTE, 'style', 0, e, s, gg);
            var bMTE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cGTE, bMTE);
            var oHTE = _v();
            _(cGTE, oHTE);
            if (_oz(z, 2, e, s, gg)) {
                oHTE.wxVkey = 1;
                var oNTE = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                var xOTE = _mz(z, 'eg', ['bind:onSearch', 5, 'inputClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
                _(oNTE, xOTE);
                _(oHTE, oNTE);
            }
            var lITE = _v();
            _(cGTE, lITE);
            if (_oz(z, 10, e, s, gg)) {
                lITE.wxVkey = 1;
                var oPTE = _n('v');
                _rz(z, oPTE, 'class', 11, e, s, gg);
                var fQTE = _oz(z, 12, e, s, gg);
                _(oPTE, fQTE);
                _(lITE, oPTE);
            }
            var aJTE = _v();
            _(cGTE, aJTE);
            if (_oz(z, 13, e, s, gg)) {
                aJTE.wxVkey = 1;
                var cRTE = _n('v');
                var hSTE = _mz(z, 's', ['bind:loadMore', 14, 'hasMore', 1, 'isLoading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var oTTE = _v();
                _(hSTE, oTTE);
                var cUTE = function (lWTE, oVTE, aXTE, gg) {
                    var eZTE = _n('v');
                    _rz(z, eZTE, 'class', 21, lWTE, oVTE, gg);
                    var b1TE = _n('v');
                    _rz(z, b1TE, 'class', 22, lWTE, oVTE, gg);
                    var o2TE = _v();
                    _(b1TE, o2TE);
                    if (_oz(z, 23, lWTE, oVTE, gg)) {
                        o2TE.wxVkey = 1;
                        var x3TE = _n('v');
                        _rz(z, x3TE, 'class', 24, lWTE, oVTE, gg);
                        var o4TE = _oz(z, 25, lWTE, oVTE, gg);
                        _(x3TE, o4TE);
                        _(o2TE, x3TE);
                    } else if (_oz(z, 26, lWTE, oVTE, gg)) {
                        o2TE.wxVkey = 2;
                        var f5TE = _n('v');
                        _rz(z, f5TE, 'class', 27, lWTE, oVTE, gg);
                        var c6TE = _oz(z, 28, lWTE, oVTE, gg);
                        _(f5TE, c6TE);
                        _(o2TE, f5TE);
                    } else if (_oz(z, 29, lWTE, oVTE, gg)) {
                        o2TE.wxVkey = 3;
                        var h7TE = _n('v');
                        _rz(z, h7TE, 'class', 30, lWTE, oVTE, gg);
                        var o8TE = _oz(z, 31, lWTE, oVTE, gg);
                        _(h7TE, o8TE);
                        _(o2TE, h7TE);
                    } else if (_oz(z, 32, lWTE, oVTE, gg)) {
                        o2TE.wxVkey = 4;
                        var c9TE = _n('v');
                        _rz(z, c9TE, 'class', 33, lWTE, oVTE, gg);
                        var o0TE = _oz(z, 34, lWTE, oVTE, gg);
                        _(c9TE, o0TE);
                        _(o2TE, c9TE);
                    } else if (_oz(z, 35, lWTE, oVTE, gg)) {
                        o2TE.wxVkey = 5;
                        var lAUE = _n('v');
                        _rz(z, lAUE, 'class', 36, lWTE, oVTE, gg);
                        var aBUE = _oz(z, 37, lWTE, oVTE, gg);
                        _(lAUE, aBUE);
                        _(o2TE, lAUE);
                    } else if (_oz(z, 38, lWTE, oVTE, gg)) {
                        o2TE.wxVkey = 6;
                        var tCUE = _n('v');
                        _rz(z, tCUE, 'class', 39, lWTE, oVTE, gg);
                        var eDUE = _oz(z, 40, lWTE, oVTE, gg);
                        _(tCUE, eDUE);
                        _(o2TE, tCUE);
                    }
                    var bEUE = _n('v');
                    _rz(z, bEUE, 'class', 41, lWTE, oVTE, gg);
                    var oFUE = _oz(z, 42, lWTE, oVTE, gg);
                    _(bEUE, oFUE);
                    _(b1TE, bEUE);
                    o2TE.wxXCkey = 1;
                    _(eZTE, b1TE);
                    var xGUE = _n('v');
                    _rz(z, xGUE, 'class', 43, lWTE, oVTE, gg);
                    var oHUE = _n('v');
                    _rz(z, oHUE, 'class', 44, lWTE, oVTE, gg);
                    var fIUE = _n('text');
                    _rz(z, fIUE, 'class', 45, lWTE, oVTE, gg);
                    var cJUE = _oz(z, 46, lWTE, oVTE, gg);
                    _(fIUE, cJUE);
                    _(oHUE, fIUE);
                    var hKUE = _n('text');
                    _rz(z, hKUE, 'class', 47, lWTE, oVTE, gg);
                    var oLUE = _oz(z, 48, lWTE, oVTE, gg);
                    _(hKUE, oLUE);
                    _(oHUE, hKUE);
                    _(xGUE, oHUE);
                    var cMUE = _n('text');
                    _rz(z, cMUE, 'class', 49, lWTE, oVTE, gg);
                    var oNUE = _oz(z, 50, lWTE, oVTE, gg);
                    _(cMUE, oNUE);
                    _(xGUE, cMUE);
                    _(eZTE, xGUE);
                    var lOUE = _n('v');
                    _rz(z, lOUE, 'class', 51, lWTE, oVTE, gg);
                    var aPUE = _v();
                    _(lOUE, aPUE);
                    var tQUE = function (bSUE, eRUE, oTUE, gg) {
                        var oVUE = _mz(z, 'a', ['lazyLoad', -1, 'mode', 55, 'src', 1, 'vClass', 2], [], bSUE, eRUE, gg);
                        _(oTUE, oVUE);
                        return oTUE;
                    };
                    aPUE.wxXCkey = 4;
                    _2z(z, 53, tQUE, lWTE, oVTE, gg, aPUE, 'imageItem', 'index', '*this');
                    _(eZTE, lOUE);
                    var fWUE = _n('v');
                    _rz(z, fWUE, 'class', 58, lWTE, oVTE, gg);
                    var cXUE = _v();
                    _(fWUE, cXUE);
                    if (_oz(z, 59, lWTE, oVTE, gg)) {
                        cXUE.wxVkey = 1;
                        var hYUE = _n('text');
                        var oZUE = _oz(z, 60, lWTE, oVTE, gg);
                        _(hYUE, oZUE);
                        _(cXUE, hYUE);
                    } else if (_oz(z, 61, lWTE, oVTE, gg)) {
                        cXUE.wxVkey = 2;
                        var c1UE = _n('text');
                        _rz(z, c1UE, 'class', 62, lWTE, oVTE, gg);
                        var o2UE = _oz(z, 63, lWTE, oVTE, gg);
                        _(c1UE, o2UE);
                        _(cXUE, c1UE);
                    } else if (_oz(z, 64, lWTE, oVTE, gg)) {
                        cXUE.wxVkey = 3;
                        var l3UE = _n('text');
                        _rz(z, l3UE, 'class', 65, lWTE, oVTE, gg);
                        var a4UE = _oz(z, 66, lWTE, oVTE, gg);
                        _(l3UE, a4UE);
                        _(cXUE, l3UE);
                    } else if (_oz(z, 67, lWTE, oVTE, gg)) {
                        cXUE.wxVkey = 4;
                        var t5UE = _n('text');
                        var e6UE = _oz(z, 68, lWTE, oVTE, gg);
                        _(t5UE, e6UE);
                        _(cXUE, t5UE);
                    } else {
                        cXUE.wxVkey = 5;
                        var b7UE = _n('text');
                        var o8UE = _oz(z, 70, lWTE, oVTE, gg);
                        _(b7UE, o8UE);
                        _(cXUE, b7UE);
                    }
                    cXUE.wxXCkey = 1;
                    _(eZTE, fWUE);
                    var x9UE = _mz(z, 'v', ['bind:tap', 71, 'class', 1, 'data-activity-info', 2], [], lWTE, oVTE, gg);
                    var o0UE = _oz(z, 74, lWTE, oVTE, gg);
                    _(x9UE, o0UE);
                    _(eZTE, x9UE);
                    _(aXTE, eZTE);
                    return aXTE;
                };
                oTTE.wxXCkey = 4;
                _2z(z, 19, cUTE, e, s, gg, oTTE, 'item', 'index', 'collectionActivityNo');
                _(cRTE, hSTE);
                _(aJTE, cRTE);
            }
            var tKTE = _v();
            _(cGTE, tKTE);
            if (_oz(z, 75, e, s, gg)) {
                tKTE.wxVkey = 1;
                var fAVE = _n('v');
                _rz(z, fAVE, 'class', 76, e, s, gg);
                var cBVE = _mz(z, 'bw', ['hintText', 77, 'type', 1], [], e, s, gg);
                _(fAVE, cBVE);
                _(tKTE, fAVE);
            }
            var eLTE = _v();
            _(cGTE, eLTE);
            if (_oz(z, 79, e, s, gg)) {
                eLTE.wxVkey = 1;
                var hCVE = _mz(z, 'c', ['bind:close', 80, 'closeType', 1], [], e, s, gg);
                var oDVE = _n('v');
                _rz(z, oDVE, 'class', 82, e, s, gg);
                var cEVE = _n('v');
                _rz(z, cEVE, 'class', 83, e, s, gg);
                var oFVE = _oz(z, 84, e, s, gg);
                _(cEVE, oFVE);
                _(oDVE, cEVE);
                var lGVE = _n('v');
                _rz(z, lGVE, 'class', 85, e, s, gg);
                var aHVE = _oz(z, 86, e, s, gg);
                _(lGVE, aHVE);
                _(oDVE, lGVE);
                var tIVE = _n('v');
                _rz(z, tIVE, 'class', 87, e, s, gg);
                var eJVE = _mz(z, 'v', ['bindtap', 88, 'class', 1, 'data-copy', 2], [], e, s, gg);
                var bKVE = _n('v');
                _rz(z, bKVE, 'class', 91, e, s, gg);
                var oLVE = _n('v');
                _rz(z, oLVE, 'class', 92, e, s, gg);
                var xMVE = _oz(z, 93, e, s, gg);
                _(oLVE, xMVE);
                _(bKVE, oLVE);
                var oNVE = _n('v');
                _rz(z, oNVE, 'class', 94, e, s, gg);
                var fOVE = _oz(z, 95, e, s, gg);
                _(oNVE, fOVE);
                _(bKVE, oNVE);
                _(eJVE, bKVE);
                var cPVE = _n('m');
                _rz(z, cPVE, 'select', 96, e, s, gg);
                _(eJVE, cPVE);
                _(tIVE, eJVE);
                var hQVE = _mz(z, 'v', ['bindtap', 97, 'class', 1, 'data-copy', 2], [], e, s, gg);
                var oRVE = _n('v');
                _rz(z, oRVE, 'class', 100, e, s, gg);
                var cSVE = _n('v');
                _rz(z, cSVE, 'class', 101, e, s, gg);
                var oTVE = _oz(z, 102, e, s, gg);
                _(cSVE, oTVE);
                _(oRVE, cSVE);
                var lUVE = _n('v');
                _rz(z, lUVE, 'class', 103, e, s, gg);
                var aVVE = _oz(z, 104, e, s, gg);
                _(lUVE, aVVE);
                _(oRVE, lUVE);
                _(hQVE, oRVE);
                var tWVE = _n('m');
                _rz(z, tWVE, 'select', 105, e, s, gg);
                _(hQVE, tWVE);
                _(tIVE, hQVE);
                _(oDVE, tIVE);
                var eXVE = _mz(z, 'v', ['bindtap', 106, 'class', 1], [], e, s, gg);
                var bYVE = _oz(z, 108, e, s, gg);
                _(eXVE, bYVE);
                _(oDVE, eXVE);
                _(hCVE, oDVE);
                _(eLTE, hCVE);
            }
            var oZVE = _n('an');
            _rz(z, oZVE, 'id', 109, e, s, gg);
            _(cGTE, oZVE);
            oHTE.wxXCkey = 1;
            oHTE.wxXCkey = 3;
            lITE.wxXCkey = 1;
            aJTE.wxXCkey = 1;
            aJTE.wxXCkey = 3;
            tKTE.wxXCkey = 1;
            tKTE.wxXCkey = 3;
            eLTE.wxXCkey = 1;
            eLTE.wxXCkey = 3;
            _(r, cGTE);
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
                g = '$gwx10_XC_31';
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
    $gwx10_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/copyHistoryActivity/index.wxml'] = [$gwx10_XC_31, './packageCreate/pages/copyHistoryActivity/index.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/copyHistoryActivity/index.wxml'] = $gwx10_XC_31('./packageCreate/pages/copyHistoryActivity/index.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/copyHistoryActivity/index.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'search-view-container{border-bottom:1px solid #f4f4f4;padding:0;position:-webkit-sticky;position:sticky;z-index:20}\n.',
            [1],
            'tr{background-color:#fff;margin-bottom:',
            [0, 24],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'tr.',
            [1],
            'dw5 wx-text{color:#9c9c9c}\n.',
            [1],
            'm2{background:#fff9e4;color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';padding:',
            [0, 18],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            't{position:relative}\n.',
            [1],
            't .',
            [1],
            'dw6{align-items:center;background-color:#07c160;border-radius:',
            [0, 4],
            ';color:#fff;display:inline-flex;font-size:',
            [0, 24],
            ';font-weight:400;height:',
            [0, 32],
            ';justify-content:center;line-height:',
            [0, 32],
            ';margin-right:',
            [0, 8],
            ';padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            't .',
            [1],
            'dw7{background:linear-gradient(135deg,#ffbb02,#ff8716)}\n.',
            [1],
            't .',
            [1],
            'cln{-webkit-line-clamp:3;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;display:inline;font-size:',
            [0, 32],
            ';font-weight:400;line-height:',
            [0, 44],
            ';max-height:',
            [0, 132],
            ';min-height:',
            [0, 44],
            ';overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.',
            [1],
            'dw8{align-items:center;display:flex;justify-content:space-between;margin-top:',
            [0, 26],
            '}\n.',
            [1],
            'dw8 .',
            [1],
            'ep{color:#ff6722;font-weight:600}\n.',
            [1],
            'dw8 .',
            [1],
            'ep .',
            [1],
            'azy{font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'dw8 .',
            [1],
            'ep .',
            [1],
            'ka{font-size:',
            [0, 44],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'dw8 .',
            [1],
            'c7y{color:#a6a6a6;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            '}\n.',
            [1],
            'dw9{align-items:center;display:flex;margin:',
            [0, 20],
            ' 0 ',
            [0, 24],
            '}\n.',
            [1],
            'dw9 .',
            [1],
            'dw_{border-radius:',
            [0, 8],
            ';height:',
            [0, 212],
            ';margin-right:',
            [0, 20],
            ';width:',
            [0, 212],
            '}\n.',
            [1],
            'dw9 .',
            [1],
            'dw_:last-child{margin-right:0}\n.',
            [1],
            'dw-{color:#07c160;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'dw- .',
            [1],
            'cm8,.',
            [1],
            'dw- .',
            [1],
            'dxa{color:#ff6722}\n.',
            [1],
            'btn{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n.',
            [1],
            'dxb{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 38],
            ' ',
            [0, 36],
            ' ',
            [0, 42],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'dxb .',
            [1],
            'dxc{color:#151516;font-size:',
            [0, 34],
            ';font-weight:500;line-height:',
            [0, 46],
            ';margin-bottom:',
            [0, 16],
            ';text-align:center}\n.',
            [1],
            'dxb .',
            [1],
            'dxd{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 38],
            ';margin-bottom:',
            [0, 32],
            '}\n.',
            [1],
            'dxb .',
            [1],
            'dxe .',
            [1],
            'dxf{align-items:center;border:',
            [0, 1],
            ' solid rgba(0,0,0,.06);border-radius:',
            [0, 8],
            ';box-sizing:border-box;display:flex;height:',
            [0, 128],
            ';padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'dxb .',
            [1],
            'dxe .',
            [1],
            'dxf + .',
            [1],
            'dxf{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'dxb .',
            [1],
            'dxe .',
            [1],
            'dxf .',
            [1],
            'dxg{flex:1}\n.',
            [1],
            'dxb .',
            [1],
            'dxe .',
            [1],
            'dxf .',
            [1],
            'c_a{color:#151516;font-size:',
            [0, 30],
            ';font-weight:500;line-height:',
            [0, 30],
            ';margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'dxb .',
            [1],
            'dxe .',
            [1],
            'dxf .',
            [1],
            'dxh{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 38],
            '}\n.',
            [1],
            'dxb .',
            [1],
            'dxi{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 30],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin-top:',
            [0, 40],
            ';text-align:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/copyHistoryActivity/index.wxss:1:305)',
        {
            path: './packageCreate/pages/copyHistoryActivity/index.wxss'
        }
    );
}
