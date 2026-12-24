$gwx_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx_XC_8 || [];
        function gz$gwx_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'showAuthPhoneInfo']], [3, 'showAuthPhoneType']],
                    [1, 'self']
                ]);
                Z([3, 'close']);
                Z([3, 'confirm']);
                Z([3, 'mT']);
                Z([[7], [3, 'confirmOpenType']]);
                Z([3, '去授权']);
                Z([3, '授权手机号,用于发货/售后']);
                Z([[7], [3, 'bigClass']]);
                Z([3, 'checkboxChange']);
                Z([[7], [3, 'checkItems']]);
                Z([[7], [3, 'kttIsAgree']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'showAuthPhoneInfo']], [3, 'showAuthPhoneType']],
                    [1, 'admin']
                ]);
                Z(z[1]);
                Z([3, 'act']);
                Z([3, 'dd']);
                Z([3, 'aspectFill']);
                Z([3, '96']);
                Z([[6], [[6], [[7], [3, 'showAuthPhoneInfo']], [3, 'userInfo']], [3, 'avatar']]);
                Z([3, 'm4']);
                Z([[6], [[7], [3, 'showAuthPhoneInfo']], [3, 'showAuthPhoneQrUrl']]);
                Z([3, 'm1']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1;
        }
        function gz$gwx_XC_8_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '||'],
                    [[7], [3, 'showStaus']],
                    [
                        [2, '&&'],
                        [[7], [3, 'noFilter']],
                        [[6], [[7], [3, 'checkItems']], [3, 'length']]
                    ]
                ]);
                Z([3, 'checkboxChange']);
                Z([3, 'gs']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'checked']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hasChecked']]
                        ]
                    ],
                    [[7], [3, 'toast']]
                ]);
                Z([[7], [3, 'checkItems']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'noFilter']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'protocolStaus']], [[7], [3, 'item']]]
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_2);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_2;
        }
        function gz$gwx_XC_8_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'dp external-class']);
                Z([[7], [3, 'preText']]);
                Z([3, 'preText']);
                Z([[7], [3, 'showTime']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showDay']],
                    [[7], [3, 'day']]
                ]);
                Z([[7], [3, 'showHour']]);
                Z([[7], [3, 'afterText']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_3);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_3;
        }
        function gz$gwx_XC_8_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_4 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'visible']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_4);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_4;
        }
        function gz$gwx_XC_8_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_5 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'useNew']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_5);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_5;
        }
        function gz$gwx_XC_8_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_6 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_6);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_6;
        }
        function gz$gwx_XC_8_7() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_7) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_7;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_7 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '?:'],
                    [[7], [3, 'canBgClose']],
                    [1, 'closeDialog'],
                    [1, '']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'disableScroll']],
                    [1, 'move'],
                    [1, '']
                ]);
                Z([3, 'bcr ex-cls-bg-class']);
                Z([3, 'move']);
                Z([
                    a,
                    [3, 'bcs '],
                    [
                        [2, '?:'],
                        [[7], [3, 'useDefaultBg']],
                        [1, 'bur'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'styles']]);
                Z([[7], [3, 'showClose']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_7);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_7;
        }
        function gz$gwx_XC_8_8() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_8) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_8;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_8 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
                Z([3, 'qg']);
                Z([
                    a,
                    [3, 'dw '],
                    [
                        [2, '?:'],
                        [[7], [3, 'v2']],
                        [1, 'ae1'],
                        [1, '']
                    ],
                    [3, ' ']
                ]);
                Z([
                    a,
                    [3, 'height: '],
                    [
                        [2, '?:'],
                        [[7], [3, 'usePlace']],
                        [[7], [3, 'navBarHeight']],
                        [1, 0]
                    ],
                    [3, 'px']
                ]);
                Z([
                    a,
                    [3, 'fo '],
                    [
                        [2, '?:'],
                        [[7], [3, '_showHeader']],
                        [1, 'h4'],
                        [1, 'ae2']
                    ],
                    z[2][3],
                    [
                        [2, '?:'],
                        [[7], [3, 'hiddenBorder']],
                        [1, 'ae4'],
                        [1, '']
                    ],
                    z[2][3],
                    [
                        [2, '?:'],
                        [[7], [3, 'notFixed']],
                        [1, ''],
                        [1, 'ae3']
                    ],
                    z[2][3]
                ]);
                Z([
                    a,
                    [3, 'padding-top: '],
                    [[7], [3, 'statusBarHeight']],
                    [3, 'px; height: '],
                    [[7], [3, 'navBarHeight']],
                    [3, 'px; '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'setHeaderPointerEventNone']],
                            [
                                [2, '!'],
                                [[7], [3, '_showHeader']]
                            ]
                        ],
                        [1, 'pointer-events: none;'],
                        [1, '']
                    ],
                    z[2][3],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, '_showHeader']],
                            [[7], [3, 'backgroundColor']]
                        ],
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [1, 'background-color:'],
                                [[7], [3, 'backgroundColor']]
                            ],
                            [1, ';']
                        ],
                        [1, '']
                    ],
                    z[2][3],
                    [
                        [2, '?:'],
                        [[7], [3, 'customeIndex']],
                        [
                            [2, '+'],
                            [1, 'z-index:'],
                            [[7], [3, 'customeIndex']]
                        ],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'contentBoundary']]);
                Z([[7], [3, 'title']]);
                Z([[7], [3, 'useTitleLogo']]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/e09a']]]);
                Z([3, 'ae9']);
                Z([
                    [2, '||'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'hideHome']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hasLastUrl']]
                        ]
                    ],
                    [[7], [3, 'showNvHomeButton']]
                ]);
                Z([3, 'qf']);
                Z([3, 'ae_']);
                Z([a, z[5][1], z[5][2], z[5][3], z[5][4], [3, 'px;']]);
                Z([3, 'wk']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showHomeTip']],
                    [
                        [2, '!'],
                        [[7], [3, 'contentBoundary']]
                    ]
                ]);
                Z([
                    [2, '||'],
                    [[7], [3, 'avatar']],
                    [[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/e38a']]]
                ]);
                Z([3, 'afc']);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [[7], [3, 'back']],
                        [[7], [3, 'hasLastUrl']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hideBack']]
                    ]
                ]);
                Z([[7], [3, 'showHeaderNavigationCapsule']]);
                Z([3, 'afe']);
                Z([3, 'wx/0348']);
                Z([3, 'afg']);
                Z([[7], [3, 'headerNavigationCapsuleVisible']]);
                Z([3, 'oe']);
                Z([3, 'qc']);
                Z([3, 'afj']);
                Z([[7], [3, 'headerNavList']]);
                Z([3, 'id']);
                Z([3, 'lT']);
                Z([[7], [3, 'item']]);
                Z([3, 'qb']);
                Z([3, 'afk']);
                Z(z[31]);
                Z([[6], [[7], [3, 'item']], [3, 'image']]);
                Z([[6], [[7], [3, '$gray']], [3, 'panduoduo']]);
                Z([[7], [3, 'showFontScaleGuide']]);
                Z([3, 'qh']);
                Z([3, 'wx/53d0']);
                Z([3, 'afl']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_8);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_8;
        }
        function gz$gwx_XC_8_9() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_9) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_9;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_9 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'openType']],
                        [1, 'getPhoneNumber']
                    ],
                    [
                        [2, '||'],
                        [[6], [[7], [3, '$gray']], [3, 'forceSmsVerify']],
                        [[7], [3, 'useSms']]
                    ]
                ]);
                Z([3, 'ph']);
                Z([3, 'external-class']);
                Z([[7], [3, 'customStyle']]);
                Z([[7], [3, 'showSmsVerifyDialog']]);
                Z([3, 'pi']);
                Z([3, 'getPhoneNumber']);
                Z(z[6]);
                Z([3, 'btnTap']);
                Z(z[2]);
                Z([[7], [3, 'disabled']]);
                Z([3, 'none']);
                Z([[7], [3, 'openType']]);
                Z([1, false]);
                Z(z[3]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_9);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_9;
        }
        function gz$gwx_XC_8_10() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_10) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_10;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_10 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'bt_']);
                Z([3, 'ap0']);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[7], [3, 'phoneNumber']]
                    ]
                ]);
                Z([3, 'buc']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'smsSendStatus']],
                    [[6], [[7], [3, 'SMS_SEND_STATUS']], [3, 'WAIT']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'smsSendStatus']],
                    [[6], [[7], [3, 'SMS_SEND_STATUS']], [3, 'WAIT']]
                ]);
                Z([3, 'pn']);
                Z([
                    [4],
                    [[5], [[9], [[9], [[9], [[8], 'showTime', [1, false]], [[8], 'preText', [1, '重新获取(']]], [[8], 'formatTime', [1, 's']]], [[8], 'afterText', [1, 's)']]]]
                ]);
                Z([[7], [3, 'waitEndTime']]);
                Z([3, 'submit']);
                Z([3, 'btn']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_10);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_10;
        }
        function gz$gwx_XC_8_11() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_11) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_11;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_11 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleError']);
                Z([3, 'imgLoadFinish']);
                Z([
                    a,
                    [3, 'e9 external-class '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'showImgLoading']],
                            [
                                [2, '!'],
                                [[7], [3, 'loaded']]
                            ]
                        ],
                        [1, 'aeb'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'mask']],
                        [1, 'aes'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'lazyLoad']]);
                Z([[7], [3, 'mode']]);
                Z([[7], [3, 'showMenuByLongpress']]);
                Z([[7], [3, 'url']]);
                Z([[7], [3, 'style']]);
                Z([[7], [3, 'webpEnable']]);
                Z([[7], [3, 'mask']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_11);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_11;
        }
        function gz$gwx_XC_8_12() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_12) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_12;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_12 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'fe']);
                Z([3, 'onTouchMove']);
                Z(z[0]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_12);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_12;
        }
        function gz$gwx_XC_8_13() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_13) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_13;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_13 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'bgClickable']]);
                Z([3, 'aph popover-class']);
                Z([[7], [3, 'showArrow']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_13);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_13;
        }
        function gz$gwx_XC_8_14() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_14) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_14;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_14 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'wxModal']]
                    ],
                    [[7], [3, 'show']]
                ]);
                Z([3, 'onClose']);
                Z([3, 'move']);
                Z([
                    a,
                    [3, 'ajd '],
                    [
                        [2, '?:'],
                        [[7], [3, 'overHeader']],
                        [1, 'aje'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'overDialog']],
                        [1, 'ajf'],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'lighterMask']],
                        [1, 'ajg'],
                        [1, '']
                    ]
                ]);
                Z(z[2]);
                Z(z[2]);
                Z([3, 'ajh wrap-class']);
                Z([[7], [3, 'showClose']]);
                Z([
                    a,
                    [3, 'dd '],
                    [
                        [2, '?:'],
                        [[7], [3, 'wxModal']],
                        [1, 'aji'],
                        [1, '']
                    ],
                    [3, ' content-class']
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [[7], [3, 'title']],
                            [[7], [3, 'content']]
                        ],
                        [[7], [3, 'customWXTitleSlot']]
                    ],
                    [[7], [3, 'customWXContentSlot']]
                ]);
                Z([3, 'ajj']);
                Z([[7], [3, 'customWXTitleSlot']]);
                Z([[7], [3, 'title']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'customWXContentSlot']]
                ]);
                Z([
                    [2, '||'],
                    [[7], [3, 'content']],
                    [
                        [2, '!'],
                        [[7], [3, 'customWXTitleSlot']]
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '!'],
                        [[7], [3, 'title']]
                    ],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'content']], [3, 'length']],
                            [1, 60]
                        ],
                        [1, 'ajr'],
                        [1, 'ajq']
                    ],
                    [1, 'ajp']
                ]);
                Z([[7], [3, 'content']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'customWXTitleSlot']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'highlightBtn']],
                    [[7], [3, 'confirmText']]
                ]);
                Z([3, 'getPhoneNumber']);
                Z([3, 'onConfirm']);
                Z([3, 'ajo high-light-class']);
                Z([[7], [3, 'confirmOpenType']]);
                Z([3, 'display: contents;']);
                Z([
                    [2, '||'],
                    [[7], [3, 'cancelText']],
                    [[7], [3, 'confirmText']]
                ]);
                Z([
                    a,
                    [3, 'ajk modal-opts-class '],
                    [
                        [2, '?:'],
                        [[7], [3, 'buttonNoWrap']],
                        [1, 'ajl'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'cancelText']]);
                Z(z[19]);
                Z(z[20]);
                Z([[7], [3, 'customButtonStyle']]);
                Z([
                    a,
                    [3, 'ajm aa '],
                    [
                        [2, '?:'],
                        [[7], [3, 'wxModal']],
                        [1, 'ajn'],
                        [1, '']
                    ],
                    [3, ' confirm-class']
                ]);
                Z(z[22]);
                Z([3, 'display: contents']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_14);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_14;
        }
        function gz$gwx_XC_8_15() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_15) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_15;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_15 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showDialog']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_15);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_15;
        }
        function gz$gwx_XC_8_16() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_16) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_16;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_16 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, '_inner_wx_modal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_16);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_16;
        }
        function gz$gwx_XC_8_17() {
            if (__WXML_GLOBAL__.ops_cached.$gwx_XC_8_17) {
                return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_17;
            }
            __WXML_GLOBAL__.ops_cached.$gwx_XC_8_17 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_17);
            return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_17;
        }
        __WXML_GLOBAL__.ops_set.$gwx_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx_XC_8 = true;
        var x = [
            './d/f/a.wxml',
            './d/o/a.wxml',
            './e/0/a.wxml',
            './e/4/a.wxml',
            './e/b1/b.wxml',
            './e/b4/b/a.wxml',
            './e/b4/e/a.wxml',
            './e/b5/c.wxml',
            './e/bi/a.wxml',
            './e/bi/b/a.wxml',
            './e/bz/d.wxml',
            './e/c2/a.wxml',
            './e/c6/a.wxml',
            './e/cl/b.wxml',
            './e/dc/a.wxml',
            './e/ep/b.wxml',
            './e/p/a.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx_XC_8_1();
            var x78 = _v();
            _(r, x78);
            if (_oz(z, 0, e, s, gg)) {
                x78.wxVkey = 1;
                var o88 = _mz(
                    z,
                    'i',
                    [
                        'highlightBtn',
                        -1,
                        'overDialog',
                        -1,
                        'show',
                        -1,
                        'showClose',
                        -1,
                        'wxModal',
                        -1,
                        'bind:close',
                        1,
                        'bind:confirm',
                        1,
                        'bind:getPhoneNumber',
                        2,
                        'confirmOpenType',
                        3,
                        'confirmText',
                        4,
                        'title',
                        5
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                var f98 = _mz(z, 'bn', ['noNeedProxy', -1, 'bigClass', 7, 'bind:checkboxChange', 1, 'checkItems', 2, 'checked', 3], [], e, s, gg);
                _(o88, f98);
                _(x78, o88);
            } else if (_oz(z, 11, e, s, gg)) {
                x78.wxVkey = 2;
                var c08 = _mz(z, 'c', ['bind:close', 12, 'closeType', 1], [], e, s, gg);
                var hA9 = _n('v');
                _rz(z, hA9, 'class', 14, e, s, gg);
                var oB9 = _mz(z, 'a', ['mode', 15, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                _(hA9, oB9);
                var cC9 = _mz(z, 'a', ['src', 19, 'vClass', 1], [], e, s, gg);
                _(hA9, cC9);
                _(c08, hA9);
                _(x78, c08);
            }
            x78.wxXCkey = 1;
            x78.wxXCkey = 3;
            x78.wxXCkey = 3;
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
            var z = gz$gwx_XC_8_2();
            var lE9 = _v();
            _(r, lE9);
            if (_oz(z, 0, e, s, gg)) {
                lE9.wxVkey = 1;
                var aF9 = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
                var tG9 = _v();
                _(aF9, tG9);
                if (_oz(z, 3, e, s, gg)) {
                    tG9.wxVkey = 1;
                }
                var eH9 = _v();
                _(aF9, eH9);
                var bI9 = function (xK9, oJ9, oL9, gg) {
                    var cN9 = _v();
                    _(oL9, cN9);
                    if (_oz(z, 5, xK9, oJ9, gg)) {
                        cN9.wxVkey = 1;
                    }
                    cN9.wxXCkey = 1;
                    return oL9;
                };
                eH9.wxXCkey = 2;
                _2z(z, 4, bI9, e, s, gg, eH9, 'item', 'index', '');
                tG9.wxXCkey = 1;
                _(lE9, aF9);
            }
            lE9.wxXCkey = 1;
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
            var z = gz$gwx_XC_8_3();
            var oP9 = _n('v');
            _rz(z, oP9, 'class', 0, e, s, gg);
            var cQ9 = _v();
            _(oP9, cQ9);
            if (_oz(z, 1, e, s, gg)) {
                cQ9.wxVkey = 1;
            }
            var aT9 = _n('slot');
            _rz(z, aT9, 'name', 2, e, s, gg);
            _(oP9, aT9);
            var oR9 = _v();
            _(oP9, oR9);
            if (_oz(z, 3, e, s, gg)) {
                oR9.wxVkey = 1;
                var tU9 = _v();
                _(oR9, tU9);
                if (_oz(z, 4, e, s, gg)) {
                    tU9.wxVkey = 1;
                }
                var eV9 = _v();
                _(oR9, eV9);
                if (_oz(z, 5, e, s, gg)) {
                    eV9.wxVkey = 1;
                }
                tU9.wxXCkey = 1;
                eV9.wxXCkey = 1;
            }
            var lS9 = _v();
            _(oP9, lS9);
            if (_oz(z, 6, e, s, gg)) {
                lS9.wxVkey = 1;
            }
            cQ9.wxXCkey = 1;
            oR9.wxXCkey = 1;
            lS9.wxXCkey = 1;
            _(r, oP9);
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
            var z = gz$gwx_XC_8_4();
            var oX9 = _v();
            _(r, oX9);
            if (_oz(z, 0, e, s, gg)) {
                oX9.wxVkey = 1;
            }
            oX9.wxXCkey = 1;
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
            var z = gz$gwx_XC_8_5();
            var oZ9 = _v();
            _(r, oZ9);
            if (_oz(z, 0, e, s, gg)) {
                oZ9.wxVkey = 1;
                var f19 = _n('slot');
                _(oZ9, f19);
            } else {
                oZ9.wxVkey = 2;
                var c29 = _n('slot');
                _(oZ9, c29);
            }
            oZ9.wxXCkey = 1;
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
            var z = gz$gwx_XC_8_6();
            var o49 = _n('slot');
            _(r, o49);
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
            var z = gz$gwx_XC_8_7();
            var o69 = _mz(z, 'v', ['bind:tap', 0, 'catch:touchmove', 1, 'class', 1], [], e, s, gg);
            var l79 = _mz(z, 'v', ['catch:tap', 3, 'class', 1, 'style', 2], [], e, s, gg);
            var t99 = _n('slot');
            _(l79, t99);
            var a89 = _v();
            _(l79, a89);
            if (_oz(z, 6, e, s, gg)) {
                a89.wxVkey = 1;
            }
            a89.wxXCkey = 1;
            _(o69, l79);
            _(r, o69);
            return r;
        };
        e_[x[6]] = {
            f: m6,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[7]] = {};
        var m7 = function (e, s, r, gg) {
            var z = gz$gwx_XC_8_8();
            var bA0 = _v();
            _(r, bA0);
            if (_oz(z, 0, e, s, gg)) {
                bA0.wxVkey = 1;
                var oB0 = _mz(z, 'v', ['bind:tap', 1, 'class', 1, 'style', 2], [], e, s, gg);
                var fE0 = _mz(z, 'v', ['class', 4, 'style', 1], [], e, s, gg);
                var cF0 = _v();
                _(fE0, cF0);
                if (_oz(z, 6, e, s, gg)) {
                    cF0.wxVkey = 1;
                    var oJ0 = _n('slot');
                    _(cF0, oJ0);
                } else {
                    cF0.wxVkey = 2;
                    var lK0 = _n('slot');
                    _(cF0, lK0);
                }
                var hG0 = _v();
                _(fE0, hG0);
                if (_oz(z, 7, e, s, gg)) {
                    hG0.wxVkey = 1;
                } else if (_oz(z, 8, e, s, gg)) {
                    hG0.wxVkey = 2;
                    var aL0 = _mz(z, 'a', ['src', 9, 'vClass', 1], [], e, s, gg);
                    _(hG0, aL0);
                }
                var oH0 = _v();
                _(fE0, oH0);
                if (_oz(z, 11, e, s, gg)) {
                    oH0.wxVkey = 1;
                    var tM0 = _mz(z, 'v', ['catch:tap', 12, 'class', 1, 'style', 2], [], e, s, gg);
                    var eN0 = _n('v');
                    _rz(z, eN0, 'class', 15, e, s, gg);
                    var bO0 = _v();
                    _(eN0, bO0);
                    if (_oz(z, 16, e, s, gg)) {
                        bO0.wxVkey = 1;
                    }
                    var oP0 = _mz(z, 'a', ['src', 17, 'vClass', 1], [], e, s, gg);
                    _(eN0, oP0);
                    bO0.wxXCkey = 1;
                    _(tM0, eN0);
                    _(oH0, tM0);
                }
                var cI0 = _v();
                _(fE0, cI0);
                if (_oz(z, 19, e, s, gg)) {
                    cI0.wxVkey = 1;
                    var xQ0 = _v();
                    _(cI0, xQ0);
                    if (_oz(z, 20, e, s, gg)) {
                        xQ0.wxVkey = 1;
                        var oR0 = _n('v');
                        _rz(z, oR0, 'class', 21, e, s, gg);
                        var cT0 = _mz(z, 'a', ['src', 22, 'vClass', 1], [], e, s, gg);
                        _(oR0, cT0);
                        var fS0 = _v();
                        _(oR0, fS0);
                        if (_oz(z, 24, e, s, gg)) {
                            fS0.wxVkey = 1;
                            var hU0 = _mz(z, 'bq', ['arrowClass', 25, 'bind:close', 1, 'popoverClass', 2], [], e, s, gg);
                            var oV0 = _v();
                            _(hU0, oV0);
                            var cW0 = function (lY0, oX0, aZ0, gg) {
                                var e20 = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 30, 'data-nav', 1], [], lY0, oX0, gg);
                                var b30 = _mz(z, 'v', ['bindtap', 32, 'class', 1, 'data-nav', 2], [], lY0, oX0, gg);
                                var o40 = _n('a');
                                _rz(z, o40, 'src', 35, lY0, oX0, gg);
                                _(b30, o40);
                                _(e20, b30);
                                _(aZ0, e20);
                                return aZ0;
                            };
                            oV0.wxXCkey = 4;
                            _2z(z, 28, cW0, e, s, gg, oV0, 'item', 'index', 'id');
                            _(fS0, hU0);
                        }
                        fS0.wxXCkey = 1;
                        fS0.wxXCkey = 3;
                        _(xQ0, oR0);
                    } else {
                        xQ0.wxVkey = 2;
                    }
                    xQ0.wxXCkey = 1;
                    xQ0.wxXCkey = 3;
                }
                cF0.wxXCkey = 1;
                hG0.wxXCkey = 1;
                hG0.wxXCkey = 3;
                oH0.wxXCkey = 1;
                oH0.wxXCkey = 3;
                cI0.wxXCkey = 1;
                cI0.wxXCkey = 3;
                _(oB0, fE0);
                var xC0 = _v();
                _(oB0, xC0);
                if (_oz(z, 36, e, s, gg)) {
                    xC0.wxVkey = 1;
                }
                var oD0 = _v();
                _(oB0, oD0);
                if (_oz(z, 37, e, s, gg)) {
                    oD0.wxVkey = 1;
                    var x50 = _mz(z, 'a', ['bindtap', 38, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(oD0, x50);
                }
                xC0.wxXCkey = 1;
                oD0.wxXCkey = 1;
                oD0.wxXCkey = 3;
                _(bA0, oB0);
            }
            bA0.wxXCkey = 1;
            bA0.wxXCkey = 3;
            return r;
        };
        e_[x[7]] = {
            f: m7,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[8]] = {};
        var m8 = function (e, s, r, gg) {
            var z = gz$gwx_XC_8_9();
            var f70 = _v();
            _(r, f70);
            if (_oz(z, 0, e, s, gg)) {
                f70.wxVkey = 1;
                var h90 = _mz(z, 'v', ['bindtap', 1, 'class', 1, 'style', 2], [], e, s, gg);
                var o00 = _n('slot');
                _(h90, o00);
                _(f70, h90);
                var c80 = _v();
                _(f70, c80);
                if (_oz(z, 4, e, s, gg)) {
                    c80.wxVkey = 1;
                    var cAAB = _mz(z, 'cf', ['bind:close', 5, 'bind:getPhoneNumber', 1], [], e, s, gg);
                    _(c80, cAAB);
                }
                c80.wxXCkey = 1;
                c80.wxXCkey = 3;
            } else {
                f70.wxVkey = 2;
                var oBAB = _mz(
                    z,
                    'button',
                    ['bindgetphonenumber', 7, 'catchtap', 1, 'class', 2, 'disabled', 3, 'hoverClass', 4, 'openType', 5, 'phoneNumberNoQuotaToast', 6, 'style', 7],
                    [],
                    e,
                    s,
                    gg
                );
                var lCAB = _n('slot');
                _(oBAB, lCAB);
                _(f70, oBAB);
            }
            f70.wxXCkey = 1;
            f70.wxXCkey = 3;
            return r;
        };
        e_[x[8]] = {
            f: m8,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[9]] = {};
        var m9 = function (e, s, r, gg) {
            var z = gz$gwx_XC_8_10();
            var tEAB = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var eFAB = _n('v');
            _rz(z, eFAB, 'class', 2, e, s, gg);
            var bGAB = _n('v');
            _rz(z, bGAB, 'class', 3, e, s, gg);
            var oHAB = _v();
            _(bGAB, oHAB);
            if (_oz(z, 4, e, s, gg)) {
                oHAB.wxVkey = 1;
            }
            var xIAB = _n('v');
            _rz(z, xIAB, 'class', 5, e, s, gg);
            var oJAB = _v();
            _(xIAB, oJAB);
            if (_oz(z, 6, e, s, gg)) {
                oJAB.wxVkey = 1;
            } else if (_oz(z, 7, e, s, gg)) {
                oJAB.wxVkey = 2;
                var fKAB = _mz(z, 'cx', ['bind:end', 8, 'customTexts', 1, 'endTime', 2], [], e, s, gg);
                _(oJAB, fKAB);
            }
            oJAB.wxXCkey = 1;
            oJAB.wxXCkey = 3;
            _(bGAB, xIAB);
            oHAB.wxXCkey = 1;
            _(eFAB, bGAB);
            var cLAB = _mz(z, 'b9', ['bindtap', 11, 'exClsButtonClass', 1, 'text', 2], [], e, s, gg);
            _(eFAB, cLAB);
            _(tEAB, eFAB);
            _(r, tEAB);
            return r;
        };
        e_[x[9]] = {
            f: m9,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[10]] = {};
        var m10 = function (e, s, r, gg) {
            var z = gz$gwx_XC_8_11();
            var oNAB = _mz(
                z,
                'image',
                ['binderror', 0, 'bindload', 1, 'class', 1, 'lazyLoad', 2, 'mode', 3, 'showMenuByLongpress', 4, 'src', 5, 'style', 6, 'webp', 7],
                [],
                e,
                s,
                gg
            );
            var cOAB = _v();
            _(oNAB, cOAB);
            if (_oz(z, 9, e, s, gg)) {
                cOAB.wxVkey = 1;
            }
            var oPAB = _n('slot');
            _(oNAB, oPAB);
            cOAB.wxXCkey = 1;
            _(r, oNAB);
            return r;
        };
        e_[x[10]] = {
            f: m10,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[11]] = {};
        var m11 = function (e, s, r, gg) {
            var z = gz$gwx_XC_8_12();
            var aRAB = _mz(z, 'slot', ['capture-bind:touchend', 0, 'capture-bind:touchmove', 1, 'capture-bind:touchstart', 1], [], e, s, gg);
            _(r, aRAB);
            var tSAB = _n('da');
            _(r, tSAB);
            var eTAB = _n('db');
            _(r, eTAB);
            return r;
        };
        e_[x[11]] = {
            f: m11,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[12]] = {};
        var m12 = function (e, s, r, gg) {
            var z = gz$gwx_XC_8_13();
            var oVAB = _v();
            _(r, oVAB);
            if (_oz(z, 0, e, s, gg)) {
                oVAB.wxVkey = 1;
            }
            var xWAB = _n('v');
            _rz(z, xWAB, 'class', 1, e, s, gg);
            var oXAB = _v();
            _(xWAB, oXAB);
            if (_oz(z, 2, e, s, gg)) {
                oXAB.wxVkey = 1;
            }
            var fYAB = _n('slot');
            _(xWAB, fYAB);
            oXAB.wxXCkey = 1;
            _(r, xWAB);
            oVAB.wxXCkey = 1;
            return r;
        };
        e_[x[12]] = {
            f: m12,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[13]] = {};
        var m13 = function (e, s, r, gg) {
            var z = gz$gwx_XC_8_14();
            var h1AB = _v();
            _(r, h1AB);
            if (_oz(z, 0, e, s, gg)) {
                h1AB.wxVkey = 1;
                var o2AB = _mz(z, 'v', ['data-from-bg', -1, 'bindtap', 1, 'catchtouchmove', 1, 'class', 2], [], e, s, gg);
                var c3AB = _mz(z, 'v', ['catchtap', 4, 'catchtouchmove', 1, 'class', 2], [], e, s, gg);
                var o4AB = _v();
                _(c3AB, o4AB);
                if (_oz(z, 7, e, s, gg)) {
                    o4AB.wxVkey = 1;
                }
                var a6AB = _n('v');
                _rz(z, a6AB, 'class', 8, e, s, gg);
                var t7AB = _v();
                _(a6AB, t7AB);
                if (_oz(z, 9, e, s, gg)) {
                    t7AB.wxVkey = 1;
                    var b9AB = _n('v');
                    _rz(z, b9AB, 'class', 10, e, s, gg);
                    var o0AB = _v();
                    _(b9AB, o0AB);
                    if (_oz(z, 11, e, s, gg)) {
                        o0AB.wxVkey = 1;
                        var xABB = _n('slot');
                        _(o0AB, xABB);
                    } else if (_oz(z, 12, e, s, gg)) {
                        o0AB.wxVkey = 2;
                    } else if (_oz(z, 13, e, s, gg)) {
                        o0AB.wxVkey = 3;
                        var oBBB = _n('slot');
                        _(o0AB, oBBB);
                    }
                    o0AB.wxXCkey = 1;
                    _(t7AB, b9AB);
                    var e8AB = _v();
                    _(t7AB, e8AB);
                    if (_oz(z, 14, e, s, gg)) {
                        e8AB.wxVkey = 1;
                        var fCBB = _n('v');
                        _rz(z, fCBB, 'class', 15, e, s, gg);
                        var cDBB = _v();
                        _(fCBB, cDBB);
                        if (_oz(z, 16, e, s, gg)) {
                            cDBB.wxVkey = 1;
                        } else if (_oz(z, 17, e, s, gg)) {
                            cDBB.wxVkey = 2;
                            var hEBB = _n('slot');
                            _(cDBB, hEBB);
                        }
                        cDBB.wxXCkey = 1;
                        _(e8AB, fCBB);
                    }
                    e8AB.wxXCkey = 1;
                } else {
                    t7AB.wxVkey = 2;
                    var oFBB = _n('slot');
                    _(t7AB, oFBB);
                }
                t7AB.wxXCkey = 1;
                _(c3AB, a6AB);
                var l5AB = _v();
                _(c3AB, l5AB);
                if (_oz(z, 18, e, s, gg)) {
                    l5AB.wxVkey = 1;
                    var cGBB = _mz(z, 'b8', ['inModal', -1, 'bind:getPhoneNumber', 19, 'catch:btnTap', 1, 'externalClass', 2, 'openType', 3, 'style', 4], [], e, s, gg);
                    _(l5AB, cGBB);
                } else {
                    l5AB.wxVkey = 2;
                    var oHBB = _v();
                    _(l5AB, oHBB);
                    if (_oz(z, 24, e, s, gg)) {
                        oHBB.wxVkey = 1;
                        var lIBB = _n('v');
                        _rz(z, lIBB, 'class', 25, e, s, gg);
                        var aJBB = _v();
                        _(lIBB, aJBB);
                        if (_oz(z, 26, e, s, gg)) {
                            aJBB.wxVkey = 1;
                        }
                        var tKBB = _mz(
                            z,
                            'b8',
                            ['inModal', -1, 'bind:getPhoneNumber', 27, 'catch:btnTap', 1, 'customStyle', 2, 'externalClass', 3, 'openType', 4, 'style', 5],
                            [],
                            e,
                            s,
                            gg
                        );
                        _(lIBB, tKBB);
                        aJBB.wxXCkey = 1;
                        _(oHBB, lIBB);
                    }
                    oHBB.wxXCkey = 1;
                    oHBB.wxXCkey = 3;
                }
                o4AB.wxXCkey = 1;
                l5AB.wxXCkey = 1;
                l5AB.wxXCkey = 3;
                l5AB.wxXCkey = 3;
                _(o2AB, c3AB);
                _(h1AB, o2AB);
            }
            h1AB.wxXCkey = 1;
            h1AB.wxXCkey = 3;
            return r;
        };
        e_[x[13]] = {
            f: m13,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[14]] = {};
        var m14 = function (e, s, r, gg) {
            var z = gz$gwx_XC_8_15();
            var bMBB = _v();
            _(r, bMBB);
            if (_oz(z, 0, e, s, gg)) {
                bMBB.wxVkey = 1;
            }
            bMBB.wxXCkey = 1;
            return r;
        };
        e_[x[14]] = {
            f: m14,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[15]] = {};
        var m15 = function (e, s, r, gg) {
            var z = gz$gwx_XC_8_16();
            var xOBB = _mz(z, 'i', ['overDialog', -1, 'wxModal', -1, 'id', 0], [], e, s, gg);
            _(r, xOBB);
            return r;
        };
        e_[x[15]] = {
            f: m15,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[16]] = {};
        var m16 = function (e, s, r, gg) {
            var z = gz$gwx_XC_8_17();
            var fQBB = _n('slot');
            _(r, fQBB);
            return r;
        };
        e_[x[16]] = {
            f: m16,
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
                g = '$gwx_XC_8';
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
    $gwx_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['d/f/a.wxml'] = [$gwx_XC_8, './d/f/a.wxml'];
} else {
    __wxAppCode__['d/f/a.wxml'] = $gwx_XC_8('./d/f/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['d/o/a.wxml'] = [$gwx_XC_8, './d/o/a.wxml'];
} else {
    __wxAppCode__['d/o/a.wxml'] = $gwx_XC_8('./d/o/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/0/a.wxml'] = [$gwx_XC_8, './e/0/a.wxml'];
} else {
    __wxAppCode__['e/0/a.wxml'] = $gwx_XC_8('./e/0/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/4/a.wxml'] = [$gwx_XC_8, './e/4/a.wxml'];
} else {
    __wxAppCode__['e/4/a.wxml'] = $gwx_XC_8('./e/4/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b1/b.wxml'] = [$gwx_XC_8, './e/b1/b.wxml'];
} else {
    __wxAppCode__['e/b1/b.wxml'] = $gwx_XC_8('./e/b1/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b4/b/a.wxml'] = [$gwx_XC_8, './e/b4/b/a.wxml'];
} else {
    __wxAppCode__['e/b4/b/a.wxml'] = $gwx_XC_8('./e/b4/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b4/e/a.wxml'] = [$gwx_XC_8, './e/b4/e/a.wxml'];
} else {
    __wxAppCode__['e/b4/e/a.wxml'] = $gwx_XC_8('./e/b4/e/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/b5/c.wxml'] = [$gwx_XC_8, './e/b5/c.wxml'];
} else {
    __wxAppCode__['e/b5/c.wxml'] = $gwx_XC_8('./e/b5/c.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/bi/a.wxml'] = [$gwx_XC_8, './e/bi/a.wxml'];
} else {
    __wxAppCode__['e/bi/a.wxml'] = $gwx_XC_8('./e/bi/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/bi/b/a.wxml'] = [$gwx_XC_8, './e/bi/b/a.wxml'];
} else {
    __wxAppCode__['e/bi/b/a.wxml'] = $gwx_XC_8('./e/bi/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/bz/d.wxml'] = [$gwx_XC_8, './e/bz/d.wxml'];
} else {
    __wxAppCode__['e/bz/d.wxml'] = $gwx_XC_8('./e/bz/d.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/c2/a.wxml'] = [$gwx_XC_8, './e/c2/a.wxml'];
} else {
    __wxAppCode__['e/c2/a.wxml'] = $gwx_XC_8('./e/c2/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/c6/a.wxml'] = [$gwx_XC_8, './e/c6/a.wxml'];
} else {
    __wxAppCode__['e/c6/a.wxml'] = $gwx_XC_8('./e/c6/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/cl/b.wxml'] = [$gwx_XC_8, './e/cl/b.wxml'];
} else {
    __wxAppCode__['e/cl/b.wxml'] = $gwx_XC_8('./e/cl/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/dc/a.wxml'] = [$gwx_XC_8, './e/dc/a.wxml'];
} else {
    __wxAppCode__['e/dc/a.wxml'] = $gwx_XC_8('./e/dc/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/ep/b.wxml'] = [$gwx_XC_8, './e/ep/b.wxml'];
} else {
    __wxAppCode__['e/ep/b.wxml'] = $gwx_XC_8('./e/ep/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['e/p/a.wxml'] = [$gwx_XC_8, './e/p/a.wxml'];
} else {
    __wxAppCode__['e/p/a.wxml'] = $gwx_XC_8('./e/p/a.wxml');
}
__wxRoute = 'd/f/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'd/f/a.js';
define(
    'd/f/a.js',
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

        var t = require('../../c');
        (0, t.p)({
            b: [
                t.a4,
                (0, t.bI)({
                    mapState: {
                        bUserInfo: t.bY
                    }
                })
            ],
            p: {
                isHelpSell: [
                    2,
                    true,
                    function (e) {
                        this.s({
                            checkItems: e ? t.c8 : t.c9
                        });
                    }
                ],
                customAuth: [2, false],
                showAuthPhoneInfo: [3, {}],
                bigClass: [2, false]
            },
            d: {
                checkItems: t.c8,
                kttIsAgree: false,
                confirmOpenType: 'getPhoneNumber',
                notAgreeToast: ''
            },
            m: {
                close() {
                    this.t('close');
                },
                checkboxChange(e) {
                    var { value: s, notAgreeToast: n } = (0, t.g)(e);
                    this.s({
                        kttIsAgree: s,
                        notAgreeToast: n,
                        confirmOpenType: s ? 'getPhoneNumber' : ''
                    });
                },
                confirm() {
                    var { kttIsAgree: t } = this;
                    t ||
                        this.$showToast({
                            title: '请先阅读并同意协议'
                        });
                },
                mT: (0, t._)(function (e) {
                    var that = this;
                    return that.customAuth
                        ? that.t('getPhoneNumber', e.detail)
                        : (that.K(e, t.ca.HS_ITEM),
                          (0, t.f)(that.F(e), function (e) {
                              if (e) {
                                  var { checkItems: n, bUserInfo: o } = that;
                                  return (0, t.n)(
                                      (0, t.o)(function () {
                                          return (0, t.D)(function () {
                                              if ((0, t.a7)(that.checkItems, o).length > 0) {
                                                  return (0, t.a8)(
                                                      (0, t.a9)({
                                                          protocols: n
                                                      })
                                                  );
                                              }
                                          });
                                      }, t.q),
                                      function () {
                                          that.t('success');
                                      }
                                  );
                              }
                          }));
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'd/f/a.js'
    }
);
require('./d/f/a.js');
__wxRoute = 'd/o/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'd/o/a.js';
define(
    'd/o/a.js',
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
            b: [e.a4],
            p: {
                checkItems: [
                    4,
                    e.c9,
                    function (e, t) {
                        (e.length === t.length && (e || []).every((e) => (t || []).includes(e))) || this.updateStatus();
                    }
                ],
                noFilter: [2, false],
                wrapStyle: [0, ''],
                checkboxStyle: [0, ''],
                agreementTextStyle: [0, ''],
                checked: [2, false],
                bigClass: [2, false],
                noNeedProxy: [2, false],
                isB: [2, true]
            },
            d: {
                protocolStaus: {},
                showStaus: false,
                PROTOCOL_NAME: e.cv,
                toast: '',
                hasChecked: false
            },
            lifetimes: {
                attached() {
                    this.updateStatus();
                }
            },
            m: {
                updateStatus: (0, e._)(function () {
                    var that = this;
                    if (that.$currentPage) {
                        var { checkItems: a, noNeedProxy: s, isB: c } = that;
                        return (0, e.f)(s ? (0, e.cx)() : that.getBUserDataInfo(), function (s) {
                            that.bUserInfo = s;
                            if (!a || 0 === a.length || !that.bUserInfo) {
                                that.s({
                                    showStaus: false
                                });
                                return void that._checkboxChange(true);
                            }
                            var h = {};
                            a.forEach((a) => {
                                var s = !!(0, e.k)(that.bUserInfo, e.cw[a] + '.' + [c ? 'statusForB' : 'statusForC']);
                                h[a] = s;
                            });
                            var o = Object.values(h).some((e) => !e);
                            that.s({
                                protocolStaus: h,
                                showStaus: o,
                                toast: ''
                            });
                            that._checkboxChange(!o);
                        });
                    }
                }),
                read(t) {
                    var { type: a } = (0, e.g)(t);
                    (0, e.a5)(a);
                },
                checkboxChange() {
                    var e = !this.checked;
                    this.s({
                        checked: e,
                        hasChecked: true
                    });
                    this._checkboxChange(e);
                },
                _checkboxChange(t) {
                    var { checkItems: a } = this;
                    var s = (0, e.a7)(a, this.bUserInfo, this.isB);
                    this.t('checkboxChange', {
                        value: t,
                        notAgreeToast: '请阅读并同意' + e.cv[s[0]] + (s.length > 1 ? '等' : ''),
                        needAgreeProtocols: s
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'd/o/a.js'
    }
);
require('./d/o/a.js');
__wxRoute = 'e/0/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/0/a.js';
define(
    'e/0/a.js',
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
        function t(e) {
            return Object.prototype.toString.call(e);
        }
        function r(e, a, s, o, i) {
            var n = t(e);
            if (n === t(a)) {
                if (e !== a) {
                    if (
                        1 === i ||
                        ['[object Object]', '[object Array]'].indexOf(n) < 0 ||
                        ('[object Object]' === n && Object.keys(a).length < 1) ||
                        ('[object Array]' === n && a.length < 1)
                    )
                        o[s] = a;
                    else if ('[object Object]' === n)
                        for (var c = Object.keys(a), l = 0; l < c.length; l++) {
                            var h = c[l];
                            if (h) {
                                r(e[h], a[h], s + '.' + h, o, i - 1);
                            }
                        }
                    else if ('[object Array]' === n) {
                        if (a.length < e.length) {
                            return void (o[s] = a);
                        }
                        for (var f = 0; f < e.length; f++) {
                            r(e[f], a[f], s + '[' + f + ']', o, i - 1);
                        }
                        for (; f < a.length; f++) {
                            o[s + '[' + f + ']'] = a[f];
                        }
                    }
                }
            } else {
                o[s] = a;
            }
        }
        function a(e) {
            var t = (function (e, t) {
                for (var a = Object.keys(e), s = Object.keys(t), o = {}, i = 0; i < a.length; i++) {
                    var n = a[i];
                    var c = e[n];
                    var l = t[n];
                    if (n && s.indexOf(n) > -1 && l !== c) {
                        r(c, l, n, o, 2);
                    }
                }
                return Object.keys(o).length > 0 && o;
            })(this, e);
            if (t) {
                this.setData(t);
            }
        }
        (0, e.p)({
            options: {
                multipleSlots: true
            },
            b: [e.du],
            externalClasses: ['external-class', 'time-wrapper-class', 'other-wrapper-class'],
            p: {
                showDay: [2, false],
                showHour: [2, true],
                customTexts: [4, []]
            },
            d: {
                showTime: true,
                preText: '',
                afterText: '',
                customMax: 1 / 0
            },
            m: {
                handleTimeChange(t) {
                    var { milliSeconds: r } = t;
                    var { customTexts: s, customMax: o } = this;
                    if (s && s.length) {
                        for (var i = 0, n = s.length; i < n; i++) {
                            var { min: c = 0, max: l = 1 / 0, preText: h = '', afterText: f = '', showTime: m = false, formatTime: u = '' } = s[i];
                            if (r >= c && r < l) {
                                if (o !== l) {
                                    this.t('onCustomTimeChange', {
                                        milliSeconds: r
                                    });
                                }
                                return void a.call(this, {
                                    preText: '' + h + (0, e.dv)(r / 1000, u),
                                    afterText: f,
                                    showTime: m,
                                    customMax: l
                                });
                            }
                        }
                        a.call(this, {
                            preText: '',
                            afterText: '',
                            showTime: true
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/0/a.js'
    }
);
require('./e/0/a.js');
__wxRoute = 'e/4/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/4/a.js';
define(
    'e/4/a.js',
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

        var i = require('../../c');
        require('../../n/bh/a');
        (0, i.p)({
            hideTimer: null,
            hideAnimTimer: null,
            appearTimer: null,
            maskActive: false,
            d: {
                visible: false,
                mask: false,
                animClass: '',
                title: '',
                lineClamp: 4
            },
            m: {
                show(i) {
                    var { title: e, duration: s = 2000, mask: t = false, maxLines: h = 4 } = i;
                    if (e) {
                        var m = this.maskActive || t;
                        if (m) {
                            this.maskActive = true;
                        }
                        if (this.hideTimer) {
                            clearTimeout(this.hideTimer);
                            this.hideTimer = null;
                        }
                        if (this.hideAnimTimer) {
                            clearTimeout(this.hideAnimTimer);
                            this.hideAnimTimer = null;
                        }
                        if (this.appearTimer) {
                            clearTimeout(this.appearTimer);
                            this.appearTimer = null;
                        }
                        var r = h;
                        this.visible
                            ? this.s({
                                  mask: m,
                                  title: e,
                                  lineClamp: r,
                                  animClass: 'wt-show'
                              })
                            : (this.s({
                                  visible: true,
                                  mask: m,
                                  animClass: '',
                                  title: e,
                                  lineClamp: r
                              }),
                              (this.appearTimer = setTimeout(() => {
                                  this.appearTimer = null;
                                  this.s({
                                      animClass: 'wt-show'
                                  });
                              }, 50)));
                        this.hideTimer = setTimeout(() => {
                            this.hide();
                        }, s);
                    }
                },
                hide(i) {
                    if (void 0 === i) {
                        i = false;
                    }
                    if (this.hideTimer) {
                        clearTimeout(this.hideTimer);
                        this.hideTimer = null;
                    }
                    if (i) {
                        if (this.hideAnimTimer) {
                            clearTimeout(this.hideAnimTimer);
                            this.hideAnimTimer = null;
                        }
                        this.s({
                            visible: false
                        });
                        return void (this.maskActive = false);
                    }
                    this.s({
                        animClass: ''
                    });
                    this.hideAnimTimer = setTimeout(() => {
                        this.hideAnimTimer = null;
                        this.s({
                            visible: false
                        });
                        this.maskActive = false;
                    }, 300);
                },
                _oI() {}
            },
            created() {
                this.hideTimer = null;
                this.hideAnimTimer = null;
                this.appearTimer = null;
                this.maskActive = false;
            },
            attached() {
                (0, i.dw)(this);
            },
            pageLifetimes: {
                show() {
                    (0, i.dw)(this);
                }
            },
            detached() {
                if (this.hideTimer) {
                    clearTimeout(this.hideTimer);
                    this.hideTimer = null;
                }
                if (this.hideAnimTimer) {
                    clearTimeout(this.hideAnimTimer);
                    this.hideAnimTimer = null;
                }
                if (this.appearTimer) {
                    clearTimeout(this.appearTimer);
                    this.appearTimer = null;
                }
                (0, i.dx)(this);
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/4/a.js'
    }
);
require('./e/4/a.js');
__wxRoute = 'e/b1/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/b1/b.js';
define(
    'e/b1/b.js',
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
        (0, t.p)({
            externalClasses: ['observer-class'],
            retachListener: void 0,
            hasObserve: false,
            observer: void 0,
            p: {
                rootBottom: [1, 0],
                rootTop: [
                    1,
                    0,
                    function (e, t) {
                        if (e !== t && this.longObserver) {
                            this.retachObserver();
                        }
                    }
                ],
                log: [0, ''],
                intersectionRatio: [1, 0.7],
                extParams: [3, {}],
                useNew: [2, false],
                needObserve: [2, true],
                longObserver: [2, false],
                leaveObserver: [2, false]
            },
            d: {
                info: {}
            },
            impr: false,
            m: {
                pV(t) {
                    if (this.pW(t)) {
                        if (!this.impr) {
                            var { log: r, longObserver: s, leaveObserver: i } = this;
                            r
                                ? this.$impr({
                                      page_el_sn: r,
                                      extParams: this.extParams
                                  })
                                : this.t('onImpr', e(e({}, this.info), this.extParams));
                            this.impr = true;
                            !this.observer || s || i || this.observer.disconnect();
                        }
                        this.t('onEnter');
                    } else {
                        if (this.impr && this.leaveObserver && this.observer) {
                            this.observer.disconnect();
                        }
                        this.t('onLeave');
                    }
                },
                pW(e) {
                    return e.intersectionRatio >= this.intersectionRatio;
                },
                retachObserver() {
                    this.pX();
                    var { intersectionRatio: e } = this;
                    this.observer = this.createIntersectionObserver({
                        thresholds: [e]
                    });
                    this.observer
                        .relativeToViewport({
                            bottom: (0, t.I)(this.rootBottom),
                            top: (0, t.I)(this.rootTop)
                        })
                        .observe('.observer', (e) => this.pV(e));
                },
                pX() {
                    if (this.observer) {
                        this.observer.disconnect();
                        this.observer = null;
                        this.impr = false;
                    }
                }
            },
            attached() {
                if (this.$currentPage && (0, t.cZ)('/' + this.$currentPage.route)) {
                    this.retachListener = t.J.listen(272, () => {
                        if (this.needObserve && this.$currentPage && this.$currentPage.$visible) {
                            this.retachObserver();
                            this.hasObserve = true;
                        }
                    });
                }
                if (this.needObserve && !this.hasObserve) {
                    this.retachObserver();
                }
            },
            detached() {
                this.pX();
                if (this.retachListener) {
                    this.retachListener();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/b1/b.js'
    }
);
require('./e/b1/b.js');
__wxRoute = 'e/b4/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/b4/b/a.js';
define(
    'e/b4/b/a.js',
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
        (0, t.dY)({
            externalClasses: ['ex-cls-button-class'],
            properties: {
                type: {
                    type: String,
                    value: 'confirm'
                },
                text: {
                    type: String,
                    value: ''
                }
            },
            data: {
                platform: {}
            },
            lifetimes: {
                attached() {
                    var e = (0, t.b4)();
                    var a = {
                        isIOS: e.platform && 'ios' === e.platform.toLowerCase(),
                        isAndroid: e.platform && 'android' === e.platform.toLowerCase()
                    };
                    this.setData({
                        platform: a
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/b4/b/a.js'
    }
);
require('./e/b4/b/a.js');
__wxRoute = 'e/b4/e/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/b4/e/a.js';
define(
    'e/b4/e/a.js',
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

        (0, require('../../../c').dY)({
            options: {
                styleIsolation: 'apply-shared'
            },
            externalClasses: ['ex-cls-bg-class', 'ex-cls-close-icon-style'],
            properties: {
                styles: {
                    type: String,
                    value: ''
                },
                showClose: {
                    type: Boolean,
                    value: true
                },
                closeType: {
                    type: String,
                    value: 'default'
                },
                disableScroll: {
                    type: Boolean,
                    value: true
                },
                canBgClose: {
                    type: Boolean,
                    value: true
                },
                useDefaultBg: {
                    type: Boolean,
                    value: false
                }
            },
            data: {
                CLOSE_TYPES: {
                    DEFAULT: 'default',
                    INNER: 'inner',
                    ACT: 'act'
                }
            },
            methods: {
                closeDialog() {
                    this.$emit('close');
                },
                move() {}
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/b4/e/a.js'
    }
);
require('./e/b4/e/a.js');
__wxRoute = 'e/b5/c';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/b5/c.js';
define(
    'e/b5/c.js',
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

        var e;
        var t;
        var a = require('../../@babel/runtime/w');
        var i = require('../../c');
        var { store: s = {}, $apiCategory: r } = getApp();
        var {
            main: { isCustom: o }
        } = s.getState && s.getState();
        var { statusBarHeight: n, titleBarHeight: p, navBarHeight: d, menuLeftRpx: h } = (0, i.H)();
        var l = 'windows' === ((0, i.b4)() || {}).platform;
        var m = 750 - h;
        (t = e || (e = {}))[(t.NAV1000 = 1000)] = 'NAV1000';
        t[(t.NAV1001 = 1001)] = 'NAV1001';
        t[(t.NAV1002 = 1002)] = 'NAV1002';
        t[(t.NAV1003 = 1003)] = 'NAV1003';
        t[(t.NAV1004 = 1004)] = 'NAV1004';
        t[(t.NAV1005 = 1005)] = 'NAV1005';
        t[(t.NAV1006 = 1006)] = 'NAV1006';
        t[(t.NAV1007 = 1007)] = 'NAV1007';
        t[(t.NAV1008 = 1008)] = 'NAV1008';
        t[(t.NAV1009 = 1009)] = 'NAV1009';
        t[(t.NAV1010 = 1010)] = 'NAV1010';
        var c = {
            id: e.NAV1009,
            text: '调大字体',
            image: 'https://promotion.pddpic.com/promo/ktt/wx/3d0d.png.slim.png',
            tracking: {
                extParams: {
                    table_name: 9
                }
            }
        };
        var g = {
            id: e.NAV1010,
            text: '调小字体',
            image: 'https://promotion.pddpic.com/promo/ktt/wx/3d0d.png.slim.png',
            tracking: {
                extParams: {
                    table_name: 10
                }
            }
        };
        (0, i.p)({
            b: [i.x],
            lastClickTime: void 0,
            observer: void 0,
            p: {
                v2: [2, false],
                noHideTitleWithTop: [2, false],
                notFixed: [2, false],
                useTitleLogo: [2, false],
                showHeader: [
                    2,
                    true,
                    function (e) {
                        e || this.hideHeader || this.resetObserver();
                    }
                ],
                hideHeader: [2, false],
                usePlace: [2, false],
                isFixedTop: [2, true],
                back: [2, false],
                title: [0, ''],
                hideHome: [2, false],
                avatar: [0, ''],
                customBackHandle: [2, false],
                customHomeHandle: [2, false],
                customHomeText: [0, ''],
                hideBack: [2, false],
                useBottomHomeTip: [2, false],
                showHomeTip: [2, true],
                hiddenBorder: [2, false],
                titleColor: [0, '#151516'],
                enableScrollTop: [2, false],
                needResetOnShow: [2, false],
                setHeaderPointerEventNone: [2, false],
                immersiveBack: [2, false],
                showNvHomeButton: [2, false],
                backgroundColor: [0, ''],
                showHeaderTitleColor: [0, ''],
                customeIndex: [1, 0],
                observeTop: [1, 0],
                contentBoundary: [2, false],
                boundaryPadding: [1, 24],
                showHeaderNavigationCapsule: [2, false],
                headerNavigationCapsuleData: [
                    3,
                    {},
                    function (t) {
                        if (t) {
                            var s = ((t) => {
                                var { helpSellCopyActivity: s, isB: r, organizer: o } = t;
                                var n = (0, i.k)(o, 'userNo');
                                var p = {
                                    id: e.NAV1000,
                                    text: '首页',
                                    image: 'https://promotion.pddpic.com/promo/ktt/wx/0539.png.slim.png',
                                    pageUrl: i.L.index,
                                    tracking: {
                                        extParams: {
                                            table_name: 0
                                        }
                                    }
                                };
                                var d = {
                                    id: e.NAV1001,
                                    text: '联系团长',
                                    image: 'https://promotion.pddpic.com/promo/ktt/wx/3b48.png.slim.png',
                                    params: {
                                        toUserNo: n
                                    },
                                    tracking: {
                                        extParams: {
                                            table_name: 1
                                        }
                                    }
                                };
                                var h = {
                                    id: e.NAV1002,
                                    text: '搜索团购',
                                    image: 'https://promotion.pddpic.com/promo/ktt/wx/ae46.png.slim.png',
                                    pageUrl: i.L.indexSearch,
                                    params: {
                                        search_page_from: i.e0.captain,
                                        user_no: n
                                    },
                                    tracking: {
                                        extParams: {
                                            table_name: 2
                                        }
                                    }
                                };
                                var l = {
                                    id: e.NAV1003,
                                    text: '收藏与浏览',
                                    image: 'https://promotion.pddpic.com/promo/ktt/wx/3706.png.slim.png',
                                    pageUrl: i.L.viewHistory,
                                    tracking: {
                                        table_name: 3
                                    }
                                };
                                var m = {
                                    id: e.NAV1004,
                                    text: '我的购物车',
                                    image: 'https://promotion.pddpic.com/promo/ktt/wx/391b.png.slim.png',
                                    pageUrl: i.L.shoppingCart,
                                    tracking: {
                                        extParams: {
                                            table_name: 4
                                        }
                                    }
                                };
                                var u = {
                                    id: e.NAV1005,
                                    text: '我的主页',
                                    image: 'https://promotion.pddpic.com/promo/ktt/wx/e09f.png.slim.png',
                                    pageUrl: i.L.captain,
                                    params: {
                                        user_no: n
                                    },
                                    tracking: {
                                        extParams: {
                                            table_name: 5
                                        }
                                    }
                                };
                                var v = {
                                    id: e.NAV1006,
                                    text: '团长主页',
                                    image: 'https://promotion.pddpic.com/promo/ktt/wx/e09f.png.slim.png',
                                    pageUrl: i.L.captain,
                                    params: {
                                        user_no: n
                                    },
                                    tracking: {
                                        extParams: {
                                            table_name: 8
                                        }
                                    }
                                };
                                var N = {
                                    id: e.NAV1007,
                                    text: '客服消息',
                                    image: 'https://promotion.pddpic.com/promo/ktt/wx/3b48.png.slim.png',
                                    pageUrl: i.L.chatCenter,
                                    tracking: {
                                        extParams: {
                                            table_name: 6
                                        }
                                    }
                                };
                                var b = {
                                    id: e.NAV1008,
                                    text: '我的团购',
                                    image: 'https://promotion.pddpic.com/promo/ktt/wx/10fb.png.slim.png',
                                    pageUrl: i.L.personal,
                                    params: {
                                        postion_to_activity_list: true
                                    },
                                    tracking: {
                                        extParams: {
                                            table_name: 7
                                        }
                                    }
                                };
                                var k = [];
                                var x = [p, d, h, l, m];
                                var V = [v, d, h];
                                k = r ? [u, N, b] : s && s.status ? V : x;
                                Number((0, i.aF)(() => uni.getStorageSync('ktt-font-scale'), 0)) > 1 ? k.push(g) : k.push(c);
                                k.forEach((e) => {
                                    var { tracking: t } = e;
                                    if (t) {
                                        e.tracking = a(
                                            a({}, t),
                                            {},
                                            {
                                                page_el_sn: r ? 9548390 : 9548389
                                            }
                                        );
                                    }
                                });
                                return k;
                            })(t);
                            this.s({
                                headerNavList: s
                            });
                            this.qi();
                        }
                    }
                ]
            },
            d: {
                show: o || l,
                statusBarHeight: n,
                titleBarHeight: p,
                navBarHeight: d,
                menuSpace: m,
                hasLastUrl: false,
                noHomeBtn: false,
                $gray: {
                    panduoduo: false
                },
                _showHeader: false,
                headerNavigationCapsuleVisible: false,
                headerNavList: [],
                showFontScaleGuide: false
            },
            pageLifetimes: {
                show: function () {
                    if (this.needResetOnShow) {
                        this.resetObserver();
                    }
                }
            },
            attached() {
                this.backHandle = (0, i.t)(this.backHandle);
                this.lastClickTime = null;
                var { lastUrl: e = '' } = (0, i.d$)() || {};
                if (e) {
                    this.s({
                        hasLastUrl: true
                    });
                }
                if ('embedded' === r) {
                    this.s({
                        hideHome: true
                    });
                }
                this.s({
                    _showHeader: this.showHeader
                });
                this.showHeader || this.hideHeader || this.resetObserver();
            },
            detached() {
                this.lastClickTime = null;
                if (this.observer) {
                    this.observer.disconnect();
                }
            },
            m: {
                lT(e) {
                    var { nav: t } = (0, i.g)(e);
                    var { tracking: a } = t;
                    if (a) {
                        this.$impr(a);
                    }
                },
                qa() {
                    var { headerNavList: t } = this;
                    var a = t.map((t) => {
                        var { id: a } = t;
                        return a === e.NAV1010 ? c : a === e.NAV1009 ? g : t;
                    });
                    this.s({
                        headerNavList: a
                    });
                },
                qb(t) {
                    var { nav: a } = (0, i.g)(t);
                    var { pageUrl: s, params: r, id: o, tracking: n } = a;
                    if (n) {
                        this.$click(n);
                    }
                    s
                        ? (0, i.O)({
                              url: a.pageUrl,
                              params: r
                          })
                        : o === e.NAV1001
                        ? this.t('goToChat')
                        : o == e.NAV1009
                        ? (this.t('enlargeFontScale'), this.qa())
                        : o == e.NAV1010 && (this.t('resetFontScale'), this.qa());
                    this.s({
                        headerNavigationCapsuleVisible: false
                    });
                },
                qc() {
                    this.s({
                        headerNavigationCapsuleVisible: false
                    });
                },
                qd() {
                    this.s({
                        headerNavigationCapsuleVisible: true
                    });
                },
                resetObserver() {
                    this.observer = this.createIntersectionObserver({});
                    this.observer
                        .relativeToViewport({
                            top: (0, i.I)(this.observeTop) || 0
                        })
                        .observe('.observer-line', (e) => {
                            var { intersectionRatio: t } = e || {};
                            0 === t ? this.qe(true) : this.qe(false);
                        });
                },
                qe(e) {
                    var { _showHeader: t, showHeader: a, hideHeader: i } = this;
                    (a && !i) ||
                        t === e ||
                        (this.s({
                            _showHeader: e
                        }),
                        this.t('showHeaderChange', {
                            show: e
                        }));
                },
                qf() {
                    this.customHomeHandle
                        ? this.t('home')
                        : (0, i.dz)({
                              url: i.L.index
                          });
                },
                backHandle() {
                    if (this.customBackHandle) {
                        this.t('back');
                    } else {
                        var { lastUrl: e } = (0, i.d$)();
                        if (e) {
                            return (0, i.dy)();
                        }
                        (0, i.dz)({
                            url: i.L.index
                        });
                    }
                },
                qg() {
                    var { enableScrollTop: e } = this;
                    if (e) {
                        if (this.lastClickTime) {
                            var t = Date.now();
                            if (t - this.lastClickTime < 300) {
                                this.handleScrollTop();
                            }
                            this.lastClickTime = t;
                        } else {
                            this.lastClickTime = Date.now();
                        }
                    }
                },
                handleScrollTop() {
                    var { _showHeader: e } = this;
                    if (e) {
                        uni.pageScrollTo({
                            scrollTop: 0
                        });
                    }
                },
                qh() {
                    this.s({
                        showFontScaleGuide: false
                    });
                    this.setCloudStorage({
                        scene: 127,
                        data: 1
                    });
                },
                qi: (0, i._)(function () {
                    var that = this;
                    var t = (0, i.b4)();
                    var a = 1;
                    if ((0, i.aK)(t.SDKVersion, '2.20.1') >= 0) {
                        var { fontSizeScaleFactor: s } = uni.getAppBaseInfo();
                        a = s || 1;
                    }
                    if (!(a <= 1)) {
                        return (0, i.G)(
                            (0, i.o)(function () {
                                return (0, i.f)(that.getCloudStorage(127), function (t) {
                                    if (1 !== Number(t)) {
                                        that.s({
                                            showFontScaleGuide: true
                                        });
                                    }
                                });
                            }, i.q)
                        );
                    }
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/b5/c.js'
    }
);
require('./e/b5/c.js');
__wxRoute = 'e/bi/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/bi/a.js';
define(
    'e/bi/a.js',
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
            options: {
                virtualHost: true
            },
            p: {
                openType: [0, 'getPhoneNumber'],
                customStyle: [0, ''],
                disabled: [2, false],
                inModal: [2, false]
            },
            d: {
                useSms: false,
                showSmsVerifyDialog: false,
                $gray: {
                    forceSmsVerify: false
                }
            },
            lifetimes: {
                attached() {
                    (0, e.b9)('2.21.2') ||
                        this.s({
                            useSms: true
                        });
                }
            },
            m: {
                getPhoneNumber(e) {
                    if (1400001 === e.detail.errno) {
                        this.$error({
                            e: 'getPhoneNumber need charge',
                            msg: 'getPhoneNumber error',
                            errorCode: 19216224
                        });
                        return void this.s(
                            {
                                useSms: true
                            },
                            () => {
                                this.ph();
                            }
                        );
                    }
                    this.t('getPhoneNumber', e);
                },
                btnTap(e) {
                    this.t('btnTap', e);
                },
                ph() {
                    (0, e.K)({
                        type: 'sms_verify_track',
                        tags: {}
                    });
                    this.s({
                        showSmsVerifyDialog: true
                    });
                },
                pi() {
                    this.s({
                        showSmsVerifyDialog: false
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/bi/a.js'
    }
);
require('./e/bi/a.js');
__wxRoute = 'e/bi/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/bi/b/a.js';
define(
    'e/bi/b/a.js',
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
        var s = {
            INIT: 0,
            READY: 1,
            WAIT: 2
        };
        var t = '1000117';
        (0, e.p)({
            p: {},
            d: {
                SMS_SEND_STATUS: s,
                waitEndTime: 0,
                phoneNumber: '',
                verifyCode: '',
                smsSendStatus: s.INIT
            },
            mobileNo: '',
            mobileId: '',
            m: {
                close(e, s) {
                    this.t('close');
                    s ||
                        this.t('getPhoneNumber', {
                            errMsg: 'getPhoneNumber:fail user close dialog'
                        });
                },
                pj(s) {
                    var { value: t } = (0, e.g)(s);
                    this.s(
                        {
                            phoneNumber: t
                        },
                        () => {
                            this.check();
                        }
                    );
                },
                pk(s) {
                    var { value: t } = (0, e.g)(s);
                    this.s({
                        verifyCode: t
                    });
                },
                pl() {
                    return /^1[3-9]\d{9}$/.test(this.phoneNumber || '');
                },
                check() {
                    if (this.smsSendStatus !== s.WAIT) {
                        this.s({
                            smsSendStatus: this.pl() ? s.READY : s.INIT
                        });
                    }
                },
                pm() {
                    if (this.pl()) {
                        var { phoneNumber: i } = this;
                        this.$baseRequest({
                            url: '/api/francis/mobile/code/auth/query',
                            data: {
                                scene: t,
                                mobile: i + '',
                                mobile_type: 1,
                                digits: 6
                            },
                            $c: true
                        })
                            .then((e) => {
                                if (null == e ? void 0 : e.result) {
                                    var { mobileId: t } = e;
                                    this.mobileNo = i;
                                    this.mobileId = t;
                                    this.s({
                                        smsSendStatus: s.WAIT,
                                        waitEndTime: Date.now() + 59000
                                    });
                                }
                            })
                            .catch(e.e);
                    } else {
                        this.$showToast({
                            title: '请输入正确的11位手机号码',
                            icon: 'none'
                        });
                    }
                },
                pn() {
                    this.s({
                        smsSendStatus: this.pl() ? s.READY : s.INIT,
                        waitEndTime: 0
                    });
                },
                submit() {
                    this.pl()
                        ? this.verifyCode
                            ? this.mobileNo === this.phoneNumber + ''
                                ? this.$baseRequest({
                                      url: '/api/francis/mobile/code/auth/verify',
                                      data: {
                                          mobile_id: this.mobileId,
                                          scene: t,
                                          code: this.verifyCode
                                      },
                                      $c: true
                                  })
                                      .then((e) => {
                                          if (null == e ? void 0 : e.result) {
                                              var { sessionId: s } = e;
                                              this.t('getPhoneNumber', {
                                                  errMsg: 'getPhoneNumber:ok',
                                                  authMode: 2,
                                                  sessionId: s,
                                                  scene: t
                                              });
                                              this.close({}, true);
                                          } else {
                                              this.s({
                                                  verifyCode: ''
                                              });
                                          }
                                      })
                                      .catch(() => {
                                          this.s({
                                              verifyCode: ''
                                          });
                                      })
                                : this.$showToast({
                                      title: '请使用发送短信的手机号完成验证',
                                      icon: 'none'
                                  })
                            : this.$showToast({
                                  title: '请输入短信验证码',
                                  icon: 'none'
                              })
                        : this.$showToast({
                              title: '请输入正确的11位手机号码',
                              icon: 'none'
                          });
                },
                po() {
                    this.s({
                        phoneNumber: ''
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/bi/b/a.js'
    }
);
require('./e/bi/b/a.js');
__wxRoute = 'e/bz/d';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/bz/d.js';
define(
    'e/bz/d.js',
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

        var r = require('../../@babel/runtime/w');
        var t = require('../../c');
        require('../../n/bh/a');
        var e = {
            'commimg.pddpic.com': ['commimg-1.pddpic.com', 'commimg-2.pddpic.com'],
            'funimg.pddpic.com': ['funimg-1.pddpic.com', 'funimg-2.pddpic.com'],
            'avatar3.pddpic.com': ['avatar3-1.pddpic.com', 'avatar3-2.pddpic.com'],
            't16img.yangkeduo.com': ['commimg-1.pddpic.com', 'commimg-2.pddpic.com'],
            'video3.pddpic.com': ['video3.yangkeduo.com'],
            'promotion.pddpic.com': ['promotion-1.pddpic.com', 'promotion-2.pddpic.com', 'promotion-3.pddpic.com']
        };
        var i = ['49.234.253.16', '212.129.222.100'];
        class o {
            constructor(r) {
                this.domainQueue = [];
                this.ipQueue = [];
                this.currentSrc = r;
                var t = this._parseUrl(r);
                this.protocol = t.protocol;
                this.host = t.host;
                this.path = t.path;
                if (this.host && e[this.host]) {
                    this.domainQueue = [...e[this.host]];
                }
                if (i && i.length > 0) {
                    this.ipQueue = [...i];
                }
            }
            _parseUrl(r) {
                var t = r.match(/^(https?:)\/\/([^\/]+)(\/.*)?$/);
                return t
                    ? {
                          protocol: t[1],
                          host: t[2],
                          path: t[3] || ''
                      }
                    : {
                          protocol: '',
                          host: '',
                          path: ''
                      };
            }
            getNextUrl() {
                var r = this.domainQueue.shift();
                if (r) {
                    this.currentSrc = this.protocol + '//' + r + this.path;
                    console.log('[ImgWrap] 切换备用域名: ' + r);
                    return this.currentSrc;
                }
                var t = this.ipQueue.shift();
                return t ? ((this.currentSrc = this._buildUrlWithHostParam(t)), console.log('[ImgWrap] 切换备用IP: ' + t + ' (with host param)'), this.currentSrc) : null;
            }
            _buildUrlWithHostParam(r) {
                var t = this.protocol + '//' + r + this.path;
                var e = 'host=' + encodeURIComponent(this.host);
                this.path.includes('?') ? (t += '&' + e) : (t += '?' + e);
                return t;
            }
        }
        (0, t.p)({
            retryManager: null,
            externalClasses: ['external-class'],
            p: {
                useOrigin: [2, false],
                externalStyle: [
                    0,
                    '',
                    function (r) {
                        var t = r || '';
                        if (t !== this.style) {
                            this.s({
                                style: t
                            });
                        }
                    }
                ],
                noProcessUrl: [2, false],
                src: [
                    0,
                    '',
                    function (r, t) {
                        var e = this.pR(r);
                        this.s(e);
                        this.pS(e.url);
                        if (r !== t) {
                            this.s({
                                loaded: false
                            });
                        }
                    }
                ],
                errorSrc: [0, ''],
                lazyLoad: [2, false],
                quality: [1, 80],
                mode: [0, 'scaleToFill'],
                optimize: [2, true],
                resizeWidth: [1, 0],
                resizeMaxWidth: [1, 0],
                webp: [2, true],
                watermark: [3, {}],
                showImgLoading: [2, false],
                mask: [2, false],
                showMenuByLongpress: [2, false]
            },
            d: {
                url: '',
                webpEnable: false,
                loaded: false,
                style: ''
            },
            m: {
                pR(r) {
                    var e = r;
                    var { quality: i, resizeWidth: o, resizeMaxWidth: a, webp: s, optimize: p, useOrigin: h, watermark: d, noProcessUrl: n } = this;
                    var c = (0, t.dR)();
                    var l = e.match(/\.webp$/);
                    if (n || e.indexOf('http://tmp') > -1) {
                        return {
                            url: r,
                            webpEnable: !(!c || !l)
                        };
                    }
                    if (e.indexOf('.gif') >= 0) {
                        return this.formatGifUrlToWebp(e);
                    }
                    var m = c && s && (!o || o > 335);
                    if (h) {
                        e = (0, t.$)(e);
                        m = false;
                    }
                    var u = c && (m || l);
                    return p
                        ? {
                              url: (0, t.dS)(e, {
                                  resizeWidth: o,
                                  resizeMaxWidth: a,
                                  webpEnable: m,
                                  quality: i,
                                  watermark: d
                              }),
                              webpEnable: !!u
                          }
                        : {
                              url: (0, t.dT)(e),
                              webpEnable: !!u
                          };
                },
                pS(r) {
                    if (r) {
                        this.retryManager = new o(r);
                    }
                },
                imgLoadFinish(r) {
                    var { showImgLoading: t } = this;
                    if (t) {
                        this.s({
                            loaded: true
                        });
                    }
                    this.t('imgLoadFinish', {
                        e: r
                    });
                },
                handleError(e) {
                    var i;
                    var { url: o } = this;
                    var a = (0, t.dU)(o);
                    var s = (null === (i = this.$currentPage) || void 0 === i ? void 0 : i.$originUrl) || '';
                    t.dV.getOrProbePeerIp(a).then((i) => {
                        (0, t.ba)({
                            name: 'errLoadImage',
                            errorCode: 17723210,
                            error: a,
                            staticUrl: o,
                            pageUrl: s,
                            module: t.aD.RESOURCE,
                            data: r(
                                r(
                                    {
                                        domain: a ? 'https://' + a : '',
                                        imgsrc: o
                                    },
                                    i
                                        ? {
                                              peerIp: i
                                          }
                                        : {}
                                ),
                                {},
                                {
                                    errMsg: (0, t.k)(e, 'detail.errMsg')
                                }
                            )
                        });
                    });
                    if (this.retryManager) {
                        var p = this.retryManager.getNextUrl();
                        p
                            ? this.s({
                                  url: p
                              })
                            : (console.error('[ImgWrap] 所有重试方案均失败'),
                              this.t('onError', {
                                  error: e
                              }));
                    } else {
                        this.t('onError', {
                            error: e
                        });
                    }
                },
                formatGifUrlToWebp(r) {
                    if (void 0 === r) {
                        r = '';
                    }
                    var e = this.getCanGifToWebp();
                    var i = (0, t.dT)(r);
                    if (e) {
                        var o = 'imageMogr2/format/webp/ignore-error/2';
                        return {
                            webpEnable: true,
                            url: i + (i.indexOf('?') > 0 ? '|' + o : '?' + o)
                        };
                    }
                    return {
                        webpEnable: false,
                        url: i
                    };
                },
                getCanGifToWebp() {
                    var { platform: r, system: e = '' } = (0, t.b4)() || {};
                    var i = 'ios' === r;
                    var o = e.split(' ')[1] || '';
                    return !i || (i && parseFloat(o) >= 15);
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/bz/d.js'
    }
);
require('./e/bz/d.js');
__wxRoute = 'e/c2/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/c2/a.js';
define(
    'e/c2/a.js',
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

        var r = require('../../c');
        (0, r.p)({
            b: [
                (0, r.b$)({
                    m: {
                        report(o) {
                            var t;
                            null === (t = (0, r.aW)()) || void 0 === t || t.touchHandler(o);
                        },
                        fe(r) {
                            this.report(r);
                        },
                        onTouchMove(r) {
                            this.report(r);
                        }
                    }
                })
            ],
            options: {
                virtualHost: true
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/c2/a.js'
    }
);
require('./e/c2/a.js');
__wxRoute = 'e/c6/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/c6/a.js';
define(
    'e/c6/a.js',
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
            externalClasses: ['popover-class', 'arrow-class'],
            eventHandler: void 0,
            p: {
                showArrow: [2, true],
                bgClickable: [2, false]
            },
            d: {},
            lifetimes: {
                attached() {
                    this.eventHandler = e.J.listenOnce(212, () => {
                        setTimeout(() => {
                            this.hide();
                        }, 0);
                    });
                },
                detached() {
                    if (this.eventHandler) {
                        this.eventHandler();
                    }
                }
            },
            m: {
                hide() {
                    this.t('close');
                },
                ru() {
                    this.t('bgClick');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/c6/a.js'
    }
);
require('./e/c6/a.js');
__wxRoute = 'e/cl/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/cl/b.js';
define(
    'e/cl/b.js',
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

        var t = require('../../c');
        (0, t.p)({
            externalClasses: ['content-class', 'wrap-class', 'cancel-class', 'confirm-class', 'modal-opts-class', 'close-class', 'high-light-class'],
            _wxModalEventId: '',
            p: {
                cancelText: String,
                confirmText: String,
                confirmOpenType: [0, ''],
                cancelOpenType: [0, ''],
                overHeader: [2, false],
                canBgClose: [2, false],
                overDialog: [2, false],
                wxModal: [2, false],
                title: [0, ''],
                content: [0, ''],
                customWXTitleSlot: [2, false],
                customWXContentSlot: [2, false],
                showClose: [2, false],
                show: [2, false],
                highlightBtn: [2, false],
                lighterMask: [2, false],
                buttonNoWrap: [2, false],
                customButtonStyle: [0, '']
            },
            d: {},
            m: {
                move() {},
                onClose(e) {
                    var { fromBg: o } = (0, t.g)(e);
                    (o && !this.canBgClose) ||
                        (this._wxModalAction('close'),
                        this.t('close', {
                            fromBg: o
                        }));
                },
                onCancel() {
                    this._wxModalAction('cancel');
                    this.t('cancel');
                },
                onConfirm() {
                    this._wxModalAction('confirm');
                    this.t('confirm');
                },
                showModal(e) {
                    var {
                        title: o,
                        content: n,
                        cancelText: s,
                        confirmText: c,
                        highlightBtn: l,
                        showClose: i,
                        customButtonStyle: a,
                        success: h,
                        complete: r,
                        confirmOpenType: m
                    } = e;
                    var d = {
                        show: true,
                        highlightBtn: l,
                        showClose: i,
                        title: o,
                        content: n,
                        cancelText: s,
                        confirmText: c,
                        customButtonStyle: a
                    };
                    if (m) {
                        d.confirmOpenType = m;
                    }
                    this.s(d);
                    this._wxModalEventId = '_wxModal_' + (0, t.bO)();
                    return new Promise((e) => {
                        t.J.listenOnce(this._wxModalEventId, (t) => {
                            this._wxModalEventId = '';
                            this.s({
                                show: false
                            });
                            if (h) {
                                h();
                            }
                            if (r) {
                                r();
                            }
                            e({
                                confirm: 'confirm' === t,
                                cancel: 'cancel' === t,
                                close: 'close' === t
                            });
                        });
                    });
                },
                _wxModalAction(e) {
                    if (this._wxModalEventId) {
                        t.J.triggerOnce(this._wxModalEventId, e);
                    }
                },
                getPhoneNumber(t) {
                    this.t('getPhoneNumber', t.detail);
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/cl/b.js'
    }
);
require('./e/cl/b.js');
__wxRoute = 'e/dc/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/dc/a.js';
define(
    'e/dc/a.js',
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

        var t = require('../../c');
        var e = 'true';
        var o = false;
        var a = true;
        (0, t.p)({
            options: {},
            d: {
                showDialog: false
            },
            b: [
                t.x,
                (0, t.bI)({
                    mapState: {
                        bUserInfo: t.bY
                    }
                })
            ],
            pageLifetimes: {
                show() {
                    if (this.showDialog && o) {
                        this.s({
                            showDialog: false
                        });
                    }
                }
            },
            lifetimes: {
                attached: (0, t._)(function () {
                    var that = this;
                    if (!((0, t.k)((0, t.ax)(), '$originUrl') || '').includes('emptyPrivacyPolicyPage') && !o) {
                        if (uni.getStorageSync('agree_protocol') !== e) {
                            that._remove = t.J.listenOnce('protocolDialogAction', (t) => {
                                if (t) {
                                    o = false;
                                    that.rA();
                                    that.setCloudStorage({
                                        scene: 134,
                                        data: {
                                            agreeProtocol: 0
                                        }
                                    });
                                }
                            });
                            return (0, t.o)(
                                function () {
                                    return (0, t.f)(that.getCloudStorage(134), function (t) {
                                        var { agreeProtocol: i } = t || {};
                                        if (1 === i) {
                                            uni.setStorageSync('agree_protocol', e);
                                            that._remove();
                                            return void (o = true);
                                        }
                                        if (0 === i) {
                                            that.rA();
                                        }
                                    });
                                },
                                function () {
                                    o = true;
                                }
                            );
                        }
                        o = true;
                    }
                }),
                detached() {
                    if (this._remove) {
                        this._remove();
                    }
                }
            },
            m: {
                rA() {
                    this.$impr({
                        page_el_sn: 10345056
                    });
                    if (a) {
                        a = false;
                        uni.hideTabBar({});
                    }
                    this.s({
                        showDialog: true
                    });
                },
                confirm: (0, t.t)(function () {
                    this.$click({
                        page_el_sn: 10345055
                    });
                    this.setCloudStorage({
                        scene: 134,
                        data: {
                            agreeProtocol: 1
                        }
                    });
                    try {
                        uni.setStorageSync('agree_protocol', e);
                    } catch (i) {
                        console.log('CatchClause', i);
                        console.log('CatchClause', i);
                    }
                    this.s({
                        showDialog: false
                    });
                    o = true;
                    a ||
                        ((a = true),
                        uni.showTabBar({
                            fail() {
                                this.$nextTick(() => {
                                    uni.showTabBar({});
                                });
                            }
                        }));
                    var { bUserInfo: i } = this;
                    if ((0, t.a7)(t.c9, i).length > 0) {
                        (0, t.a9)({
                            protocols: t.c9
                        });
                    }
                }, 1000),
                cancel: (0, t.t)(function () {
                    this.$click({
                        page_el_sn: 10345056
                    });
                    (0, t.O)({
                        url: t.L.emptyPrivacyPolicyPage
                    });
                }, 1000),
                rB: (0, t.t)(function () {
                    (0, t.eC)({
                        path: 'https://mstatic.pinduoduo.com/kael-protocol/9c4a5e45-d018-4904-a86c-c558b9bc1252/index.html'
                    });
                }, 1000),
                rC: (0, t.t)(function () {
                    (0, t.eC)({
                        path: 'https://mstatic.pinduoduo.com/kael-protocol/fc8160f6-cb73-4747-b15a-b330002662fd/index.html'
                    });
                }, 1000)
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/dc/a.js'
    }
);
require('./e/dc/a.js');
__wxRoute = 'e/ep/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/ep/b.js';
define(
    'e/ep/b.js',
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

        var r = require('../../@babel/runtime/w');
        (0, require('../../c').p)({
            m: {
                showModal(e) {
                    return this.$showModal(
                        r(
                            r({}, e),
                            {},
                            {
                                id: '_inner_wx_modal'
                            }
                        )
                    );
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/ep/b.js'
    }
);
require('./e/ep/b.js');
__wxRoute = 'e/p/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'e/p/a.js';
define(
    'e/p/a.js',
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
            observer: void 0,
            externalClasses: ['external-class'],
            options: {
                virtualHost: true
            },
            p: {
                content: [
                    0,
                    '',
                    function (t) {
                        t && '0' !== t && 'false' !== t
                            ? this.s(
                                  {
                                      isText: !/^\d+\+?$/.test(t)
                                  },
                                  () => {
                                      this.n0();
                                  }
                              )
                            : this.s({
                                  content: ''
                              });
                    }
                ],
                dot: [2, false],
                pureText: [2, false],
                noExtra: [2, false]
            },
            d: {
                isText: false,
                extraBias: 0
            },
            m: {
                n0() {
                    this.noExtra ||
                        (this.observer && this.observer.disconnect(),
                        (this.observer = this.createIntersectionObserver({})),
                        this.observer
                            .relativeToViewport({
                                right: 0
                            })
                            .observe('.badge', (t) => {
                                var { relativeRect: e, boundingClientRect: s } = t || {};
                                if (e.right - s.right < 4) {
                                    var r = 4 - e.right + s.right;
                                    this.s({
                                        extraBias: r
                                    });
                                }
                            }));
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'e/p/a.js'
    }
);
require('./e/p/a.js');
