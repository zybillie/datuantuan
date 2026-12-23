$gwx_XC_10 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_10 || [];
        function gz$gwx_XC_10_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'gk bp3 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isOver']],
                        [1, 'bsg'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'followerList']], [3, 'length']],
                    [1, 3]
                ]);
                Z([3, 'followerInfo']);
                Z([[7], [3, 'followerList']]);
                Z([3, 'participateNo']);
                Z([[9], [[9], [[8], 'followerInfo', [[7], [3, 'followerInfo']]], [[8], 'isAdmin', [[7], [3, 'isAdmin']]]], [[8], 'isOwner', [[7], [3, 'isOwner']]]]);
                Z([3, 'item']);
                Z(z[2]);
                Z(z[3]);
                Z(z[4]);
                Z(z[5]);
                Z(z[6]);
                Z(z[6]);
                Z([3, 'bsi']);
                Z([[6], [[7], [3, 'followerInfo']], [3, 'avatar']]);
                Z([3, 'bsk']);
                Z(z[14]);
                Z([[6], [[7], [3, 'followerInfo']], [3, 'nickName']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1;
        }
        function gz$gwx_XC_10_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_10_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_10_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'item']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'isBaned']]
                    ]
                ]);
                Z([
                    a,
                    [3, 'index-feeds-item external-class '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'feedsType']],
                            [[6], [[7], [3, 'FEEDS_TYPE']], [3, 'COMBINATION']]
                        ],
                        [1, 'pl'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[6], [[7], [3, 'item']], [3, 'sort']],
                            [[7], [3, 'showTopIcon']]
                        ],
                        [1, 'p0'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'feedsType']],
                            [[6], [[7], [3, 'FEEDS_TYPE']], [3, 'TOPIC']]
                        ],
                        [1, 'pm'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showSubscribeGuide']],
                        [1, 'p-'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showAuthor']],
                        [1, 'px'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'feedsType']]);
                Z([[6], [[7], [3, 'item']], [3, 'isOver']]);
                Z([[6], [[7], [3, 'item']], [3, 'activityNo']]);
                Z([[7], [3, 'cateId']]);
                Z([[6], [[7], [3, 'item']], [3, 'feedSn']]);
                Z(z[2]);
                Z([[6], [[7], [3, 'item']], [3, 'recReportGoodsIdList']]);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'item']], [3, 'canCopyHelpSell']],
                    [1, 'hsell'],
                    [1, 'other']
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'requestId']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'feedsHpV1G2']],
                    [[6], [[7], [3, 'item']], [3, 'showCommentsLabelIds']],
                    [1, '']
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'showLabelIds']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showAuthor']],
                        [
                            [2, '!=='],
                            [[6], [[7], [3, 'item']], [3, 'feedsType']],
                            [[6], [[7], [3, 'FEEDS_TYPE']], [3, 'COMBINATION']]
                        ]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'showUserLabelIds']],
                    [1, '']
                ]);
                Z([[7], [3, 'tab']]);
                Z([[6], [[7], [3, 'item']], [3, 'topicNo']]);
                Z([[6], [[7], [3, 'item']], [3, 'trackingExtParams']]);
                Z([[7], [3, 'feedsItemStyle']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showAuthor']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'feedsType']],
                        [[6], [[7], [3, 'FEEDS_TYPE']], [3, 'COMBINATION']]
                    ]
                ]);
                Z([3, 'qh']);
                Z([3, 'qi']);
                Z([[6], [[7], [3, 'feedsCardSkinObj']], [3, 'topBg']]);
                Z(z[22]);
                Z([3, 'qk']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'item']], [3, 'isSupplySupport']],
                        [[7], [3, 'indexFeedsSupportCardAb']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'canHelpSellOrHasSell']]
                ]);
                Z([3, 'wx/f95289']);
                Z(z[24]);
                Z(z[25]);
                Z([3, 'wx/5e5a50']);
                Z([3, 'qj']);
                Z([3, 'handleOwnerClick']);
                Z([3, 'qv']);
                Z([[6], [[7], [3, 'item']], [3, 'ownerAvatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'avatarFrame']]);
                Z(z[34]);
                Z([3, 'qo']);
                Z([3, 'handleClick']);
                Z([3, 'qw']);
                Z([[6], [[7], [3, 'trackingInfo']], [3, 'feedsItemEle']]);
                Z(z[15]);
                Z([3, 'oi']);
                Z([[7], [3, 'remark']]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'item']], [3, 'canHelpSellOrHasSell']]
                ]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'labelList']], [3, 'length']]);
                Z([[6], [[7], [3, 'item']], [3, 'labelList']]);
                Z([[8], 'labels', [[6], [[7], [3, 'item']], [3, 'actCardCaptLabels']]]);
                Z([3, 'user-label']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showFeedsOp']],
                    [
                        [2, '!'],
                        [[7], [3, 'isSelf']]
                    ]
                ]);
                Z([
                    [9],
                    [[9], [[8], 'showPopover', [[7], [3, 'showPopover']]], [[8], 'isHelpSellTab', [[7], [3, 'isHelpSellTab']]]],
                    [[8], 'isBookmarked', [[6], [[7], [3, 'item']], [3, 'isBookmarked']]]
                ]);
                Z([3, 'feedsOp']);
                Z([
                    [2, '||'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [[7], [3, 'showSubscribe']],
                            [
                                [2, '!'],
                                [[7], [3, 'isSelf']]
                            ]
                        ],
                        [
                            [2, '||'],
                            [
                                [2, '!'],
                                [[6], [[7], [3, 'item']], [3, 'isSubscribe']]
                            ],
                            [[6], [[7], [3, 'item']], [3, 'localSubscribe']]
                        ]
                    ],
                    [
                        [2, '&&'],
                        [[7], [3, 'locationSubscribeMessage']],
                        [
                            [2, '||'],
                            [
                                [2, '!=='],
                                [[7], [3, 'lockSubStatusVal']],
                                [[6], [[7], [3, 'SUBSCRIBE_STATUS']], [3, 'ACCEPT']]
                            ],
                            [[7], [3, 'showSubscribeGuide']]
                        ]
                    ]
                ]);
                Z([
                    [9],
                    [
                        [9],
                        [
                            [9],
                            [
                                [9],
                                [
                                    [9],
                                    [
                                        [9],
                                        [
                                            [9],
                                            [
                                                [9],
                                                [
                                                    [9],
                                                    [
                                                        [9],
                                                        [[9], [[8], 'showSubscribe', [1, true]], [[8], 'locationSubscribeMessage', [[7], [3, 'locationSubscribeMessage']]]],
                                                        [[8], 'lockSubStatusVal', [[7], [3, 'lockSubStatusVal']]]
                                                    ],
                                                    [[8], 'SUBSCRIBE_STATUS', [[7], [3, 'SUBSCRIBE_STATUS']]]
                                                ],
                                                [[8], 'showSubscribeGuide', [[7], [3, 'showSubscribeGuide']]]
                                            ],
                                            [
                                                [8],
                                                'log',
                                                [
                                                    [2, '&&'],
                                                    [[7], [3, 'trackingInfo']],
                                                    [[6], [[7], [3, 'trackingInfo']], [3, 'feedsSubscribeEle']]
                                                ]
                                            ]
                                        ],
                                        [[8], 'isSubscribe', [[6], [[7], [3, 'item']], [3, 'isSubscribe']]]
                                    ],
                                    [[8], 'ownerUserNo', [[6], [[7], [3, 'item']], [3, 'ownerUserNo']]]
                                ],
                                [[8], 'activityNo', [[6], [[7], [3, 'item']], [3, 'activityNo']]]
                            ],
                            [[8], 'followTemplateData', [[7], [3, 'followTemplateData']]]
                        ],
                        [[8], 'lockSubStatus', [[7], [3, 'lockSubStatus']]]
                    ],
                    [[8], 'lockSubStatusInited', [[7], [3, 'lockSubStatusInited']]]
                ]);
                Z([3, 'subscribe']);
                Z([[7], [3, 'showCollectBtn']]);
                Z([[7], [3, 'ownerIsLiving']]);
                Z([3, 'position: absolute; pointer-events: none;']);
                Z([[6], [[7], [3, 'feedsCardSkinObj']], [3, 'avtFrame']]);
                Z(z[57]);
                Z([3, 'qm']);
                Z([3, 'handleImpr']);
                Z([3, 'handleCardLeave']);
                Z(z[9]);
                Z(z[39]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'hadPromiseTag']],
                        [[6], [[7], [3, 'item']], [3, 'showWordMouthTag']]
                    ],
                    [1, 1],
                    [1, 0]
                ]);
                Z(z[15]);
                Z([[7], [3, 'enableSimilarRec']]);
                Z([[7], [3, 'longObserver']]);
                Z([[7], [3, 'rootTop']]);
                Z(z[37]);
                Z([
                    a,
                    [3, 'po '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'feedsType']],
                            [[6], [[7], [3, 'FEEDS_TYPE']], [3, 'COMBINATION']]
                        ],
                        [1, 'qz'],
                        [1, '']
                    ]
                ]);
                Z(z[39]);
                Z(z[64]);
                Z(z[15]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'feedsType']],
                    [[6], [[7], [3, 'FEEDS_TYPE']], [3, 'TOPIC']]
                ]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'topicImageUrlList']],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'topicImageUrlList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([
                    a,
                    [3, 'pt __top-activity-imgs-'],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[6], [[7], [3, 'item']], [3, 'topicImageUrlList']], [3, 'length']],
                            [1, 6]
                        ],
                        [1, 6],
                        [[6], [[6], [[7], [3, 'item']], [3, 'topicImageUrlList']], [3, 'length']]
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'topicImageUrlList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'img']);
                Z([[6], [[7], [3, 'item']], [3, 'topicImageUrlList']]);
                Z([3, 'index']);
                Z([
                    [2, '<='],
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ],
                    [
                        [2, '/'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'topicImageUrlList']], [3, 'length']],
                        [1, 2]
                    ]
                ]);
                Z([
                    [2, '>='],
                    [[7], [3, 'index']],
                    [1, 4]
                ]);
                Z([3, 'aspectFill']);
                Z([3, '318']);
                Z([[7], [3, 'img']]);
                Z([3, 'pv']);
                Z(z[78]);
                Z(z[79]);
                Z(z[80]);
                Z([
                    [2, '>'],
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ],
                    [
                        [2, '/'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'topicImageUrlList']], [3, 'length']],
                        [1, 2]
                    ]
                ]);
                Z(z[82]);
                Z(z[83]);
                Z(z[84]);
                Z(z[85]);
                Z(z[86]);
                Z(z[82]);
                Z(z[83]);
                Z(z[84]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'topicImageUrlList']], [1, 0]]);
                Z(z[86]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'feedsType']],
                    [[6], [[7], [3, 'FEEDS_TYPE']], [3, 'COMBINATION']]
                ]);
                Z([3, 'p1']);
                Z([3, 'widthFix']);
                Z([[6], [[7], [3, 'item']], [3, 'backGroundImage']]);
                Z([3, 'p2']);
                Z([3, 'group']);
                Z([[6], [[7], [3, 'item']], [3, 'list']]);
                Z([3, 'image']);
                Z([3, 'group-item']);
                Z([3, 'fs']);
                Z(z[82]);
                Z(z[83]);
                Z(z[84]);
                Z([[6], [[7], [3, 'group']], [3, 'image']]);
                Z([3, 'o8 goods-item-class']);
                Z([[6], [[6], [[7], [3, 'group']], [3, 'picLabel']], [3, 'shortText']]);
                Z([[6], [[6], [[7], [3, 'group']], [3, 'picLabel']], [3, 'imgUrl']]);
                Z([3, 'p9']);
                Z([[6], [[7], [3, 'group']], [3, 'minorContent']]);
                Z([[6], [[7], [3, 'group']], [3, 'content']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'feedsType']],
                    [
                        [2, '-'],
                        [1, 11]
                    ]
                ]);
                Z([3, 'qa']);
                Z(z[82]);
                Z(z[83]);
                Z([3, '372']);
                Z([[6], [[6], [[6], [[7], [3, 'item']], [3, 'displayImageList']], [1, 0]], [3, 'picUrl']]);
                Z([3, 'o8']);
                Z([3, 'oc']);
                Z([[6], [[7], [3, 'item']], [3, 'participateCount']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'participateCount']],
                    [[6], [[7], [3, 'item']], [3, 'visitCountStr']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'visitCountStr']]);
                Z([3, 'py']);
                Z([
                    [9],
                    [
                        [9],
                        [[9], [[9], [[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'line', [1, 2]]], [[8], 'fontSize', [1, 32]]], [[8], 'lineHeight', [1, 44]]],
                        [[8], 'showTimeSpan', [1, true]]
                    ],
                    [[8], 'titleBottomBg', [1, '#fff']]
                ]);
                Z([3, 'title-label']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'starTagServicePromiseVolist']], [3, 'length']]);
                Z([[6], [[7], [3, 'item']], [3, 'starTagServicePromiseVolist']]);
                Z([3, '*this']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([[6], [[6], [[6], [[7], [3, 'item']], [3, 'feedsLabelInfo']], [3, 'overPriceLabelList']], [3, 'length']]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'feedsLabelInfo']], [3, 'overPriceLabelList']]);
                Z([3, 'goods']);
                Z([[8], 'item', [[7], [3, 'item']]]);
                Z([3, 'prom-tags']);
                Z([3, 'q6']);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'fmtPrice']],
                    [1, '0']
                ]);
                Z([
                    a,
                    [3, 'qb '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isOver']],
                        [1, 'q7'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showMinPriceOnly']],
                    [
                        [2, '>='],
                        [[6], [[7], [3, 'item']], [3, 'goodsMinPrice']],
                        [1, 100]
                    ]
                ]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'goodsMinPrice']],
                    [[6], [[7], [3, 'item']], [3, 'goodsMaxPrice']]
                ]);
                Z(z[142]);
                Z([3, 'price-tags']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'displayImageList']],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'displayImageList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'imgIdx']);
                Z(z[78]);
                Z([[6], [[7], [3, 'item']], [3, 'displayImageList']]);
                Z(z[152]);
                Z([
                    a,
                    [3, 'e9 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isOver']],
                        [1, 'q-'],
                        [1, '']
                    ]
                ]);
                Z(z[82]);
                Z(z[83]);
                Z(z[84]);
                Z([[6], [[7], [3, 'img']], [3, 'picUrl']]);
                Z(z[115]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'img']], [3, 'type']],
                        [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'img']], [3, 'picUrl']]
                ]);
                Z([[7], [3, 'playIcon']]);
                Z([3, 'ea']);
                Z([
                    [2, '||'],
                    [[7], [3, 'feedsHpV1G2']],
                    [[7], [3, 'enableFeedsHpV1G2']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'noFollowerList']]
                        ],
                        [[6], [[7], [3, 'item']], [3, 'followerList']]
                    ],
                    [[6], [[6], [[7], [3, 'item']], [3, 'followerList']], [3, 'length']]
                ]);
                Z([[7], [3, 'enableSwiper']]);
                Z([[6], [[7], [3, 'item']], [3, 'followerList']]);
                Z([[6], [[7], [3, 'item']], [3, 'isAdmin']]);
                Z(z[3]);
                Z([[6], [[7], [3, 'item']], [3, 'ownerUserNo']]);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'helpSellCopyActivity']], [3, 'status']],
                    [
                        [2, '>='],
                        [[6], [[6], [[7], [3, 'item']], [3, 'helpSellCopyActivity']], [3, 'alreadyHelpSellCount']],
                        [[7], [3, 'MIN_ALREADY_HELPSELL_COUNT']]
                    ]
                ]);
                Z([
                    a,
                    [3, 'rf goods-bottom-bar-class '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'notStarted']],
                        [1, 'ri'],
                        [1, '']
                    ],
                    z[1][3]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'notStarted']]);
                Z([3, 'ei']);
                Z(z[131]);
                Z([3, 'm5']);
                Z([[6], [[7], [3, 'item']], [3, 'startAt']]);
                Z([3, 'kd']);
                Z([
                    a,
                    [3, 'ei '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [
                                    [2, '!'],
                                    [[6], [[7], [3, 'item']], [3, 'canHelpSellOrHasSell']]
                                ],
                                [
                                    [2, '!'],
                                    [[6], [[7], [3, 'item']], [3, 'isPreview']]
                                ]
                            ],
                            [
                                [2, '!'],
                                [[6], [[7], [3, 'item']], [3, 'isDelete']]
                            ]
                        ],
                        [1, 'rg'],
                        [1, '']
                    ],
                    z[1][3],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isOver']],
                        [1, 'rh'],
                        [1, '']
                    ]
                ]);
                Z(z[129]);
                Z(z[131]);
                Z(z[129]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'isPreview']],
                        [[6], [[7], [3, 'item']], [3, 'isOver']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'isDelete']]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'participateCount']],
                    [[6], [[7], [3, 'item']], [3, 'visitCountStr']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'canCopyHelpSell']]);
                Z([
                    [9],
                    [
                        [9],
                        [
                            [9],
                            [
                                [9],
                                [[9], [[8], 'trackingInfo', [[7], [3, 'trackingInfo']]], [[8], 'item', [[7], [3, 'item']]]],
                                [
                                    [8],
                                    'feedsScene',
                                    [
                                        [2, '?:'],
                                        [[7], [3, 'isFromCaptain']],
                                        [
                                            [2, '?:'],
                                            [[7], [3, 'isHelpSellTab']],
                                            [1, 'help_sell'],
                                            [1, 'all']
                                        ],
                                        [1, '']
                                    ]
                                ]
                            ],
                            [[8], 'isFromCaptain', [[7], [3, 'isFromCaptain']]]
                        ],
                        [[8], 'isHelpSellTab', [[7], [3, 'isHelpSellTab']]]
                    ],
                    [[8], 'oneCreateHelpSellText', [[7], [3, 'oneCreateHelpSellText']]]
                ]);
                Z([3, 'helpSellBtn']);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [[7], [3, 'isFromCaptain']],
                        [[7], [3, 'showHelpSellSelfGroup']]
                    ],
                    [[6], [[6], [[7], [3, 'item']], [3, 'helpSellCopyActivity']], [3, 'helpSellActivityNo']]
                ]);
                Z([3, 'pg']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'isOwner']],
                    [[7], [3, 'showMoreOp']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'item']], [3, 'customBtnText']]
                        ],
                        [
                            [2, '!'],
                            [
                                [2, '!'],
                                [[6], [[7], [3, 'item']], [3, 'isShare']]
                            ]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'isOver']]
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'customBtnText']]);
                Z(z[3]);
                Z([3, 'wx/ba4b']);
                Z([3, 'rk']);
                Z([[6], [[7], [3, 'item']], [3, 'activityMoodImg']]);
                Z(z[197]);
                Z([3, 'pz']);
                Z([
                    [9],
                    [[9], [[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'feedIndex', [[7], [3, 'index']]]], [[8], 'log', [1, 7905262]]],
                    [[8], 'enableSimilarRec', [[7], [3, 'enableSimilarRec']]]
                ]);
                Z([3, 'combination-feeds-list']);
                Z([[7], [3, 'showAuthPhoneDialog']]);
                Z([3, 'hideAuthPhoneDialog']);
                Z([3, 'bn']);
                Z([[7], [3, 'showAuthPhoneInfo']]);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_2);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_2;
        }
        function gz$gwx_XC_10_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_10_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_10_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showSubscribeGuide']]);
                Z([3, 'nf']);
                Z([3, 'p-']);
                Z([[7], [3, 'imgSrc']]);
                Z([a, [3, ' height: '], [[7], [3, 'alertHeightRpx']], [3, 'rpx']]);
                Z([3, 'heightFix']);
                Z(z[3]);
                Z([3, 'a0p']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_3);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_3;
        }
        function gz$gwx_XC_10_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_10_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_10_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleFollow']);
                Z([3, 'changeSubscribeGuide']);
                Z([3, 'o2']);
                Z([3, 'handleSubscribeInfo']);
                Z([[7], [3, 'subscribeBizData']]);
                Z([[7], [3, 'followTemplateData']]);
                Z([3, 'subscribeGuideV2']);
                Z([[6], [[7], [3, 'SUBSCRIBE_GIF_MAP']], [3, 'NEW']]);
                Z([[7], [3, 'subscribeScene']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'useExternal']],
                        [1, '0']
                    ],
                    [1, 'feedsMinaSub'],
                    [1, '']
                ]);
                Z([3, '点击「允许」，以后不再询问']);
                Z([[7], [3, 'triggerSubscribe']]);
                Z([[7], [3, 'useExternal']]);
                Z([3, 'emptyFunction']);
                Z([
                    a,
                    [3, 'zy '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showSubscribeGuidePanel']],
                        [1, 'h4'],
                        [1, '']
                    ]
                ]);
                Z([3, 'switchGuidePanel']);
                Z([3, 'h5']);
                Z(z[13]);
                Z([3, 'ih']);
                Z([3, 'widthFix']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/0388']]]);
                Z([3, 'o0']);
                Z([[4], [[5], [[5], [[7], [3, 'hasFollow']]], [[7], [3, 'lockSubStatusVal']]]]);
                Z([[7], [3, 'keyIdxJSON']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_4);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_4;
        }
        function gz$gwx_XC_10_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_10_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_10_5 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_5);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_5;
        }
        function gz$gwx_XC_10_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_10_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_10_6 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'tagList']]);
                Z([3, 'index']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'labelType']],
                    [1, 2]
                ]);
                Z([3, 'handleClick']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'style']]);
                Z([3, 'heightFix']);
                Z([[6], [[7], [3, 'item']], [3, 'imgUrl']]);
                Z([
                    a,
                    [3, 'a02 bwm '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isCard']],
                        [1, 'a1j'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'labelType']],
                        [1, 3]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'labelType']],
                        [1, 1]
                    ]
                ]);
                Z(z[3]);
                Z([
                    a,
                    [3, 'a02 '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [[7], [3, 'isV1']],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'labelType']],
                                [1, 3]
                            ]
                        ],
                        [1, 'a1n'],
                        [1, 'a1o']
                    ],
                    [3, ' '],
                    z[8][2]
                ]);
                Z(z[4]);
                Z(z[5]);
                Z([
                    [2, '||'],
                    [[7], [3, 'isV1']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'labelType']],
                        [1, 3]
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'iconUrl']]);
                Z([3, 'a1k']);
                Z([[6], [[7], [3, 'item']], [3, 'iconV2Url']]);
                Z([3, 'a1l']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'jumpUrl']],
                    [
                        [2, '!'],
                        [[7], [3, 'isCard']]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'labelType']],
                    [1, 4]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_6);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_6;
        }
        function gz$gwx_XC_10_7() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_10_7) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_7;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_10_7 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[6], [[7], [3, 'data']], [3, 'content']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'data']], [3, 'list']],
                    [[6], [[6], [[7], [3, 'data']], [3, 'list']], [3, 'length']]
                ]);
                Z([[6], [[7], [3, 'data']], [3, 'list']]);
                Z([3, 'index']);
                Z([[7], [3, 'item']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_7);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_7;
        }
        function gz$gwx_XC_10_8() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_10_8) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_8;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_10_8 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '==='],
                    [[7], [3, 'tagPositionType']],
                    [[6], [[7], [3, 'TAG_POSITION_TYPE']], [3, 'NameLeft']]
                ]);
                Z([3, 'item']);
                Z([[7], [3, 'tagList']]);
                Z([3, 'index']);
                Z([[6], [[7], [3, 'item']], [3, 'imgUrl']]);
                Z([3, 'heightFix']);
                Z(z[4]);
                Z([3, 'btx']);
                Z([
                    [2, '==='],
                    [[7], [3, 'tagPositionType']],
                    [[6], [[7], [3, 'TAG_POSITION_TYPE']], [3, 'NameBottom']]
                ]);
                Z(z[1]);
                Z(z[2]);
                Z(z[3]);
                Z([
                    a,
                    [3, 'btx '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'tagScene']],
                            [[6], [[7], [3, 'TAG_SCENE']], [3, 'GroupDetail']]
                        ],
                        [1, 'btz'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'labelType']],
                    [1, 1]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'iconUrl']]);
                Z(z[5]);
                Z(z[14]);
                Z([3, 'bt2']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'labelType']],
                    [1, 2]
                ]);
                Z(z[5]);
                Z(z[4]);
                Z([3, 'bt0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_8);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_8;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_10 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_10 = true;
        var x = [
            './d/j/a/a.wxml',
            './d/j/c.wxml',
            '../i/a.wxml',
            'b/b.wxml',
            'b/a.wxml',
            './d/p/a.wxml',
            './e/bf/a.wxml',
            './e/cn/a.wxml',
            './e/eb/a.wxml',
            './e/ed/a.wxml',
            './e/x/c/b.wxml'
        ];
        d_[x[0]] = {};
        d_[x[0]]['item'] = function (e, s, r, gg) {
            var z = gz$gwx_XC_10_1();
            var b = x[0] + ':item';
            r.wxVkey = b;
            gg.f = $gdc(f_['./d/j/a/a.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 13, e, s, gg);
                var xC = _v();
                _(oB, xC);
                if (_oz(z, 14, e, s, gg)) {
                    xC.wxVkey = 1;
                    var fE = _mz(z, 'j', ['externalClass', 15, 'src', 1], [], e, s, gg);
                    _(xC, fE);
                }
                var oD = _v();
                _(oB, oD);
                if (_oz(z, 17, e, s, gg)) {
                    oD.wxVkey = 1;
                }
                xC.wxXCkey = 1;
                xC.wxXCkey = 3;
                oD.wxXCkey = 1;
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
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_10_1();
            var cPDB = _n('v');
            _rz(z, cPDB, 'class', 0, e, s, gg);
            var hQDB = _v();
            _(cPDB, hQDB);
            if (_oz(z, 1, e, s, gg)) {
                hQDB.wxVkey = 1;
                var oRDB = _v();
                _(hQDB, oRDB);
                var cSDB = function (lUDB, oTDB, aVDB, gg) {
                    var eXDB = _v();
                    _(aVDB, eXDB);
                    var bYDB = _oz(z, 6, lUDB, oTDB, gg);
                    var oZDB = _gd(x[0], bYDB, e_, d_);
                    if (oZDB) {
                        var x1DB = _1z(z, 5, lUDB, oTDB, gg) || {};
                        var cur_globalf = gg.f;
                        eXDB.wxXCkey = 3;
                        oZDB(x1DB, x1DB, eXDB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(bYDB, x[0], 1, 356);
                    }
                    return aVDB;
                };
                oRDB.wxXCkey = 2;
                _2z(z, 3, cSDB, e, s, gg, oRDB, 'followerInfo', 'index', 'participateNo');
            } else {
                hQDB.wxVkey = 2;
                var o2DB = _v();
                _(hQDB, o2DB);
                var f3DB = function (h5DB, c4DB, o6DB, gg) {
                    var o8DB = _v();
                    _(o6DB, o8DB);
                    var l9DB = _oz(z, 11, h5DB, c4DB, gg);
                    var a0DB = _gd(x[0], l9DB, e_, d_);
                    if (a0DB) {
                        var tAEB = _1z(z, 10, h5DB, c4DB, gg) || {};
                        var cur_globalf = gg.f;
                        o8DB.wxXCkey = 3;
                        a0DB(tAEB, tAEB, o8DB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(l9DB, x[0], 1, 561);
                    }
                    return o6DB;
                };
                o2DB.wxXCkey = 2;
                _2z(z, 8, f3DB, e, s, gg, o2DB, 'followerInfo', 'index', 'participateNo');
            }
            hQDB.wxXCkey = 1;
            _(r, cPDB);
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
            var z = gz$gwx_XC_10_2();
            var bCEB = e_[x[1]].i;
            _ai(bCEB, x[2], e_, x[1], 1, 1);
            var oDEB = _v();
            _(r, oDEB);
            if (_oz(z, 0, e, s, gg)) {
                oDEB.wxVkey = 1;
                var fGEB = _mz(
                    z,
                    'v',
                    [
                        'class',
                        1,
                        'mark:feedsType',
                        1,
                        'mark:logActivity_is_over',
                        2,
                        'mark:logActivity_no',
                        3,
                        'mark:logCate_id',
                        4,
                        'mark:logFeed_sn',
                        5,
                        'mark:logFeeds_type',
                        6,
                        'mark:logGoods_id_list',
                        7,
                        'mark:logKtt_idx',
                        8,
                        'mark:logKtt_index_gview',
                        9,
                        'mark:logRequest_id',
                        10,
                        'mark:logShow_comments_label_ids',
                        11,
                        'mark:logShow_label_ids',
                        12,
                        'mark:logShow_user_label_ids',
                        13,
                        'mark:logTab',
                        14,
                        'mark:logTopic_no',
                        15,
                        'mark:trackingExtParams',
                        16,
                        'style',
                        17
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                var cHEB = _v();
                _(fGEB, cHEB);
                if (_oz(z, 19, e, s, gg)) {
                    cHEB.wxVkey = 1;
                    var oJEB = _n('v');
                    _rz(z, oJEB, 'class', 20, e, s, gg);
                    var tOEB = _n('v');
                    _rz(z, tOEB, 'class', 21, e, s, gg);
                    var ePEB = _v();
                    _(tOEB, ePEB);
                    if (_oz(z, 22, e, s, gg)) {
                        ePEB.wxVkey = 1;
                        var oREB = _mz(z, 'a', ['src', 23, 'vClass', 1], [], e, s, gg);
                        _(ePEB, oREB);
                    } else if (_oz(z, 25, e, s, gg)) {
                        ePEB.wxVkey = 2;
                        var xSEB = _mz(z, 'a', ['src', 26, 'vClass', 1], [], e, s, gg);
                        _(ePEB, xSEB);
                    }
                    var bQEB = _v();
                    _(tOEB, bQEB);
                    if (_oz(z, 28, e, s, gg)) {
                        bQEB.wxVkey = 1;
                        var oTEB = _mz(z, 'a', ['src', 29, 'vClass', 1], [], e, s, gg);
                        _(bQEB, oTEB);
                    }
                    ePEB.wxXCkey = 1;
                    ePEB.wxXCkey = 3;
                    ePEB.wxXCkey = 3;
                    bQEB.wxXCkey = 1;
                    bQEB.wxXCkey = 3;
                    _(oJEB, tOEB);
                    var fUEB = _mz(z, 'j', ['bindtap', 31, 'externalClass', 1, 'src', 2], [], e, s, gg);
                    _(oJEB, fUEB);
                    var cKEB = _v();
                    _(oJEB, cKEB);
                    if (_oz(z, 34, e, s, gg)) {
                        cKEB.wxVkey = 1;
                        var cVEB = _mz(z, 'a', ['src', 35, 'vClass', 1], [], e, s, gg);
                        _(cKEB, cVEB);
                    }
                    var hWEB = _mz(z, 'v', ['catchtap', 37, 'class', 1, 'data-log', 2, 'data-log-tab', 3], [], e, s, gg);
                    var oXEB = _n('v');
                    _rz(z, oXEB, 'class', 41, e, s, gg);
                    var cYEB = _v();
                    _(oXEB, cYEB);
                    if (_oz(z, 42, e, s, gg)) {
                        cYEB.wxVkey = 1;
                    }
                    var oZEB = _v();
                    _(oXEB, oZEB);
                    if (_oz(z, 43, e, s, gg)) {
                        oZEB.wxVkey = 1;
                        var l1EB = _v();
                        _(oZEB, l1EB);
                        if (_oz(z, 44, e, s, gg)) {
                            l1EB.wxVkey = 1;
                            var a2EB = _mz(z, 'bu', ['isCard', -1, 'tagList', 45], [], e, s, gg);
                            _(l1EB, a2EB);
                        }
                        l1EB.wxXCkey = 1;
                        l1EB.wxXCkey = 3;
                    } else {
                        oZEB.wxVkey = 2;
                        var t3EB = _v();
                        _(oZEB, t3EB);
                        var e4EB = _oz(z, 47, e, s, gg);
                        var b5EB = _gd(x[1], e4EB, e_, d_);
                        if (b5EB) {
                            var o6EB = _1z(z, 46, e, s, gg) || {};
                            var cur_globalf = gg.f;
                            t3EB.wxXCkey = 3;
                            b5EB(o6EB, o6EB, t3EB, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(e4EB, x[1], 2, 2122);
                        }
                    }
                    cYEB.wxXCkey = 1;
                    oZEB.wxXCkey = 1;
                    oZEB.wxXCkey = 3;
                    _(hWEB, oXEB);
                    _(oJEB, hWEB);
                    var oLEB = _v();
                    _(oJEB, oLEB);
                    if (_oz(z, 48, e, s, gg)) {
                        oLEB.wxVkey = 1;
                        var x7EB = _v();
                        _(oLEB, x7EB);
                        var o8EB = _oz(z, 50, e, s, gg);
                        var f9EB = _gd(x[1], o8EB, e_, d_);
                        if (f9EB) {
                            var c0EB = _1z(z, 49, e, s, gg) || {};
                            var cur_globalf = gg.f;
                            x7EB.wxXCkey = 3;
                            f9EB(c0EB, c0EB, x7EB, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(o8EB, x[1], 2, 2250);
                        }
                    }
                    var lMEB = _v();
                    _(oJEB, lMEB);
                    if (_oz(z, 51, e, s, gg)) {
                        lMEB.wxVkey = 1;
                        var hAFB = _v();
                        _(lMEB, hAFB);
                        var oBFB = _oz(z, 53, e, s, gg);
                        var cCFB = _gd(x[1], oBFB, e_, d_);
                        if (cCFB) {
                            var oDFB = _1z(z, 52, e, s, gg) || {};
                            var cur_globalf = gg.f;
                            hAFB.wxXCkey = 3;
                            cCFB(oDFB, oDFB, hAFB, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(oBFB, x[1], 2, 2550);
                        }
                    } else if (_oz(z, 54, e, s, gg)) {
                        lMEB.wxVkey = 2;
                    }
                    var aNEB = _v();
                    _(oJEB, aNEB);
                    if (_oz(z, 55, e, s, gg)) {
                        aNEB.wxVkey = 1;
                        var lEFB = _n('bs');
                        _rz(z, lEFB, 'style', 56, e, s, gg);
                        _(aNEB, lEFB);
                    } else if (_oz(z, 57, e, s, gg)) {
                        aNEB.wxVkey = 2;
                        var aFFB = _mz(z, 'a', ['src', 58, 'vClass', 1], [], e, s, gg);
                        _(aNEB, aFFB);
                    }
                    cKEB.wxXCkey = 1;
                    cKEB.wxXCkey = 3;
                    oLEB.wxXCkey = 1;
                    lMEB.wxXCkey = 1;
                    aNEB.wxXCkey = 1;
                    aNEB.wxXCkey = 3;
                    aNEB.wxXCkey = 3;
                    _(cHEB, oJEB);
                }
                var tGFB = _mz(
                    z,
                    'e',
                    [
                        'useNew',
                        -1,
                        'bind:onImpr',
                        60,
                        'bind:onLeave',
                        1,
                        'data-index',
                        2,
                        'data-log',
                        3,
                        'data-log-ktt_bmkb',
                        4,
                        'data-log-tab',
                        5,
                        'leaveObserver',
                        6,
                        'longObserver',
                        7,
                        'rootTop',
                        8
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                var eHFB = _mz(z, 'v', ['bindtap', 69, 'class', 1, 'data-log', 2, 'data-log-ktt_bmkb', 3, 'data-log-tab', 4], [], e, s, gg);
                var bIFB = _v();
                _(eHFB, bIFB);
                if (_oz(z, 74, e, s, gg)) {
                    bIFB.wxVkey = 1;
                    var oJFB = e_[x[1]].j;
                    var xKFB = _v();
                    _(bIFB, xKFB);
                    if (_oz(z, 75, e, s, gg)) {
                        xKFB.wxVkey = 1;
                        var oLFB = _n('v');
                        _rz(z, oLFB, 'class', 76, e, s, gg);
                        var fMFB = _v();
                        _(oLFB, fMFB);
                        if (_oz(z, 77, e, s, gg)) {
                            fMFB.wxVkey = 1;
                            var cNFB = _v();
                            _(fMFB, cNFB);
                            var hOFB = function (cQFB, oPFB, oRFB, gg) {
                                var aTFB = _v();
                                _(oRFB, aTFB);
                                if (_oz(z, 81, cQFB, oPFB, gg)) {
                                    aTFB.wxVkey = 1;
                                    var tUFB = _n('j');
                                    var eVFB = _mz(z, 'a', ['lazyLoad', 82, 'mode', 1, 'resizeWidth', 2, 'src', 3, 'vClass', 4], [], cQFB, oPFB, gg);
                                    _(tUFB, eVFB);
                                    _(aTFB, tUFB);
                                }
                                aTFB.wxXCkey = 1;
                                aTFB.wxXCkey = 3;
                                return oRFB;
                            };
                            cNFB.wxXCkey = 4;
                            _2z(z, 79, hOFB, e, s, gg, cNFB, 'img', 'index', 'index');
                            var bWFB = _v();
                            _(fMFB, bWFB);
                            var oXFB = function (oZFB, xYFB, f1FB, gg) {
                                var h3FB = _v();
                                _(f1FB, h3FB);
                                if (_oz(z, 90, oZFB, xYFB, gg)) {
                                    h3FB.wxVkey = 1;
                                    var o4FB = _n('j');
                                    var c5FB = _mz(z, 'a', ['lazyLoad', 91, 'mode', 1, 'resizeWidth', 2, 'src', 3, 'vClass', 4], [], oZFB, xYFB, gg);
                                    _(o4FB, c5FB);
                                    _(h3FB, o4FB);
                                }
                                h3FB.wxXCkey = 1;
                                h3FB.wxXCkey = 3;
                                return f1FB;
                            };
                            bWFB.wxXCkey = 4;
                            _2z(z, 88, oXFB, e, s, gg, bWFB, 'img', 'index', 'index');
                        } else {
                            fMFB.wxVkey = 2;
                            var o6FB = _n('j');
                            var l7FB = _mz(z, 'a', ['lazyLoad', 96, 'mode', 1, 'resizeWidth', 2, 'src', 3, 'vClass', 4], [], e, s, gg);
                            _(o6FB, l7FB);
                            _(fMFB, o6FB);
                        }
                        fMFB.wxXCkey = 1;
                        fMFB.wxXCkey = 3;
                        fMFB.wxXCkey = 3;
                        _(xKFB, oLFB);
                    }
                    _ic(x[3], e_, x[1], e, s, bIFB, gg);
                    xKFB.wxXCkey = 1;
                    xKFB.wxXCkey = 3;
                    oJFB.pop();
                } else if (_oz(z, 101, e, s, gg)) {
                    bIFB.wxVkey = 2;
                    var a8FB = _n('v');
                    _rz(z, a8FB, 'class', 102, e, s, gg);
                    var t9FB = _mz(z, 'a', ['mode', 103, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(a8FB, t9FB);
                    var e0FB = _v();
                    _(a8FB, e0FB);
                    var bAGB = function (xCGB, oBGB, oDGB, gg) {
                        var cFGB = _n('v');
                        _rz(z, cFGB, 'class', 109, xCGB, oBGB, gg);
                        var oHGB = _n('v');
                        _rz(z, oHGB, 'class', 110, xCGB, oBGB, gg);
                        var oJGB = _mz(z, 'a', ['lazyLoad', 111, 'mode', 1, 'resizeWidth', 2, 'src', 3, 'vClass', 4], [], xCGB, oBGB, gg);
                        _(oHGB, oJGB);
                        var cIGB = _v();
                        _(oHGB, cIGB);
                        if (_oz(z, 116, xCGB, oBGB, gg)) {
                            cIGB.wxVkey = 1;
                            var lKGB = _mz(z, 'a', ['src', 117, 'vClass', 1], [], xCGB, oBGB, gg);
                            _(cIGB, lKGB);
                        } else if (_oz(z, 119, xCGB, oBGB, gg)) {
                            cIGB.wxVkey = 2;
                        }
                        cIGB.wxXCkey = 1;
                        cIGB.wxXCkey = 3;
                        _(cFGB, oHGB);
                        var hGGB = _v();
                        _(cFGB, hGGB);
                        if (_oz(z, 120, xCGB, oBGB, gg)) {
                            hGGB.wxVkey = 1;
                        }
                        hGGB.wxXCkey = 1;
                        _(oDGB, cFGB);
                        return oDGB;
                    };
                    e0FB.wxXCkey = 4;
                    _2z(z, 107, bAGB, e, s, gg, e0FB, 'group', 'index', 'image');
                    _(bIFB, a8FB);
                } else if (_oz(z, 121, e, s, gg)) {
                    bIFB.wxVkey = 3;
                    var aLGB = _n('v');
                    _rz(z, aLGB, 'class', 122, e, s, gg);
                    var tMGB = _n('j');
                    var eNGB = _mz(z, 'a', ['lazyLoad', 123, 'mode', 1, 'resizeWidth', 2, 'src', 3, 'vClass', 4], [], e, s, gg);
                    _(tMGB, eNGB);
                    _(aLGB, tMGB);
                    var bOGB = _n('v');
                    _rz(z, bOGB, 'class', 128, e, s, gg);
                    var oPGB = _v();
                    _(bOGB, oPGB);
                    if (_oz(z, 129, e, s, gg)) {
                        oPGB.wxVkey = 1;
                    }
                    var xQGB = _v();
                    _(bOGB, xQGB);
                    if (_oz(z, 130, e, s, gg)) {
                        xQGB.wxVkey = 1;
                    }
                    var oRGB = _v();
                    _(bOGB, oRGB);
                    if (_oz(z, 131, e, s, gg)) {
                        oRGB.wxVkey = 1;
                    }
                    oPGB.wxXCkey = 1;
                    xQGB.wxXCkey = 1;
                    oRGB.wxXCkey = 1;
                    _(aLGB, bOGB);
                    _(bIFB, aLGB);
                } else {
                    bIFB.wxVkey = 4;
                    var cTGB = _n('v');
                    _rz(z, cTGB, 'class', 132, e, s, gg);
                    var oXGB = _v();
                    _(cTGB, oXGB);
                    var lYGB = _oz(z, 134, e, s, gg);
                    var aZGB = _gd(x[1], lYGB, e_, d_);
                    if (aZGB) {
                        var t1GB = _1z(z, 133, e, s, gg) || {};
                        var cur_globalf = gg.f;
                        oXGB.wxXCkey = 3;
                        aZGB(t1GB, t1GB, oXGB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(lYGB, x[1], 2, 6762);
                    }
                    var hUGB = _v();
                    _(cTGB, hUGB);
                    if (_oz(z, 135, e, s, gg)) {
                        hUGB.wxVkey = 1;
                        var e2GB = _v();
                        _(hUGB, e2GB);
                        var b3GB = function (x5GB, o4GB, o6GB, gg) {
                            var c8GB = _v();
                            _(o6GB, c8GB);
                            if (_oz(z, 138, x5GB, o4GB, gg)) {
                                c8GB.wxVkey = 1;
                            }
                            c8GB.wxXCkey = 1;
                            return o6GB;
                        };
                        e2GB.wxXCkey = 2;
                        _2z(z, 136, b3GB, e, s, gg, e2GB, 'item', 'index', '*this');
                    }
                    var oVGB = _v();
                    _(cTGB, oVGB);
                    if (_oz(z, 139, e, s, gg)) {
                        oVGB.wxVkey = 1;
                        var h9GB = _mz(z, 'bt', ['tagList', 140, 'tagScene', 1], [], e, s, gg);
                        _(oVGB, h9GB);
                    } else {
                        oVGB.wxVkey = 2;
                        var o0GB = _v();
                        _(oVGB, o0GB);
                        var cAHB = _oz(z, 143, e, s, gg);
                        var oBHB = _gd(x[1], cAHB, e_, d_);
                        if (oBHB) {
                            var lCHB = _1z(z, 142, e, s, gg) || {};
                            var cur_globalf = gg.f;
                            o0GB.wxXCkey = 3;
                            oBHB(lCHB, lCHB, o0GB, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(cAHB, x[1], 2, 7386);
                        }
                    }
                    var aDHB = _n('v');
                    _rz(z, aDHB, 'class', 144, e, s, gg);
                    var tEHB = _v();
                    _(aDHB, tEHB);
                    if (_oz(z, 145, e, s, gg)) {
                        tEHB.wxVkey = 1;
                        var eFHB = _n('v');
                        _rz(z, eFHB, 'class', 146, e, s, gg);
                        var bGHB = _v();
                        _(eFHB, bGHB);
                        if (_oz(z, 147, e, s, gg)) {
                            bGHB.wxVkey = 1;
                            var oHHB = _v();
                            _(bGHB, oHHB);
                            if (_oz(z, 148, e, s, gg)) {
                                oHHB.wxVkey = 1;
                            }
                            oHHB.wxXCkey = 1;
                        } else {
                            bGHB.wxVkey = 2;
                        }
                        bGHB.wxXCkey = 1;
                        _(tEHB, eFHB);
                    }
                    var xIHB = _v();
                    _(aDHB, xIHB);
                    var oJHB = _oz(z, 150, e, s, gg);
                    var fKHB = _gd(x[1], oJHB, e_, d_);
                    if (fKHB) {
                        var cLHB = _1z(z, 149, e, s, gg) || {};
                        var cur_globalf = gg.f;
                        xIHB.wxXCkey = 3;
                        fKHB(cLHB, cLHB, xIHB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(oJHB, x[1], 2, 7861);
                    }
                    tEHB.wxXCkey = 1;
                    _(cTGB, aDHB);
                    var cWGB = _v();
                    _(cTGB, cWGB);
                    if (_oz(z, 151, e, s, gg)) {
                        cWGB.wxVkey = 1;
                        var hMHB = _v();
                        _(cWGB, hMHB);
                        var oNHB = function (oPHB, cOHB, lQHB, gg) {
                            var tSHB = _n('v');
                            _rz(z, tSHB, 'class', 156, oPHB, cOHB, gg);
                            var bUHB = _n('j');
                            var oVHB = _mz(z, 'a', ['lazyLoad', 157, 'mode', 1, 'resizeWidth', 2, 'src', 3, 'vClass', 4], [], oPHB, cOHB, gg);
                            _(bUHB, oVHB);
                            _(tSHB, bUHB);
                            var eTHB = _v();
                            _(tSHB, eTHB);
                            if (_oz(z, 162, oPHB, cOHB, gg)) {
                                eTHB.wxVkey = 1;
                                var xWHB = _mz(z, 'a', ['src', 163, 'vClass', 1], [], oPHB, cOHB, gg);
                                _(eTHB, xWHB);
                            }
                            eTHB.wxXCkey = 1;
                            eTHB.wxXCkey = 3;
                            _(lQHB, tSHB);
                            return lQHB;
                        };
                        hMHB.wxXCkey = 4;
                        _2z(z, 154, oNHB, e, s, gg, hMHB, 'img', 'imgIdx', 'imgIdx');
                    }
                    hUGB.wxXCkey = 1;
                    oVGB.wxXCkey = 1;
                    oVGB.wxXCkey = 3;
                    cWGB.wxXCkey = 1;
                    cWGB.wxXCkey = 3;
                    _(bIFB, cTGB);
                    var fSGB = _v();
                    _(bIFB, fSGB);
                    if (_oz(z, 165, e, s, gg)) {
                        fSGB.wxVkey = 1;
                        var oXHB = e_[x[1]].j;
                        _ic(x[4], e_, x[1], e, s, fSGB, gg);
                        _ic(x[3], e_, x[1], e, s, fSGB, gg);
                        oXHB.pop();
                        oXHB.pop();
                    } else {
                        fSGB.wxVkey = 2;
                        var fYHB = _v();
                        _(fSGB, fYHB);
                        if (_oz(z, 166, e, s, gg)) {
                            fYHB.wxVkey = 1;
                            var h1HB = _mz(z, 'bo', ['enableSwiper', 167, 'followerList', 1, 'isAdmin', 2, 'isOver', 3, 'ownerUserNo', 4], [], e, s, gg);
                            _(fYHB, h1HB);
                        }
                        var cZHB = _v();
                        _(fSGB, cZHB);
                        if (_oz(z, 172, e, s, gg)) {
                            cZHB.wxVkey = 1;
                        }
                        var o2HB = _n('v');
                        _rz(z, o2HB, 'class', 173, e, s, gg);
                        var c3HB = _v();
                        _(o2HB, c3HB);
                        if (_oz(z, 174, e, s, gg)) {
                            c3HB.wxVkey = 1;
                            var l5HB = _n('v');
                            _rz(z, l5HB, 'class', 175, e, s, gg);
                            var a6HB = _v();
                            _(l5HB, a6HB);
                            if (_oz(z, 176, e, s, gg)) {
                                a6HB.wxVkey = 1;
                            }
                            var t7HB = _mz(z, 'q', ['notStart', -1, 'bind:activityStart', 177, 'startTime', 1, 'timeWrapStyle', 2], [], e, s, gg);
                            _(l5HB, t7HB);
                            a6HB.wxXCkey = 1;
                            _(c3HB, l5HB);
                        } else {
                            c3HB.wxVkey = 2;
                            var e8HB = _n('v');
                            _rz(z, e8HB, 'class', 180, e, s, gg);
                            var b9HB = _v();
                            _(e8HB, b9HB);
                            if (_oz(z, 181, e, s, gg)) {
                                b9HB.wxVkey = 1;
                            }
                            var o0HB = _v();
                            _(e8HB, o0HB);
                            if (_oz(z, 182, e, s, gg)) {
                                o0HB.wxVkey = 1;
                                var oBIB = _v();
                                _(o0HB, oBIB);
                                if (_oz(z, 183, e, s, gg)) {
                                    oBIB.wxVkey = 1;
                                }
                                oBIB.wxXCkey = 1;
                            }
                            var xAIB = _v();
                            _(e8HB, xAIB);
                            if (_oz(z, 184, e, s, gg)) {
                                xAIB.wxVkey = 1;
                                var fCIB = _v();
                                _(xAIB, fCIB);
                                if (_oz(z, 185, e, s, gg)) {
                                    fCIB.wxVkey = 1;
                                }
                                fCIB.wxXCkey = 1;
                            }
                            b9HB.wxXCkey = 1;
                            o0HB.wxXCkey = 1;
                            xAIB.wxXCkey = 1;
                            _(c3HB, e8HB);
                        }
                        var o4HB = _v();
                        _(o2HB, o4HB);
                        if (_oz(z, 186, e, s, gg)) {
                            o4HB.wxVkey = 1;
                            var cDIB = _v();
                            _(o4HB, cDIB);
                            var hEIB = _oz(z, 188, e, s, gg);
                            var oFIB = _gd(x[1], hEIB, e_, d_);
                            if (oFIB) {
                                var cGIB = _1z(z, 187, e, s, gg) || {};
                                var cur_globalf = gg.f;
                                cDIB.wxXCkey = 3;
                                oFIB(cGIB, cGIB, cDIB, gg);
                                gg.f = cur_globalf;
                            } else {
                                _w(hEIB, x[1], 2, 10234);
                            }
                        } else if (_oz(z, 189, e, s, gg)) {
                            o4HB.wxVkey = 2;
                        } else {
                            o4HB.wxVkey = 3;
                            var oHIB = _n('v');
                            _rz(z, oHIB, 'class', 190, e, s, gg);
                            var lIIB = _v();
                            _(oHIB, lIIB);
                            if (_oz(z, 191, e, s, gg)) {
                                lIIB.wxVkey = 1;
                            }
                            var aJIB = _v();
                            _(oHIB, aJIB);
                            if (_oz(z, 192, e, s, gg)) {
                                aJIB.wxVkey = 1;
                            }
                            var tKIB = _v();
                            _(oHIB, tKIB);
                            if (_oz(z, 193, e, s, gg)) {
                                tKIB.wxVkey = 1;
                            }
                            var eLIB = _v();
                            _(oHIB, eLIB);
                            if (_oz(z, 194, e, s, gg)) {
                                eLIB.wxVkey = 1;
                                var bMIB = _mz(z, 'a', ['src', 195, 'vClass', 1], [], e, s, gg);
                                _(eLIB, bMIB);
                            }
                            lIIB.wxXCkey = 1;
                            aJIB.wxXCkey = 1;
                            tKIB.wxXCkey = 1;
                            eLIB.wxXCkey = 1;
                            eLIB.wxXCkey = 3;
                            _(o4HB, oHIB);
                        }
                        c3HB.wxXCkey = 1;
                        c3HB.wxXCkey = 3;
                        o4HB.wxXCkey = 1;
                        o4HB.wxXCkey = 3;
                        _(fSGB, o2HB);
                        fYHB.wxXCkey = 1;
                        fYHB.wxXCkey = 3;
                        cZHB.wxXCkey = 1;
                    }
                    fSGB.wxXCkey = 1;
                    fSGB.wxXCkey = 3;
                }
                bIFB.wxXCkey = 1;
                bIFB.wxXCkey = 3;
                bIFB.wxXCkey = 3;
                bIFB.wxXCkey = 3;
                bIFB.wxXCkey = 3;
                _(tGFB, eHFB);
                _(fGEB, tGFB);
                var hIEB = _v();
                _(fGEB, hIEB);
                if (_oz(z, 197, e, s, gg)) {
                    hIEB.wxVkey = 1;
                    var oNIB = _mz(z, 'a', ['src', 198, 'vClass', 1], [], e, s, gg);
                    _(hIEB, oNIB);
                }
                cHEB.wxXCkey = 1;
                cHEB.wxXCkey = 3;
                hIEB.wxXCkey = 1;
                hIEB.wxXCkey = 3;
                _(oDEB, fGEB);
            }
            var xOIB = _v();
            _(r, xOIB);
            var oPIB = _oz(z, 201, e, s, gg);
            var fQIB = _gd(x[1], oPIB, e_, d_);
            if (fQIB) {
                var cRIB = _1z(z, 200, e, s, gg) || {};
                var cur_globalf = gg.f;
                xOIB.wxXCkey = 3;
                fQIB(cRIB, cRIB, xOIB, gg);
                gg.f = cur_globalf;
            } else {
                _w(oPIB, x[1], 4, 14);
            }
            var xEEB = _v();
            _(r, xEEB);
            if (_oz(z, 202, e, s, gg)) {
                xEEB.wxVkey = 1;
                var hSIB = _mz(z, 'aa', ['isHelpSell', -1, 'bind:close', 203, 'bind:success', 1, 'showAuthPhoneInfo', 2], [], e, s, gg);
                _(xEEB, hSIB);
            }
            var oFEB = _v();
            _(r, oFEB);
            if (_oz(z, 206, e, s, gg)) {
                oFEB.wxVkey = 1;
                var oTIB = _mz(z, 'a1', ['bind:close', 207, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(oFEB, oTIB);
            }
            oDEB.wxXCkey = 1;
            oDEB.wxXCkey = 3;
            xEEB.wxXCkey = 1;
            xEEB.wxXCkey = 3;
            oFEB.wxXCkey = 1;
            oFEB.wxXCkey = 3;
            bCEB.pop();
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [x[2]],
            ic: []
        };
        d_[x[5]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx_XC_10_3();
            var oVIB = _v();
            _(r, oVIB);
            if (_oz(z, 0, e, s, gg)) {
                oVIB.wxVkey = 1;
                var lWIB = _mz(z, 'v', ['bind:tap', 1, 'class', 1], [], e, s, gg);
                var aXIB = _v();
                _(lWIB, aXIB);
                if (_oz(z, 3, e, s, gg)) {
                    aXIB.wxVkey = 1;
                    var tYIB = _mz(z, 'a', ['externalStyle', 4, 'mode', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                    _(aXIB, tYIB);
                }
                aXIB.wxXCkey = 1;
                aXIB.wxXCkey = 3;
                _(oVIB, lWIB);
            }
            oVIB.wxXCkey = 1;
            oVIB.wxXCkey = 3;
            return r;
        };
        e_[x[5]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[6]] = {};
        var m3 = function (e, s, r, gg) {
            var z = gz$gwx_XC_10_4();
            var b1IB = _n('v');
            _rz(z, b1IB, 'bindtap', 0, e, s, gg);
            var o2IB = _n('slot');
            _(b1IB, o2IB);
            _(r, b1IB);
            var x3IB = _mz(
                z,
                'cd',
                [
                    'bind:changeSubscribeGuide',
                    1,
                    'bind:subscribe',
                    1,
                    'bind:subscribeInfo',
                    2,
                    'bizData',
                    3,
                    'followTemplateData',
                    4,
                    'id',
                    5,
                    'imgSrc',
                    6,
                    'scene',
                    7,
                    'templateName',
                    8,
                    'title',
                    9,
                    'trigger',
                    10,
                    'useExternal',
                    11
                ],
                [],
                e,
                s,
                gg
            );
            _(r, x3IB);
            var o4IB = _mz(z, 'v', ['catch:touchmove', 13, 'class', 1], [], e, s, gg);
            var f5IB = _mz(z, 'v', ['catch:tap', 15, 'class', 1], [], e, s, gg);
            var c6IB = _n('v');
            _rz(z, c6IB, 'catch:tap', 17, e, s, gg);
            var h7IB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 18, 'mode', 1, 'src', 2], [], e, s, gg);
            _(c6IB, h7IB);
            _(f5IB, c6IB);
            _(o4IB, f5IB);
            _(r, o4IB);
            var o8IB = _mz(z, 'ce', ['bind:emitter', 21, 'depsAry', 1, 'keyIdxJSON', 2], [], e, s, gg);
            _(r, o8IB);
            return r;
        };
        e_[x[6]] = {
            f: m3,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[7]] = {};
        var m4 = function (e, s, r, gg) {
            var z = gz$gwx_XC_10_5();
            return r;
        };
        e_[x[7]] = {
            f: m4,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[8]] = {};
        var m5 = function (e, s, r, gg) {
            var z = gz$gwx_XC_10_6();
            var lAJB = _v();
            _(r, lAJB);
            var aBJB = function (eDJB, tCJB, bEJB, gg) {
                var xGJB = _v();
                _(bEJB, xGJB);
                if (_oz(z, 2, eDJB, tCJB, gg)) {
                    xGJB.wxVkey = 1;
                    var oHJB = _mz(z, 'a', ['bindtap', 3, 'data-index', 1, 'externalStyle', 2, 'mode', 3, 'src', 4, 'vClass', 5], [], eDJB, tCJB, gg);
                    _(xGJB, oHJB);
                } else if (_oz(z, 9, eDJB, tCJB, gg)) {
                    xGJB.wxVkey = 2;
                    var fIJB = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-index', 2, 'style', 3], [], eDJB, tCJB, gg);
                    var cJJB = _v();
                    _(fIJB, cJJB);
                    if (_oz(z, 14, eDJB, tCJB, gg)) {
                        cJJB.wxVkey = 1;
                        var oLJB = _mz(z, 'a', ['src', 15, 'vClass', 1], [], eDJB, tCJB, gg);
                        _(cJJB, oLJB);
                    } else {
                        cJJB.wxVkey = 2;
                        var cMJB = _mz(z, 'a', ['src', 17, 'vClass', 1], [], eDJB, tCJB, gg);
                        _(cJJB, cMJB);
                    }
                    var hKJB = _v();
                    _(fIJB, hKJB);
                    if (_oz(z, 19, eDJB, tCJB, gg)) {
                        hKJB.wxVkey = 1;
                    }
                    cJJB.wxXCkey = 1;
                    cJJB.wxXCkey = 3;
                    cJJB.wxXCkey = 3;
                    hKJB.wxXCkey = 1;
                    _(xGJB, fIJB);
                } else if (_oz(z, 20, eDJB, tCJB, gg)) {
                    xGJB.wxVkey = 3;
                }
                xGJB.wxXCkey = 1;
                xGJB.wxXCkey = 3;
                xGJB.wxXCkey = 3;
                return bEJB;
            };
            lAJB.wxXCkey = 4;
            _2z(z, 0, aBJB, e, s, gg, lAJB, 'item', 'index', 'index');
            return r;
        };
        e_[x[8]] = {
            f: m5,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[9]] = {};
        var m6 = function (e, s, r, gg) {
            var z = gz$gwx_XC_10_7();
            var lOJB = _v();
            _(r, lOJB);
            if (_oz(z, 0, e, s, gg)) {
                lOJB.wxVkey = 1;
            } else if (_oz(z, 1, e, s, gg)) {
                lOJB.wxVkey = 2;
                var aPJB = _v();
                _(lOJB, aPJB);
                var tQJB = function (bSJB, eRJB, oTJB, gg) {
                    var oVJB = _n('br');
                    _rz(z, oVJB, 'data', 4, bSJB, eRJB, gg);
                    _(oTJB, oVJB);
                    return oTJB;
                };
                aPJB.wxXCkey = 4;
                _2z(z, 2, tQJB, e, s, gg, aPJB, 'item', 'index', 'index');
            }
            lOJB.wxXCkey = 1;
            lOJB.wxXCkey = 3;
            return r;
        };
        e_[x[9]] = {
            f: m6,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[10]] = {};
        var m7 = function (e, s, r, gg) {
            var z = gz$gwx_XC_10_8();
            var cXJB = _v();
            _(r, cXJB);
            if (_oz(z, 0, e, s, gg)) {
                cXJB.wxVkey = 1;
                var hYJB = _v();
                _(cXJB, hYJB);
                var oZJB = function (o2JB, c1JB, l3JB, gg) {
                    var t5JB = _v();
                    _(l3JB, t5JB);
                    if (_oz(z, 4, o2JB, c1JB, gg)) {
                        t5JB.wxVkey = 1;
                        var e6JB = _mz(z, 'a', ['mode', 5, 'src', 1, 'vClass', 2], [], o2JB, c1JB, gg);
                        _(t5JB, e6JB);
                    }
                    t5JB.wxXCkey = 1;
                    t5JB.wxXCkey = 3;
                    return l3JB;
                };
                hYJB.wxXCkey = 4;
                _2z(z, 2, oZJB, e, s, gg, hYJB, 'item', 'index', 'index');
            } else if (_oz(z, 8, e, s, gg)) {
                cXJB.wxVkey = 2;
                var b7JB = _v();
                _(cXJB, b7JB);
                var o8JB = function (o0JB, x9JB, fAKB, gg) {
                    var hCKB = _n('v');
                    _rz(z, hCKB, 'class', 12, o0JB, x9JB, gg);
                    var oDKB = _v();
                    _(hCKB, oDKB);
                    if (_oz(z, 13, o0JB, x9JB, gg)) {
                        oDKB.wxVkey = 1;
                        var oFKB = _v();
                        _(oDKB, oFKB);
                        if (_oz(z, 14, o0JB, x9JB, gg)) {
                            oFKB.wxVkey = 1;
                            var lGKB = _mz(z, 'a', ['mode', 15, 'src', 1, 'vClass', 2], [], o0JB, x9JB, gg);
                            _(oFKB, lGKB);
                        }
                        oFKB.wxXCkey = 1;
                        oFKB.wxXCkey = 3;
                    }
                    var cEKB = _v();
                    _(hCKB, cEKB);
                    if (_oz(z, 18, o0JB, x9JB, gg)) {
                        cEKB.wxVkey = 1;
                        var aHKB = _mz(z, 'a', ['mode', 19, 'src', 1, 'vClass', 2], [], o0JB, x9JB, gg);
                        _(cEKB, aHKB);
                    }
                    oDKB.wxXCkey = 1;
                    oDKB.wxXCkey = 3;
                    cEKB.wxXCkey = 1;
                    cEKB.wxXCkey = 3;
                    _(fAKB, hCKB);
                    return fAKB;
                };
                b7JB.wxXCkey = 4;
                _2z(z, 10, o8JB, e, s, gg, b7JB, 'item', 'index', 'index');
            }
            cXJB.wxXCkey = 1;
            cXJB.wxXCkey = 3;
            cXJB.wxXCkey = 3;
            return r;
        };
        e_[x[10]] = {
            f: m7,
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
                g = '$gwx_XC_10';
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
    $gwx_XC_10();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['d/j/a/a.wxml'] = [$gwx_XC_10, './d/j/a/a.wxml'];
} else {
    __wxAppCode__['d/j/a/a.wxml'] = $gwx_XC_10('./d/j/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['d/j/c.wxml'] = [$gwx_XC_10, './d/j/c.wxml'];
} else {
    __wxAppCode__['d/j/c.wxml'] = $gwx_XC_10('./d/j/c.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['d/p/a.wxml'] = [$gwx_XC_10, './d/p/a.wxml'];
} else {
    __wxAppCode__['d/p/a.wxml'] = $gwx_XC_10('./d/p/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/bf/a.wxml'] = [$gwx_XC_10, './e/bf/a.wxml'];
} else {
    __wxAppCode__['e/bf/a.wxml'] = $gwx_XC_10('./e/bf/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/cn/a.wxml'] = [$gwx_XC_10, './e/cn/a.wxml'];
} else {
    __wxAppCode__['e/cn/a.wxml'] = $gwx_XC_10('./e/cn/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/eb/a.wxml'] = [$gwx_XC_10, './e/eb/a.wxml'];
} else {
    __wxAppCode__['e/eb/a.wxml'] = $gwx_XC_10('./e/eb/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/ed/a.wxml'] = [$gwx_XC_10, './e/ed/a.wxml'];
} else {
    __wxAppCode__['e/ed/a.wxml'] = $gwx_XC_10('./e/ed/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/x/c/b.wxml'] = [$gwx_XC_10, './e/x/c/b.wxml'];
} else {
    __wxAppCode__['e/x/c/b.wxml'] = $gwx_XC_10('./e/x/c/b.wxml');
}
__wxRoute = 'd/j/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'd/j/a/a.js';
define(
    'd/j/a/a.js',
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
        (0, e.p)({
            p: {
                followerList: [4, []],
                isAdmin: [1, 0],
                ownerUserNo: [0, ''],
                enableSwiper: [2, false],
                isOver: [2, false]
            },
            lifetimes: {
                attached() {
                    if ((0, e.cf)(this.ownerUserNo)) {
                        this.s({
                            isOwner: true
                        });
                    }
                }
            },
            d: {
                isOwner: false
            },
            m: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'd/j/a/a.js'
    }
);
require('./d/j/a/a.js');
__wxRoute = 'd/j/c';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'd/j/c.js';
define(
    'd/j/c.js',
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
        require('../../n/bh/a');
        (0, e.p)({
            externalClasses: ['external-class', 'goods-list-class', 'goods-item-class', 'goods-bottom-bar-class'],
            b: [
                e.cj,
                (0, e.ck)({
                    showFeedsOp: true,
                    showSubscribe: true
                })
            ],
            d: {
                SUBSCRIBE_STATUS: e.cl,
                playIcon: (0, e.u)('wx/3138'),
                activityType: e.cm,
                currentHelpSellStatus: e.cn,
                feedsImgDisplayType: e.a0,
                showAllCoupon: false,
                CAN_MULTI_COPY_HS: e.co,
                MARK_OTHER_INFO: e.cp,
                FEEDS_TYPE: e.cq,
                showSubActivityTag: false,
                feedsCardSkinObj: {},
                feedsHpV1G2: false,
                isSelf: false,
                followerAvatarList: [],
                pageShow: true,
                indicatorDots: true,
                vertical: false,
                combinationScrollLeft: 165,
                enableSwiper: true,
                interval: 2000,
                duration: 500,
                ownerIsLiving: false,
                showHelpSellStrList: []
            },
            p: {
                index: [1, 0],
                enableFeedsHpV1G2: [2, false],
                longObserver: [2, false],
                rootTop: [1, 0],
                showMinPriceOnly: [2, false],
                item: [
                    3,
                    void 0,
                    function (i) {
                        var t = false;
                        var a = this.activityTypeText;
                        var { subActivityType: s, prizeDeco: o = {}, layoutInfo: r = [], ownerLiveInfo: n, showCommentsDataStrList: l } = this.item || {};
                        if (s === e.S.SIGN_UP) {
                            a = '报名';
                            t = true;
                        } else {
                            if (s === e.S.LOTTERY) {
                                (a = '抽奖'), (t = true);
                            } else {
                                if (s === e.S.TEST) {
                                    (a = '测评'), (t = true);
                                }
                            }
                        }
                        var c = 1 === (0, e.k)(n, 'status');
                        var h = {
                            feedsCardSkinObj:
                                (Object.values(o)
                                    .filter((i) => 'SKIN' === (0, e.k)(i, 'material.type'))
                                    .map((e) => e.material) || [])[0] || {},
                            showSubActivityTag: t,
                            activityTypeText: a,
                            isSelf: this.$getCurrentUserNo() === i.ownerUserNo,
                            feedsHpV1G2: r.includes('HP_V1_G2'),
                            ownerIsLiving: c,
                            showCommentsDataStrList: l
                        };
                        this.s(h);
                    }
                ],
                trackingInfo: [3, void 0],
                showTopIcon: [2, false],
                showVipTag: [2, false],
                showMoreOp: [2, false],
                showAuthor: [2, true],
                feedsItemStyle: [0, ''],
                hadPromiseTag: [2, false],
                tab: [0, ''],
                cateId: [0, ''],
                noFollowerList: [2, false],
                noAvatarLink: [2, false],
                isFromCaptain: [2, false],
                isHelpSellTab: [2, false],
                showFeedsOp: [2, false],
                showCollectBtn: [2, false],
                showHelpSellSelfGroup: [2, false],
                showActivityBuyBtn: [2, false],
                showShareBtn: [2, true],
                hasDiscoverTab: [2, false],
                enableSwiper: [2, false],
                enablePosition: [2, false],
                indexFeedsSupportCardAb: [2, false]
            },
            lifetimes: {
                ready() {
                    try {
                        var { item: i } = this;
                        if (i.feedsType === e.cq.COMBINATION) {
                            this.swiperTimes = 0;
                            this.m3();
                        }
                        this.s({
                            oneCreateHelpSellText: '一键帮卖'
                        });
                    } catch (i) {
                        console.log('CatchClause', i);
                        console.log('CatchClause', i);
                        this.$errorV2({
                            error: i,
                            name: 'feedsItem_ready_error',
                            data: {
                                list: (0, e.k)(this.$currentPage, 'data.listData')
                            },
                            errorCode: 17727601
                        });
                    }
                }
            },
            pageLifetimes: {
                show: function () {
                    if (this.item.feedsType === e.cq.COMBINATION) {
                        this.s({
                            pageShow: true
                        });
                    }
                },
                hide: function () {
                    if (this.item.feedsType === e.cq.COMBINATION) {
                        this.s({
                            pageShow: false
                        });
                    }
                    this.m4();
                }
            },
            m: {
                swiperChange() {
                    var { swiperTimes: e } = this;
                    this.swiperTimes++;
                    if ((e + 1) % 2 == 0) {
                        this.m3();
                    }
                },
                m3() {
                    var { item: e } = this;
                    if ('customer-subject-discount_combination' === e.combinationSn) {
                        this.s({
                            helpSellSwiperList: ['30万+团员参与了满减活动', '70万+团员平均每单立省10元', '40万+团员购买到了折扣商品']
                        });
                    } else {
                        var i = [Math.floor(500 * Math.random() + 500), Math.floor(300 * Math.random() + 200), Math.floor(5 * Math.random() + 1)];
                        var t = e.isBTab
                            ? [i[0] + '人在1秒前开团', i[1] + '人在' + i[2] + '秒前上新团购']
                            : [i[0] + '人正在一起逛', i[1] + '人在' + i[2] + '秒前下单', i[1] + '人在' + i[2] + '秒前付款'];
                        this.s({
                            helpSellSwiperList: t
                        });
                    }
                },
                handleClick(i) {
                    var { item: t, HELP_SELL_STATUS: a } = this;
                    if ((0, e.k)(this.$currentPage, '_needJumpActivity') && i.mark) {
                        Object.assign(i.mark, {
                            logpv_log_id: (0, e.k)(this.$currentPage, '$pvLogID'),
                            logis_activity_back: 1
                        });
                        (0, e.K)({
                            type: 'pv',
                            tags: {
                                cp: (0, e.k)(this.$currentPage, 'pageProperties.page_name') + '_pv_activity_click'
                            }
                        });
                    }
                    this.standardLogClick(i);
                    this.t('onClick', t);
                    if (t && t.helpSellCopyActivity && t.helpSellCopyActivity.status === a.CAN_COPY && e.cm.DISTRIBUTION === t.activityType) {
                        this.refreshNextShow();
                    }
                },
                handleImpr(i) {
                    if ((0, e.k)(this.$currentPage, '_needJumpActivity') && i.mark) {
                        Object.assign(i.mark, {
                            logpv_log_id: (0, e.k)(this.$currentPage, '$pvLogID'),
                            logis_activity_back: 1
                        });
                        (0, e.K)({
                            type: 'pv',
                            tags: {
                                cp: (0, e.k)(this.$currentPage, 'pageProperties.page_name') + '_pv_activity_impr'
                            }
                        });
                    }
                    this.addCombinationTimeout();
                    this.bh(i);
                    if (this.enablePosition) {
                        var t = uni.createSelectorQuery().in(this);
                        t.select('.index-feeds-item').boundingClientRect();
                        t.selectViewport().scrollOffset();
                        t.exec((e) => {
                            if (e && e[0] && e[1]) {
                                var { top: i, height: t } = e[0];
                                var a = i + e[1].scrollTop + t / 2;
                                this.t('onItemPosition', {
                                    beforeHeight: a,
                                    index: this.index
                                });
                            }
                        });
                    }
                },
                handleCardLeave() {
                    this.m4();
                },
                addCombinationTimeout() {
                    if (this.enableSimilarRec) {
                        this.addCombinationTimeout = setTimeout(() => {
                            this.addCombinationFeedsList(2);
                        }, 5000);
                    }
                },
                m4() {
                    if (this.addCombinationTimeout) {
                        clearTimeout(this.addCombinationTimeout);
                    }
                },
                handleOwnerClick() {
                    var i;
                    var t;
                    var a;
                    var s = this.item || {};
                    var { trackingInfo: o, noAvatarLink: r, ownerIsLiving: n, hasDiscoverTab: l } = this;
                    var c = n;
                    if (!r) {
                        if (o) {
                            (0, e.y)({
                                page_el_sn: o.feedsOwnerEle,
                                extParams: {
                                    is_live: c
                                }
                            });
                        }
                        if (c) {
                            if (l) {
                                var h = {
                                    type: e.cs.live
                                };
                                h.liveInfo = (null == s ? void 0 : s.ownerLiveInfo) || {};
                                var { isAdmin: d, ownerNickName: m, ownerAvatar: p, isSubscribe: v, ownerUserNo: u } = s;
                                h.ownerInfo = {
                                    isAdmin: d,
                                    ownerNickName: m,
                                    ownerAvatar: p,
                                    isSubscribe: v,
                                    ownerUserNo: u
                                };
                                null === (i = this.$currentPage) || void 0 === i || i.$eventChannel.cancel(317);
                                null === (t = this.$currentPage) || void 0 === t || t.$eventChannel.emitPromise(317, h);
                                (0, e.O)({
                                    url: e.L.videoSwiper
                                });
                                if (u) {
                                    (0, e.cr)(u);
                                }
                            } else {
                                var w = null === (a = null == s ? void 0 : s.ownerLiveInfo) || void 0 === a ? void 0 : a.roomId;
                                if (w) {
                                    (0, e.O)({
                                        url: e.L.liveRoom,
                                        params: {
                                            roomId: w
                                        }
                                    });
                                }
                                if (null == s ? void 0 : s.ownerUserNo) {
                                    (0, e.cr)(null == s ? void 0 : s.ownerUserNo);
                                }
                            }
                        } else {
                            if (s && s.ownerUserNo) {
                                (0, e.O)({
                                    url: e.L.captain,
                                    params: {
                                        user_no: s.ownerUserNo
                                    }
                                });
                                (0, e.cr)(s.ownerUserNo);
                            }
                        }
                    }
                },
                moreOperate(e) {
                    var { item: i, index: t } = this;
                    this.t('moreOperate', {
                        item: i,
                        index: t
                    });
                },
                onCollect() {
                    var { item: e, index: i } = this;
                    this.t('onCollect', {
                        item: e,
                        index: i
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'd/j/c.js'
    }
);
require('./d/j/c.js');
__wxRoute = 'd/p/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'd/p/a.js';
define(
    'd/p/a.js',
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

        var e = require('../../@babel/runtime/w');
        var t = require('../../c');
        require('../../n/bh/a');
        var { platform: s } = (0, t.b4)();
        var i = 'android' === s;
        var a = (0, t.H)();
        var { store: n = {} } = getApp();
        var {
            main: { systemInfo: c }
        } = n.getState && n.getState();
        var r = a.navBarHeight;
        var u = {};
        (0, t.p)({
            p: {
                imgSrc: [0, ''],
                templateName: [
                    0,
                    '',
                    (0, t._)(function (e, s) {
                        var that = this;
                        return (0, t.D)(function () {
                            if (e !== s && '' !== e && '0' === that.useExternal) {
                                return (0, t.f)(t.cA.getInstance(), function (s) {
                                    var a = (0, t.k)((s = s || {}), 'templateVoMap.' + e) || [];
                                    that.templateList = a;
                                    that.resetCanSubscribeInfo();
                                });
                            }
                        });
                    })
                ],
                trigger: [
                    2,
                    false,
                    function (e, t) {
                        if (e !== t) {
                            this.subscribe();
                        }
                    }
                ],
                useExternal: [0, ''],
                scene: [0, ''],
                bizData: [3, {}],
                onShowUpdateSettings: [2, false],
                title: [0, ''],
                followTemplateData: [
                    3,
                    {},
                    function (s) {
                        if (!(0, t.aE)(s)) {
                            var { subscribeInfo: i = {}, templateList: a = [], templateName: n } = s;
                            this.s({
                                templateName: n
                            });
                            this.templateList = a;
                            var { canUseRequestSubscribeFunc: c, itemSettings: r } = i;
                            this.canUseRequestSubscribeFunc = c;
                            this.t(
                                'subscribeInfo',
                                e(
                                    e({}, i),
                                    {},
                                    {
                                        templateList: this.templateList
                                    }
                                )
                            );
                            this.ne(this.templateList, r);
                        }
                    }
                ]
            },
            templateList: [],
            showingSubscribeMessage: false,
            canUseRequestSubscribeFunc: false,
            isAppHide: false,
            lifetimes: {
                created() {
                    this.templateList = [];
                    this.showingSubscribeMessage = false;
                    this.isAppHide = false;
                },
                attached() {
                    if (this.onShowUpdateSettings) {
                        this.onAppHide = this.onAppHide.bind(this);
                        if (uni.canIUse('onAppHide')) {
                            uni.onAppHide(this.onAppHide);
                        }
                    }
                },
                detached() {
                    if (this.onShowUpdateSettings && uni.canIUse('offAppHide')) {
                        uni.offAppHide(this.onAppHide);
                    }
                }
            },
            pageLifetimes: {
                show() {
                    if (this.isAppHide && this.onShowUpdateSettings) {
                        this.resetCanSubscribeInfo();
                        this.isAppHide = false;
                    }
                }
            },
            d: {
                amountAlertHeight: 784,
                alertHeightRpx: 354,
                showSubscribeGuide: false
            },
            m: {
                onAppHide() {
                    this.isAppHide = true;
                },
                resetCanSubscribeInfo: (0, t._)(function () {
                    var that = this;
                    if (!that.templateList.length) {
                        var { templateName: i, scene: a } = that;
                        return that.$infoByBatch({
                            msg: 'resetCanSubscribeInfo templateList empty for ' + i + ',scene ' + a
                        });
                    }
                    return (0, t.f)((0, t.F)(that.templateList), function (t) {
                        var { canUseRequestSubscribeFunc: i, itemSettings: a } = t;
                        that.canUseRequestSubscribeFunc = i;
                        that.t(
                            'subscribeInfo',
                            e(
                                e({}, t),
                                {},
                                {
                                    templateList: that.templateList
                                }
                            )
                        );
                        that.ne(that.templateList, a);
                    });
                }),
                ne(e, s) {
                    var a = e.filter((e) => !s[e.templateId]).length;
                    var n = 640;
                    if (this.imgSrc === t.cy.NEW) {
                        n = 577;
                    }
                    var u = (0, t.I)(n + (i ? 125 : 114) * a);
                    var b = c.windowHeight - u - r;
                    var o = (0, t.ab)(b);
                    var p = 333;
                    if (this.imgSrc === t.cy.NEW) {
                        p = 382;
                    }
                    o = o > p ? p : o;
                    this.s({
                        alertHeightRpx: o
                    });
                },
                nf() {
                    this.s({
                        showSubscribeGuide: false
                    });
                    this.t('changeSubscribeGuide', {
                        showSubscribeGuide: false
                    });
                },
                resetTemplateCnt() {
                    if (this.templateList.length) {
                        this.templateList.forEach((e) => {
                            var { templateId: t = '' } = e;
                            if (t) {
                                u[t] = 0;
                            }
                        });
                    }
                },
                subscribe: (0, t._)(function () {
                    var that = this;
                    var { templateName: i, scene: a, bizData: n = {} } = that;
                    var c = '';
                    if (0 === that.templateList.length) {
                        c = 'subscribe empty templateList';
                    }
                    if (that.showingSubscribeMessage) {
                        c = 'subscribe showingSubscribeMessage';
                    }
                    that.canUseRequestSubscribeFunc || (c = 'not support canUseRequestSubscribeFunc');
                    return (0, t.f)((0, t.F)(that.templateList), function (r) {
                        var { mainSwitch: b } = r;
                        return b
                            ? c
                                ? (that.$infoByBatch({
                                      msg: c + ' for ' + i + ',scene ' + a
                                  }),
                                  that.t('subscribe', {
                                      action: 'error'
                                  }))
                                : ((that.showingSubscribeMessage = true),
                                  that.templateList.forEach((e) => {
                                      var { templateId: t = '' } = e;
                                      if (t) {
                                          u[t] = u[t] ? ++u[t] : 1;
                                      }
                                  }),
                                  void (0, t.cz)(
                                      e(
                                          e(
                                              {
                                                  templateList: that.templateList,
                                                  scene: a
                                              },
                                              n
                                          ),
                                          {},
                                          {
                                              onCheckSubscribeAllow: (e) => {
                                                  var { allAuth: t } = e;
                                                  var i = that.templateList.filter((e) => {
                                                      var { templateId: t = '' } = e;
                                                      return 1 === u[t];
                                                  }).length;
                                                  if (!t && i >= 1) {
                                                      that.s({
                                                          showSubscribeGuide: true
                                                      });
                                                      that.t('changeSubscribeGuide', {
                                                          showSubscribeGuide: true
                                                      });
                                                  }
                                                  if (t) {
                                                      that.t('subscribe', {
                                                          action: 'allAuth'
                                                      });
                                                  }
                                              },
                                              onBeforeCheckReject: () => {
                                                  that.t('subscribe', {
                                                      action: 'allAuthReject'
                                                  });
                                              },
                                              onAcceptSuccess: () => {
                                                  that.t('subscribe', {
                                                      action: 'allAccept'
                                                  });
                                              },
                                              onSuccess: (t) => {
                                                  that.t(
                                                      'subscribe',
                                                      e(
                                                          {
                                                              action: 'success'
                                                          },
                                                          t
                                                      )
                                                  );
                                              },
                                              onComplete: () => {
                                                  that.showingSubscribeMessage = false;
                                                  that.t('subscribe', {
                                                      action: 'complete'
                                                  });
                                                  if (that.showSubscribeGuide) {
                                                      that.s({
                                                          showSubscribeGuide: false
                                                      });
                                                      that.t('changeSubscribeGuide', {
                                                          showSubscribeGuide: false
                                                      });
                                                  }
                                              },
                                              onAbort: () => {
                                                  that.showingSubscribeMessage = false;
                                                  that.t('subscribe', {
                                                      action: 'abort'
                                                  });
                                              }
                                          }
                                      )
                                  ))
                            : that.t('subscribe', {
                                  action: 'mainSwitchOff'
                              });
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'd/p/a.js'
    }
);
require('./d/p/a.js');
__wxRoute = 'e/bf/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/bf/a.js';
define(
    'e/bf/a.js',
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

        var t = require('../../@babel/runtime/w');
        var e = require('../../c');
        var { width: s, left: i, top: a, height: o } = (0, e.dE)();
        (0, e.p)({
            b: [e.v, e.dF],
            p: {
                isFollow: [
                    2,
                    false,
                    function (t) {
                        if (t !== this.hasFollow) {
                            this.s({
                                hasFollow: t
                            });
                        }
                    }
                ],
                userNo: [
                    0,
                    '',
                    function (t) {
                        if (t) {
                            this.s({
                                subscribeBizData: {
                                    groupUserNo: t
                                }
                            });
                        }
                    }
                ],
                followTrackingEle: [1, 0],
                onlyOnce: [2, false],
                autoFollow: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this._bJ();
                        }
                    }
                ],
                needPendingAfterFollow: [2, false],
                activityNo: [0, ''],
                refSubCodeNo: [0, ''],
                locationSubscribeMessage: [2, false],
                followTemplateData: [3, {}],
                useExternal: [0, ''],
                loadCaptainInfoFinish: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this._bJ();
                        }
                    }
                ],
                showModalToast: [2, false]
            },
            d: {
                arrowPos: {
                    top: a + o + 6,
                    left: s / 4 + i
                },
                hasFollow: false,
                triggerSubscribe: false,
                subscribeScene: 'follow',
                SUBSCRIBE_GIF_MAP: e.cy,
                showSubscribeGuidePanel: false,
                keyIdxJSON: '{"hasFollow":0,"lockSubStatusVal":1}'
            },
            curFollowStatus: false,
            isAfterInitFunc: false,
            subscribeComp: null,
            templateList: [],
            requestSubscribeCnt: 1,
            lifetimes: {
                created() {
                    this.requestSubscribeCnt = 1;
                }
            },
            m: {
                handleFollow() {
                    var { onlyOnce: t, locationSubscribeMessage: s, SUBSCRIBE_STATUS: i, userNo: a } = this;
                    var {
                        biz: { lockSubStatus: o, lockSubStatusVal: l }
                    } = e.aR.getState && e.aR.getState();
                    var { hasFollow: u } = this;
                    if (s) {
                        u = u && l === i.ACCEPT;
                        if (void 0 === o) {
                            u = this.curFollowStatus;
                        }
                    }
                    (u && t) ||
                        (u
                            ? (this.o1(), a && (0, e.cr)(a))
                            : s
                            ? o
                                ? l === i.ACCEPT
                                    ? this.triggerSubscribe()
                                    : this.switchGuidePanel()
                                : this.triggerSubscribe()
                            : this.handleAddSubscribe());
                },
                emptyFunction() {},
                o0(t) {
                    var { hasFollow: s, lockSubStatusVal: i } = (0, e.g)(t);
                    this.curFollowStatus = s && i === this.SUBSCRIBE_STATUS.ACCEPT;
                },
                switchGuidePanel() {
                    var t;
                    var s;
                    var i;
                    var a = !this.showSubscribeGuidePanel;
                    this.t('changeSubscribeGuide', {
                        showSubscribeGuide: a
                    });
                    this.s({
                        showSubscribeGuidePanel: a
                    });
                    a
                        ? (null === (t = this.$currentPage) || void 0 === t || t.$eventChannel.cancel(352),
                          null === (s = this.$currentPage) ||
                              void 0 === s ||
                              s.$eventChannel.once(352, () => {
                                  var { showSubscribeGuidePanel: t, isFollow: e, showModalToast: s } = this;
                                  if (t) {
                                      this.t('updateLockSubStatus', {
                                          isFollow: true
                                      });
                                      e
                                          ? (s ||
                                                this.$showToast({
                                                    title: '订阅成功'
                                                }),
                                            this.t('onSubscribeChange', {
                                                isFollow: true,
                                                showModalToast: s
                                            }))
                                          : this.handleAddSubscribe();
                                      this.switchGuidePanel();
                                  }
                              }),
                          this.$impr({
                              page_el_sn: e.dG.resubscribeGuidePanelBlock
                          }))
                        : null === (i = this.$currentPage) || void 0 === i || i.$eventChannel.cancel(352);
                },
                _bJ() {
                    if (this.autoFollow && !this.hasFollow && this.userNo && this.loadCaptainInfoFinish && !this.isAfterInitFunc) {
                        this.handleAddSubscribe(0);
                        this.isAfterInitFunc = true;
                    }
                },
                handleAddSubscribe(s) {
                    var { userNo: i, followTrackingEle: a, refSubCodeNo: o, showModalToast: l } = this;
                    if (a) {
                        (0, e.y)({
                            page_el_sn: a
                        });
                    }
                    if (i) {
                        var u = {
                            user_no: i,
                            type: 1
                        };
                        if (o) {
                            u.refSubCodeNo = o;
                        }
                        var r = 0 === s;
                        if (r) {
                            u.subscribe_scene = s;
                        }
                        (0, e.b)(
                            t(
                                t({}, e.z),
                                {},
                                {
                                    noErrorToast: r,
                                    data: u
                                }
                            )
                        )
                            .then(() => {
                                this.s({
                                    hasFollow: true
                                });
                                l ||
                                    this.$showToast({
                                        title: '订阅成功'
                                    });
                                this.t('onSubscribeChange', {
                                    isFollow: true,
                                    isAuto: 0 === s,
                                    showModalToast: l
                                });
                            })
                            .catch((t) => {
                                var { errorCode: e } = t || {};
                                if (900001 === e) {
                                    this.$info({
                                        e: t,
                                        msg: 'invite auto subscribe fail'
                                    });
                                }
                            });
                    }
                },
                o1() {
                    var { userNo: s } = this;
                    if (s) {
                        (0, e.b)(
                            t(
                                t({}, e.z),
                                {},
                                {
                                    data: {
                                        user_no: s,
                                        type: 2
                                    }
                                }
                            )
                        )
                            .then(() => {
                                this.s({
                                    hasFollow: false
                                });
                                this.t('onSubscribeChange', {
                                    isFollow: false
                                });
                                this.showToast('已退订');
                            })
                            .catch(e.e);
                    }
                },
                showToast(t) {
                    (0, e.h)({
                        title: t,
                        icon: 'none'
                    });
                },
                o2: (0, e._)(function (s) {
                    var that = this;
                    var { SUBSCRIBE_STATUS: a } = that;
                    var { action: o, statusMap: l, allAuth: u } = (0, e.g)(s);
                    var {
                        biz: { lockSubStatus: r, lockSubStatusVal: c }
                    } = e.aR.getState && e.aR.getState();
                    return ['error', 'allAuthReject', 'allAuth', 'mainSwitchOff'].includes(o)
                        ? ('error' !== o ||
                              r ||
                              (e.aR.dispatch((0, e.bo)(true)),
                              e.aR.dispatch((0, e.bp)(a.ACCEPT)),
                              that.t('updateLockSubStatus', {
                                  action: o
                              })),
                          'allAuthReject' === o || c !== a.ACCEPT
                              ? void (that.showSubscribeGuidePanel || that.switchGuidePanel())
                              : void (that.isFollow
                                    ? that.t('onSubscribeChange', {
                                          isFollow: true
                                      })
                                    : that.handleAddSubscribe()))
                        : (function () {
                              if ('success' === o && !u) {
                                  return (function () {
                                      if (!r) {
                                          (0, e.by)();
                                          if (!that.templateList) {
                                              return;
                                          }
                                          return (0, e.f)((0, e.F)(that.templateList), function (s) {
                                              var { allAuth: o, allAccept: u, allReject: r, startActivityAllAccept: c } = s;
                                              that.$click({
                                                  page_el_sn: e.dG.accept,
                                                  extParams: t(
                                                      {
                                                          scene: that.subscribeScene,
                                                          is_show: true,
                                                          all_auth: o,
                                                          all_accept: u,
                                                          all_reject: r,
                                                          templateLen: that.templateList.length
                                                      },
                                                      l
                                                  )
                                              });
                                              (0, e.K)({
                                                  type: 'captain_subscribe_message',
                                                  tags: {
                                                      allAuth: o,
                                                      allReject: r,
                                                      allAccept: u
                                                  }
                                              });
                                              if (!o) {
                                                  that.requestSubscribeCnt++;
                                                  var n = that.getSubscribeMsgComp();
                                                  if (n) {
                                                      n.resetTemplateCnt();
                                                  }
                                                  return that.$showToast({
                                                      title: '订阅失败'
                                                  });
                                              }
                                              e.aR.dispatch((0, e.bo)(true));
                                              if (!c) {
                                                  e.aR.dispatch((0, e.bp)(a.REJECT));
                                                  return that.$showToast({
                                                      title: '订阅失败'
                                                  });
                                              }
                                              var { isFollow: h } = that;
                                              e.aR.dispatch((0, e.bp)(a.ACCEPT));
                                              that.t('updateLockSubStatus', {
                                                  isFollow: true
                                              });
                                              h
                                                  ? that.t('onSubscribeChange', {
                                                        isFollow: true
                                                    })
                                                  : that.handleAddSubscribe();
                                          });
                                      }
                                      that.handleAddSubscribe();
                                  })();
                              }
                          })();
                }),
                handleSubscribeInfo(t) {
                    var { templateList: s } = (0, e.g)(t);
                    this.templateList = s;
                },
                getSubscribeMsgComp() {
                    this.subscribeComp || (this.subscribeComp = this.zpSelectComponent('#subscribeGuideV2'));
                    return this.subscribeComp;
                },
                changeSubscribeGuide(t) {
                    var { showSubscribeGuide: s } = (0, e.g)(t);
                    this.t('changeSubscribeGuide', {
                        showSubscribeGuide: s
                    });
                },
                triggerSubscribe() {
                    this.s({
                        triggerSubscribe: !this.triggerSubscribe
                    });
                },
                goToSetting() {
                    e.w.openSetting();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/bf/a.js'
    }
);
require('./e/bf/a.js');
__wxRoute = 'e/cn/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/cn/a.js';
define(
    'e/cn/a.js',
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

        (0, require('../../c').p)({
            p: {
                depsAry: [
                    4,
                    [],
                    function (e) {
                        try {
                            var { keyIdxJSON: t } = this;
                            var r = JSON.parse(t);
                            var c = Object.keys(r).reduce((t, c) => ((t[c] = e[r[c]]), t), {});
                            this.t('emitter', c);
                        } catch (e) {
                            console.log('CatchClause', e);
                            console.log('CatchClause', e);
                        }
                    }
                ],
                keyIdxJSON: [0, '{"value":0}']
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/cn/a.js'
    }
);
require('./e/cn/a.js');
__wxRoute = 'e/eb/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/eb/a.js';
define(
    'e/eb/a.js',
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

        var a = require('../../c');
        (0, a.p)({
            externalClasses: ['tag-list-class'],
            p: {
                tagList: [4, []],
                isCard: [2, false],
                isV1: [2, false]
            },
            d: {},
            lifetimes: {
                attached() {}
            },
            m: {
                handleClick(s) {
                    var { index: t } = (0, a.g)(s);
                    var { jumpUrl: i } = this.tagList[t] || {};
                    if (i && !this.isCard) {
                        (0, a.O)({
                            url: i
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/eb/a.js'
    }
);
require('./e/eb/a.js');
__wxRoute = 'e/ed/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/ed/a.js';
define(
    'e/ed/a.js',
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

        (0, require('../../c').p)({
            externalClasses: ['external-class'],
            options: {
                virtualHost: true
            },
            p: {
                data: [3, {}]
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/ed/a.js'
    }
);
require('./e/ed/a.js');
__wxRoute = 'e/x/c/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/x/c/b.js';
define(
    'e/x/c/b.js',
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

        var t = {
            NameBottom: 'nameBottom',
            NameLeft: 'nameLeft'
        };
        var e = {
            GroupDetail: 'groupDetail',
            Goods: 'goods'
        };
        (0, require('../../../c').p)({
            p: {
                tagList: [3, []],
                tagPositionType: [0, t.NameBottom],
                tagScene: [0, e.GroupDetail],
                isScrollX: [2, false]
            },
            d: {
                TAG_POSITION_TYPE: t,
                TAG_SCENE: e
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/x/c/b.js'
    }
);
require('./e/x/c/b.js');
