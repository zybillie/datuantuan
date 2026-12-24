$gwx5_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx5_XC_12 || [];
        function gz$gwx5_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1 = [];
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
            })(__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1;
        }
        function gz$gwx5_XC_12_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'gk']);
                Z([3, 'bkc']);
                Z([3, 'be0']);
                Z([[6], [[7], [3, 'ACTION_PROP']], [3, 'PAY_SUCCESS_RECOMMEND']]);
                Z([3, 'bj8']);
                Z([3, 'aspectFill']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/c698']]]);
                Z([
                    a,
                    [3, 'margin-top: '],
                    [
                        [2, '-'],
                        [[7], [3, 'statusBarHeight']],
                        [1, 28]
                    ],
                    [3, 'px']
                ]);
                Z([3, 't']);
                Z([3, '恭喜跟团成功']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'subscribeInfo']],
                    [[7], [3, 'showSubscribeBtn']]
                ]);
                Z([3, 'bj9']);
                Z([3, 'h']);
                Z(z[6]);
                Z([[6], [[7], [3, 'subscribeInfo']], [3, 'avatar']]);
                Z([3, 'j']);
                Z([a, [[6], [[7], [3, 'subscribeInfo']], [3, 'nickname']]]);
                Z([3, '9926157']);
                Z([3, 'handleSubscribe']);
                Z([3, 'bj_']);
                Z([3, '订阅']);
                Z([3, 'bj-']);
                Z([3, 'g3']);
                Z(z[23]);
                Z([1, false]);
                Z(z[6]);
                Z([1, 88]);
                Z([[6], [[7], [3, 'userInfo']], [3, 'avatar']]);
                Z(z[16]);
                Z([a, [[6], [[7], [3, 'userInfo']], [3, 'nickName']]]);
                Z([3, 'h1']);
                Z([3, '分享到群聊, 通知团长你已下单, 尽快发货']);
                Z([3, 'b-']);
                Z([3, 'shareToGroup']);
                Z([3, 'bgw']);
                Z([3, 'paysuccess']);
                Z([3, 'share']);
                Z([3, ' 分享到群聊 ']);
                Z([[7], [3, 'orderInfo']]);
                Z([3, 'bka']);
                Z([3, 'fj']);
                Z(z[25]);
                Z(z[6]);
                Z(z[27]);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'thumbUrl']]);
                Z([3, 'tg']);
                Z([3, 'd0']);
                Z([a, [3, ' '], [[6], [[7], [3, 'orderInfo']], [3, 'goodsName']], [3, ' ']]);
                Z([3, 'a67']);
                Z([3, 'bkb']);
                Z(z[25]);
                Z(z[6]);
                Z([1, 44]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/2d05.png.slim.png']);
                Z([3, 'a68']);
                Z([a, [[6], [[7], [3, 'orderInfo']], [3, 'address']]]);
                Z([3, 'goToOrderDetail']);
                Z([3, 'aii']);
                Z([3, ' 查看订单 ']);
                Z([[7], [3, 'collectionActivityNo']]);
                Z([[7], [3, 'TRACKING_INFO']]);
                Z(z[60]);
                Z([[6], [[7], [3, 'REC_SCENE_KEY']], [3, 'paySuccess']]);
                Z([3, 'onSubscribeChange']);
                Z([3, 'follow']);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([3, '0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_2);
            return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx5_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx5_XC_12 = true;
        var x = ['./pages/$/c4.wxml', './pages/paySuccessRecommend/paySuccessRecommend.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx5_XC_12_1();
            var cJ3D = _v();
            _(r, cJ3D);
            if (_oz(z, 0, e, s, gg)) {
                cJ3D.wxVkey = 1;
                var hK3D = _n('v');
                _rz(z, hK3D, 'class', 1, e, s, gg);
                var oL3D = _v();
                _(hK3D, oL3D);
                if (_oz(z, 2, e, s, gg)) {
                    oL3D.wxVkey = 1;
                    var oN3D = _n('slot');
                    _rz(z, oN3D, 'name', 3, e, s, gg);
                    _(oL3D, oN3D);
                } else if (_oz(z, 4, e, s, gg)) {
                    oL3D.wxVkey = 2;
                    var lO3D = _n('v');
                    _rz(z, lO3D, 'class', 5, e, s, gg);
                    _(oL3D, lO3D);
                } else {
                    oL3D.wxVkey = 3;
                    var aP3D = _n('v');
                    _rz(z, aP3D, 'class', 6, e, s, gg);
                    var tQ3D = _n('v');
                    _rz(z, tQ3D, 'class', 7, e, s, gg);
                    _(aP3D, tQ3D);
                    var eR3D = _n('v');
                    _rz(z, eR3D, 'class', 8, e, s, gg);
                    var bS3D = _oz(z, 9, e, s, gg);
                    _(eR3D, bS3D);
                    _(aP3D, eR3D);
                    _(oL3D, aP3D);
                }
                var cM3D = _v();
                _(hK3D, cM3D);
                if (_oz(z, 10, e, s, gg)) {
                    cM3D.wxVkey = 1;
                    var oT3D = _mz(z, 's', ['bind:loadMore', 11, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    var xU3D = _v();
                    _(oT3D, xU3D);
                    var oV3D = function (cX3D, fW3D, hY3D, gg) {
                        var c13D = _mz(z, 'v', ['bindtap', 20, 'class', 1, 'data-index', 2], [], cX3D, fW3D, gg);
                        var o23D = _mz(z, 'e', ['bind:onImpr', 23, 'data-activity-no', 1], [], cX3D, fW3D, gg);
                        var t53D = _n('v');
                        _rz(z, t53D, 'class', 25, cX3D, fW3D, gg);
                        var e63D = _v();
                        _(t53D, e63D);
                        if (_oz(z, 26, cX3D, fW3D, gg)) {
                            e63D.wxVkey = 1;
                            var b73D = _n('text');
                            _rz(z, b73D, 'class', 27, cX3D, fW3D, gg);
                            var o83D = _oz(z, 28, cX3D, fW3D, gg);
                            _(b73D, o83D);
                            _(e63D, b73D);
                        }
                        var x93D = _oz(z, 29, cX3D, fW3D, gg);
                        _(t53D, x93D);
                        e63D.wxXCkey = 1;
                        _(o23D, t53D);
                        var o03D = _n('v');
                        _rz(z, o03D, 'class', 30, cX3D, fW3D, gg);
                        var fA4D = _n('v');
                        var cB4D = _n('text');
                        _rz(z, cB4D, 'class', 31, cX3D, fW3D, gg);
                        var hC4D = _oz(z, 32, cX3D, fW3D, gg);
                        _(cB4D, hC4D);
                        _(fA4D, cB4D);
                        var oD4D = _n('text');
                        _rz(z, oD4D, 'class', 33, cX3D, fW3D, gg);
                        var cE4D = _oz(z, 34, cX3D, fW3D, gg);
                        _(oD4D, cE4D);
                        _(fA4D, oD4D);
                        _(o03D, fA4D);
                        var oF4D = _n('v');
                        _rz(z, oF4D, 'class', 35, cX3D, fW3D, gg);
                        var lG4D = _oz(z, 36, cX3D, fW3D, gg);
                        _(oF4D, lG4D);
                        _(o03D, oF4D);
                        _(o23D, o03D);
                        var l33D = _v();
                        _(o23D, l33D);
                        if (_oz(z, 37, cX3D, fW3D, gg)) {
                            l33D.wxVkey = 1;
                            var aH4D = _n('v');
                            _rz(z, aH4D, 'class', 38, cX3D, fW3D, gg);
                            var tI4D = _n('v');
                            _rz(z, tI4D, 'class', 39, cX3D, fW3D, gg);
                            var eJ4D = _v();
                            _(tI4D, eJ4D);
                            if (_oz(z, 40, cX3D, fW3D, gg)) {
                                eJ4D.wxVkey = 1;
                                var bK4D = _n('v');
                                _rz(z, bK4D, 'class', 41, cX3D, fW3D, gg);
                                _(eJ4D, bK4D);
                            }
                            var oL4D = _v();
                            _(tI4D, oL4D);
                            var xM4D = function (fO4D, oN4D, cP4D, gg) {
                                var oR4D = _n('v');
                                _rz(z, oR4D, 'class', 45, fO4D, oN4D, gg);
                                var cS4D = _oz(z, 46, fO4D, oN4D, gg);
                                _(oR4D, cS4D);
                                _(cP4D, oR4D);
                                return cP4D;
                            };
                            oL4D.wxXCkey = 2;
                            _2z(z, 43, xM4D, cX3D, fW3D, gg, oL4D, 'coupon', 'index', 'index');
                            eJ4D.wxXCkey = 1;
                            _(aH4D, tI4D);
                            _(l33D, aH4D);
                        }
                        var a43D = _v();
                        _(o23D, a43D);
                        if (_oz(z, 47, cX3D, fW3D, gg)) {
                            a43D.wxVkey = 1;
                            var oT4D = _n('v');
                            _rz(z, oT4D, 'class', 48, cX3D, fW3D, gg);
                            var lU4D = _v();
                            _(oT4D, lU4D);
                            var aV4D = function (eX4D, tW4D, bY4D, gg) {
                                var x14D = _n('v');
                                _rz(z, x14D, 'class', 51, eX4D, tW4D, gg);
                                var f34D = _mz(z, 'j', ['externalClass', 52, 'mode', 1, 'src', 2], [], eX4D, tW4D, gg);
                                _(x14D, f34D);
                                var o24D = _v();
                                _(x14D, o24D);
                                if (_oz(z, 55, eX4D, tW4D, gg)) {
                                    o24D.wxVkey = 1;
                                    var c44D = _n('v');
                                    _rz(z, c44D, 'class', 56, eX4D, tW4D, gg);
                                    _(o24D, c44D);
                                }
                                o24D.wxXCkey = 1;
                                _(bY4D, x14D);
                                return bY4D;
                            };
                            lU4D.wxXCkey = 4;
                            _2z(z, 49, aV4D, cX3D, fW3D, gg, lU4D, 'item', 'index', 'index');
                            _(a43D, oT4D);
                        }
                        l33D.wxXCkey = 1;
                        a43D.wxXCkey = 1;
                        a43D.wxXCkey = 3;
                        _(c13D, o23D);
                        _(hY3D, c13D);
                        return hY3D;
                    };
                    xU3D.wxXCkey = 4;
                    _2z(z, 18, oV3D, e, s, gg, xU3D, 'hotFeedsActivity', 'index', 'index');
                    _(cM3D, oT3D);
                } else if (_oz(z, 57, e, s, gg)) {
                    cM3D.wxVkey = 2;
                    var h54D = _n('v');
                    _rz(z, h54D, 'class', 58, e, s, gg);
                    var o64D = _n('v');
                    _rz(z, o64D, 'class', 59, e, s, gg);
                    _(h54D, o64D);
                    _(cM3D, h54D);
                }
                oL3D.wxXCkey = 1;
                cM3D.wxXCkey = 1;
                cM3D.wxXCkey = 3;
                _(cJ3D, hK3D);
            }
            cJ3D.wxXCkey = 1;
            cJ3D.wxXCkey = 3;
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
            var z = gz$gwx5_XC_12_2();
            var o84D = _n('r');
            _rz(z, o84D, 'style', 0, e, s, gg);
            var a04D = _n('el');
            a04D.attr['usePlace'] = true;
            _(o84D, a04D);
            var tA5D = _n('v');
            _rz(z, tA5D, 'class', 1, e, s, gg);
            var oD5D = _mz(z, 'cs', ['refresh', -1, 'containerClass', 2, 'externalClass', 1, 'publicNumber', 2], [], e, s, gg);
            _(tA5D, oD5D);
            var xE5D = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 5, 'mode', 1, 'src', 2, 'style', 3], [], e, s, gg);
            _(tA5D, xE5D);
            var oF5D = _n('v');
            _rz(z, oF5D, 'class', 9, e, s, gg);
            var fG5D = _oz(z, 10, e, s, gg);
            _(oF5D, fG5D);
            _(tA5D, oF5D);
            var eB5D = _v();
            _(tA5D, eB5D);
            if (_oz(z, 11, e, s, gg)) {
                eB5D.wxVkey = 1;
                var cH5D = _n('v');
                _rz(z, cH5D, 'class', 12, e, s, gg);
                var hI5D = _mz(z, 'g', ['externalClass', 13, 'mode', 1, 'src', 2], [], e, s, gg);
                _(cH5D, hI5D);
                var oJ5D = _n('v');
                _rz(z, oJ5D, 'class', 16, e, s, gg);
                var cK5D = _oz(z, 17, e, s, gg);
                _(oJ5D, cK5D);
                _(cH5D, oJ5D);
                var oL5D = _mz(z, 'e', ['useNew', -1, 'log', 18], [], e, s, gg);
                var lM5D = _mz(z, 'v', ['bind:tap', 19, 'class', 1], [], e, s, gg);
                var aN5D = _oz(z, 21, e, s, gg);
                _(lM5D, aN5D);
                _(oL5D, lM5D);
                _(cH5D, oL5D);
                _(eB5D, cH5D);
            } else {
                eB5D.wxVkey = 2;
                var tO5D = _n('v');
                _rz(z, tO5D, 'class', 22, e, s, gg);
                var eP5D = _n('j');
                _rz(z, eP5D, 'externalClass', 23, e, s, gg);
                var bQ5D = _mz(z, 'g', ['externalClass', 24, 'lazyLoad', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], e, s, gg);
                _(eP5D, bQ5D);
                _(tO5D, eP5D);
                var oR5D = _n('v');
                _rz(z, oR5D, 'class', 29, e, s, gg);
                var xS5D = _oz(z, 30, e, s, gg);
                _(oR5D, xS5D);
                _(tO5D, oR5D);
                _(eB5D, tO5D);
            }
            var oT5D = _n('v');
            _rz(z, oT5D, 'class', 31, e, s, gg);
            var fU5D = _oz(z, 32, e, s, gg);
            _(oT5D, fU5D);
            _(tA5D, oT5D);
            var cV5D = _n('v');
            _rz(z, cV5D, 'class', 33, e, s, gg);
            var hW5D = _mz(z, 'button', ['bindtap', 34, 'class', 1, 'data-share-position', 2, 'openType', 3], [], e, s, gg);
            var oX5D = _oz(z, 38, e, s, gg);
            _(hW5D, oX5D);
            _(cV5D, hW5D);
            _(tA5D, cV5D);
            var bC5D = _v();
            _(tA5D, bC5D);
            if (_oz(z, 39, e, s, gg)) {
                bC5D.wxVkey = 1;
                var cY5D = _n('v');
                _rz(z, cY5D, 'class', 40, e, s, gg);
                var oZ5D = _mz(z, 'g', ['externalClass', 41, 'lazyLoad', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], e, s, gg);
                _(cY5D, oZ5D);
                var l15D = _n('v');
                _rz(z, l15D, 'class', 46, e, s, gg);
                var a25D = _n('v');
                _rz(z, a25D, 'class', 47, e, s, gg);
                var t35D = _oz(z, 48, e, s, gg);
                _(a25D, t35D);
                _(l15D, a25D);
                var e45D = _n('v');
                _rz(z, e45D, 'class', 49, e, s, gg);
                var b55D = _mz(z, 'g', ['externalClass', 50, 'lazyLoad', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], e, s, gg);
                _(e45D, b55D);
                var o65D = _n('v');
                _rz(z, o65D, 'class', 55, e, s, gg);
                var x75D = _oz(z, 56, e, s, gg);
                _(o65D, x75D);
                _(e45D, o65D);
                _(l15D, e45D);
                _(cY5D, l15D);
                var o85D = _mz(z, 'v', ['bind:tap', 57, 'class', 1], [], e, s, gg);
                var f95D = _oz(z, 59, e, s, gg);
                _(o85D, f95D);
                _(cY5D, o85D);
                _(bC5D, cY5D);
            }
            eB5D.wxXCkey = 1;
            eB5D.wxXCkey = 3;
            eB5D.wxXCkey = 3;
            bC5D.wxXCkey = 1;
            bC5D.wxXCkey = 3;
            _(o84D, tA5D);
            var l94D = _v();
            _(o84D, l94D);
            if (_oz(z, 60, e, s, gg)) {
                l94D.wxVkey = 1;
                var c05D = _mz(z, 'f6', ['showEmptyList', -1, 'TRACKING_INFO', 61, 'collectionActivityNo', 1, 'recSceneKey', 2], [], e, s, gg);
                _(l94D, c05D);
            }
            var hA6D = _mz(z, 'bp', ['bind:onSubscribeChange', 64, 'id', 1, 'locationSubscribeMessage', 2, 'useExternal', 3], [], e, s, gg);
            _(o84D, hA6D);
            l94D.wxXCkey = 1;
            l94D.wxXCkey = 3;
            _(r, o84D);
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
                g = '$gwx5_XC_12';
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
    $gwx5_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['pages/$/c4.wxml'] = [$gwx5_XC_12, './pages/$/c4.wxml'];
} else {
    __wxAppCode__['pages/$/c4.wxml'] = $gwx5_XC_12('./pages/$/c4.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['pages/paySuccessRecommend/paySuccessRecommend.wxml'] = [$gwx5_XC_12, './pages/paySuccessRecommend/paySuccessRecommend.wxml'];
} else {
    __wxAppCode__['pages/paySuccessRecommend/paySuccessRecommend.wxml'] = $gwx5_XC_12('./pages/paySuccessRecommend/paySuccessRecommend.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['pages/$/c4.wxss'] = setCssToHead(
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
            path: './pages/$/c4.wxss'
        }
    );
    __wxAppCode__['pages/paySuccessRecommend/paySuccessRecommend.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bj8{height:',
            [0, 96],
            ';width:',
            [0, 96],
            '}\n.',
            [1],
            'gk{align-items:center;background:#fff;display:flex;flex-direction:column;margin-bottom:',
            [0, 16],
            ';padding-bottom:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            't{color:#151516;font-size:',
            [0, 40],
            ';font-weight:500;height:',
            [0, 40],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 40],
            ';text-align:center}\n.',
            [1],
            'bj9{background:#f7f7f7;border-radius:',
            [0, 8],
            ';height:',
            [0, 72],
            ';margin-top:',
            [0, 24],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'bj9 .',
            [1],
            'j{color:#58595b;font-size:',
            [0, 28],
            ';line-height:normal;margin-left:',
            [0, 8],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 392],
            '}\n.',
            [1],
            'bj_{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 26],
            ';height:',
            [0, 48],
            ';justify-content:center;margin-left:',
            [0, 24],
            ';width:',
            [0, 84],
            '}\n.',
            [1],
            'bj9,.',
            [1],
            'bj_{align-items:center;display:flex}\n.',
            [1],
            'bj9{flex-direction:row;justify-content:flex-start;padding:',
            [0, 12],
            '}\n.',
            [1],
            'bj9 .',
            [1],
            'h{border-radius:',
            [0, 4],
            ';height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'bj-{align-items:center;display:flex;flex-direction:row;height:',
            [0, 44],
            ';justify-content:center;margin-top:',
            [0, 20],
            ';width:100%}\n.',
            [1],
            'bj- .',
            [1],
            'g3{border-radius:',
            [0, 8],
            ';height:',
            [0, 44],
            ';width:',
            [0, 44],
            '}\n.',
            [1],
            'bj- .',
            [1],
            'j{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'h1{color:#9c9c9c;font-size:',
            [0, 24],
            ';height:',
            [0, 24],
            ';line-height:',
            [0, 24],
            ';margin-top:',
            [0, 58],
            '}\n.',
            [1],
            'b-{margin-top:',
            [0, 24],
            ';position:relative;width:',
            [0, 580],
            '}\n.',
            [1],
            'b- .',
            [1],
            'bgw{background-color:var(--theme-color-green,#07c160);color:#fff;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:100%}\n.',
            [1],
            'b- .',
            [1],
            'bgw,.',
            [1],
            'bka{border-radius:',
            [0, 8],
            '}\n.',
            [1],
            'bka{align-items:center;background:#f7f7f7;display:flex;flex-direction:row;height:',
            [0, 104],
            ';justify-content:flex-start;margin-top:',
            [0, 24],
            ';padding:',
            [0, 12],
            ';width:',
            [0, 702],
            '}\n.',
            [1],
            'bka .',
            [1],
            'fj{border-radius:',
            [0, 8],
            ';height:',
            [0, 80],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'bka .',
            [1],
            'tg{display:flex;flex-direction:column;justify-content:space-between;margin-left:',
            [0, 12],
            ';width:',
            [0, 434],
            '}\n.',
            [1],
            'bka .',
            [1],
            'd0{color:#151516;font-size:',
            [0, 28],
            ';height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';max-width:',
            [0, 414],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'bka .',
            [1],
            'a67{align-items:center;color:#9c9c9c;display:flex;flex-direction:row;font-size:',
            [0, 24],
            ';height:',
            [0, 24],
            ';line-height:',
            [0, 24],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'bka .',
            [1],
            'bkb{height:',
            [0, 28],
            ';margin-right:2px;width:',
            [0, 20],
            '}\n.',
            [1],
            'bka .',
            [1],
            'a68{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 390],
            '}\n.',
            [1],
            'bka .',
            [1],
            'aii{align-items:center;border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';justify-content:center;margin-left:',
            [0, 24],
            ';width:',
            [0, 136],
            '}\n.',
            [1],
            'be0{width:100vw}\n.',
            [1],
            'bkc{border-radius:0!important}\n'
        ],
        undefined,
        {
            path: './pages/paySuccessRecommend/paySuccessRecommend.wxss'
        }
    );
}
