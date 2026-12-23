$gwx15_XC_47 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_47 || [];
        function gz$gwx15_XC_47_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_1;
        }
        function gz$gwx15_XC_47_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'fgu '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isLeft']],
                        [1, 'azt'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'sourceUserInfo']], [3, 'name']],
                        [
                            [2, '!='],
                            [[7], [3, 'selfRole']],
                            [[7], [3, 'GROUP_MEMBER']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLeft']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'selfRole']],
                            [[7], [3, 'GROUP_MEMBER']]
                        ],
                        [[7], [3, 'isLeft']]
                    ],
                    [[7], [3, 'csNicknameSet']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'messageItem']], [3, 'type']],
                        [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'TEXT']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'videoUrl']]
                    ]
                ]);
                Z([3, 'hD']);
                Z([
                    a,
                    [3, 'fgz '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[6], [[7], [3, 'messageItem']], [3, 'from']], [3, 'userType']],
                            [[7], [3, 'selfRole']]
                        ],
                        [1, 'fg1'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'messageItem']], [3, 'parsedComment']],
                    [[7], [3, 'parsedComment']]
                ]);
                Z([3, 'index']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 1]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'messageItem']], [3, 'templateName']],
                    [1, 'ktt_auto_reply_card']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 2]
                ]);
                Z(z[4]);
                Z([3, 'hE']);
                Z([[7], [3, 'chatTextLinkWhite']]);
                Z([[7], [3, 'idx']]);
                Z([[7], [3, 'isLeft']]);
                Z([[7], [3, 'messageItem']]);
                Z([[7], [3, 'showMessageItemOperator']]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'messageItem']], [3, 'type']],
                                [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'CARD']]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'messageItem']], [3, 'type']],
                                [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'FLOOR_CARD']]
                            ]
                        ],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'messageItem']], [3, 'type']],
                            [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'ENTERPRISE_WECHAT']]
                        ]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'messageItem']], [3, 'type']],
                        [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'LEGO']]
                    ]
                ]);
                Z([[7], [3, 'bigCommanderUserNo']]);
                Z(z[4]);
                Z([3, 'send']);
                Z(z[12]);
                Z(z[14]);
                Z(z[15]);
                Z(z[16]);
                Z([[7], [3, 'selfRole']]);
                Z(z[17]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'messageItem']], [3, 'type']],
                        [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'TEXT']]
                    ],
                    [[7], [3, 'videoUrl']]
                ]);
                Z(z[4]);
                Z([3, 'showVideo']);
                Z([3, 'b4b']);
                Z([3, 'aspectFit']);
                Z([
                    [2, '||'],
                    [[7], [3, 'videoCover']],
                    [[7], [3, 'defaultVideoCover']]
                ]);
                Z([3, 'ix']);
                Z([3, 'wx/e98b.png']);
                Z([3, 'ea']);
                Z([3, 'aspectFill']);
                Z(z[33]);
                Z([3, 'iy']);
                Z(z[4]);
                Z(z[12]);
                Z(z[14]);
                Z(z[15]);
                Z(z[16]);
                Z([
                    [2, '&'],
                    [[7], [3, 'showMessageItemOperator']],
                    [
                        [2, '!'],
                        [[7], [3, 'isLeft']]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'messageItem']], [3, 'type']],
                    [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'IMAGE']]
                ]);
                Z([3, 'position: relative']);
                Z(z[4]);
                Z([3, 'imgLoad']);
                Z([3, 'handleviewImg']);
                Z([[6], [[7], [3, 'messageItem']], [3, 'content']]);
                Z([3, 'fg2']);
                Z([a, z[51], [3, '?imageMogr2/strip%7CimageView2/2/w/300/q/60']]);
                Z([
                    a,
                    [3, 'height:'],
                    [[6], [[6], [[7], [3, 'messageItem']], [3, 'info']], [3, 'height']],
                    [3, 'rpx;width:'],
                    [[6], [[6], [[7], [3, 'messageItem']], [3, 'info']], [3, 'width']],
                    [3, 'rpx']
                ]);
                Z(z[4]);
                Z(z[12]);
                Z(z[14]);
                Z(z[15]);
                Z(z[16]);
                Z(z[45]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'messageItem']], [3, 'type']],
                        [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'RICH_TEXT']]
                    ],
                    [[6], [[6], [[6], [[7], [3, 'messageItem']], [3, 'info']], [3, 'content']], [3, 'length']]
                ]);
                Z([[6], [[6], [[7], [3, 'messageItem']], [3, 'info']], [3, 'content']]);
                Z(z[7]);
                Z([3, 'fg9']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'text']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 'menu_item']
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_2);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_2;
        }
        function gz$gwx15_XC_47_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'Ps']);
                Z([3, 'aiy']);
                Z([[6], [[6], [[6], [[7], [3, 'messageItem']], [3, 'info']], [3, 'data']], [3, 'imageUrl']]);
                Z([3, 'hvk']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_3);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_3;
        }
        function gz$gwx15_XC_47_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_4 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'Pt']);
                Z([3, 'aiy']);
                Z([3, 'aspectFill']);
                Z([[6], [[6], [[6], [[6], [[7], [3, 'messageItem']], [3, 'info']], [3, 'data']], [3, 'activityData']], [3, 'url']]);
                Z([3, 'ib2']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_4);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_4;
        }
        function gz$gwx15_XC_47_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_5 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_5);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_5;
        }
        function gz$gwx15_XC_47_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_6 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'messageItem']], [3, 'hidden']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'messageItem']], [3, 'content']],
                    [1, '团详卡片']
                ]);
                Z([[6], [[6], [[7], [3, 'messageItem']], [3, 'info']], [3, 'templateList']]);
                Z([3, 'index']);
                Z([3, 'hD']);
                Z([3, 'goToActivity']);
                Z([
                    a,
                    [3, 'fg3 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isLeft']],
                        [1, 'left'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'element']], [3, 'linkUrl']]);
                Z([3, 'fg4']);
                Z([3, 'e_']);
                Z([3, 'aspectFill']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'element']], [3, 'thumbUrl']]);
                Z([[12], [[6], [[7], [3, 'tools']], [3, 'showTitle']], [[5], [[6], [[6], [[7], [3, 'item']], [3, 'element']], [3, 'goodsName']]]]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'element']], [3, 'showPrice']]);
                Z(z[4]);
                Z([3, 'hE']);
                Z([[7], [3, 'idx']]);
                Z([[7], [3, 'messageItem']]);
                Z([
                    [2, '&'],
                    [[7], [3, 'showMessageItemOperator']],
                    [
                        [2, '!'],
                        [[7], [3, 'isLeft']]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'messageItem']], [3, 'content']],
                    [1, '订单卡片']
                ]);
                Z(z[4]);
                Z([a, [3, 'fha '], z[6][2]]);
                Z([3, 'goToOrder']);
                Z([3, 'fhb']);
                Z(z[2]);
                Z(z[2]);
                Z(z[3]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'template']],
                    [1, 'single_goods_card']
                ]);
                Z(z[10]);
                Z(z[11]);
                Z(z[4]);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'messageItem']], [3, 'content']],
                    [1, '晒单卡片']
                ]);
                Z([3, 'onHoverCallImpr']);
                Z(z[4]);
                Z([a, z[21][1], z[6][2]]);
                Z([3, 'Po']);
                Z([3, 'fhc']);
                Z(z[2]);
                Z(z[2]);
                Z(z[3]);
                Z([3, 'fhd']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'template']],
                    [1, 'text']
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'template']],
                    [1, 'single_image']
                ]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'element']], [3, 'url']]);
                Z(z[4]);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'messageItem']], [3, 'type']],
                        [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'ENTERPRISE_WECHAT']]
                    ],
                    [[7], [3, 'isLeft']]
                ]);
                Z(z[17]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'includes']], [[5], [[5], [[7], [3, 'msgCardTemplate']]], [[6], [[7], [3, 'messageItem']], [3, 'templateName']]]]);
                Z([3, 'Pp']);
                Z(z[4]);
                Z([3, 'Pr']);
                Z([
                    a,
                    [3, 'dct '],
                    [
                        [2, '?:'],
                        [
                            [12],
                            [[6], [[7], [3, 'imgUtil']], [3, 'includes']],
                            [[5], [[5], [[7], [3, 'wholeWidthTemplate']]], [[6], [[7], [3, 'messageItem']], [3, 'templateName']]]
                        ],
                        [1, 'fhf'],
                        [1, 'fhg']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'messageItem']], [3, 'templateName']],
                            [[6], [[7], [3, 'CARD_METHOD_NAME']], [3, 'KTT_CS_LOCAL_LIFE_CUSTOMER_SERVICE']]
                        ],
                        [1, 'fhh'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [12],
                            [[6], [[7], [3, 'imgUtil']], [3, 'includes']],
                            [[5], [[5], [[7], [3, 'widthArrowCardTemplate']]], [[6], [[7], [3, 'messageItem']], [3, 'templateName']]]
                        ],
                        [1, 'fhi'],
                        [1, '']
                    ]
                ]);
                Z(z[2]);
                Z([[6], [[7], [3, 'messageItem']], [3, 'templateName']]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'includes']], [[5], [[5], [[7], [3, 'arrowCardTemplate']]], [[6], [[7], [3, 'messageItem']], [3, 'templateName']]]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'messageItem']], [3, 'templateName']],
                    [[6], [[7], [3, 'CARD_METHOD_NAME']], [3, 'KTT_CS_REMIND_ADD_MATERIAL']]
                ]);
                Z(z[17]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'messageItem']], [3, 'templateName']],
                    [[6], [[7], [3, 'CARD_METHOD_NAME']], [3, 'KTT_CS_LOCAL_LIFE_CUSTOMER_SERVICE']]
                ]);
                Z([[7], [3, 'bigCommanderUserNo']]);
                Z(z[17]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'messageItem']], [3, 'templateName']],
                    [[6], [[7], [3, 'CARD_METHOD_NAME']], [3, 'KTT_CS_SEND_EXCLUSIVE_COUPON_DETAIL_CARD']]
                ]);
                Z(z[17]);
                Z(z[2]);
                Z(z[3]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'template']],
                    [[6], [[7], [3, 'FLOOR_TEMPLATE_TYPE']], [3, 'TITLE']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'template']],
                    [[6], [[7], [3, 'FLOOR_TEMPLATE_TYPE']], [3, 'SHORT_GOODS_CARD']]
                ]);
                Z([3, 'Pq']);
                Z([3, 'l_']);
                Z([[7], [3, 'item']]);
                Z(z[10]);
                Z(z[11]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'template']],
                    [[6], [[7], [3, 'FLOOR_TEMPLATE_TYPE']], [3, 'DIVIDER']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'template']],
                    [[6], [[7], [3, 'FLOOR_TEMPLATE_TYPE']], [3, 'DESC_BUTTON']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'template']],
                    [[6], [[7], [3, 'FLOOR_TEMPLATE_TYPE']], [3, 'SINGLE_GOODS_CARD']]
                ]);
                Z(z[4]);
                Z([3, 'fhn']);
                Z(z[10]);
                Z(z[11]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'template']],
                    [[6], [[7], [3, 'FLOOR_TEMPLATE_TYPE']], [3, 'SINGLE_BUTTON']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'template']],
                    [[6], [[7], [3, 'FLOOR_TEMPLATE_TYPE']], [3, 'TEXT']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'template']],
                    [[6], [[7], [3, 'FLOOR_TEMPLATE_TYPE']], [3, 'SINGLE_IMAGE']]
                ]);
                Z(z[9]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'messageItem']], [3, 'templateName']],
                        [1, 'ktt_cs_share_activity_no_participant']
                    ],
                    [1, 'widthFix'],
                    [1, 'aspectFill']
                ]);
                Z([
                    [2, '+'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'element']], [3, 'url']],
                    [
                        [2, '?:'],
                        [
                            [12],
                            [[6], [[7], [3, 'imgUtil']], [3, 'includes']],
                            [[5], [[5], [[7], [3, 'DOUBLE_CLEAR_CARD_TEMPLATE']]], [[6], [[7], [3, 'messageItem']], [3, 'templateName']]]
                        ],
                        [[6], [[7], [3, 'SINGLE_IMG_COMPRESS']], [3, 'DOUBLE']],
                        [[6], [[7], [3, 'SINGLE_IMG_COMPRESS']], [3, 'DEFAULT']]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'template']],
                    [[6], [[7], [3, 'FLOOR_TEMPLATE_TYPE']], [3, 'FLOAT_LAYER_PICTURE']]
                ]);
                Z(z[74]);
                Z([3, 'fhr']);
                Z(z[76]);
                Z([3, 'b93']);
                Z(z[10]);
                Z([
                    [2, '+'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'element']], [3, 'url']],
                    [1, '?imageMogr2/thumbnail/!800x800r/quality/100']
                ]);
                Z(z[4]);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z(z[18]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_6);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_6;
        }
        function gz$gwx15_XC_47_7() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_7) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_7;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_7 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'show']],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'functionList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([[7], [3, 'functionList']]);
                Z([3, 'Pv']);
                Z([3, 'item']);
                Z([[6], [[7], [3, 'item']], [3, 'id']]);
                Z([[6], [[7], [3, 'item']], [3, 'icon']]);
                Z([3, 'e_']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_47_7);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_47_7;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_47 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_47 = true;
        var x = [
            './packageOther/b/c/a.wxml',
            './packageOther/b/d/a.wxml',
            './packageOther/b/e/a/a/a.wxml',
            './packageOther/b/e/a/b/a.wxml',
            './packageOther/b/e/a/c/a.wxml',
            './packageOther/b/e/c.wxml',
            './packageOther/b/f/a.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_47_1();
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
            var z = gz$gwx15_XC_47_2();
            var aXBB = _n('v');
            _rz(z, aXBB, 'class', 0, e, s, gg);
            var tYBB = _v();
            _(aXBB, tYBB);
            if (_oz(z, 1, e, s, gg)) {
                tYBB.wxVkey = 1;
            }
            var eZBB = _v();
            _(aXBB, eZBB);
            if (_oz(z, 2, e, s, gg)) {
                eZBB.wxVkey = 1;
            }
            var b1BB = _v();
            _(aXBB, b1BB);
            if (_oz(z, 3, e, s, gg)) {
                b1BB.wxVkey = 1;
                var x3BB = _mz(z, 'v', ['bind:longpress', 4, 'class', 1], [], e, s, gg);
                var o4BB = _v();
                _(x3BB, o4BB);
                var f5BB = function (h7BB, c6BB, o8BB, gg) {
                    var o0BB = _v();
                    _(o8BB, o0BB);
                    if (_oz(z, 8, h7BB, c6BB, gg)) {
                        o0BB.wxVkey = 1;
                        var aBCB = _v();
                        _(o0BB, aBCB);
                        if (_oz(z, 9, h7BB, c6BB, gg)) {
                            aBCB.wxVkey = 1;
                        }
                        aBCB.wxXCkey = 1;
                    }
                    var lACB = _v();
                    _(o8BB, lACB);
                    if (_oz(z, 10, h7BB, c6BB, gg)) {
                        lACB.wxVkey = 1;
                    }
                    o0BB.wxXCkey = 1;
                    lACB.wxXCkey = 1;
                    return o8BB;
                };
                o4BB.wxXCkey = 2;
                _2z(z, 6, f5BB, e, s, gg, o4BB, 'item', 'index', 'index');
                var tCCB = _mz(
                    z,
                    'pz',
                    ['bind:handleLongpress', 11, 'bind:switchMsgWithdrawOperation', 1, 'chatTextLinkWhite', 2, 'idx', 3, 'isLeft', 4, 'messageItem', 5, 'show', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(x3BB, tCCB);
                _(b1BB, x3BB);
            } else if (_oz(z, 18, e, s, gg)) {
                b1BB.wxVkey = 2;
                var eDCB = _mz(
                    z,
                    'py',
                    [
                        'bigCommanderUserNo',
                        19,
                        'bind:handleLongpress',
                        1,
                        'bind:send',
                        2,
                        'bind:switchMsgWithdrawOperation',
                        3,
                        'idx',
                        4,
                        'isLeft',
                        5,
                        'messageItem',
                        6,
                        'selfRole',
                        7,
                        'showMessageItemOperator',
                        8
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(b1BB, eDCB);
            } else if (_oz(z, 28, e, s, gg)) {
                b1BB.wxVkey = 3;
                var bECB = _mz(z, 'v', ['bind:longpress', 29, 'bind:tap', 1, 'class', 2], [], e, s, gg);
                var oFCB = _mz(z, 'a', ['mode', 32, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(bECB, oFCB);
                var xGCB = _mz(z, 'a', ['src', 35, 'vClass', 1], [], e, s, gg);
                _(bECB, xGCB);
                var oHCB = _mz(z, 'a', ['mode', 37, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(bECB, oHCB);
                var fICB = _mz(
                    z,
                    'pz',
                    ['noCopy', -1, 'bind:handleLongpress', 40, 'bind:switchMsgWithdrawOperation', 1, 'idx', 2, 'isLeft', 3, 'messageItem', 4, 'show', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(bECB, fICB);
                _(b1BB, bECB);
            } else if (_oz(z, 46, e, s, gg)) {
                b1BB.wxVkey = 4;
                var cJCB = _n('v');
                _rz(z, cJCB, 'style', 47, e, s, gg);
                var hKCB = _mz(z, 'p0', ['bind:longpress', 48, 'bindload', 1, 'bindtap', 2, 'data-url', 3, 'externalClass', 4, 'src', 5, 'style', 6], [], e, s, gg);
                _(cJCB, hKCB);
                var oLCB = _mz(
                    z,
                    'pz',
                    ['noCopy', -1, 'bind:handleLongpress', 55, 'bind:switchMsgWithdrawOperation', 1, 'idx', 2, 'isLeft', 3, 'messageItem', 4, 'show', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(cJCB, oLCB);
                _(b1BB, cJCB);
            }
            var o2BB = _v();
            _(aXBB, o2BB);
            if (_oz(z, 61, e, s, gg)) {
                o2BB.wxVkey = 1;
                var cMCB = _v();
                _(o2BB, cMCB);
                var oNCB = function (aPCB, lOCB, tQCB, gg) {
                    var bSCB = _n('v');
                    _rz(z, bSCB, 'class', 64, aPCB, lOCB, gg);
                    var oTCB = _v();
                    _(bSCB, oTCB);
                    if (_oz(z, 65, aPCB, lOCB, gg)) {
                        oTCB.wxVkey = 1;
                    }
                    var xUCB = _v();
                    _(bSCB, xUCB);
                    if (_oz(z, 66, aPCB, lOCB, gg)) {
                        xUCB.wxVkey = 1;
                    }
                    oTCB.wxXCkey = 1;
                    xUCB.wxXCkey = 1;
                    _(tQCB, bSCB);
                    return tQCB;
                };
                cMCB.wxXCkey = 2;
                _2z(z, 62, oNCB, e, s, gg, cMCB, 'item', 'index', 'index');
            }
            tYBB.wxXCkey = 1;
            eZBB.wxXCkey = 1;
            b1BB.wxXCkey = 1;
            b1BB.wxXCkey = 3;
            b1BB.wxXCkey = 3;
            b1BB.wxXCkey = 3;
            b1BB.wxXCkey = 3;
            o2BB.wxXCkey = 1;
            _(r, aXBB);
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
            var z = gz$gwx15_XC_47_3();
            var fWCB = _mz(z, 'v', ['catch:tap', 0, 'class', 1], [], e, s, gg);
            var cXCB = _mz(z, 'a', ['src', 2, 'vClass', 1], [], e, s, gg);
            _(fWCB, cXCB);
            _(r, fWCB);
            return r;
        };
        e_[x[2]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[3]] = {};
        var m3 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_47_4();
            var oZCB = _mz(z, 'v', ['catch:tap', 0, 'class', 1], [], e, s, gg);
            var c1CB = _mz(z, 'a', ['mode', 2, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(oZCB, c1CB);
            _(r, oZCB);
            return r;
        };
        e_[x[3]] = {
            f: m3,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[4]] = {};
        var m4 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_47_5();
            return r;
        };
        e_[x[4]] = {
            f: m4,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[5]] = {};
        var m5 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_47_6();
            var a4CB = _v();
            _(r, a4CB);
            if (_oz(z, 0, e, s, gg)) {
                a4CB.wxVkey = 1;
                var t5CB = _n('v');
                var e6CB = _v();
                _(t5CB, e6CB);
                if (_oz(z, 1, e, s, gg)) {
                    e6CB.wxVkey = 1;
                    var b7CB = _v();
                    _(e6CB, b7CB);
                    var o8CB = function (o0CB, x9CB, fADB, gg) {
                        var hCDB = _mz(z, 'v', ['bind:longpress', 4, 'bind:tap', 1, 'class', 2, 'data-link-url', 3], [], o0CB, x9CB, gg);
                        var oDDB = _n('v');
                        _rz(z, oDDB, 'class', 8, o0CB, x9CB, gg);
                        var lGDB = _mz(z, 'p0', ['externalClass', 9, 'mode', 1, 'src', 2], [], o0CB, x9CB, gg);
                        _(oDDB, lGDB);
                        var cEDB = _v();
                        _(oDDB, cEDB);
                        if (_oz(z, 12, o0CB, x9CB, gg)) {
                            cEDB.wxVkey = 1;
                        }
                        var oFDB = _v();
                        _(oDDB, oFDB);
                        if (_oz(z, 13, o0CB, x9CB, gg)) {
                            oFDB.wxVkey = 1;
                        }
                        cEDB.wxXCkey = 1;
                        oFDB.wxXCkey = 1;
                        _(hCDB, oDDB);
                        var aHDB = _mz(
                            z,
                            'pz',
                            ['noCopy', -1, 'bind:handleLongpress', 14, 'bind:switchMsgWithdrawOperation', 1, 'idx', 2, 'messageItem', 3, 'show', 4],
                            [],
                            o0CB,
                            x9CB,
                            gg
                        );
                        _(hCDB, aHDB);
                        _(fADB, hCDB);
                        return fADB;
                    };
                    b7CB.wxXCkey = 4;
                    _2z(z, 2, o8CB, e, s, gg, b7CB, 'item', 'index', 'index');
                } else if (_oz(z, 19, e, s, gg)) {
                    e6CB.wxVkey = 2;
                    var tIDB = _mz(z, 'v', ['bind:longpress', 20, 'class', 1], [], e, s, gg);
                    var eJDB = _mz(z, 'v', ['bind:tap', 22, 'class', 1, 'data-list', 2], [], e, s, gg);
                    var bKDB = _v();
                    _(eJDB, bKDB);
                    var oLDB = function (oNDB, xMDB, fODB, gg) {
                        var hQDB = _v();
                        _(fODB, hQDB);
                        if (_oz(z, 27, oNDB, xMDB, gg)) {
                            hQDB.wxVkey = 1;
                            var oRDB = _mz(z, 'p0', ['mode', 28, 'src', 1], [], oNDB, xMDB, gg);
                            _(hQDB, oRDB);
                        }
                        hQDB.wxXCkey = 1;
                        hQDB.wxXCkey = 3;
                        return fODB;
                    };
                    bKDB.wxXCkey = 4;
                    _2z(z, 25, oLDB, e, s, gg, bKDB, 'item', 'index', 'index');
                    _(tIDB, eJDB);
                    var cSDB = _mz(z, 'pz', ['noCopy', -1, 'bind:handleLongpress', 30, 'bind:switchMsgWithdrawOperation', 1, 'idx', 2, 'messageItem', 3, 'show', 4], [], e, s, gg);
                    _(tIDB, cSDB);
                    _(e6CB, tIDB);
                } else if (_oz(z, 35, e, s, gg)) {
                    e6CB.wxVkey = 3;
                    var oTDB = _n('e');
                    _rz(z, oTDB, 'bind:onImpr', 36, e, s, gg);
                    var lUDB = _mz(z, 'v', ['bind:longpress', 37, 'class', 1], [], e, s, gg);
                    var aVDB = _mz(z, 'v', ['bind:tap', 39, 'class', 1, 'data-list', 2], [], e, s, gg);
                    var tWDB = _v();
                    _(aVDB, tWDB);
                    var eXDB = function (oZDB, bYDB, x1DB, gg) {
                        var f3DB = _n('v');
                        _rz(z, f3DB, 'class', 44, oZDB, bYDB, gg);
                        var c4DB = _v();
                        _(f3DB, c4DB);
                        if (_oz(z, 45, oZDB, bYDB, gg)) {
                            c4DB.wxVkey = 1;
                        }
                        var h5DB = _v();
                        _(f3DB, h5DB);
                        if (_oz(z, 46, oZDB, bYDB, gg)) {
                            h5DB.wxVkey = 1;
                            var o6DB = _n('a');
                            _rz(z, o6DB, 'src', 47, oZDB, bYDB, gg);
                            _(h5DB, o6DB);
                        }
                        c4DB.wxXCkey = 1;
                        h5DB.wxXCkey = 1;
                        h5DB.wxXCkey = 3;
                        _(x1DB, f3DB);
                        return x1DB;
                    };
                    tWDB.wxXCkey = 4;
                    _2z(z, 42, eXDB, e, s, gg, tWDB, 'item', 'index', 'index');
                    _(lUDB, aVDB);
                    var c7DB = _mz(z, 'pz', ['noCopy', -1, 'bind:handleLongpress', 48, 'bind:switchMsgWithdrawOperation', 1, 'idx', 2, 'messageItem', 3, 'show', 4], [], e, s, gg);
                    _(lUDB, c7DB);
                    _(oTDB, lUDB);
                    _(e6CB, oTDB);
                } else if (_oz(z, 53, e, s, gg)) {
                    e6CB.wxVkey = 4;
                    var o8DB = _n('p2');
                    _rz(z, o8DB, 'messageItem', 54, e, s, gg);
                    _(e6CB, o8DB);
                } else if (_oz(z, 55, e, s, gg)) {
                    e6CB.wxVkey = 5;
                    var l9DB = _n('e');
                    _rz(z, l9DB, 'bind:onImpr', 56, e, s, gg);
                    var a0DB = _mz(z, 'v', ['bind:longpress', 57, 'bind:tap', 1, 'class', 2, 'data-template-list', 3, 'data-template-name', 4], [], e, s, gg);
                    var tAEB = _v();
                    _(a0DB, tAEB);
                    if (_oz(z, 62, e, s, gg)) {
                        tAEB.wxVkey = 1;
                    }
                    var eBEB = _v();
                    _(a0DB, eBEB);
                    if (_oz(z, 63, e, s, gg)) {
                        eBEB.wxVkey = 1;
                        var bCEB = _n('p3');
                        _rz(z, bCEB, 'messageItem', 64, e, s, gg);
                        _(eBEB, bCEB);
                    } else if (_oz(z, 65, e, s, gg)) {
                        eBEB.wxVkey = 2;
                        var oDEB = _mz(z, 'p2', ['bigCommanderUserNo', 66, 'messageItem', 1], [], e, s, gg);
                        _(eBEB, oDEB);
                    } else if (_oz(z, 68, e, s, gg)) {
                        eBEB.wxVkey = 3;
                        var xEEB = _n('p1');
                        _rz(z, xEEB, 'messageItem', 69, e, s, gg);
                        _(eBEB, xEEB);
                    } else {
                        eBEB.wxVkey = 4;
                        var oFEB = _v();
                        _(eBEB, oFEB);
                        var fGEB = function (hIEB, cHEB, oJEB, gg) {
                            var oLEB = _v();
                            _(oJEB, oLEB);
                            if (_oz(z, 72, hIEB, cHEB, gg)) {
                                oLEB.wxVkey = 1;
                            }
                            var lMEB = _v();
                            _(oJEB, lMEB);
                            if (_oz(z, 73, hIEB, cHEB, gg)) {
                                lMEB.wxVkey = 1;
                                var fUEB = _mz(z, 'v', ['capture-catch:tap', 74, 'class', 1, 'data-template-item', 2], [], hIEB, cHEB, gg);
                                var cVEB = _mz(z, 'p0', ['mode', 77, 'src', 1], [], hIEB, cHEB, gg);
                                _(fUEB, cVEB);
                                _(lMEB, fUEB);
                            }
                            var aNEB = _v();
                            _(oJEB, aNEB);
                            if (_oz(z, 79, hIEB, cHEB, gg)) {
                                aNEB.wxVkey = 1;
                            }
                            var tOEB = _v();
                            _(oJEB, tOEB);
                            if (_oz(z, 80, hIEB, cHEB, gg)) {
                                tOEB.wxVkey = 1;
                            }
                            var ePEB = _v();
                            _(oJEB, ePEB);
                            if (_oz(z, 81, hIEB, cHEB, gg)) {
                                ePEB.wxVkey = 1;
                                var hWEB = _mz(z, 'v', ['bind:longpress', 82, 'class', 1], [], hIEB, cHEB, gg);
                                var oXEB = _mz(z, 'p0', ['mode', 84, 'src', 1], [], hIEB, cHEB, gg);
                                _(hWEB, oXEB);
                                _(ePEB, hWEB);
                            }
                            var bQEB = _v();
                            _(oJEB, bQEB);
                            if (_oz(z, 86, hIEB, cHEB, gg)) {
                                bQEB.wxVkey = 1;
                            }
                            var oREB = _v();
                            _(oJEB, oREB);
                            if (_oz(z, 87, hIEB, cHEB, gg)) {
                                oREB.wxVkey = 1;
                            }
                            var xSEB = _v();
                            _(oJEB, xSEB);
                            if (_oz(z, 88, hIEB, cHEB, gg)) {
                                xSEB.wxVkey = 1;
                                var cYEB = _mz(z, 'p0', ['externalClass', 89, 'mode', 1, 'src', 2], [], hIEB, cHEB, gg);
                                _(xSEB, cYEB);
                            }
                            var oTEB = _v();
                            _(oJEB, oTEB);
                            if (_oz(z, 92, hIEB, cHEB, gg)) {
                                oTEB.wxVkey = 1;
                                var oZEB = _mz(z, 'v', ['capture-catch:tap', 93, 'class', 1, 'data-template-item', 2], [], hIEB, cHEB, gg);
                                var l1EB = _mz(z, 'p0', ['externalClass', 96, 'mode', 1, 'src', 2], [], hIEB, cHEB, gg);
                                _(oZEB, l1EB);
                                _(oTEB, oZEB);
                            }
                            oLEB.wxXCkey = 1;
                            lMEB.wxXCkey = 1;
                            lMEB.wxXCkey = 3;
                            aNEB.wxXCkey = 1;
                            tOEB.wxXCkey = 1;
                            ePEB.wxXCkey = 1;
                            ePEB.wxXCkey = 3;
                            bQEB.wxXCkey = 1;
                            oREB.wxXCkey = 1;
                            xSEB.wxXCkey = 1;
                            xSEB.wxXCkey = 3;
                            oTEB.wxXCkey = 1;
                            oTEB.wxXCkey = 3;
                            return oJEB;
                        };
                        oFEB.wxXCkey = 4;
                        _2z(z, 70, fGEB, e, s, gg, oFEB, 'item', 'index', 'index');
                    }
                    var a2EB = _mz(z, 'pz', ['noCopy', -1, 'bind:handleLongpress', 99, 'bind:switchMsgWithdrawOperation', 1, 'idx', 2, 'messageItem', 3, 'show', 4], [], e, s, gg);
                    _(a0DB, a2EB);
                    tAEB.wxXCkey = 1;
                    eBEB.wxXCkey = 1;
                    eBEB.wxXCkey = 3;
                    eBEB.wxXCkey = 3;
                    eBEB.wxXCkey = 3;
                    eBEB.wxXCkey = 3;
                    _(l9DB, a0DB);
                    _(e6CB, l9DB);
                }
                e6CB.wxXCkey = 1;
                e6CB.wxXCkey = 3;
                e6CB.wxXCkey = 3;
                e6CB.wxXCkey = 3;
                e6CB.wxXCkey = 3;
                e6CB.wxXCkey = 3;
                _(a4CB, t5CB);
            }
            a4CB.wxXCkey = 1;
            a4CB.wxXCkey = 3;
            return r;
        };
        e_[x[5]] = {
            f: m5,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[6]] = {};
        var m6 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_47_7();
            var e4EB = _v();
            _(r, e4EB);
            if (_oz(z, 0, e, s, gg)) {
                e4EB.wxVkey = 1;
                var b5EB = _v();
                _(e4EB, b5EB);
                var o6EB = function (o8EB, x7EB, f9EB, gg) {
                    var hAFB = _mz(z, 'v', ['catch:tap', 2, 'class', 1, 'data-id', 2], [], o8EB, x7EB, gg);
                    var oBFB = _mz(z, 'a', ['src', 5, 'vClass', 1], [], o8EB, x7EB, gg);
                    _(hAFB, oBFB);
                    _(f9EB, hAFB);
                    return f9EB;
                };
                b5EB.wxXCkey = 4;
                _2z(z, 1, o6EB, e, s, gg, b5EB, 'item', 'index', '');
            }
            e4EB.wxXCkey = 1;
            e4EB.wxXCkey = 3;
            return r;
        };
        e_[x[6]] = {
            f: m6,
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
                g = '$gwx15_XC_47';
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
    $gwx15_XC_47();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/b/c/a.wxml'] = [$gwx15_XC_47, './packageOther/b/c/a.wxml'];
} else {
    __wxAppCode__['packageOther/b/c/a.wxml'] = $gwx15_XC_47('./packageOther/b/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/b/d/a.wxml'] = [$gwx15_XC_47, './packageOther/b/d/a.wxml'];
} else {
    __wxAppCode__['packageOther/b/d/a.wxml'] = $gwx15_XC_47('./packageOther/b/d/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/b/e/a/a/a.wxml'] = [$gwx15_XC_47, './packageOther/b/e/a/a/a.wxml'];
} else {
    __wxAppCode__['packageOther/b/e/a/a/a.wxml'] = $gwx15_XC_47('./packageOther/b/e/a/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/b/e/a/b/a.wxml'] = [$gwx15_XC_47, './packageOther/b/e/a/b/a.wxml'];
} else {
    __wxAppCode__['packageOther/b/e/a/b/a.wxml'] = $gwx15_XC_47('./packageOther/b/e/a/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/b/e/a/c/a.wxml'] = [$gwx15_XC_47, './packageOther/b/e/a/c/a.wxml'];
} else {
    __wxAppCode__['packageOther/b/e/a/c/a.wxml'] = $gwx15_XC_47('./packageOther/b/e/a/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/b/e/c.wxml'] = [$gwx15_XC_47, './packageOther/b/e/c.wxml'];
} else {
    __wxAppCode__['packageOther/b/e/c.wxml'] = $gwx15_XC_47('./packageOther/b/e/c.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/b/f/a.wxml'] = [$gwx15_XC_47, './packageOther/b/f/a.wxml'];
} else {
    __wxAppCode__['packageOther/b/f/a.wxml'] = $gwx15_XC_47('./packageOther/b/f/a.wxml');
}
__wxRoute = 'packageOther/b/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/b/c/a.js';
define(
    'packageOther/b/c/a.js',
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

        var s = require('../../../c');
        var t = 'https://promotion.pddpic.com/promo/ktt/wx/405e.png.slim.png';
        (0, s.p)({
            externalClasses: ['external-class'],
            p: {
                src: [0, ''],
                mode: [0],
                style: [0, '']
            },
            d: {},
            m: {
                Pn() {
                    var { src: s } = this;
                    if (s !== t) {
                        this.s({
                            src: t
                        });
                    }
                },
                imgLoad() {
                    this.t('load');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/b/c/a.js'
    }
);
require('./packageOther/b/c/a.js');
__wxRoute = 'packageOther/b/d/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/b/d/a.js';
define(
    'packageOther/b/d/a.js',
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
        require('../../../n/bh/a');
        var t = require('../../c');
        (0, e.p)({
            b: [t.m],
            p: {
                messageItem: [
                    3,
                    {},
                    function (e) {
                        if (e && e.type === t.M.TEXT) {
                            if (e.content.includes('QTCZX')) {
                                var i = e.content.split('#')[1];
                                var r = JSON.parse(i);
                                var a = r.video_url || '';
                                var s = r.cover.cover_url || '';
                                this.s({
                                    videoUrl: a,
                                    videoCover: s
                                });
                            } else if (!e.parsedComment) {
                                var o = this.parseEmoji(e.content);
                                this.s({
                                    parsedComment: o
                                });
                            }
                        } else {
                            if (e && e.type === t.M.CARD) {
                                this.formatShowPrice(e);
                            }
                        }
                    }
                ],
                chatTextLinkWhite: [3, {}],
                sourceUserInfo: [3, {}],
                parseEmoji: [5, () => {}],
                selfRole: [1, 0],
                query: [3, {}],
                userInfo: [3, {}],
                isLeft: [2, false],
                csNicknameSet: [2, false],
                showMessageItemOperator: [2, false],
                idx: [1, -1],
                bigCommanderUserNo: [0, '']
            },
            d: {
                MESSAGE_TYPE: t.M,
                GROUP_MEMBER: t.G,
                lineHeight: 24,
                emojiSource: 'https://promotion.pddpic.com/promo/ktt/wx/6b9b.png.slim.png',
                parsedComment: [],
                videoUrl: '',
                videoCover: '',
                defaultVideoCover: e.X
            },
            lifetimes: {
                attached() {},
                detached() {}
            },
            m: {
                handleviewImg(t) {
                    var { url: i } = (0, e.g)(t);
                    e.w.previewImage({
                        current: i,
                        urls: [i] || []
                    });
                },
                imgLoad() {
                    this.$hideLoading();
                },
                formatShowPrice(t) {
                    var i;
                    var r = (0, e.k)(t, 'info.templateList[0].element.linkUrl') || '{}';
                    try {
                        i = JSON.parse(r).showPrice;
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                        i = false;
                    }
                    (0, e.c5)(t, 'info.templateList[0].element.showPrice', i);
                    this.s({
                        messageItem: t
                    });
                },
                showVideo() {
                    var { videoCover: e, videoUrl: t } = this;
                    this.t('showVideo', {
                        videoCover: e,
                        videoUrl: t
                    });
                },
                handleClickMenuItem(i) {
                    var { clickAction: r = {}, showText: a = true, menuText: s } = (0, e.g)(i);
                    var { messageItem: { templateName: o = '' } = {}, selfRole: m } = this;
                    (0, e.K)({
                        type: 'chat_click_menu_item',
                        tags: {
                            chatClickMenuItem: o
                        }
                    });
                    if (o !== t.C.KTT_CS_AUTO_REPLY_RICH_TEXT || m !== t.b) {
                        var c = (0, e.k)(r, 'params.webKey') || '';
                        var n = (0, e.k)(r, 'params.methodName') || '';
                        var l = (0, e.k)(r, 'params.methodParam') || '';
                        if (c) {
                            if (/^https?:\/\//.test(c)) {
                                (0, e.O)({
                                    url: e.L.web,
                                    params: {
                                        src: c
                                    }
                                });
                            } else {
                                (0, e.O)({
                                    url: c
                                });
                            }
                        } else {
                            if (a) {
                                this.t('handleClickMenuItem', {
                                    methodName: n,
                                    methodParam: l,
                                    menuText: s
                                });
                            }
                        }
                        this.$click({
                            page_el_sn: t.R,
                            extParams: {
                                question_name: l
                            }
                        });
                        (0, e.K)({
                            type: 'robot_msg_click',
                            tags: {
                                robotMsgClick: 'true'
                            }
                        });
                    }
                },
                send(e) {
                    var { clickAction: t } = e.detail;
                    this.t('sendCardMsgFunc', {
                        clickAction: t
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/b/d/a.js'
    }
);
require('./packageOther/b/d/a.js');
__wxRoute = 'packageOther/b/e/a/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/b/e/a/a/a.js';
define(
    'packageOther/b/e/a/a/a.js',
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

        var e = require('../../../../../c');
        var a = require('../../../../c');
        require('../../../../../n/bh/a');
        (0, e.p)({
            p: {
                messageItem: [3, {}],
                bigCommanderUserNo: [0, '']
            },
            d: {},
            m: {
                Ps() {
                    var { messageItem: r = {}, bigCommanderUserNo: t } = this;
                    if (r.type === a.M.ENTERPRISE_WECHAT)
                        (0, e.gr)({
                            contactUrl: r.content
                        });
                    else if (r.templateName === a.C.KTT_CS_LOCAL_LIFE_CUSTOMER_SERVICE) {
                        var c = (0, e.k)(r, 'info.data.button.clickAction.params.webKey') || '';
                        (0, e.gr)({
                            contactUrl: c,
                            contactUrlParams: {
                                h: t
                            }
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/b/e/a/a/a.js'
    }
);
require('./packageOther/b/e/a/a/a.js');
__wxRoute = 'packageOther/b/e/a/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/b/e/a/b/a.js';
define(
    'packageOther/b/e/a/b/a.js',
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

        var e = require('../../../../../c');
        require('../../../../../n/bh/a');
        (0, e.p)({
            p: {
                messageItem: [3, {}]
            },
            d: {},
            m: {
                Pt() {
                    var { messageItem: a } = this;
                    var t = (0, e.k)(a, 'info.data.button.clickAction.params') || {};
                    var { webKey: r, search: s } = t;
                    (0, e.O)({
                        url: r + '?' + s
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/b/e/a/b/a.js'
    }
);
require('./packageOther/b/e/a/b/a.js');
__wxRoute = 'packageOther/b/e/a/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/b/e/a/c/a.js';
define(
    'packageOther/b/e/a/c/a.js',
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

        var a = require('../../../../../c');
        var e = require('../../../../$/gb');
        require('../../../../../n/bh/a');
        var t = require('../../../../c');
        (0, a.p)({
            p: {
                messageItem: [
                    3,
                    {},
                    function (e) {
                        if (!(0, a.aE)(e)) {
                            var t = (0, a.k)(e, 'info.data.coupon.amount');
                            var i = (0, a.k)(e, 'info.data.coupon.threshold');
                            var o = a.N.price(t || 0, 100);
                            var c = false;
                            if (('' + o).length > 2) {
                                c = true;
                            }
                            (0, a.c5)(e, 'info.data.coupon.amount', o);
                            (0, a.c5)(e, 'info.data.coupon.threshold', a.N.price(i || 0, 100));
                            this.s({
                                fmtMessageItem: e,
                                isSmall: c
                            });
                        }
                    }
                ]
            },
            d: {
                EXCLUSIVE_COUPON_TYPE: e.E,
                fmtMessageItem: {},
                isSmall: false
            },
            m: {
                Pu() {
                    var { fmtMessageItem: e } = this;
                    var i = (0, a.k)(e, 'info.data.clickAction.params.webKey');
                    var o = (0, a.k)(e, 'info.data.clickAction.params.search');
                    var c = (0, a.k)(e, 'info.data.coupon.type');
                    (0, a.O)({
                        url: i + '?' + o
                    });
                    this.$click({
                        page_el_sn: t.T.FLOOR_CARD,
                        extParams: {
                            card_name: t.C.KTT_CS_SEND_EXCLUSIVE_COUPON_DETAIL_CARD,
                            coupon_type: c
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/b/e/a/c/a.js'
    }
);
require('./packageOther/b/e/a/c/a.js');
__wxRoute = 'packageOther/b/e/c';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/b/e/c.js';
define(
    'packageOther/b/e/c.js',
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
        var _ = require('../../c');
        require('../../../n/bh/a');
        var t = {
            TITLE: 'title',
            TEXT: 'text',
            SINGLE_GOODS_CARD: 'single_goods_card',
            SHORT_GOODS_CARD: 'short_goods_card',
            SINGLE_BUTTON: 'single_button',
            DESC_BUTTON: 'desc_button',
            DIVIDER: 'divider',
            FLOAT_LAYER_PICTURE: 'float_layer_picture',
            SINGLE_IMAGE: 'single_image'
        };
        var a = [
            'ktt_cs_invite_help_sell_card',
            'ktt_cs_batch_supply_group_card',
            'ktt_cs_supply_group_card',
            'ktt_cs_send_exclusive_coupon_card',
            'ktt_cs_remind_add_material',
            'ktt_cs_supply_invite_judge',
            'ktt_cs_invite_bind_new_card',
            'ktt_cs_business_help_sell_recall',
            'ktt_cs_help_sell_topic_activity_recall',
            'ktt_cs_local_life_customer_service',
            'ktt_cs_send_exclusive_coupon_detail_card',
            'ktt_cs_invitation_recommend_helpsell_card',
            'ktt_cs_share_activity_no_participant'
        ];
        var r = ['ktt_visitor_enter_conv_auto_send_order_card', 'ktt_visitor_click_recommend_group', 'ktt_visitor_enter_conv_auto_send_group_card'];
        var s = ['ktt_cs_will_lose_help_sell_recall'];
        (0, e.p)({
            b: [_.m],
            p: {
                messageItem: [3, {}],
                selfRole: [1, 0],
                isLeft: [2, false],
                showMessageItemOperator: [2, false],
                idx: [1, -1],
                bigCommanderUserNo: [0, '']
            },
            d: {
                CARD_METHOD_NAME: _.C,
                SINGLE_IMG_COMPRESS: {
                    DEFAULT: '?imageMogr2/thumbnail/!250x250r',
                    DOUBLE: '?imageMogr2/thumbnail/!400x400r'
                },
                MESSAGE_TYPE: _.M,
                msgCardTemplate: r.concat(a).concat(s),
                wholeWidthTemplate: r,
                arrowCardTemplate: a,
                widthArrowCardTemplate: s,
                DOUBLE_CLEAR_CARD_TEMPLATE: ['ktt_cs_will_lose_help_sell_recall'],
                FLOOR_TEMPLATE_TYPE: t
            },
            m: {
                goToActivity(t) {
                    var { linkUrl: a } = (0, e.g)(t);
                    this.$click({
                        page_el_sn: _.T.CLICK_GROUP_CARD
                    });
                    var { collectionActivityNo: r, displayType: s, activityNo: i, activity_no: l } = JSON.parse(a);
                    var {
                        selfRole: c,
                        messageItem: { templateName: n }
                    } = this;
                    var o = r || l || i;
                    if (o) {
                        (0, e.bK)(o, {
                            isSelf: c === _.b,
                            activityParams: (0, e.r)({
                                _x_rec_universal_src: 'ktt_cs_batch_supply_group_card' === n ? '45' : '47'
                            }),
                            displayType: s
                        });
                    }
                },
                goToOrder(t) {
                    this.$click({
                        page_el_sn: _.T.CLICK_ORDER_CARD
                    });
                    var { list: a } = (0, e.g)(t);
                    try {
                        var r = (0, e.k)(a[0], 'element.linkUrl') || '';
                        var s = JSON.parse(r);
                        var { selfRole: i } = this;
                        (0, e.O)({
                            url: i === _.b ? e.L.orderDetailB : e.L.orderDetail,
                            params: {
                                order_sn: s.parentOrderSn
                            }
                        });
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                },
                Po(t) {
                    this.$click({
                        page_el_sn: _.T.CLICK_SHARE_ORDER_CARD
                    });
                    var { list: a } = (0, e.g)(t);
                    try {
                        var r = ((0, e.k)(a[1], 'element.clickAction.params.search') || '').split('=')[1];
                        (0, e.O)({
                            url: e.L.publishShareOrder,
                            params: {
                                order_sn: r
                            }
                        });
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                        console.log('e', t);
                    }
                },
                Pp() {
                    var e;
                    var t;
                    this.$impr({
                        page_el_sn: _.T.CLICK_HELP_SALE_CARD,
                        extParams: {
                            template_name: null === (t = null === (e = this) || void 0 === e ? void 0 : e.messageItem) || void 0 === t ? void 0 : t.templateName
                        }
                    });
                },
                send(_) {
                    var { clickAction: t } = (0, e.g)(_);
                    var a = (0, e.k)(t, 'params.methodName') || '';
                    var r = (0, e.k)(t, 'params.methodParam') || '';
                    var s = {
                        methodName: a,
                        methodParam: r,
                        additionalParams: JSON.parse(r)
                    };
                    this.t('send', {
                        clickAction: s
                    });
                },
                Pq(_) {
                    var { templateItem: t } = (0, e.g)(_);
                    if ('short_goods_card' === (t = t || {}).template) {
                        var a = (0, e.k)(t, 'element.linkUrl');
                        if (a) {
                            this.goToActivity({
                                detail: {
                                    linkUrl: a
                                }
                            });
                        }
                    } else {
                        var r = (0, e.k)(t, 'element.clickAction.params.webKey');
                        var s = (0, e.k)(t, 'element.clickAction.params.search');
                        if (r && s) {
                            (0, e.O)({
                                url: r + '?' + s
                            });
                        }
                    }
                },
                Pr(a) {
                    var r;
                    var { templateList: s, templateName: i } = (0, e.g)(a);
                    var l = (null == s ? void 0 : s.filter((e) => e.template === t.SINGLE_IMAGE)) || [];
                    var c = ['ktt_cs_business_help_sell_recall', 'ktt_cs_help_sell_topic_activity_recall'].indexOf(i) > -1;
                    if (c) {
                        r = (0, e.bB)('?' + (0, e.k)(l, '0.element.clickAction.params.search')).transparent_plan_id;
                    }
                    if (l.length) {
                        var n = (0, e.k)(l[0], 'element.clickAction') || {};
                        if ('forward' === n.params.direction) {
                            var { webKey: o = e.L.index, search: p } = n.params || {};
                            var m = {};
                            if (o === e.L.activity) {
                                var d = 'ktt_cs_batch_supply_group_card' === i ? '45' : '47';
                                Object.assign(m, {
                                    _x_rec_universal_src: d
                                });
                            }
                            if (c) {
                                Object.assign(m, {
                                    _x_rec_chain_src: '47',
                                    _x_sub_chain_src: r
                                });
                            }
                            if ('ktt_cs_share_activity_no_participant' === i) {
                                Object.assign(m, {
                                    _x_rec_universal_src: '102'
                                });
                            }
                            (0, e.O)({
                                url: o + '?' + p,
                                params: m
                            });
                        }
                    }
                    if ('ktt_cs_invite_help_sell_card' === i || 'ktt_cs_supply_group_card' === i || 'ktt_cs_batch_supply_group_card' === i)
                        this.$click({
                            page_el_sn: _.T.CLICK_HELP_SALE_CARD,
                            extParams: {
                                template_name: i
                            }
                        });
                    else if ('ktt_cs_share_activity_no_participant' === i) {
                        this.$click({
                            page_el_sn: _.T.highPotentialUser
                        });
                    } else {
                        var h = {
                            card_name: i
                        };
                        if (c) {
                            h.plan_id = r;
                        }
                        this.$click({
                            page_el_sn: _.T.FLOOR_CARD,
                            extParams: h
                        });
                    }
                },
                onHoverCallImpr() {
                    this.$impr({
                        page_el_sn: _.T.CLICK_SHARE_ORDER_CARD
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/b/e/c.js'
    }
);
require('./packageOther/b/e/c.js');
__wxRoute = 'packageOther/b/f/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/b/f/a.js';
define(
    'packageOther/b/f/a.js',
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

        var t = require('../../../c');
        require('../../../n/bh/a');
        (0, t.p)({
            p: {
                chatTextLinkWhite: [3, {}],
                isLeft: [2, false],
                show: [
                    2,
                    false,
                    function (i) {
                        if (i) {
                            var { messageItem: { ts: e = '' } = {}, functionList: s, chatTextLinkWhite: a, isLeft: n } = this;
                            var h = [...s];
                            if (0 === (0, t.k)(this, 'messageItem.type')) {
                                var r = (0, t.k)(this, 'messageItem.content');
                                var d = (0, t.k)(a, 'white') || [];
                                if (
                                    r &&
                                    ((t, i) => {
                                        if (!i || 0 === i.length) {
                                            return false;
                                        }
                                        var e = t.match(/(https?:\/\/)?([\w-]+\.)+[a-zA-Z]{2,}/g) || [];
                                        return (
                                            0 !== e.length &&
                                            !((t, i) => {
                                                for (var e = 0; e < t.length; e++) {
                                                    for (var s = t[e], a = 0; a < i.length; a++) {
                                                        var n = i[a];
                                                        if (s.includes(n)) {
                                                            return true;
                                                        }
                                                    }
                                                }
                                            })(e, i)
                                        );
                                    })(r, d)
                                ) {
                                    var c = h.findIndex((t) => 'copy' === t.id);
                                    if (c > -1) {
                                        h.splice(c, 1);
                                    }
                                }
                            }
                            if (Date.now() / 1000 - e > 120 || n) {
                                var o = h.findIndex((t) => 'withdraw' === t.id);
                                if (o > -1) {
                                    h.splice(o, 1);
                                }
                            }
                            this.s({
                                functionList: h
                            });
                        }
                    }
                ],
                messageItem: [3, {}],
                noCopy: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            var { functionList: i } = this;
                            var e = i.findIndex((t) => 'copy' === t.id);
                            if (e > -1) {
                                i.splice(e, 1);
                                this.s({
                                    functionList: i
                                });
                            }
                        }
                    }
                ],
                idx: [1, -1]
            },
            d: {
                functionList: [
                    {
                        id: 'copy',
                        icon: (0, t.u)('wx/2fd4'),
                        name: '复制'
                    },
                    {
                        id: 'withdraw',
                        icon: (0, t.u)('wx/0040'),
                        name: '撤回'
                    }
                ]
            },
            m: {
                Pv(i) {
                    var { id: e } = (0, t.g)(i);
                    var { messageItem: s, idx: a } = this;
                    var { content: n } = s;
                    switch (e) {
                        case 'copy':
                            (0, t.P)({
                                data: n
                            });
                            this.t('handleLongpress', {
                                isShow: false
                            });
                            break;
                        case 'withdraw':
                            this.t('handleLongpress', {
                                isShow: false
                            });
                            t.w.hideKeyboard();
                            this.t('switchMsgWithdrawOperation', {
                                messageItem: s,
                                idx: a
                            });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/b/f/a.js'
    }
);
require('./packageOther/b/f/a.js');
