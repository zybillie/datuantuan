$gwx10_XC_74 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_74 || [];
        function gz$gwx10_XC_74_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_74_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_74_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_74_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_74_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_74_1;
        }
        function gz$gwx10_XC_74_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_74_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_74_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_74_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([[7], [3, 'showExplain']]);
                Z([3, 'ecq']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isNearbyGroup']]
                ]);
                Z([[7], [3, 'useExplain']]);
                Z([3, 'ecs']);
                Z([3, 'loadMentionData']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'mentionHasMore']],
                    [
                        [2, '||'],
                        [[7], [3, 'isExpended']],
                        [
                            [2, '<'],
                            [[6], [[7], [3, 'mentionInfoList']], [3, 'length']],
                            [1, 3]
                        ]
                    ]
                ]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'mentionInfoList']]);
                Z([3, 'unique']);
                Z([
                    [2, '||'],
                    [[7], [3, 'isExpended']],
                    [
                        [2, '<'],
                        [[7], [3, 'index']],
                        [1, 3]
                    ]
                ]);
                Z([3, 'ect']);
                Z([[7], [3, 'isNearbyGroup']]);
                Z([3, 'handleStandardBlur']);
                Z([3, 'L']);
                Z([3, '4']);
                Z([a, [3, 'localMentionMap.'], [[6], [[7], [3, 'item']], [3, 'siteNo']], [3, '.startDeliveryNumber']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'localMentionMap']], [[6], [[7], [3, 'item']], [3, 'siteNo']]],
                    [[6], [[6], [[7], [3, 'localMentionMap']], [[6], [[7], [3, 'item']], [3, 'siteNo']]], [3, 'startDeliveryNumber']]
                ]);
                Z([3, 'ecx']);
                Z([3, 'number']);
                Z(z[16]);
                Z(z[17]);
                Z([3, '40']);
                Z([a, z[19][1], z[19][2], [3, '.tip']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'localMentionMap']], [[6], [[7], [3, 'item']], [3, 'siteNo']]],
                    [[6], [[6], [[7], [3, 'localMentionMap']], [[6], [[7], [3, 'item']], [3, 'siteNo']]], [3, 'tip']]
                ]);
                Z([3, 'ecu']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isNearbyGroup']],
                    [1, '其他说明：如配送时间'],
                    [
                        [2, '+'],
                        [[7], [3, 'nickname']],
                        [1, '说明，如满多少可以送货上门']
                    ]
                ]);
                Z([3, 'color: #9c9c9c']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'mentionInfoList']], [3, 'length']],
                    [1, 3]
                ]);
                Z(z[4]);
                Z([3, 'aiy ec1']);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectTab']],
                    [[6], [[7], [3, 'MENTION_RATE_TYPE']], [3, 'MENTION']]
                ]);
                Z([
                    [2, '||'],
                    [[7], [3, 'mentionHasMore']],
                    [[6], [[7], [3, 'mentionInfoList']], [3, 'length']]
                ]);
                Z([[6], [[7], [3, 'mentionInfoList']], [3, 'length']]);
                Z(z[7]);
                Z([[7], [3, 'mentionHasMore']]);
                Z(z[9]);
                Z(z[10]);
                Z(z[11]);
                Z(z[12]);
                Z([3, 'ecc']);
                Z([[6], [[7], [3, 'item']], [3, 'siteManagerUserNo']]);
                Z([1, 48]);
                Z([[6], [[7], [3, 'item']], [3, 'siteManagerAvatar']]);
                Z([3, 'h']);
                Z([1, false]);
                Z([3, 'handleInputTab']);
                Z([
                    a,
                    [3, 'ec5 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'siteManagerUserNo']],
                        [1, ''],
                        [1, 'b']
                    ]
                ]);
                Z([3, 'handleSetCommissionRateBySiteNo']);
                Z(z[19][2]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'canEditCommissionRate']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'siteManagerUserNo']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'commissionRateMap']], [[6], [[7], [3, 'item']], [3, 'siteNo']]],
                        [[7], [3, 'mentionSetShowRate']]
                    ],
                    [1, null]
                ]);
                Z([3, 'ec6']);
                Z([3, '请输入']);
                Z(z[30]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectTab']],
                    [[6], [[7], [3, 'MENTION_RATE_TYPE']], [3, 'GOODS']]
                ]);
                Z([[6], [[7], [3, 'goodsList']], [3, 'length']]);
                Z([3, 'loadCacheMore']);
                Z([
                    [2, '<'],
                    [[7], [3, 'loadIndex']],
                    [[6], [[7], [3, 'goodsList']], [3, 'length']]
                ]);
                Z(z[9]);
                Z(z[10]);
                Z([[7], [3, 'goodsList']]);
                Z(z[12]);
                Z([
                    [2, '<'],
                    [[7], [3, 'index']],
                    [[7], [3, 'loadIndex']]
                ]);
                Z([3, 'abe']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsImg']]);
                Z([3, 'du6']);
                Z([3, 'adg']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsGroupPurchase']]);
                Z([3, 'z_']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsDesc']]);
                Z(z[71]);
                Z([3, 'dvj']);
                Z([3, 'bjq']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'minPriceInYuan']],
                        [[6], [[7], [3, 'item']], [3, 'maxPriceInYuan']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'goodsGroupPurchase']]
                    ]
                ]);
                Z(z[49]);
                Z([3, 'y4']);
                Z([[6], [[7], [3, 'item']], [3, 'disabled']]);
                Z([3, 'handleFixedChange']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'unique']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'disabled']],
                    [
                        [2, '!'],
                        [[7], [3, 'canEditCommissionRate']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'minSalary']],
                    [1, null]
                ]);
                Z([3, 'dvq']);
                Z(z[56]);
                Z(z[30]);
                Z([3, 'digit']);
                Z(z[49]);
                Z(z[79]);
                Z(z[80]);
                Z([3, 'handlePercentChange']);
                Z(z[86]);
                Z(z[82]);
                Z(z[83]);
                Z(z[84]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'showRate']],
                        [[7], [3, 'goodsCommissionRate']]
                    ],
                    [1, null]
                ]);
                Z(z[56]);
                Z(z[30]);
                Z(z[89]);
                Z([
                    [2, '||'],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'minPriceInYuan']],
                        [[6], [[7], [3, 'item']], [3, 'maxPriceInYuan']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'goodsGroupPurchase']]
                ]);
                Z(z[71]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectTab']],
                            [[6], [[7], [3, 'MENTION_RATE_TYPE']], [3, 'MENTION']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'mentionHasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'mentionInfoList']], [3, 'length']]
                    ]
                ]);
                Z([a, [3, '请先选择'], [[7], [3, 'nickname']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'selectTab']],
                        [[6], [[7], [3, 'MENTION_RATE_TYPE']], [3, 'GOODS']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'goodsList']], [3, 'length']]
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'collectionSiteList']], [3, 'length']],
                    [1, '请先选择商品'],
                    [
                        [2, '+'],
                        [1, '请先选择'],
                        [[7], [3, 'nickname']]
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'collectionSiteList']], [3, 'length']],
                    [1, 'goods'],
                    [1, 'default']
                ]);
                Z([3, '162']);
                Z([[7], [3, 'showSetCommissionRatePopup']]);
                Z([3, 'handleCloseSetCommissionRatePopup']);
                Z([3, 'handleSetAllRate']);
                Z([[7], [3, 'maxCommissionRate']]);
                Z([[7], [3, 'selectTab']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_74_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_74_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_74 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_74 = true;
        var x = ['./packageCreate/pages/setMentionBonus/a/a.wxml', './packageCreate/pages/setMentionBonus/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_74_1();
            var b3MC = _mz(z, 'i', ['bind:cancel', 0, 'bind:confirm', 1, 'cancelText', 1, 'confirmText', 2], [], e, s, gg);
            _(r, b3MC);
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
            var z = gz$gwx10_XC_74_2();
            var x5MC = _n('r');
            _rz(z, x5MC, 'style', 0, e, s, gg);
            var cANC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(x5MC, cANC);
            var o6MC = _v();
            _(x5MC, o6MC);
            if (_oz(z, 2, e, s, gg)) {
                o6MC.wxVkey = 1;
                var oBNC = _n('v');
                _rz(z, oBNC, 'class', 3, e, s, gg);
                var lCNC = _v();
                _(oBNC, lCNC);
                if (_oz(z, 4, e, s, gg)) {
                    lCNC.wxVkey = 1;
                }
                var aDNC = _v();
                _(oBNC, aDNC);
                if (_oz(z, 5, e, s, gg)) {
                    aDNC.wxVkey = 1;
                    var tENC = _n('v');
                    _rz(z, tENC, 'class', 6, e, s, gg);
                    var bGNC = _mz(z, 's', ['bind:loadMore', 7, 'hasMore', 1, 'noMoreText', 2, 'rootMargin', 3], [], e, s, gg);
                    var oHNC = _v();
                    _(bGNC, oHNC);
                    var xINC = function (fKNC, oJNC, cLNC, gg) {
                        var oNNC = _v();
                        _(cLNC, oNNC);
                        if (_oz(z, 13, fKNC, oJNC, gg)) {
                            oNNC.wxVkey = 1;
                            var cONC = _n('v');
                            _rz(z, cONC, 'class', 14, fKNC, oJNC, gg);
                            var oPNC = _v();
                            _(cONC, oPNC);
                            if (_oz(z, 15, fKNC, oJNC, gg)) {
                                oPNC.wxVkey = 1;
                                var lQNC = _mz(
                                    z,
                                    'f3',
                                    [
                                        'customInput',
                                        -1,
                                        'focus',
                                        -1,
                                        'bindblur',
                                        16,
                                        'bindinput',
                                        1,
                                        'data-maxlength',
                                        2,
                                        'data-path',
                                        3,
                                        'inputValue',
                                        4,
                                        'inputareaClass',
                                        5,
                                        'type',
                                        6
                                    ],
                                    [],
                                    fKNC,
                                    oJNC,
                                    gg
                                );
                                _(oPNC, lQNC);
                            }
                            var aRNC = _mz(
                                z,
                                'f3',
                                [
                                    'customInput',
                                    -1,
                                    'focus',
                                    -1,
                                    'bindblur',
                                    23,
                                    'bindinput',
                                    1,
                                    'data-maxlength',
                                    2,
                                    'data-path',
                                    3,
                                    'inputValue',
                                    4,
                                    'inputareaClass',
                                    5,
                                    'placeholder',
                                    6,
                                    'placeholderStyle',
                                    7
                                ],
                                [],
                                fKNC,
                                oJNC,
                                gg
                            );
                            _(cONC, aRNC);
                            oPNC.wxXCkey = 1;
                            oPNC.wxXCkey = 3;
                            _(oNNC, cONC);
                        }
                        oNNC.wxXCkey = 1;
                        oNNC.wxXCkey = 3;
                        return cLNC;
                    };
                    oHNC.wxXCkey = 4;
                    _2z(z, 11, xINC, e, s, gg, oHNC, 'item', 'index', 'unique');
                    _(tENC, bGNC);
                    var eFNC = _v();
                    _(tENC, eFNC);
                    if (_oz(z, 31, e, s, gg)) {
                        eFNC.wxVkey = 1;
                    }
                    eFNC.wxXCkey = 1;
                    _(aDNC, tENC);
                }
                lCNC.wxXCkey = 1;
                aDNC.wxXCkey = 1;
                aDNC.wxXCkey = 3;
                _(o6MC, oBNC);
            }
            var f7MC = _v();
            _(x5MC, f7MC);
            if (_oz(z, 32, e, s, gg)) {
                f7MC.wxVkey = 1;
                var tSNC = _n('v');
                _rz(z, tSNC, 'class', 33, e, s, gg);
                var eTNC = _v();
                _(tSNC, eTNC);
                if (_oz(z, 34, e, s, gg)) {
                    eTNC.wxVkey = 1;
                    var oVNC = _v();
                    _(eTNC, oVNC);
                    if (_oz(z, 35, e, s, gg)) {
                        oVNC.wxVkey = 1;
                        var xWNC = _v();
                        _(oVNC, xWNC);
                        if (_oz(z, 36, e, s, gg)) {
                            xWNC.wxVkey = 1;
                        }
                        var oXNC = _mz(z, 's', ['bind:loadMore', 37, 'hasMore', 1, 'noMoreText', 2, 'rootMargin', 3], [], e, s, gg);
                        var fYNC = _v();
                        _(oXNC, fYNC);
                        var cZNC = function (o2NC, h1NC, c3NC, gg) {
                            var l5NC = _n('v');
                            _rz(z, l5NC, 'class', 43, o2NC, h1NC, gg);
                            var a6NC = _v();
                            _(l5NC, a6NC);
                            if (_oz(z, 44, o2NC, h1NC, gg)) {
                                a6NC.wxVkey = 1;
                                var t7NC = _mz(z, 'a', ['resizeWidth', 45, 'src', 1, 'vClass', 2, 'webp', 3], [], o2NC, h1NC, gg);
                                _(a6NC, t7NC);
                            } else {
                                a6NC.wxVkey = 2;
                            }
                            var e8NC = _mz(z, 'v', ['bind:tap', 49, 'class', 1], [], o2NC, h1NC, gg);
                            var b9NC = _mz(
                                z,
                                'f3',
                                ['focus', -1, 'bindblur', 51, 'data-unique', 1, 'disabled', 2, 'inputValue', 3, 'inputareaClass', 4, 'placeholder', 5, 'placeholderStyle', 6],
                                [],
                                o2NC,
                                h1NC,
                                gg
                            );
                            _(e8NC, b9NC);
                            _(l5NC, e8NC);
                            a6NC.wxXCkey = 1;
                            a6NC.wxXCkey = 3;
                            _(c3NC, l5NC);
                            return c3NC;
                        };
                        fYNC.wxXCkey = 4;
                        _2z(z, 41, cZNC, e, s, gg, fYNC, 'item', 'index', 'unique');
                        _(oVNC, oXNC);
                        xWNC.wxXCkey = 1;
                    }
                    oVNC.wxXCkey = 1;
                    oVNC.wxXCkey = 3;
                }
                var bUNC = _v();
                _(tSNC, bUNC);
                if (_oz(z, 58, e, s, gg)) {
                    bUNC.wxVkey = 1;
                    var o0NC = _v();
                    _(bUNC, o0NC);
                    if (_oz(z, 59, e, s, gg)) {
                        o0NC.wxVkey = 1;
                        var xAOC = _mz(z, 's', ['bind:loadMore', 60, 'hasMore', 1, 'noMoreText', 2, 'rootMargin', 3], [], e, s, gg);
                        var oBOC = _v();
                        _(xAOC, oBOC);
                        var fCOC = function (hEOC, cDOC, oFOC, gg) {
                            var oHOC = _v();
                            _(oFOC, oHOC);
                            if (_oz(z, 66, hEOC, cDOC, gg)) {
                                oHOC.wxVkey = 1;
                                var lIOC = _n('v');
                                _rz(z, lIOC, 'class', 67, hEOC, cDOC, gg);
                                var aJOC = _mz(z, 'a', ['src', 68, 'vClass', 1], [], hEOC, cDOC, gg);
                                _(lIOC, aJOC);
                                var tKOC = _n('v');
                                _rz(z, tKOC, 'class', 70, hEOC, cDOC, gg);
                                var eLOC = _v();
                                _(tKOC, eLOC);
                                if (_oz(z, 71, hEOC, cDOC, gg)) {
                                    eLOC.wxVkey = 1;
                                }
                                var bMOC = _n('v');
                                _rz(z, bMOC, 'class', 72, hEOC, cDOC, gg);
                                var oNOC = _v();
                                _(bMOC, oNOC);
                                if (_oz(z, 73, hEOC, cDOC, gg)) {
                                    oNOC.wxVkey = 1;
                                }
                                var xOOC = _v();
                                _(bMOC, xOOC);
                                if (_oz(z, 74, hEOC, cDOC, gg)) {
                                    xOOC.wxVkey = 1;
                                }
                                var oPOC = _n('v');
                                _rz(z, oPOC, 'class', 75, hEOC, cDOC, gg);
                                var hSOC = _n('v');
                                _rz(z, hSOC, 'class', 76, hEOC, cDOC, gg);
                                var oTOC = _v();
                                _(hSOC, oTOC);
                                if (_oz(z, 77, hEOC, cDOC, gg)) {
                                    oTOC.wxVkey = 1;
                                    var cUOC = _mz(z, 'v', ['bind:tap', 78, 'class', 1, 'data-disabled', 2], [], hEOC, cDOC, gg);
                                    var oVOC = _mz(
                                        z,
                                        'f3',
                                        [
                                            'focus',
                                            -1,
                                            'bindblur',
                                            81,
                                            'data-index',
                                            1,
                                            'data-unique',
                                            2,
                                            'disabled',
                                            3,
                                            'inputValue',
                                            4,
                                            'inputareaClass',
                                            5,
                                            'placeholder',
                                            6,
                                            'placeholderStyle',
                                            7,
                                            'type',
                                            8
                                        ],
                                        [],
                                        hEOC,
                                        cDOC,
                                        gg
                                    );
                                    _(cUOC, oVOC);
                                    _(oTOC, cUOC);
                                }
                                var lWOC = _mz(z, 'v', ['bind:tap', 90, 'class', 1, 'data-disabled', 2], [], hEOC, cDOC, gg);
                                var aXOC = _mz(
                                    z,
                                    'f3',
                                    [
                                        'focus',
                                        -1,
                                        'bindblur',
                                        93,
                                        'class',
                                        1,
                                        'data-index',
                                        2,
                                        'data-unique',
                                        3,
                                        'disabled',
                                        4,
                                        'inputValue',
                                        5,
                                        'placeholder',
                                        6,
                                        'placeholderStyle',
                                        7,
                                        'type',
                                        8
                                    ],
                                    [],
                                    hEOC,
                                    cDOC,
                                    gg
                                );
                                _(lWOC, aXOC);
                                _(hSOC, lWOC);
                                oTOC.wxXCkey = 1;
                                oTOC.wxXCkey = 3;
                                _(oPOC, hSOC);
                                var fQOC = _v();
                                _(oPOC, fQOC);
                                if (_oz(z, 102, hEOC, cDOC, gg)) {
                                    fQOC.wxVkey = 1;
                                }
                                var cROC = _v();
                                _(oPOC, cROC);
                                if (_oz(z, 103, hEOC, cDOC, gg)) {
                                    cROC.wxVkey = 1;
                                }
                                fQOC.wxXCkey = 1;
                                cROC.wxXCkey = 1;
                                _(bMOC, oPOC);
                                oNOC.wxXCkey = 1;
                                xOOC.wxXCkey = 1;
                                _(tKOC, bMOC);
                                eLOC.wxXCkey = 1;
                                _(lIOC, tKOC);
                                _(oHOC, lIOC);
                            }
                            oHOC.wxXCkey = 1;
                            oHOC.wxXCkey = 3;
                            return oFOC;
                        };
                        oBOC.wxXCkey = 4;
                        _2z(z, 64, fCOC, e, s, gg, oBOC, 'item', 'index', 'unique');
                        _(o0NC, xAOC);
                    }
                    o0NC.wxXCkey = 1;
                    o0NC.wxXCkey = 3;
                }
                eTNC.wxXCkey = 1;
                eTNC.wxXCkey = 3;
                bUNC.wxXCkey = 1;
                bUNC.wxXCkey = 3;
                _(f7MC, tSNC);
            }
            var c8MC = _v();
            _(x5MC, c8MC);
            if (_oz(z, 104, e, s, gg)) {
                c8MC.wxVkey = 1;
                var tYOC = _n('bw');
                _rz(z, tYOC, 'hintText', 105, e, s, gg);
                _(c8MC, tYOC);
            }
            var h9MC = _v();
            _(x5MC, h9MC);
            if (_oz(z, 106, e, s, gg)) {
                h9MC.wxVkey = 1;
                var eZOC = _mz(z, 'bw', ['hintText', 107, 'type', 1], [], e, s, gg);
                _(h9MC, eZOC);
            }
            var b1OC = _n('t');
            _rz(z, b1OC, 'deltaHeight', 109, e, s, gg);
            _(x5MC, b1OC);
            var o2OC = _n('t');
            _(x5MC, o2OC);
            var o0MC = _v();
            _(x5MC, o0MC);
            if (_oz(z, 110, e, s, gg)) {
                o0MC.wxVkey = 1;
                var x3OC = _mz(z, 'lq', ['bind:cancel', 111, 'bind:confirm', 1, 'maxCommissionRate', 2, 'selectTab', 3], [], e, s, gg);
                _(o0MC, x3OC);
            }
            o6MC.wxXCkey = 1;
            o6MC.wxXCkey = 3;
            f7MC.wxXCkey = 1;
            f7MC.wxXCkey = 3;
            c8MC.wxXCkey = 1;
            c8MC.wxXCkey = 3;
            h9MC.wxXCkey = 1;
            h9MC.wxXCkey = 3;
            o0MC.wxXCkey = 1;
            o0MC.wxXCkey = 3;
            _(r, x5MC);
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
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx10_XC_74';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                try {
                    main(env, {}, root, global);
                    _tsd(root);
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
    $gwx10_XC_74();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/setMentionBonus/a/a.wxml'] = [$gwx10_XC_74, './packageCreate/pages/setMentionBonus/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/setMentionBonus/a/a.wxml'] = $gwx10_XC_74('./packageCreate/pages/setMentionBonus/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/setMentionBonus/index.wxml'] = [$gwx10_XC_74, './packageCreate/pages/setMentionBonus/index.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/setMentionBonus/index.wxml'] = $gwx10_XC_74('./packageCreate/pages/setMentionBonus/index.wxml');
}
__wxRoute = 'packageCreate/pages/setMentionBonus/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/setMentionBonus/a/a.js';
define(
    'packageCreate/pages/setMentionBonus/a/a.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var e = require('../../../c');
        var i = require('../../../../c');
        require('../../../../n/bh/a');
        var a = /^\d+(\.\d{0,})?$/;
        (0, i.p)({
            p: {
                rate: [0, ''],
                maxCommissionRate: [1, e.aD],
                selectTab: [1, e.bl.MENTION]
            },
            d: {
                MENTION_RATE_TYPE: e.bl
            },
            m: {
                inputChange(e) {
                    var { value: i } = e.detail;
                    this.s({
                        rate: i
                    });
                },
                Gw(e) {
                    var i = e.detail.value;
                    var a = this.Gx(i);
                    this.s({
                        rate: a
                    });
                },
                cancel() {
                    this.t('cancel');
                },
                Gx(e) {
                    var { maxCommissionRate: t } = this;
                    var r = 0;
                    if (((e = e.trim().replace(/(\.)+/g, '.')) || 0 === e) && a.test(e)) {
                        var s = e.split('');
                        if (s.includes('.')) {
                            var n = s.indexOf('.');
                            r = +('' + +s.slice(0, n).join('') + s.slice(n, n + 2).join(''));
                        } else {
                            r = +e;
                        }
                        if (r > t) {
                            r = t;
                            (0, i.h)({
                                title: '佣金比例最高不可超过' + t + '%',
                                icon: 'none'
                            });
                        }
                    }
                    return r;
                },
                confirm() {
                    var { rate: e } = this;
                    var i = this.Gx(e);
                    this.t('confirm', {
                        rate: i
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/setMentionBonus/a/a.js'
    }
);
require('./packageCreate/pages/setMentionBonus/a/a.js');
__wxRoute = 'packageCreate/pages/setMentionBonus/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/setMentionBonus/index.js';
define(
    'packageCreate/pages/setMentionBonus/index.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var t = require('../../../@babel/runtime/a');
        var e = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        var a = require('../../$/a5');
        var o = require('../../c');
        var n = (0, i.u)('wx/31ea');
        var s = /^\d+(\.\d{0,})?$/;
        var l = [
            {
                name: '按自提点管理员发佣金',
                value: o.bl.MENTION
            },
            {
                name: '按商品发佣金',
                value: o.bl.GOODS
            }
        ];
        (0, a.p)({
            pageProperties: o.dS,
            mixins: [i.gf, i.gl, i.hm],
            packageData: {},
            editCommissionRateMsg: '',
            batchIndex: 1,
            staticData: {
                needCheckDelayCommissionValid: true
            },
            data: {
                TABLIST: l,
                loadIndex: 10,
                MENTION_RATE_TYPE: o.bl,
                maxCommissionRate: o.aD,
                canEditCommissionRate: true,
                canModifyCommissionType: false,
                showExplain: false,
                useExplain: false,
                isDelayCommission: false,
                selectTab: null,
                showSetCommissionRatePopup: false,
                isExpended: false,
                mentionHasMore: true,
                mentionInfoList: [],
                simpleSelfSiteInfoList: [],
                mentionInfoMap: {},
                localMentionMap: {},
                nickname: '自提点',
                collectionSiteList: [],
                mentionSetShowRate: 0,
                commissionRateMap: {},
                goodsList: [],
                goodsCommissionRate: 0,
                distributionInfo: {}
            },
            onLoadNoLogin() {
                this.loadMentionData = (0, i.bM)(this.loadMentionData);
            },
            onLoad() {
                var { is_modify: t, is_preview_modify: e, sub_activity_type: a } = this.$query;
                var o = parseInt(a, 10) === i.S.COMMUNITY_PUBLIC;
                var n = {
                    canModifyCommissionType: !(t && !e),
                    isNearbyGroup: o,
                    nickname: o ? '服务小区' : '自提点',
                    title: o ? '选择小区' : '自提点佣金设置'
                };
                if (o) {
                    Object.assign(n, {
                        showExplain: true,
                        useExplain: true
                    });
                }
                this.setData(n);
                this.$eventChannel.on(15, (t) => {
                    var { siteNo: e } = t;
                    var { collectionSiteList: i } = this;
                    if (i && i.some((t) => t.siteNo === e)) {
                        this.handleOnGetCollectionSiteList({
                            collectionSiteList: i.filter((t) => t.siteNo !== e)
                        });
                    }
                });
                if (this.cancelSetMentionRate) {
                    this.cancelSetMentionRate();
                }
                this.cancelSetMentionRate = i.J.listen(89, this.handleOnSetMentionRate.bind(this));
                if (this.cancelGetCollectionSiteList) {
                    this.cancelGetCollectionSiteList();
                }
                this.cancelGetCollectionSiteList = i.J.listen(60, this.handleOnGetCollectionSiteList.bind(this));
            },
            onShow() {
                this.loadAllMentionNo();
            },
            onUnload() {
                i.J.cancelEvent(89);
                if (this.cancelSetMentionRate) {
                    this.cancelSetMentionRate();
                }
                i.J.cancelEvent(60);
                if (this.cancelGetCollectionSiteList) {
                    this.cancelGetCollectionSiteList();
                }
                if (this.loadingLock) {
                    clearTimeout(this.loadingLock);
                }
            },
            handleOnSetMentionRate(t) {
                var {
                    goodsList: a = [],
                    activityType: s,
                    distributionType: l,
                    collectionSiteList: r = [],
                    setMentionFromCreate: m = false,
                    maxCommissionRate: c,
                    distributionInfo: h,
                    selfPickCommissionType: d,
                    isDelayCommission: u,
                    showSiteManagerUserNo: p = false,
                    mentionManagerEnabled: S = true
                } = t;
                var { commissionRateMap: g } = this;
                var M = l === o.aL.COPY_STATIC;
                c ||
                    (0, o.V)().then((t) => {
                        this.setData({
                            maxCommissionRate: t
                        });
                    });
                a.sort((t, e) => {
                    var i = t.goodsGroupPurchase ? 1 : 0;
                    return (e.goodsGroupPurchase ? 1 : 0) - i;
                });
                var f = (a || []).map((t) => {
                    var { galleryUrl: e = [], skuList: a } = t;
                    t.goodsImg = (e[0] && e[0].url) || n;
                    var s = (t.skuList || []).some((t) => {
                        var { priceInYuan: e, groupPrice: i } = t;
                        return +e < o.aR || !!(i && +i < 100 * o.aR) || void 0;
                    });
                    var l = [];
                    var r = [];
                    (a || []).forEach((t) => {
                        l.push(Number(t.priceInYuan));
                        if (t.groupPrice) {
                            r.push(t.groupPrice);
                        }
                    });
                    var m = Math.min(...l);
                    var c = Math.max(...l);
                    t.minPriceInYuan = String(m);
                    t.maxPriceInYuan = String(c);
                    t.minFmtPrice = m;
                    t.maxFmtPrice = c;
                    t.showRate = +(t.mentionSetShowRate || 0).toFixed(1);
                    t.minSalary = +i.N.price((h[t.unique] / 1000 || t.mentionSetShowRate || 0) * m, 100);
                    t.maxSalary = +i.N.price((h[t.unique] / 1000 || t.mentionSetShowRate || 0) * c, 100);
                    h[t.unique] = +(1000 * (t.mentionSetShowRate || 0)).toFixed(0);
                    t.disabled = s;
                    if (r.length > 0) {
                        t.minGroupBuyPriceInYuan = i.N.price(Math.min(...r), 100);
                        t.maxGroupBuyPriceInYuan = i.N.price(Math.max(...r), 100);
                        t.minGroupBuySalary = i.N.price((t.mentionSetShowRate || 0) * t.minGroupBuyPriceInYuan, 100);
                        t.maxGroupBuySalary = i.N.price((t.mentionSetShowRate || 0) * t.maxGroupBuyPriceInYuan, 100);
                    }
                    return t;
                });
                Object.assign(this.packageData, {
                    showSiteManagerUserNo: p,
                    mentionManagerEnabled: S,
                    setMentionFromCreate: m
                });
                var R = true;
                this.$scene_activity_no
                    ? ((R = false), (this.editCommissionRateMsg = '团管理员不支持修改自提点佣金'))
                    : M
                    ? ((R = false), (this.editCommissionRateMsg = '已设置复制帮卖团，无法支持自提点佣金'))
                    : a.some((t) => t.goodsStepPrice) && ((R = false), (this.editCommissionRateMsg = '阶梯价商品不支持设置自提点佣金'));
                this.staticData.needCheckDelayCommissionValid = l === o.aL.UNSET;
                this.setData(
                    e(
                        {
                            isDelayCommission: u,
                            goodsList: f,
                            maxCommissionRate: c,
                            distributionInfo: h,
                            commissionRateMap: g,
                            showExplain: l === o.aL.UNSET && s !== i.cm.DISTRIBUTION_HELPER,
                            selectTab: d,
                            canEditCommissionRate: R
                        },
                        this.handleCollectionSiteListChange(r)
                    )
                );
            },
            loadCacheMore() {
                this.setData({
                    loadIndex: this.loadIndex + 10
                });
            },
            handleCollectionSiteListChange(t) {
                var { commissionRateMap: e } = this;
                var a = this.useExplain;
                var o = {};
                t.forEach((t) => {
                    var { siteNo: n, commissionRate: s, tip: l, startDeliveryNumber: r } = t;
                    if (s) {
                        e[n] = s / 1000;
                    }
                    l = void 0 === l ? (0, i.k)(this.localMentionMap, n + '.tip') || '' : l;
                    r = (r = void 0 === r ? (0, i.k)(this.localMentionMap, n + '.startDeliveryNumber') || '' : r) > 0 ? r : '';
                    o[n] = {
                        tip: l,
                        startDeliveryNumber: r
                    };
                    if (l || r) {
                        a = true;
                    }
                });
                var n = {
                    confirmDisabled: t.length <= 0,
                    collectionSiteList: t,
                    useExplain: a,
                    mentionHasMore: !!t.length,
                    localMentionMap: o
                };
                if (t.length) {
                    Object.assign(n, {
                        mentionInfoList: []
                    });
                }
                return n;
            },
            handleOnGetCollectionSiteList(t) {
                var { collectionSiteList: e } = t;
                var i = this.handleCollectionSiteListChange(e);
                e.length ? ((this.batchIndex = 1), this.setData(i), this.loadMentionData()) : this.setData(i);
            },
            loadAllMentionNo: (0, i._)(function () {
                var that = this;
                return (0, i.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, o.dQ),
                                {},
                                {
                                    data: {
                                        page_num: 1,
                                        page_size: 500
                                    }
                                }
                            )
                        )
                        .catch(i.e),
                    function (e) {
                        var a = (0, i.k)(e, 'result.simpleSelfSiteInfoList') || [];
                        var { mentionInfoMap: o, commissionRateMap: n } = that;
                        a.map((t) => {
                            o[t.siteNo] = t;
                            if (t.siteManagerUserNo && !n[t.siteNo] && 0 !== n[t.siteNo]) {
                                n[t.siteNo] = null;
                            }
                        });
                        that.setData({
                            simpleSelfSiteInfoList: a,
                            mentionInfoMap: o,
                            commissionRateMap: n
                        });
                    }
                );
            }),
            loadMentionData: (0, i._)(function () {
                var that = this;
                var { mentionInfoList: a = [], collectionSiteList: o = [] } = that;
                that.$showLoading({
                    title: '加载中...'
                });
                var n = o.length > 40 * that.batchIndex ? 40 * that.batchIndex : o.length;
                return (0, i.n)(
                    (0, i.o)(function () {
                        return (0, i.f)(
                            that.$baseRequest(
                                e(
                                    e({}, i.ft),
                                    {},
                                    {
                                        data: {
                                            collectionSiteNos: o.slice(40 * (that.batchIndex - 1), n).map((t) => t.siteNo)
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                var { addressInfoVos: i = [] } = (e || {}).result || {};
                                var n = (1 === that.batchIndex ? [] : a).concat(i);
                                that.setData({
                                    mentionInfoList: n,
                                    mentionHasMore: n.length < o.length
                                });
                                that.batchIndex++;
                            }
                        );
                    }, i.q),
                    function () {
                        that.$hideLoading();
                    }
                );
            }),
            handleCommissionCheck(t) {
                if (this.canModifyCommissionType) {
                    var { value: e } = (0, i.g)(t);
                    this.setData({
                        isDelayCommission: !!e
                    });
                } else {
                    (0, i.h)({
                        title: '已发布的团购不允许修改佣金发放方式',
                        icon: 'none'
                    });
                }
            },
            handleTabSelect(t) {
                var { value: e } = (0, i.g)(t);
                this.setData({
                    selectTab: e
                });
            },
            handleShowSetCommissionRatePopup() {
                if (this._commissionRateEditAspect()) {
                    this.setData({
                        showSetCommissionRatePopup: true
                    });
                }
            },
            handleCloseSetCommissionRatePopup() {
                this.setData({
                    showSetCommissionRatePopup: false
                });
            },
            handleSetAllRate(t) {
                var { rate: e } = (0, i.g)(t);
                if (e || 0 === e) {
                    var { selectTab: a, goodsList: n, distributionInfo: s, commissionRateMap: l } = this;
                    var r = {
                        showSetCommissionRatePopup: false
                    };
                    if (a === o.bl.MENTION) {
                        var m = Object.keys(l);
                        var c = l;
                        for (var h of m) {
                            c[h] = e;
                        }
                        r.mentionSetShowRate = e;
                        r.commissionRateMap = c;
                    } else {
                        if (a === o.bl.GOODS) {
                            n.forEach((t, i) => {
                                this._setGoodsRate(i, e, e);
                            });
                            r.goodsCommissionRate = e;
                            r.goodsList = n;
                            r.distributionInfo = s;
                        }
                    }
                    this.setData(r);
                } else {
                    this.setData({
                        showSetCommissionRatePopup: false
                    });
                }
            },
            handleSetCommissionRateBySiteNo(e) {
                if (this._commissionRateEditAspect()) {
                    var { unique: a, value: o } = (0, i.g)(e);
                    var n = o || 0;
                    var { maxCommissionRate: s } = this;
                    parseFloat(n) < s
                        ? this.setData(t({}, 'commissionRateMap.' + a, parseFloat(n) || 0))
                        : (this.setData(t({}, 'commissionRateMap.' + a, s)),
                          (0, i.h)({
                              title: '佣金比例最高不可超过' + s + '%',
                              icon: 'none'
                          }));
                }
            },
            handleInputTab(t) {
                if (this._commissionRateEditAspect()) {
                    var { disabled: e } = (0, i.g)(t);
                    if (e) {
                        (0, i.h)({
                            title: '团购价低于' + o.aR + '元的商品，暂不支持分佣',
                            icon: 'none'
                        });
                    }
                }
            },
            handleFixedChange(t) {
                var { goodsList: e, distributionInfo: a, maxCommissionRate: o } = this;
                var { index: n, unique: l, value: r } = (0, i.g)(t);
                var m = (r || '').trim().replace(/(\.)+/g, '.');
                var c = 0;
                var h = 0;
                var d = 0;
                if (m && s.test(m)) {
                    c = Math.floor(100 * m) / 100;
                    h = Math.floor((m / e[n].minFmtPrice) * 1000) / 10;
                    d = Math.floor((m / e[n].minFmtPrice) * 100000) / 1000;
                    if (h > o) {
                        (c = i.N.price(o * e[n].minFmtPrice, 100)),
                            (h = o),
                            (d = o),
                            (0, i.h)({
                                title: '佣金比例最高不可超过' + o + '%',
                                icon: 'none'
                            });
                    }
                }
                e[n].minSalary = c;
                e[n].maxSalary = c;
                e[n].mentionSetShowRate = d;
                e[n].showRate = h;
                a[l] = +(1000 * d).toFixed(0);
                this.setData({
                    goodsList: e,
                    distributionInfo: a
                });
            },
            handlePercentChange(t) {
                var { goodsList: e, distributionInfo: a, maxCommissionRate: o } = this;
                var { index: n, value: l } = (0, i.g)(t);
                var r = (l || '').trim().replace(/(\.)+/g, '.');
                var m = 0;
                var c = 0;
                if (r && s.test(r)) {
                    var h = r.split('');
                    if (h.includes('.')) {
                        var d = h.indexOf('.');
                        var u = +h.slice(0, d).join('');
                        m = +('' + u + h.slice(d, d + 2).join(''));
                        c = +('' + u + h.slice(d, d + 4).join(''));
                    } else {
                        m = +r;
                        c = +r;
                    }
                    if (m > o) {
                        m = o;
                        c = o;
                        (0, i.h)({
                            title: '佣金比例最高不可超过' + o + '%',
                            icon: 'none'
                        });
                    }
                }
                this._setGoodsRate(n, m, c);
                this.setData({
                    goodsList: e,
                    distributionInfo: a
                });
            },
            gotoSelectMentionSites() {
                var { collectionSiteList: t, simpleSelfSiteInfoList: a } = this;
                i.J.cancelEvent(61);
                i.J.trigger(
                    61,
                    e(
                        e({}, this.packageData),
                        {},
                        {
                            collectionSiteList: t,
                            simpleSelfSiteInfoList: a
                        }
                    )
                );
                (0, i.O)({
                    url: i.L.setMention,
                    params: {
                        collection_activity_no: this.$query.collection_activity_no || '',
                        sub_activity_type: this.$query.sub_activity_type || ''
                    }
                });
            },
            submitData() {
                var {
                    distributionInfo: t,
                    isDelayCommission: a,
                    confirmDisabled: n,
                    selectTab: s,
                    collectionSiteList: l,
                    commissionRateMap: r,
                    mentionSetShowRate: m,
                    mentionInfoMap: c,
                    localMentionMap: h,
                    useExplain: d,
                    showExplain: u,
                    isNearbyGroup: p
                } = this;
                if (n) {
                    (0, i.h)({
                        title: '至少选择一个用户自提点才能发布团购',
                        icon: 'none'
                    });
                } else {
                    if (this.staticData.needCheckDelayCommissionValid && a && s === o.bl.MENTION) {
                        var [S, g] = l.reduce(
                            (t, e) => {
                                var { siteNo: i } = e;
                                if (c[i]) {
                                    t[0] = t[0] || c[i].siteManagerUserNo;
                                    t[1] = t[1] || m || r[i];
                                }
                                return t;
                            },
                            [false, false]
                        );
                        if (!S) {
                            return void (0, i.h)({
                                title: '您已改变分佣方式，但未设置自提点管理员',
                                icon: 'none'
                            });
                        }
                        if (!g) {
                            return void (0, i.h)({
                                title: '您已改变分佣方式，但未设置佣金',
                                icon: 'none'
                            });
                        }
                    }
                    var M = l.map((t) => {
                        var { siteNo: e } = t;
                        var a = {
                            siteNo: e,
                            tip: (d && (0, i.k)(h, e + '.tip')) || '',
                            startDeliveryNumber: d && p ? (0, i.k)(h, e + '.startDeliveryNumber') : ''
                        };
                        if (s === o.bl.MENTION) {
                            r[e]
                                ? Object.assign(a, {
                                      commissionRate: parseInt(1000 * r[e], 10) || 0
                                  })
                                : m &&
                                  c[e] &&
                                  c[e].siteManagerUserNo &&
                                  Object.assign(a, {
                                      commissionRate: parseInt(1000 * m, 10) || 0
                                  });
                        }
                        return a;
                    });
                    if (u && d) {
                        if (!p && !M.some((t) => t.tip || t.startDeliveryNumber)) {
                            return this.$showToast({
                                title: '至少填写一个自提点说明'
                            });
                        }
                        if (
                            M.some((t) => {
                                var { startDeliveryNumber: e } = t;
                                return e && !(e <= 9999 && 1 <= e);
                            })
                        ) {
                            return this.$showToast({
                                title: '起送件数范围1~9999'
                            });
                        }
                    }
                    i.J.cancelEvent(90);
                    i.J.triggerOnce(90, {
                        distributionInfo: t,
                        isDelayCommission: a,
                        selfPickCommissionType: s,
                        collectionSiteList: M.map((t) =>
                            e(
                                e({}, t),
                                {},
                                {
                                    startDeliveryNumber: parseInt(t.startDeliveryNumber) || -1
                                }
                            )
                        )
                    });
                    (0, i.dy)();
                }
            },
            _setGoodsRate(t, e, a) {
                var { goodsList: o, distributionInfo: n } = this;
                o[t].minSalary = i.N.price(a * o[t].minFmtPrice, 100);
                o[t].maxSalary = i.N.price(a * o[t].maxFmtPrice, 100);
                o[t].minGroupBuySalary = i.N.price(a * o[t].minGroupBuyPriceInYuan, 100);
                o[t].maxGroupBuySalary = i.N.price(a * o[t].maxGroupBuyPriceInYuan, 100);
                o[t].mentionSetShowRate = a;
                o[t].showRate = e;
                n[o[t].unique] = +(1000 * a).toFixed(0);
            },
            _commissionRateEditAspect() {
                return (
                    !this.editCommissionRateMsg ||
                    ((0, i.h)({
                        title: this.editCommissionRateMsg,
                        icon: 'none'
                    }),
                    false)
                );
            },
            handleSwitchUseExplain() {
                var { useExplain: t, mentionInfoList: e, nickname: i } = this;
                if (!t && !e.length) {
                    return this.$showToast({
                        title: '请先选择' + i
                    });
                }
                this.setData({
                    useExplain: !t
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/setMentionBonus/index.js'
    }
);
require('./packageCreate/pages/setMentionBonus/index.js');
