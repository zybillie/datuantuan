$gwx19_XC_53 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_53 || [];
        function gz$gwx19_XC_53_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_53_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([[7], [3, 'cancelText']]);
                Z([3, '确定']);
                Z([3, 'lt']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_53_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_1;
        }
        function gz$gwx19_XC_53_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_53_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'changeStatus']);
                Z([3, 'hs2']);
                Z([3, 'left']);
                Z([[7], [3, 'showRadio']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'right']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'remark']],
                    [[6], [[7], [3, 'item']], [3, 'fromRemark']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'applyRemark']]);
                Z([[6], [[7], [3, 'item']], [3, 'recByNickName']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_53_2);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_2;
        }
        function gz$gwx19_XC_53_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_53_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'changeHelpData']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'fo']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'changeSelectStatus']);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'curSelectMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [
                            [2, '&&'],
                            [[6], [[7], [3, 'item']], [3, 'groupId']],
                            [
                                [2, '!=='],
                                [[6], [[7], [3, 'item']], [3, 'groupId']],
                                [
                                    [2, '-'],
                                    [1, 1]
                                ]
                            ]
                        ],
                        [[6], [[7], [3, 'statusMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'statusMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]],
                        [[6], [[7], [3, 'STATUS']], [3, 'DEL']]
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([3, '暂未找到该帮卖团长']);
                Z([3, 'search']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_53_3);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_3;
        }
        function gz$gwx19_XC_53_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_53_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_4 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '选择要添加的帮卖团长']);
                Z([3, 'hs8']);
                Z([3, 'body']);
                Z([3, 'handleSelectChange']);
                Z([[7], [3, 'curSelectMap']]);
                Z([[7], [3, 'statusMap']]);
                Z([3, 'submit']);
                Z([3, 'btn hk']);
                Z([[7], [3, 'curSelectSize']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_53_4);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_4;
        }
        function gz$gwx19_XC_53_5() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_53_5) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_5;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_5 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'fo']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'changeSelectStatus']);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'curSelectMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [
                            [2, '&&'],
                            [[6], [[7], [3, 'item']], [3, 'groupId']],
                            [
                                [2, '!=='],
                                [[6], [[7], [3, 'item']], [3, 'groupId']],
                                [
                                    [2, '-'],
                                    [1, 1]
                                ]
                            ]
                        ],
                        [[6], [[7], [3, 'statusMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'statusMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]],
                        [[6], [[7], [3, 'STATUS']], [3, 'DEL']]
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_53_5);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_5;
        }
        function gz$gwx19_XC_53_6() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_53_6) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_6;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_6 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'createOrModify']],
                    [
                        [2, '?:'],
                        [[7], [3, 'groupId']],
                        [
                            [2, '?:'],
                            [
                                [2, '==='],
                                [[7], [3, 'groupId']],
                                [
                                    [2, '-'],
                                    [1, 1]
                                ]
                            ],
                            [1, '未分组'],
                            [1, '编辑分组']
                        ],
                        [1, '新建分组']
                    ],
                    [1, '分组管理']
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'createOrModify']]
                ]);
                Z([3, 'c3y']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'groupId']],
                    [
                        [2, '-'],
                        [1, 1]
                    ]
                ]);
                Z(z[5]);
                Z([3, 'loadGroupMembers']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'groupMembersList']]);
                Z([3, 'index']);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'statusMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'statusMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]],
                        [[6], [[7], [3, 'STATUS']], [3, 'DEL']]
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasMore']]
                ]);
                Z([[7], [3, 'newAddList']]);
                Z(z[13]);
                Z(z[15]);
                Z([3, 'handleSelectChange']);
                Z([[7], [3, 'curSelectMap']]);
                Z([3, 'selectUnGroupHelpSellList']);
                Z([[7], [3, 'statusMap']]);
                Z([
                    [2, '!'],
                    [
                        [2, '-'],
                        [
                            [2, '+'],
                            [[7], [3, 'total']],
                            [[6], [[7], [3, 'newAddList']], [3, 'length']]
                        ],
                        [[7], [3, 'deleteCount']]
                    ]
                ]);
                Z([3, '暂无成员']);
                Z([3, '138']);
                Z([3, 'cy5']);
                Z([3, 'jr']);
                Z([
                    [2, '==='],
                    [[7], [3, 'groupId']],
                    [
                        [2, '-'],
                        [1, 1]
                    ]
                ]);
                Z([[7], [3, 'groupId']]);
                Z([[7], [3, 'showDeleteModal']]);
                Z([3, 'closeModal']);
                Z([3, 'delete']);
                Z([3, '再想想']);
                Z([3, '删除后不可恢复，请谨慎操作']);
                Z([3, '确定删除这个分组吗']);
                Z([[7], [3, 'showBackModal']]);
                Z(z[32]);
                Z([3, 'back']);
                Z([3, '退出后，将无法保存编辑内容']);
                Z([3, '确定要退出吗？']);
                Z(z[32]);
                Z([3, 'selectSeller']);
                Z([3, 'select-panel']);
                Z([[7], [3, 'showSelectPanel']]);
                Z(z[23]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'showGroupListPanel']);
                Z([[7], [3, 'showGroupListPanel']]);
                Z([3, '请选择分组']);
                Z([3, 'eu4']);
                Z([3, 'body']);
                Z([[7], [3, 'allGroupList']]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'groupName']],
                    [1, '未分组']
                ]);
                Z([3, 'handleChangeTargetGroupId']);
                Z([3, 'group-item']);
                Z([[6], [[7], [3, 'item']], [3, 'groupId']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'targetGroupId']],
                    [[6], [[7], [3, 'item']], [3, 'groupId']]
                ]);
                Z([3, 'handleChooseGroup']);
                Z([3, '确定']);
                Z([3, 'confirm']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_53_6);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_53_6;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_53 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_53 = true;
        var x = [
            './packageHelpSell/pages/helpSellerGroup/b/a.wxml',
            './packageHelpSell/pages/helpSellerGroup/c/a.wxml',
            './packageHelpSell/pages/helpSellerGroup/d/a.wxml',
            './packageHelpSell/pages/helpSellerGroup/f/a.wxml',
            './packageHelpSell/pages/helpSellerGroup/g/a.wxml',
            './packageHelpSell/pages/helpSellerGroup/helpSellerGroup.wxml'
        ];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_53_1();
            var fIQB = _mz(z, 'i', ['bind:cancel', 0, 'bind:confirm', 1, 'cancelText', 1, 'confirmText', 2, 'contentClass', 3], [], e, s, gg);
            _(r, fIQB);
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
            var z = gz$gwx19_XC_53_2();
            var hKQB = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var oLQB = _n('v');
            _rz(z, oLQB, 'class', 2, e, s, gg);
            var cMQB = _v();
            _(oLQB, cMQB);
            if (_oz(z, 3, e, s, gg)) {
                cMQB.wxVkey = 1;
            }
            var oNQB = _mz(z, 'j', ['externalClass', 4, 'src', 1], [], e, s, gg);
            _(oLQB, oNQB);
            cMQB.wxXCkey = 1;
            _(hKQB, oLQB);
            var lOQB = _n('v');
            _rz(z, lOQB, 'class', 6, e, s, gg);
            var aPQB = _v();
            _(lOQB, aPQB);
            if (_oz(z, 7, e, s, gg)) {
                aPQB.wxVkey = 1;
            }
            var tQQB = _v();
            _(lOQB, tQQB);
            if (_oz(z, 8, e, s, gg)) {
                tQQB.wxVkey = 1;
            }
            var eRQB = _v();
            _(lOQB, eRQB);
            if (_oz(z, 9, e, s, gg)) {
                eRQB.wxVkey = 1;
            }
            aPQB.wxXCkey = 1;
            tQQB.wxXCkey = 1;
            eRQB.wxXCkey = 1;
            _(hKQB, lOQB);
            _(r, hKQB);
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
            var z = gz$gwx19_XC_53_3();
            var xUQB = _n('oj');
            _rz(z, xUQB, 'bind:query', 0, e, s, gg);
            _(r, xUQB);
            var oTQB = _v();
            _(r, oTQB);
            if (_oz(z, 1, e, s, gg)) {
                oTQB.wxVkey = 1;
                var oVQB = _mz(z, 's', ['bind:loadMore', 2, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var fWQB = _v();
                _(oVQB, fWQB);
                var cXQB = function (oZQB, hYQB, c1QB, gg) {
                    var l3QB = _mz(z, 'on', ['showRadio', -1, 'bind:changeStatus', 9, 'curSelected', 1, 'hasSelected', 2, 'index', 3, 'item', 4], [], oZQB, hYQB, gg);
                    _(c1QB, l3QB);
                    return c1QB;
                };
                fWQB.wxXCkey = 4;
                _2z(z, 7, cXQB, e, s, gg, fWQB, 'item', 'index', 'index');
                _(oTQB, oVQB);
            } else {
                oTQB.wxVkey = 2;
                var a4QB = _mz(z, 'bw', ['hintText', 14, 'type', 1], [], e, s, gg);
                _(oTQB, a4QB);
            }
            oTQB.wxXCkey = 1;
            oTQB.wxXCkey = 3;
            oTQB.wxXCkey = 3;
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
            var z = gz$gwx19_XC_53_4();
            var e6QB = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var b7QB = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var o8QB = _mz(z, 'ws', ['bind:onChange', 5, 'curSelectMap', 1, 'statusMap', 2], [], e, s, gg);
            _(b7QB, o8QB);
            var x9QB = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], e, s, gg);
            var o0QB = _v();
            _(x9QB, o0QB);
            if (_oz(z, 10, e, s, gg)) {
                o0QB.wxVkey = 1;
            }
            o0QB.wxXCkey = 1;
            _(b7QB, x9QB);
            var fARB = _n('t');
            _(b7QB, fARB);
            _(e6QB, b7QB);
            _(r, e6QB);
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
            var z = gz$gwx19_XC_53_5();
            var hCRB = _v();
            _(r, hCRB);
            if (_oz(z, 0, e, s, gg)) {
                hCRB.wxVkey = 1;
                var oDRB = _mz(z, 's', ['bind:loadMore', 1, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var cERB = _v();
                _(oDRB, cERB);
                var oFRB = function (aHRB, lGRB, tIRB, gg) {
                    var bKRB = _mz(z, 'on', ['showRadio', -1, 'bind:changeStatus', 8, 'curSelected', 1, 'hasSelected', 2, 'index', 3, 'item', 4], [], aHRB, lGRB, gg);
                    _(tIRB, bKRB);
                    return tIRB;
                };
                cERB.wxXCkey = 4;
                _2z(z, 6, oFRB, e, s, gg, cERB, 'item', 'index', 'index');
                _(hCRB, oDRB);
            }
            hCRB.wxXCkey = 1;
            hCRB.wxXCkey = 3;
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
            var z = gz$gwx19_XC_53_6();
            var xMRB = _n('r');
            _rz(z, xMRB, 'style', 0, e, s, gg);
            var hQRB = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(xMRB, hQRB);
            var oNRB = _v();
            _(xMRB, oNRB);
            if (_oz(z, 3, e, s, gg)) {
                oNRB.wxVkey = 1;
                var oRRB = _n('t');
                _(oNRB, oRRB);
            } else {
                oNRB.wxVkey = 2;
                var oTRB = _n('v');
                _rz(z, oTRB, 'class', 4, e, s, gg);
                var lURB = _v();
                _(oTRB, lURB);
                if (_oz(z, 5, e, s, gg)) {
                    lURB.wxVkey = 1;
                }
                var aVRB = _v();
                _(oTRB, aVRB);
                if (_oz(z, 6, e, s, gg)) {
                    aVRB.wxVkey = 1;
                    var eXRB = _mz(z, 's', ['bind:loadMore', 7, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var bYRB = _v();
                    _(eXRB, bYRB);
                    var oZRB = function (o2RB, x1RB, f3RB, gg) {
                        var h5RB = _v();
                        _(f3RB, h5RB);
                        if (_oz(z, 14, o2RB, x1RB, gg)) {
                            h5RB.wxVkey = 1;
                            var o6RB = _n('on');
                            _rz(z, o6RB, 'item', 15, o2RB, x1RB, gg);
                            _(h5RB, o6RB);
                        }
                        h5RB.wxXCkey = 1;
                        h5RB.wxXCkey = 3;
                        return f3RB;
                    };
                    bYRB.wxXCkey = 4;
                    _2z(z, 12, oZRB, e, s, gg, bYRB, 'item', 'index', 'index');
                    _(aVRB, eXRB);
                    var tWRB = _v();
                    _(aVRB, tWRB);
                    if (_oz(z, 16, e, s, gg)) {
                        tWRB.wxVkey = 1;
                        var c7RB = _v();
                        _(tWRB, c7RB);
                        var o8RB = function (a0RB, l9RB, tASB, gg) {
                            var bCSB = _n('on');
                            _rz(z, bCSB, 'item', 19, a0RB, l9RB, gg);
                            _(tASB, bCSB);
                            return tASB;
                        };
                        c7RB.wxXCkey = 4;
                        _2z(z, 17, o8RB, e, s, gg, c7RB, 'item', 'index', 'index');
                    }
                    tWRB.wxXCkey = 1;
                    tWRB.wxXCkey = 3;
                } else {
                    aVRB.wxVkey = 2;
                    var oDSB = _mz(z, 'ol', ['bind:onChange', 20, 'curSelectMap', 1, 'id', 2, 'statusMap', 3], [], e, s, gg);
                    _(aVRB, oDSB);
                }
                lURB.wxXCkey = 1;
                aVRB.wxXCkey = 1;
                aVRB.wxXCkey = 3;
                aVRB.wxXCkey = 3;
                _(oNRB, oTRB);
                var cSRB = _v();
                _(oNRB, cSRB);
                if (_oz(z, 24, e, s, gg)) {
                    cSRB.wxVkey = 1;
                    var xESB = _n('bw');
                    _rz(z, xESB, 'hintText', 25, e, s, gg);
                    _(cSRB, xESB);
                }
                var oFSB = _n('t');
                _rz(z, oFSB, 'deltaHeight', 26, e, s, gg);
                _(oNRB, oFSB);
                var fGSB = _n('v');
                _rz(z, fGSB, 'class', 27, e, s, gg);
                var cHSB = _n('v');
                _rz(z, cHSB, 'class', 28, e, s, gg);
                var hISB = _v();
                _(cHSB, hISB);
                if (_oz(z, 29, e, s, gg)) {
                    hISB.wxVkey = 1;
                } else {
                    hISB.wxVkey = 2;
                    var oJSB = _v();
                    _(hISB, oJSB);
                    if (_oz(z, 30, e, s, gg)) {
                        oJSB.wxVkey = 1;
                    }
                    oJSB.wxXCkey = 1;
                }
                hISB.wxXCkey = 1;
                _(fGSB, cHSB);
                var cKSB = _n('t');
                _(fGSB, cKSB);
                _(oNRB, fGSB);
                cSRB.wxXCkey = 1;
                cSRB.wxXCkey = 3;
            }
            var fORB = _v();
            _(xMRB, fORB);
            if (_oz(z, 31, e, s, gg)) {
                fORB.wxVkey = 1;
                var oLSB = _mz(z, 'ok', ['bind:cancel', 32, 'bind:confirm', 1, 'cancelText', 2, 'content', 3, 'title', 4], [], e, s, gg);
                _(fORB, oLSB);
            }
            var cPRB = _v();
            _(xMRB, cPRB);
            if (_oz(z, 37, e, s, gg)) {
                cPRB.wxVkey = 1;
                var lMSB = _mz(z, 'ok', ['bind:cancel', 38, 'bind:confirm', 1, 'content', 2, 'title', 3], [], e, s, gg);
                _(cPRB, lMSB);
            }
            var aNSB = _mz(z, 'om', ['bind:close', 42, 'bind:submit', 1, 'id', 2, 'show', 3, 'statusMap', 4], [], e, s, gg);
            _(xMRB, aNSB);
            var tOSB = _mz(z, 'p', ['slow', -1, 'bind:close', 47, 'data-path', 1, 'show', 2, 'title', 3], [], e, s, gg);
            var ePSB = _mz(z, 'v', ['class', 51, 'slot', 1], [], e, s, gg);
            var bQSB = _v();
            _(ePSB, bQSB);
            var oRSB = function (oTSB, xSSB, fUSB, gg) {
                var hWSB = _v();
                _(fUSB, hWSB);
                if (_oz(z, 54, oTSB, xSSB, gg)) {
                    hWSB.wxVkey = 1;
                    var oXSB = _mz(z, 'v', ['bind:tap', 55, 'class', 1, 'data-id', 2], [], oTSB, xSSB, gg);
                    var cYSB = _n('m');
                    _rz(z, cYSB, 'select', 58, oTSB, xSSB, gg);
                    _(oXSB, cYSB);
                    _(hWSB, oXSB);
                }
                hWSB.wxXCkey = 1;
                hWSB.wxXCkey = 3;
                return fUSB;
            };
            bQSB.wxXCkey = 4;
            _2z(z, 53, oRSB, e, s, gg, bQSB, 'item', 'index', '');
            var oZSB = _mz(z, 'hw', ['bindconfirm', 59, 'okText', 1, 'type', 2], [], e, s, gg);
            _(ePSB, oZSB);
            _(tOSB, ePSB);
            _(xMRB, tOSB);
            oNRB.wxXCkey = 1;
            oNRB.wxXCkey = 3;
            oNRB.wxXCkey = 3;
            fORB.wxXCkey = 1;
            fORB.wxXCkey = 3;
            cPRB.wxXCkey = 1;
            cPRB.wxXCkey = 3;
            _(r, xMRB);
            return r;
        };
        e_[x[5]] = {
            f: m5,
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
                g = '$gwx19_XC_53';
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
    $gwx19_XC_53();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroup/b/a.wxml'] = [$gwx19_XC_53, './packageHelpSell/pages/helpSellerGroup/b/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroup/b/a.wxml'] = $gwx19_XC_53('./packageHelpSell/pages/helpSellerGroup/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroup/c/a.wxml'] = [$gwx19_XC_53, './packageHelpSell/pages/helpSellerGroup/c/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroup/c/a.wxml'] = $gwx19_XC_53('./packageHelpSell/pages/helpSellerGroup/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroup/d/a.wxml'] = [$gwx19_XC_53, './packageHelpSell/pages/helpSellerGroup/d/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroup/d/a.wxml'] = $gwx19_XC_53('./packageHelpSell/pages/helpSellerGroup/d/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroup/f/a.wxml'] = [$gwx19_XC_53, './packageHelpSell/pages/helpSellerGroup/f/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroup/f/a.wxml'] = $gwx19_XC_53('./packageHelpSell/pages/helpSellerGroup/f/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroup/g/a.wxml'] = [$gwx19_XC_53, './packageHelpSell/pages/helpSellerGroup/g/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroup/g/a.wxml'] = $gwx19_XC_53('./packageHelpSell/pages/helpSellerGroup/g/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroup/helpSellerGroup.wxml'] = [$gwx19_XC_53, './packageHelpSell/pages/helpSellerGroup/helpSellerGroup.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerGroup/helpSellerGroup.wxml'] = $gwx19_XC_53('./packageHelpSell/pages/helpSellerGroup/helpSellerGroup.wxml');
}
__wxRoute = 'packageHelpSell/pages/helpSellerGroup/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerGroup/b/a.js';
define(
    'packageHelpSell/pages/helpSellerGroup/b/a.js',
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
            p: {
                title: [0, ''],
                cancelText: [0, '取消'],
                content: [0, '']
            },
            d: {},
            m: {
                cancel() {
                    this.t('cancel');
                },
                confirm() {
                    this.t('confirm');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerGroup/b/a.js'
    }
);
require('./packageHelpSell/pages/helpSellerGroup/b/a.js');
__wxRoute = 'packageHelpSell/pages/helpSellerGroup/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerGroup/c/a.js';
define(
    'packageHelpSell/pages/helpSellerGroup/c/a.js',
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
            p: {
                item: [3, {}],
                index: [1, null],
                showRadio: [2, false],
                hasSelected: [2, false],
                curSelected: [2, false]
            },
            d: {},
            m: {
                changeStatus() {
                    var { index: e } = this;
                    this.t('changeStatus', {
                        index: e
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerGroup/c/a.js'
    }
);
require('./packageHelpSell/pages/helpSellerGroup/c/a.js');
__wxRoute = 'packageHelpSell/pages/helpSellerGroup/d/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerGroup/d/a.js';
define(
    'packageHelpSell/pages/helpSellerGroup/d/a.js',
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

        var e = require('../../../../c');
        var a = require('../../../c');
        (0, e.p)({
            b: [a.aK],
            p: {
                statusMap: [3, {}],
                curSelectMap: [3, {}]
            },
            d: {
                STATUS: a.aS
            },
            lifetimes: {
                attached() {
                    this.getModel()
                        .reset()
                        .updateRequestParams({
                            data: {
                                help_sell_order_type: a.aL.amountDown,
                                nickname_keyword: ''
                            }
                        });
                    this.fo();
                }
            },
            m: {
                changeHelpData(e) {
                    var { setParams: a } = e.detail;
                    this.getModel()
                        .reset()
                        .updateRequestParams({
                            data: {
                                help_sell_order_type: a.helpActiveTab,
                                nickname_keyword: a.searchValue
                            }
                        });
                    this.fo();
                },
                changeSelectStatus(e) {
                    var { index: t } = e.detail;
                    var { listData: s, statusMap: r, curSelectMap: l } = this;
                    var c = s[t] || {};
                    var { groupId: i, userNo: d } = c;
                    (((i && -1 !== i) || r[d]) && r[d] !== a.aS.DEL) ||
                        (l[d]
                            ? delete l[d]
                            : (l[d] = Object.assign({}, c, {
                                  selectStatus: i && -1 !== i ? a.aS.RECOVER : a.aS.ADD
                              })),
                        this.t('onChange', {
                            curSelectMap: l
                        }));
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerGroup/d/a.js'
    }
);
require('./packageHelpSell/pages/helpSellerGroup/d/a.js');
__wxRoute = 'packageHelpSell/pages/helpSellerGroup/f/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerGroup/f/a.js';
define(
    'packageHelpSell/pages/helpSellerGroup/f/a.js',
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

        var e = require('../../../../c');
        require('../../../../n/bh/a');
        var t = require('../../../c');
        (0, e.p)({
            b: [t.aQ],
            p: {
                show: [2, false],
                statusMap: [3, {}]
            },
            m: {
                close() {
                    this.t('close');
                },
                submit() {
                    var { curSelectMap: t, curSelectSize: c } = this;
                    c <= 0
                        ? (0, e.h)({
                              title: '请选择帮卖团长',
                              icon: 'none'
                          })
                        : (this.s({
                              curSelectMap: {},
                              curSelectSize: 0
                          }),
                          this.t('submit', {
                              curSelectMap: t
                          }));
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerGroup/f/a.js'
    }
);
require('./packageHelpSell/pages/helpSellerGroup/f/a.js');
__wxRoute = 'packageHelpSell/pages/helpSellerGroup/g/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerGroup/g/a.js';
define(
    'packageHelpSell/pages/helpSellerGroup/g/a.js',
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

        var e = require('../../../../@babel/runtime/w');
        var t = require('../../../../c');
        var a = require('../../../c');
        class r extends t.B {
            constructor() {
                super({
                    requestConfig: {
                        url: '/api/ktt_gateway/follower_group/page_query_group_follower',
                        $c: true,
                        $s: true,
                        data: {
                            groupId: -1
                        }
                    },
                    pageNumberKey: 'pageNumber',
                    pageSizeKey: 'pageSize',
                    pageSize: 10,
                    key: 'userNo',
                    name: 'GroupFollowerModel'
                });
                this.total = 0;
            }
            formatList(a) {
                var r;
                this.total = a.total || 0;
                return (
                    (null === (r = a.helpSellInfoVolist) || void 0 === r
                        ? void 0
                        : r.map((a) =>
                              e(
                                  e({}, a),
                                  {},
                                  {
                                      helpSellOrderAmtYuan: t.N.price(a.helpSellOrderAmt, 100)
                                  }
                              )
                          )) || []
                );
            }
        }
        (0, t.p)({
            model: void 0,
            b: [a.aK],
            p: {
                statusMap: [3, {}],
                curSelectMap: [3, {}]
            },
            d: {
                STATUS: a.aS
            },
            lifetimes: {
                attached() {
                    this.fo();
                }
            },
            m: {
                getModel() {
                    this.model || (this.model = new r());
                    return this.model;
                },
                reloadList() {
                    this.getModel().reset();
                    return this.fo();
                },
                changeSelectStatus(e) {
                    var { index: t } = e.detail;
                    var { listData: r, statusMap: l, curSelectMap: o } = this;
                    var s = r[t] || {};
                    var { groupId: i, userNo: u } = s;
                    (((i && -1 !== i) || l[u]) && l[u] !== a.aS.DEL) ||
                        (o[u]
                            ? delete o[u]
                            : (o[u] = Object.assign({}, s, {
                                  selectStatus: i && -1 !== i ? a.aS.RECOVER : a.aS.ADD
                              })),
                        this.t('onChange', {
                            curSelectMap: o
                        }));
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerGroup/g/a.js'
    }
);
require('./packageHelpSell/pages/helpSellerGroup/g/a.js');
__wxRoute = 'packageHelpSell/pages/helpSellerGroup/helpSellerGroup';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerGroup/helpSellerGroup.js';
define(
    'packageHelpSell/pages/helpSellerGroup/helpSellerGroup.js',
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

        var e = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var a = require('../../$/a5');
        var r = require('../../c');
        require('../../../n/bh/a');
        (0, a.p)({
            behaviors: [r.aQ, t.a],
            pageProperties: r.aR,
            pageNumber: 1,
            data: {
                createOrModify: false,
                groupId: '',
                allGroupList: [],
                groupName: '',
                total: 0,
                deleteCount: 0,
                oldGroupName: '',
                showSelectPanel: false,
                groupMembersList: [],
                hasMore: false,
                newAddList: [],
                statusMap: {},
                STATUS: r.aS,
                showGroupListPanel: false,
                targetGroupId: ''
            },
            onLoad() {
                this.loadFollowerGroup({
                    isFirst: true
                });
            },
            loadFollowerGroup: (0, t._)(function (a) {
                if (void 0 === a) {
                    a = {};
                }
                var that = this;
                if (a.isFirst) {
                    that.$showLoading({
                        title: '加载中'
                    });
                }
                return (0, t.f)(
                    (0, t.b)(r.aT).catch(() => {}),
                    function (r) {
                        if (r && r.result) {
                            var { ownerGroupVolist: s = [] } = r.result;
                            that.setData({
                                allGroupList: s.map((a) =>
                                    e(
                                        e({}, a),
                                        {},
                                        {
                                            groupName: (0, t.eK)(a.groupName, 20)
                                        }
                                    )
                                )
                            });
                        }
                        if (a.isFirst) {
                            that.$hideLoading();
                        }
                    }
                );
            }),
            goGroupDetail: (0, t._)(function (e) {
                var that = this;
                var { index: o } = (0, t.g)(e);
                var { groupId: s, groupName: i, total: u } = that.allGroupList[o] || {};
                that.$click({
                    page_el_sn: r.aU.lookEle
                });
                return (0, t.f)(
                    that.$setDataAsync({
                        groupId: s,
                        total: u,
                        oldGroupName: i,
                        groupName: i,
                        createOrModify: true
                    }),
                    function () {
                        uni.pageScrollTo({
                            scrollTop: 0
                        });
                        if (-1 !== s) {
                            that.pageNumber = 1;
                            that.loadGroupMembers();
                        }
                    }
                );
            }),
            loadGroupMembers: (0, t._)(function () {
                var that = this;
                var { groupId: o, groupMembersList: s } = that;
                if (o) {
                    that.setData({
                        isLoading: true
                    });
                    var i = that.pageNumber;
                    return (0, t.f)(
                        (0, t.b)(
                            e(
                                e({}, r.aV),
                                {},
                                {
                                    data: {
                                        group_id: o,
                                        page_number: i,
                                        page_size: 10
                                    }
                                }
                            )
                        ).catch(() => {}),
                        function (e) {
                            if (e && e.result) {
                                that.pageNumber++;
                                var r = ((0, t.k)(e || {}, 'result.helpSellInfoVolist') || []).map((e) => ((e.helpSellOrderAmtYuan = t.N.price(e.helpSellOrderAmt, 100)), e));
                                that.setData({
                                    groupMembersList: 1 === i ? r : s.concat(r),
                                    hasMore: r.length > 0,
                                    isLoading: false
                                });
                            } else {
                                that.setData({
                                    isLoading: false
                                });
                            }
                        }
                    );
                }
            }),
            delete: (0, t._)(function () {
                var that = this;
                var { groupId: o } = that;
                return (0, t.f)(
                    (0, t.b)(
                        e(
                            e({}, r.aW),
                            {},
                            {
                                data: {
                                    group_id: o
                                }
                            }
                        )
                    ).catch(() => {}),
                    function (e) {
                        if (e && e.success) {
                            that.initData();
                            that.closeModal();
                            that.loadFollowerGroup();
                            that.showToast({
                                title: '删除成功'
                            });
                        }
                    }
                );
            }),
            closeModal() {
                this.setData({
                    showSelectPanel: false,
                    showDeleteModal: false,
                    showBackModal: false
                });
            },
            openDeleteModal() {
                this.setData({
                    showDeleteModal: true
                });
            },
            changeGroupName(e) {
                var { value: t } = e.detail;
                this.setData({
                    groupName: t
                });
            },
            openSelectPanel(e) {
                var { create: a } = (0, t.g)(e);
                this.setData({
                    showSelectPanel: true,
                    isNewGroup: !!a
                });
                if (a) {
                    this.initData();
                    this.$click({
                        page_el_sn: r.aU.createEle
                    });
                }
            },
            deleteGrouped(e) {
                var { index: a } = (0, t.g)(e);
                var { statusMap: o, groupMembersList: s, deleteCount: i } = this;
                var { userNo: u } = s[a] || {};
                o[u] = r.aS.DEL;
                this.setData({
                    statusMap: o,
                    deleteCount: i + 1
                });
            },
            deleteNewAdd(e) {
                var { index: a } = (0, t.g)(e);
                var { statusMap: r, newAddList: o } = this;
                var { userNo: s } = o[a] || {};
                delete r[s];
                var i = o.filter((e) => e.userNo !== s);
                this.setData({
                    newAddList: i,
                    statusMap: r
                });
            },
            selectSeller(e) {
                var { curSelectMap: t = {} } = e.detail;
                var { newAddList: a, statusMap: o, isNewGroup: s, groupMembersList: i } = this;
                var u = Object.entries(t)
                    .map((e) => {
                        var [t, a] = e;
                        var { selectStatus: r } = a;
                        if (r) {
                            o[t] = r;
                        }
                        return a;
                    })
                    .filter((e) => e.selectStatus === r.aS.ADD);
                this.setData({
                    newAddList: a.concat(u),
                    statusMap: o,
                    deleteCount: Object.values(o).filter((e) => e === r.aS.DEL).length,
                    createOrModify: true,
                    showSelectPanel: false,
                    groupMembersList: s ? [] : i
                });
            },
            submit: (0, t._)(function () {
                var a = false;
                var that = this;
                var { groupId: s, newAddList: i, statusMap: u, groupName: l } = that;
                if (l) {
                    var n;
                    var d = i.map((e) => e.userNo);
                    return (0, t.d)(
                        function () {
                            if (s) {
                                var i = Object.entries(u)
                                    .filter((e) => {
                                        var [t, a] = e;
                                        return a === r.aS.DEL;
                                    })
                                    .map((e) => e[0]);
                                return (0, t.f)(
                                    (0, t.b)(
                                        e(
                                            e({}, r.aX),
                                            {},
                                            {
                                                data: {
                                                    group_id: s,
                                                    group_name: l,
                                                    add_user_no_list: d,
                                                    delete_user_no_list: i
                                                }
                                            }
                                        )
                                    ).catch(() => {}),
                                    function (e) {
                                        n = e;
                                    }
                                );
                            }
                            if (!d.length) {
                                var p = that.showToast({
                                    title: '请选择要分组的帮卖团长'
                                });
                                a = true;
                                return p;
                            }
                            return (0, t.f)(
                                (0, t.b)(
                                    e(
                                        e({}, r.aY),
                                        {},
                                        {
                                            data: {
                                                group_name: l,
                                                user_no_list: d
                                            }
                                        }
                                    )
                                ).catch(() => {}),
                                function (e) {
                                    n = e;
                                }
                            );
                        },
                        function (e) {
                            if (a) {
                                return e;
                            }
                            if (n && n.success) {
                                that.loadFollowerGroup();
                                that.initData();
                                that.showToast({
                                    title: '保存成功'
                                });
                            }
                        }
                    );
                }
                that.showToast({
                    title: '请输入分组名称'
                });
            }),
            showToast(e) {
                var { title: a } = e;
                (0, t.h)({
                    title: a,
                    icon: 'none'
                });
            },
            handleBack() {
                var { oldGroupName: e, groupName: a, newAddList: r, statusMap: o, createOrModify: s } = this;
                s
                    ? a !== e || r.length || Object.keys(o).length
                        ? this.setData({
                              showBackModal: true
                          })
                        : this.setData({
                              createOrModify: false
                          })
                    : (0, t.dy)();
            },
            back() {
                this.closeModal();
                this.initData();
            },
            initData() {
                this.setData({
                    createOrModify: false,
                    groupId: '',
                    newAddList: [],
                    total: 0,
                    deleteCount: 0,
                    statusMap: {},
                    groupName: '',
                    oldGroupName: '',
                    targetGroupId: ''
                });
            },
            handleSetMemberGroup() {
                var { curSelectSize: e } = this;
                if (e <= 0) {
                    return this.$showToast({
                        title: '请选择帮卖团长'
                    });
                }
                this.setData({
                    showGroupListPanel: true
                });
            },
            handleChangeTargetGroupId(e) {
                var { id: a } = (0, t.g)(e);
                this.setData({
                    targetGroupId: a
                });
            },
            handleChooseGroup: (0, t._)(function () {
                var that = this;
                var { targetGroupId: o, allGroupList: s, curSelectMap: i } = that;
                if (!o) {
                    return that.$showToast({
                        title: '请选择分组'
                    });
                }
                var u = s.findIndex((e) => e.groupId === o);
                return (0, t.D)(function () {
                    if (u >= 0) {
                        var { groupId: o, groupName: l } = s[u];
                        that.$showLoading();
                        return (0, t.f)(
                            (0, t.b)(
                                e(
                                    e({}, r.aX),
                                    {},
                                    {
                                        data: {
                                            group_id: o,
                                            group_name: l,
                                            add_user_no_list: Object.keys(i),
                                            delete_user_no_list: []
                                        }
                                    }
                                )
                            ).then(() => {
                                that.$showToast({
                                    title: '设置成功'
                                });
                                var e = that.zpSelectComponent('#selectUnGroupHelpSellList');
                                if (e) {
                                    e.reloadList().then(function (e) {
                                        var { total: t } = void 0 === e ? {} : e;
                                        var { createOrModify: r, groupId: o } = that;
                                        if (void 0 !== t && r && -1 === o) {
                                            that.setData({
                                                total: t
                                            });
                                        }
                                    });
                                }
                                that.setData({
                                    showGroupListPanel: false,
                                    curSelectMap: {},
                                    targetGroupId: '',
                                    curSelectSize: 0
                                });
                                that.loadFollowerGroup();
                            }),
                            function () {
                                that.$hideLoading();
                            }
                        );
                    }
                });
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerGroup/helpSellerGroup.js'
    }
);
require('./packageHelpSell/pages/helpSellerGroup/helpSellerGroup.js');
