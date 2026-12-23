$gwx_XC_14 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_14 || [];
        function gz$gwx_XC_14_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1;
        }
        function gz$gwx_XC_14_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_14_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_14_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'aea bys external-class __'],
                    [[7], [3, 'customClass']],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'smallSize']],
                        [1, 'asc'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'btnSlot']],
                        [1, 'asd'],
                        [1, '']
                    ]
                ]);
                Z([3, 'handleTap']);
                Z([
                    a,
                    [3, 'ar1 '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '||'],
                                [[7], [3, 'inputValue']],
                                [[7], [3, 'focus']]
                            ],
                            [[7], [3, 'showCancel']]
                        ],
                        [1, 'lz'],
                        [1, 'ar9']
                    ],
                    z[0][3],
                    [
                        [2, '?:'],
                        [[7], [3, 'showBorder']],
                        [1, 'ar8'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'backStyle']]);
                Z([[7], [3, 'inputValue']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'inputValue']],
                    [[7], [3, 'focus']]
                ]);
                Z([[7], [3, 'btnSlot']]);
                Z([[7], [3, 'showCancel']]);
                Z([[7], [3, 'focus']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_2);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_2;
        }
        function gz$gwx_XC_14_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_14_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_14_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'tc']);
                Z([[6], [[7], [3, 'msgboxChatInfo']], [3, 'hasLeaderConversation']]);
                Z([3, 'nh']);
                Z([3, 'item']);
                Z([[6], [[7], [3, 'options']], [1, 0]]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'msgboxChatInfo']], [3, 'csUnreadCount']],
                        [1, 999]
                    ],
                    [1, '999+'],
                    [[6], [[7], [3, 'msgboxChatInfo']], [3, 'csUnreadCount']]
                ]);
                Z([[6], [[7], [3, 'msgboxChatInfo']], [3, 'hasMemberConversation']]);
                Z(z[2]);
                Z(z[3]);
                Z([[6], [[7], [3, 'options']], [1, 1]]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'msgboxChatInfo']], [3, 'visitorUnreadCount']],
                        [1, 999]
                    ],
                    [1, '999+'],
                    [[6], [[7], [3, 'msgboxChatInfo']], [3, 'visitorUnreadCount']]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'msgboxChatInfo']], [3, 'hasLeaderConversation']],
                    [[6], [[7], [3, 'msgboxChatInfo']], [3, 'hasMemberConversation']]
                ]);
                Z(z[2]);
                Z(z[3]);
                Z([[6], [[7], [3, 'options']], [1, 2]]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'msgboxChatInfo']], [3, 'innerNoticeUnreadCount']],
                        [1, 999]
                    ],
                    [1, '999+'],
                    [[6], [[7], [3, 'msgboxChatInfo']], [3, 'innerNoticeUnreadCount']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '>'],
                            [[7], [3, 'tabCount']],
                            [1, 1]
                        ],
                        [[7], [3, 'showSystemTip']]
                    ],
                    [[7], [3, 'hasHotCake']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_3);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_3;
        }
        function gz$gwx_XC_14_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_14_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_14_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'conversation']], [3, 'message']],
                        [[6], [[7], [3, 'conversation']], [3, 'convInfo']]
                    ],
                    [[6], [[6], [[7], [3, 'conversation']], [3, 'convInfo']], [3, 'name']]
                ]);
                Z([3, 'Ln']);
                Z([
                    a,
                    [3, 'ewy '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'idx']],
                            [1, 0]
                        ],
                        [1, 'ctp'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'conversation']], [3, 'isCollected']],
                        [1, 'htg'],
                        [1, '']
                    ]
                ]);
                Z([3, 'e9']);
                Z([3, 'h']);
                Z([3, 'width:100%;height:100%;']);
                Z([[6], [[6], [[7], [3, 'conversation']], [3, 'convInfo']], [3, 'avatar']]);
                Z([
                    [2, '&&'],
                    [[12], [[6], [[7], [3, 'tools']], [3, 'noDisturbUser']], [[5], [[5], [[6], [[7], [3, 'conversation']], [3, 'convUid']]], [[7], [3, 'noDisturbUserList']]]],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'convInfo']], [3, 'unreadCount']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'e5b']);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'conversation']], [3, 'convInfo']], [3, 'unreadCount']],
                    [1, 0]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'convInfo']], [3, 'unreadCount']],
                        [1, 99]
                    ],
                    [1, '99+'],
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'convInfo']], [3, 'unreadCount']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'nl']);
                Z([a, [3, 'fn6 custom-chat-detail '], z[2][2]]);
                Z([3, 'ew2']);
                Z([[7], [3, 'userTags']]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'SCENE_TAG_MAP']], [[6], [[7], [3, 'item']], [3, 'scene']]], [3, 'showRole']],
                    [[7], [3, 'role']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'icon_url']]);
                Z([3, 'c56']);
                Z(z[16]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'type']],
                        [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'TEXT']]
                    ],
                    [[12], [[6], [[7], [3, 'tools']], [3, 'isVideo']], [[5], [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'content']]]]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'type']],
                        [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'TEXT']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'type']],
                        [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'RICH_TEXT']]
                    ]
                ]);
                Z([3, 'cl_']);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'templateName']],
                    [1, 'ktt_auto_reply_card']
                ]);
                Z([3, 'a4t']);
                Z([[7], [3, 'keyword']]);
                Z([[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'content']]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'type']],
                    [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'IMAGE']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'type']],
                        [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'CARD']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'content']],
                        [1, '团详卡片']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'type']],
                        [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'CARD']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'content']],
                        [1, '订单卡片']
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '==='],
                            [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'type']],
                            [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'FLOOR_CARD']]
                        ],
                        [
                            [2, '==='],
                            [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'type']],
                            [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'CARD']]
                        ]
                    ],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'type']],
                        [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'LEGO']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'type']],
                        [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'WITHDRAW_MSG']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'type']],
                        [1, 1002]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'type']],
                    [[6], [[7], [3, 'MESSAGE_TYPE']], [3, 'ENTERPRISE_WECHAT']]
                ]);
                Z([3, 'k4']);
                Z([[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'time']]);
                Z([[12], [[6], [[7], [3, 'tools']], [3, 'noDisturbUser']], [[5], [[5], [[6], [[7], [3, 'conversation']], [3, 'convUid']]], [[7], [3, 'noDisturbUserList']]]]);
                Z([3, 'fn8']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/b555.png.slim.png']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_4);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_4;
        }
        function gz$gwx_XC_14_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_14_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_14_5 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'htj weui-movable-view '],
                    [
                        [2, '?:'],
                        [[7], [3, 'icon']],
                        [1, 'hto'],
                        [1, '']
                    ]
                ]);
                Z([3, 'width: 100%; height: 100%']);
                Z([[6], [[7], [3, 'handler']], [3, 'touchend']]);
                Z([[6], [[7], [3, 'handler']], [3, 'touchmove']]);
                Z([[6], [[7], [3, 'handler']], [3, 'touchstart']]);
                Z([[6], [[7], [3, 'handler']], [3, 'transitionEnd']]);
                Z([[6], [[7], [3, 'handler']], [3, 'convIdChange']]);
                Z([[6], [[7], [3, 'handler']], [3, 'disableChange']]);
                Z([[6], [[7], [3, 'handler']], [3, 'durationChange']]);
                Z([[6], [[7], [3, 'handler']], [3, 'sizeReady']]);
                Z([[6], [[7], [3, 'handler']], [3, 'rebounceChange']]);
                Z([[6], [[7], [3, 'handler']], [3, 'restoreChange']]);
                Z([[6], [[7], [3, 'handler']], [3, 'showChange']]);
                Z([3, 'htk left']);
                Z([[7], [3, 'convId']]);
                Z([[7], [3, 'disable']]);
                Z([[7], [3, 'duration']]);
                Z([[7], [3, 'size']]);
                Z([[7], [3, 'rebounce']]);
                Z([[7], [3, 'restore']]);
                Z([[7], [3, 'show']]);
                Z([3, 'width: 100%']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'buttons']],
                    [[6], [[7], [3, 'buttons']], [3, 'length']]
                ]);
                Z([[7], [3, 'buttons']]);
                Z([3, 'index']);
                Z([[6], [[7], [3, 'handler']], [3, 'hideButton']]);
                Z([a, [3, '__'], [[6], [[7], [3, 'item']], [3, 'extClass']]]);
                Z([[6], [[7], [3, 'item']], [3, 'data']]);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'icon']]
                ]);
                Z([3, '']);
                Z([3, 'htp']);
                Z([[6], [[7], [3, 'item']], [3, 'src']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_5);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_5;
        }
        function gz$gwx_XC_14_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_14_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_14_6 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_6);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_6;
        }
        function gz$gwx_XC_14_7() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_14_7) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_7;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_14_7 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'currentRoleType']],
                    [1, 'isB']
                ]);
                Z([[6], [[7], [3, 'ACTION_PROP']], [3, 'CHAT_CENTER']]);
                Z([[6], [[7], [3, 'userInfo']], [3, 'userNo']]);
                Z([3, 'closeRolesEditorSheet']);
                Z([3, 'onTabChange']);
                Z([3, 'closeSystemTips']);
                Z([[7], [3, 'currentRoleType']]);
                Z([[7], [3, 'hasHotCake']]);
                Z([[7], [3, 'isSelf']]);
                Z([[7], [3, 'msgboxChatInfo']]);
                Z([[7], [3, 'roleOptions']]);
                Z([[7], [3, 'showChatSettingTips']]);
                Z([[6], [[6], [[7], [3, 'freqShowStore']], [3, 'systemMsgTips']], [3, 'show']]);
                Z([
                    [2, '!=='],
                    [[7], [3, 'currentRoleType']],
                    [1, 'isS']
                ]);
                Z([3, 'e4t']);
                Z([
                    [2, '==='],
                    [[7], [3, 'currentRoleType']],
                    [1, 'isB']
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'currentRoleType']],
                    [1, 'isC']
                ]);
                Z([3, 'background:rgba(0, 0, 0, 0.03)!important']);
                Z([3, 'handleSearch']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'currentRoleType']],
                            [1, 'isB']
                        ],
                        [1, 'search-wrap-optons'],
                        [1, 'byr']
                    ],
                    [3, ' ']
                ]);
                Z([3, '搜索快团团昵称/微信昵称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'currentRoleType']],
                        [1, 'isB']
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'transferMode']],
                        [[6], [[7], [3, 'TRANSFER_MODE']], [3, 'HANDLE']]
                    ]
                ]);
                Z([3, 'gZ']);
                Z([3, 'cy0']);
                Z([3, 'e4v']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/d941']]]);
                Z([[6], [[6], [[7], [3, 'freqShowStore']], [3, 'showChatTransferTips']], [3, 'show']]);
                Z(z[16]);
                Z([3, 'goToSetting']);
                Z(z[26]);
                Z([3, 'e4w']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/6dc7']]]);
                Z([
                    [2, '||'],
                    [
                        [2, '&&'],
                        [[6], [[6], [[7], [3, 'freqShowStore']], [3, 'showChatSettingTips']], [3, 'show']],
                        [
                            [2, '==='],
                            [[7], [3, 'transferMode']],
                            [[6], [[7], [3, 'TRANSFER_MODE']], [3, 'HANDLE']]
                        ]
                    ],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'transferMode']],
                            [[6], [[7], [3, 'TRANSFER_MODE']], [3, 'AUTO']]
                        ],
                        [[6], [[6], [[7], [3, 'freqShowStore']], [3, 'showChatTransferTips']], [3, 'show']]
                    ]
                ]);
                Z(z[17]);
                Z([3, 'idx']);
                Z([3, 'conversation']);
                Z([[7], [3, 'cSystemConv']]);
                Z([3, 'ts']);
                Z([3, 'K_']);
                Z([3, 'e5a']);
                Z([[7], [3, 'conversation']]);
                Z([3, 'e9']);
                Z([3, 'h']);
                Z([3, 'width:100%;height:100%;']);
                Z([[6], [[6], [[7], [3, 'conversation']], [3, 'convInfo']], [3, 'avatar']]);
                Z([
                    [2, '&&'],
                    [
                        [12],
                        [[6], [[7], [3, 'tools']], [3, 'noDisturbUser']],
                        [[5], [[5], [[6], [[7], [3, 'conversation']], [3, 'convUid']]], [[7], [3, 'cNoDisturbInnerNoticeList']]]
                    ],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'convInfo']], [3, 'unreadCount']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'e5b']);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'conversation']], [3, 'convInfo']], [3, 'unreadCount']],
                    [1, 0]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'convInfo']], [3, 'unreadCount']],
                        [1, 99]
                    ],
                    [1, '99+'],
                    [
                        [2, '||'],
                        [[6], [[6], [[7], [3, 'conversation']], [3, 'convInfo']], [3, 'unreadCount']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'nl']);
                Z(z[16]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showSubscribeBar']],
                    [
                        [2, '!'],
                        [[7], [3, 'alwayRejectSubscribeMessage']]
                    ]
                ]);
                Z([3, 'eyp']);
                Z([[6], [[7], [3, 'tracking']], [3, 'SUBSCRIBE_GUIDE_BAR']]);
                Z([3, 'Lj']);
                Z([3, 'bq']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/e041.png.slim.png']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, 'loadMoreGroup'],
                    [1, 'Ld']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [[7], [3, 'hasMoreLeaderGroup']],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'isB']],
                            [
                                [2, '==='],
                                [[7], [3, 'selectedChatStatus']],
                                [1, 'unread']
                            ]
                        ],
                        [[7], [3, 'unreadHasMore']],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([[7], [3, 'isLoadingLeaderGroup']]);
                Z([3, '']);
                Z([1, 200]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'manualTransferring']],
                        [
                            [2, '!'],
                            [
                                [2, '||'],
                                [
                                    [2, '||'],
                                    [
                                        [2, '&&'],
                                        [
                                            [2, '&&'],
                                            [
                                                [2, '==='],
                                                [[7], [3, 'currentRoleType']],
                                                [1, 'isS']
                                            ],
                                            [[7], [3, 'systemConv']]
                                        ],
                                        [
                                            [2, '==='],
                                            [[6], [[7], [3, 'systemConv']], [3, 'length']],
                                            [1, 0]
                                        ]
                                    ],
                                    [
                                        [2, '&&'],
                                        [
                                            [2, '!=='],
                                            [[7], [3, 'currentRoleType']],
                                            [1, 'isS']
                                        ],
                                        [[7], [3, 'noConversations']]
                                    ]
                                ],
                                [
                                    [2, '&&'],
                                    [
                                        [2, '&&'],
                                        [
                                            [2, '!'],
                                            [[7], [3, 'hasUnreadList']]
                                        ],
                                        [
                                            [2, '==='],
                                            [[7], [3, 'selectedChatStatus']],
                                            [1, 'unread']
                                        ]
                                    ],
                                    [
                                        [2, '=='],
                                        [[7], [3, 'currentRoleType']],
                                        [1, 'isB']
                                    ]
                                ]
                            ]
                        ]
                    ],
                    [1, 'padding-bottom:208rpx;padding-bottom:calc(208rpx + constant(safe-area-inset-bottom));padding-bottom:calc(208rpx + env(safe-area-inset-bottom));'],
                    [1, '']
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'currentRoleType']],
                    [1, 'isS']
                ]);
                Z(z[37]);
                Z(z[38]);
                Z([[7], [3, 'systemConv']]);
                Z(z[40]);
                Z([3, 'system-list-item']);
                Z([3, 'position: relative;']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'conversation']], [3, 'accountId']],
                    [1, 'ktt_group_chat']
                ]);
                Z([[6], [[7], [3, 'tracking']], [3, 'VIRTUAL_GROUP']]);
                Z([3, 'position:absolute;width:100%;']);
                Z(z[41]);
                Z(z[43]);
                Z([[7], [3, 'idx']]);
                Z([[7], [3, 'noDisturbInnerNoticeList']]);
                Z([3, 'ahz']);
                Z(z[16]);
                Z(z[37]);
                Z(z[38]);
                Z([[7], [3, 'conversations']]);
                Z(z[40]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'conversation']], [3, 'isCollected']],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'selectedChatStatus']],
                                [1, 'all']
                            ],
                            [[6], [[7], [3, 'conversation']], [3, 'isUnreadListItem']]
                        ]
                    ],
                    [
                        [12],
                        [[6], [[7], [3, 'tools']], [3, 'showCurrentRoleConv']],
                        [[5], [[5], [[7], [3, 'currentRoleType']]], [[6], [[7], [3, 'conversation']], [3, 'convUserType']]]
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
                                                        [
                                                            [9],
                                                            [
                                                                [9],
                                                                [[9], [[8], 'conversation', [[7], [3, 'conversation']]], [[8], 'slideButtons', [[7], [3, 'slideButtons']]]],
                                                                [[8], 'idx', [[7], [3, 'idx']]]
                                                            ],
                                                            [[8], 'currentRoleType', [[7], [3, 'currentRoleType']]]
                                                        ],
                                                        [[8], 'conversations', [[7], [3, 'conversations']]]
                                                    ],
                                                    [[8], 'searchValue', [[7], [3, 'searchValue']]]
                                                ],
                                                [[8], 'isB', [[7], [3, 'isB']]]
                                            ],
                                            [[8], 'noDisturbUserNoListB', [[7], [3, 'noDisturbUserNoListB']]]
                                        ],
                                        [[8], 'noDisturbUserNoListC', [[7], [3, 'noDisturbUserNoListC']]]
                                    ],
                                    [[8], 'dataConversationType', [1, 'collectConversations']]
                                ],
                                [[8], 'manualTransferring', [[7], [3, 'manualTransferring']]]
                            ],
                            [[8], 'transferChatSelected', [[7], [3, 'transferChatSelected']]]
                        ],
                        [[8], 'selectedChatStatus', [[7], [3, 'selectedChatStatus']]]
                    ],
                    [[8], 'userTagsMap', [[7], [3, 'userTagsMap']]]
                ]);
                Z([3, 'mobilizable']);
                Z(z[17]);
                Z([3, 'forwardOfficialCustomer']);
                Z(z[71]);
                Z([3, 'position: relative']);
                Z([3, 'e5d']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/21cf.png.slim.png']);
                Z(z[37]);
                Z(z[38]);
                Z(z[84]);
                Z(z[40]);
                Z([
                    [2, '&&'],
                    [
                        [12],
                        [[6], [[7], [3, 'tools']], [3, 'calcListShowStatus']],
                        [[5], [[5], [[5], [[7], [3, 'conversation']]], [[7], [3, 'selectedChatStatus']]], [[7], [3, 'isB']]]
                    ],
                    [
                        [12],
                        [[6], [[7], [3, 'tools']], [3, 'showCurrentRoleConv']],
                        [
                            [5],
                            [[5], [[7], [3, 'currentRoleType']]],
                            [
                                [2, '||'],
                                [[6], [[7], [3, 'conversation']], [3, 'convUserType']],
                                [[6], [[6], [[7], [3, 'conversation']], [3, 'message']], [3, 'convUserType']]
                            ]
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
                                                        [
                                                            [9],
                                                            [
                                                                [9],
                                                                [[9], [[8], 'slideButtons', [[7], [3, 'slideButtons']]], [[8], 'conversation', [[7], [3, 'conversation']]]],
                                                                [[8], 'conversations', [[7], [3, 'conversations']]]
                                                            ],
                                                            [[8], 'idx', [[7], [3, 'idx']]]
                                                        ],
                                                        [[8], 'currentRoleType', [[7], [3, 'currentRoleType']]]
                                                    ],
                                                    [[8], 'searchValue', [[7], [3, 'searchValue']]]
                                                ],
                                                [[8], 'isB', [[7], [3, 'isB']]]
                                            ],
                                            [[8], 'noDisturbUserNoListB', [[7], [3, 'noDisturbUserNoListB']]]
                                        ],
                                        [[8], 'noDisturbUserNoListC', [[7], [3, 'noDisturbUserNoListC']]]
                                    ],
                                    [[8], 'dataConversationType', [1, 'conversations']]
                                ],
                                [[8], 'manualTransferring', [[7], [3, 'manualTransferring']]]
                            ],
                            [[8], 'transferChatSelected', [[7], [3, 'transferChatSelected']]]
                        ],
                        [[8], 'selectedChatStatus', [[7], [3, 'selectedChatStatus']]]
                    ],
                    [[8], 'userTagsMap', [[7], [3, 'userTagsMap']]]
                ]);
                Z(z[88]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '&&'],
                            [
                                [2, '&&'],
                                [
                                    [2, '==='],
                                    [[7], [3, 'currentRoleType']],
                                    [1, 'isS']
                                ],
                                [[7], [3, 'systemConv']]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'systemConv']], [3, 'length']],
                                [1, 0]
                            ]
                        ],
                        [
                            [2, '&&'],
                            [
                                [2, '!=='],
                                [[7], [3, 'currentRoleType']],
                                [1, 'isS']
                            ],
                            [[7], [3, 'noConversations']]
                        ]
                    ],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '!'],
                                [[7], [3, 'hasUnreadList']]
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'selectedChatStatus']],
                                [1, 'unread']
                            ]
                        ],
                        [
                            [2, '=='],
                            [[7], [3, 'currentRoleType']],
                            [1, 'isB']
                        ]
                    ]
                ]);
                Z([[7], [3, 'initLoadFinish']]);
                Z([3, '暂无消息']);
                Z([3, 'message']);
                Z([[7], [3, 'loadingStatus']]);
                Z(z[25]);
                Z([3, 'showTransferChatPanel']);
                Z([[7], [3, 'manualTransferring']]);
                Z([[7], [3, 'transferChatSelected']]);
                Z([[7], [3, 'transferSize']]);
                Z([[7], [3, 'showScrollToTop']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '=='],
                                [[7], [3, 'currentRoleType']],
                                [1, 'isC']
                            ],
                            [[6], [[7], [3, 'msgboxChatInfo']], [3, 'hasMemberConversation']]
                        ],
                        [[6], [[7], [3, 'hotFeedsListData']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoadingLeaderGroup']]
                    ]
                ]);
                Z([3, 'e45']);
                Z([3, '9483694']);
                Z([3, 'bs']);
                Z([[7], [3, 'hotFeedsHasMore']]);
                Z([[7], [3, 'hotFeedsLoading']]);
                Z([3, '没有更多了']);
                Z(z[64]);
                Z([[7], [3, 'hotFeedsListData']]);
                Z([3, 'activityNo']);
                Z([3, 'navToGroupByEvent']);
                Z([3, 'bt']);
                Z([3, 'ci']);
                Z([3, 'hotFeedsListData']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 0]
                    ],
                    [1, 'e48'],
                    [1, '']
                ]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'hotTrackingInfo']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '=='],
                                [[7], [3, 'currentRoleType']],
                                [1, 'isB']
                            ],
                            [[6], [[7], [3, 'msgboxChatInfo']], [3, 'hasLeaderConversation']]
                        ],
                        [[6], [[7], [3, 'hotFeedsListBData']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoadingLeaderGroup']]
                    ]
                ]);
                Z([3, 'gO']);
                Z([[7], [3, 'hotFeedsBHasMore']]);
                Z([[7], [3, 'hotFeedsBLoading']]);
                Z(z[119]);
                Z(z[64]);
                Z([[7], [3, 'hotFeedsListBData']]);
                Z(z[122]);
                Z(z[123]);
                Z(z[124]);
                Z(z[125]);
                Z([3, 'hotFeedsListBData']);
                Z(z[127]);
                Z(z[128]);
                Z(z[129]);
                Z([3, '200012']);
                Z(z[130]);
                Z([3, 'bu']);
                Z([[7], [3, 'hotShareParams']]);
                Z([[7], [3, 'hotShowShare']]);
                Z([[6], [[7], [3, 'hotShareParams']], [3, 'shareScene']]);
                Z(z[88]);
                Z([3, 'KW']);
                Z([3, 'gS']);
                Z([3, 'gR']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isB']],
                    [[12], [[6], [[7], [3, 'tools']], [3, 'slideButtonsB']], [[5], [[7], [3, 'conversation']]]],
                    [[12], [[6], [[7], [3, 'tools']], [3, 'slideButtonsC']], [[5]]]
                ]);
                Z([[6], [[7], [3, 'conversation']], [3, 'convId']]);
                Z(z[157]);
                Z([[7], [3, 'dataConversationType']]);
                Z(z[78]);
                Z(z[109]);
                Z(z[64]);
                Z(z[109]);
                Z([[6], [[7], [3, 'conversation']], [3, 'show']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'manualTransferring']],
                        [
                            [2, '!=='],
                            [[7], [3, 'dataConversationType']],
                            [1, 'collectConversations']
                        ]
                    ],
                    [1, 'gY'],
                    [1, '']
                ]);
                Z([
                    a,
                    [3, 'e4p '],
                    [
                        [2, '?:'],
                        [[7], [3, 'manualTransferring']],
                        [1, 'e4q'],
                        [1, '']
                    ]
                ]);
                Z(z[157]);
                Z(z[159]);
                Z(z[78]);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'manualTransferring']],
                        [
                            [2, '==='],
                            [[7], [3, 'dataConversationType']],
                            [1, 'collectConversations']
                        ]
                    ],
                    [1, 'background-color: #f5f5f5;'],
                    [1, '']
                ]);
                Z(z[109]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'manualTransferring']],
                    [1, ''],
                    [1, 'K_']
                ]);
                Z(z[43]);
                Z([3, 'e4r']);
                Z(z[78]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isB']],
                    [[7], [3, 'noDisturbUserNoListB']],
                    [[7], [3, 'noDisturbUserNoListC']]
                ]);
                Z(z[7]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'manualTransferring']],
                    [1, 'flex:1;'],
                    [1, '']
                ]);
                Z([[6], [[7], [3, 'userTagsMap']], [[6], [[7], [3, 'conversation']], [3, 'convUid']]]);
                Z(z[108]);
                Z([3, 'transferChatSuccess']);
                Z([[7], [3, 'hadSelectConvIdList']]);
                Z([[7], [3, 'showTransferChatPanel']]);
                Z(z[110]);
                Z([3, '_wxModal']);
                Z([3, 'tf']);
                Z([3, 'updateLockSubStatus']);
                Z([3, 'handleSubscribeInfo']);
                Z(z[187]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/af4b']]]);
                Z([3, 'subscribeGuide']);
                Z([3, 'chat_center_no_reply']);
                Z([3, 'chatCenter']);
                Z([[7], [3, 'triggerSubscribe']]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/1148.gif']]]);
                Z(z[63]);
                Z([[7], [3, 'repeatSubcribeShow']]);
                Z([3, 'closeRepeatSubscribe']);
                Z([3, 'triggerSubscribe']);
                Z([[7], [3, 'subscribeTimes']]);
                Z([[7], [3, 'totalSubscribeTimes']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_7);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_7;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_14 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_14 = true;
        var x = [
            './e/b4/g/a.wxml',
            './e/dq/a.wxml',
            './packageMain/pages/chatCenter/a/a.wxml',
            './packageMain/pages/chatCenter/c/a.wxml',
            './packageMain/pages/chatCenter/f/a.wxml',
            './packageMain/pages/chatCenter/h/a.wxml',
            './packageMain/pages/chatCenter/index.wxml',
            '../../../e/db/a.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_14_1();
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
            var z = gz$gwx_XC_14_2();
            var lS1B = _n('v');
            _rz(z, lS1B, 'class', 0, e, s, gg);
            var tU1B = _mz(z, 'v', ['bindtap', 1, 'class', 1, 'style', 2], [], e, s, gg);
            var eV1B = _v();
            _(tU1B, eV1B);
            if (_oz(z, 4, e, s, gg)) {
                eV1B.wxVkey = 1;
            }
            var bW1B = _v();
            _(tU1B, bW1B);
            if (_oz(z, 5, e, s, gg)) {
                bW1B.wxVkey = 1;
            } else if (_oz(z, 6, e, s, gg)) {
                bW1B.wxVkey = 2;
                var oX1B = _n('slot');
                _(bW1B, oX1B);
            } else if (_oz(z, 7, e, s, gg)) {
                bW1B.wxVkey = 3;
            }
            eV1B.wxXCkey = 1;
            bW1B.wxXCkey = 1;
            _(lS1B, tU1B);
            var aT1B = _v();
            _(lS1B, aT1B);
            if (_oz(z, 8, e, s, gg)) {
                aT1B.wxVkey = 1;
            }
            aT1B.wxXCkey = 1;
            _(r, lS1B);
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
            var z = gz$gwx_XC_14_3();
            var oZ1B = _n('v');
            _rz(z, oZ1B, 'class', 0, e, s, gg);
            var f11B = _v();
            _(oZ1B, f11B);
            if (_oz(z, 1, e, s, gg)) {
                f11B.wxVkey = 1;
                var o41B = _mz(z, 'v', ['bind:tap', 2, 'class', 1, 'data-item', 2], [], e, s, gg);
                var c51B = _mz(z, 'b4', ['pureText', -1, 'content', 5], [], e, s, gg);
                _(o41B, c51B);
                _(f11B, o41B);
            }
            var c21B = _v();
            _(oZ1B, c21B);
            if (_oz(z, 6, e, s, gg)) {
                c21B.wxVkey = 1;
                var o61B = _mz(z, 'v', ['bind:tap', 7, 'class', 1, 'data-item', 2], [], e, s, gg);
                var l71B = _mz(z, 'b4', ['pureText', -1, 'content', 10], [], e, s, gg);
                _(o61B, l71B);
                _(c21B, o61B);
            }
            var h31B = _v();
            _(oZ1B, h31B);
            if (_oz(z, 11, e, s, gg)) {
                h31B.wxVkey = 1;
                var a81B = _mz(z, 'v', ['bind:tap', 12, 'class', 1, 'data-item', 2], [], e, s, gg);
                var e01B = _mz(z, 'b4', ['pureText', -1, 'content', 15], [], e, s, gg);
                _(a81B, e01B);
                var t91B = _v();
                _(a81B, t91B);
                if (_oz(z, 16, e, s, gg)) {
                    t91B.wxVkey = 1;
                }
                t91B.wxXCkey = 1;
                _(h31B, a81B);
            }
            f11B.wxXCkey = 1;
            f11B.wxXCkey = 3;
            c21B.wxXCkey = 1;
            c21B.wxXCkey = 3;
            h31B.wxXCkey = 1;
            h31B.wxXCkey = 3;
            _(r, oZ1B);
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
            var z = gz$gwx_XC_14_4();
            var oB2B = _v();
            _(r, oB2B);
            if (_oz(z, 0, e, s, gg)) {
                oB2B.wxVkey = 1;
                var xC2B = _mz(z, 'v', ['bind:tap', 1, 'class', 1], [], e, s, gg);
                var oD2B = _n('v');
                _rz(z, oD2B, 'class', 3, e, s, gg);
                var cF2B = _n('j');
                _rz(z, cF2B, 'externalClass', 4, e, s, gg);
                var hG2B = _mz(z, 'g', ['lazyLoad', -1, 'externalStyle', 5, 'src', 1], [], e, s, gg);
                _(cF2B, hG2B);
                _(oD2B, cF2B);
                var fE2B = _v();
                _(oD2B, fE2B);
                if (_oz(z, 7, e, s, gg)) {
                    fE2B.wxVkey = 1;
                    var oH2B = _mz(z, 'b4', ['dot', -1, 'externalClass', 8], [], e, s, gg);
                    _(fE2B, oH2B);
                } else if (_oz(z, 9, e, s, gg)) {
                    fE2B.wxVkey = 2;
                    var cI2B = _mz(z, 'b4', ['content', 10, 'externalClass', 1], [], e, s, gg);
                    _(fE2B, cI2B);
                }
                fE2B.wxXCkey = 1;
                fE2B.wxXCkey = 3;
                fE2B.wxXCkey = 3;
                _(xC2B, oD2B);
                var oJ2B = _n('v');
                _rz(z, oJ2B, 'class', 12, e, s, gg);
                var lK2B = _n('v');
                _rz(z, lK2B, 'class', 13, e, s, gg);
                var tM2B = _v();
                _(lK2B, tM2B);
                var eN2B = function (oP2B, bO2B, xQ2B, gg) {
                    var fS2B = _v();
                    _(xQ2B, fS2B);
                    if (_oz(z, 15, oP2B, bO2B, gg)) {
                        fS2B.wxVkey = 1;
                        var cT2B = _v();
                        _(fS2B, cT2B);
                        if (_oz(z, 16, oP2B, bO2B, gg)) {
                            cT2B.wxVkey = 1;
                            var hU2B = _mz(z, 'g', ['externalClass', 17, 'src', 1], [], oP2B, bO2B, gg);
                            _(cT2B, hU2B);
                        }
                        cT2B.wxXCkey = 1;
                        cT2B.wxXCkey = 3;
                    }
                    fS2B.wxXCkey = 1;
                    fS2B.wxXCkey = 3;
                    return xQ2B;
                };
                tM2B.wxXCkey = 4;
                _2z(z, 14, eN2B, e, s, gg, tM2B, 'item', 'index', '');
                var aL2B = _v();
                _(lK2B, aL2B);
                if (_oz(z, 19, e, s, gg)) {
                    aL2B.wxVkey = 1;
                } else if (_oz(z, 20, e, s, gg)) {
                    aL2B.wxVkey = 2;
                    var oV2B = _n('v');
                    _rz(z, oV2B, 'class', 21, e, s, gg);
                    var cW2B = _v();
                    _(oV2B, cW2B);
                    if (_oz(z, 22, e, s, gg)) {
                        cW2B.wxVkey = 1;
                    } else {
                        cW2B.wxVkey = 2;
                        var oX2B = _mz(z, 'wt', ['exClsHighlight', 23, 'keyword', 1, 'text', 2], [], e, s, gg);
                        _(cW2B, oX2B);
                    }
                    cW2B.wxXCkey = 1;
                    cW2B.wxXCkey = 3;
                    _(aL2B, oV2B);
                } else if (_oz(z, 26, e, s, gg)) {
                    aL2B.wxVkey = 3;
                } else if (_oz(z, 27, e, s, gg)) {
                    aL2B.wxVkey = 4;
                } else if (_oz(z, 28, e, s, gg)) {
                    aL2B.wxVkey = 5;
                } else if (_oz(z, 29, e, s, gg)) {
                    aL2B.wxVkey = 6;
                } else if (_oz(z, 30, e, s, gg)) {
                    aL2B.wxVkey = 7;
                } else if (_oz(z, 31, e, s, gg)) {
                    aL2B.wxVkey = 8;
                } else {
                    aL2B.wxVkey = 9;
                }
                aL2B.wxXCkey = 1;
                aL2B.wxXCkey = 3;
                _(oJ2B, lK2B);
                var lY2B = _n('v');
                _rz(z, lY2B, 'class', 32, e, s, gg);
                var aZ2B = _v();
                _(lY2B, aZ2B);
                if (_oz(z, 33, e, s, gg)) {
                    aZ2B.wxVkey = 1;
                }
                var t12B = _v();
                _(lY2B, t12B);
                if (_oz(z, 34, e, s, gg)) {
                    t12B.wxVkey = 1;
                    var e22B = _mz(z, 'g', ['externalClass', 35, 'src', 1], [], e, s, gg);
                    _(t12B, e22B);
                }
                aZ2B.wxXCkey = 1;
                t12B.wxXCkey = 1;
                t12B.wxXCkey = 3;
                _(oJ2B, lY2B);
                _(xC2B, oJ2B);
                _(oB2B, xC2B);
            }
            oB2B.wxXCkey = 1;
            oB2B.wxXCkey = 3;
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
            var z = gz$gwx_XC_14_5();
            var o42B = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var o62B = _mz(
                z,
                'v',
                [
                    'bindtouchend',
                    2,
                    'bindtouchmove',
                    1,
                    'bindtouchstart',
                    2,
                    'bindtransitionend',
                    3,
                    'change:convId',
                    4,
                    'change:disable',
                    5,
                    'change:duration',
                    6,
                    'change:prop',
                    7,
                    'change:rebounce',
                    8,
                    'change:restore',
                    9,
                    'change:show',
                    10,
                    'class',
                    11,
                    'convId',
                    12,
                    'disable',
                    13,
                    'duration',
                    14,
                    'prop',
                    15,
                    'rebounce',
                    16,
                    'restore',
                    17,
                    'show',
                    18,
                    'style',
                    19
                ],
                [],
                e,
                s,
                gg
            );
            var f72B = _n('slot');
            _(o62B, f72B);
            _(o42B, o62B);
            var x52B = _v();
            _(o42B, x52B);
            if (_oz(z, 22, e, s, gg)) {
                x52B.wxVkey = 1;
                var c82B = _v();
                _(x52B, c82B);
                var h92B = function (cA3B, o02B, oB3B, gg) {
                    var aD3B = _mz(z, 'v', ['bindtap', 25, 'class', 1, 'data-data', 2, 'data-index', 3], [], cA3B, o02B, gg);
                    var tE3B = _v();
                    _(aD3B, tE3B);
                    if (_oz(z, 29, cA3B, o02B, gg)) {
                        tE3B.wxVkey = 1;
                    } else {
                        tE3B.wxVkey = 2;
                        var eF3B = _mz(z, 'g', ['externalClass', 31, 'src', 1], [], cA3B, o02B, gg);
                        _(tE3B, eF3B);
                    }
                    tE3B.wxXCkey = 1;
                    tE3B.wxXCkey = 3;
                    _(oB3B, aD3B);
                    return oB3B;
                };
                c82B.wxXCkey = 4;
                _2z(z, 23, h92B, e, s, gg, c82B, 'item', 'index', 'index');
            }
            x52B.wxXCkey = 1;
            x52B.wxXCkey = 3;
            _(r, o42B);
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
            var z = gz$gwx_XC_14_6();
            var oH3B = _v();
            _(r, oH3B);
            if (_oz(z, 0, e, s, gg)) {
                oH3B.wxVkey = 1;
            }
            oH3B.wxXCkey = 1;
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
        d_[x[6]]['mobilizable'] = function (e, s, r, gg) {
            var z = gz$gwx_XC_14_7();
            var b = x[6] + ':mobilizable';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageMain/pages/chatCenter/index.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[6]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _mz(
                    z,
                    'oy',
                    [
                        'bindbuttontap',
                        153,
                        'bindhide',
                        1,
                        'bindshow',
                        2,
                        'buttons',
                        3,
                        'convId',
                        4,
                        'data-conv-id',
                        5,
                        'data-conversation-type',
                        6,
                        'data-product-index',
                        7,
                        'disable',
                        8,
                        'duration',
                        9,
                        'restore',
                        10,
                        'show',
                        11
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                var xC = _mz(z, 'v', ['bind:tap', 165, 'class', 1, 'data-conv-id', 2, 'data-conversation-type', 3, 'data-product-index', 4, 'style', 5], [], e, s, gg);
                var oD = _v();
                _(xC, oD);
                if (_oz(z, 171, e, s, gg)) {
                    oD.wxVkey = 1;
                }
                var fE = _mz(
                    z,
                    'ox',
                    ['bind:onClickChat', 172, 'conversation', 1, 'customChatDetail', 2, 'idx', 3, 'noDisturbUserList', 4, 'role', 5, 'style', 6, 'userTags', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(xC, fE);
                oD.wxXCkey = 1;
                _(oB, xC);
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
        var m6 = function (e, s, r, gg) {
            var z = gz$gwx_XC_14_7();
            var oJ3B = _n('r');
            _rz(z, oJ3B, 'style', 0, e, s, gg);
            var fK3B = e_[x[6]].j;
            var bU3B = _mz(z, 'el', ['hideHome', -1, 'usePlace', -1], [], e, s, gg);
            var oV3B = _v();
            _(bU3B, oV3B);
            if (_oz(z, 1, e, s, gg)) {
                oV3B.wxVkey = 1;
            }
            oV3B.wxXCkey = 1;
            _(oJ3B, bU3B);
            var xW3B = _mz(z, 'cs', ['publicNumber', 2, 'userNo', 1], [], e, s, gg);
            _(oJ3B, xW3B);
            var oX3B = _mz(
                z,
                'he',
                [
                    'bind:cancel',
                    4,
                    'bind:chooseChange',
                    1,
                    'bind:closeSystemTips',
                    2,
                    'currentRoleType',
                    3,
                    'hasHotCake',
                    4,
                    'isSelf',
                    5,
                    'msgboxChatInfo',
                    6,
                    'options',
                    7,
                    'showChatSettingTips',
                    8,
                    'showSystemTip',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(oJ3B, oX3B);
            var cL3B = _v();
            _(oJ3B, cL3B);
            if (_oz(z, 14, e, s, gg)) {
                cL3B.wxVkey = 1;
                var fY3B = _n('v');
                _rz(z, fY3B, 'class', 15, e, s, gg);
                var cZ3B = _v();
                _(fY3B, cZ3B);
                if (_oz(z, 16, e, s, gg)) {
                    cZ3B.wxVkey = 1;
                } else if (_oz(z, 17, e, s, gg)) {
                    cZ3B.wxVkey = 2;
                    var c33B = _mz(z, 'cq', ['backStyle', 18, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                    _(cZ3B, c33B);
                }
                var h13B = _v();
                _(fY3B, h13B);
                if (_oz(z, 24, e, s, gg)) {
                    h13B.wxVkey = 1;
                    var o43B = _mz(z, 'v', ['bind:tap', 25, 'class', 1], [], e, s, gg);
                    var a63B = _mz(z, 'g', ['externalClass', 27, 'src', 1], [], e, s, gg);
                    _(o43B, a63B);
                    var l53B = _v();
                    _(o43B, l53B);
                    if (_oz(z, 29, e, s, gg)) {
                        l53B.wxVkey = 1;
                    }
                    l53B.wxXCkey = 1;
                    _(h13B, o43B);
                }
                var o23B = _v();
                _(fY3B, o23B);
                if (_oz(z, 30, e, s, gg)) {
                    o23B.wxVkey = 1;
                    var t73B = _mz(z, 'v', ['bind:tap', 31, 'class', 1], [], e, s, gg);
                    var b93B = _mz(z, 'g', ['externalClass', 33, 'src', 1], [], e, s, gg);
                    _(t73B, b93B);
                    var e83B = _v();
                    _(t73B, e83B);
                    if (_oz(z, 35, e, s, gg)) {
                        e83B.wxVkey = 1;
                    }
                    e83B.wxXCkey = 1;
                    _(o23B, t73B);
                }
                cZ3B.wxXCkey = 1;
                cZ3B.wxXCkey = 3;
                h13B.wxXCkey = 1;
                h13B.wxXCkey = 3;
                o23B.wxXCkey = 1;
                o23B.wxXCkey = 3;
                _(cL3B, fY3B);
            }
            var hM3B = _v();
            _(oJ3B, hM3B);
            if (_oz(z, 36, e, s, gg)) {
                hM3B.wxVkey = 1;
                var o03B = _v();
                _(hM3B, o03B);
                var xA4B = function (fC4B, oB4B, cD4B, gg) {
                    var oF4B = _mz(z, 'v', ['bind:tap', 41, 'class', 1, 'data-conversation', 2], [], fC4B, oB4B, gg);
                    var cG4B = _n('v');
                    _rz(z, cG4B, 'class', 44, fC4B, oB4B, gg);
                    var lI4B = _n('j');
                    _rz(z, lI4B, 'externalClass', 45, fC4B, oB4B, gg);
                    var aJ4B = _mz(z, 'g', ['lazyLoad', -1, 'externalStyle', 46, 'src', 1], [], fC4B, oB4B, gg);
                    _(lI4B, aJ4B);
                    _(cG4B, lI4B);
                    var oH4B = _v();
                    _(cG4B, oH4B);
                    if (_oz(z, 48, fC4B, oB4B, gg)) {
                        oH4B.wxVkey = 1;
                        var tK4B = _mz(z, 'b4', ['dot', -1, 'externalClass', 49], [], fC4B, oB4B, gg);
                        _(oH4B, tK4B);
                    } else if (_oz(z, 50, fC4B, oB4B, gg)) {
                        oH4B.wxVkey = 2;
                        var eL4B = _mz(z, 'b4', ['content', 51, 'externalClass', 1], [], fC4B, oB4B, gg);
                        _(oH4B, eL4B);
                    }
                    oH4B.wxXCkey = 1;
                    oH4B.wxXCkey = 3;
                    oH4B.wxXCkey = 3;
                    _(oF4B, cG4B);
                    _(cD4B, oF4B);
                    return cD4B;
                };
                o03B.wxXCkey = 4;
                _2z(z, 39, xA4B, e, s, gg, o03B, 'conversation', 'idx', 'ts');
            }
            var oN3B = _v();
            _(oJ3B, oN3B);
            if (_oz(z, 53, e, s, gg)) {
                oN3B.wxVkey = 1;
                var bM4B = _v();
                _(oN3B, bM4B);
                if (_oz(z, 54, e, s, gg)) {
                    bM4B.wxVkey = 1;
                    var oN4B = _n('v');
                    _rz(z, oN4B, 'class', 55, e, s, gg);
                    var xO4B = _mz(z, 'e', ['useNew', -1, 'log', 56], [], e, s, gg);
                    _(oN4B, xO4B);
                    var oP4B = _mz(z, 'g', ['bind:tap', 57, 'externalClass', 1, 'src', 2], [], e, s, gg);
                    _(oN4B, oP4B);
                    _(bM4B, oN4B);
                }
                bM4B.wxXCkey = 1;
                bM4B.wxXCkey = 3;
            }
            var fQ4B = _mz(z, 's', ['bind:loadMore', 60, 'hasMore', 1, 'isLoading', 2, 'noMoreText', 3, 'rootMargin', 4, 'styles', 5], [], e, s, gg);
            var cR4B = _v();
            _(fQ4B, cR4B);
            if (_oz(z, 66, e, s, gg)) {
                cR4B.wxVkey = 1;
                var hS4B = _v();
                _(cR4B, hS4B);
                var oT4B = function (oV4B, cU4B, lW4B, gg) {
                    var tY4B = _mz(z, 'v', ['class', 71, 'style', 1], [], oV4B, cU4B, gg);
                    var eZ4B = _v();
                    _(tY4B, eZ4B);
                    if (_oz(z, 73, oV4B, cU4B, gg)) {
                        eZ4B.wxVkey = 1;
                        var b14B = _mz(z, 'e', ['log', 74, 'style', 1], [], oV4B, cU4B, gg);
                        _(eZ4B, b14B);
                    }
                    var o24B = _mz(z, 'ox', ['bind:onClickChat', 76, 'conversation', 1, 'idx', 2, 'noDisturbUserList', 3], [], oV4B, cU4B, gg);
                    _(tY4B, o24B);
                    eZ4B.wxXCkey = 1;
                    eZ4B.wxXCkey = 3;
                    _(lW4B, tY4B);
                    return lW4B;
                };
                hS4B.wxXCkey = 4;
                _2z(z, 69, oT4B, e, s, gg, hS4B, 'conversation', 'idx', 'ts');
            } else {
                cR4B.wxVkey = 2;
                var x34B = _n('v');
                _rz(z, x34B, 'class', 80, e, s, gg);
                var o44B = _v();
                _(x34B, o44B);
                if (_oz(z, 81, e, s, gg)) {
                    o44B.wxVkey = 1;
                    var c64B = _v();
                    _(o44B, c64B);
                    var h74B = function (c94B, o84B, o04B, gg) {
                        var aB5B = _v();
                        _(o04B, aB5B);
                        if (_oz(z, 86, c94B, o84B, gg)) {
                            aB5B.wxVkey = 1;
                            var tC5B = _v();
                            _(aB5B, tC5B);
                            var eD5B = _oz(z, 88, c94B, o84B, gg);
                            var bE5B = _gd(x[6], eD5B, e_, d_);
                            if (bE5B) {
                                var oF5B = _1z(z, 87, c94B, o84B, gg) || {};
                                var cur_globalf = gg.f;
                                tC5B.wxXCkey = 3;
                                bE5B(oF5B, oF5B, tC5B, gg);
                                gg.f = cur_globalf;
                            } else {
                                _w(eD5B, x[6], 59, 1456);
                            }
                        }
                        aB5B.wxXCkey = 1;
                        return o04B;
                    };
                    c64B.wxXCkey = 2;
                    _2z(z, 84, h74B, e, s, gg, c64B, 'conversation', 'idx', 'ts');
                }
                var f54B = _v();
                _(x34B, f54B);
                if (_oz(z, 89, e, s, gg)) {
                    f54B.wxVkey = 1;
                    var xG5B = _mz(z, 'v', ['bind:tap', 90, 'class', 1, 'style', 2], [], e, s, gg);
                    var oH5B = _mz(z, 'g', ['externalClass', 93, 'src', 1], [], e, s, gg);
                    _(xG5B, oH5B);
                    _(f54B, xG5B);
                }
                var fI5B = _v();
                _(x34B, fI5B);
                var cJ5B = function (oL5B, hK5B, cM5B, gg) {
                    var lO5B = _v();
                    _(cM5B, lO5B);
                    if (_oz(z, 99, oL5B, hK5B, gg)) {
                        lO5B.wxVkey = 1;
                        var aP5B = _v();
                        _(lO5B, aP5B);
                        var tQ5B = _oz(z, 101, oL5B, hK5B, gg);
                        var eR5B = _gd(x[6], tQ5B, e_, d_);
                        if (eR5B) {
                            var bS5B = _1z(z, 100, oL5B, hK5B, gg) || {};
                            var cur_globalf = gg.f;
                            aP5B.wxXCkey = 3;
                            eR5B(bS5B, bS5B, aP5B, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(tQ5B, x[6], 59, 2409);
                        }
                    }
                    lO5B.wxXCkey = 1;
                    return cM5B;
                };
                fI5B.wxXCkey = 2;
                _2z(z, 97, cJ5B, e, s, gg, fI5B, 'conversation', 'idx', 'ts');
                o44B.wxXCkey = 1;
                f54B.wxXCkey = 1;
                f54B.wxXCkey = 3;
                _(cR4B, x34B);
            }
            cR4B.wxXCkey = 1;
            cR4B.wxXCkey = 3;
            cR4B.wxXCkey = 3;
            _(oJ3B, fQ4B);
            var cO3B = _v();
            _(oJ3B, cO3B);
            if (_oz(z, 102, e, s, gg)) {
                cO3B.wxVkey = 1;
                var oT5B = _v();
                _(cO3B, oT5B);
                if (_oz(z, 103, e, s, gg)) {
                    oT5B.wxVkey = 1;
                    var xU5B = _mz(z, 'bw', ['hintText', 104, 'type', 1], [], e, s, gg);
                    _(oT5B, xU5B);
                }
                oT5B.wxXCkey = 1;
                oT5B.wxXCkey = 3;
            }
            var oP3B = _v();
            _(oJ3B, oP3B);
            if (_oz(z, 106, e, s, gg)) {
                oP3B.wxVkey = 1;
            }
            var oV5B = _mz(z, 'oz', ['bind:cancel', 107, 'bind:confirm', 1, 'show', 2, 'transferChatSelected', 3, 'transferSize', 4], [], e, s, gg);
            _(oJ3B, oV5B);
            var lQ3B = _v();
            _(oJ3B, lQ3B);
            if (_oz(z, 112, e, s, gg)) {
                lQ3B.wxVkey = 1;
            }
            var aR3B = _v();
            _(oJ3B, aR3B);
            if (_oz(z, 113, e, s, gg)) {
                aR3B.wxVkey = 1;
                var fW5B = _n('v');
                _rz(z, fW5B, 'class', 114, e, s, gg);
                var cX5B = _mz(z, 'e', ['useNew', -1, 'log', 115], [], e, s, gg);
                _(fW5B, cX5B);
                var hY5B = _mz(z, 's', ['bind:loadMore', 116, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var oZ5B = _v();
                _(hY5B, oZ5B);
                var c15B = function (l35B, o25B, a45B, gg) {
                    var e65B = _mz(
                        z,
                        'h0',
                        [
                            'enableFeedsHpV1G2',
                            -1,
                            'showHelpSellSelfGroup',
                            -1,
                            'bind:onClick',
                            123,
                            'bind:onShare',
                            1,
                            'bind:updateFeedsItemEvent',
                            2,
                            'data-list-name',
                            3,
                            'externalClass',
                            4,
                            'index',
                            5,
                            'item',
                            6,
                            'trackingInfo',
                            7
                        ],
                        [],
                        l35B,
                        o25B,
                        gg
                    );
                    _(a45B, e65B);
                    return a45B;
                };
                oZ5B.wxXCkey = 4;
                _2z(z, 121, c15B, e, s, gg, oZ5B, 'item', 'index', 'activityNo');
                _(fW5B, hY5B);
                _(aR3B, fW5B);
            }
            var tS3B = _v();
            _(oJ3B, tS3B);
            if (_oz(z, 131, e, s, gg)) {
                tS3B.wxVkey = 1;
                var b75B = _mz(z, 's', ['bind:loadMore', 132, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var o85B = _v();
                _(b75B, o85B);
                var x95B = function (fA6B, o05B, cB6B, gg) {
                    var oD6B = _mz(
                        z,
                        'h0',
                        [
                            'enableFeedsHpV1G2',
                            -1,
                            'showHelpSellSelfGroup',
                            -1,
                            'bind:onClick',
                            139,
                            'bind:onShare',
                            1,
                            'bind:updateFeedsItemEvent',
                            2,
                            'data-list-name',
                            3,
                            'externalClass',
                            4,
                            'index',
                            5,
                            'item',
                            6,
                            'recChainSrc',
                            7,
                            'trackingInfo',
                            8
                        ],
                        [],
                        fA6B,
                        o05B,
                        gg
                    );
                    _(cB6B, oD6B);
                    return cB6B;
                };
                o85B.wxXCkey = 4;
                _2z(z, 137, x95B, e, s, gg, o85B, 'item', 'index', 'activityNo');
                _(tS3B, b75B);
            }
            var cE6B = _n('t');
            _(oJ3B, cE6B);
            var oF6B = _mz(z, 'eu', ['canShowShortLink', -1, 'externalLink', -1, 'newVersion', -1, 'bind:close', 148, 'shareParams', 1, 'show', 2, 'type', 3], [], e, s, gg);
            _(oJ3B, oF6B);
            var lG6B = _mz(z, 'o0', ['bind:closePanel', 180, 'bind:transferChatSuccess', 1, 'hadSelectConvIdList', 2, 'show', 3, 'userList', 4], [], e, s, gg);
            _(oJ3B, lG6B);
            var aH6B = _n('an');
            _rz(z, aH6B, 'id', 185, e, s, gg);
            _(oJ3B, aH6B);
            _ic(x[7], e_, x[6], e, s, oJ3B, gg);
            var tI6B = _mz(
                z,
                'd8',
                [
                    'bind:changeSubscribeGuide',
                    186,
                    'bind:onSubscribeChange',
                    1,
                    'bind:subscribeInfo',
                    2,
                    'bind:updateLockSubStatus',
                    3,
                    'guideSrc',
                    4,
                    'id',
                    5,
                    'scene',
                    6,
                    'templateName',
                    7,
                    'triggerSubscribe',
                    8,
                    'unAuthGuideSrc',
                    9,
                    'unAuthGuideTitle',
                    10
                ],
                [],
                e,
                s,
                gg
            );
            _(oJ3B, tI6B);
            var eT3B = _v();
            _(oJ3B, eT3B);
            if (_oz(z, 197, e, s, gg)) {
                eT3B.wxVkey = 1;
                var eJ6B = _mz(z, 'o1', ['bind:close', 198, 'bind:repeatSubscribe', 1, 'subscribeTimes', 2, 'totalTimes', 3], [], e, s, gg);
                _(eT3B, eJ6B);
            }
            cL3B.wxXCkey = 1;
            cL3B.wxXCkey = 3;
            hM3B.wxXCkey = 1;
            hM3B.wxXCkey = 3;
            oN3B.wxXCkey = 1;
            oN3B.wxXCkey = 3;
            cO3B.wxXCkey = 1;
            cO3B.wxXCkey = 3;
            oP3B.wxXCkey = 1;
            lQ3B.wxXCkey = 1;
            aR3B.wxXCkey = 1;
            aR3B.wxXCkey = 3;
            tS3B.wxXCkey = 1;
            tS3B.wxXCkey = 3;
            eT3B.wxXCkey = 1;
            eT3B.wxXCkey = 3;
            fK3B.pop();
            _(r, oJ3B);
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
                g = '$gwx_XC_14';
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
    $gwx_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b4/g/a.wxml'] = [$gwx_XC_14, './e/b4/g/a.wxml'];
} else {
    __wxAppCode__['e/b4/g/a.wxml'] = $gwx_XC_14('./e/b4/g/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/dq/a.wxml'] = [$gwx_XC_14, './e/dq/a.wxml'];
} else {
    __wxAppCode__['e/dq/a.wxml'] = $gwx_XC_14('./e/dq/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/chatCenter/a/a.wxml'] = [$gwx_XC_14, './packageMain/pages/chatCenter/a/a.wxml'];
} else {
    __wxAppCode__['packageMain/pages/chatCenter/a/a.wxml'] = $gwx_XC_14('./packageMain/pages/chatCenter/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/chatCenter/c/a.wxml'] = [$gwx_XC_14, './packageMain/pages/chatCenter/c/a.wxml'];
} else {
    __wxAppCode__['packageMain/pages/chatCenter/c/a.wxml'] = $gwx_XC_14('./packageMain/pages/chatCenter/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/chatCenter/f/a.wxml'] = [$gwx_XC_14, './packageMain/pages/chatCenter/f/a.wxml'];
} else {
    __wxAppCode__['packageMain/pages/chatCenter/f/a.wxml'] = $gwx_XC_14('./packageMain/pages/chatCenter/f/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/chatCenter/h/a.wxml'] = [$gwx_XC_14, './packageMain/pages/chatCenter/h/a.wxml'];
} else {
    __wxAppCode__['packageMain/pages/chatCenter/h/a.wxml'] = $gwx_XC_14('./packageMain/pages/chatCenter/h/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMain/pages/chatCenter/index.wxml'] = [$gwx_XC_14, './packageMain/pages/chatCenter/index.wxml'];
} else {
    __wxAppCode__['packageMain/pages/chatCenter/index.wxml'] = $gwx_XC_14('./packageMain/pages/chatCenter/index.wxml');
}
__wxRoute = 'e/b4/g/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/b4/g/a.js';
define(
    'e/b4/g/a.js',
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
        var e = '%%';
        (0, t.dY)({
            externalClasses: ['ex-cls-highlight'],
            properties: {
                text: {
                    type: String,
                    observer: 'textChanged'
                },
                keyword: {
                    type: String,
                    observer: 'keywordChanged'
                }
            },
            data: {
                textArr: [],
                skeyword: '',
                stext: ''
            },
            lifetimes: {},
            methods: {
                keywordChanged(t) {
                    this.skeyword = t;
                    this.manage();
                },
                textChanged(t) {
                    this.stext = t;
                    this.manage();
                },
                manage: function () {
                    if (this.stext) {
                        this.manageText(this.stext, this.skeyword || '');
                    }
                },
                manageText: function (t, s) {
                    if (s) {
                        var a = t.split(e).map((t) =>
                            ((t, s) =>
                                t
                                    .replace(new RegExp('' + s, 'g'), '%%' + s + e)
                                    .split(e)
                                    .filter((t) => '' !== t))(t, s)
                        );
                        var r = [];
                        a.forEach((t, s) => {
                            r = 0 === s ? r.concat(t) : r.concat(e, t);
                        });
                        this.setData({
                            textArr: r
                        });
                    } else {
                        this.setData({
                            textArr: [t]
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/b4/g/a.js'
    }
);
require('./e/b4/g/a.js');
__wxRoute = 'e/dq/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/dq/a.js';
define(
    'e/dq/a.js',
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
        (0, e.p)({
            externalClasses: ['external-class'],
            placeholder: '',
            p: {
                customClass: [0, ''],
                inputClass: [0, ''],
                searchValue: [
                    0,
                    '',
                    function (e) {
                        this.s({
                            inputValue: e
                        });
                    }
                ],
                placeholder: [0, ''],
                placeholderStyle: [0, ''],
                showCancel: [2, false],
                showBorder: [2, false],
                backStyle: [0, ''],
                btnSlot: [2, false],
                smallSize: [2, false]
            },
            d: {
                focus: false,
                inputValue: ''
            },
            attached() {
                this.triggerSearch = (0, e.bV)(this.triggerSearch, 200);
            },
            m: {
                doNothing() {},
                handleFocus() {
                    this.placeholder || (this.placeholder = this.placeholder);
                    this.s({
                        focus: true,
                        placeholder: ''
                    });
                    this.t('onFocus');
                },
                handleBlur() {
                    var e = this.placeholder || '';
                    this.s(
                        {
                            focus: false,
                            placeholder: e
                        },
                        () => {
                            this.triggerSearch();
                        }
                    );
                },
                handleTap() {
                    this.placeholder || (this.placeholder = this.placeholder);
                    this.s({
                        focus: true,
                        placeholder: ''
                    });
                },
                handleSearch() {
                    var e = this.placeholder || '';
                    this.s(
                        {
                            focus: false,
                            placeholder: e
                        },
                        () => {
                            this.triggerSearch();
                        }
                    );
                },
                handleClear() {
                    var e = this.placeholder || '';
                    this.s(
                        {
                            inputValue: '',
                            focus: false,
                            placeholder: e
                        },
                        () => {
                            this.triggerSearch();
                        }
                    );
                },
                handleInput(a) {
                    var l = (0, e.g)(a, 'value');
                    this.s({
                        inputValue: l
                    });
                },
                cancelUseSearch() {
                    this.t('cancelUseSearch');
                },
                triggerSearch() {
                    var { inputValue: a = '' } = this;
                    var l = (0, e.dX)(a.trim());
                    this.t('onSearch', {
                        value: l
                    });
                    this.s({
                        inputValue: l
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/dq/a.js'
    }
);
require('./e/dq/a.js');
__wxRoute = 'packageMain/pages/chatCenter/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMain/pages/chatCenter/a/a.js';
define(
    'packageMain/pages/chatCenter/a/a.js',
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

        var t = require('../../../../c');
        var i = {
            isB: 4820826,
            isC: 4820827,
            isS: 4820828
        };
        (0, t.p)({
            b: [
                (0, t.bI)({
                    mapState: {
                        msgboxChatInfo: t.hZ
                    },
                    options: {
                        updateOrigin: false
                    }
                })
            ],
            p: {
                isSelf: [2, true],
                options: [4, []],
                currentRoleType: [
                    0,
                    '',
                    function (t) {
                        this.imprTracking(t);
                    }
                ],
                showChatSettingTips: [2, false],
                msgboxChatInfo: [
                    3,
                    {},
                    function (t) {
                        if (t) {
                            var i = 1;
                            if (t.hasLeaderConversation) {
                                i += 1;
                            }
                            if (t.hasMemberConversation) {
                                i += 1;
                            }
                            this.s({
                                tabCount: i
                            });
                        }
                    }
                ],
                showSystemTip: [2, false],
                hasHotCake: [2, false]
            },
            d: {
                tabCount: 1
            },
            m: {
                nh(i) {
                    var { item: s } = (0, t.g)(i);
                    if ('isS' === s.type) {
                        this.t('closeSystemTips');
                    }
                    this.t('chooseChange', {
                        item: s
                    });
                },
                cancel() {
                    this.t('cancel');
                },
                imprTracking(t) {
                    this.$impr({
                        page_el_sn: i[t]
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageMain/pages/chatCenter/a/a.js'
    }
);
require('./packageMain/pages/chatCenter/a/a.js');
__wxRoute = 'packageMain/pages/chatCenter/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMain/pages/chatCenter/c/a.js';
define(
    'packageMain/pages/chatCenter/c/a.js',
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

        var s = require('../../../../c');
        (0, s.p)({
            externalClasses: ['custom-chat-detail'],
            p: {
                conversation: [3, {}],
                idx: [1, 0],
                keyword: [0, ''],
                noDisturbUserList: [4, []],
                userTags: [4, []],
                role: [0, '']
            },
            d: {
                MESSAGE_TYPE: s.h_,
                SCENE_TAG: s.h$,
                SCENE_TAG_MAP: s.i0
            },
            m: {
                Ln() {
                    this.t('onClickChat', {
                        conversation: this.conversation
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageMain/pages/chatCenter/c/a.js'
    }
);
require('./packageMain/pages/chatCenter/c/a.js');
__wxRoute = 'packageMain/pages/chatCenter/f/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMain/pages/chatCenter/f/a.js';
define(
    'packageMain/pages/chatCenter/f/a.js',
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

        (0, require('../../../../c').p)({
            options: {
                addGlobalClass: true,
                multipleSlots: true
            },
            p: {
                buttons: [
                    4,
                    [],
                    function () {
                        this.Lp();
                    }
                ],
                disable: [2, false],
                restore: [2, false],
                icon: [2, false],
                show: [2, false],
                duration: [1, 350],
                throttle: [1, 40],
                rebounce: [1, 0],
                convId: [0, '']
            },
            d: {
                size: null
            },
            ready() {
                this.Lo();
                this.Lp();
            },
            m: {
                Lo() {
                    var { show: t, disable: e, throttle: s, rebounce: i } = this;
                    uni.createSelectorQuery()
                        .in(this)
                        .select('.left')
                        .boundingClientRect((o) => {
                            if (o) {
                                uni.createSelectorQuery()
                                    .in(this)
                                    .selectAll('.btn')
                                    .boundingClientRect((n) => {
                                        this.s({
                                            size: {
                                                buttons: n,
                                                button: o,
                                                show: t,
                                                disable: e,
                                                throttle: s,
                                                rebounce: i
                                            }
                                        });
                                    })
                                    .exec();
                            }
                        })
                        .exec();
                },
                Lp() {
                    var { buttons: t, icon: e } = this;
                    t.forEach((t) => {
                        e ? (t.className = '') : 'warn' === t.type ? (t.className = 'weui-slideview__btn-group_warn') : (t.className = 'weui-slideview__btn-group_default');
                    });
                    this.s({
                        buttons: t
                    });
                },
                buttonTapByWxs(t) {
                    this.t('buttontap', t, {});
                },
                hide() {
                    this.t('hide', {}, {});
                },
                show() {
                    this.t('show', {}, {});
                },
                transitionEnd() {}
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageMain/pages/chatCenter/f/a.js'
    }
);
require('./packageMain/pages/chatCenter/f/a.js');
__wxRoute = 'packageMain/pages/chatCenter/h/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMain/pages/chatCenter/h/a.js';
define(
    'packageMain/pages/chatCenter/h/a.js',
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

        var t = require('../../../../c');
        require('../../../../n/bh/a');
        (0, t.p)({
            p: {
                show: [
                    2,
                    false,
                    function (e) {
                        e ? t.w.hideTabBar({}) : t.w.showTabBar({});
                    }
                ],
                transferChatSelected: [
                    4,
                    [],
                    function (t) {
                        this.s({
                            selectNum: t.length
                        });
                    }
                ],
                transferSize: [
                    1,
                    0,
                    function (t) {
                        this.s({
                            totalNum: t
                        });
                    }
                ]
            },
            d: {
                selectNum: 0,
                totalNum: 50
            },
            m: {
                cancel() {
                    this.t('cancel');
                },
                Lq() {
                    if (this.selectNum > 0) {
                        this.t('confirm');
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageMain/pages/chatCenter/h/a.js'
    }
);
require('./packageMain/pages/chatCenter/h/a.js');
__wxRoute = 'packageMain/pages/chatCenter/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMain/pages/chatCenter/index.js';
define(
    'packageMain/pages/chatCenter/index.js',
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

        var e = require('../../../@babel/runtime/a');
        var t = require('../../../@babel/runtime/y');
        var s = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        require('../../../n/bh/a');
        var a = {
            msgQueue: [],
            getNowTime: function () {
                return Date.now();
            },
            getZeroTime: function (e, t, s) {
                if (void 0 === e) {
                    e = 0;
                }
                if (void 0 === t) {
                    t = 0;
                }
                if (void 0 === s) {
                    s = 0;
                }
                var a = (0, i.cX)(new Date(this.getNowTime()));
                return (0, i.dA)(a.year, a.month, a.date, e, t, s);
            },
            formateDate(e, t) {
                var s = this.getZeroTime() / 1000;
                var a = s - 86400;
                var n = s - 172800;
                var o = s - 604800;
                if (e) {
                    if (e > s) {
                        return this.getFormateDate(1000 * e, 'hh:mm');
                    }
                    if (e > a) {
                        return '昨天';
                    }
                    if (e > n) {
                        return '前天';
                    }
                    if (e > o) {
                        var r = (0, i.cX)(new Date(1000 * e)).day;
                        return '星期' + '天一二三四五六'.charAt(r);
                    }
                    return this.getFormateDate(1000 * e, t);
                }
                return '';
            },
            getFormateDate: function (e, t) {
                e || (e = this.getNowTime());
                var s = (0, i.cX)(new Date(e));
                var a = s.year.toString();
                var n = ('0' + (s.month + 1)).slice(-2);
                var o = ('0' + s.date).slice(-2);
                var r = ('0' + s.hours).slice(-2);
                var c = ('0' + s.minutes).slice(-2);
                var d = ('0' + s.seconds).slice(-2);
                return t
                    ? t
                          .replace(/(Y+)/g, function (e) {
                              var t = e.length;
                              return t ? a.slice(-t) : '';
                          })
                          .replace(/(M+)/g, function (e) {
                              var t = e.length;
                              return t ? n.slice(-t) : '';
                          })
                          .replace(/(D+)/g, function (e) {
                              var t = e.length;
                              return t ? o.slice(-t) : '';
                          })
                          .replace(/(h+)/g, function (e) {
                              var t = e.length;
                              return t ? r.slice(-t) : '';
                          })
                          .replace(/(m+)/g, function (e) {
                              var t = e.length;
                              return t ? c.slice(-t) : '';
                          })
                          .replace(/(s+)/g, function (e) {
                              var t = e.length;
                              return t ? d.slice(-t) : '';
                          })
                    : [a, n, o].join('/') + ' ' + r + ':' + c;
            }
        };
        var n = {
            isFetching: false,
            pageNumber: void 0,
            handleSearch: (0, i.bX)(
                function (e) {
                    var { value: t } = (0, i.g)(e);
                    if (t) {
                        this.pageNumber = 1;
                        this.setData({
                            searchValue: t,
                            conversations: [],
                            isLoadingLeaderGroup: false,
                            hasMoreLeaderGroup: true
                        });
                        this.loadMoreGroup();
                    } else {
                        var { isB: s } = this;
                        this.pageNumber = 1;
                        this.setData({
                            conversations: [],
                            hasMoreLeaderGroup: true,
                            isLoadingLeaderGroup: false,
                            searchValue: ''
                        });
                        var a = s ? 'isB' : 'isC';
                        this._handleTabChange(a);
                    }
                },
                1000,
                {
                    trailing: true
                }
            ),
            loadMoreGroup: (0, i._)(function () {
                var that = this;
                var { isB: t, searchValue: a, isLoadingLeaderGroup: n, hasMoreLeaderGroup: o } = that;
                var r = {
                    url: '/api/ktt_gateway/business/follow/common_search',
                    $s: true,
                    $c: true,
                    $e: true,
                    data: {
                        pageNumber: that.pageNumber,
                        pageSize: 10,
                        keyword: a,
                        searchType: 2
                    }
                };
                var c = s(
                    s({}, i.i1),
                    {},
                    {
                        noNeedProxy: true,
                        data: {
                            pageNumber: that.pageNumber,
                            pageSize: 10,
                            keyword: a
                        }
                    }
                );
                return (0, i.o)(
                    function () {
                        if (!n && o) {
                            that.setData({
                                isLoadingLeaderGroup: true
                            });
                            return (0, i.f)(that.$baseRequest(t ? r : c), function (s) {
                                var a = t ? (0, i.k)(s, 'result.followers') : s.result;
                                var n = that.formatGroupList(a);
                                that.pageNumber++;
                                that.setData({
                                    isLoadingLeaderGroup: false,
                                    hasMoreLeaderGroup: 10 === a.length,
                                    conversations: 1 === that.pageNumber ? n : that.conversations.concat(n),
                                    noConversations: 1 === that.pageNumber && !n.length
                                });
                            });
                        }
                    },
                    function () {
                        that.setData({
                            isLoadingLeaderGroup: false
                        });
                    }
                );
            }),
            formatGroupList: function (e, t) {
                if (void 0 === e) {
                    e = [];
                }
                return e.map((e) => ({
                    convUid: e.userNo,
                    message: {
                        convUserType: 'isB' === t ? i.i2 : i.i3
                    },
                    convInfo: {
                        name: e.nickName || e.nickname,
                        avatar: e.avatar,
                        unreadCount: 0
                    }
                }));
            }
        };
        var { isFetching: o, pageNumber: r } = n;
        var c = t(n, ['isFetching', 'pageNumber']);
        var d = (0, i.b$)({
            d: {
                isLoadingLeaderGroup: false,
                hasMoreLeaderGroup: true,
                searchValue: ''
            },
            m: c,
            initProperties: {
                isFetching: false,
                pageNumber: void 0
            }
        });
        var h = {
            HANDLE: 1,
            AUTO: 2
        };
        var { windowHeight: u, screenHeight: l } = (0, i.b4)();
        var g = {
            TRANSFER_MODE: h,
            transferMode: h.HANDLE,
            showTransferChatPanel: false,
            transferChatSelected: [],
            transferSize: 50,
            hadSelectConvIdList: [],
            selectedChatStatus: 'all',
            fetchSign: '',
            pageNum: 1,
            unreadHasMore: false,
            tabBarHeight: l - u
        };
        var v = {
            gR(t) {
                var { productIndex: s } = (0, i.g)(t);
                var a = this.conversations[s] || {};
                a.show = true;
                this.setData(e({}, 'conversations[' + s + ']', a));
            },
            gS(t) {
                var { productIndex: s } = (0, i.g)(t);
                var a = this.conversations[s] || {};
                a.show = false;
                this.setData(e({}, 'conversations[' + s + ']', a));
            },
            gT() {
                var e = this.conversations;
                e.forEach((e) => {
                    e.show = false;
                });
                this.setData({
                    conversations: e
                });
            },
            gU(e) {
                var { selected: t } = (0, i.g)(e);
                this.setData({
                    selectedChatStatus: t
                });
                this.gT();
                if (this.manualTransferring) {
                    this.gZ();
                }
                if ('unread' === t) {
                    this.gV();
                }
                (0, i.i4)();
            },
            gV() {
                this.setData({
                    unreadHasMore: false,
                    pageNum: 1,
                    fetchSign: '',
                    hasUnreadList: false,
                    initLoadFinish: false
                });
                if (this.conversationsMap) {
                    Object.values(this.conversationsMap).forEach((e) => {
                        e.isUnreadListItem = false;
                    });
                }
                this.fetchUnReadMsg(true);
            },
            fetchUnReadMsg: (0, i.bM)(
                (0, i._)(function (e) {
                    if (void 0 === e) {
                        e = false;
                    }
                    var that = this;
                    return (0, i.o)(
                        function () {
                            var { pageNum: a, fetchSign: n, unreadHasMore: o } = that;
                            if (e || o) {
                                return (0, i.f)(
                                    that.$baseRequest(
                                        s(
                                            s({}, i.i5),
                                            {},
                                            {
                                                data: {
                                                    pageNum: a,
                                                    fetchSign: n,
                                                    pageSize: 20
                                                }
                                            }
                                        )
                                    ),
                                    function (s) {
                                        var n = (0, i.k)(s, 'result.fetchSign');
                                        var o = (0, i.k)(s, 'result.hasMore');
                                        var r = (0, i.k)(s, 'result.convList') || [];
                                        if (r.length && e) {
                                            that.setData({
                                                hasUnreadList: true
                                            });
                                        }
                                        that.setData({
                                            fetchSign: n,
                                            pageNum: a + 1,
                                            unreadHasMore: o,
                                            initLoadFinish: true
                                        });
                                        that.handleNewConversation(r, {
                                            isUnreadListItem: true
                                        });
                                    }
                                );
                            }
                        },
                        function () {
                            that.setData({
                                unreadHasMore: false,
                                pageNum: 1,
                                fetchSign: '',
                                initLoadFinish: true
                            });
                        }
                    );
                })
            ),
            gW: function () {
                var that = this;
                return (0, i.f)(
                    (0, i.o)(function () {
                        return (0, i.f)(that.$baseRequest(s({}, i.i6)), function (t) {
                            if (t.success) {
                                var { transferMode: i } = t.result;
                                var a = {};
                                i === h.AUTO
                                    ? ((a = {
                                          manualTransferring: false,
                                          transferChatSelected: []
                                      }),
                                      (that.transferChatSelectedMap = {}),
                                      (that.autoTransfer = true))
                                    : (that.autoTransfer = false);
                                that.setData(
                                    s(
                                        {
                                            transferMode: i
                                        },
                                        a
                                    )
                                );
                                return t.result;
                            }
                        });
                    }, i.q)
                );
            },
            gX() {
                i.J.cancel(256);
                i.J.listen(256, (e) => {
                    var { hadSelectConvIdList: t } = e;
                    t.forEach((e) => {
                        delete this.conversationsMap[e];
                        if (this.imsdk) {
                            this.imsdk.deleteConvId(e);
                        }
                    });
                    var s = this.conversationsMap ? Object.values(this.conversationsMap) : [];
                    (0, i.i7)(this.$bigCommanderUserNo);
                    this.setData({
                        conversations: s,
                        noConversations: 0 === s.length
                    });
                });
            },
            gY(e) {
                var { productIndex: t } = (0, i.g)(e);
                var s = this.conversations[t];
                if (Object.hasOwnProperty.call(this.transferChatSelectedMap, s.convUid)) {
                    delete this.transferChatSelectedMap[s.convUid];
                } else {
                    var { transferChatSelected: a, transferSize: n } = this;
                    if (a.length + 1 > n) {
                        return this.$showToast({
                            title: '超过可选人数上限',
                            icon: 'none'
                        });
                    }
                    this.transferChatSelectedMap[s.convUid] = s;
                }
                this.setData({
                    transferChatSelected: Object.keys(this.transferChatSelectedMap),
                    hadSelectConvIdList: Object.values(this.transferChatSelectedMap).map((e) => e.convId)
                });
            },
            showTransferChatPanel() {
                this.setData({
                    showTransferChatPanel: !this.showTransferChatPanel
                });
            },
            gZ() {
                var e = {
                    manualTransferring: !this.manualTransferring
                };
                if (false === this.manualTransferring) {
                    e.transferChatSelected = [];
                    this.transferChatSelectedMap = {};
                }
                this.setData(e);
                this.hideFrequencyShow('showChatTransferTips');
            },
            transferChatSuccess(e) {
                var { hadSelectConvIdList: t } = (0, i.g)(e);
                i.J.trigger(256, {
                    hadSelectConvIdList: t
                });
                this.gZ();
            },
            g0() {
                if (this.autoTransfer) {
                    this.$baseRequest(s({}, i.i8));
                }
            },
            perConversationTransfer(e) {
                return this.$baseRequest(
                    s(
                        s({}, i.i9),
                        {},
                        {
                            data: {
                                conv_id: e
                            }
                        }
                    )
                ).catch(i.e);
            }
        };
        var m = (0, i.b$)({
            d: s({}, g),
            m: s({}, v)
        });
        var f = (0, i.b$)({
            d: {
                showScrollToTop: false
            },
            m: s(
                {},
                {
                    g1: (0, i.bV)(function (e) {
                        this.setData({
                            showScrollToTop: e >= 1800
                        });
                    }, 100),
                    scrollToTop() {
                        uni.pageScrollTo({
                            scrollTop: 0
                        });
                    }
                }
            )
        });
        var p = 'test' === i.aC.env ? [i.fA.MESSAGE_UNREAD_REMINDER[0]] : [i.fA.MESSAGE_UNREAD_REMINDER[1]];
        var b = (0, i.b$)({
            d: {
                hotFeedsListData: [],
                hotFeedsHasMore: false,
                hotFeedsLoading: false,
                hotShowShare: false,
                hotShareParams: {},
                hotTrackingInfo: {
                    feedsItemEle: 9483695,
                    feedsShareEle: 9482374,
                    feedsOwnerEle: 9483696
                },
                hotFeedsListBData: [],
                hotFeedsBHasMore: false,
                hotFeedsBLoading: false
            },
            initProperties: {
                listId: '',
                requestId: '',
                pageNumber: 1,
                pageSize: 20
            },
            m: {
                formatList(e) {
                    var { list: t } = e;
                    return (t || []).map((e) =>
                        s(
                            {
                                displayImageList: e.displayImageList,
                                title: e.title
                            },
                            (0, i.fX)(e)
                        )
                    );
                },
                gM() {
                    this.pageNumber = 1;
                    this.listId = '';
                    this.requestId = '';
                    this.bs();
                    this.gO();
                },
                reloadOrderList() {
                    this.pageNumber = 1;
                    this.listId = '';
                    this.requestId = '';
                    this.bs();
                },
                gN() {
                    this.pageNumber = 1;
                    this.listId = '';
                    this.requestId = '';
                    this.gO();
                },
                bs() {
                    var { hotFeedsLoading: e } = this;
                    e ||
                        (this.s({
                            hotFeedsLoading: true
                        }),
                        this.$baseRequest({
                            url: '/api/ktt_gateway/activity/feeds/activity_common',
                            $c: true,
                            $s: true,
                            $e: true,
                            data: {
                                page_number: this.pageNumber,
                                page_size: this.pageSize,
                                list_id: this.listId,
                                previous_request_id: this.requestId,
                                query_help_sell: false
                            }
                        })
                            .then((e) => {
                                if (e && e.result) {
                                    var { hasMore: t, listId: s, requestId: i } = e.result;
                                    this.listId = s;
                                    this.requestId = i;
                                    var a = this.formatList(e.result);
                                    var n = {
                                        hotFeedsHasMore: t,
                                        hotFeedsLoading: false
                                    };
                                    1 === this.pageNumber ? (n.hotFeedsListData = a) : (n.hotFeedsListData = this.hotFeedsListData.concat(a));
                                    if (t) {
                                        this.pageNumber++;
                                    }
                                    this.s(n);
                                }
                            })
                            .catch((e) => {
                                this.s({
                                    hotFeedsHasMore: false,
                                    hotFeedsLoading: false
                                });
                                this.$showToast({
                                    title: e.errMsg
                                });
                            }));
                },
                gO() {
                    var { hotFeedsBLoading: e } = this;
                    e ||
                        (this.s({
                            hotFeedsBLoading: true
                        }),
                        this.$baseRequest({
                            url: '/api/ktt_gateway/activity/feeds/activity_common',
                            $c: true,
                            $s: true,
                            $e: true,
                            data: {
                                page_number: this.pageNumber,
                                page_size: this.pageSize,
                                list_id: this.listId,
                                previous_request_id: this.requestId,
                                query_help_sell: true
                            }
                        })
                            .then((e) => {
                                if (e && e.result) {
                                    var { hasMore: t, listId: s, requestId: i } = e.result;
                                    this.listId = s;
                                    this.requestId = i;
                                    var a = this.formatList(e.result);
                                    var n = {
                                        hotFeedsBHasMore: t,
                                        hotFeedsBLoading: false
                                    };
                                    1 === this.pageNumber ? (n.hotFeedsListBData = a) : (n.hotFeedsListBData = this.hotFeedsListBData.concat(a));
                                    if (t) {
                                        this.pageNumber++;
                                    }
                                    this.s(n);
                                }
                            })
                            .catch((e) => {
                                this.s({
                                    hotFeedsBHasMore: false,
                                    hotFeedsBLoading: false
                                });
                                this.$showToast({
                                    title: e.errMsg
                                });
                            }));
                },
                bt(e) {
                    var { activityNo: t } = (0, i.g)(e);
                    this.s({
                        hotShowShare: true,
                        hotShareParams: {
                            shareScene: 9,
                            collectionActivityNo: t || '',
                            path: i.L.activity,
                            params: {
                                collection_activity_no: t || ''
                            }
                        }
                    });
                },
                bu() {
                    this.s({
                        hotShowShare: false,
                        hotShareParams: {}
                    });
                }
            }
        });
        var app = getApp();
        var { navBarHeight: y } = (0, i.H)();
        var L = Object.values(i.h_);
        var S = {
            VIRTUAL_GROUP: 7949744,
            SUBSCRIBE_GUIDE_BAR: 8054121
        };
        var I = ['ktt_order_verification', 'ktt_logistics_inform_c', 'ktt_discount_inform_c', 'ktt_system_inform_c'];
        (0, i.f_)({
            MAIN_TAB: true,
            pageProperties: i.ia,
            globalProxySync: true,
            initProperties: {
                initRoleType: 'isS',
                maxTryLoginTimes: 4,
                currentLoginTime: 0,
                hadInitChat: false,
                transferChatSelectedMap: {},
                reSignInIng: false,
                conversationsMap: void 0,
                autoTransfer: void 0,
                imsdk: void 0,
                subscribeGuideComp: null,
                cancelHostIdUpdate: void 0
            },
            behaviors: [
                (0, i.bI)({
                    mapState: {
                        userInfo: i.bL,
                        msgboxChatInfo: i.hZ
                    },
                    options: {
                        updateOrigin: false
                    }
                }),
                d,
                i.cj,
                m,
                f,
                i.ib,
                i.eg,
                i.eb,
                i.ic,
                i.dF,
                b
            ],
            data: {
                $bigCommanderUserNo: '',
                ACTION_PROP: i.bJ,
                isB: '',
                WARNING_HEIGHT: i.id,
                GROUP_COMMANDER: i.i3,
                GROUP_MEMBER: i.i2,
                conversations: [],
                systemConv: [],
                hasHotCake: false,
                isSelf: true,
                tracking: S,
                navBarHeight: y,
                noConversations: false,
                collectionConvLength: 0,
                unreadCollectionConvLength: 0,
                currentRoleType: 'isS',
                roleOptions: i.ie,
                collectConversations: [],
                showHotCake: true,
                offset: 0,
                hasMore: false,
                freqShowStore: {
                    systemMsgTips: {
                        show: false,
                        showCount: 5,
                        frequency: 2
                    },
                    showChatSettingTips: {
                        show: false,
                        priority: 1
                    },
                    showChatTransferTips: {
                        show: false,
                        priority: 2
                    }
                },
                $gray: {
                    addOfficialEntrance: 0
                },
                officialChatMsg: {},
                initLoadFinish: false,
                noDisturbUserNoListB: [],
                noDisturbUserNoListC: [],
                noDisturbInnerNoticeList: [],
                hasNoDisturbLoadedB: false,
                hasNoDisturbLoadedC: false,
                manualTransferring: false,
                triggerSubscribe: false,
                showSubscribeBar: false,
                subscribeTimes: 0,
                totalSubscribeTimes: 20,
                alwayRejectSubscribeMessage: false,
                showSupplyGroupSubscribeDialog: false,
                cSystemConv: [],
                cNoDisturbInnerNoticeListL: []
            },
            methods: {
                onShow: (0, i._)(function () {
                    var e;
                    var that = this;
                    that.$hasShow ||
                        that.checkShowProfileDialog({
                            profileScene: 'chatCenterOnShow'
                        });
                    that.searchValue || (that.loadSystemConversation(), that.getSystemConversationListByType());
                    if (that.$bigCommanderUserNo) {
                        (0, i.i7)(that.$bigCommanderUserNo);
                    }
                    null === (e = that.updateStoreRedPoint) || void 0 === e || e.call(that);
                    if (that.$hasShow) {
                        that.s({
                            hasNoDisturbLoadedB: false,
                            hasNoDisturbLoadedC: false
                        });
                        that.K0('onShow');
                        that.checkSettingBackCaptainSubscribe();
                    }
                    return (0, i.d)(
                        function () {
                            if ('isB' === that.currentRoleType) {
                                return (0, i.f)(that.gW(), function () {
                                    i.J.trigger(269, that.g0.bind(that));
                                    i.J.trigger(270);
                                });
                            }
                        },
                        function () {
                            that.aI({
                                maxShowNum: 1
                            });
                            return (0, i.f)(that.aJ(), function () {
                                return (0, i.f)(that.checkFrequencyShow('systemMsgTips'), function () {
                                    if ((0, i.k)(that.freqShowStore, 'systemMsgTips.show')) {
                                        setTimeout(() => {
                                            if (that.hideFrequencyShow) {
                                                that.hideFrequencyShow('systemMsgTips');
                                            }
                                        }, 5000);
                                    }
                                    !that.$getCurrentProxyUserNo() || that.isB || that.reSignInIng || 'isC' !== that.currentRoleType || that._handleTabChange('isB');
                                    that.gX();
                                });
                            });
                        }
                    );
                }),
                onLoad() {
                    this.Lh();
                },
                onSignIn: (0, i._)(function () {
                    var that = this;
                    that.reSignInIng = true;
                    return (0, i.f)(that.getInitRoles(), function () {
                        that.gM();
                        if ('isS' !== that.currentRoleType) {
                            return (0, i.d)(
                                function () {
                                    if ('isB' === that.currentRoleType) {
                                        return (0, i.a8)(that.gW());
                                    }
                                },
                                function () {
                                    that.preInitChat();
                                    that.initChat();
                                    that.reSignInIng = false;
                                    (0, i.K)({
                                        type: 'chat_enter_chat_center',
                                        tags: {
                                            ChatEnterChatCenter: true
                                        }
                                    });
                                    i.J.cancel(162);
                                    i.J.listen(162, (t) => {
                                        if (that.imsdk && !that.searchValue) {
                                            var s = (0, i.k)(t, 'needUpdateMsg.message') || {};
                                            that.K8({
                                                message: s,
                                                isFromDetail: true
                                            });
                                        }
                                    });
                                    that.$infoByBatch({
                                        name: 'chatcenterincoming',
                                        data: {}
                                    });
                                    that.onSystemMsg();
                                    that.K0('onSignIn');
                                    that.Ll();
                                }
                            );
                        }
                    });
                }),
                onSign() {},
                onHide() {
                    this.Lg();
                },
                onUnload() {
                    this.Lg();
                    i.J.cancel(162);
                    i.J.cancel(188);
                    i.J.cancel(278);
                    i.J.cancel(256);
                    if (this.imsdk && this.imsdk.socket && this.imsdk.close) {
                        this.imsdk.close(true);
                    }
                    app.globalData.imsdk = null;
                    this.$infoByBatch({
                        name: 'chatcenterleaving',
                        data: {}
                    });
                },
                KW: (0, i._)(function (e) {
                    var that = this;
                    var { index: s, convId: a, productIndex: n } = (0, i.g)(e);
                    var { isB: o } = that;
                    return (0, i.D)(function () {
                        if (!o && 0 === s) {
                            return (0, i.f)(
                                that.$showModal({
                                    title: '确定删除消息吗？',
                                    content: '删除后将无法恢复哦'
                                }),
                                function (e) {
                                    if (e.confirm) {
                                        that.KY(a, n);
                                    }
                                }
                            );
                        }
                        0 === s ? that.K5(e) : that.KX(e);
                    });
                }),
                getConverId(e) {
                    return this.$baseRequest(
                        s(
                            s({}, i.ig),
                            {},
                            {
                                data: {
                                    user_type: i.i3,
                                    user_no: e,
                                    activity_user_no: this.$bigCommanderUserNo
                                }
                            }
                        )
                    );
                },
                KX: (0, i._)(function (t) {
                    var a;
                    var that = this;
                    var { productIndex: o } = (0, i.g)(t);
                    var { convId: r } = (0, i.g)(t);
                    var c = that.conversations[o] || {};
                    c.show = false;
                    return (0, i.o)(function () {
                        return (0, i.d)(
                            function () {
                                if (!r) {
                                    return (0, i.f)(that.getConverId(c.convUid), function (e) {
                                        r = (0, i.k)(e, 'result.convId') || '';
                                        a = true;
                                    });
                                }
                            },
                            function () {
                                return (0, i.f)(
                                    that.$baseRequest(
                                        s(
                                            s({}, i.iq),
                                            {},
                                            {
                                                header: {},
                                                data: {
                                                    conv_id: r,
                                                    mark_type: c.isCollected ? 20 : 10
                                                }
                                            }
                                        )
                                    ),
                                    function (t) {
                                        if (t.success) {
                                            c.isCollected
                                                ? (that.s({
                                                      collectionConvLength: --that.collectionConvLength
                                                  }),
                                                  (0, i.k)(c, 'convInfo.unreadCount') &&
                                                      that.s({
                                                          unreadCollectionConvLength: --that.unreadCollectionConvLength
                                                      }))
                                                : (that.s({
                                                      collectionConvLength: ++that.collectionConvLength
                                                  }),
                                                  (0, i.k)(c, 'convInfo.unreadCount') &&
                                                      that.s({
                                                          unreadCollectionConvLength: ++that.unreadCollectionConvLength
                                                      }));
                                            if (a) {
                                                var { conversations: s } = that;
                                                if (that.conversationsMap) {
                                                    delete that.conversationsMap[c.convUid];
                                                }
                                                return void that.s({
                                                    conversations: s.filter((e, t) => t !== +o)
                                                });
                                            }
                                            c.isCollected = !c.isCollected;
                                            that.s(e({}, 'conversations[' + o + ']', c));
                                        }
                                    }
                                );
                            }
                        );
                    }, i.q);
                }),
                KY: (0, i._)(function (e, t) {
                    var a;
                    var that = this;
                    var { conversations: o } = that;
                    var r = o[t] || {};
                    var c = (0, i.k)(r, 'message.msgId');
                    return (0, i.G)(
                        (0, i.o)(function () {
                            return (0, i.f)(
                                that.$baseRequest(
                                    s(
                                        s({}, i.ir),
                                        {},
                                        {
                                            header: {},
                                            data: {
                                                conv_id: e,
                                                msg_id: c
                                            }
                                        }
                                    )
                                ),
                                function (e) {
                                    if (e.success) {
                                        (0, i.h)({
                                            title: '删除成功',
                                            icon: 'none'
                                        });
                                        var t = (0, i.k)(r, 'convInfo.unreadCount');
                                        (0, i.c5)(r, 'convInfo.unreadCount', 0);
                                        r.deleted = true;
                                        that.KZ();
                                        if (t > 0) {
                                            (0, i.i7)(that.$bigCommanderUserNo);
                                            null === (a = that.updateStoreRedPoint) || void 0 === a || a.call(that);
                                        }
                                    } else {
                                        (0, i.h)({
                                            title: '删除失败，请重试',
                                            icon: 'none'
                                        });
                                    }
                                }
                            );
                        }, i.q)
                    );
                }),
                KZ() {
                    var e = (this.conversationsMap ? Object.values(this.conversationsMap) : []).filter((e) => !e.deleted);
                    e.sort((e, t) => t.message.ts - e.message.ts);
                    this.s({
                        conversations: e
                    });
                },
                K0: (0, i._)(function (t) {
                    var that = this;
                    var { userInfo: a, currentRoleType: n } = that;
                    var o = 'isB' === n;
                    var r = o ? '/api/ktt_chat/switch/bis/batch_query/switch/managed_uid' : '/api/ktt_chat/switch/batch_query/switch/managed_uid';
                    return (0, i.o)(function () {
                        if (!o || that.$bigCommanderUserNo) {
                            return (0, i.f)(
                                that.$baseRequest({
                                    url: r,
                                    convertToCamel: true,
                                    convertRequestToSnake: true,
                                    data: {
                                        managerUid: o ? decodeURIComponent(that.$bigCommanderUserNo) : a.userNo,
                                        switchType: i.is.NO_DISTURB,
                                        isOpened: true
                                    }
                                }),
                                function (t) {
                                    var i = o ? 'noDisturbUserNoListB' : 'noDisturbUserNoListC';
                                    var a = o ? 'hasNoDisturbLoadedB' : 'hasNoDisturbLoadedC';
                                    that.s(e(e({}, '' + i, t.result.userNoList), '' + a, true));
                                }
                            );
                        }
                        that.$infoByBatch({
                            name: 'switch/managed_uid 找不到userNo',
                            data: {
                                userInfo: a,
                                source: t
                            }
                        });
                    }, i.q);
                }),
                preInitChat() {
                    this.$showLoading({
                        title: '正在加载...'
                    });
                    this.K2();
                },
                onPageScroll(e) {
                    this.g1(e.scrollTop);
                },
                K1: (0, i.bX)(function () {
                    var that = this;
                    this.currentLoginTime = this.currentLoginTime + 1;
                    var t = this.currentLoginTime;
                    (0, i.ih)({
                        success: (0, i._)(function (s) {
                            var a = s.access_token;
                            var n = s.uid;
                            if (t === that.currentLoginTime) {
                                if (that.imsdk.socket) {
                                    that.imsdk.socket.updateInfo({
                                        uid: String(n),
                                        accesstoken: a
                                    });
                                }
                                return (0, i.f)(that.getInitRoles(), function () {
                                    that.preInitChat();
                                    that.initChat({
                                        uid: n,
                                        accesstoken: a
                                    });
                                });
                            }
                        })
                    });
                }, 2500),
                initChat(e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    var that = this;
                    var { userInfo: a = {}, isB: n, selectedChatStatus: o } = this;
                    var { access_token: r = '', uid: c = '', userNo: d = '' } = a;
                    var h = 'test' === i.aC.env ? 'development' : 'production';
                    if (n) {
                        this.K3();
                        if ('unread' === o) {
                            this.gV();
                        }
                    }
                    var u = s(
                        s({}, i.ii),
                        {},
                        {
                            mode: h,
                            projectName: i.ij,
                            userType: n ? i.i3 : i.i2,
                            uid: e.uid || c,
                            userNo: d,
                            accessToken: e.accesstoken || r,
                            onmsg: (e) => {
                                this.$infoByBatch({
                                    name: 'onmsg',
                                    data: {
                                        message: e
                                    }
                                });
                                var t = (0, i.k)(e, 'to.host_id');
                                if (!t || t === this.$bigCommanderUserNo || !n) {
                                    (0, i.K)({
                                        type: 'chat_receive_msg_status',
                                        tags: {
                                            ChatReceiveMsgStatus: true,
                                            OnMsgChatTemplateName: (0, i.k)(e, 'template_name')
                                        }
                                    });
                                    var s = false;
                                    if (L.includes(e.type)) {
                                        s = true;
                                    }
                                    this.K8({
                                        message: e,
                                        isFromAutoTrans: true,
                                        isFromDetail: false,
                                        needAddUnread: s
                                    });
                                }
                            },
                            onsystem: (e) => {
                                i.J.trigger(163, {
                                    type: 'onsystem',
                                    systenMsg: e
                                });
                            },
                            onerror: (e) => {
                                (0, i.K)({
                                    type: 'chat_receive_msg_status',
                                    tags: {
                                        ChatReceiveMsgStatus: false
                                    }
                                });
                                i.J.trigger(163, {
                                    type: 'onerror',
                                    e: e
                                });
                                if ([40001, 1001].includes(e.errorCode || e.error_code)) {
                                    this.$infoByBatch({
                                        name: 'chatCenterRelogin',
                                        data: {
                                            error: e.errorCode || e.error_code
                                        }
                                    });
                                    if (this.currentLoginTime < this.maxTryLoginTimes) {
                                        this.K1();
                                    }
                                }
                                this.$infoByBatch({
                                    name: 'onerror',
                                    data: {
                                        error: e
                                    }
                                });
                            },
                            onlogin: () => {
                                this.g0();
                            },
                            onclose: () => {
                                this.$infoByBatch({
                                    name: 'onclose',
                                    data: {}
                                });
                            },
                            onconversations: (0, i._)(function (e, s) {
                                var a;
                                var { hasMore: n, offset: o, type: r } = s;
                                that.$infoByBatch({
                                    name: 'onconversations'
                                });
                                that.$hideLoading();
                                return (0, i.D)(function () {
                                    if (Array.isArray(e)) {
                                        return (0, i.d)(
                                            function () {
                                                if (e.filter((e) => (0, i.k)(e, 'convInfo.unreadCount') > 0).length) {
                                                    return (0, i.a8)(null === (a = that.updateStoreRedPoint) || void 0 === a ? void 0 : a.call(that));
                                                }
                                            },
                                            function () {
                                                if (r === i.ix) {
                                                    that.K9();
                                                }
                                                that.handleNewConversation(e);
                                                var s = {
                                                    hasMore: n,
                                                    offset: o + 1
                                                };
                                                if (0 === o) {
                                                    s.initLoadFinish = true;
                                                }
                                                that.s(s);
                                                i.J.trigger(163, {
                                                    type: 'onconversations',
                                                    conversations: e
                                                });
                                            }
                                        );
                                    }
                                });
                            })
                        }
                    );
                    if (this.imsdk && this.imsdk.socket) {
                        u.titanInstance = this.imsdk.socket;
                    }
                    if (n) {
                        if (!this.$bigCommanderUserNo) {
                            this.$infoByBatch({
                                name: '我是团长缺少hostid: no hostId',
                                data: {
                                    message: '' + this.$query
                                }
                            });
                            return void this.$hideLoading();
                        }
                        u.hostId = this.$bigCommanderUserNo;
                    }
                    try {
                        if (this.imsdk && this.imsdk.socket) {
                            this.imsdk.removeTitanListener();
                        }
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                    }
                    this.imsdk = new i.ik(u);
                    app.globalData.imsdk = this.imsdk;
                },
                handleNewConversation(e, t) {
                    if (void 0 === e) {
                        e = [];
                    }
                    var { isCollected: s, isUnreadListItem: a } = void 0 === t ? {} : t;
                    this.conversationsMap = this.conversationsMap || {};
                    var n = [];
                    e.forEach((e) => {
                        if (13 !== e.convUserType) {
                            var t = (0, i.k)(e, 'message.to.host_id');
                            if (t && t !== this.$bigCommanderUserNo && this.isB) {
                                return;
                            }
                            e.message = e.message || {};
                            var o = this.conversationsMap[e.convId] || this.conversationsMap[e.convUid];
                            if (s) {
                                e.isCollected = true;
                            }
                            if (a) {
                                e.isUnreadListItem = true;
                                if (o) {
                                    o.isUnreadListItem = true;
                                }
                            }
                            if (!o || s) {
                                if (Object.prototype.hasOwnProperty.call(e, 'currentReceivedCs')) {
                                    var { nickname: r } = e.currentReceivedCs;
                                    e.message = {
                                        content: '该会话正在由客服【' + (r.length > 4 ? r.substr(0, 4) + '...' : r) + '】接待',
                                        type: 0
                                    };
                                }
                                e.message = this.Lc(e.message);
                                this.conversationsMap[e.convId || e.convUid] = e;
                            } else {
                                o === this.conversationsMap[e.convUid] && o.isCollected
                                    ? ((e.isCollected = true), (e.message = this.Lc(e.message)), (this.conversationsMap[e.convId] = e), delete this.conversationsMap[e.convUid])
                                    : (this.conversationsMap[e.convId] = o);
                            }
                            n.push(e.convUid);
                        }
                    });
                    var o = (this.conversationsMap ? Object.values(this.conversationsMap) : []).filter((e) => !e.deleted);
                    o.sort((e, t) => t.message.ts - e.message.ts);
                    this.s({
                        conversations: o,
                        noConversations: o && 0 === o.length
                    });
                    this.g2(n);
                },
                scrollToBottom() {
                    this.s({
                        scrollTop: 999999999
                    });
                },
                K2() {
                    var { currentRoleType: e } = this;
                    if ('isB' !== e) {
                        this.s({
                            manualTransferring: false
                        });
                    }
                    this.conversationsMap = {};
                    this.s({
                        conversations: [],
                        collectionConvLength: 0,
                        unreadCollectionConvLength: 0
                    });
                    if (this.imsdk && this.imsdk.socket) {
                        this.imsdk.removeTitanListener();
                    }
                },
                closeSystemTips() {
                    this.s({
                        hasHotCake: false
                    });
                },
                K3: (0, i._)(function () {
                    var that = this;
                    var t = {
                        page: 1,
                        size: 50,
                        host_user_no: that.$bigCommanderUserNo
                    };
                    return (0, i.G)(
                        (0, i.o)(function () {
                            return (0, i.f)(
                                that.$baseRequest(
                                    s(
                                        s({}, i.it),
                                        {},
                                        {
                                            header: {},
                                            data: s({}, t)
                                        }
                                    )
                                ),
                                function (t) {
                                    t = t || {};
                                    var { convList: s = [] } = t.result || {};
                                    that.handleNewConversation(s, {
                                        isCollected: true
                                    });
                                    if (s && s.length) {
                                        that.s({
                                            collectionConvLength: s.length
                                        });
                                        var i = s.filter((e) => e.convInfo.unreadCount);
                                        if (i.length) {
                                            that.s({
                                                unreadCollectionConvLength: i.length
                                            });
                                        }
                                    }
                                }
                            );
                        }, i.q)
                    );
                }),
                onTabChange(e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    if (e.roleType) {
                        this._handleTabChange(e.roleType);
                    } else {
                        var { item: t = {} } = (0, i.g)(e);
                        var { type: s } = t;
                        this._handleTabChange(s);
                    }
                    if ((e.roleType && 'isC' === e.roleType) || 'isC' === (0, i.g)(e).item.type) {
                        this.s({
                            hotFeedsListData: []
                        });
                        this.reloadOrderList();
                    }
                    if ((e.roleType && 'isB' === e.roleType) || 'isB' === (0, i.g)(e).item.type) {
                        this.s({
                            hotFeedsListBData: []
                        });
                        this.gO();
                    }
                    (0, i.i4)();
                },
                K4() {
                    this.hideFrequencyShow('systemMsgTips');
                },
                K5: (0, i._)(function (t) {
                    var that = this;
                    var { productIndex: n, convId: o } = (0, i.g)(t);
                    var { access_token: r = '' } = that.userInfo || {};
                    var c = that.conversations[n] || {};
                    var d = (0, i.k)(c, 'convInfo.unreadCount');
                    var h = (0, i.k)(c, 'message.msgId');
                    c.show = false;
                    if (h) {
                        return (0, i.D)(function () {
                            if (!d) {
                                return (0, i.G)(
                                    (0, i.o)(function () {
                                        var t = {
                                            'User-Type': i.i3,
                                            'Client-Type': 4,
                                            'host-id': that.$bigCommanderUserNo,
                                            accesstoken: r
                                        };
                                        return (0, i.f)(
                                            that.$baseRequest(
                                                s(
                                                    s({}, i.iy),
                                                    {},
                                                    {
                                                        header: t,
                                                        data: {
                                                            convId: o
                                                        }
                                                    }
                                                )
                                            ),
                                            function (t) {
                                                t.success
                                                    ? ((0, i.c5)(c, 'convInfo.unreadCount', 1), that.s(e({}, 'conversations[' + n + ']', c)), (0, i.i7)(that.$bigCommanderUserNo))
                                                    : (0, i.h)({
                                                          title: '标记失败',
                                                          icon: 'none'
                                                      });
                                            }
                                        );
                                    }, i.q)
                                );
                            }
                            that.K6({
                                targetConvIndex: n
                            });
                        });
                    }
                }),
                K6(t) {
                    var { targetConvIndex: s, conversation: a } = t;
                    a || (a = this.conversations[s]);
                    var n = a.convId;
                    var o = a.message.msgId;
                    this.imsdk.setMarkRead({
                        convId: n,
                        msgId: o
                    });
                    (0, i.c5)(a, 'convInfo.unreadCount', 0);
                    if (void 0 !== s) {
                        this.s(e({}, 'conversations[' + s + ']', a));
                    }
                    (0, i.i7)(this.$bigCommanderUserNo);
                },
                _handleTabChange(e) {
                    var { selectedChatStatus: t, hasNoDisturbLoadedB: s, hasNoDisturbLoadedC: a } = this;
                    if ('isB' === e && 'unread' === t) {
                        this.s({
                            unreadHasMore: false,
                            pageNum: 1,
                            fetchSign: ''
                        });
                    }
                    this.s({
                        isB: 'isB' === e,
                        currentRoleType: e,
                        conversations: [],
                        hasMoreLeaderGroup: true,
                        isLoadingLeaderGroup: false,
                        searchValue: '',
                        hasMore: false,
                        offset: 0,
                        initLoadFinish: 'isS' === e
                    });
                    if ('isS' === e) {
                        this.K7();
                    } else {
                        try {
                            this.preInitChat();
                            this.initChat();
                            this.g0();
                        } catch (e) {
                            console.log('CatchClause', e);
                            console.log('CatchClause', e);
                            this.$error({
                                e: e,
                                msg: 'set localStorage fail'
                            });
                        }
                    }
                    (0, i.i7)(this.$bigCommanderUserNo);
                    if (('isB' === e && !s) || ('isC' === e && !a)) {
                        this.K0('_handleTabChange');
                    }
                },
                getInsertedSystemConv(e, t) {
                    try {
                        if ((0, i.aE)(t)) {
                            return e;
                        }
                        var s = e.findIndex((e) => 'ktt_official_message_inform' === e.accountId);
                        -1 === s ? e.push(t) : (e[s] = t);
                        return e;
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                        this.$error({
                            e: e,
                            msg: 'getInsertedSystemConv error'
                        });
                    }
                    return e;
                },
                K7() {
                    if (this.$gray.addOfficialEntrance) {
                        (0, i.il)().then((e) => {
                            var t = (0, i.k)(e, 'result.convId');
                            if (t) {
                                (0, i.im)({
                                    convId: t
                                }).then((e) => {
                                    var t;
                                    var s;
                                    var i;
                                    var n;
                                    var o;
                                    var r;
                                    var c =
                                        (null === (s = null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.convInfo) || void 0 === s
                                            ? void 0
                                            : s.unreadCount) || 0;
                                    var d =
                                        (null === (n = null === (i = null == e ? void 0 : e.result) || void 0 === i ? void 0 : i.message) || void 0 === n ? void 0 : n.ts) ||
                                        Date.now() / 1000;
                                    var h = null === (r = null === (o = null == e ? void 0 : e.result) || void 0 === o ? void 0 : o.message) || void 0 === r ? void 0 : r.content;
                                    if (h) {
                                        var u = {
                                            accountId: 'ktt_official_message_inform',
                                            convInfo: {
                                                avatar: 'https://promotion.pddpic.com/promo/ktt/wx/21cf.png.slim.png',
                                                name: '官方客服',
                                                unreadCount: c
                                            },
                                            message: {
                                                time: a.formateDate(d),
                                                content: h
                                            }
                                        };
                                        var l = this.getInsertedSystemConv(this.systemConv, u);
                                        this.s({
                                            systemConv: l,
                                            officialChatMsg: u
                                        });
                                    }
                                });
                            }
                        });
                    }
                },
                checkSettingBackCaptainSubscribe: (0, i._)(function () {
                    var e;
                    var that = this;
                    return (0, i.f)(that.settingBackSubscribeStatusChange([p]), function (s) {
                        var [i] = s;
                        var { showSupplyGroupSubscribeDialog: a } = that;
                        if (i && a) {
                            that.$showToast({
                                title: '设置成功，请点击订阅'
                            });
                            that.s({
                                showSupplyGroupSubscribeDialog: false
                            });
                            var n = that.getSubscribeGuideComp();
                            if (n && (null === (e = null == n ? void 0 : n.data) || void 0 === e ? void 0 : e.showSubscribeGuidePanel)) {
                                null == n || n.switchGuidePanel();
                            }
                        }
                    });
                }),
                tf(e) {
                    var { showSubscribeGuide: t } = (0, i.g)(e);
                    this.s({
                        showSupplyGroupSubscribeDialog: t
                    });
                },
                getSubscribeGuideComp() {
                    this.subscribeGuideComp || (this.subscribeGuideComp = this.zpSelectComponent('#subscribeGuide'));
                    return this.subscribeGuideComp;
                },
                K8(e) {
                    var t;
                    var { message: a = {}, isFromAutoTrans: n = false, isFromDetail: o = false, needAddUnread: r = false } = void 0 === e ? {} : e;
                    if (1001 !== a.type || !n) {
                        var c = this.Lc(a);
                        var d = this.conversationsMap[c.convId];
                        var h = true;
                        if (a.type === i.io && a.info && a.info.msg_id < d.message.msgId) {
                            h = false;
                        }
                        if (d) {
                            if (d.deleted) {
                                d.deleted = false;
                            }
                            if (o) {
                                d.convInfo = s(
                                    s({}, d.convInfo),
                                    {},
                                    {
                                        unreadCount: 0
                                    }
                                );
                            }
                            if (r && (0, i.k)(c, 'from.hostId') !== this.$bigCommanderUserNo && d.message.msgId < c.msgId) {
                                d.convInfo = s(
                                    s({}, d.convInfo),
                                    {},
                                    {
                                        unreadCount: (d.convInfo.unreadCount || 0) + 1
                                    }
                                );
                                var { isB: u, noDisturbUserNoListB: l, noDisturbUserNoListC: g } = this;
                                (u ? l : g).includes(d.convUid) ||
                                    ((0, i.ip)({
                                        baseParam: this.msgboxChatInfo,
                                        addCount: 1,
                                        type: u ? i.i3 : i.i2
                                    }),
                                    null === (t = this.updateStoreRedPoint) || void 0 === t || t.call(this));
                            }
                            if (h) {
                                d.message = c;
                            }
                        }
                        this.KZ();
                        i.J.trigger(163, {
                            type: 'onmsg',
                            message: a
                        });
                    }
                },
                K9() {
                    var { convId: e, from: t, fromUserNo: s, roleType: i } = this.$query;
                    var { isB: a } = this;
                    if (e && 'wx' === t && (('1' === i && a) || ('2' === i && !a))) {
                        this.La({
                            convId: decodeURIComponent(e),
                            convUid: s
                        });
                    }
                },
                K_(e) {
                    var { conversation: t } = (0, i.g)(e);
                    'ktt_official_message_inform' === (null == t ? void 0 : t.accountId)
                        ? (0, i.es)()
                        : 'ktt_group_chat' === (null == t ? void 0 : t.accountId)
                        ? ((0, i.O)({
                              url: i.L.captainChatGroup
                          }),
                          this.$click({
                              page_el_sn: S.VIRTUAL_GROUP
                          }))
                        : this.La(t);
                },
                La(e) {
                    var { isB: t, userTagsMap: s } = this;
                    var a = e.convUid;
                    return 'systemMsg' === e.messageType
                        ? this.Lb(e)
                        : (this.$eventChannel.cancel(279),
                          this.$eventChannel.emitPromise(279, s[e.convUid] || null),
                          t
                              ? void (0, i.Y)({
                                    toUserNo: a,
                                    convId: e.convId
                                })
                              : (0, i.gr)({
                                    toUserNo: a,
                                    convId: e.convId
                                }));
                },
                Lb(e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    var { accountId: t, convInfo: s, hasLeaf: a, leafConvList: n } = e;
                    if (a && (null == n ? void 0 : n.length)) {
                        var o = this.Le(n);
                        i.J.trigger(346, {
                            convInfo: s,
                            noticeList: o
                        });
                        return void (0, i.O)({
                            url: i.L.systemChatDetail,
                            params: {
                                asLeaf: true,
                                accountId: t
                            }
                        });
                    }
                    var { noDisturb: r } = s || {};
                    var c = {
                        accountId: t,
                        noDisturb: r
                    };
                    (0, i.O)({
                        url: i.L.systemChatDetail,
                        params: c
                    });
                },
                Lc: (e) => (e && e.ts && (e.time = a.formateDate(e.ts, 'YYYY年MM月DD日')), (0, i.gA)(e)),
                Ld: (0, i.bM)(
                    (0, i._)(function () {
                        var that = this;
                        var { offset: t, hasMore: s, selectedChatStatus: a, currentRoleType: n } = that;
                        return 'isS' === n
                            ? that.s({
                                  hasMore: false
                              })
                            : 'isB' === n && 'unread' === a
                            ? that.fetchUnReadMsg()
                            : s
                            ? (that.imsdk &&
                                  that.imsdk
                                      .getConversationList({
                                          offset: t,
                                          size: i.iu
                                      })
                                      .then((s) => {
                                          var i = s.data;
                                          that.handleNewConversation(i);
                                          that.s({
                                              offset: t + 1,
                                              hasMore: s.hasMore,
                                              initLoadFinish: true
                                          });
                                      })
                                      .catch((t) => {
                                          that.s({
                                              hasMore: false,
                                              initLoadFinish: true
                                          });
                                          that.$error({
                                              e: t,
                                              msg: 'load more conversations failed!'
                                          });
                                      }),
                              (0, i.f)())
                            : void 0;
                    })
                ),
                loadSystemConversation: (0, i._)(function () {
                    var that = this;
                    return (0, i.G)(
                        (0, i.o)(
                            function () {
                                return (0, i.f)(
                                    that.$baseRequest(
                                        s(
                                            s({}, i.iv),
                                            {},
                                            {
                                                data: {
                                                    account_id: that.$bigCommanderUserNo
                                                }
                                            }
                                        )
                                    ),
                                    function (t) {
                                        if (t) {
                                            var s = (0, i.k)(t, 'result.list') || [];
                                            var a = that.Le(s).filter((e) => -1 === I.indexOf(e.accountId));
                                            var n = null == a ? void 0 : a.filter((e) => e.noDisturb).map((e) => e.accountId);
                                            if (a.find((e) => 'ktt_daily_recommend_inform' === e.accountId)) {
                                                that.s({
                                                    hasHotCake: true
                                                });
                                            }
                                            var o = that.getInsertedSystemConv(a, that.officialChatMsg);
                                            that.s({
                                                systemConv: o,
                                                noDisturbInnerNoticeList: n,
                                                initLoadFinish: true
                                            });
                                            if ('isS' === that.currentRoleType) {
                                                that.K7();
                                            }
                                        }
                                    }
                                );
                            },
                            function () {
                                that.s({
                                    initLoadFinish: true
                                });
                            }
                        )
                    );
                }),
                Le: (e) =>
                    e.map((e) => {
                        var t;
                        var n;
                        var o;
                        return s(
                            s({}, e),
                            {},
                            {
                                chatTypeId: 13,
                                convUserType: 9,
                                messageType: 'systemMsg',
                                accountId: (0, i.k)(e, 'noticeAccount.accountId'),
                                convUid: (0, i.k)(e, 'noticeAccount.accountId'),
                                hasLeaf: (0, i.k)(e, 'noticeAccount.hasLeaf'),
                                time: a.formateDate(((null == e ? void 0 : e.latestPushTimeMs) || 0) / 1000),
                                noDisturb: e.noDisturb || false,
                                convInfo: {
                                    avatar: null === (t = null == e ? void 0 : e.noticeAccount) || void 0 === t ? void 0 : t.avatar,
                                    name: null === (n = null == e ? void 0 : e.noticeAccount) || void 0 === n ? void 0 : n.nickname,
                                    nickname: null === (o = null == e ? void 0 : e.noticeAccount) || void 0 === o ? void 0 : o.nickname,
                                    unreadCount: e.unreadCount,
                                    noDisturb: e.noDisturb
                                },
                                message: {
                                    type: 0,
                                    content: e.latestDigest,
                                    ts: e.latestPushTime,
                                    time: a.formateDate(((null == e ? void 0 : e.latestPushTimeMs) || 0) / 1000)
                                }
                            }
                        );
                    }),
                onSystemMsg() {
                    i.J.listen(188, (e) => {
                        var t = this.Le([e]);
                        if (t && t.length) {
                            var s = t[0] || {};
                            var { systemConv: i } = this;
                            i.forEach((e) => {
                                if (e.accountId === s.accountId) {
                                    e = t;
                                }
                            });
                            this.s({
                                systemConv: i
                            });
                        }
                    });
                    i.J.listen(278, (e) => {
                        var t;
                        var { accountId: s, noDisturbActive: i } = e;
                        var { noDisturbInnerNoticeList: a } = this;
                        t = i ? [...a, s] : a.filter((e) => (null == e ? void 0 : e.accountId) !== s);
                        this.s({
                            noDisturbInnerNoticeList: t
                        });
                    });
                },
                goToSetting() {
                    this.hideFrequencyShow('showChatSettingTips');
                    if (this.transferMode === h.AUTO) {
                        this.hideFrequencyShow('showChatTransferTips');
                    }
                    (0, i.O)({
                        url: i.L.chatSetting,
                        params: {
                            owner_user_no: this.$bigCommanderUserNo,
                            is_b: 'isB' === this.currentRoleType,
                            from_banner_setting: 1
                        }
                    });
                    (0, i.i4)();
                },
                getInitRoles: (0, i._)(function () {
                    var that = this;
                    var { from: t, toUserNo: s, roleType: a } = that.$query;
                    var { isB: n } = that;
                    var o = 'isS';
                    var r = that.$getCurrentProxyUserNo();
                    return (0, i.A)(i.bd, function (c) {
                        var d = (0, i.k)(c || {}, 'userNo');
                        var h = '';
                        return (0, i.d)(
                            function () {
                                if ('wx' !== t) {
                                    h = r || c.userNo;
                                    return (0, i.f)((0, i.i7)(h), function (e) {
                                        var { hasLeaderConversation: t, hasMemberConversation: s } = e;
                                        t ? ((o = 'isB'), (n = true)) : s && ((o = 'isC'), (n = false));
                                    });
                                }
                                '1' === a ? ((h = s), r !== s && d !== s && that.p(s), (o = 'isB'), (n = true)) : ((h = r || c.userNo), (o = 'isC'), (n = false));
                            },
                            function () {
                                that.s({
                                    $bigCommanderUserNo: h,
                                    currentRoleType: o,
                                    isB: n
                                });
                                that.initRoleType = o;
                                return {
                                    currentRoleType: o,
                                    isB: n
                                };
                            }
                        );
                    });
                }),
                Lf() {
                    (0, i.O)({
                        url: i.L.chatSearch,
                        params: {
                            chat_search_type: this.currentRoleType
                        }
                    });
                },
                Lg() {
                    var e;
                    this._as('117', ['msgboxChatInfo'], {
                        _initRoleType: this.initRoleType,
                        ownerUserNo: null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$getCurrentUserNo()
                    });
                },
                Lh() {
                    var e;
                    var t = this._at('117');
                    if (t) {
                        var i = null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$getCurrentUserNo();
                        if (i && (null == t ? void 0 : t.ownerUserNo) === i) {
                            var { renderCache: a, _initRoleType: n } = t;
                            this.s(
                                s(
                                    s({}, a),
                                    {},
                                    {
                                        currentRoleType: n
                                    }
                                )
                            );
                        } else {
                            this._au('117');
                        }
                    }
                },
                triggerSubscribe() {
                    this.s({
                        triggerSubscribe: !this.triggerSubscribe
                    });
                    this.$click({
                        page_el_sn: S.SUBSCRIBE_GUIDE_BAR
                    });
                },
                Li() {
                    this.s({
                        showSubscribeBar: !this.showSubscribeBar
                    });
                },
                Lj() {
                    this.Li();
                    this.Lk();
                },
                updateLockSubStatus() {
                    var e = {
                        showSubscribeBar: false
                    };
                    this.Lk();
                    var { subscribeTimes: t, totalSubscribeTimes: s } = this;
                    if (t < s) {
                        var i = t + 1;
                        e.subscribeTimes = i;
                        e.repeatSubcribeShow = !(i >= s);
                        this.s(e);
                        this.$showToast({
                            title: '订阅成功'
                        });
                    }
                },
                Lk() {
                    i.w.setStorage({
                        key: '123',
                        data: {
                            validTime: (0, i.gD)()
                        }
                    });
                },
                Ll() {
                    var e = uni.getStorageSync('123');
                    if (e) {
                        var { validTime: t } = e;
                        if (Date.now() > t) {
                            this.s({
                                showSubscribeBar: true
                            });
                        }
                    } else {
                        this.s({
                            showSubscribeBar: true
                        });
                    }
                },
                closeRepeatSubscribe() {
                    this.s({
                        repeatSubcribeShow: false
                    });
                },
                handleSubscribeInfo(e) {
                    var { allReject: t } = (0, i.g)(e);
                    this.s({
                        alwayRejectSubscribeMessage: t
                    });
                },
                onShareAppMessage() {
                    return this.$share({
                        type: 9,
                        extUrlParams: {
                            _x_ref_share_src: (0, i.k)(this, 'pageProperties.page_sn') + '_sharepanel_card'
                        }
                    });
                },
                navToGroupByEvent(e) {
                    var { activityNo: t, displayType: s } = (0, i.g)(e);
                    (0, i.bK)(t, {
                        displayType: s,
                        activityParams: {
                            _x_rec_universal_src: '108'
                        }
                    });
                },
                getSystemConversationListByType: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(
                        that
                            .$baseRequest(
                                s(
                                    s({}, i.iw),
                                    {},
                                    {
                                        data: {
                                            inner_notice_account_type: 1
                                        }
                                    }
                                )
                            )
                            .catch(i.e),
                        function (t) {
                            if (t) {
                                var s = (0, i.k)(t, 'result.list') || [];
                                var a = that.Le(s);
                                var n = null == a ? void 0 : a.filter((e) => e.noDisturb).map((e) => e.accountId);
                                that.s({
                                    cSystemConv: a,
                                    cNoDisturbInnerNoticeList: n,
                                    initLoadFinish: true
                                });
                            }
                        }
                    );
                }),
                Lm: (0, i.bM)(
                    (0, i._)(function () {
                        var that = this;
                        var { currentRoleType: t, msgboxChatInfo: s } = that;
                        var { memberInnerNoticeUnreadCount: a, innerNoticeUnreadCount: n } = s;
                        if (('isC' !== t || a) && ('isS' !== t || n)) {
                            return (0, i.f)(
                                that
                                    .$baseRequest({
                                        url: '/api/ktt_gateway/message/notice/dialogue/read_all',
                                        $c: true,
                                        data: {
                                            scene: 'isC' === t ? 10 : 8
                                        }
                                    })
                                    .catch(i.e),
                                function (s) {
                                    if (null == s ? void 0 : s.success) {
                                        that.$showToast({
                                            title: '已将所有系统通知标为已读'
                                        });
                                        (0, i.i7)(that.$bigCommanderUserNo);
                                        'isC' === t ? that.getSystemConversationListByType() : that.loadSystemConversation();
                                    }
                                }
                            );
                        }
                        that.$showToast({
                            title: '暂无未读系统通知'
                        });
                    })
                ),
                forwardOfficialCustomer() {
                    (0, i.es)();
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageMain/pages/chatCenter/index.js'
    }
);
require('./packageMain/pages/chatCenter/index.js');
