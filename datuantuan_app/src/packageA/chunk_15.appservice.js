$gwx6_XC_7 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_7 || [];
        function gz$gwx6_XC_7_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([[7], [3, 'show']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1;
        }
        function gz$gwx6_XC_7_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([1, false]);
                Z([[7], [3, 'styles']]);
                Z([3, 'gm']);
                Z([3, 'N3']);
                Z([3, 'bq']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/e358']]]);
                Z([[7], [3, 'currentEditeNotice']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_2);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_2;
        }
        function gz$gwx6_XC_7_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'h-4 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'forbidInfo']], [3, 'visible']],
                        [1, 'h4'],
                        [1, 't6']
                    ]
                ]);
                Z([3, 'close']);
                Z([3, 'bq']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/5d61']]]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'forbidInfo']], [3, 'list']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'getForbid']);
                Z([3, 'h-7']);
                Z([3, '200']);
                Z([3, '50']);
                Z([[6], [[7], [3, 'forbidInfo']], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'h-_']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'forbidInfo']], [3, 'loading']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_3);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_3;
        }
        function gz$gwx6_XC_7_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_4 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'dw']);
                Z([
                    a,
                    [3, 'padding-top: '],
                    [[6], [[7], [3, 'kttHeader']], [3, 'statusBarHeight']],
                    [3, 'px; height: '],
                    [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']],
                    [3, 'px;']
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'status']],
                                [1, 'ready']
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'status']],
                                [1, 'unauth']
                            ]
                        ],
                        [
                            [2, '==='],
                            [[7], [3, 'status']],
                            [1, 'prepare']
                        ]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [1, 'living']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [1, 'living']
                ]);
                Z([3, 'iab']);
                Z([3, 'fo']);
                Z([[6], [[7], [3, 'organizer']], [3, 'avatar']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'onlineCount']],
                    [
                        [2, '>'],
                        [[7], [3, 'onlineCount']],
                        [1, 0]
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isFromObs']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [1, 'end']
                ]);
                Z([
                    [2, '>'],
                    [[7], [3, 'exitTime']],
                    [1, 1]
                ]);
                Z(z[9]);
                Z(z[6]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_4);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_4;
        }
        function gz$gwx6_XC_7_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_5 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'showOnline']);
                Z([3, 'iaj']);
                Z([3, 'aio']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/2584']]]);
                Z([3, '']);
                Z([3, 'qV']);
                Z([3, 'iam']);
                Z([[6], [[7], [3, 'liveSummary']], [3, 'current']]);
                Z([[7], [3, 'animateDuration']]);
                Z([3, '0']);
                Z([
                    [2, '>'],
                    [[6], [[6], [[6], [[7], [3, 'liveSummary']], [3, 'online']], [3, 'list']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'h-7']);
                Z([[6], [[6], [[7], [3, 'liveSummary']], [3, 'online']], [3, 'list']]);
                Z([3, 'index']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '>='],
                    [[6], [[6], [[6], [[7], [3, 'liveSummary']], [3, 'online']], [3, 'list']], [3, 'length']],
                    [1, 100]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '<'],
                        [[6], [[6], [[6], [[7], [3, 'liveSummary']], [3, 'online']], [3, 'list']], [3, 'length']],
                        [1, 100]
                    ],
                    [
                        [2, '>'],
                        [[6], [[6], [[6], [[7], [3, 'liveSummary']], [3, 'online']], [3, 'list']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[6], [[6], [[7], [3, 'liveSummary']], [3, 'online']], [3, 'loading']]
                ]);
                Z([3, '1']);
                Z([3, '一大波人正在赶来']);
                Z(z[18]);
                Z([3, 'remove']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_5);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_5;
        }
        function gz$gwx6_XC_7_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_6 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'm4']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'user_info']], [3, 'avatar']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_6);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_6;
        }
        function gz$gwx6_XC_7_7() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_7) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_7;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_7 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'b1t '],
                    [
                        [2, '?:'],
                        [[7], [3, 'chooseNoticeVisible']],
                        [1, 'h4'],
                        [1, 't6']
                    ]
                ]);
                Z([3, 'closeNotice']);
                Z([3, 'bq']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/7418']]]);
                Z([[7], [3, 'billboardVolist']]);
                Z([3, 'editNoticeContext']);
                Z([[7], [3, 'item']]);
                Z(z[6]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_7);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_7;
        }
        function gz$gwx6_XC_7_8() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_8) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_8;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_8 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'realLiving']]);
                Z([3, 'iav']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/db41']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_8);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_8;
        }
        function gz$gwx6_XC_7_9() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_9) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_9;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_9 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'idp '],
                    [
                        [2, '?:'],
                        [[7], [3, 'visible']],
                        [1, 'h4'],
                        [1, 't6']
                    ]
                ]);
                Z([3, 'dd']);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'tabs']], [[7], [3, 'tabIdx']]], [3, 'key']],
                    [[6], [[7], [3, 'TAB_KEYS']], [3, 'BEAUTY']]
                ]);
                Z([[7], [3, 'filterOptions']]);
                Z([3, 'changeFilter']);
                Z([3, 'item']);
                Z([[7], [3, 'index']]);
                Z([
                    a,
                    [3, 'e_ '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'filterIdx']],
                            [[7], [3, 'index']]
                        ],
                        [1, 'gu'],
                        [1, '']
                    ]
                ]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [[6], [[7], [3, 'item']], [3, 'imgSrc']]]]);
                Z([[7], [3, 'showTips']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_9);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_9;
        }
        function gz$gwx6_XC_7_10() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_10) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_10;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_10 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'openConfig']);
                Z([a, [3, 'iaw __status-'], [[7], [3, 'status']]]);
                Z([[7], [3, 'newSetting']]);
                Z([
                    a,
                    [3, 'bu6 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'pusherConfig']], [3, 'visible']],
                        [1, 'h4'],
                        [1, 't6']
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isFromObs']]
                ]);
                Z([3, 'togglePosition']);
                Z([3, 'item']);
                Z([3, 'e_']);
                Z([3, 'aspectFit']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/1f4b']]]);
                Z([3, 'toggleMirror']);
                Z(z[6]);
                Z([[6], [[6], [[7], [3, 'pusherConfig']], [3, 'config']], [3, 'mirror']]);
                Z(z[7]);
                Z(z[8]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/f537']]]);
                Z(z[7]);
                Z(z[8]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/d44c']]]);
                Z([3, 'toggleMic']);
                Z(z[6]);
                Z([[6], [[6], [[7], [3, 'pusherConfig']], [3, 'config']], [3, 'enableMic']]);
                Z(z[7]);
                Z(z[8]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/1aec']]]);
                Z(z[7]);
                Z(z[8]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/134f']]]);
                Z([3, 'toggleBeauty']);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/e5bc']]]);
                Z([3, 'showForbid']);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/2e46']]]);
                Z([3, 'showNotice']);
                Z([3, 'item iay']);
                Z(z[7]);
                Z(z[8]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/5728']]]);
                Z([3, 'wk']);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/f6b8.png.slim.png']);
                Z([[7], [3, 'newBeauty']]);
                Z([3, 'toLivingConfig']);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/bb65']]]);
                Z([3, 'changeBeauty']);
                Z([[6], [[7], [3, 'pusherConfig']], [3, 'visibleBeauty']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_10);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_10;
        }
        function gz$gwx6_XC_7_11() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_11) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_11;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_11 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closePanel']);
                Z([3, 'br3']);
                Z([[7], [3, 'showRecordPanel']]);
                Z([1, false]);
                Z([3, '本场红包记录']);
                Z([3, 'bk_']);
                Z([3, 'kv']);
                Z([3, 'body']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadListData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#f5f5f5']);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([[6], [[7], [3, 'item']], [3, 'isUsing']]);
                Z([[7], [3, 'showPacketDetailPanel']]);
                Z([3, 'wn']);
                Z([[7], [3, 'curEventNo']]);
                Z(z[18]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_11);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_11;
        }
        function gz$gwx6_XC_7_12() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_12) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_12;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_12 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, 'bee']);
                Z([3, 'body']);
                Z([3, 'handleSubmit']);
                Z([3, 'activity-panel']);
                Z([[7], [3, 'selectList']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_12);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_12;
        }
        function gz$gwx6_XC_7_13() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_13) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_13;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_13 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'showTip']],
                    [[7], [3, 'showShareTips']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_13);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_13;
        }
        function gz$gwx6_XC_7_14() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_14) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_14;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_14 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'ia6 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'userCardInfo']], [3, 'visible']],
                        [1, 'h4'],
                        [1, 't6']
                    ]
                ]);
                Z([3, 'g3']);
                Z([[6], [[7], [3, 'userCardInfo']], [3, 'avatar']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_14);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_14;
        }
        function gz$gwx6_XC_7_15() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_15) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_15;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_15 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'isFromObs']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [1, 'living']
                ]);
                Z([3, 'at']);
                Z([[7], [3, 'liveInfo']]);
                Z([[7], [3, 'performance']]);
                Z([[7], [3, 'playUrlList']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [
                            [2, '==='],
                            [[7], [3, 'status']],
                            [1, 'ready']
                        ],
                        [
                            [2, '==='],
                            [[7], [3, 'status']],
                            [1, 'living']
                        ]
                    ],
                    [
                        [2, '||'],
                        [
                            [2, '!'],
                            [[7], [3, 'isBackground']]
                        ],
                        [[7], [3, 'isAndroid']]
                    ]
                ]);
                Z([[7], [3, 'beginTime']]);
                Z([3, 'alertBack']);
                Z([3, 'pushed']);
                Z([3, 'pusher']);
                Z([[7], [3, 'pushedFlag']]);
                Z([[7], [3, 'pusherConfig']]);
                Z([[7], [3, 'realLiving']]);
                Z([[7], [3, 'start']]);
                Z([3, 'back']);
                Z([3, 'end']);
                Z(z[1]);
                Z([[7], [3, 'onlineCount']]);
                Z([[7], [3, 'organizer']]);
                Z([[7], [3, 'realtimeCount']]);
                Z([[6], [[7], [3, 'start']], [3, 'roomId']]);
                Z([[7], [3, 'status']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [1, 'living']
                    ],
                    [[7], [3, 'realLiving']]
                ]);
                Z([3, 'toggleGoodsList']);
                Z([3, 'handleEditActivity']);
                Z([3, 'handleIntroGoods']);
                Z([[7], [3, 'introGoodsInfo']]);
                Z([[7], [3, 'isColoumTab']]);
                Z(z[4]);
                Z([[7], [3, 'liveShowActivityVolist']]);
                Z([[7], [3, 'showGoodsListPanel']]);
                Z(z[25]);
                Z([[7], [3, 'goodsCount']]);
                Z([[7], [3, 'showEditTips']]);
                Z([[6], [[7], [3, 'fansCard']], [3, 'cardUrl']]);
                Z([[7], [3, 'canShare']]);
                Z([3, 'showSharePanel']);
                Z([[7], [3, 'showShareTips']]);
                Z([3, 'closeSummary']);
                Z([3, 'getOnline']);
                Z([3, 'showOnline']);
                Z([[7], [3, 'liveSummary']]);
                Z(z[19]);
                Z([[7], [3, 'orderCount']]);
                Z([[7], [3, 'payed']]);
                Z(z[21]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'liveCouponInfo']], [3, 'hadRedPacket']],
                    [[6], [[7], [3, 'liveCouponInfo']], [3, 'eventNo']]
                ]);
                Z([3, 'handSetleLivePacket']);
                Z([3, 'changeConfig']);
                Z([3, 'closeConfig']);
                Z([3, 'openConfig']);
                Z([3, 'showNotice']);
                Z([3, 'showForbid']);
                Z(z[1]);
                Z(z[13]);
                Z(z[23]);
                Z([[7], [3, 'showShare']]);
                Z([3, 'b10']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/baf9']]]);
                Z([3, 'showUser']);
                Z([[6], [[7], [3, 'start']], [3, 'showId']]);
                Z(z[26]);
                Z([3, 'handleRefreshLiveConfig']);
                Z([[7], [3, 'fansCard']]);
                Z([[6], [[7], [3, 'liveInfo']], [3, 'showId']]);
                Z([[7], [3, 'liveShowConfigVo']]);
                Z([[7], [3, 'showActivityBindPanel']]);
                Z([[7], [3, 'showConfirmModal']]);
                Z([3, 'closeUserCard']);
                Z(z[62]);
                Z([[7], [3, 'userCardInfo']]);
                Z([3, 'cancelForbid']);
                Z([3, 'closeForbid']);
                Z([3, 'getForbid']);
                Z([[7], [3, 'forbidInfo']]);
                Z([3, 'closeNotice']);
                Z([3, 'editNoticeContext']);
                Z(z[53]);
                Z([[7], [3, 'chooseNoticeVisible']]);
                Z([3, 'noticeContext']);
                Z([3, 'hideSharePanel']);
                Z([[7], [3, 'externalLinkData']]);
                Z([1, false]);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'showSharePanel']]);
                Z([[7], [3, 'showEditeNotice']]);
                Z([3, 'alterUserLiveShowBillboard']);
                Z([3, 'closeEditNotice']);
                Z([3, 'refreshNotice']);
                Z([
                    [2, '||'],
                    [[7], [3, 'currentEditeNotice']],
                    [[7], [3, 'currentNotice']]
                ]);
                Z([[7], [3, 'livingNoticeVisible']]);
                Z([3, 'chooseLivingStatus']);
                Z([[7], [3, 'showEditNoticeStatus']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'livingNoticeVisible']],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [1, 'living']
                    ]
                ]);
                Z([
                    a,
                    [3, 'b1p '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showDelete']],
                        [1, 'b1n'],
                        [1, '']
                    ]
                ]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/e6f5']]]);
                Z([3, 'showEditNoticeStatus']);
                Z([3, 'changeNoticePosition']);
                Z([3, 'moveViewTouchEnd']);
                Z([3, 'moveViewTouchStart']);
                Z([
                    a,
                    [3, 'b1u '],
                    [
                        [2, '?:'],
                        [[7], [3, 'willDelete']],
                        [1, 'b1o'],
                        [1, '']
                    ]
                ]);
                Z([3, 'all']);
                Z([[7], [3, 'noticeX']]);
                Z([[7], [3, 'noticeY']]);
                Z([[7], [3, 'currentNotice']]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showFansCardDialog']]);
                Z([3, 'handleShowFansCardDialog']);
                Z(z[65]);
                Z([3, 'handleShowPacketDetail']);
                Z([[6], [[7], [3, 'liveCouponInfo']], [3, 'eventNo']]);
                Z([[7], [3, 'showPacketDetailPanel']]);
                Z([3, 'changeRedPacketRecord']);
                Z([3, 'closeRedPacketRecordPanel']);
                Z([3, 'handleCreateNewPacket']);
                Z(z[66]);
                Z([[7], [3, 'showRecordPanel']]);
                Z([[7], [3, 'showRedPacketSet']]);
                Z([3, 'closeSetPanel']);
                Z([3, 'createNewPacketSuccess']);
                Z(z[66]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_15);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_15;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_7 = true;
        var x = [
            './packageA/pages/livePush/a/a/a.wxml',
            './packageA/pages/livePush/a/b/a.wxml',
            './packageA/pages/livePush/a/c/b.wxml',
            './packageA/pages/livePush/a/d/a.wxml',
            './packageA/pages/livePush/a/e/b.wxml',
            './packageA/pages/livePush/a/e/c/a.wxml',
            './packageA/pages/livePush/a/f/b.wxml',
            './packageA/pages/livePush/a/g/a.wxml',
            './packageA/pages/livePush/a/h/a/a.wxml',
            './packageA/pages/livePush/a/h/d.wxml',
            './packageA/pages/livePush/a/i/a.wxml',
            './packageA/pages/livePush/a/j/a.wxml',
            './packageA/pages/livePush/a/k/a.wxml',
            './packageA/pages/livePush/a/l/b.wxml',
            './packageA/pages/livePush/livePush.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_7_1();
            var c3P = _mz(z, 'p', ['bind:close', 0, 'show', 1], [], e, s, gg);
            _(r, c3P);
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
            var z = gz$gwx6_XC_7_2();
            var l5P = _mz(z, 'c', ['useDefaultBg', -1, 'showClose', 0, 'styles', 1], [], e, s, gg);
            var a6P = _n('v');
            _rz(z, a6P, 'class', 2, e, s, gg);
            var t7P = _mz(z, 'g', ['bind:tap', 3, 'externalClass', 1, 'src', 2], [], e, s, gg);
            _(a6P, t7P);
            var e8P = _n('hc');
            _rz(z, e8P, 'item', 6, e, s, gg);
            _(a6P, e8P);
            _(l5P, a6P);
            _(r, l5P);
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
            var z = gz$gwx6_XC_7_3();
            var o0P = _n('v');
            _rz(z, o0P, 'class', 0, e, s, gg);
            var oBQ = _mz(z, 'g', ['bindtap', 1, 'externalClass', 1, 'src', 2], [], e, s, gg);
            _(o0P, oBQ);
            var xAQ = _v();
            _(o0P, xAQ);
            if (_oz(z, 4, e, s, gg)) {
                xAQ.wxVkey = 1;
                var fCQ = _mz(z, 'scroll-view', ['scrollX', -1, 'scrollY', -1, 'bindscrolltolower', 5, 'class', 1, 'lowerThreshold', 2, 'upperThreshold', 3], [], e, s, gg);
                var cDQ = _v();
                _(fCQ, cDQ);
                var hEQ = function (cGQ, oFQ, oHQ, gg) {
                    var aJQ = _mz(z, 'g', ['externalClass', 11, 'src', 1], [], cGQ, oFQ, gg);
                    _(oHQ, aJQ);
                    return oHQ;
                };
                cDQ.wxXCkey = 4;
                _2z(z, 9, hEQ, e, s, gg, cDQ, 'item', 'index', 'index');
                _(xAQ, fCQ);
            } else if (_oz(z, 13, e, s, gg)) {
                xAQ.wxVkey = 2;
            }
            xAQ.wxXCkey = 1;
            xAQ.wxXCkey = 3;
            _(r, o0P);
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
            var z = gz$gwx6_XC_7_4();
            var bMQ = _mz(z, 'v', ['class', 0, 'style', 1], [], e, s, gg);
            var oNQ = _v();
            _(bMQ, oNQ);
            if (_oz(z, 2, e, s, gg)) {
                oNQ.wxVkey = 1;
                var xOQ = _v();
                _(oNQ, xOQ);
                if (_oz(z, 3, e, s, gg)) {
                    xOQ.wxVkey = 1;
                    var oPQ = _n('v');
                    _rz(z, oPQ, 'class', 4, e, s, gg);
                    var cRQ = _n('v');
                    _rz(z, cRQ, 'class', 5, e, s, gg);
                    var oTQ = _n('g');
                    _rz(z, oTQ, 'src', 6, e, s, gg);
                    _(cRQ, oTQ);
                    var hSQ = _v();
                    _(cRQ, hSQ);
                    if (_oz(z, 7, e, s, gg)) {
                        hSQ.wxVkey = 1;
                    }
                    hSQ.wxXCkey = 1;
                    _(oPQ, cRQ);
                    var fQQ = _v();
                    _(oPQ, fQQ);
                    if (_oz(z, 8, e, s, gg)) {
                        fQQ.wxVkey = 1;
                    }
                    fQQ.wxXCkey = 1;
                    _(xOQ, oPQ);
                }
                xOQ.wxXCkey = 1;
                xOQ.wxXCkey = 3;
            } else if (_oz(z, 9, e, s, gg)) {
                oNQ.wxVkey = 2;
                var cUQ = _v();
                _(oNQ, cUQ);
                if (_oz(z, 10, e, s, gg)) {
                    cUQ.wxVkey = 1;
                }
                cUQ.wxXCkey = 1;
            }
            oNQ.wxXCkey = 1;
            oNQ.wxXCkey = 3;
            _(r, bMQ);
            var eLQ = _v();
            _(r, eLQ);
            if (_oz(z, 11, e, s, gg)) {
                eLQ.wxVkey = 1;
                var oVQ = _n('g');
                _rz(z, oVQ, 'src', 12, e, s, gg);
                _(eLQ, oVQ);
            }
            eLQ.wxXCkey = 1;
            eLQ.wxXCkey = 3;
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
            var z = gz$gwx6_XC_7_5();
            var aXQ = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var tYQ = _mz(z, 'g', ['externalClass', 2, 'src', 1], [], e, s, gg);
            _(aXQ, tYQ);
            _(r, aXQ);
            var eZQ = _mz(z, 'swiper', ['bindanimationfinish', 4, 'bindchange', 1, 'class', 2, 'current', 3, 'duration', 4], [], e, s, gg);
            var b1Q = _n('swiper-item');
            _rz(z, b1Q, 'itemId', 9, e, s, gg);
            var o2Q = _v();
            _(b1Q, o2Q);
            if (_oz(z, 10, e, s, gg)) {
                o2Q.wxVkey = 1;
                var x3Q = _mz(z, 'scroll-view', ['scrollX', -1, 'scrollY', -1, 'class', 11], [], e, s, gg);
                var c6Q = _v();
                _(x3Q, c6Q);
                var h7Q = function (c9Q, o8Q, o0Q, gg) {
                    var aBR = _n('xc');
                    _rz(z, aBR, 'item', 14, c9Q, o8Q, gg);
                    _(o0Q, aBR);
                    return o0Q;
                };
                c6Q.wxXCkey = 4;
                _2z(z, 12, h7Q, e, s, gg, c6Q, 'item', 'index', 'index');
                var o4Q = _v();
                _(x3Q, o4Q);
                if (_oz(z, 15, e, s, gg)) {
                    o4Q.wxVkey = 1;
                }
                var f5Q = _v();
                _(x3Q, f5Q);
                if (_oz(z, 16, e, s, gg)) {
                    f5Q.wxVkey = 1;
                }
                o4Q.wxXCkey = 1;
                f5Q.wxXCkey = 1;
                _(o2Q, x3Q);
            } else if (_oz(z, 17, e, s, gg)) {
                o2Q.wxVkey = 2;
                var tCR = _mz(z, 'bw', ['bottomMarginRatio', 18, 'hintText', 1, 'topMarginRatio', 2, 'type', 3], [], e, s, gg);
                _(o2Q, tCR);
            }
            o2Q.wxXCkey = 1;
            o2Q.wxXCkey = 3;
            o2Q.wxXCkey = 3;
            _(eZQ, b1Q);
            _(r, eZQ);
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
            var z = gz$gwx6_XC_7_6();
            var bER = _mz(z, 'g', ['externalClass', 0, 'src', 1], [], e, s, gg);
            _(r, bER);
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
            var z = gz$gwx6_XC_7_7();
            var xGR = _n('v');
            _rz(z, xGR, 'class', 0, e, s, gg);
            var oHR = _mz(z, 'g', ['bindtap', 1, 'externalClass', 1, 'src', 2], [], e, s, gg);
            _(xGR, oHR);
            var fIR = _v();
            _(xGR, fIR);
            var cJR = function (oLR, hKR, cMR, gg) {
                var lOR = _mz(z, 'hc', ['bind:tap', 5, 'data-item', 1, 'item', 2], [], oLR, hKR, gg);
                _(cMR, lOR);
                return cMR;
            };
            fIR.wxXCkey = 4;
            _2z(z, 4, cJR, e, s, gg, fIR, 'item', 'index', '');
            _(r, xGR);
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
            var z = gz$gwx6_XC_7_8();
            var tQR = _v();
            _(r, tQR);
            if (_oz(z, 0, e, s, gg)) {
                tQR.wxVkey = 1;
                var eRR = _mz(z, 'g', ['externalClass', 1, 'src', 1], [], e, s, gg);
                _(tQR, eRR);
            }
            tQR.wxXCkey = 1;
            tQR.wxXCkey = 3;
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
            var z = gz$gwx6_XC_7_9();
            var oTR = _n('v');
            _rz(z, oTR, 'class', 0, e, s, gg);
            var oVR = _n('v');
            _rz(z, oVR, 'class', 1, e, s, gg);
            var fWR = _v();
            _(oVR, fWR);
            if (_oz(z, 2, e, s, gg)) {
                fWR.wxVkey = 1;
            } else {
                fWR.wxVkey = 2;
                var cXR = _v();
                _(fWR, cXR);
                var hYR = function (c1R, oZR, o2R, gg) {
                    var a4R = _mz(z, 'v', ['bind:tap', 4, 'class', 1, 'data-idx', 2], [], c1R, oZR, gg);
                    var t5R = _mz(z, 'g', ['externalClass', 7, 'src', 1], [], c1R, oZR, gg);
                    _(a4R, t5R);
                    _(o2R, a4R);
                    return o2R;
                };
                cXR.wxXCkey = 4;
                _2z(z, 3, hYR, e, s, gg, cXR, 'item', 'index', '');
            }
            fWR.wxXCkey = 1;
            fWR.wxXCkey = 3;
            _(oTR, oVR);
            var xUR = _v();
            _(oTR, xUR);
            if (_oz(z, 9, e, s, gg)) {
                xUR.wxVkey = 1;
            }
            xUR.wxXCkey = 1;
            _(r, oTR);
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
            var z = gz$gwx6_XC_7_10();
            var b7R = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var o8R = _v();
            _(b7R, o8R);
            if (_oz(z, 2, e, s, gg)) {
                o8R.wxVkey = 1;
            }
            o8R.wxXCkey = 1;
            _(r, b7R);
            var x9R = _n('v');
            _rz(z, x9R, 'class', 3, e, s, gg);
            var o0R = _v();
            _(x9R, o0R);
            if (_oz(z, 4, e, s, gg)) {
                o0R.wxVkey = 1;
                var fAS = _mz(z, 'v', ['bindtap', 5, 'class', 1], [], e, s, gg);
                var cBS = _mz(z, 'g', ['externalClass', 7, 'mode', 1, 'src', 2], [], e, s, gg);
                _(fAS, cBS);
                _(o0R, fAS);
                var hCS = _mz(z, 'v', ['bindtap', 10, 'class', 1], [], e, s, gg);
                var oDS = _v();
                _(hCS, oDS);
                if (_oz(z, 12, e, s, gg)) {
                    oDS.wxVkey = 1;
                    var cES = _mz(z, 'g', ['externalClass', 13, 'mode', 1, 'src', 2], [], e, s, gg);
                    _(oDS, cES);
                } else {
                    oDS.wxVkey = 2;
                    var oFS = _mz(z, 'g', ['externalClass', 16, 'mode', 1, 'src', 2], [], e, s, gg);
                    _(oDS, oFS);
                }
                oDS.wxXCkey = 1;
                oDS.wxXCkey = 3;
                oDS.wxXCkey = 3;
                _(o0R, hCS);
                var lGS = _mz(z, 'v', ['bindtap', 19, 'class', 1], [], e, s, gg);
                var aHS = _v();
                _(lGS, aHS);
                if (_oz(z, 21, e, s, gg)) {
                    aHS.wxVkey = 1;
                    var tIS = _mz(z, 'g', ['externalClass', 22, 'mode', 1, 'src', 2], [], e, s, gg);
                    _(aHS, tIS);
                } else {
                    aHS.wxVkey = 2;
                    var eJS = _mz(z, 'g', ['externalClass', 25, 'mode', 1, 'src', 2], [], e, s, gg);
                    _(aHS, eJS);
                }
                aHS.wxXCkey = 1;
                aHS.wxXCkey = 3;
                aHS.wxXCkey = 3;
                _(o0R, lGS);
                var bKS = _mz(z, 'v', ['bindtap', 28, 'class', 1], [], e, s, gg);
                var oLS = _mz(z, 'g', ['externalClass', 30, 'mode', 1, 'src', 2], [], e, s, gg);
                _(bKS, oLS);
                _(o0R, bKS);
            }
            var xMS = _mz(z, 'v', ['bindtap', 33, 'class', 1], [], e, s, gg);
            var oNS = _mz(z, 'g', ['externalClass', 35, 'mode', 1, 'src', 2], [], e, s, gg);
            _(xMS, oNS);
            _(x9R, xMS);
            var fOS = _mz(z, 'v', ['bindtap', 38, 'class', 1], [], e, s, gg);
            var cPS = _mz(z, 'g', ['externalClass', 40, 'mode', 1, 'src', 2], [], e, s, gg);
            _(fOS, cPS);
            _(x9R, fOS);
            var hQS = _mz(z, 'v', ['bindtap', 43, 'class', 1], [], e, s, gg);
            var cSS = _mz(z, 'g', ['externalClass', 45, 'mode', 1, 'src', 2], [], e, s, gg);
            _(hQS, cSS);
            var oRS = _v();
            _(hQS, oRS);
            if (_oz(z, 48, e, s, gg)) {
                oRS.wxVkey = 1;
            }
            oRS.wxXCkey = 1;
            _(x9R, hQS);
            var oTS = _mz(z, 'v', ['bindtap', 49, 'class', 1], [], e, s, gg);
            var lUS = _mz(z, 'g', ['externalClass', 51, 'mode', 1, 'src', 2], [], e, s, gg);
            _(oTS, lUS);
            _(x9R, oTS);
            o0R.wxXCkey = 1;
            o0R.wxXCkey = 3;
            _(r, x9R);
            var aVS = _mz(z, 'xd', ['bind:changeBeauty', 54, 'visible', 1], [], e, s, gg);
            _(r, aVS);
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
            var z = gz$gwx6_XC_7_11();
            var bYS = _mz(z, 'p', ['bind:close', 0, 'bodyClass', 1, 'show', 1, 'showGrayBottomLine', 2, 'title', 3, 'titleClass', 4], [], e, s, gg);
            var oZS = _mz(z, 'v', ['class', 6, 'slot', 1], [], e, s, gg);
            var x1S = _v();
            _(oZS, x1S);
            if (_oz(z, 8, e, s, gg)) {
                x1S.wxVkey = 1;
                var o2S = _mz(z, 's', ['bind:loadMore', 9, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var f3S = _v();
                _(o2S, f3S);
                var c4S = function (o6S, h5S, c7S, gg) {
                    var l9S = _v();
                    _(c7S, l9S);
                    if (_oz(z, 17, o6S, h5S, gg)) {
                        l9S.wxVkey = 1;
                    }
                    l9S.wxXCkey = 1;
                    return c7S;
                };
                f3S.wxXCkey = 2;
                _2z(z, 15, c4S, e, s, gg, f3S, 'item', 'index', 'index');
                _(x1S, o2S);
            }
            var a0S = _n('t');
            _(oZS, a0S);
            x1S.wxXCkey = 1;
            x1S.wxXCkey = 3;
            _(bYS, oZS);
            _(r, bYS);
            var eXS = _v();
            _(r, eXS);
            if (_oz(z, 18, e, s, gg)) {
                eXS.wxVkey = 1;
                var tAT = _mz(z, 'g2', ['bind:close', 19, 'eventNo', 1, 'showPacketDetailPanel', 2], [], e, s, gg);
                _(eXS, tAT);
            }
            eXS.wxXCkey = 1;
            eXS.wxXCkey = 3;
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
            var z = gz$gwx6_XC_7_12();
            var bCT = _mz(z, 'p', ['useCustomClose', -1, 'bind:close', 0, 'show', 1], [], e, s, gg);
            var oDT = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var xET = _mz(z, 'gz', ['bind:onSubmit', 4, 'id', 1, 'selectList', 2], [], e, s, gg);
            _(oDT, xET);
            _(bCT, oDT);
            _(r, bCT);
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
            var z = gz$gwx6_XC_7_13();
            var fGT = _v();
            _(r, fGT);
            if (_oz(z, 0, e, s, gg)) {
                fGT.wxVkey = 1;
            }
            fGT.wxXCkey = 1;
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
            var z = gz$gwx6_XC_7_14();
            var hIT = _mz(z, 'v', ['catchtouchmove', -1, 'class', 0], [], e, s, gg);
            var oJT = _mz(z, 'g', ['externalClass', 1, 'src', 1], [], e, s, gg);
            _(hIT, oJT);
            _(r, hIT);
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
            var z = gz$gwx6_XC_7_15();
            var oLT = _n('r');
            _rz(z, oLT, 'style', 0, e, s, gg);
            var lMT = _v();
            _(oLT, lMT);
            if (_oz(z, 1, e, s, gg)) {
                lMT.wxVkey = 1;
                var xST = _v();
                _(lMT, xST);
                if (_oz(z, 2, e, s, gg)) {
                    xST.wxVkey = 1;
                    var oTT = _mz(z, 'hk', ['class', 3, 'liveInfo', 1, 'performance', 2, 'playUrlList', 3], [], e, s, gg);
                    _(xST, oTT);
                }
                xST.wxXCkey = 1;
                xST.wxXCkey = 3;
            } else if (_oz(z, 7, e, s, gg)) {
                lMT.wxVkey = 2;
                var fUT = _mz(
                    z,
                    'g5',
                    ['beginTime', 8, 'bindalertback', 1, 'bindpushed', 2, 'id', 3, 'pushedFlag', 4, 'pusherConfig', 5, 'realLiving', 6, 'start', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(lMT, fUT);
            }
            var cVT = _mz(
                z,
                'er',
                ['bindback', 16, 'bindendlive', 1, 'isFromObs', 2, 'onlineCount', 3, 'organizer', 4, 'realtimeCount', 5, 'roomId', 6, 'status', 7],
                [],
                e,
                s,
                gg
            );
            _(oLT, cVT);
            var aNT = _v();
            _(oLT, aNT);
            if (_oz(z, 24, e, s, gg)) {
                aNT.wxVkey = 1;
                var l1T = _mz(
                    z,
                    'hf',
                    [
                        'isB',
                        -1,
                        'bind:hideGoodsListPanel',
                        25,
                        'bind:onEditSetting',
                        1,
                        'bind:onIntroGoods',
                        2,
                        'introGoodsInfo',
                        3,
                        'isColoumTab',
                        4,
                        'liveInfo',
                        5,
                        'liveShowActivityVolist',
                        6,
                        'show',
                        7
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(aNT, l1T);
                var a2T = _mz(z, 'hg', ['isB', -1, 'bind:onShowGoodsList', 33, 'goodsCount', 1, 'showEditTips', 2], [], e, s, gg);
                _(aNT, a2T);
                var hWT = _v();
                _(aNT, hWT);
                if (_oz(z, 36, e, s, gg)) {
                    hWT.wxVkey = 1;
                }
                var oXT = _v();
                _(aNT, oXT);
                if (_oz(z, 37, e, s, gg)) {
                    oXT.wxVkey = 1;
                    var t3T = _mz(z, 'g8', ['bind:showSharePanel', 38, 'showShareTips', 1], [], e, s, gg);
                    _(oXT, t3T);
                }
                var e4T = _mz(
                    z,
                    'g9',
                    ['bindclosesummery', 40, 'bindgetonline', 1, 'bindshowonline', 2, 'liveSummary', 3, 'onlineCount', 4, 'orderCount', 5, 'payed', 6, 'realtimeCount', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(aNT, e4T);
                var cYT = _v();
                _(aNT, cYT);
                if (_oz(z, 48, e, s, gg)) {
                    cYT.wxVkey = 1;
                }
                var b5T = _mz(
                    z,
                    'g6',
                    [
                        'bind:setLivePacket',
                        49,
                        'bindchangeconfig',
                        1,
                        'bindcloseconfig',
                        2,
                        'bindopenconfig',
                        3,
                        'bindshowNotice',
                        4,
                        'bindshowforbid',
                        5,
                        'isFromObs',
                        6,
                        'pusherConfig',
                        7,
                        'status',
                        8
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(aNT, b5T);
                var oZT = _v();
                _(aNT, oZT);
                if (_oz(z, 58, e, s, gg)) {
                    oZT.wxVkey = 1;
                    var o6T = _mz(z, 'g', ['externalClass', 59, 'src', 1], [], e, s, gg);
                    _(oZT, o6T);
                }
                var x7T = _mz(z, 'g7', ['isB', -1, 'bindshowuser', 61, 'showId', 1], [], e, s, gg);
                _(aNT, x7T);
                var o8T = _mz(z, 'hi', ['bind:close', 63, 'bind:onRefresh', 1, 'fansCard', 2, 'kttShowId', 3, 'liveShowConfigVo', 4, 'show', 5], [], e, s, gg);
                _(aNT, o8T);
                hWT.wxXCkey = 1;
                oXT.wxXCkey = 1;
                oXT.wxXCkey = 3;
                cYT.wxXCkey = 1;
                oZT.wxXCkey = 1;
                oZT.wxXCkey = 3;
            }
            var f9T = _n('hh');
            _rz(z, f9T, 'showConfirmModal', 69, e, s, gg);
            _(oLT, f9T);
            var c0T = _mz(z, 'g_', ['bindclose', 70, 'showId', 1, 'userCardInfo', 2], [], e, s, gg);
            _(oLT, c0T);
            var hAU = _mz(z, 'ha', ['bindcancelforbid', 73, 'bindclose', 1, 'bindgetforbid', 2, 'forbidInfo', 3], [], e, s, gg);
            _(oLT, hAU);
            var oBU = _mz(z, 'hb', ['bind:closeNotice', 77, 'bindeditNoticeContext', 1, 'bindshowNotice', 2, 'chooseNoticeVisible', 3, 'id', 4], [], e, s, gg);
            _(oLT, oBU);
            var cCU = _mz(
                z,
                'eu',
                ['canShowShortLink', -1, 'externalLink', -1, 'supportPreview', -1, 'bind:close', 82, 'externalLinkData', 1, 'preLoad', 2, 'shareParams', 3, 'show', 4],
                [],
                e,
                s,
                gg
            );
            _(oLT, cCU);
            var tOT = _v();
            _(oLT, tOT);
            if (_oz(z, 87, e, s, gg)) {
                tOT.wxVkey = 1;
                var oDU = _mz(
                    z,
                    'hd',
                    ['bindalterUserLiveShowBillboard', 88, 'bindclose', 1, 'bindrefreshNotice', 2, 'currentEditeNotice', 3, 'livingNoticeVisible', 4],
                    [],
                    e,
                    s,
                    gg
                );
                _(tOT, oDU);
            }
            var lEU = _mz(z, 'he', ['bindchooseLivingStatus', 93, 'show', 1], [], e, s, gg);
            _(oLT, lEU);
            var ePT = _v();
            _(oLT, ePT);
            if (_oz(z, 95, e, s, gg)) {
                ePT.wxVkey = 1;
                var aFU = _n('v');
                _rz(z, aFU, 'class', 96, e, s, gg);
                var tGU = _n('g');
                _rz(z, tGU, 'src', 97, e, s, gg);
                _(aFU, tGU);
                var eHU = _mz(
                    z,
                    'movable-view',
                    ['outOfBounds', -1, 'bind:tap', 98, 'bindchange', 1, 'bindtouchend', 2, 'bindtouchstart', 3, 'class', 4, 'direction', 5, 'x', 6, 'y', 7],
                    [],
                    e,
                    s,
                    gg
                );
                var bIU = _n('hc');
                _rz(z, bIU, 'item', 106, e, s, gg);
                _(eHU, bIU);
                _(aFU, eHU);
                _(ePT, aFU);
            }
            var oJU = _n('an');
            _rz(z, oJU, 'id', 107, e, s, gg);
            _(oLT, oJU);
            var bQT = _v();
            _(oLT, bQT);
            if (_oz(z, 108, e, s, gg)) {
                bQT.wxVkey = 1;
                var xKU = _mz(z, 'f7', ['bind:close', 109, 'fansCard', 1], [], e, s, gg);
                _(bQT, xKU);
            }
            var oLU = _mz(z, 'g2', ['bind:close', 111, 'eventNo', 1, 'showPacketDetailPanel', 2], [], e, s, gg);
            _(oLT, oLU);
            var fMU = _mz(z, 'hj', ['bind:changeRedPacketRecord', 114, 'bind:close', 1, 'bind:handleCreateNew', 2, 'kttShowId', 3, 'showRecordPanel', 4], [], e, s, gg);
            _(oLT, fMU);
            var oRT = _v();
            _(oLT, oRT);
            if (_oz(z, 119, e, s, gg)) {
                oRT.wxVkey = 1;
                var cNU = _mz(z, 'g1', ['bind:closeSetPanel', 120, 'bind:createNewSuccss', 1, 'kttShowId', 2], [], e, s, gg);
                _(oRT, cNU);
            }
            lMT.wxXCkey = 1;
            lMT.wxXCkey = 3;
            lMT.wxXCkey = 3;
            aNT.wxXCkey = 1;
            aNT.wxXCkey = 3;
            tOT.wxXCkey = 1;
            tOT.wxXCkey = 3;
            ePT.wxXCkey = 1;
            ePT.wxXCkey = 3;
            bQT.wxXCkey = 1;
            bQT.wxXCkey = 3;
            oRT.wxXCkey = 1;
            oRT.wxXCkey = 3;
            _(r, oLT);
            return r;
        };
        e_[x[14]] = {
            f: m14,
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
                g = '$gwx6_XC_7';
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
    $gwx6_XC_7();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/a/a.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/a/a.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/a/a.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/b/a.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/b/a.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/b/a.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/c/b.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/c/b.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/c/b.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/c/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/d/a.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/d/a.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/d/a.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/d/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/e/b.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/e/b.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/e/b.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/e/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/e/c/a.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/e/c/a.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/e/c/a.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/e/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/f/b.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/f/b.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/f/b.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/f/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/g/a.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/g/a.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/g/a.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/g/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/h/a/a.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/h/a/a.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/h/a/a.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/h/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/h/d.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/h/d.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/h/d.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/h/d.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/i/a.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/i/a.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/i/a.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/i/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/j/a.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/j/a.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/j/a.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/j/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/k/a.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/k/a.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/k/a.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/k/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/a/l/b.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/a/l/b.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/a/l/b.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/a/l/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/livePush/livePush.wxml'] = [$gwx6_XC_7, './packageA/pages/livePush/livePush.wxml'];
} else {
    __wxAppCode__['packageA/pages/livePush/livePush.wxml'] = $gwx6_XC_7('./packageA/pages/livePush/livePush.wxml');
}
__wxRoute = 'packageA/pages/livePush/a/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/a/a.js';
define(
    'packageA/pages/livePush/a/a/a.js',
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

        var t = require('../../../../../c');
        (0, t.p)({
            p: {
                show: [2, false]
            },
            d: {
                options: [
                    {
                        text: '编辑',
                        operation: 'edite'
                    },
                    {
                        text: '替换',
                        operation: 'replace'
                    },
                    {
                        text: '停用',
                        operation: 'stop'
                    }
                ]
            },
            m: {
                nh(e) {
                    var { item: i, index: o } = (0, t.g)(e);
                    this.t('chooseLivingStatus', {
                        item: i,
                        index: o
                    });
                },
                cancel() {
                    this.t('chooseLivingStatus', {
                        item: {
                            operation: 'close'
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/a/a.js'
    }
);
require('./packageA/pages/livePush/a/a/a.js');
__wxRoute = 'packageA/pages/livePush/a/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/b/a.js';
define(
    'packageA/pages/livePush/a/b/a.js',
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

        var t = require('../../../../../@babel/runtime/a');
        var e = require('../../../../../c');
        require('../../../../../n/bh/a');
        (0, e.p)({
            p: {
                show: [2, false],
                isB: [2, false],
                replyCommentNo: [0, ''],
                livingNoticeVisible: [2, false],
                collectionActivityNo: [0, ''],
                currentEditeNotice: [3, {}]
            },
            d: {},
            m: {
                N3() {
                    this.t('close');
                },
                onAmountChange(i) {
                    var { type: r, value: o, maxlength: a } = (0, e.g)(i);
                    if (this.agg(o) > 2 * a) {
                        this.$showToast({
                            title: '字数超出限制'
                        });
                        var n = (0, e.k)(this.currentEditeNotice, '' + r);
                        this.s(t({}, 'currentEditeNotice.' + r, n || ''));
                    } else {
                        this.s(t({}, 'currentEditeNotice.' + r, o || ''));
                    }
                },
                agg(t) {
                    if (void 0 === t) {
                        t = '';
                    }
                    for (var e = 0, i = 0; i < t.length; i++) {
                        var r = t.charAt(i);
                        if (/^[\u0000-\u00ff]$/.test(r)) {
                            e += 1;
                        } else {
                            e += 2;
                        }
                    }
                    return e;
                },
                submit() {
                    var that = this;
                    if (
                        (0, e.k)(this.currentEditeNotice, 'title.length') <= 0 ||
                        (0, e.k)(this.currentEditeNotice, 'textLine1.length') <= 0 ||
                        (0, e.k)(this.currentEditeNotice, 'textLine2.length') <= 0
                    ) {
                        this.$showToast({
                            title: '标题和前两行内容不能为空'
                        });
                    } else {
                        (0, e.b)({
                            url: '/api/ktt_group/live_show/modify_user_billboard',
                            $c: true,
                            $s: true,
                            data: this.currentEditeNotice
                        })
                            .then(
                                (0, e._)(function () {
                                    that.t('alterUserLiveShowBillboard', {
                                        altrConfig: {
                                            billboardId: that.currentEditeNotice.billboardId,
                                            alterType: 1,
                                            noToast: true,
                                            newNotice: that.currentEditeNotice
                                        }
                                    });
                                    return (0, e.f)(
                                        (0, e.aj)({
                                            title: '操作成功！'
                                        }),
                                        function () {
                                            that.t('refreshNotice');
                                            that.t('close');
                                        }
                                    );
                                })
                            )
                            .catch((t) => {
                                this.$showToast({
                                    title: (t && t.errorMsg) || '操作失败！',
                                    icon: 'none'
                                });
                            });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/b/a.js'
    }
);
require('./packageA/pages/livePush/a/b/a.js');
__wxRoute = 'packageA/pages/livePush/a/c/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/c/b.js';
define(
    'packageA/pages/livePush/a/c/b.js',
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

        (0, require('../../../../../c').p)({
            p: {
                forbidInfo: [
                    3,
                    {},
                    function (t, i) {
                        if (t.visible && !i.visible) {
                            this.getData();
                        }
                    }
                ]
            },
            m: {
                close() {
                    this.t('close');
                },
                getData() {
                    this.t('getforbid');
                },
                cancelForbid(t) {
                    var { item: i } = t.target.dataset;
                    this.t('cancelforbid', i);
                },
                getForbid() {
                    this.t('getforbid');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/c/b.js'
    }
);
require('./packageA/pages/livePush/a/c/b.js');
__wxRoute = 'packageA/pages/livePush/a/d/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/d/a.js';
define(
    'packageA/pages/livePush/a/d/a.js',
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
        (0, e.p)({
            b: [e.Z],
            liveEndCountDownTimer: null,
            p: {
                status: [
                    0,
                    'ready',
                    function (e) {
                        if ('end' === e) {
                            this.handleLiveEndCountDown();
                        }
                    }
                ],
                roomId: [0, ''],
                realtimeCount: [0, ''],
                organizer: [3, {}],
                onlineCount: [0, ''],
                isFromObs: [2, false]
            },
            d: {
                exitTime: 3
            },
            detached() {
                if (this.liveEndCountDownTimer) {
                    clearInterval(this.liveEndCountDownTimer);
                }
            },
            m: {
                wc() {
                    this.$click({
                        page_el_sn: 2681331,
                        extParams: {
                            room_id: this.roomId
                        }
                    });
                    this.t('endlive');
                },
                back() {
                    this.$click({
                        page_el_sn: 2673880
                    });
                    this.t('back');
                },
                wd() {
                    (0, e.dy)();
                },
                handleLiveEndCountDown() {
                    var { exitTime: e } = this;
                    this.liveEndCountDownTimer = setTimeout(() => {
                        e > 0
                            ? (this.s({
                                  exitTime: e - 1
                              }),
                              this.handleLiveEndCountDown())
                            : this.back();
                    }, 1000);
                },
                goHome() {
                    this.$click({
                        page_el_sn: 2673620
                    });
                    var i = e.L.index;
                    (0, e.bk)({
                        url: i
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/d/a.js'
    }
);
require('./packageA/pages/livePush/a/d/a.js');
__wxRoute = 'packageA/pages/livePush/a/e/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/e/b.js';
define(
    'packageA/pages/livePush/a/e/b.js',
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

        (0, require('../../../../../c').p)({
            p: {
                liveSummary: [
                    3,
                    {},
                    function (e, i) {
                        if (e.visible && !i.visible) {
                            this.getData();
                        }
                        if (e.visible !== i.visible) {
                            this.s({
                                animateDuration: e.visible ? 150 : 0
                            });
                        }
                    }
                ],
                onlineCount: [0, '-'],
                orderCount: [0, '-'],
                payed: [0, '-'],
                realtimeCount: [0, '-'],
                animateDuration: [1, 0]
            },
            m: {
                showOnline() {
                    this.t('showonline');
                },
                close() {
                    this.t('closesummery');
                },
                qV(e) {
                    var i = e.detail.current;
                    this.t('changeswiper', i);
                },
                we() {
                    this.t('changeswiper', 0);
                },
                wf() {
                    this.t('changeswiper', 1);
                },
                getData() {
                    this.getOnline();
                },
                getOnline() {
                    this.t('getonline');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/e/b.js'
    }
);
require('./packageA/pages/livePush/a/e/b.js');
__wxRoute = 'packageA/pages/livePush/a/e/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/e/c/a.js';
define(
    'packageA/pages/livePush/a/e/c/a.js',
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

        (0, require('../../../../../../c').p)({
            p: {
                item: [3, {}]
            },
            d: {},
            m: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/e/c/a.js'
    }
);
require('./packageA/pages/livePush/a/e/c/a.js');
__wxRoute = 'packageA/pages/livePush/a/f/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/f/b.js';
define(
    'packageA/pages/livePush/a/f/b.js',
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

        var t = require('../../../../../c');
        var e = require('../../../../c');
        (0, t.p)({
            p: {
                chooseNoticeVisible: [2, false]
            },
            d: {
                billboardVolist: []
            },
            attached() {
                this.reqTextList();
            },
            m: {
                editNoticeContext(e) {
                    var { item: i } = (0, t.g)(e);
                    this.t('editNoticeContext', {
                        currentEditeNotice: i
                    });
                    this.$click({
                        page_el_sn: 6424571
                    });
                    this.$click({
                        page_el_sn: 6424571,
                        extParams: {
                            billboard_id: i.billboardId
                        }
                    });
                },
                reqTextList() {
                    (0, t.b)({
                        url: '/api/ktt_group/live_show/query_user_billboard_list',
                        $c: true,
                        $s: true,
                        data: {}
                    })
                        .then((i) => {
                            var o = (0, t.k)(i, 'result.billboardVolist');
                            if (o) {
                                o.forEach((i, o) => {
                                    var l = (0, t.k)(e.r, '' + o);
                                    Object.assign(i, i.billboardInfoVo, l);
                                    delete i.billboardInfoVo;
                                });
                                this.s({
                                    billboardVolist: o
                                });
                            }
                        })
                        .catch(t.e);
                },
                closeNotice() {
                    this.t('closeNotice');
                },
                showNotice() {
                    this.t('showNotice');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/f/b.js'
    }
);
require('./packageA/pages/livePush/a/f/b.js');
__wxRoute = 'packageA/pages/livePush/a/g/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/g/a.js';
define(
    'packageA/pages/livePush/a/g/a.js',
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

        var t = require('../../../../../c');
        var e = require('../../../../c');
        require('../../../../../n/bh/a');
        var r = null;
        var s = '-';
        (0, t.p)({
            p: {
                start: [3, {}],
                pusherConfig: [3, e.D],
                realLiving: [2, false],
                beginTime: [1, 0],
                pushedFlag: [2, false]
            },
            d: {
                netStatus: '-',
                speed: '',
                bottom: '-200rpx',
                right: '12rpx',
                time: '00:00:00',
                pictureInPictureMode: ''
            },
            observers: {
                realLiving: function (t) {
                    if (t && this.start.startTime) {
                        clearInterval(r);
                        r = setInterval(() => {
                            var t = new Date().getTime() - this.start.startTime;
                            var e = parseInt((t % 86400000) / 3600000);
                            var r = parseInt((t % 3600000) / 60000);
                            var s = parseInt((t % 60000) / 1000);
                            e = e < 10 ? '0' + e : e;
                            r = r < 10 ? '0' + r : r;
                            s = s < 10 ? '0' + s : s;
                            this.s({
                                time: e + ':' + r + ':' + s
                            });
                        }, 1000);
                    }
                }
            },
            lifetimes: {
                attached() {
                    if ((0, t.b9)('2.25.0')) {
                        this.s({
                            pictureInPictureMode: ['push', 'pop']
                        });
                    }
                },
                detached() {
                    clearInterval(r);
                }
            },
            ready() {
                var { bottom: e, right: r } = (() => {
                    var { height: e = 32, top: r = 26 } = (0, t.dE)();
                    return {
                        height: e,
                        top: r,
                        bottom: e + r,
                        right: 24
                    };
                })();
                this.s({
                    bottom: e > 0 ? e + 'px' : '100rpx',
                    right: r > 0 ? 'calc(100vw - ' + r + 'px)' : '12rpx'
                });
            },
            m: {
                wg(t) {
                    var { detail: e } = t;
                    var { netSpeed: r } = e.info;
                    r > 750
                        ? '优' !== this.netStatus &&
                          (this.s({
                              netStatus: '优'
                          }),
                          '优' !== s && (this.wi(r), (s = '优')))
                        : r > 400
                        ? '良' !== this.netStatus &&
                          (this.s({
                              netStatus: '良'
                          }),
                          '良' !== s && (this.wi(r), (s = '良')))
                        : r > 0
                        ? '差' !== this.netStatus &&
                          (this.s({
                              netStatus: '差'
                          }),
                          '差' !== s && (this.wi(r), (s = '差')))
                        : '-' !== this.netStatus &&
                          (this.s({
                              netStatus: '-'
                          }),
                          '-' !== s && (this.wi(r), (s = '-')));
                    this.s({
                        speed: r
                    });
                },
                wh: (0, t._)(function (r) {
                    var { detail: s } = r;
                    var that = this;
                    return (0, t.d)(
                        function () {
                            if (s && 1002 === s.code && !that.pushedFlag) {
                                return (0, t.G)(
                                    (0, t.o)(
                                        function () {
                                            return (0, t.f)(
                                                (0, e.s)({
                                                    showId: (that.start || {}).showId
                                                }),
                                                function () {
                                                    that.t('pushed');
                                                }
                                            );
                                        },
                                        function () {
                                            that.t('alertback');
                                        }
                                    )
                                );
                            }
                        },
                        function () {
                            if (s && s.code) {
                                that.$infoByBatch({
                                    msg: 'ktt_live_push',
                                    data: {
                                        operate: 'pusher_event',
                                        pusher_code: s.code,
                                        showId: (that.start || {}).showId
                                    }
                                });
                            }
                        }
                    );
                }),
                wi(t) {
                    this.$infoByBatch({
                        msg: 'ktt_live_push',
                        data: {
                            operate: 'net_change',
                            netSpeed: t,
                            showId: (this.start || {}).showId
                        }
                    });
                },
                onError(e) {
                    var r = (0, t.k)(e, 'detail.detail.errCode');
                    if (r) {
                        this.$error({
                            e: e,
                            msg: 'ktt_live_push',
                            data: {
                                operate: 'push_error',
                                errorCode: r,
                                showId: (this.start || {}).showId
                            }
                        });
                    }
                    (10001 !== r && 10002 !== r) ||
                        (0, t.h)({
                            title: '请打开摄像头与麦克风权限',
                            icon: 'none',
                            image: '',
                            duration: 3000
                        });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/g/a.js'
    }
);
require('./packageA/pages/livePush/a/g/a.js');
__wxRoute = 'packageA/pages/livePush/a/h/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/h/a/a.js';
define(
    'packageA/pages/livePush/a/h/a/a.js',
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

        var e = require('../../../../../../c');
        var t = {
            BEAUTY: 0,
            FILTER: 1
        };
        var a = [
            {
                title: '美白',
                op: 'changeWhiteness',
                value: 4.5,
                storageKey: 'liveWhiteValue',
                showValue: 50
            },
            {
                title: '磨皮',
                op: 'changeBeauty',
                value: 4.5,
                storageKey: 'liveBeautyValue',
                showValue: 50
            }
        ];
        var i = [
            {
                title: '原图',
                value: 'standard',
                imgSrc: 'wx/1ac5.png'
            },
            {
                title: '粉嫩',
                value: 'pink',
                imgSrc: 'wx/a734.png'
            },
            {
                title: '怀旧',
                value: 'nostalgia',
                imgSrc: 'wx/47ab.png'
            },
            {
                title: '蓝调',
                value: 'blues',
                imgSrc: 'wx/4808.png'
            },
            {
                title: '浪漫',
                value: 'romantic',
                imgSrc: 'wx/d129.png'
            },
            {
                title: '清凉',
                value: 'cool',
                imgSrc: 'wx/5e68.png'
            },
            {
                title: '清新',
                value: 'fresher',
                imgSrc: 'wx/e5fc.png'
            },
            {
                title: '日系',
                value: 'solor',
                imgSrc: 'wx/f61d.png'
            },
            {
                title: '唯美',
                value: 'aestheticism',
                imgSrc: 'wx/277d.png'
            },
            {
                title: '美白',
                value: 'whitening',
                imgSrc: 'wx/e738.png'
            },
            {
                title: '樱红',
                value: 'cerisered',
                imgSrc: 'wx/6144.png'
            }
        ];
        (0, e.p)({
            options: {
                styleIsolation: 'apply-shared'
            },
            p: {
                visible: [2, false]
            },
            d: {
                tabs: [
                    {
                        key: t.BEAUTY,
                        title: '美颜'
                    },
                    {
                        key: t.FILTER,
                        title: '滤镜'
                    }
                ],
                TAB_KEYS: t,
                beautyOptions: a,
                filterOptions: i,
                tabIdx: 0,
                filterIdx: 0,
                showTips: false
            },
            lifetimes: {
                ready() {
                    this.initStorage();
                }
            },
            m: {
                initStorage() {
                    var e = 0;
                    try {
                        a.forEach((e) => {
                            var t = uni.getStorageSync(e.storageKey);
                            if (t) {
                                e.value = t;
                                e.showValue = Math.ceil((t / 9) * 100);
                                this.t('changeBeauty', {
                                    op: e.op,
                                    value: t
                                });
                            }
                        });
                        var t = uni.getStorageSync('liveFilterValue');
                        e = -1 === (e = i.findIndex((e) => e.value === t)) ? 0 : e;
                        this.t('changeBeauty', {
                            op: 'changeFilter',
                            value: t
                        });
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                    }
                    this.s({
                        beautyOptions: a,
                        filterIdx: e
                    });
                },
                changeTab(t) {
                    var { idx: a } = (0, e.g)(t);
                    this.s({
                        tabIdx: a
                    });
                },
                wl(t) {
                    var { idx: a, value: i, op: l } = (0, e.g)(t);
                    this.wm(a, l, i);
                },
                wm(e, t, a) {
                    var { beautyOptions: i } = this;
                    i[e].value = a;
                    i[e].showValue = Math.ceil((a / 9) * 100);
                    this.t('changeBeauty', {
                        op: t,
                        value: a
                    });
                    this.s({
                        beautyOptions: i
                    });
                },
                changeBeauty(t) {
                    var { idx: a, value: i, op: l } = (0, e.g)(t);
                    var { beautyOptions: s } = this;
                    var { storageKey: r } = s[a];
                    try {
                        uni.setStorageSync(r, i);
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                    this.wm(a, l, i);
                },
                changeFilter(t) {
                    var { idx: a } = (0, e.g)(t);
                    var { value: l } = i[a];
                    this.s({
                        filterIdx: a,
                        showTips: true
                    });
                    setTimeout(() => {
                        this.s({
                            showTips: false
                        });
                    }, 1000);
                    try {
                        uni.setStorageSync('liveFilterValue', l);
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                    this.t('changeBeauty', {
                        op: 'changeFilter',
                        value: l
                    });
                },
                handleBack() {
                    this.s({
                        visible: false
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/h/a/a.js'
    }
);
require('./packageA/pages/livePush/a/h/a/a.js');
__wxRoute = 'packageA/pages/livePush/a/h/d';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/h/d.js';
define(
    'packageA/pages/livePush/a/h/d.js',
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
        var e = require('../../../../../c');
        (0, e.p)({
            p: {
                pusherConfig: [3, t.D],
                status: [0, 'ready'],
                isFromObs: [2, false]
            },
            observers: {
                'pusherConfig.visible, pusherConfig.visibleBeauty': function (t, e) {
                    this.s({
                        visibleMask: t || e
                    });
                }
            },
            d: {
                beautyCurrent: 'beauty',
                displayBeauty: 5,
                realBeauty: 5
            },
            ready() {
                try {
                    uni.getStorageSync('33') ||
                        this.s({
                            newSetting: true
                        });
                    uni.getStorageSync('149') ||
                        this.s({
                            newBeauty: true
                        });
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                }
            },
            m: {
                openConfig() {
                    this.t('openconfig');
                    this.s({
                        newSetting: false
                    });
                    try {
                        uni.setStorageSync('33', true);
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                    this.$impr({
                        page_el_sn: 6422534
                    });
                },
                wj() {
                    this.t('closeconfig');
                    this.$click({
                        page_el_sn: 6422581
                    });
                },
                toLivingConfig() {
                    this.t('changeconfig', {
                        op: 'toLivingConfig'
                    });
                    this.$click({
                        page_el_sn: 6422585
                    });
                },
                togglePosition() {
                    this.t('changeconfig', {
                        op: 'togglePosition'
                    });
                    this.$click({
                        page_el_sn: 6422580
                    });
                },
                toggleMirror() {
                    this.t('changeconfig', {
                        op: 'toggleMirror'
                    });
                },
                toggleMic() {
                    this.t('changeconfig', {
                        op: 'toggleMic'
                    });
                    this.$click({
                        page_el_sn: 6422582
                    });
                },
                toggleBeauty() {
                    this.t('changeconfig', {
                        op: 'toggleBeauty'
                    });
                    this.$click({
                        page_el_sn: 6422583
                    });
                },
                changeBeauty(t) {
                    var { op: i } = (0, e.g)(t);
                    this.t('changeconfig', {
                        op: i,
                        value: t.detail.value
                    });
                },
                showForbid() {
                    this.wj();
                    this.t('showforbid');
                    this.$click({
                        page_el_sn: 6422584
                    });
                },
                showNotice() {
                    this.wj();
                    this.t('showNotice');
                    this.$click({
                        page_el_sn: 6422535
                    });
                },
                reset() {
                    this.t('changeconfig', {
                        op: 'changeBeauty',
                        value: 5
                    });
                    this.s({
                        displayBeauty: 5,
                        realBeauty: 5
                    });
                    try {
                        uni.setStorageSync('35', 5);
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                },
                wk() {
                    this.wj();
                    this.t('setLivePacket');
                    this.s({
                        newBeauty: false
                    });
                    try {
                        uni.setStorageSync('149', true);
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/h/d.js'
    }
);
require('./packageA/pages/livePush/a/h/d.js');
__wxRoute = 'packageA/pages/livePush/a/i/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/i/a.js';
define(
    'packageA/pages/livePush/a/i/a.js',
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

        var e = require('../../../../../@babel/runtime/a');
        var t = require('../../../../../@babel/runtime/w');
        var a = require('../../../../../c');
        var i = require('../../../../c');
        class s extends a.B {
            constructor(e) {
                if (void 0 === e) {
                    e = {};
                }
                super({
                    requestConfig: t(
                        {
                            url: '/api/ktt_group/live_show/red_packet/query_red_packet_list',
                            $c: true
                        },
                        e
                    ),
                    pageSizeKey: 'page_size',
                    pageNumberKey: 'page_number',
                    pageSize: 10,
                    key: 'eventNo',
                    name: 'RedPacketListModel'
                });
            }
            formatData(e) {
                var { redPacketVolist: t } = e.result;
                return (t || []).map(i.f);
            }
        }
        (0, a.p)({
            p: {
                kttShowId: [
                    0,
                    '',
                    function (e) {
                        if (e && this.kttShowId !== e) {
                            this.kttShowId = e;
                            this.initData().then(() => {
                                this.t('changeRedPacketRecord', {
                                    hasRedPacketRecord: !!this.listData.length
                                });
                            });
                        }
                    }
                ],
                showRecordPanel: [
                    2,
                    false,
                    function (e) {
                        if (e) {
                            this.initData();
                        }
                    }
                ]
            },
            d: {
                listData: [],
                isLoading: true,
                hasMore: false,
                disableCreateNew: false
            },
            redPacketModel: null,
            kttShowId: '',
            lifetimes: {
                attached() {}
            },
            m: {
                initData() {
                    this.getModel().reset();
                    return this.loadListData();
                },
                getModel() {
                    this.redPacketModel || (this.redPacketModel = new s());
                    return this.redPacketModel;
                },
                loadListData() {
                    var e = this.getModel();
                    this.s({
                        isLoading: true
                    });
                    return e
                        .getNextPage({
                            data: {
                                ktt_show_id: this.kttShowId
                            }
                        })
                        .then((e) => {
                            var { abort: t, list: a = [], pageNumber: i, originList: s = [] } = e;
                            if (!t) {
                                var r = (1 === i ? [] : this.listData).concat(a);
                                this.s({
                                    listData: r,
                                    hasMore: !!s.length,
                                    isLoading: false,
                                    disableCreateNew: r.some((e) => e.isUsing)
                                });
                            }
                        })
                        .catch(() => {
                            this.s({
                                hasMore: false,
                                isLoading: false
                            });
                        });
                },
                handleToDetail(e) {
                    var { eventNo: t } = (0, a.g)(e);
                    this.s({
                        curEventNo: t,
                        showPacketDetailPanel: true
                    });
                },
                wn() {
                    this.s({
                        showPacketDetailPanel: false,
                        curEventNo: ''
                    });
                },
                closePanel() {
                    this.t('close');
                },
                handleCreate() {
                    this.disableCreateNew
                        ? this.$showToast({
                              title: '有正在进行中的红包'
                          })
                        : this.t('handleCreateNew');
                },
                handlePause: (0, a._)(function (i) {
                    var that = this;
                    return (0, a.f)(
                        that.$showModal({
                            title: '确认停止发红包吗?',
                            confirmText: '确认',
                            cancelText: '再想想',
                            isInPage: true
                        }),
                        function (r) {
                            if (null == r ? void 0 : r.confirm) {
                                var { index: o, eventNo: n } = (0, a.g)(i);
                                that.$baseRequest({
                                    url: '/api/ktt_group/live_show/red_packet/close',
                                    data: {
                                        event_no: n
                                    }
                                })
                                    .then(() => {
                                        that.$showToast({
                                            title: '已停止发红包'
                                        });
                                        var a = that.listData[o];
                                        that.s(
                                            e(
                                                e(
                                                    {},
                                                    'listData[' + o + ']',
                                                    t(
                                                        t({}, a),
                                                        {},
                                                        {
                                                            isUsing: false,
                                                            isEnd: true,
                                                            isReceived: false,
                                                            status: 1
                                                        }
                                                    )
                                                ),
                                                'disableCreateNew',
                                                false
                                            )
                                        );
                                    })
                                    .catch(a.e);
                            }
                        }
                    );
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/i/a.js'
    }
);
require('./packageA/pages/livePush/a/i/a.js');
__wxRoute = 'packageA/pages/livePush/a/j/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/j/a.js';
define(
    'packageA/pages/livePush/a/j/a.js',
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

        var t = require('../../../../../@babel/runtime/w');
        var i = require('../../../../../c');
        var e = require('../../../../c');
        (0, i.p)({
            p: {
                show: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.wo();
                        }
                    }
                ],
                liveShowConfigVo: [
                    3,
                    {},
                    function (t) {
                        var { liveShowActivityVolist: i } = t || {};
                        var e = (i || []).map((t) => t.activityNo);
                        this.s({
                            selectList: e
                        });
                    }
                ],
                kttShowId: [0, ''],
                fansCard: [3, {}]
            },
            activityComponent: null,
            d: {
                selectList: [],
                scrollTop: 0
            },
            m: {
                close() {
                    this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-panel'));
                    (this.activityComponent && this.activityComponent.checkCloseInnerPanel()) ||
                        (this.s({
                            scrollTop: 0
                        }),
                        this.t('close'));
                },
                handleSubmit: (0, i._)(function (o) {
                    var that = this;
                    var { selectList: n } = (0, i.g)(o);
                    if (null == n ? void 0 : n.length) {
                        var { liveShowConfigVo: a, kttShowId: c, fansCard: r } = that;
                        return (0, i.G)(
                            (0, i.o)(function () {
                                var o = {
                                    cover: a.cover,
                                    title: a.title,
                                    list_style: a.listStyle,
                                    push_type: a.pushType,
                                    activity_no_list: n,
                                    entry_type: 2,
                                    ktt_show_id: c,
                                    live_show_start_time: a.liveShowStartTime
                                };
                                if (null == r ? void 0 : r.cardId) {
                                    var { cardName: l, cardDesc: h, cardId: v, cardUrl: d } = r;
                                    o.fans_card = {
                                        card_id: v,
                                        card_name: l,
                                        card_url: d,
                                        card_desc: h
                                    };
                                }
                                return (0, i.f)(
                                    that.$baseRequest(
                                        t(
                                            t({}, e.m),
                                            {},
                                            {
                                                data: o
                                            }
                                        )
                                    ),
                                    function (t) {
                                        if (t.result && t.success) {
                                            that.$showToast({
                                                title: '修改成功'
                                            });
                                            that.close();
                                            that.t('onRefresh');
                                        }
                                    }
                                );
                            }, i.q)
                        );
                    }
                    that.$showToast({
                        title: '请选择团购'
                    });
                }),
                wo() {
                    this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-panel'));
                    if (this.activityComponent) {
                        this.activityComponent.refresh();
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/j/a.js'
    }
);
require('./packageA/pages/livePush/a/j/a.js');
__wxRoute = 'packageA/pages/livePush/a/k/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/k/a.js';
define(
    'packageA/pages/livePush/a/k/a.js',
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

        (0, require('../../../../../c').p)({
            p: {
                showShareTips: [2, true]
            },
            d: {
                showTip: true
            },
            m: {
                nD() {
                    this.s({
                        showTip: false
                    });
                },
                showSharePanel() {
                    this.nD();
                    this.t('showSharePanel');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/k/a.js'
    }
);
require('./packageA/pages/livePush/a/k/a.js');
__wxRoute = 'packageA/pages/livePush/a/l/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/a/l/b.js';
define(
    'packageA/pages/livePush/a/l/b.js',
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

        var n = require('../../../../../c');
        var r = require('../../../../c');
        require('../../../../../n/bh/a');
        (0, n.p)({
            p: {
                userCardInfo: [3, {}],
                showId: [0, '']
            },
            m: {
                close() {
                    this.t('close');
                },
                wp() {
                    var that = this;
                    uni.showModal({
                        title: '确定要禁言该团员吗',
                        content: '禁言后，团员将无法在直播间评论',
                        success: (0, n._)(function (t) {
                            return (0, n.D)(function () {
                                if (t.confirm) {
                                    return (0, n.G)(
                                        (0, n.o)(function () {
                                            return (0, n.f)(
                                                (0, r.j)({
                                                    forbidUin: that.userCardInfo.targetUin
                                                }),
                                                function (r) {
                                                    if (r.success) {
                                                        (0, n.h)({
                                                            title: '禁言成功，可在设置查看禁言名单',
                                                            icon: 'none'
                                                        });
                                                    }
                                                }
                                            );
                                        }, n.q)
                                    );
                                }
                            });
                        })
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/a/l/b.js'
    }
);
require('./packageA/pages/livePush/a/l/b.js');
__wxRoute = 'packageA/pages/livePush/livePush';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/livePush/livePush.js';
define(
    'packageA/pages/livePush/livePush.js',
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
        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var i = require('../../$/a5');
        var o = require('../../c');
        require('../../../n/bh/a');
        var s = require('../../$/k9');
        var r = require('../../$/k8');
        var n = t(
            {
                data: {
                    pusherConfig: o.D
                }
            },
            {
                openConfig() {
                    this.setData({
                        'pusherConfig.visible': true
                    });
                },
                closeConfig() {
                    this.setData({
                        'pusherConfig.visible': false,
                        'pusherConfig.visibleBeauty': false
                    });
                },
                changeConfig(e) {
                    switch (e.detail.op) {
                        case 'togglePosition':
                            this.setData({
                                'pusherConfig.config.devicePosition': 'front' === this.pusherConfig.config.devicePosition ? 'back' : 'front',
                                'pusherConfig.visibleBeauty': false
                            });
                            if (this.liveRoomComponent && this.liveRoomComponent) {
                                this.liveRoomComponent.switchCamera();
                            }
                            break;
                        case 'toggleMirror':
                            (0, a.h)({
                                title: '观众看到的跟你看到的手机画面' + (this.pusherConfig.config.mirror ? '相反' : '相同'),
                                icon: 'none',
                                duration: 1500
                            });
                            this.setData({
                                'pusherConfig.config.mirror': !this.pusherConfig.config.mirror,
                                'pusherConfig.visibleBeauty': false
                            });
                            break;
                        case 'toggleMic':
                            this.setData({
                                'pusherConfig.config.enableMic': !this.pusherConfig.config.enableMic,
                                'pusherConfig.visibleBeauty': false
                            });
                            break;
                        case 'toggleBeauty':
                            this.setData({
                                'pusherConfig.visibleBeauty': true
                            });
                            break;
                        case 'toLivingConfig':
                            var { start: t = {}, externalSourceId: i } = this;
                            this.go2LiveEdit = true;
                            this.closeConfig();
                            this.$addNextShowCallback(() => {
                                this.handleRefreshLiveConfig();
                            });
                            (0, a.O)({
                                url: a.L.createAndModifyLive,
                                params: {
                                    ktt_show_id: t.showId || '',
                                    external_source_id: i || '',
                                    is_from_live_push_page: '1'
                                }
                            });
                            break;
                        case 'setOrigin':
                            this.setData({
                                'pusherConfig.config.beauty': 0,
                                'pusherConfig.config.whiteness': 0
                            });
                            break;
                        case 'changeBeauty':
                            this.setData({
                                'pusherConfig.config.beauty': e.detail.value
                            });
                            break;
                        case 'changeWhiteness':
                            this.setData({
                                'pusherConfig.config.whiteness': e.detail.value
                            });
                            break;
                        case 'changeFilter':
                            this.setData({
                                'pusherConfig.config.filter': e.detail.value
                            });
                    }
                }
            }
        );
        var h = t(
            {
                data: {
                    userCardInfo: {
                        visible: false
                    }
                }
            },
            {
                showUser: (0, a._)(function (e) {
                    var that = this;
                    var { uin: o, uid: s } = e.detail;
                    var r = {
                        targetType: 1
                    };
                    o ? (r.targetUin = o) : (r.targetUid = s);
                    return (0, a.o)(
                        function () {
                            return (0, a.f)(
                                (0, a.b)(
                                    {
                                        url: '/api/sprite/live/user/card',
                                        $e: true,
                                        auth: false,
                                        $c: true
                                    },
                                    r
                                ),
                                function (e) {
                                    if (e && e.success && e.result) {
                                        var a = t(
                                            {
                                                visible: true
                                            },
                                            e.result
                                        );
                                        that.setData({
                                            userCardInfo: a
                                        });
                                    }
                                }
                            );
                        },
                        function () {
                            return {};
                        }
                    );
                }),
                closeUserCard() {
                    this.setData({
                        userCardInfo: {
                            visible: false
                        }
                    });
                }
            }
        );
        var d = t(
            {
                data: {
                    liveSummary: {
                        visible: false,
                        online: {
                            hasMore: true,
                            list: [],
                            loading: false,
                            pageNo: 1
                        },
                        buyer: {
                            hasMore: true,
                            list: [],
                            loading: false,
                            pageNo: 1
                        },
                        current: 0
                    }
                }
            },
            {
                showOnline() {
                    this.setData({
                        liveSummary: t(
                            t({}, this.liveSummary),
                            {},
                            {
                                current: 0,
                                visible: true,
                                online: {
                                    hasMore: true,
                                    list: [],
                                    loading: true,
                                    pageNo: 1
                                },
                                buyer: {
                                    hasMore: true,
                                    list: [],
                                    loading: true,
                                    pageNo: 1
                                }
                            }
                        )
                    });
                },
                closeSummary() {
                    this.setData({
                        liveSummary: t(
                            t({}, this.liveSummary),
                            {},
                            {
                                visible: false
                            }
                        )
                    });
                },
                getOnline: (0, a._)(function () {
                    var that = this;
                    var t = that.start.showId;
                    that.setData({
                        'liveSummary.online.loading': true
                    });
                    return (0, a.f)(
                        (0, o.k)({
                            show_id: t,
                            pageNo: 0
                        }),
                        function (t) {
                            var { result: a } = t;
                            that.setData({
                                'liveSummary.online': {
                                    list: a.audiences || [],
                                    loading: false
                                }
                            });
                        }
                    );
                })
            }
        );
        var l = t(
            {
                data: {
                    forbidInfo: {
                        visible: false,
                        hasMore: true,
                        list: [],
                        loading: false,
                        pageNo: 1,
                        total: 0
                    }
                }
            },
            {
                showForbid() {
                    this.setData({
                        forbidInfo: t(
                            t({}, this.forbidInfo),
                            {},
                            {
                                visible: true,
                                pageNo: 1,
                                loading: false,
                                hasMore: true
                            }
                        )
                    });
                },
                closeForbid() {
                    this.setData({
                        forbidInfo: t(
                            t({}, this.forbidInfo),
                            {},
                            {
                                visible: false,
                                total: this.forbidInfo.total
                            }
                        )
                    });
                },
                getForbid: (0, a._)(function () {
                    var that = this;
                    if (that.forbidInfo.hasMore) {
                        that.setData({
                            'forbidInfo.loading': true
                        });
                        return (0, a.f)(
                            (0, o.l)({
                                pageSize: 10,
                                pageNo: that.forbidInfo.pageNo
                            }),
                            function (a) {
                                var { model: i, page: o, pageSize: s, total: r } = a;
                                that.setData({
                                    forbidInfo: t(
                                        t({}, that.forbidInfo),
                                        {},
                                        {
                                            list: [...(that.forbidInfo.list || []), ...(i || [])],
                                            loading: false,
                                            total: r,
                                            pageNo: that.forbidInfo.pageNo + 1,
                                            hasMore: r / s > o
                                        }
                                    )
                                });
                            }
                        );
                    }
                }),
                cancelForbid: (0, a._)(function (e) {
                    var that = this;
                    if (e.detail && e.detail.uin) {
                        return (0, a.f)(
                            (0, o.n)({
                                forbidUin: e.detail.uin
                            }),
                            function (o) {
                                if (o.success) {
                                    (0, a.h)({
                                        title: '已取消对"' + e.detail.nickName + '"的禁言',
                                        icon: 'none'
                                    });
                                    var s = that.forbidInfo.total - 1;
                                    that.setData(
                                        {
                                            forbidInfo: t(
                                                t({}, that.forbidInfo),
                                                {},
                                                {
                                                    list: that.forbidInfo.list.filter((t) => t.uin !== e.detail.uin),
                                                    total: s >= 0 ? s : 0
                                                }
                                            )
                                        },
                                        () => {
                                            if (that.forbidInfo.list.length <= 6 && that.forbidInfo.hasMore) {
                                                that.getForbid();
                                            }
                                        }
                                    );
                                }
                            }
                        );
                    }
                })
            }
        );
        var { platform: u } = (0, a.b4)();
        var c = 'android' === u;
        var v = 'devtools' === u;
        (0, i.p)({
            withTicket: true,
            mixins: [n, a.g0, o.o, h, d, l],
            pageProperties: o.p,
            lastAudienceSampleCnt: 0,
            lastLiveDurationSampleValue: 0,
            show: false,
            heartBeatId: null,
            go2LiveEdit: false,
            isContinue: false,
            liveRoomComponent: null,
            detached: false,
            retryTimeOutOfRecharge: null,
            pushedFlag: false,
            startPushedTime: 0,
            livingDuration: 0,
            msgHandler: null,
            showShareDialog: false,
            heartError: 0,
            intervalOut: 0,
            data: {
                start: void 0,
                liveInfo: void 0,
                res: void 0,
                mainOrderId: '',
                externalSourceId: '',
                showActivityBindPanel: false,
                onlineCount: 0,
                orderCount: 0,
                payed: 0,
                organizer: {},
                status: '',
                animate: 0,
                realtimeCount: 0,
                info: {
                    newImage: (0, a.u)('wx/31b5')
                },
                showShare: false,
                realLiving: false,
                beginTime: 0,
                showSharePanel: false,
                shareParams: {},
                externalLinkData: {
                    scene: 15,
                    params: {}
                },
                isBackground: false,
                pushedFlag: false,
                isAndroid: c,
                isDevTools: v,
                pageSize: 50,
                maxSeqNo: null,
                submitButtonText: '跟团购买',
                showGoodsListPanel: false,
                isColoumTab: true,
                liveShowActivityVolist: [],
                ShareScene: {
                    LIVE_SHARE: 18
                },
                userInfo: {},
                canShare: true,
                showConfirmModal: false,
                pushType: o.t.ALL,
                showEditTips: false,
                showShareTips: false,
                introGoodsInfo: {},
                isSelfCreate: false,
                liveShowConfigVo: {},
                isFromObs: false,
                liveStatus: null,
                roomId: '',
                fansCard: {},
                showFansCardDialog: false,
                liveCouponInfo: {},
                showPacketDetailPanel: false,
                hasRedPacketRecord: false
            },
            onShareAppMessage(e) {
                var { currentIndex: t = 0 } = (0, a.g)(e);
                var { start: i, res: o } = this;
                return this.$share({
                    type: 18,
                    currentIndex: t,
                    defaultShareInfo: {
                        title: '快来看我的直播吧！',
                        path: a.L.liveRoom,
                        params: {
                            roomId: i.roomId
                        },
                        imageUrl: o.liveImage || a.g1.imageUrl
                    }
                });
            },
            onShow: (0, a._)(function () {
                var that = this;
                uni.setKeepScreenOn({
                    keepScreenOn: true
                });
                that.show = true;
                that.setData({
                    isBackground: false
                });
                return (0, a.d)(
                    function () {
                        if ('living' === that.status && that.start && that.start.showId) {
                            var { showId: t } = that.start;
                            return (0, a.f)(Promise.all([(0, o.y)(t), (0, o.z)(t)]), function () {
                                clearTimeout(that.heartBeatId);
                                that.heartBeat(t);
                                that.$infoByBatch({
                                    msg: 'ktt_live_push',
                                    data: {
                                        operate: 'resume',
                                        showId: t
                                    }
                                });
                            });
                        }
                    },
                    function () {
                        return (0, a.d)(
                            function () {
                                if (that.go2LiveEdit) {
                                    var { liveInfo: t } = that;
                                    return (0, a.f)(
                                        that.loadLiveBindActivityList({
                                            showId: t.showId,
                                            externalSourceId: t.externalSourceId
                                        }),
                                        function () {
                                            that.setShareConfig();
                                            that.go2LiveEdit = false;
                                        }
                                    );
                                }
                            },
                            function () {
                                if (that.hasShow && that.settingBackCaptainSubscribeTrack) {
                                    that.settingBackCaptainSubscribeTrack();
                                }
                            }
                        );
                    }
                );
            }),
            onHide() {
                this.setData({
                    isBackground: true
                });
                this.show = false;
                var { isFromObs: e, start: t } = this;
                if ('living' === this.status && !e && (null == t ? void 0 : t.showId)) {
                    var { showId: a } = t;
                    (0, o.v)({
                        showId: a,
                        type: 0
                    });
                    this.$infoByBatch({
                        msg: 'ktt_live_push',
                        data: {
                            operate: 'hide',
                            showId: a
                        }
                    });
                }
            },
            onLoad() {
                var that = this;
                var { publish_type: i, ktt_show_id: r, external_source_id: n } = this.$query;
                (0, a.g2)();
                i
                    ? +i === o.P.OBS
                        ? (this.setData({
                              isFromObs: true
                          }),
                          this.initObsLiveInfo())
                        : (0, a.dz)({
                              url: a.L.liveRoom,
                              params: {
                                  live_show_id: r,
                                  live_extra_id: n
                              }
                          })
                    : a.J.listen(
                          71,
                          (0, a._)(function (i) {
                              var { showInfo: o, externalSourceId: r, isContinue: n, liveImage: h, title: d } = i || {};
                              var { userInfo: l } = that;
                              var { roomId: u, showId: c } = o;
                              s.b.bindRoom(c);
                              that.isContinue = n;
                              return (0, a.f)(
                                  that.$setDataAsync({
                                      start: o,
                                      status: 'living',
                                      res: i,
                                      externalSourceId: r,
                                      liveInfo: t(
                                          t({}, o),
                                          {},
                                          {
                                              externalSourceId: r
                                          }
                                      ),
                                      shareParams: {
                                          shareScene: 18,
                                          mainImgUrl: h || l.avatar || a.et,
                                          roomId: u,
                                          path: a.L.liveRoom,
                                          params: {
                                              roomId: u,
                                              live_show_id: c,
                                              live_extra_id: r
                                          }
                                      },
                                      externalLinkData: {
                                          scene: 15,
                                          params: {
                                              roomId: u,
                                              live_show_id: c,
                                              live_extra_id: r,
                                              live_title: (0, a.eK)(d || '', 30) || ''
                                          }
                                      }
                                  }),
                                  function () {
                                      that.liveRoomComponent = a.w.createLivePusherContext();
                                      that.liveRoomComponent.start();
                                      return (0, a.f)(
                                          Promise.all([
                                              that.loadLiveBindActivityList({
                                                  showId: c,
                                                  externalSourceId: r
                                              }),
                                              that.loadShareCard()
                                          ]),
                                          function () {
                                              that.checkShowGuideTips();
                                              that.setShareConfig();
                                              that.intervalLiveCouponInfo();
                                              if (['dev', 'hutaojie', 'test'].indexOf(a.aC.env) > -1) {
                                                  that.pushed();
                                              }
                                          }
                                      );
                                  }
                              );
                          })
                      );
            },
            onUnload() {
                var { status: e, start: t } = this;
                if ('living' === e && (null == t ? void 0 : t.showId)) {
                    this.logCurrentLiveShowBaseInfo();
                    this.$infoByBatch({
                        msg: 'ktt_live_push',
                        data: {
                            operate: 'unload',
                            showId: (this.start || {}).showId || 0,
                            status: this.status
                        }
                    });
                }
                if (this.intervalOut) {
                    clearInterval(this.intervalOut);
                }
                this.offListener();
                clearTimeout(this.heartBeatId);
                clearTimeout(this.retryTimeOutOfRecharge);
                this.$hideLoading();
                (0, a.g3)(false);
                this.detached = true;
            },
            alertBack() {
                var that = this;
                uni.showModal({
                    title: '提示',
                    content: '系统繁忙，请稍后尝试重新开播',
                    showCancel: false,
                    success() {
                        that.back();
                    }
                });
            },
            pushed() {
                this.pushedFlag ||
                    ((this.startPushedTime = Date.now()),
                    (this.livingDuration = 0),
                    (this.pushedFlag = true),
                    this.setData({
                        pushedFlag: true
                    }),
                    this.started(this.res.showInfo));
            },
            started(e) {
                var { showId: t } = e || {};
                this.heartBeat(t);
                this.initListener();
                this.setData({
                    status: 'living',
                    start: e,
                    realLiving: true,
                    beginTime: +new Date()
                });
                if (this.isContinue) {
                    this.enterRoom();
                }
                this.$impr({
                    page_el_sn: 2681332
                });
            },
            initListener() {
                this.msgHandler ||
                    ((this.msgHandler = (e) => {
                        e.forEach((e) => {
                            var { message_type: a } = e;
                            if ('live_realtime_statistic' === a) {
                                var i = (e.message_data || {}).live_realtime_statistic_list || [];
                                var s = {};
                                var r = i.find((e) => '累计观看' === e.statistic_name);
                                if (r && r.statistic_value) {
                                    s.realtimeCount = r.statistic_value;
                                }
                                var n = i.find((e) => 4 === e.statistic_id);
                                if (n && n.statistic_value) {
                                    s.onlineCount = n.statistic_value;
                                }
                                var h = i.find((e) => 6 === e.statistic_id);
                                if (h && h.statistic_value) {
                                    s.orderCount = h.statistic_value;
                                }
                                var d = i.find((e) => 3 === e.statistic_id);
                                if (d && d.statistic_value) {
                                    s.payed = d.statistic_value;
                                }
                                this.setData(t({}, s));
                                var l = s.realtimeCount || 0;
                                var u = (0, o.w)(l, o.A);
                                if (l >= u && u > this.lastAudienceSampleCnt) {
                                    this.logCurrentLiveShowBaseInfo(true);
                                    this.lastAudienceSampleCnt = u;
                                }
                            }
                        });
                    }),
                    s.b.onMulticast(
                        {
                            groupId: (this.start || {}).showId
                        },
                        this.msgHandler
                    ));
            },
            setShareConfig() {
                var { pushType: e } = this;
                switch (e) {
                    case o.t.ALL:
                    case o.t.NORMAL_CUSTOME:
                    case o.t.HELP_SELL:
                        (0, a.g4)();
                        var t = e === o.t.HELP_SELL;
                        (0, a.g3)(t);
                        this.showShareGuideDialog();
                        break;
                    case o.t.SELF:
                        (0, a.g2)();
                }
            },
            showShareGuideDialog() {
                this.showShareDialog ||
                    (this.setData({
                        showShare: true
                    }),
                    (this.showShareDialog = true));
            },
            offListener() {
                if (this.msgHandler) {
                    s.b.offMulticast(
                        {
                            groupId: (this.start || {}).showId
                        },
                        this.msgHandler
                    );
                }
                s.b.unbindRoom((this.start || {}).showId);
            },
            loadShareCard: (0, a._)(function () {
                var that = this;
                var { shareParams: i } = that;
                return (0, a.f)(
                    that.$prepareShare(
                        {
                            cardMsgFromServer: i,
                            posterMsgFromServer: i
                        },
                        18
                    ),
                    function (a) {
                        var { nextMessage: i, nextPoster: o } = a;
                        i.imageUrls = (i.shareImages || []).map((e) => e.url);
                        o.imageUrls = (o.shareImages || []).map((e) => e.url);
                        that.setData({
                            'shareParams.multiShareParams.shareCard': t({}, i),
                            'shareParams.multiShareParams.sharePoster': t({}, o),
                            '$shareInfoMessageMap.18': i,
                            '$shareInfoPosterMap.18': o
                        });
                    }
                );
            }),
            heartBeat(e) {
                var that = this;
                if (!this.detached) {
                    var i = this;
                    clearTimeout(this.heartBeatId);
                    this.heartBeatId = setTimeout(
                        (0, a._)(function () {
                            var s = false;
                            var r = {};
                            that.livingDuration = Math.ceil((Date.now() - that.startPushedTime) / 60000);
                            return (0, a.n)(
                                (0, a.o)(
                                    function () {
                                        return (0, a.f)((0, o.z)(e), function (e) {
                                            r = e;
                                        });
                                    },
                                    function () {
                                        that.detached
                                            ? (s = true)
                                            : (that.$showToast({
                                                  title: '网络异常',
                                                  icon: 'none'
                                              }),
                                              (that.heartError = that.heartError || 0),
                                              (that.heartError += 1),
                                              that.heartError <= 5
                                                  ? (that.heartBeat(e), (s = true))
                                                  : (r = {
                                                        stage: 2,
                                                        reason: 'netdown'
                                                    }));
                                    }
                                ),
                                function (a) {
                                    if (s) {
                                        return a;
                                    }
                                    that.heartError = 0;
                                    if (!that.detached) {
                                        if (r && 1 === r.stage) {
                                            that.heartBeat(e);
                                            var n = (0, o.w)(that.livingDuration, o.E);
                                            if (that.livingDuration >= n && n > that.lastLiveDurationSampleValue) {
                                                that.logCurrentLiveShowBaseInfo(true);
                                                that.lastLiveDurationSampleValue = n;
                                            }
                                        } else {
                                            r && 2 === r.stage
                                                ? (that.$infoByBatch({
                                                      msg: 'ktt_live_push',
                                                      data: {
                                                          operate: 'closed_by_heartBeat',
                                                          showId: that.start.showId,
                                                          reason: r.reason || 'normal'
                                                      }
                                                  }),
                                                  that.logCurrentLiveShowBaseInfo(),
                                                  that.$showToast({
                                                      title: '直播已关闭',
                                                      icon: 'none'
                                                  }),
                                                  that.setData({
                                                      status: 'end'
                                                  }),
                                                  i.offListener())
                                                : that.$infoByBatch({
                                                      msg: 'ktt_live_push',
                                                      data: {
                                                          operate: 'unexcept_heartBeat',
                                                          showId: that.start.showId,
                                                          heartbeat_code: r ? r.stage : -999
                                                      }
                                                  });
                                        }
                                    }
                                }
                            );
                        }),
                        10000
                    );
                }
            },
            enterRoom() {
                var { roomId: e, showId: t } = this.start || {};
                this.$baseRequest({
                    url: '/api/sprite/live/enter',
                    method: 'GET',
                    $e: true,
                    data: {
                        room_id: e,
                        show_id: t
                    }
                }).catch(a.e);
            },
            end() {
                var that = this;
                uni.showModal({
                    content: '确定关闭直播吗？',
                    confirmColor: '#07C160',
                    success(t) {
                        if (t.confirm) {
                            that.liveRoomComponent.stop();
                            clearTimeout(that.heartBeatId);
                            that.logCurrentLiveShowBaseInfo();
                            that.setData({
                                prepare: {},
                                status: 'end'
                            });
                            (0, o.x)({
                                showId: that.start.showId
                            });
                            that.offListener();
                            that.$infoByBatch({
                                msg: 'ktt_live_push',
                                data: {
                                    operate: 'closed_by_tap_end',
                                    showId: (that.start || {}).showId
                                }
                            });
                        }
                    }
                });
            },
            back() {
                if (!this.detached && this.show) {
                    (0, a.dy)();
                }
            },
            loadLiveBindActivityList: (0, a._)(function (e) {
                var { showId: i = '', externalSourceId: s = '' } = e;
                var that = this;
                return (0, a.f)(
                    (0, o.B)({
                        data: {
                            ktt_show_id: i,
                            need_billboard: true,
                            external_source_id: s,
                            need_check_enter_and_share: true
                        }
                    }).catch(a.e),
                    function (e) {
                        if (e && e.result) {
                            var { userInfoVo: i, liveShowConfigVo: s, canShare: n = true, billboardVo: h, isSelfCreate: d, status: l, roomId: u, fansCard: c } = e.result || {};
                            var { liveShowActivityVolist: v, listStyle: f, pushType: g = o.t.ALL } = s || {};
                            var m = null;
                            if (h) {
                                m = {};
                                var p = o.r[h.billboardId - 1];
                                m = t(t(t({}, h), p), h.billboardInfoVo);
                            }
                            that.setData({
                                organizer: i,
                                liveShowConfigVo: s,
                                liveShowActivityVolist: v,
                                isColoumTab: !f,
                                pushType: g,
                                currentNotice: m,
                                canShare: n,
                                isSelfCreate: d,
                                liveStatus: l,
                                roomId: u,
                                fansCard: c
                            });
                            (0, a.aE)(that.currentNotice) ||
                                that.setData({
                                    livingNoticeVisible: true
                                });
                        }
                    }
                );
            }),
            showSharePanel() {
                var { showShare: e, pushType: t } = this;
                if (e) {
                    this.closeShare();
                }
                var a = {};
                t === o.t.HELP_SELL ? (a.showConfirmModal = true) : (a.showSharePanel = true);
                this.setData(a);
                this.$click({
                    page_el_sn: 2681332
                });
            },
            hideSharePanel() {
                this.setData({
                    showSharePanel: false
                });
            },
            closeShare() {
                this.setData({
                    showShare: false
                });
            },
            toggleGoodsList: (0, a._)(function () {
                var that = this;
                var { showGoodsListPanel: t, externalSourceId: i, start: o, showEditTips: s, introGoodsInfo: r } = that;
                return (0, a.d)(
                    function () {
                        if (!t) {
                            (0, a.i)({
                                title: '加载中...'
                            });
                            return (0, a.f)(
                                that.loadLiveBindActivityList({
                                    showId: null == o ? void 0 : o.showId,
                                    externalSourceId: i
                                }),
                                function () {
                                    (0, a.j)();
                                }
                            );
                        }
                    },
                    function () {
                        if (s) {
                            a.w.setStorage({
                                key: '119',
                                data: true
                            });
                        }
                        that.setData({
                            showGoodsListPanel: !that.showGoodsListPanel,
                            showEditTips: false,
                            introGoodsInfo: r
                        });
                    }
                );
            }),
            handleEditActivity() {
                this.setData({
                    showActivityBindPanel: !this.showActivityBindPanel
                });
            },
            handleRefreshLiveConfig() {
                var { liveInfo: e } = this;
                this.loadLiveBindActivityList({
                    showId: null == e ? void 0 : e.showId,
                    externalSourceId: null == e ? void 0 : e.externalSourceId
                });
                this.loadShareCard();
            },
            logCurrentLiveShowBaseInfo(t) {
                if (void 0 === t) {
                    t = false;
                }
                var { start: i, realtimeCount: s, onlineCount: r, orderCount: n, payed: h } = this;
                var d = t ? '_' : '';
                (0, a.K)({
                    type: 'live_show_base_info',
                    tags: e(e({}, d + 'liveDuration', (0, o.w)(this.livingDuration, o.E)), d + 'liveAudienceDistribution', (0, o.w)(s, o.A)),
                    fields: {
                        accurateLiveDuration: this.livingDuration,
                        accurateAudienceCnt: s,
                        showId: null == i ? void 0 : i.showId,
                        onlineCount: r,
                        orderCount: n,
                        payed: h
                    }
                });
            },
            checkShowGuideTips() {
                var e = (0, a.aF)(() => a.w.getStorageSync('119'), null);
                this.setData({
                    showEditTips: !e,
                    showShareTips: !!e
                });
            },
            handleIntroGoods(e) {
                var { introGoodsInfo: t } = (0, a.g)(e);
                this.setData({
                    introGoodsInfo: t
                });
            },
            nvBackOr2Index() {
                var { organizer: e } = this;
                (getCurrentPages() || []).length > 1
                    ? (0, a.dy)()
                    : e.userNo
                    ? (0, a.dz)({
                          url: a.L.captain,
                          params: {
                              user_no: e.userNo
                          }
                      })
                    : (0, a.dz)({
                          url: a.L.index
                      });
            },
            initObsLiveInfo: (0, a._)(function () {
                var that = this;
                return (0, a.o)(
                    function () {
                        var { ktt_show_id: t, external_source_id: i } = that.$query;
                        return (0, a.f)(
                            that.loadLiveBindActivityList({
                                showId: t,
                                externalSourceId: i
                            }),
                            function () {
                                var r = false;
                                var { liveShowConfigVo: n, userInfo: h, liveStatus: d, isSelfCreate: l, roomId: u } = that;
                                return (0, a.d)(
                                    function () {
                                        if (d !== o.b.LIVING) {
                                            return (0, a.f)(
                                                (0, a.aj)({
                                                    title: '当前直播已结束',
                                                    icon: 'none',
                                                    mask: true
                                                }),
                                                function () {
                                                    that.nvBackOr2Index();
                                                    r = true;
                                                }
                                            );
                                        }
                                    },
                                    function (o) {
                                        return r
                                            ? o
                                            : l
                                            ? (that.checkNeedSwitchProxyNo(),
                                              (0, a.f)(that.queryLivePlayInfo(u), function () {
                                                  var o = {
                                                      roomId: u,
                                                      showId: t,
                                                      externalSourceId: i
                                                  };
                                                  that.setData({
                                                      start: o,
                                                      status: 'living',
                                                      realLiving: true,
                                                      externalSourceId: i,
                                                      performance: {
                                                          pageStartTime: Date.now(),
                                                          pageReadyTime: Date.now()
                                                      },
                                                      res: {
                                                          liveImage: n.cover
                                                      },
                                                      liveInfo: {
                                                          roomId: u,
                                                          showId: t,
                                                          externalSourceId: i
                                                      },
                                                      shareParams: {
                                                          shareScene: 18,
                                                          mainImgUrl: n.cover || h.avatar || a.et,
                                                          roomId: u,
                                                          path: a.L.liveRoom,
                                                          params: {
                                                              roomId: u,
                                                              live_show_id: t,
                                                              live_extra_id: i
                                                          }
                                                      },
                                                      externalLinkData: {
                                                          scene: 15,
                                                          params: {
                                                              roomId: u,
                                                              live_show_id: t,
                                                              live_extra_id: i,
                                                              live_title: (0, a.eK)(n.title || '', 30) || ''
                                                          }
                                                      }
                                                  });
                                                  s.b.bindRoom(t);
                                                  that.heartBeat(t);
                                                  that.initListener();
                                                  that.loadShareCard();
                                                  that.checkShowGuideTips();
                                                  that.setShareConfig();
                                                  that.intervalLiveCouponInfo();
                                              }))
                                            : void (0, a.dz)({
                                                  url: a.L.liveRoom,
                                                  params: {
                                                      live_show_id: t,
                                                      live_extra_id: i
                                                  }
                                              });
                                    }
                                );
                            }
                        );
                    },
                    function (t) {
                        return (0, a.f)(
                            (0, a.aj)({
                                title: t.errorMsg || '请稍后重试',
                                icon: 'none',
                                mask: true
                            }),
                            function () {
                                that.nvBackOr2Index();
                            }
                        );
                    }
                );
            }),
            queryLivePlayInfo: (0, a._)(function (e) {
                var that = this;
                return (0, a.G)(
                    (0, a.o)(
                        function () {
                            var i = {
                                video_format: 0,
                                live_external_type: 'kuaituantuan',
                                page_from: r.P,
                                room_id: e
                            };
                            return (0, a.f)(
                                that.$baseRequest(
                                    {
                                        url: '/api/sprite/live/info',
                                        method: 'GET',
                                        $e: true
                                    },
                                    i
                                ),
                                function (e) {
                                    if (e.result) {
                                        var { playUrlList: a } = e.result;
                                        that.setData({
                                            playUrlList: a
                                        });
                                    }
                                }
                            );
                        },
                        function (e) {
                            var { errorMsg: i, errorCode: o } = e;
                            return (0, a.D)(function () {
                                if (54001 !== o) {
                                    return (0, a.f)(
                                        (0, a.aj)({
                                            title: i
                                        }),
                                        function () {
                                            that.nvBackOr2Index();
                                        }
                                    );
                                }
                            });
                        }
                    )
                );
            }),
            checkNeedSwitchProxyNo() {
                var { organizer: e } = this;
                var { userNo: t, nickName: i } = e;
                var o = this.$getCurrentUserNo();
                var s = (0, a.ae)();
                if (t !== o) {
                    this.$showToast({
                        title: s === t ? '身份切换回自己' : '身份切换到' + i + '(管理员)'
                    });
                    this.$switchUserNo(t);
                }
            },
            handleShowFansCardDialog() {
                this.setData({
                    showFansCardDialog: !this.showFansCardDialog
                });
            },
            intervalLiveCouponInfo: (0, a._)(function () {
                var that = this;
                if (that.intervalOut) {
                    clearInterval(that.intervalOut);
                }
                return (0, a.f)(that.queryLiveCouponInfo(), function () {
                    that.intervalOut = setInterval(() => {
                        that.liveCouponInfo.eventNo ? that.queryLiveCouponInfo() : that.intervalOut && clearInterval(that.intervalOut);
                    }, 3000);
                });
            }),
            queryLiveCouponInfo() {
                var { liveInfo: e } = this;
                var t = this.$getCurrentUserNo();
                return this.$baseRequest({
                    url: '/api/ktt_group/live_show/red_packet/query_coupon_info',
                    $c: true,
                    $e: true,
                    data: {
                        ktt_show_id: null == e ? void 0 : e.showId,
                        owner_user_no: t
                    }
                })
                    .then((e) => {
                        var { result: t } = e;
                        var { hadRedPacket: a, eventNo: i } = t || {};
                        this.setData({
                            liveCouponInfo: {
                                hadRedPacket: a,
                                eventNo: i
                            }
                        });
                    })
                    .catch(a.e);
            },
            handleShowPacketDetail() {
                this.setData({
                    showPacketDetailPanel: !this.showPacketDetailPanel
                });
            },
            handSetleLivePacket() {
                var { hasRedPacketRecord: e, liveCouponInfo: t } = this;
                e || (null == t ? void 0 : t.eventNo)
                    ? this.setData({
                          showRecordPanel: true
                      })
                    : this.setData({
                          showRedPacketSet: true
                      });
            },
            closeRedPacketRecordPanel() {
                this.setData({
                    showRecordPanel: false
                });
            },
            changeRedPacketRecord(e) {
                var { hasRedPacketRecord: t } = (0, a.g)(e);
                this.setData({
                    hasRedPacketRecord: t
                });
            },
            handleCreateNewPacket() {
                this.setData({
                    showRecordPanel: false,
                    showRedPacketSet: true
                });
            },
            closeSetPanel() {
                this.setData({
                    showRedPacketSet: false
                });
            },
            createNewPacketSuccess() {
                this.setData({
                    showRedPacketSet: false,
                    hasRedPacketRecord: true
                });
                this.intervalLiveCouponInfo();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageA/pages/livePush/livePush.js'
    }
);
require('./packageA/pages/livePush/livePush.js');
