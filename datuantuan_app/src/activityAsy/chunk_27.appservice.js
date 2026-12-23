$gwx4_XC_20 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_20 || [];
        function gz$gwx4_XC_20_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_20_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_20_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_20_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'dv']);
                Z([3, 'dw']);
                Z([3, 'h']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'userInfo']], [3, 'avatar']]);
                Z([3, 'dy']);
                Z([[6], [[7], [3, 'item']], [3, 'commentTime']]);
                Z([[6], [[7], [3, 'item']], [3, 'allGoodsName']]);
                Z([[7], [3, 'showState']]);
                Z([3, 'd3']);
                Z([[7], [3, 'showExpendBtn']]);
                Z([3, 'handleTap']);
                Z([3, 'd4']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'commentsInfo']], [3, 'doc']]);
                Z([3, 'd8']);
                Z(z[10]);
                Z([
                    a,
                    [3, 'd4 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'textCollapse']],
                        [1, 'd5'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'textCollapse']],
                    [[7], [3, 'showMoreTip']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'commentsInfo']], [3, 'elementsInfo']],
                        [[6], [[6], [[6], [[7], [3, 'item']], [3, 'commentsInfo']], [3, 'elementsInfo']], [3, 'length']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[6], [[6], [[7], [3, 'item']], [3, 'commentsInfo']], [3, 'elementsInfo']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'subIndex']);
                Z([3, 'subItem']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']]);
                Z(z[18]);
                Z([3, 'd-']);
                Z([a, [3, 'width:454rpx;margin-right:'], [[7], [3, 'mediaGapRpx']], [3, 'rpx;max-height: 600rpx']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'subItem']], [3, 'type']],
                    [[6], [[7], [3, 'ELEMENTS_TYPE']], [3, 'AUDIO']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'canPreviewMedia']],
                    [
                        [2, '!'],
                        [
                            [2, '&&'],
                            [[7], [3, 'customPreview']],
                            [[7], [3, 'canCustomPreview']]
                        ]
                    ]
                ]);
                Z([3, 'playEnded']);
                Z([3, 'playVideo']);
                Z([[6], [[7], [3, 'subItem']], [3, 'coverUrl']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isFromVideoSwiper']],
                    [1, ''],
                    [[7], [3, 'videoPlaying']]
                ]);
                Z([[6], [[7], [3, 'subItem']], [3, 'url']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'customPreview']],
                        [[7], [3, 'canCustomPreview']]
                    ],
                    [1, 'k6'],
                    [1, '']
                ]);
                Z([[7], [3, 'subIndex']]);
                Z([3, 'width:454rpx']);
                Z([3, 'widthFix']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'subItem']], [3, 'coverUrl']],
                    [[7], [3, 'DEFAULT_VIDEO_COVER']]
                ]);
                Z([1, false]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'customPreview']],
                        [[7], [3, 'canCustomPreview']]
                    ],
                    [1, 'k6'],
                    [1, 'handlePreviewImage']
                ]);
                Z(z[20]);
                Z(z[32]);
                Z(z[30]);
                Z(z[33]);
                Z(z[34]);
                Z(z[30]);
                Z(z[36]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'commentsInfo']], [3, 'elementsInfo']],
                        [[6], [[6], [[6], [[7], [3, 'item']], [3, 'commentsInfo']], [3, 'elementsInfo']], [3, 'length']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[6], [[6], [[7], [3, 'item']], [3, 'commentsInfo']], [3, 'elementsInfo']], [3, 'length']],
                        [1, 2]
                    ]
                ]);
                Z(z[18]);
                Z(z[19]);
                Z(z[20]);
                Z(z[18]);
                Z(z[22]);
                Z([3, 'width:341rpx;height:341rpx; margin-right: 8rpx']);
                Z(z[24]);
                Z(z[25]);
                Z(z[26]);
                Z(z[27]);
                Z(z[28]);
                Z(z[29]);
                Z(z[30]);
                Z(z[31]);
                Z(z[32]);
                Z([3, 'width:341rpx;height:341rpx;']);
                Z([3, 'aspectFill']);
                Z(z[35]);
                Z(z[36]);
                Z(z[37]);
                Z(z[20]);
                Z(z[32]);
                Z(z[30]);
                Z(z[61]);
                Z(z[62]);
                Z(z[30]);
                Z(z[36]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'commentsInfo']], [3, 'elementsInfo']],
                        [[6], [[6], [[6], [[7], [3, 'item']], [3, 'commentsInfo']], [3, 'elementsInfo']], [3, 'length']]
                    ],
                    [
                        [2, '>='],
                        [[6], [[6], [[6], [[7], [3, 'item']], [3, 'commentsInfo']], [3, 'elementsInfo']], [3, 'length']],
                        [1, 3]
                    ]
                ]);
                Z([
                    a,
                    [3, 'd9 '],
                    [
                        [2, '?:'],
                        [
                            [2, '%'],
                            [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [3, 'length']],
                            [1, 3]
                        ],
                        [1, ''],
                        [1, 'd_']
                    ]
                ]);
                Z(z[22]);
                Z([3, 'width:456rpx;height:456rpx; margin-right: 8rpx;']);
                Z([
                    [2, '==='],
                    [[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 0]], [3, 'type']],
                    [[6], [[7], [3, 'ELEMENTS_TYPE']], [3, 'AUDIO']]
                ]);
                Z(z[25]);
                Z(z[26]);
                Z(z[27]);
                Z([[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 0]], [3, 'coverUrl']]);
                Z(z[29]);
                Z([[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 0]], [3, 'url']]);
                Z(z[31]);
                Z([1, 0]);
                Z([3, 'width:456rpx;height:456rpx;']);
                Z(z[62]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 0]], [3, 'coverUrl']],
                    [[7], [3, 'DEFAULT_VIDEO_COVER']]
                ]);
                Z(z[36]);
                Z(z[37]);
                Z(z[20]);
                Z(z[85]);
                Z(z[83]);
                Z(z[86]);
                Z(z[62]);
                Z(z[83]);
                Z(z[36]);
                Z([3, 'eb']);
                Z([3, 'width:224rpx;height:456rpx']);
                Z([
                    [2, '==='],
                    [[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 1]], [3, 'type']],
                    [[6], [[7], [3, 'ELEMENTS_TYPE']], [3, 'AUDIO']]
                ]);
                Z(z[25]);
                Z(z[26]);
                Z(z[27]);
                Z([[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 1]], [3, 'coverUrl']]);
                Z(z[29]);
                Z([[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 1]], [3, 'url']]);
                Z(z[31]);
                Z([1, 1]);
                Z([3, 'width:224rpx;height:224rpx;margin-bottom: 8rpx']);
                Z(z[62]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 1]], [3, 'coverUrl']],
                    [[7], [3, 'DEFAULT_VIDEO_COVER']]
                ]);
                Z(z[36]);
                Z([
                    [2, '!=='],
                    [[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 1]], [3, 'type']],
                    [[6], [[7], [3, 'ELEMENTS_TYPE']], [3, 'AUDIO']]
                ]);
                Z(z[37]);
                Z(z[20]);
                Z(z[108]);
                Z(z[106]);
                Z([3, 'width:224rpx;height:224rpx;;margin-bottom: 8rpx']);
                Z(z[62]);
                Z(z[106]);
                Z(z[36]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 2]], [3, 'type']],
                    [[6], [[7], [3, 'ELEMENTS_TYPE']], [3, 'AUDIO']]
                ]);
                Z(z[25]);
                Z(z[26]);
                Z(z[27]);
                Z([[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 2]], [3, 'coverUrl']]);
                Z(z[29]);
                Z([[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 2]], [3, 'url']]);
                Z(z[31]);
                Z([1, 2]);
                Z([3, 'width:224rpx;height:224rpx;']);
                Z(z[62]);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 2]], [3, 'coverUrl']],
                    [[7], [3, 'DEFAULT_VIDEO_COVER']]
                ]);
                Z(z[36]);
                Z([
                    [2, '!=='],
                    [[6], [[6], [[6], [[6], [[7], [3, 'item']], [3, 'newCommentsInfo']], [3, 'elementsInfo']], [1, 2]], [3, 'type']],
                    [[6], [[7], [3, 'ELEMENTS_TYPE']], [3, 'AUDIO']]
                ]);
                Z(z[37]);
                Z(z[20]);
                Z(z[130]);
                Z(z[128]);
                Z(z[131]);
                Z(z[62]);
                Z(z[128]);
                Z(z[36]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[6], [[7], [3, 'item']], [3, 'commentsInfo']], [3, 'elementsInfo']], [3, 'length']],
                    [1, 3]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showReplyInfo']],
                        [[6], [[7], [3, 'item']], [3, 'replyInfo']]
                    ],
                    [[6], [[6], [[7], [3, 'item']], [3, 'replyInfo']], [3, 'replyContent']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'replyInfo']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [
                                    [2, '&&'],
                                    [[7], [3, 'showActivityEntry']],
                                    [[6], [[7], [3, 'item']], [3, 'groupInfo']]
                                ],
                                [[6], [[6], [[7], [3, 'item']], [3, 'groupInfo']], [3, 'activityNo']]
                            ],
                            [[6], [[6], [[7], [3, 'item']], [3, 'groupInfo']], [3, 'activityTitle']]
                        ]
                    ],
                    [[7], [3, 'replyUseBubbleTheme']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [[7], [3, 'showActivityEntry']],
                            [[6], [[7], [3, 'item']], [3, 'groupInfo']]
                        ],
                        [[6], [[6], [[7], [3, 'item']], [3, 'groupInfo']], [3, 'activityNo']]
                    ],
                    [[6], [[6], [[7], [3, 'item']], [3, 'groupInfo']], [3, 'activityTitle']]
                ]);
                Z([3, 'onImpr']);
                Z([[7], [3, 'activityCardSn']]);
                Z([3, 'forwardActivity']);
                Z([
                    a,
                    [3, 'ed '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showFollow']],
                        [1, ''],
                        [1, 'ee']
                    ]
                ]);
                Z(z[62]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'groupInfo']], [3, 'hdImgUrl']]);
                Z([3, 'eg']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showFollow']],
                    [[6], [[7], [3, 'item']], [3, 'ownerInfo']]
                ]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'ownerInfo']], [3, 'avatar']]);
                Z([3, 'es']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'groupInfo']], [3, 'participateCount']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_20_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_20_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_20 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_20 = true;
        var x = ['./activityAsy/a/n.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_20_1();
            var c2G = _n('v');
            _rz(z, c2G, 'class', 0, e, s, gg);
            var c5G = _n('v');
            _rz(z, c5G, 'class', 1, e, s, gg);
            var l7G = _mz(z, 'j', ['externalClass', 2, 'src', 1], [], e, s, gg);
            _(c5G, l7G);
            var a8G = _n('v');
            _rz(z, a8G, 'class', 4, e, s, gg);
            var t9G = _v();
            _(a8G, t9G);
            if (_oz(z, 5, e, s, gg)) {
                t9G.wxVkey = 1;
            }
            var e0G = _v();
            _(a8G, e0G);
            if (_oz(z, 6, e, s, gg)) {
                e0G.wxVkey = 1;
            }
            t9G.wxXCkey = 1;
            e0G.wxXCkey = 1;
            _(c5G, a8G);
            var o6G = _v();
            _(c5G, o6G);
            if (_oz(z, 7, e, s, gg)) {
                o6G.wxVkey = 1;
            }
            o6G.wxXCkey = 1;
            _(c2G, c5G);
            var bAH = _n('v');
            _rz(z, bAH, 'class', 8, e, s, gg);
            var oBH = _v();
            _(bAH, oBH);
            if (_oz(z, 9, e, s, gg)) {
                oBH.wxVkey = 1;
                var cFH = _mz(z, 'v', ['bindtap', 10, 'class', 1], [], e, s, gg);
                var hGH = _mz(z, 'n', ['showArrow', -1, 'content', 12, 'expendClass', 1], [], e, s, gg);
                _(cFH, hGH);
                _(oBH, cFH);
            } else {
                oBH.wxVkey = 2;
                var oHH = _mz(z, 'v', ['bindtap', 14, 'class', 1], [], e, s, gg);
                var cIH = _v();
                _(oHH, cIH);
                if (_oz(z, 16, e, s, gg)) {
                    cIH.wxVkey = 1;
                }
                cIH.wxXCkey = 1;
                _(oBH, oHH);
            }
            var xCH = _v();
            _(bAH, xCH);
            if (_oz(z, 17, e, s, gg)) {
                xCH.wxVkey = 1;
                var oJH = _v();
                _(xCH, oJH);
                var lKH = function (tMH, aLH, eNH, gg) {
                    var oPH = _mz(z, 'v', ['class', 22, 'style', 1], [], tMH, aLH, gg);
                    var xQH = _v();
                    _(oPH, xQH);
                    if (_oz(z, 24, tMH, aLH, gg)) {
                        xQH.wxVkey = 1;
                        var oRH = _v();
                        _(xQH, oRH);
                        if (_oz(z, 25, tMH, aLH, gg)) {
                            oRH.wxVkey = 1;
                            var fSH = _mz(z, 'k', ['bind:onPlayEnded', 26, 'bind:onPlayVideo', 1, 'cover', 2, 'playing', 3, 'url', 4], [], tMH, aLH, gg);
                            _(oRH, fSH);
                        } else {
                            oRH.wxVkey = 2;
                            var cTH = _mz(z, 'a', ['lazyLoad', -1, 'catchtap', 31, 'data-media-idx', 1, 'externalStyle', 2, 'mode', 3, 'src', 4, 'webp', 5], [], tMH, aLH, gg);
                            _(oRH, cTH);
                        }
                        oRH.wxXCkey = 1;
                        oRH.wxXCkey = 3;
                        oRH.wxXCkey = 3;
                    } else {
                        xQH.wxVkey = 2;
                        var hUH = _mz(
                            z,
                            'a',
                            ['lazyLoad', -1, 'catchtap', 37, 'data-elements-info', 1, 'data-media-idx', 2, 'data-src', 3, 'externalStyle', 4, 'mode', 5, 'src', 6, 'webp', 7],
                            [],
                            tMH,
                            aLH,
                            gg
                        );
                        _(xQH, hUH);
                    }
                    xQH.wxXCkey = 1;
                    xQH.wxXCkey = 3;
                    xQH.wxXCkey = 3;
                    _(eNH, oPH);
                    return eNH;
                };
                oJH.wxXCkey = 4;
                _2z(z, 20, lKH, e, s, gg, oJH, 'subItem', 'subIndex', 'subIndex');
            }
            var oDH = _v();
            _(bAH, oDH);
            if (_oz(z, 45, e, s, gg)) {
                oDH.wxVkey = 1;
                var oVH = _v();
                _(oDH, oVH);
                var cWH = function (lYH, oXH, aZH, gg) {
                    var e2H = _mz(z, 'v', ['class', 50, 'style', 1], [], lYH, oXH, gg);
                    var b3H = _v();
                    _(e2H, b3H);
                    if (_oz(z, 52, lYH, oXH, gg)) {
                        b3H.wxVkey = 1;
                        var o4H = _v();
                        _(b3H, o4H);
                        if (_oz(z, 53, lYH, oXH, gg)) {
                            o4H.wxVkey = 1;
                            var x5H = _mz(z, 'k', ['bind:onPlayEnded', 54, 'bind:onPlayVideo', 1, 'cover', 2, 'playing', 3, 'url', 4], [], lYH, oXH, gg);
                            _(o4H, x5H);
                        } else {
                            o4H.wxVkey = 2;
                            var o6H = _mz(z, 'a', ['lazyLoad', -1, 'catchtap', 59, 'data-media-idx', 1, 'externalStyle', 2, 'mode', 3, 'src', 4, 'webp', 5], [], lYH, oXH, gg);
                            _(o4H, o6H);
                        }
                        o4H.wxXCkey = 1;
                        o4H.wxXCkey = 3;
                        o4H.wxXCkey = 3;
                    } else {
                        b3H.wxVkey = 2;
                        var f7H = _mz(
                            z,
                            'a',
                            ['lazyLoad', -1, 'catchtap', 65, 'data-elements-info', 1, 'data-media-idx', 2, 'data-src', 3, 'externalStyle', 4, 'mode', 5, 'src', 6, 'webp', 7],
                            [],
                            lYH,
                            oXH,
                            gg
                        );
                        _(b3H, f7H);
                    }
                    b3H.wxXCkey = 1;
                    b3H.wxXCkey = 3;
                    b3H.wxXCkey = 3;
                    _(aZH, e2H);
                    return aZH;
                };
                oVH.wxXCkey = 4;
                _2z(z, 48, cWH, e, s, gg, oVH, 'subItem', 'subIndex', 'subIndex');
            }
            var fEH = _v();
            _(bAH, fEH);
            if (_oz(z, 73, e, s, gg)) {
                fEH.wxVkey = 1;
                var c8H = _n('v');
                _rz(z, c8H, 'class', 74, e, s, gg);
                var h9H = _mz(z, 'v', ['class', 75, 'style', 1], [], e, s, gg);
                var o0H = _v();
                _(h9H, o0H);
                if (_oz(z, 77, e, s, gg)) {
                    o0H.wxVkey = 1;
                    var cAI = _v();
                    _(o0H, cAI);
                    if (_oz(z, 78, e, s, gg)) {
                        cAI.wxVkey = 1;
                        var oBI = _mz(z, 'k', ['bind:onPlayEnded', 79, 'bind:onPlayVideo', 1, 'cover', 2, 'playing', 3, 'url', 4], [], e, s, gg);
                        _(cAI, oBI);
                    } else {
                        cAI.wxVkey = 2;
                        var lCI = _mz(z, 'a', ['lazyLoad', -1, 'catchtap', 84, 'data-media-idx', 1, 'externalStyle', 2, 'mode', 3, 'src', 4, 'webp', 5], [], e, s, gg);
                        _(cAI, lCI);
                    }
                    cAI.wxXCkey = 1;
                    cAI.wxXCkey = 3;
                    cAI.wxXCkey = 3;
                } else {
                    o0H.wxVkey = 2;
                    var aDI = _mz(
                        z,
                        'a',
                        ['lazyLoad', -1, 'catchtap', 90, 'data-elements-info', 1, 'data-media-idx', 2, 'data-src', 3, 'externalStyle', 4, 'mode', 5, 'src', 6, 'webp', 7],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(o0H, aDI);
                }
                o0H.wxXCkey = 1;
                o0H.wxXCkey = 3;
                o0H.wxXCkey = 3;
                _(c8H, h9H);
                var tEI = _mz(z, 'v', ['class', 98, 'style', 1], [], e, s, gg);
                var eFI = _v();
                _(tEI, eFI);
                if (_oz(z, 100, e, s, gg)) {
                    eFI.wxVkey = 1;
                    var fKI = _v();
                    _(eFI, fKI);
                    if (_oz(z, 101, e, s, gg)) {
                        fKI.wxVkey = 1;
                        var cLI = _mz(z, 'k', ['bind:onPlayEnded', 102, 'bind:onPlayVideo', 1, 'cover', 2, 'playing', 3, 'url', 4], [], e, s, gg);
                        _(fKI, cLI);
                    } else {
                        fKI.wxVkey = 2;
                        var hMI = _mz(z, 'a', ['lazyLoad', -1, 'catchtap', 107, 'data-media-idx', 1, 'externalStyle', 2, 'mode', 3, 'src', 4, 'webp', 5], [], e, s, gg);
                        _(fKI, hMI);
                    }
                    fKI.wxXCkey = 1;
                    fKI.wxXCkey = 3;
                    fKI.wxXCkey = 3;
                }
                var bGI = _v();
                _(tEI, bGI);
                if (_oz(z, 113, e, s, gg)) {
                    bGI.wxVkey = 1;
                    var oNI = _mz(
                        z,
                        'a',
                        ['lazyLoad', -1, 'catchtap', 114, 'data-elements-info', 1, 'data-media-idx', 2, 'data-src', 3, 'externalStyle', 4, 'mode', 5, 'src', 6, 'webp', 7],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(bGI, oNI);
                }
                var oHI = _v();
                _(tEI, oHI);
                if (_oz(z, 122, e, s, gg)) {
                    oHI.wxVkey = 1;
                    var cOI = _v();
                    _(oHI, cOI);
                    if (_oz(z, 123, e, s, gg)) {
                        cOI.wxVkey = 1;
                        var oPI = _mz(z, 'k', ['bind:onPlayEnded', 124, 'bind:onPlayVideo', 1, 'cover', 2, 'playing', 3, 'url', 4], [], e, s, gg);
                        _(cOI, oPI);
                    } else {
                        cOI.wxVkey = 2;
                        var lQI = _mz(z, 'a', ['lazyLoad', -1, 'catchtap', 129, 'data-media-idx', 1, 'externalStyle', 2, 'mode', 3, 'src', 4, 'webp', 5], [], e, s, gg);
                        _(cOI, lQI);
                    }
                    cOI.wxXCkey = 1;
                    cOI.wxXCkey = 3;
                    cOI.wxXCkey = 3;
                }
                var xII = _v();
                _(tEI, xII);
                if (_oz(z, 135, e, s, gg)) {
                    xII.wxVkey = 1;
                    var aRI = _mz(
                        z,
                        'a',
                        ['lazyLoad', -1, 'catchtap', 136, 'data-elements-info', 1, 'data-media-idx', 2, 'data-src', 3, 'externalStyle', 4, 'mode', 5, 'src', 6, 'webp', 7],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(xII, aRI);
                }
                var oJI = _v();
                _(tEI, oJI);
                if (_oz(z, 144, e, s, gg)) {
                    oJI.wxVkey = 1;
                }
                eFI.wxXCkey = 1;
                eFI.wxXCkey = 3;
                bGI.wxXCkey = 1;
                bGI.wxXCkey = 3;
                oHI.wxXCkey = 1;
                oHI.wxXCkey = 3;
                xII.wxXCkey = 1;
                xII.wxXCkey = 3;
                oJI.wxXCkey = 1;
                _(c8H, tEI);
                _(fEH, c8H);
            }
            oBH.wxXCkey = 1;
            oBH.wxXCkey = 3;
            xCH.wxXCkey = 1;
            xCH.wxXCkey = 3;
            oDH.wxXCkey = 1;
            oDH.wxXCkey = 3;
            fEH.wxXCkey = 1;
            fEH.wxXCkey = 3;
            _(c2G, bAH);
            var h3G = _v();
            _(c2G, h3G);
            if (_oz(z, 145, e, s, gg)) {
                h3G.wxVkey = 1;
                var tSI = _mz(z, 'l', ['replyInfo', 146, 'useBubbleTheme', 1], [], e, s, gg);
                _(h3G, tSI);
            }
            var o4G = _v();
            _(c2G, o4G);
            if (_oz(z, 148, e, s, gg)) {
                o4G.wxVkey = 1;
                var eTI = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 149, 'data-tracking-sn', 1], [], e, s, gg);
                var bUI = _mz(z, 'v', ['catchtap', 151, 'class', 1], [], e, s, gg);
                var oVI = _mz(z, 'a', ['mode', 153, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(bUI, oVI);
                var xWI = _n('v');
                var oXI = _v();
                _(xWI, oXI);
                if (_oz(z, 156, e, s, gg)) {
                    oXI.wxVkey = 1;
                    var cZI = _mz(z, 'a', ['src', 157, 'vClass', 1], [], e, s, gg);
                    _(oXI, cZI);
                }
                var fYI = _v();
                _(xWI, fYI);
                if (_oz(z, 159, e, s, gg)) {
                    fYI.wxVkey = 1;
                }
                oXI.wxXCkey = 1;
                oXI.wxXCkey = 3;
                fYI.wxXCkey = 1;
                _(bUI, xWI);
                _(eTI, bUI);
                _(o4G, eTI);
            }
            h3G.wxXCkey = 1;
            h3G.wxXCkey = 3;
            o4G.wxXCkey = 1;
            o4G.wxXCkey = 3;
            _(r, c2G);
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
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx4_XC_20';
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
    $gwx4_XC_20();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/n.wxml'] = [$gwx4_XC_20, './activityAsy/a/n.wxml'];
} else {
    __wxAppCode__['activityAsy/a/n.wxml'] = $gwx4_XC_20('./activityAsy/a/n.wxml');
}
__wxRoute = 'activityAsy/a/n';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/n.js';
define(
    'activityAsy/a/n.js',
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

        var e = require('../../c');
        var t = require('../$/a0');
        require('../../n/bh/a');
        var i = require('../$/h9');
        var a = require('../$/ia');
        var { store: r = {} } = getApp();
        var {
            main: { systemInfo: s }
        } = r.getState && r.getState();
        (0, e.p)({
            p: {
                item: [3, {}],
                mediaWidthRpx: [1, 223],
                mediaGapRpx: [1, 12],
                canPreviewMedia: [2, true],
                showState: [2, false],
                showActivityEntry: [2, false],
                showExpendBtn: [2, false],
                showMoreTip: [2, false],
                textCollapse: [2, true],
                activityCardSn: [1, 0],
                showReplyInfo: [2, false],
                replyUseBubbleTheme: [2, true],
                customPreview: [2, false],
                isFromVideoSwiper: [2, false],
                showCheckbox: [2, false],
                isSelected: [2, false],
                showFollow: [2, true]
            },
            d: {
                ELEMENTS_TYPE: i.E,
                FILTER_STATUS_TEXT: a.F,
                DEFAULT_VIDEO_COVER: e.X,
                ActivityStatus: e.M,
                videoPlaying: false,
                canCustomPreview: false
            },
            lifetimes: {
                attached() {
                    this.s({
                        canCustomPreview: ['ios', 'android', 'devtools'].indexOf(s.platform) > -1 && !s.environment
                    });
                }
            },
            m: {
                playVideo() {
                    if (this.canPreviewMedia) {
                        this.s({
                            videoPlaying: true
                        });
                    }
                },
                playEnded() {
                    this.s({
                        videoPlaying: false
                    });
                },
                handlePreviewImage(t) {
                    if (this.canPreviewMedia) {
                        var { src: a, elementsInfo: r } = (0, e.g)(t);
                        var s = (r || []).filter((e) => e.type !== i.E.AUDIO).map((e) => e.url);
                        this.previewImage({
                            current: a,
                            urls: s
                        });
                    }
                },
                previewImage(i) {
                    var { current: a, urls: r } = i;
                    var { currentUrl: s, urlList: n } = (0, t.g)({
                        current: a,
                        urls: r
                    });
                    e.w.previewImage({
                        current: s,
                        urls: n
                    });
                },
                k6(t) {
                    var { mediaIdx: i } = (0, e.g)(t);
                    if (this.canPreviewMedia) {
                        this.t('preview', {
                            mediaIdx: i
                        });
                    } else {
                        this.handleTap();
                    }
                },
                delete() {
                    this.t('delete');
                },
                forwardActivity() {
                    var { item: e, activityCardSn: t } = this;
                    if (t) {
                        this.$click({
                            page_el_sn: t
                        });
                    }
                    this.t('forwardActivity', {
                        groupInfo: e.groupInfo
                    });
                },
                onImpr(t) {
                    var { trackingSn: i } = (0, e.g)(t);
                    if (i) {
                        this.$impr({
                            page_el_sn: i
                        });
                    }
                },
                handleTap() {
                    this.t('onTap', {
                        item: this.item
                    });
                },
                handleSelect() {
                    this.t('onSelect');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/n.js'
    }
);
require('./activityAsy/a/n.js');
