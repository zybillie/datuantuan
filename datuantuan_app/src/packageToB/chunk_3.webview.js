$gwx7_XC_37 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_37 || [];
        function gz$gwx7_XC_37_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_37_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_37_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_37_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'show']],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'activityFeedList']], [3, 'length']],
                        [[7], [3, 'showEmptyList']]
                    ]
                ]);
                Z([3, 'hot-feeds external-class']);
                Z([[7], [3, 'customHotFeedsHeader']]);
                Z([3, 'header']);
                Z([[7], [3, 'inAllFollowerGray']]);
                Z([3, 'abx']);
                Z([3, 'abu']);
                Z([3, 'abv']);
                Z([3, 'abw']);
                Z([3, '团长更多好货']);
                Z([[6], [[7], [3, 'activityFeedList']], [3, 'length']]);
                Z([3, 'loadHotFeeds']);
                Z([[7], [3, 'hasMoreHotFeeds']]);
                Z([[7], [3, 'isLoadingHotFeeds']]);
                Z([3, 'transparent']);
                Z([3, '没有更多团购了']);
                Z([1, 250]);
                Z([3, 'hotFeedsActivity']);
                Z([[7], [3, 'activityFeedList']]);
                Z([3, 'index']);
                Z([3, 'navToGroupDetail']);
                Z([3, 'aby']);
                Z([[7], [3, 'index']]);
                Z([3, 'fb']);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'activityNo']]);
                Z([3, 'abz']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'hotFeedsActivity']], [3, 'subActivityType']],
                        [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'LOTTERY']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'hotFeedsActivity']], [3, 'subActivityType']],
                        [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'SIGN_UP']]
                    ]
                ]);
                Z([
                    a,
                    [3, 'ab0 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'hotFeedsActivity']], [3, 'subActivityType']],
                            [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'LOTTERY']]
                        ],
                        [1, 'ab1'],
                        [1, '']
                    ]
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'hotFeedsActivity']], [3, 'subActivityType']],
                            [[6], [[7], [3, 'SUB_ACTIVITY_TYPE']], [3, 'LOTTERY']]
                        ],
                        [1, '抽奖'],
                        [1, '报名']
                    ]
                ]);
                Z([a, [3, ' '], [[6], [[7], [3, 'hotFeedsActivity']], [3, 'activityTitle']], [3, ' ']]);
                Z([3, 'ab2']);
                Z([3, 'ab3']);
                Z([3, '¥']);
                Z([3, 'ab4']);
                Z([a, [[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPriceRange']]]);
                Z([3, 'ab5']);
                Z([a, [[6], [[7], [3, 'hotFeedsActivity']], [3, 'participateCount']], [3, '次跟团']]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'hotFeedsActivity']], [3, 'discountInfoList']], [3, 'length']],
                    [[6], [[7], [3, 'hotFeedsActivity']], [3, 'redPacketGroup']]
                ]);
                Z([3, 'ab6']);
                Z([3, 'j0']);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'redPacketGroup']]);
                Z([3, 'ab7']);
                Z([3, 'coupon']);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'discountInfoList']]);
                Z(z[19]);
                Z([
                    a,
                    [3, 'dd '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'coupon']], [3, 'isFirstRedPacket']],
                        [1, 'ab8'],
                        [1, '']
                    ]
                ]);
                Z([a, z[29][1], [[6], [[7], [3, 'coupon']], [3, 'discountDesc']], z[29][1]]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPicList']],
                    [[6], [[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPicList']], [3, 'length']]
                ]);
                Z([3, 'ab9']);
                Z([[6], [[7], [3, 'hotFeedsActivity']], [3, 'goodsPicList']]);
                Z(z[19]);
                Z([3, 'ab_']);
                Z([3, 'ab-']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'picUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'img']], [3, 'type']],
                        [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'img']], [3, 'picUrl']]
                ]);
                Z([3, 'aca']);
                Z([[7], [3, 'showEmptyList']]);
                Z([3, 'acb']);
                Z([3, 'acc']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_37_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_37_1;
        }
        function gz$gwx7_XC_37_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_37_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_37_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_37_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'y_']);
                Z([3, 'y-']);
                Z([[7], [3, 'showQuantity']]);
                Z([3, 'za']);
                Z([
                    a,
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [[7], [3, 'verifyCode']],
                    [[7], [3, 'deliverAddress']]
                ]);
                Z([3, 'zb']);
                Z([[7], [3, 'verifyCode']]);
                Z([3, 'zc']);
                Z([3, '取件码']);
                Z([a, [[7], [3, 'verifyCode']]]);
                Z([[7], [3, 'deliverAddress']]);
                Z([3, 'zd']);
                Z([a, [[7], [3, 'deliverAddress']]]);
                Z(z[7]);
                Z([3, 'oZ']);
                Z([3, 'zl']);
                Z([3, '复制']);
                Z([3, 'ze']);
                Z([3, 'zf']);
                Z([3, 'zg']);
                Z([3, 'zh']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'shippingCompany']], [3, '：']]);
                Z([3, 'zi']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'trackNo']]]);
                Z([[7], [3, 'canEdit']]);
                Z([3, 'handleModify']);
                Z([3, 'zj']);
                Z([3, 'zk']);
                Z([a, [3, ' '], [[7], [3, 'modifyTime']], [3, ' ']]);
                Z([3, 'copyTransportNum']);
                Z(z[16]);
                Z([[6], [[7], [3, 'item']], [3, 'trackNo']]);
                Z(z[17]);
                Z([[7], [3, 'courierMobile']]);
                Z([3, 'zm']);
                Z([3, 'zn']);
                Z([3, 'wx/3245']);
                Z([a, [3, ' 快递员：'], [[7], [3, 'courier']], z[29][1]]);
                Z([3, 'callUp']);
                Z([3, 'zo']);
                Z([3, '拨打电话']);
                Z([
                    a,
                    [3, 'zp '],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'traceList']], [3, 'length']],
                            [1, 0]
                        ],
                        [1, 'zq'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'courierMobile']],
                    [1, ''],
                    [1, 'margin-top:24rpx']
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'selectedKey']],
                        [[6], [[7], [3, 'item']], [3, 'randomKey']]
                    ],
                    [[7], [3, 'sampleExpand']]
                ]);
                Z([3, 'trace']);
                Z([[7], [3, 'traceList']]);
                Z([3, 'index']);
                Z([
                    [9],
                    [
                        [9],
                        [[8], 'trace', [[7], [3, 'trace']]],
                        [
                            [8],
                            'isFirst',
                            [
                                [2, '==='],
                                [[7], [3, 'index']],
                                [1, 0]
                            ]
                        ]
                    ],
                    [[8], 'needFoldFirst', [1, false]]
                ]);
                Z([3, 'logisticsItem']);
                Z([[9], [[9], [[8], 'trace', [[7], [3, 'latestInfo']]], [[8], 'isFirst', [1, true]]], [[8], 'needFoldFirst', [1, true]]]);
                Z(z[49]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showExpendBar']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'traceList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'oY']);
                Z([3, 'zs']);
                Z([3, 'expend-text']);
                Z([
                    a,
                    z[29][1],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'selectedKey']],
                                [[6], [[7], [3, 'item']], [3, 'randomKey']]
                            ],
                            [[7], [3, 'sampleExpand']]
                        ],
                        [1, '收起'],
                        [1, '展开']
                    ],
                    z[29][1]
                ]);
                Z([
                    a,
                    [3, 'hy '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'selectedKey']],
                                [[6], [[7], [3, 'item']], [3, 'randomKey']]
                            ],
                            [[7], [3, 'sampleExpand']]
                        ],
                        [1, 'zt'],
                        [1, '']
                    ]
                ]);
                Z([3, 'zu']);
                Z(z[49]);
                Z([3, 'zr']);
                Z([3, 'd1']);
                Z([3, 'ly']);
                Z([[6], [[7], [3, 'trace']], [3, 'traceStatusName']]);
                Z([3, 'margin-right: 16rpx; font-size: 30rpx; font-weight: 500']);
                Z([a, [[6], [[7], [3, 'trace']], [3, 'traceStatusName']]]);
                Z([[6], [[7], [3, 'trace']], [3, 'operationTime']]);
                Z([3, 'color:#9c9c9c']);
                Z([a, [[6], [[7], [3, 'trace']], [3, 'operationTime']]]);
                Z([3, 'gn']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'needFoldFirst']],
                    [1, 'max-height: 72rpx; overflow: hidden'],
                    [1, '']
                ]);
                Z([a, z[29][1], [[6], [[7], [3, 'trace']], [3, 'description']], z[29][1]]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_37_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_37_2;
        }
        function gz$gwx7_XC_37_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_37_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_37_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_37_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '物流列表']);
                Z([3, 'f4r']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'expressList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'f4s']);
                Z([3, 't']);
                Z([3, '订单物流']);
                Z([3, 'loadExpressList']);
                Z([[7], [3, 'expressHasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 100]);
                Z([3, 'boo']);
                Z([[7], [3, 'expressList']]);
                Z([3, 'index']);
                Z([3, 'y_']);
                Z([3, 'handleModifyExpress']);
                Z([3, 'handleExpendTrack']);
                Z([[7], [3, 'canEdit']]);
                Z([[7], [3, 'hideTrace']]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'selectTrackKey']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'hasHotSellActs']],
                    [
                        [2, '!'],
                        [[7], [3, 'onlyOne']]
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'expressList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'expressList']], [3, 'length']],
                        [1, 0]
                    ],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'subOrderList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'fl']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'subOrderList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'ft6']);
                Z(z[5]);
                Z([3, 'border-bottom: 2rpx solid rgba(0, 0, 0, 0.03)']);
                Z([3, ' 商品物流 ']);
                Z([3, 'loadSubOrderList']);
                Z([[7], [3, 'orderHasMore']]);
                Z(z[9]);
                Z(z[10]);
                Z([1, 400]);
                Z([3, 'abd']);
                Z([[7], [3, 'subOrderList']]);
                Z(z[14]);
                Z([3, 'ft7']);
                Z([3, 'adg']);
                Z([3, 'alb']);
                Z(z[11]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'subOrderGoodsInfo']], [3, 'thumbUrl']]);
                Z([3, 'a57']);
                Z([3, 'd0']);
                Z([a, [3, ' '], [[6], [[6], [[7], [3, 'item']], [3, 'subOrderGoodsInfo']], [3, 'goodsName']], [3, ' ']]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'subOrderGoodsInfo']], [3, 'goodsSpecification']]);
                Z([3, 'a-o']);
                Z([a, z[47][1], [[6], [[6], [[7], [3, 'item']], [3, 'subOrderGoodsInfo']], [3, 'goodsSpecification']], z[47][1]]);
                Z([3, 'bn5']);
                Z([a, [3, ' +'], [[6], [[6], [[7], [3, 'item']], [3, 'subOrderGoodsInfo']], [3, 'goodsNumber']], [3, '件 ']]);
                Z([3, 'gsi']);
                Z([3, 'track']);
                Z([[6], [[7], [3, 'item']], [3, 'trackInfoList']]);
                Z(z[14]);
                Z([3, 'gsj']);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z([[7], [3, 'hideSubTrace']]);
                Z(z[20]);
                Z([[7], [3, 'track']]);
                Z(z[22]);
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'activityFeedList']], [3, 'length']],
                        [1, 0]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'onlyOne']]
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'trackInfoList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([[7], [3, 'TRACKING_INFO']]);
                Z([[7], [3, 'activityNo']]);
                Z([3, 'f4t']);
                Z([3, 'hot-sell-block']);
                Z([[7], [3, 'hasHotSellActs']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasHotSellActs']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_37_3);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_37_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_37 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_37 = true;
        var x = ['./packageToB/$/c4.wxml', './packageToB/$/cx.wxml', './packageToB/pages/orderExpressDetail/orderExpressDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_37_1();
            var fUXD = _v();
            _(r, fUXD);
            if (_oz(z, 0, e, s, gg)) {
                fUXD.wxVkey = 1;
                var cVXD = _n('v');
                _rz(z, cVXD, 'class', 1, e, s, gg);
                var hWXD = _v();
                _(cVXD, hWXD);
                if (_oz(z, 2, e, s, gg)) {
                    hWXD.wxVkey = 1;
                    var cYXD = _n('slot');
                    _rz(z, cYXD, 'name', 3, e, s, gg);
                    _(hWXD, cYXD);
                } else if (_oz(z, 4, e, s, gg)) {
                    hWXD.wxVkey = 2;
                    var oZXD = _n('v');
                    _rz(z, oZXD, 'class', 5, e, s, gg);
                    _(hWXD, oZXD);
                } else {
                    hWXD.wxVkey = 3;
                    var l1XD = _n('v');
                    _rz(z, l1XD, 'class', 6, e, s, gg);
                    var a2XD = _n('v');
                    _rz(z, a2XD, 'class', 7, e, s, gg);
                    _(l1XD, a2XD);
                    var t3XD = _n('v');
                    _rz(z, t3XD, 'class', 8, e, s, gg);
                    var e4XD = _oz(z, 9, e, s, gg);
                    _(t3XD, e4XD);
                    _(l1XD, t3XD);
                    _(hWXD, l1XD);
                }
                var oXXD = _v();
                _(cVXD, oXXD);
                if (_oz(z, 10, e, s, gg)) {
                    oXXD.wxVkey = 1;
                    var b5XD = _mz(z, 's', ['bind:loadMore', 11, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    var o6XD = _v();
                    _(b5XD, o6XD);
                    var x7XD = function (f9XD, o8XD, c0XD, gg) {
                        var oBYD = _mz(z, 'v', ['bindtap', 20, 'class', 1, 'data-index', 2], [], f9XD, o8XD, gg);
                        var cCYD = _mz(z, 'e', ['bind:onImpr', 23, 'data-activity-no', 1], [], f9XD, o8XD, gg);
                        var aFYD = _n('v');
                        _rz(z, aFYD, 'class', 25, f9XD, o8XD, gg);
                        var tGYD = _v();
                        _(aFYD, tGYD);
                        if (_oz(z, 26, f9XD, o8XD, gg)) {
                            tGYD.wxVkey = 1;
                            var eHYD = _n('text');
                            _rz(z, eHYD, 'class', 27, f9XD, o8XD, gg);
                            var bIYD = _oz(z, 28, f9XD, o8XD, gg);
                            _(eHYD, bIYD);
                            _(tGYD, eHYD);
                        }
                        var oJYD = _oz(z, 29, f9XD, o8XD, gg);
                        _(aFYD, oJYD);
                        tGYD.wxXCkey = 1;
                        _(cCYD, aFYD);
                        var xKYD = _n('v');
                        _rz(z, xKYD, 'class', 30, f9XD, o8XD, gg);
                        var oLYD = _n('v');
                        var fMYD = _n('text');
                        _rz(z, fMYD, 'class', 31, f9XD, o8XD, gg);
                        var cNYD = _oz(z, 32, f9XD, o8XD, gg);
                        _(fMYD, cNYD);
                        _(oLYD, fMYD);
                        var hOYD = _n('text');
                        _rz(z, hOYD, 'class', 33, f9XD, o8XD, gg);
                        var oPYD = _oz(z, 34, f9XD, o8XD, gg);
                        _(hOYD, oPYD);
                        _(oLYD, hOYD);
                        _(xKYD, oLYD);
                        var cQYD = _n('v');
                        _rz(z, cQYD, 'class', 35, f9XD, o8XD, gg);
                        var oRYD = _oz(z, 36, f9XD, o8XD, gg);
                        _(cQYD, oRYD);
                        _(xKYD, cQYD);
                        _(cCYD, xKYD);
                        var oDYD = _v();
                        _(cCYD, oDYD);
                        if (_oz(z, 37, f9XD, o8XD, gg)) {
                            oDYD.wxVkey = 1;
                            var lSYD = _n('v');
                            _rz(z, lSYD, 'class', 38, f9XD, o8XD, gg);
                            var aTYD = _n('v');
                            _rz(z, aTYD, 'class', 39, f9XD, o8XD, gg);
                            var tUYD = _v();
                            _(aTYD, tUYD);
                            if (_oz(z, 40, f9XD, o8XD, gg)) {
                                tUYD.wxVkey = 1;
                                var eVYD = _n('v');
                                _rz(z, eVYD, 'class', 41, f9XD, o8XD, gg);
                                _(tUYD, eVYD);
                            }
                            var bWYD = _v();
                            _(aTYD, bWYD);
                            var oXYD = function (oZYD, xYYD, f1YD, gg) {
                                var h3YD = _n('v');
                                _rz(z, h3YD, 'class', 45, oZYD, xYYD, gg);
                                var o4YD = _oz(z, 46, oZYD, xYYD, gg);
                                _(h3YD, o4YD);
                                _(f1YD, h3YD);
                                return f1YD;
                            };
                            bWYD.wxXCkey = 2;
                            _2z(z, 43, oXYD, f9XD, o8XD, gg, bWYD, 'coupon', 'index', 'index');
                            tUYD.wxXCkey = 1;
                            _(lSYD, aTYD);
                            _(oDYD, lSYD);
                        }
                        var lEYD = _v();
                        _(cCYD, lEYD);
                        if (_oz(z, 47, f9XD, o8XD, gg)) {
                            lEYD.wxVkey = 1;
                            var c5YD = _n('v');
                            _rz(z, c5YD, 'class', 48, f9XD, o8XD, gg);
                            var o6YD = _v();
                            _(c5YD, o6YD);
                            var l7YD = function (t9YD, a8YD, e0YD, gg) {
                                var oBZD = _n('v');
                                _rz(z, oBZD, 'class', 51, t9YD, a8YD, gg);
                                var oDZD = _mz(z, 'j', ['externalClass', 52, 'mode', 1, 'src', 2], [], t9YD, a8YD, gg);
                                _(oBZD, oDZD);
                                var xCZD = _v();
                                _(oBZD, xCZD);
                                if (_oz(z, 55, t9YD, a8YD, gg)) {
                                    xCZD.wxVkey = 1;
                                    var fEZD = _n('v');
                                    _rz(z, fEZD, 'class', 56, t9YD, a8YD, gg);
                                    _(xCZD, fEZD);
                                }
                                xCZD.wxXCkey = 1;
                                _(e0YD, oBZD);
                                return e0YD;
                            };
                            o6YD.wxXCkey = 4;
                            _2z(z, 49, l7YD, f9XD, o8XD, gg, o6YD, 'item', 'index', 'index');
                            _(lEYD, c5YD);
                        }
                        oDYD.wxXCkey = 1;
                        lEYD.wxXCkey = 1;
                        lEYD.wxXCkey = 3;
                        _(oBYD, cCYD);
                        _(c0XD, oBYD);
                        return c0XD;
                    };
                    o6XD.wxXCkey = 4;
                    _2z(z, 18, x7XD, e, s, gg, o6XD, 'hotFeedsActivity', 'index', 'index');
                    _(oXXD, b5XD);
                } else if (_oz(z, 57, e, s, gg)) {
                    oXXD.wxVkey = 2;
                    var cFZD = _n('v');
                    _rz(z, cFZD, 'class', 58, e, s, gg);
                    var hGZD = _n('v');
                    _rz(z, hGZD, 'class', 59, e, s, gg);
                    _(cFZD, hGZD);
                    _(oXXD, cFZD);
                }
                hWXD.wxXCkey = 1;
                oXXD.wxXCkey = 1;
                oXXD.wxXCkey = 3;
                _(fUXD, cVXD);
            }
            fUXD.wxXCkey = 1;
            fUXD.wxXCkey = 3;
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
        d_[x[1]]['logisticsItem'] = function (e, s, r, gg) {
            var z = gz$gwx7_XC_37_2();
            var b = x[1] + ':logisticsItem';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageToB/$/cx.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[1]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 60, e, s, gg);
                var xC = _n('v');
                _rz(z, xC, 'class', 61, e, s, gg);
                var cF = _n('v');
                _rz(z, cF, 'class', 62, e, s, gg);
                _(xC, cF);
                var oD = _v();
                _(xC, oD);
                if (_oz(z, 63, e, s, gg)) {
                    oD.wxVkey = 1;
                    var hG = _mz(z, 'text', ['userSelect', -1, 'style', 64], [], e, s, gg);
                    var oH = _oz(z, 65, e, s, gg);
                    _(hG, oH);
                    _(oD, hG);
                }
                var fE = _v();
                _(xC, fE);
                if (_oz(z, 66, e, s, gg)) {
                    fE.wxVkey = 1;
                    var cI = _n('text');
                    _rz(z, cI, 'style', 67, e, s, gg);
                    var oJ = _oz(z, 68, e, s, gg);
                    _(cI, oJ);
                    _(fE, cI);
                }
                oD.wxXCkey = 1;
                fE.wxXCkey = 1;
                _(oB, xC);
                var lK = _mz(z, 'v', ['class', 69, 'style', 1], [], e, s, gg);
                var aL = _oz(z, 71, e, s, gg);
                _(lK, aL);
                _(oB, lK);
                _(r, oB);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_37_2();
            var cIZD = _n('v');
            _rz(z, cIZD, 'class', 0, e, s, gg);
            var aLZD = _n('v');
            _rz(z, aLZD, 'class', 1, e, s, gg);
            var tMZD = _v();
            _(aLZD, tMZD);
            if (_oz(z, 2, e, s, gg)) {
                tMZD.wxVkey = 1;
                var bOZD = _n('v');
                _rz(z, bOZD, 'class', 3, e, s, gg);
                var oPZD = _oz(z, 4, e, s, gg);
                _(bOZD, oPZD);
                _(tMZD, bOZD);
            }
            var eNZD = _v();
            _(aLZD, eNZD);
            if (_oz(z, 5, e, s, gg)) {
                eNZD.wxVkey = 1;
                var xQZD = _n('v');
                _rz(z, xQZD, 'class', 6, e, s, gg);
                var fSZD = _n('v');
                var cTZD = _v();
                _(fSZD, cTZD);
                if (_oz(z, 7, e, s, gg)) {
                    cTZD.wxVkey = 1;
                    var oVZD = _n('v');
                    _rz(z, oVZD, 'class', 8, e, s, gg);
                    var cWZD = _oz(z, 9, e, s, gg);
                    _(oVZD, cWZD);
                    var oXZD = _n('text');
                    var lYZD = _oz(z, 10, e, s, gg);
                    _(oXZD, lYZD);
                    _(oVZD, oXZD);
                    _(cTZD, oVZD);
                }
                var hUZD = _v();
                _(fSZD, hUZD);
                if (_oz(z, 11, e, s, gg)) {
                    hUZD.wxVkey = 1;
                    var aZZD = _n('v');
                    _rz(z, aZZD, 'class', 12, e, s, gg);
                    var t1ZD = _oz(z, 13, e, s, gg);
                    _(aZZD, t1ZD);
                    _(hUZD, aZZD);
                }
                cTZD.wxXCkey = 1;
                hUZD.wxXCkey = 1;
                _(xQZD, fSZD);
                var oRZD = _v();
                _(xQZD, oRZD);
                if (_oz(z, 14, e, s, gg)) {
                    oRZD.wxVkey = 1;
                    var e2ZD = _mz(z, 'v', ['bind:tap', 15, 'class', 1], [], e, s, gg);
                    var b3ZD = _oz(z, 17, e, s, gg);
                    _(e2ZD, b3ZD);
                    _(oRZD, e2ZD);
                }
                oRZD.wxXCkey = 1;
                _(eNZD, xQZD);
            }
            var o4ZD = _n('v');
            _rz(z, o4ZD, 'class', 18, e, s, gg);
            var x5ZD = _n('v');
            _rz(z, x5ZD, 'class', 19, e, s, gg);
            var o6ZD = _n('v');
            _rz(z, o6ZD, 'class', 20, e, s, gg);
            var c8ZD = _n('v');
            _rz(z, c8ZD, 'class', 21, e, s, gg);
            var h9ZD = _n('text');
            h9ZD.attr['userSelect'] = true;
            var o0ZD = _oz(z, 22, e, s, gg);
            _(h9ZD, o0ZD);
            _(c8ZD, h9ZD);
            _(o6ZD, c8ZD);
            var cA1D = _n('v');
            _rz(z, cA1D, 'class', 23, e, s, gg);
            var oB1D = _n('text');
            oB1D.attr['userSelect'] = true;
            var lC1D = _oz(z, 24, e, s, gg);
            _(oB1D, lC1D);
            _(cA1D, oB1D);
            _(o6ZD, cA1D);
            var f7ZD = _v();
            _(o6ZD, f7ZD);
            if (_oz(z, 25, e, s, gg)) {
                f7ZD.wxVkey = 1;
                var aD1D = _mz(z, 'v', ['catch:tap', 26, 'class', 1], [], e, s, gg);
                _(f7ZD, aD1D);
            }
            f7ZD.wxXCkey = 1;
            _(x5ZD, o6ZD);
            var tE1D = _n('v');
            _rz(z, tE1D, 'class', 28, e, s, gg);
            var eF1D = _oz(z, 29, e, s, gg);
            _(tE1D, eF1D);
            _(x5ZD, tE1D);
            _(o4ZD, x5ZD);
            var bG1D = _mz(z, 'v', ['bind:tap', 30, 'class', 1, 'data-value', 2], [], e, s, gg);
            var oH1D = _oz(z, 33, e, s, gg);
            _(bG1D, oH1D);
            _(o4ZD, bG1D);
            _(aLZD, o4ZD);
            tMZD.wxXCkey = 1;
            eNZD.wxXCkey = 1;
            _(cIZD, aLZD);
            var oJZD = _v();
            _(cIZD, oJZD);
            if (_oz(z, 34, e, s, gg)) {
                oJZD.wxVkey = 1;
                var xI1D = _n('v');
                _rz(z, xI1D, 'class', 35, e, s, gg);
                var oJ1D = _n('v');
                _rz(z, oJ1D, 'class', 36, e, s, gg);
                var fK1D = _n('a');
                _rz(z, fK1D, 'src', 37, e, s, gg);
                _(oJ1D, fK1D);
                var cL1D = _oz(z, 38, e, s, gg);
                _(oJ1D, cL1D);
                _(xI1D, oJ1D);
                var hM1D = _mz(z, 'v', ['bind:tap', 39, 'class', 1], [], e, s, gg);
                var oN1D = _oz(z, 41, e, s, gg);
                _(hM1D, oN1D);
                _(xI1D, hM1D);
                _(oJZD, xI1D);
            }
            var cO1D = _mz(z, 'v', ['class', 42, 'style', 1], [], e, s, gg);
            var oP1D = _v();
            _(cO1D, oP1D);
            if (_oz(z, 44, e, s, gg)) {
                oP1D.wxVkey = 1;
                var lQ1D = _v();
                _(oP1D, lQ1D);
                var aR1D = function (eT1D, tS1D, bU1D, gg) {
                    var xW1D = _v();
                    _(bU1D, xW1D);
                    var oX1D = _oz(z, 49, eT1D, tS1D, gg);
                    var fY1D = _gd(x[1], oX1D, e_, d_);
                    if (fY1D) {
                        var cZ1D = _1z(z, 48, eT1D, tS1D, gg) || {};
                        var cur_globalf = gg.f;
                        xW1D.wxXCkey = 3;
                        fY1D(cZ1D, cZ1D, xW1D, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(oX1D, x[1], 1, 1140);
                    }
                    return bU1D;
                };
                lQ1D.wxXCkey = 2;
                _2z(z, 46, aR1D, e, s, gg, lQ1D, 'trace', 'index', 'index');
            } else {
                oP1D.wxVkey = 2;
                var h11D = _v();
                _(oP1D, h11D);
                var o21D = _oz(z, 51, e, s, gg);
                var c31D = _gd(x[1], o21D, e_, d_);
                if (c31D) {
                    var o41D = _1z(z, 50, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    h11D.wxXCkey = 3;
                    c31D(o41D, o41D, h11D, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(o21D, x[1], 1, 1256);
                }
            }
            oP1D.wxXCkey = 1;
            _(cIZD, cO1D);
            var lKZD = _v();
            _(cIZD, lKZD);
            if (_oz(z, 52, e, s, gg)) {
                lKZD.wxVkey = 1;
                var l51D = _mz(z, 'v', ['bind:tap', 53, 'class', 1], [], e, s, gg);
                var a61D = _n('v');
                _rz(z, a61D, 'class', 55, e, s, gg);
                var t71D = _oz(z, 56, e, s, gg);
                _(a61D, t71D);
                _(l51D, a61D);
                var e81D = _n('v');
                _rz(z, e81D, 'class', 57, e, s, gg);
                _(l51D, e81D);
                _(lKZD, l51D);
            } else {
                lKZD.wxVkey = 2;
                var b91D = _n('v');
                _rz(z, b91D, 'class', 58, e, s, gg);
                _(lKZD, b91D);
            }
            oJZD.wxXCkey = 1;
            oJZD.wxXCkey = 3;
            lKZD.wxXCkey = 1;
            _(r, cIZD);
            var o01D = _n('an');
            _rz(z, o01D, 'id', 72, e, s, gg);
            _(r, o01D);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_37_3();
            var oB2D = _n('r');
            _rz(z, oB2D, 'style', 0, e, s, gg);
            var fC2D = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oB2D, fC2D);
            var cD2D = _n('v');
            _rz(z, cD2D, 'class', 2, e, s, gg);
            var hE2D = _v();
            _(cD2D, hE2D);
            if (_oz(z, 3, e, s, gg)) {
                hE2D.wxVkey = 1;
                var lI2D = _n('v');
                _rz(z, lI2D, 'class', 4, e, s, gg);
                var aJ2D = _n('v');
                _rz(z, aJ2D, 'class', 5, e, s, gg);
                var tK2D = _oz(z, 6, e, s, gg);
                _(aJ2D, tK2D);
                _(lI2D, aJ2D);
                var eL2D = _mz(z, 's', ['bind:loadMore', 7, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var bM2D = _n('v');
                _rz(z, bM2D, 'class', 12, e, s, gg);
                var oN2D = _v();
                _(bM2D, oN2D);
                var xO2D = function (fQ2D, oP2D, cR2D, gg) {
                    var oT2D = _n('v');
                    _rz(z, oT2D, 'class', 15, fQ2D, oP2D, gg);
                    var cU2D = _mz(
                        z,
                        'sc',
                        ['bind:modify', 16, 'bind:select', 1, 'canEdit', 2, 'hideTrace', 3, 'index', 4, 'item', 5, 'selectedKey', 6, 'showExpendBar', 7, 'showQuantity', 8],
                        [],
                        fQ2D,
                        oP2D,
                        gg
                    );
                    _(oT2D, cU2D);
                    _(cR2D, oT2D);
                    return cR2D;
                };
                oN2D.wxXCkey = 4;
                _2z(z, 13, xO2D, e, s, gg, oN2D, 'item', 'index', 'index');
                _(eL2D, bM2D);
                _(lI2D, eL2D);
                _(hE2D, lI2D);
            }
            var oF2D = _v();
            _(cD2D, oF2D);
            if (_oz(z, 25, e, s, gg)) {
                oF2D.wxVkey = 1;
                var oV2D = _n('v');
                _rz(z, oV2D, 'class', 26, e, s, gg);
                _(oF2D, oV2D);
            }
            var cG2D = _v();
            _(cD2D, cG2D);
            if (_oz(z, 27, e, s, gg)) {
                cG2D.wxVkey = 1;
                var lW2D = _n('v');
                _rz(z, lW2D, 'class', 28, e, s, gg);
                var aX2D = _mz(z, 'v', ['class', 29, 'style', 1], [], e, s, gg);
                var tY2D = _oz(z, 31, e, s, gg);
                _(aX2D, tY2D);
                _(lW2D, aX2D);
                var eZ2D = _mz(z, 's', ['bind:loadMore', 32, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var b12D = _n('v');
                _rz(z, b12D, 'class', 37, e, s, gg);
                var o22D = _v();
                _(b12D, o22D);
                var x32D = function (f52D, o42D, c62D, gg) {
                    var o82D = _n('v');
                    _rz(z, o82D, 'class', 40, f52D, o42D, gg);
                    var c92D = _n('v');
                    _rz(z, c92D, 'class', 41, f52D, o42D, gg);
                    var o02D = _n('v');
                    _rz(z, o02D, 'class', 42, f52D, o42D, gg);
                    var lA3D = _mz(z, 'g', ['quality', 43, 'src', 1], [], f52D, o42D, gg);
                    _(o02D, lA3D);
                    _(c92D, o02D);
                    var aB3D = _n('v');
                    _rz(z, aB3D, 'class', 45, f52D, o42D, gg);
                    var eD3D = _n('v');
                    _rz(z, eD3D, 'class', 46, f52D, o42D, gg);
                    var bE3D = _oz(z, 47, f52D, o42D, gg);
                    _(eD3D, bE3D);
                    _(aB3D, eD3D);
                    var tC3D = _v();
                    _(aB3D, tC3D);
                    if (_oz(z, 48, f52D, o42D, gg)) {
                        tC3D.wxVkey = 1;
                        var oF3D = _n('v');
                        _rz(z, oF3D, 'class', 49, f52D, o42D, gg);
                        var xG3D = _oz(z, 50, f52D, o42D, gg);
                        _(oF3D, xG3D);
                        _(tC3D, oF3D);
                    }
                    var oH3D = _n('v');
                    _rz(z, oH3D, 'class', 51, f52D, o42D, gg);
                    var fI3D = _oz(z, 52, f52D, o42D, gg);
                    _(oH3D, fI3D);
                    _(aB3D, oH3D);
                    tC3D.wxXCkey = 1;
                    _(c92D, aB3D);
                    _(o82D, c92D);
                    var cJ3D = _n('v');
                    _rz(z, cJ3D, 'class', 53, f52D, o42D, gg);
                    var hK3D = _v();
                    _(cJ3D, hK3D);
                    var oL3D = function (oN3D, cM3D, lO3D, gg) {
                        var tQ3D = _n('v');
                        _rz(z, tQ3D, 'class', 57, oN3D, cM3D, gg);
                        var eR3D = _mz(
                            z,
                            'sc',
                            ['bind:modify', 58, 'bind:select', 1, 'canEdit', 2, 'hideTrace', 3, 'index', 4, 'item', 5, 'selectedKey', 6, 'showExpendBar', 7, 'showQuantity', 8],
                            [],
                            oN3D,
                            cM3D,
                            gg
                        );
                        _(tQ3D, eR3D);
                        _(lO3D, tQ3D);
                        return lO3D;
                    };
                    hK3D.wxXCkey = 4;
                    _2z(z, 55, oL3D, f52D, o42D, gg, hK3D, 'track', 'index', 'index');
                    _(o82D, cJ3D);
                    _(c62D, o82D);
                    return c62D;
                };
                o22D.wxXCkey = 4;
                _2z(z, 38, x32D, e, s, gg, o22D, 'item', 'index', 'index');
                _(eZ2D, b12D);
                _(lW2D, eZ2D);
                _(cG2D, lW2D);
            }
            var bS3D = _mz(z, 'f6', ['customLoad', -1, 'TRACKING_INFO', 67, 'collectionActivityNo', 1, 'externalClass', 2, 'id', 3, 'show', 4], [], e, s, gg);
            _(cD2D, bS3D);
            var oH2D = _v();
            _(cD2D, oH2D);
            if (_oz(z, 72, e, s, gg)) {
                oH2D.wxVkey = 1;
                var oT3D = _n('t');
                _(oH2D, oT3D);
            }
            hE2D.wxXCkey = 1;
            hE2D.wxXCkey = 3;
            oF2D.wxXCkey = 1;
            cG2D.wxXCkey = 1;
            cG2D.wxXCkey = 3;
            oH2D.wxXCkey = 1;
            oH2D.wxXCkey = 3;
            _(oB2D, cD2D);
            _(r, oB2D);
            return r;
        };
        e_[x[2]] = {
            f: m2,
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
                g = '$gwx7_XC_37';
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
    $gwx7_XC_37();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/$/c4.wxml'] = [$gwx7_XC_37, './packageToB/$/c4.wxml'];
} else {
    __wxAppCode__['packageToB/$/c4.wxml'] = $gwx7_XC_37('./packageToB/$/c4.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/$/cx.wxml'] = [$gwx7_XC_37, './packageToB/$/cx.wxml'];
} else {
    __wxAppCode__['packageToB/$/cx.wxml'] = $gwx7_XC_37('./packageToB/$/cx.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/orderExpressDetail/orderExpressDetail.wxml'] = [$gwx7_XC_37, './packageToB/pages/orderExpressDetail/orderExpressDetail.wxml'];
} else {
    __wxAppCode__['packageToB/pages/orderExpressDetail/orderExpressDetail.wxml'] = $gwx7_XC_37('./packageToB/pages/orderExpressDetail/orderExpressDetail.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/$/c4.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'abu{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 96],
            ';justify-content:center}\n.',
            [1],
            'abu .',
            [1],
            'abv{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2e47.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'abu .',
            [1],
            'abw{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'abx{background:#fff;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c944.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 114],
            ';position:relative;width:100%;width:',
            [0, 750],
            '}\n.',
            [1],
            'aby:not(:first-child){margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'aby{background-color:#fff;padding:',
            [0, 32],
            '}\n.',
            [1],
            'abz{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 44],
            ';overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.',
            [1],
            'abz .',
            [1],
            'ab0{background-color:#07c160;border-radius:',
            [0, 4],
            ';color:#fff;display:inline-block;font-size:',
            [0, 24],
            ';font-weight:400;line-height:',
            [0, 32],
            ';margin-right:',
            [0, 8],
            ';padding:0 ',
            [0, 8],
            ';position:relative;top:',
            [0, -6],
            ';vertical-align:bottom}\n.',
            [1],
            'abz .',
            [1],
            'ab0.',
            [1],
            'ab1{background:linear-gradient(135deg,#ffbb02,#ff8716)}\n.',
            [1],
            'ab2{align-items:center;display:flex;justify-content:space-between;padding:',
            [0, 16],
            ' 0 0}\n.',
            [1],
            'ab2 .',
            [1],
            'ab3{font-size:',
            [0, 28],
            ';font-weight:700;padding-right:',
            [0, 4],
            '}\n.',
            [1],
            'ab2 .',
            [1],
            'ab3,.',
            [1],
            'ab2 .',
            [1],
            'ab4{color:#ff6722;line-height:1}\n.',
            [1],
            'ab2 .',
            [1],
            'ab4{font-family:ktt-number;font-size:',
            [0, 40],
            '}\n.',
            [1],
            'ab2 .',
            [1],
            'ab5{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;padding-bottom:',
            [0, 4],
            ';text-align:right}\n.',
            [1],
            'ab6{display:flex;margin-bottom:',
            [0, -8],
            ';padding:',
            [0, 16],
            ' 0 0;position:relative}\n.',
            [1],
            'ab6 .',
            [1],
            'ab7{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/81ab.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;border-radius:',
            [0, 4],
            ';height:',
            [0, 34],
            ';margin:0 ',
            [0, 8],
            ' ',
            [0, 8],
            ' 0;width:',
            [0, 124],
            '}\n.',
            [1],
            'ab6 .',
            [1],
            'j0{flex-wrap:wrap}\n.',
            [1],
            'ab6 .',
            [1],
            'j0,.',
            [1],
            'ab6 .',
            [1],
            'j0 .',
            [1],
            'dd{align-items:center;display:flex}\n.',
            [1],
            'ab6 .',
            [1],
            'j0 .',
            [1],
            'dd{border:1px solid rgba(255,103,34,.4);border-radius:',
            [0, 4],
            ';box-sizing:border-box;color:#ff6722;font-size:',
            [0, 22],
            ';height:',
            [0, 34],
            ';justify-content:center;line-height:1;margin:0 ',
            [0, 8],
            ' ',
            [0, 8],
            ' 0;padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'ab6 .',
            [1],
            'j0 .',
            [1],
            'ab8{background:#ff6722;color:#fff}\n.',
            [1],
            'ab9{-webkit-column-gap:',
            [0, 8],
            ';column-gap:',
            [0, 8],
            ';display:grid;grid-template-columns:repeat(3,1fr);padding:',
            [0, 16],
            ' 0 0}\n.',
            [1],
            'ab_{border-radius:',
            [0, 8],
            ';overflow:hidden;padding-bottom:100%;position:relative}\n.',
            [1],
            'ab_::after{background:rgba(0,0,0,.03);content:"";pointer-events:none}\n.',
            [1],
            'ab_ .',
            [1],
            'ab-,.',
            [1],
            'ab_::after{height:100%;left:0;position:absolute;top:0;width:100%}\n.',
            [1],
            'ab_ .',
            [1],
            'ab-{bottom:0;display:block;right:0}\n.',
            [1],
            'ab_ .',
            [1],
            'aca{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/59db.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 62],
            ';left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:',
            [0, 62],
            '}\n.',
            [1],
            'acb{align-items:center;background-color:#fff;display:flex;flex-direction:column;position:relative}\n.',
            [1],
            'acb .',
            [1],
            'acc{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4dfa.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 284],
            ';margin-bottom:',
            [0, 400],
            ';margin-top:',
            [0, 126],
            ';width:',
            [0, 260],
            '}\n'
        ],
        undefined,
        {
            path: './packageToB/$/c4.wxss'
        }
    );
    __wxAppCode__['packageToB/$/cx.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'y_{background-color:#fff;overflow:hidden;width:100%}\n.',
            [1],
            'y_ .',
            [1],
            'y-{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';margin-left:',
            [0, 32],
            ';margin-right:',
            [0, 32],
            ';margin-top:',
            [0, 24],
            ';padding:',
            [0, 32],
            ' ',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'za{background:rgba(0,0,0,.16);border-radius:',
            [0, 8],
            ' 0 ',
            [0, 16],
            ' 0;color:#fff;font-family:PingFangSC-Medium;font-size:',
            [0, 26],
            ';font-weight:500;height:',
            [0, 32],
            ';justify-content:center;left:0;line-height:',
            [0, 26],
            ';position:absolute;top:0;width:',
            [0, 32],
            '}\n.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'za,.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'zb{align-items:center;display:flex}\n.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'zb{border-bottom:',
            [0, 2],
            ' solid rgba(0,0,0,.03);justify-content:space-between;margin-bottom:',
            [0, 24],
            ';padding-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'zb .',
            [1],
            'zc{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 36],
            ';margin-bottom:',
            [0, 8],
            '}\n.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'zb .',
            [1],
            'zc wx-text{color:#07c160;font-family:ktt-number;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'zb .',
            [1],
            'zd{color:#151516;font-size:',
            [0, 28],
            ';line-height:',
            [0, 36],
            ';width:',
            [0, 530],
            ';word-break:break-all}\n.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'ze{align-items:center;display:flex;justify-content:space-between;position:relative;width:100%}\n.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'ze .',
            [1],
            'zf .',
            [1],
            'zg{align-items:center;display:flex;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'ze .',
            [1],
            'zf .',
            [1],
            'zg .',
            [1],
            'zh{color:#151516}\n.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'ze .',
            [1],
            'zf .',
            [1],
            'zg .',
            [1],
            'zi{color:#9c9c9c}\n.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'ze .',
            [1],
            'zf .',
            [1],
            'zg .',
            [1],
            'zj{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2ba3.png.slim.png");background-repeat:no-repeat;background-size:100% 100%;height:',
            [0, 28],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'y_ .',
            [1],
            'y- .',
            [1],
            'ze .',
            [1],
            'zf .',
            [1],
            'zk{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'y_ .',
            [1],
            'zl{align-items:center;border:',
            [0, 2],
            ' solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';color:#151516;display:flex;flex-shrink:0;font-size:',
            [0, 26],
            ';height:',
            [0, 42],
            ';justify-content:center;position:relative;width:',
            [0, 84],
            '}\n.',
            [1],
            'y_ .',
            [1],
            'zl::after{box-sizing:initial;content:"";display:block;height:100%;left:50%;padding:',
            [0, 20],
            ';position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.',
            [1],
            'y_ .',
            [1],
            'zm{justify-content:space-between;padding:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 25],
            ' ',
            [0, 26],
            ';position:relative;width:100%}\n.',
            [1],
            'y_ .',
            [1],
            'zm,.',
            [1],
            'y_ .',
            [1],
            'zm .',
            [1],
            'zn{align-items:center;display:flex}\n.',
            [1],
            'y_ .',
            [1],
            'zm .',
            [1],
            'zn{color:#151516;font-family:PingFangSC-Regular;font-size:',
            [0, 30],
            ';font-weight:400}\n.',
            [1],
            'y_ .',
            [1],
            'zm .',
            [1],
            'zn wx-image{height:',
            [0, 40],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'y_ .',
            [1],
            'zm .',
            [1],
            'zo{align-items:center;border:',
            [0, 2],
            ' solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';color:#151516;display:flex;font-family:PingFangSC-Regular;font-size:',
            [0, 26],
            ';font-weight:400;height:',
            [0, 50],
            ';justify-content:center;text-align:center;width:',
            [0, 136],
            '}\n.',
            [1],
            'y_ .',
            [1],
            'zp{padding-top:',
            [0, 32],
            ';position:relative;width:100%}\n.',
            [1],
            'y_ .',
            [1],
            'zp:before{background-color:rgba(0,0,0,.03);content:"";height:1px;left:',
            [0, 24],
            ';position:absolute;right:0;top:0}\n.',
            [1],
            'y_ .',
            [1],
            'zp.',
            [1],
            'zq .',
            [1],
            'zr:first-child:last-child:before{background-color:#d8d8d8;content:"";height:calc(100% - ',
            [0, 21],
            ' - ',
            [0, 5],
            ');left:',
            [0, 50],
            ';position:absolute;top:',
            [0, 18],
            ';transform:translateX(-50%);width:1px}\n.',
            [1],
            'y_ .',
            [1],
            'zp.',
            [1],
            'zq .',
            [1],
            'zr:first-child .',
            [1],
            'd1{color:#07c160}\n.',
            [1],
            'y_ .',
            [1],
            'zp.',
            [1],
            'zq .',
            [1],
            'zr:first-child .',
            [1],
            'd1 .',
            [1],
            'ly{background-color:#d8d8d8;background-color:#b4eccf;border-radius:50%;height:',
            [0, 18],
            ';height:',
            [0, 32],
            ';left:',
            [0, 50],
            ';padding:',
            [0, 8],
            ';position:absolute;top:',
            [0, 18],
            ';transform:translate(-50%,-50%);width:',
            [0, 18],
            ';width:',
            [0, 32],
            ';z-index:10}\n.',
            [1],
            'y_ .',
            [1],
            'zp.',
            [1],
            'zq .',
            [1],
            'zr:first-child .',
            [1],
            'd1 .',
            [1],
            'ly:after{background-color:#07c160;border-radius:50%;content:"";display:block;height:100%;width:100%}\n.',
            [1],
            'y_ .',
            [1],
            'zr{padding:0 ',
            [0, 24],
            ' 0 0;position:relative;width:100%}\n.',
            [1],
            'y_ .',
            [1],
            'zr:not(:first-child){margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'y_ .',
            [1],
            'zr:not(:last-child):after{background-color:#d8d8d8;content:"";height:calc(100% + ',
            [0, 32],
            ');left:',
            [0, 50],
            ';position:absolute;top:',
            [0, 18],
            ';transform:translateX(-50%);width:1px}\n.',
            [1],
            'y_ .',
            [1],
            'zr .',
            [1],
            'd1{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 34],
            ';margin-bottom:',
            [0, 4],
            ';padding-left:',
            [0, 96],
            ';position:relative}\n.',
            [1],
            'y_ .',
            [1],
            'zr .',
            [1],
            'd1 .',
            [1],
            'ly{background-color:#d8d8d8;border-radius:50%;height:',
            [0, 18],
            ';left:',
            [0, 50],
            ';position:absolute;top:',
            [0, 18],
            ';transform:translate(-50%,-50%);width:',
            [0, 18],
            ';z-index:10}\n.',
            [1],
            'y_ .',
            [1],
            'zr .',
            [1],
            'gn{color:#9c9c9c;font-size:',
            [0, 30],
            ';line-height:',
            [0, 36],
            ';padding-left:',
            [0, 96],
            ';position:relative;word-break:break-all}\n.',
            [1],
            'y_ .',
            [1],
            'zs{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 26],
            ';justify-content:center;line-height:1;padding:',
            [0, 16],
            ' 0 ',
            [0, 32],
            '}\n.',
            [1],
            'y_ .',
            [1],
            'zs .',
            [1],
            'hy{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';margin-left:',
            [0, 8],
            ';transform:rotate(90deg);width:',
            [0, 24],
            '}\n.',
            [1],
            'y_ .',
            [1],
            'zs .',
            [1],
            'hy.',
            [1],
            'zt{transform:rotate(-90deg)}\n.',
            [1],
            'y_ .',
            [1],
            'zu{height:',
            [0, 32],
            ';width:100%}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/$/cx.wxss:1:2052)',
        {
            path: './packageToB/$/cx.wxss'
        }
    );
    __wxAppCode__['packageToB/pages/orderExpressDetail/orderExpressDetail.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'f4r .',
            [1],
            't{align-items:center;color:#151516;display:flex;font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'f4r .',
            [1],
            'f4s .',
            [1],
            'boo,.',
            [1],
            'f4r .',
            [1],
            't{background-color:#fff}\n.',
            [1],
            'f4r .',
            [1],
            'f4s .',
            [1],
            'boo .',
            [1],
            'y_{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'f4r .',
            [1],
            'fl{height:',
            [0, 16],
            ';width:100%}\n.',
            [1],
            'f4r .',
            [1],
            'ft6 .',
            [1],
            'abd .',
            [1],
            'ft7{background-color:#fff;width:100%}\n.',
            [1],
            'f4r .',
            [1],
            'ft6 .',
            [1],
            'abd .',
            [1],
            'ft7 .',
            [1],
            'adg{display:flex;padding:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'f4r .',
            [1],
            'ft6 .',
            [1],
            'abd .',
            [1],
            'ft7 .',
            [1],
            'adg:after{background-color:rgba(0,0,0,.03);bottom:0;content:"";height:1px;left:',
            [0, 24],
            ';position:absolute;right:0}\n.',
            [1],
            'f4r .',
            [1],
            'ft6 .',
            [1],
            'abd .',
            [1],
            'ft7 .',
            [1],
            'adg .',
            [1],
            'alb{border-radius:',
            [0, 8],
            ';flex-shrink:0;height:',
            [0, 108],
            ';margin-right:',
            [0, 24],
            ';overflow:hidden;width:',
            [0, 108],
            '}\n.',
            [1],
            'f4r .',
            [1],
            'ft6 .',
            [1],
            'abd .',
            [1],
            'ft7 .',
            [1],
            'adg .',
            [1],
            'alb wx-image{display:block;height:',
            [0, 108],
            ';width:',
            [0, 108],
            '}\n.',
            [1],
            'f4r .',
            [1],
            'ft6 .',
            [1],
            'abd .',
            [1],
            'ft7 .',
            [1],
            'adg .',
            [1],
            'd0{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;font-size:',
            [0, 28],
            ';line-height:',
            [0, 36],
            ';overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.',
            [1],
            'f4r .',
            [1],
            'ft6 .',
            [1],
            'abd .',
            [1],
            'ft7 .',
            [1],
            'adg .',
            [1],
            'a-o{color:#9c9c9c;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'f4r .',
            [1],
            'ft6 .',
            [1],
            'abd .',
            [1],
            'ft7 .',
            [1],
            'adg .',
            [1],
            'bn5{color:#58595b;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'f4r .',
            [1],
            'ft6 .',
            [1],
            'abd .',
            [1],
            'ft7 .',
            [1],
            'gsi .',
            [1],
            'gsj{border-bottom:',
            [0, 2],
            ' solid rgba(0,0,0,.03)}\n.',
            [1],
            'f4r .',
            [1],
            'ft6 .',
            [1],
            'abd .',
            [1],
            'ft7 .',
            [1],
            'gsi:last-child{border-bottom:none}\n.',
            [1],
            'f4r .',
            [1],
            'ft6 .',
            [1],
            'abd :last-child{margin-bottom:0}\n.',
            [1],
            'f4r .',
            [1],
            'f4t{margin-top:',
            [0, 24],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/orderExpressDetail/orderExpressDetail.wxss:1:1259)',
        {
            path: './packageToB/pages/orderExpressDetail/orderExpressDetail.wxss'
        }
    );
}
