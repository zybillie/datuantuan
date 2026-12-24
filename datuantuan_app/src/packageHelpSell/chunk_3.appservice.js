$gwx19_XC_23 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_23 || [];
        function gz$gwx19_XC_23_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_23_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_23_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_23_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'ae0']);
                Z([3, 'oK']);
                Z([[7], [3, 'disabled']]);
                Z([3, 'multiSelector']);
                Z([[7], [3, 'dateTimeArray']]);
                Z([[7], [3, 'dateTimeArrayIndex']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_23_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_23_1;
        }
        function gz$gwx19_XC_23_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_23_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_23_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_23_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '设置帮卖龙虎榜']);
                Z([3, 'e0y']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isModify']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isGroupLhb']]
                    ]
                ]);
                Z([3, 'buj q_ d55']);
                Z([3, 'handleChangeType']);
                Z([
                    a,
                    [3, 'buj q_ '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'lhbType']],
                            [[6], [[7], [3, 'LHB_TYPE']], [3, 'ALL']]
                        ],
                        [1, 'cmm'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'LHB_TYPE']], [3, 'ALL']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'lhbType']],
                    [[6], [[7], [3, 'LHB_TYPE']], [3, 'ALL']]
                ]);
                Z(z[5]);
                Z([
                    a,
                    [3, 'buj q_ e0x '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'lhbType']],
                            [[6], [[7], [3, 'LHB_TYPE']], [3, 'SINGLE']]
                        ],
                        [1, 'cmm'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'LHB_TYPE']], [3, 'SINGLE']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'lhbType']],
                    [[6], [[7], [3, 'LHB_TYPE']], [3, 'SINGLE']]
                ]);
                Z([3, 'af-']);
                Z([
                    [2, '||'],
                    [[7], [3, 'isGroupLhb']],
                    [
                        [2, '==='],
                        [[7], [3, 'lhbType']],
                        [[6], [[7], [3, 'LHB_TYPE']], [3, 'SINGLE']]
                    ]
                ]);
                Z([3, 'bzx']);
                Z([3, 'dp']);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'REWARD_STATUS']], [3, 'start']]
                ]);
                Z([3, 'changeStartTime']);
                Z([[7], [3, 'startTimeStr']]);
                Z(z[16]);
                Z(z[17]);
                Z([3, 'changeEndTime']);
                Z([[7], [3, 'endTimeStr']]);
                Z([3, 'aga']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[7], [3, 'isGroupLhb']],
                        [
                            [2, '!'],
                            [[7], [3, 'isModify']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isAmountReward']]
                    ]
                ]);
                Z([3, 'changeRewardType']);
                Z([
                    a,
                    [3, 'b0c '],
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [[7], [3, 'isAmountReward']]
                        ],
                        [1, 'gv'],
                        [1, '']
                    ]
                ]);
                Z([1, false]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isAmountReward']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[7], [3, 'isGroupLhb']],
                        [
                            [2, '!'],
                            [[7], [3, 'isModify']]
                        ]
                    ],
                    [
                        [2, '&&'],
                        [[7], [3, 'isModify']],
                        [[7], [3, 'isAmountReward']]
                    ]
                ]);
                Z(z[26]);
                Z([
                    a,
                    z[27][1],
                    [
                        [2, '?:'],
                        [[7], [3, 'isAmountReward']],
                        [1, 'gv'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'isAmountReward']]);
                Z([3, 'e05']);
                Z([[7], [3, 'rewardList']]);
                Z([3, 'index']);
                Z([3, 'esp']);
                Z([3, 'handleAmountBlur']);
                Z([3, 'handleAmount']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'ladderAmount']]);
                Z([3, 'input']);
                Z([3, 'ash']);
                Z([3, '请输入']);
                Z([3, 'color: #9c9c9c']);
                Z([3, 'typing']);
                Z([3, 'digit']);
                Z([3, 'dh e06']);
                Z(z[33]);
                Z([3, 'handleRewardBlur']);
                Z([3, 'handleReward']);
                Z(z[40]);
                Z([[6], [[7], [3, 'item']], [3, 'rewardAmount']]);
                Z(z[42]);
                Z([3, 'ash e07']);
                Z([3, '请输入金额']);
                Z(z[45]);
                Z(z[46]);
                Z(z[47]);
                Z(z[50]);
                Z(z[51]);
                Z(z[40]);
                Z([[6], [[7], [3, 'item']], [3, 'ladderAward']]);
                Z(z[42]);
                Z(z[55]);
                Z([3, '请输入奖品名称']);
                Z(z[45]);
                Z(z[46]);
                Z([3, 'text']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'rewardList']], [3, 'length']],
                        [
                            [2, '+'],
                            [[7], [3, 'index']],
                            [1, 1]
                        ]
                    ],
                    [
                        [2, '!=='],
                        [[7], [3, 'index']],
                        [1, 0]
                    ]
                ]);
                Z([
                    [2, '<'],
                    [[6], [[7], [3, 'rewardList']], [3, 'length']],
                    [[7], [3, 'MAX_SIZE']]
                ]);
                Z([3, 'changeWxValue']);
                Z(z[72]);
                Z([3, '40']);
                Z([[7], [3, 'ownerWxAccount']]);
                Z(z[42]);
                Z([3, 'e03']);
                Z([3, '请输入微信号或同号手机']);
                Z(z[45]);
                Z(z[46]);
                Z([3, 'handleStandardBlur']);
                Z([3, 'L']);
                Z(z[74]);
                Z(z[74]);
                Z([3, 'remark']);
                Z([[7], [3, 'remark']]);
                Z(z[42]);
                Z(z[77]);
                Z([3, '请输入所需填写信息']);
                Z(z[45]);
                Z(z[46]);
                Z([[7], [3, 'antiOptions']]);
                Z([3, 'handleClearQrCode']);
                Z([3, 'handleImgChange']);
                Z([[7], [3, 'editInfo']]);
                Z([1, 116]);
                Z(z[96]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isGroupLhb']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'lhbType']],
                        [[6], [[7], [3, 'LHB_TYPE']], [3, 'ALL']]
                    ]
                ]);
                Z([[7], [3, 'showLhbPanel']]);
                Z([3, 'handleShowIntr']);
                Z(z[100]);
                Z(z[14]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showTimeModal']]);
                Z([3, 'handleExplainTime']);
                Z([3, '知道了']);
                Z([3, 'lt']);
                Z([3, '统计时间说明']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_23_2);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_23_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_23 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_23 = true;
        var x = ['./packageHelpSell/$/cp.wxml', './packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_23_1();
            var tIZ = _mz(z, 'picker', ['bindchange', 0, 'bindcolumnchange', 1, 'disabled', 1, 'mode', 2, 'range', 3, 'value', 4], [], e, s, gg);
            var eJZ = _n('slot');
            _(tIZ, eJZ);
            _(r, tIZ);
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
            var z = gz$gwx19_XC_23_2();
            var oLZ = _n('r');
            _rz(z, oLZ, 'style', 0, e, s, gg);
            var fOZ = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oLZ, fOZ);
            var cPZ = _n('v');
            _rz(z, cPZ, 'class', 2, e, s, gg);
            var hQZ = _v();
            _(cPZ, hQZ);
            if (_oz(z, 3, e, s, gg)) {
                hQZ.wxVkey = 1;
                var cSZ = _n('v');
                _rz(z, cSZ, 'class', 4, e, s, gg);
                var oTZ = _mz(z, 'v', ['bindtap', 5, 'class', 1, 'data-type', 2], [], e, s, gg);
                var lUZ = _n('m');
                _rz(z, lUZ, 'select', 8, e, s, gg);
                _(oTZ, lUZ);
                _(cSZ, oTZ);
                var aVZ = _mz(z, 'v', ['bindtap', 9, 'class', 1, 'data-type', 2], [], e, s, gg);
                var tWZ = _n('m');
                _rz(z, tWZ, 'select', 12, e, s, gg);
                _(aVZ, tWZ);
                _(cSZ, aVZ);
                _(hQZ, cSZ);
            }
            var eXZ = _n('v');
            _rz(z, eXZ, 'class', 13, e, s, gg);
            var bYZ = _v();
            _(eXZ, bYZ);
            if (_oz(z, 14, e, s, gg)) {
                bYZ.wxVkey = 1;
            }
            var oZZ = _n('v');
            _rz(z, oZZ, 'class', 15, e, s, gg);
            var x1Z = _n('v');
            _rz(z, x1Z, 'class', 16, e, s, gg);
            var o2Z = _v();
            _(x1Z, o2Z);
            if (_oz(z, 17, e, s, gg)) {
                o2Z.wxVkey = 1;
            } else {
                o2Z.wxVkey = 2;
                var f3Z = _mz(z, 'cb', ['bind:change', 18, 'value', 1], [], e, s, gg);
                _(o2Z, f3Z);
            }
            o2Z.wxXCkey = 1;
            o2Z.wxXCkey = 3;
            _(oZZ, x1Z);
            var c4Z = _n('v');
            _rz(z, c4Z, 'class', 20, e, s, gg);
            var h5Z = _v();
            _(c4Z, h5Z);
            if (_oz(z, 21, e, s, gg)) {
                h5Z.wxVkey = 1;
            } else {
                h5Z.wxVkey = 2;
                var o6Z = _mz(z, 'cb', ['bind:change', 22, 'value', 1], [], e, s, gg);
                _(h5Z, o6Z);
            }
            h5Z.wxXCkey = 1;
            h5Z.wxXCkey = 3;
            _(oZZ, c4Z);
            _(eXZ, oZZ);
            var c7Z = _n('v');
            _rz(z, c7Z, 'class', 24, e, s, gg);
            var o8Z = _v();
            _(c7Z, o8Z);
            if (_oz(z, 25, e, s, gg)) {
                o8Z.wxVkey = 1;
                var a0Z = _mz(z, 'v', ['bindtap', 26, 'class', 1, 'data-type', 2], [], e, s, gg);
                var tA1 = _n('m');
                _rz(z, tA1, 'select', 29, e, s, gg);
                _(a0Z, tA1);
                _(o8Z, a0Z);
            }
            var l9Z = _v();
            _(c7Z, l9Z);
            if (_oz(z, 30, e, s, gg)) {
                l9Z.wxVkey = 1;
                var eB1 = _mz(z, 'v', ['data-type', -1, 'bindtap', 31, 'class', 1], [], e, s, gg);
                var bC1 = _n('m');
                _rz(z, bC1, 'select', 33, e, s, gg);
                _(eB1, bC1);
                _(l9Z, eB1);
            }
            o8Z.wxXCkey = 1;
            o8Z.wxXCkey = 3;
            l9Z.wxXCkey = 1;
            l9Z.wxXCkey = 3;
            _(eXZ, c7Z);
            var oD1 = _n('v');
            _rz(z, oD1, 'class', 34, e, s, gg);
            var oF1 = _v();
            _(oD1, oF1);
            var fG1 = function (hI1, cH1, oJ1, gg) {
                var oL1 = _n('v');
                _rz(z, oL1, 'class', 37, hI1, cH1, gg);
                var aN1 = _mz(
                    z,
                    'f3',
                    [
                        'focus',
                        -1,
                        'bindblur',
                        38,
                        'bindinput',
                        1,
                        'data-index',
                        2,
                        'initValue',
                        3,
                        'inputType',
                        4,
                        'inputareaClass',
                        5,
                        'placeholder',
                        6,
                        'placeholderStyle',
                        7,
                        'switchType',
                        8,
                        'type',
                        9
                    ],
                    [],
                    hI1,
                    cH1,
                    gg
                );
                _(oL1, aN1);
                var tO1 = _n('v');
                _rz(z, tO1, 'class', 48, hI1, cH1, gg);
                var eP1 = _v();
                _(tO1, eP1);
                if (_oz(z, 49, hI1, cH1, gg)) {
                    eP1.wxVkey = 1;
                    var bQ1 = _mz(
                        z,
                        'f3',
                        [
                            'focus',
                            -1,
                            'bindblur',
                            50,
                            'bindinput',
                            1,
                            'data-index',
                            2,
                            'initValue',
                            3,
                            'inputType',
                            4,
                            'inputareaClass',
                            5,
                            'placeholder',
                            6,
                            'placeholderStyle',
                            7,
                            'switchType',
                            8,
                            'type',
                            9
                        ],
                        [],
                        hI1,
                        cH1,
                        gg
                    );
                    _(eP1, bQ1);
                } else {
                    eP1.wxVkey = 2;
                    var oR1 = _mz(
                        z,
                        'f3',
                        [
                            'focus',
                            -1,
                            'bindblur',
                            60,
                            'bindinput',
                            1,
                            'data-index',
                            2,
                            'initValue',
                            3,
                            'inputType',
                            4,
                            'inputareaClass',
                            5,
                            'placeholder',
                            6,
                            'placeholderStyle',
                            7,
                            'switchType',
                            8,
                            'type',
                            9
                        ],
                        [],
                        hI1,
                        cH1,
                        gg
                    );
                    _(eP1, oR1);
                }
                eP1.wxXCkey = 1;
                eP1.wxXCkey = 3;
                eP1.wxXCkey = 3;
                _(oL1, tO1);
                var lM1 = _v();
                _(oL1, lM1);
                if (_oz(z, 70, hI1, cH1, gg)) {
                    lM1.wxVkey = 1;
                }
                lM1.wxXCkey = 1;
                _(oJ1, oL1);
                return oJ1;
            };
            oF1.wxXCkey = 4;
            _2z(z, 35, fG1, e, s, gg, oF1, 'item', 'index', 'index');
            var xE1 = _v();
            _(oD1, xE1);
            if (_oz(z, 71, e, s, gg)) {
                xE1.wxVkey = 1;
            }
            xE1.wxXCkey = 1;
            _(eXZ, oD1);
            var xS1 = _mz(
                z,
                'f3',
                [
                    'focus',
                    -1,
                    'bindblur',
                    72,
                    'bindinput',
                    1,
                    'cursorSpacing',
                    2,
                    'initValue',
                    3,
                    'inputType',
                    4,
                    'inputareaClass',
                    5,
                    'placeholder',
                    6,
                    'placeholderStyle',
                    7,
                    'switchType',
                    8
                ],
                [],
                e,
                s,
                gg
            );
            _(eXZ, xS1);
            var oT1 = _mz(
                z,
                'f3',
                [
                    'focus',
                    -1,
                    'bindblur',
                    81,
                    'bindinput',
                    1,
                    'cursorSpacing',
                    2,
                    'data-maxlength',
                    3,
                    'data-path',
                    4,
                    'initValue',
                    5,
                    'inputType',
                    6,
                    'inputareaClass',
                    7,
                    'placeholder',
                    8,
                    'placeholderStyle',
                    9,
                    'switchType',
                    10
                ],
                [],
                e,
                s,
                gg
            );
            _(eXZ, oT1);
            var fU1 = _mz(z, 'cr', ['anti', -1, 'antiOptions', 92, 'bind:deleteGallery', 1, 'bind:onImgChange', 2, 'data', 3, 'itemHeight', 4, 'itemWidth', 5], [], e, s, gg);
            _(eXZ, fU1);
            bYZ.wxXCkey = 1;
            _(cPZ, eXZ);
            var oRZ = _v();
            _(cPZ, oRZ);
            if (_oz(z, 98, e, s, gg)) {
                oRZ.wxVkey = 1;
            }
            var cV1 = _n('t');
            _(cPZ, cV1);
            var hW1 = _n('t');
            _(cPZ, hW1);
            hQZ.wxXCkey = 1;
            hQZ.wxXCkey = 3;
            oRZ.wxXCkey = 1;
            _(oLZ, cPZ);
            var xMZ = _v();
            _(oLZ, xMZ);
            if (_oz(z, 99, e, s, gg)) {
                xMZ.wxVkey = 1;
                var oX1 = _mz(z, 'od', ['bind:close', 100, 'bind:handleSetLhb', 1, 'isGroupLhb', 2], [], e, s, gg);
                _(xMZ, oX1);
            }
            var cY1 = _n('an');
            _rz(z, cY1, 'id', 103, e, s, gg);
            _(oLZ, cY1);
            var oNZ = _v();
            _(oLZ, oNZ);
            if (_oz(z, 104, e, s, gg)) {
                oNZ.wxVkey = 1;
                var oZ1 = _mz(z, 'i', ['customWXContentSlot', -1, 'overDialog', -1, 'bindconfirm', 105, 'confirmText', 1, 'contentClass', 2, 'title', 3], [], e, s, gg);
                _(oNZ, oZ1);
            }
            xMZ.wxXCkey = 1;
            xMZ.wxXCkey = 3;
            oNZ.wxXCkey = 1;
            oNZ.wxXCkey = 3;
            _(r, oLZ);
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
                g = '$gwx19_XC_23';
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
    $gwx19_XC_23();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/$/cp.wxml'] = [$gwx19_XC_23, './packageHelpSell/$/cp.wxml'];
} else {
    __wxAppCode__['packageHelpSell/$/cp.wxml'] = $gwx19_XC_23('./packageHelpSell/$/cp.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxml'] = [$gwx19_XC_23, './packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxml'] = $gwx19_XC_23('./packageHelpSell/pages/setHelpSellReward/setHelpSellReward.wxml');
}
__wxRoute = 'packageHelpSell/$/cp';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/$/cp.js';
define(
    'packageHelpSell/$/cp.js',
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

        var e = require('../../@babel/runtime/a');
        var t = require('../../c');
        var a = 'year';
        var r = 'month';
        var i = 'date';
        var h = 'hour';
        var s = 'minute';
        var n = 'dateTime';
        var d = 'date';
        (0, t.p)({
            p: {
                value: [
                    0,
                    '',
                    function (e) {
                        this.init(e);
                    }
                ],
                startTime: [
                    0,
                    '',
                    function () {
                        this.init(this.value);
                    }
                ],
                endTime: [
                    0,
                    '',
                    function () {
                        this.init(this.value);
                    }
                ],
                pickerMode: [0, d],
                customStartTime: [0, '']
            },
            d: {
                startYear: (0, t.cX)().year,
                endYear: (0, t.cX)().year + 50,
                selectYear: null,
                selectMonth: null,
                selectDate: null,
                selectHour: null,
                selectMinute: null,
                dateTimeArray: [],
                dateTimeArrayIndex: [0, 0, 0, 0, 0],
                dateTimeText: '',
                startTimeObj: {
                    year: 2019,
                    month: 10,
                    date: 1,
                    hour: 0,
                    minute: 0
                },
                endTimeObj: {}
            },
            lifetimes: {
                attached() {
                    this.init(this.value);
                }
            },
            m: {
                init(e) {
                    var { customStartTime: t, startTimeObj: a } = this;
                    if (t) {
                        var r = this.oV(t);
                        this.s({
                            startTimeObj: Object.assign(a, r)
                        });
                    }
                    var i = this.oV(e);
                    var { dateTimeArray: h, dateTimeArrayIndex: s } = this.oT(e);
                    this.s({
                        dateTimeArray: h,
                        dateTimeArrayIndex: s,
                        dateTimeText: this.dateTimeText(h, s),
                        selectYear: i.year,
                        selectMonth: i.month,
                        selectDate: i.date,
                        selectHour: i.hour,
                        selectMinute: i.minute
                    });
                },
                ae0(e) {
                    var { dateTimeArray: a, pickerMode: r } = this;
                    var i = (0, t.g)(e, 'value');
                    var h = this.displayText({
                        pickerMode: r,
                        dateTimeArray: a,
                        dateTimeArrayIndex: i
                    });
                    this.s({
                        dateTimeArrayIndex: (0, t.g)(e, 'value'),
                        value: h
                    });
                    this.t('change', {
                        value: h
                    });
                },
                oK(e) {
                    var { dateTimeArray: s } = this;
                    var n = (0, t.g)(e, 'column');
                    var d = (0, t.g)(e, 'value');
                    var m = s[n][d];
                    var o = this.oN(m, false);
                    var u = {};
                    if (n === this.ae6(a)) {
                        u = this.oW(o, a);
                        this.setMonth({
                            dateTimeArray: s,
                            curTimeObj: u
                        });
                    } else {
                        if (n === this.ae6(r)) {
                            (u = this.oW(o, r)),
                                this.setMonth({
                                    dateTimeArray: s,
                                    curTimeObj: u
                                });
                        } else {
                            n === this.ae6(i)
                                ? ((u = this.oW(o, i)),
                                  this.ae7({
                                      dateTimeArray: s,
                                      curTimeObj: u
                                  }))
                                : n === this.ae6(h) &&
                                  ((u = this.oW(o, h)),
                                  this.ae7({
                                      dateTimeArray: s,
                                      curTimeObj: u
                                  }));
                        }
                    }
                    this.s({
                        selectYear: u.year,
                        selectMonth: u.month,
                        selectDate: u.date,
                        selectHour: u.hour,
                        selectMinute: u.minute,
                        dateTimeArray: s
                    });
                },
                oL(e, t, a, r) {
                    if (void 0 === a) {
                        a = '';
                    }
                    if (void 0 === r) {
                        r = true;
                    }
                    for (var i = t || 0, h = [], s = e || 0; s <= i; s++) {
                        a ? (r ? h.push('' + (s < 10 ? '0' + s : s) + a) : h.push('' + s + a)) : r ? h.push('' + (s < 10 ? '0' + s : s)) : h.push('' + s);
                    }
                    return h;
                },
                ae1(e, t) {
                    return this.pickerMode === d
                        ? {
                              year: this.oN(e[0][t[0]]),
                              month: this.oN(e[1][t[1]]),
                              date: this.oN(e[2][t[2]])
                          }
                        : {
                              year: this.oN(e[0][t[0]]),
                              month: this.oN(e[1][t[1]]),
                              date: this.oN(e[2][t[2]]),
                              hour: this.oN(e[3][t[3]]),
                              minute: this.oN(e[4][t[4]])
                          };
                },
                oN(e, t) {
                    if (void 0 === e) {
                        e = '';
                    }
                    if (void 0 === t) {
                        t = true;
                    }
                    var a = /[0-9]+/g;
                    return t ? e.match(a) : Number(e.match(a));
                },
                oO: (e, a) => (0, t.cY)(e, a - 1),
                ae2(e) {
                    var a = e.month > 0 ? e.month - 1 : 0;
                    return (0, t.dA)(e.year || 2000, a, e.date || 1, e.hour || 0, e.minute || 0);
                },
                ae3(e) {
                    var { startTimeObj: t, endTimeObj: a } = this;
                    return {
                        starRange:
                            t &&
                            t.month &&
                            this.ae2({
                                year: e.year
                            }) < this.ae2(t)
                                ? t.month
                                : 1,
                        endRange:
                            a &&
                            a.month &&
                            this.ae2(a) <
                                this.ae2({
                                    year: e.year
                                })
                                ? a.month
                                : 12
                    };
                },
                ae4(e) {
                    var { startTimeObj: t, endTimeObj: a } = this;
                    var r = this.oO(e.year, e.month);
                    return {
                        starRange:
                            t &&
                            t.date &&
                            this.ae2({
                                year: e.year,
                                month: e.month
                            }) < this.ae2(t)
                                ? t.date
                                : 1,
                        endRange:
                            a &&
                            a.month &&
                            this.ae2(a) <
                                this.ae2({
                                    year: e.year,
                                    month: e.month
                                })
                                ? a.month
                                : r
                    };
                },
                oR(e) {
                    var { startTimeObj: t, endTimeObj: a } = this;
                    return {
                        starRange:
                            t &&
                            t.hour &&
                            this.ae2({
                                year: e.year,
                                month: e.month,
                                date: e.month
                            }) < this.ae2(t)
                                ? t.hour
                                : 0,
                        endRange:
                            a &&
                            a.hour &&
                            this.ae2(a) <
                                this.ae2({
                                    year: e.year,
                                    month: e.month,
                                    date: e.date
                                })
                                ? a.hour
                                : 23
                    };
                },
                oS(e) {
                    var { startTimeObj: t, endTimeObj: a } = this;
                    return {
                        starRange:
                            t &&
                            t.minute &&
                            this.ae2({
                                year: e.year,
                                month: e.month,
                                date: e.month,
                                hour: e.hour
                            }) < this.ae2(t)
                                ? t.minute
                                : 0,
                        endRange:
                            a &&
                            a.minute &&
                            this.ae2(a) <
                                this.ae2({
                                    year: e.year,
                                    month: e.month,
                                    date: e.month,
                                    hour: e.hour
                                })
                                ? a.minute
                                : 59
                    };
                },
                oT(e) {
                    var { pickerMode: t } = this;
                    var a = [];
                    var r = [];
                    var i = this.oV(e);
                    this.ae9({
                        dateTimeArray: a,
                        dateTimeArrayIndex: r,
                        curTimeObj: i
                    });
                    this.ae_({
                        dateTimeArray: a,
                        dateTimeArrayIndex: r,
                        curTimeObj: i
                    });
                    this.afa({
                        dateTimeArray: a,
                        dateTimeArrayIndex: r,
                        curTimeObj: i
                    });
                    t === d ||
                        (this.afb({
                            dateTimeArray: a,
                            dateTimeArrayIndex: r,
                            curTimeObj: i
                        }),
                        this.afc({
                            dateTimeArray: a,
                            dateTimeArrayIndex: r,
                            curTimeObj: i
                        }));
                    return {
                        dateTimeArray: a,
                        dateTimeArrayIndex: r
                    };
                },
                _ae5(e) {
                    var a = (0, t.cX)(e || new Date());
                    return {
                        year: a.year,
                        month: a.month + 1,
                        date: a.date,
                        hour: a.hours,
                        minute: a.minutes,
                        second: a.seconds,
                        millisecond: a.milliseconds
                    };
                },
                oV(e) {
                    var a = this._ae5();
                    if (!e) {
                        return a;
                    }
                    try {
                        return this._ae5((0, t.bW)(e));
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                        return a;
                    }
                },
                oW(e, t) {
                    var a = {
                        year: this.selectYear,
                        month: this.selectMonth,
                        date: this.selectDate,
                        hour: this.selectHour,
                        minute: this.selectMinute
                    };
                    a[t] = e;
                    return a;
                },
                displayText(e) {
                    var { pickerMode: t, dateTimeArray: a, dateTimeArrayIndex: r } = e;
                    var { year: i, month: h, date: s, hour: m, minute: o } = this.ae1(a, r);
                    var u = '';
                    t === d ? (u = i + '-' + h + '-' + s) : t === n && (u = i + '-' + h + '-' + s + ' ' + m + ':' + o);
                    return u;
                },
                ae6(t, m) {
                    var o = {};
                    (m = m || this.pickerMode || n) === d ? (o = e(e(e({}, a, 0), r, 1), i, 2)) : m === n && (o = e(e(e(e(e({}, a, 0), r, 1), i, 2), h, 3), s, 4));
                    return o[t];
                },
                setMonth(e) {
                    var { dateTimeArray: t, curTimeObj: a } = e;
                    var { starRange: i, endRange: h } = this.ae3(a);
                    t[this.ae6(r)] = this.oL(i, h, '月');
                    this.setDate({
                        dateTimeArray: t,
                        curTimeObj: a
                    });
                },
                setDate(e) {
                    var { dateTimeArray: t, curTimeObj: a } = e;
                    var { starRange: r, endRange: h } = this.ae4(a);
                    t[this.ae6(i)] = this.oL(r, h, '日');
                    this.ae7({
                        dateTimeArray: t,
                        curTimeObj: a
                    });
                },
                ae7(e) {
                    var { dateTimeArray: t, curTimeObj: a } = e;
                    var { starRange: r, endRange: i } = this.oR(a);
                    t[this.ae6(h)] = this.oL(r, i, '时');
                    this.ae8({
                        dateTimeArray: t,
                        curTimeObj: a
                    });
                },
                ae8(e) {
                    var { dateTimeArray: t, curTimeObj: a } = e;
                    var { starRange: r, endRange: i } = this.oS(a);
                    var h = 0 === i ? 0 : i || 59;
                    t[this.ae6(s)] = this.oL(r || 0, h, '分');
                },
                dateTimeText(e, t) {
                    var { year: a, month: r, date: i, hour: h, minute: s } = this.ae1(e, t);
                    return this.pickerMode === d ? a + '-' + r + '-' + i : a + '-' + r + '-' + i + ' ' + h + ':' + s;
                },
                ae9(e) {
                    var { dateTimeArray: t, dateTimeArrayIndex: r, curTimeObj: i } = e;
                    var { endYear: h, startTimeObj: s, endTimeObj: n } = this;
                    var d = this.ae6(a);
                    t[d] = this.oL(s.year || 2000, n.year || h, '年');
                    r[d] = t[d].indexOf(i.year + '年');
                },
                ae_(e) {
                    var { dateTimeArray: t, dateTimeArrayIndex: a, curTimeObj: i } = e;
                    var h = this.ae3(i);
                    var s = this.ae6(r);
                    t[s] = this.oL(h.starRange, h.endRange, '月');
                    a[s] = t[s].indexOf((i.month < 10 ? '0' + i.month : i.month) + '月');
                },
                afa(e) {
                    var { dateTimeArray: t, dateTimeArrayIndex: a, curTimeObj: r } = e;
                    var h = this.ae4(r);
                    t[this.ae6(i)] = this.oL(h.starRange, h.endRange, '日');
                    a[2] = t[2].indexOf((r.date < 10 ? '0' + r.date : r.date) + '日');
                },
                afb(e) {
                    var { dateTimeArray: t, dateTimeArrayIndex: a, curTimeObj: r } = e;
                    var s = this.oR(r, i);
                    var n = this.ae6(h);
                    t[n] = this.oL(s.starRange, s.endRange, '时');
                    a[n] = t[n].indexOf((r.hour < 10 ? '0' + r.hour : r.hour) + '时');
                },
                afc(e) {
                    var { dateTimeArray: t, dateTimeArrayIndex: a, curTimeObj: r } = e;
                    var i = this.oS(r, h);
                    var n = this.ae6(s);
                    t[n] = this.oL(i.starRange || 0, i.endRange || 59, '分');
                    a[n] = t[n].indexOf((r.minute < 10 ? '0' + r.minute : r.minute) + '分');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/$/cp.js'
    }
);
require('./packageHelpSell/$/cp.js');
__wxRoute = 'packageHelpSell/pages/setHelpSellReward/setHelpSellReward';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/setHelpSellReward/setHelpSellReward.js';
define(
    'packageHelpSell/pages/setHelpSellReward/setHelpSellReward.js',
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
        var a = require('../../../c');
        var r = require('../../$/a5');
        var i = require('../../$/ld');
        var d = require('../../c');
        var n = {
            ladderAmount: '',
            ladderAward: '',
            rewardAmount: ''
        };
        var o = {
            ALL: 'all',
            SINGLE: 'single'
        };
        class s extends a.B {
            constructor() {
                super({
                    requestConfig: {
                        url: '/api/ktt_group/activity_feeds/query_may_set_group_award_feeds',
                        auth: false,
                        $e: true,
                        $c: true,
                        $s: true
                    },
                    pageSize: 5,
                    key: 'activityNo',
                    name: 'GroupAwardFeeds'
                });
            }
            formatList(t) {
                return t.activityList.map((t) => (0, a.fX)(t));
            }
            filterList(t) {
                return super.filterList(t).filter((t) => !t.dragonTigerSn);
            }
        }
        (0, r.p)({
            pageProperties: d.bI,
            mixins: [a.gZ, a.hm, a.gm],
            awardActId: '',
            collectionActivityNo: '',
            hasNavPage: false,
            cloudLhbData: {},
            data: {
                showLhbPanel: false,
                startTimeStr: '',
                startTimeStamp: 0,
                endTimeStamp: 0,
                endTimeStr: '',
                ownerWxAccount: '',
                remark: '',
                rewardList: [e({}, n)],
                status: null,
                MAX_SIZE: 30,
                freqShowStore: {
                    showLhbModal: false
                },
                REWARD_STATUS: d.R,
                prohibitActNoList: [],
                showTimeModal: false,
                isGroupLhb: false,
                lhbType: o.ALL,
                LHB_TYPE: o,
                isAmountReward: false,
                groupTitle: '',
                isModify: false,
                canChooseActivity: false,
                antiOptions: {
                    routeType: a.R.BATCH_CONTENT_CHECK,
                    type: a.c.KTT_HELP_SELL_CYCLE_QR_CODE_CHECK
                },
                editInfo: {
                    url: ''
                }
            },
            onLoad: (0, a._)(function () {
                var that = this;
                var { award_act_id: e, collection_activity_no: r, is_group_lhb: i, group_title: d } = that.$query;
                that.awardActId = e;
                that.collectionActivityNo = r;
                that.setData({
                    isGroupLhb: !!i,
                    groupTitle: d,
                    isModify: !!e,
                    canChooseActivity: !r && !d,
                    lhbType: i ? o.SINGLE : o.ALL
                });
                return (function () {
                    if (!e) {
                        return (0, a.f)(that.getCloudLhbInfo(), function () {
                            if (!(Object.keys(that.cloudLhbData).length > 0)) {
                                return (0, a.f)(that.checkFrequencyShow('showLhbModal'), function () {
                                    if (that.freqShowStore.showLhbModal) {
                                        that.setData({
                                            showLhbPanel: true
                                        });
                                        that.hideFrequencyShow('showLhbModal');
                                    }
                                });
                            }
                        });
                    }
                    i ? that.loadGroupRewardAct() : that.loadRewardAct();
                })();
            }),
            handleImgChange(t) {
                var { url: e } = (0, a.g)(t);
                this.setData({
                    'editInfo.url': e
                });
            },
            handleClearQrCode() {
                this.setData({
                    'editInfo.url': ''
                });
            },
            handleChangeActivity() {
                var t;
                var e;
                var r;
                null === (t = this.$currentPage) ||
                    void 0 === t ||
                    t.$eventChannel.emitPromise(263, {
                        activityNoList: this.collectionActivityNo ? [this.collectionActivityNo] : [],
                        ListModel: s,
                        showOneOnlyHint: true
                    });
                null === (e = this.$currentPage) || void 0 === e || e.$eventChannel.cancel(264);
                null === (r = this.$currentPage) ||
                    void 0 === r ||
                    r.$eventChannel.once(264, (t) => {
                        var { activityList: e = [] } = t;
                        this.collectionActivityNo = e[0].activityNo;
                        this.setData({
                            groupTitle: e[0].activityTitle
                        });
                    });
                (0, a.O)({
                    url: a.L.crmSelectActivity
                });
            },
            handleChangeType(t) {
                var { type: e } = (0, a.g)(t);
                if (e !== this.lhbType) {
                    this.setData({
                        lhbType: e,
                        isAmountReward: false
                    });
                }
            },
            loadRewardAct: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, d.ac),
                                {},
                                {
                                    data: {
                                        award_act_id: that.awardActId
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (r) {
                        if (r && r.result) {
                            var { awardActivityVolist: i } = r.result;
                            var {
                                startTime: n,
                                endTime: o,
                                ruleList: s,
                                ownerWxAccount: l,
                                status: h,
                                prohibitActivityNoList: c = [],
                                remark: u = '',
                                qrCode: m = '',
                                rewardType: w
                            } = i[0] || {};
                            var A = w === d.ad.CASH;
                            var p = (s || []).map((t) => {
                                var r = A ? a.N.price(t.ladderAward, 100) : t.ladderAward;
                                return e(
                                    e({}, t),
                                    {},
                                    {
                                        ladderAmount: a.N.price(t.ladderAmount, 100),
                                        ladderAward: r,
                                        rewardAmount: r
                                    }
                                );
                            });
                            that.setData({
                                rewardList: p,
                                startTimeStr: a.N.formatTime(n, 'YYYY/MM/dd'),
                                endTimeStr: a.N.formatTime(o, 'YYYY/MM/dd'),
                                ownerWxAccount: l,
                                startTimeStamp: n,
                                endTimeStamp: o,
                                status: h,
                                remark: u,
                                prohibitActNoList: c,
                                isAmountReward: A,
                                editInfo: {
                                    url: m || ''
                                }
                            });
                        }
                    }
                );
            }),
            loadGroupRewardAct: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, d.ae),
                                {},
                                {
                                    data: {
                                        dragon_tiger_sn: that.awardActId
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (e) {
                        if (e && e.result) {
                            var { startTime: r, endTime: i, status: n, ownerWxAccount: o, activityTitle: s, missions: l = [], remark: h = '', qrCode: c } = e.result;
                            var u = false;
                            var m = l.map((t) => {
                                var { targetGmv: e, rewardAmount: r, rewardDesc: i = '', rewardType: n } = t;
                                u = n === d.ad.CASH;
                                return {
                                    ladderAmount: a.N.price(e, 100),
                                    ladderAward: u ? '' : i,
                                    rewardAmount: u ? a.N.price(r, 100) : ''
                                };
                            });
                            var { startTimeStamp: w } = that.formatStartDate(r);
                            var { endTimeStamp: A } = that.formatEndDate(i);
                            that.setData({
                                rewardList: m,
                                startTimeStr: r,
                                endTimeStr: i,
                                ownerWxAccount: o,
                                startTimeStamp: w,
                                endTimeStamp: A,
                                status: n,
                                activityTitle: s,
                                isAmountReward: u,
                                remark: h,
                                editInfo: {
                                    url: c || ''
                                }
                            });
                        }
                    }
                );
            }),
            changeWxValue(t) {
                var { value: e } = (0, a.g)(t);
                this.setData({
                    ownerWxAccount: e
                });
            },
            handleAdd() {
                var { rewardList: t } = this;
                if (!(t.length > 30)) {
                    var a = t.concat(e({}, n));
                    this.setData({
                        rewardList: a
                    });
                }
            },
            handleDelete(t) {
                var { index: e } = (0, a.g)(t);
                var { rewardList: r } = this;
                r.length <= 1 ||
                    (r.splice(e, 1),
                    this.setData({
                        rewardList: r
                    }));
            },
            changeStartTime(t) {
                var { value: e } = (0, a.g)(t);
                this.setData(this.formatStartDate(e));
            },
            changeEndTime(t) {
                var { value: e } = (0, a.g)(t);
                this.setData(this.formatEndDate(e));
            },
            formatStartDate(t) {
                var e = {};
                var { endTimeStamp: r } = this;
                var i = (0, a.fE)((0, a.bW)(t));
                if (r && i > r) {
                    e.endTimeStamp = (0, a.gD)((0, a.bW)(t));
                    e.endTimeStr = a.N.time(e.endTimeStamp / 1000, 'YYYY-MM-dd');
                }
                e.startTimeStamp = i;
                e.startTimeStr = a.N.time(i / 1000, 'YYYY-MM-dd');
                return e;
            },
            formatEndDate(t) {
                var e = {};
                var r = (0, a.gD)((0, a.bW)(t));
                if (r < this.startTimeStamp) {
                    e.startTimeStamp = (0, a.fE)((0, a.bW)(t));
                    e.startTimeStr = a.N.time(e.startTimeStamp / 1000, 'YYYY-MM-dd');
                }
                e.endTimeStr = a.N.time(r / 1000, 'YYYY-MM-dd');
                e.endTimeStamp = r;
                return e;
            },
            handleAmount(e) {
                var { value: r, index: i } = (0, a.g)(e);
                this.setData(t({}, 'rewardList[' + i + '].ladderAmount', r));
            },
            handleAmountBlur(e) {
                var { value: r, index: i } = (0, a.g)(e);
                var d = new a.bN();
                d.add('shouldBePrice', r, '请输入正确的金额');
                var n = d.validate();
                if (n) {
                    this.$showToast({
                        title: n,
                        icon: 'none'
                    });
                } else {
                    var { rewardList: o } = this;
                    (o || []).some((t, e) => r === t.ladderAmount && e !== i)
                        ? this.$showToast({
                              title: '不能设置相同的帮卖金额',
                              icon: 'none'
                          })
                        : this.setData(t({}, 'rewardList[' + i + '].ladderAmount', r));
                }
            },
            handleReward(e) {
                var { value: r, index: i } = (0, a.g)(e);
                this.isAmountReward ? this.setData(t({}, 'rewardList[' + i + '].rewardAmount', r)) : this.setData(t({}, 'rewardList[' + i + '].ladderAward', r));
            },
            handleRewardBlur(e) {
                var { value: r, index: i } = (0, a.g)(e);
                this.isAmountReward
                    ? this.setData(t({}, 'rewardList[' + i + '].rewardAmount', r))
                    : (r.length > 50 &&
                          this.$showToast({
                              title: '奖品名称不能大于50个字',
                              icon: 'none'
                          }),
                      this.setData(t({}, 'rewardList[' + i + '].ladderAward', r)));
            },
            handleNext() {
                var { startTimeStamp: t, endTimeStamp: e, ownerWxAccount: r, rewardList: i, isAmountReward: d, lhbType: n } = this;
                var s = new Date().getTime();
                var l = new a.bN();
                l.add('required', t, '请选择开始时间');
                l.add('required', e, '请选择结束时间');
                l.add('minValue', e, s, '结束时间不能早于今天');
                l.add('minValue', e - t, 259199000, '统计时间范围不能小于3天');
                l.add('maxValue', e - t, 7948800000, '统计时间范围不能超过92天');
                (i || []).forEach((t, e) => {
                    var { ladderAmount: a, ladderAward: r, rewardAmount: n } = t;
                    var o = i[e - 1] || {};
                    l.add('shouldBePrice', a, '第' + (e + 1) + '个阶梯奖励帮卖金额不正确');
                    l.add('moreThan', a, parseFloat(o.ladderAmount) || 0, '请按阶梯顺序设置帮卖金额');
                    d
                        ? (l.add('required', n, '请设置第' + (e + 1) + '个阶梯奖励金额'),
                          l.add('shouldBePrice', n, '第' + (e + 1) + '个阶梯奖励金额不正确'),
                          l.add('moreThan', n, parseFloat(o.rewardAmount) || 0, '请按阶梯顺序设置奖励金额'))
                        : (l.add('required', r, '请设置第' + (e + 1) + '个阶梯奖励奖品名称'), l.add('maxValue', r.length, '第' + (e + 1) + '个阶梯奖励奖品名称超过50个字'));
                });
                l.add('required', r, '请输入领奖微信');
                var h = l.validate();
                h
                    ? this.$showToast({
                          title: h,
                          icon: 'none'
                      })
                    : (n === o.SINGLE ? this.createOrModifyGroupLhb() : this.createOrModifyLhb(), this.awardActId || this.setCloudLhbInfo());
            },
            createOrModifyGroupLhb: (0, a._)(function () {
                var t;
                var that = this;
                var { editInfo: i, startTimeStamp: n, endTimeStamp: o, ownerWxAccount: s, rewardList: l, isAmountReward: h, remark: c, canChooseActivity: u } = that;
                var m = l.map((t) => {
                    var { ladderAmount: e, ladderAward: a, rewardAmount: r } = t;
                    return {
                        target_gmv: Math.round(100 * parseFloat(e)),
                        reward_desc: h ? '' : a,
                        reward_amount: h ? Math.round(100 * parseFloat(r)) : null
                    };
                });
                var w = {};
                that.awardActId
                    ? ((t = d.bJ), (w.dragon_tiger_sn = that.awardActId), (w.updated_ladder_missions = m))
                    : ((t = d.bK), (w.activity_no = that.collectionActivityNo), (w.ladder_missions = m));
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, t),
                                {},
                                {
                                    data: e(
                                        {
                                            remark: c,
                                            start_time: Math.floor(n / 1000),
                                            end_time: Math.floor(o / 1000),
                                            owner_wx_account: s,
                                            reward_type: h ? d.ad.CASH : d.ad.CUSTOM,
                                            qr_code: i.url || ''
                                        },
                                        w
                                    )
                                }
                            )
                        )
                        .catch(a.e),
                    function (t) {
                        var e = (0, a.k)(t, 'success');
                        var i = (0, a.k)(t, 'result.dragonTigerSn');
                        if (e) {
                            that.awardActId ||
                                that.$eventChannel.emit(318, {
                                    dragonTigerSn: i
                                });
                            u
                                ? (0, a.dz)({
                                      url: a.L.helpSellRewardDetail,
                                      params: {
                                          award_act_id: i,
                                          is_group_lhb: 1
                                      }
                                  })
                                : (0, a.dy)();
                        }
                    }
                );
            }),
            createOrModifyLhb: (0, a._)(function () {
                var that = this;
                var { isAmountReward: r, editInfo: i, startTimeStamp: n, endTimeStamp: o, ownerWxAccount: s, rewardList: l, prohibitActNoList: h, remark: c } = that;
                var u = l.map((t, e) => {
                    var { ladderAmount: a, ladderAward: i, rewardAmount: d } = t;
                    return {
                        index: e + 1,
                        ladder_amount: Math.round(100 * parseFloat(a)),
                        ladder_award: r ? '' : i,
                        ladder_award_amount: r ? Math.round(100 * parseFloat(d)) : null
                    };
                });
                var m = d.bL;
                var w = {};
                if (that.awardActId) {
                    m = d.ag;
                    w.award_act_id = that.awardActId;
                    w.op = 1;
                }
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, m),
                                {},
                                {
                                    data: e(
                                        {
                                            help_sell_award_detail_list: u,
                                            owner_wx_account: s,
                                            start_time: n,
                                            end_time: o,
                                            remark: c,
                                            prohibit_act_no_list: h.filter((t) => t),
                                            reward_type: r ? d.ad.CASH : d.ad.CUSTOM,
                                            qr_code: i.url || ''
                                        },
                                        w
                                    )
                                }
                            )
                        )
                        .catch(a.e),
                    function (e) {
                        return (function () {
                            if (e && e.success) {
                                return (0, a.f)(
                                    (0, a.aj)({
                                        title: '设置成功',
                                        icon: 'none'
                                    }),
                                    function () {
                                        that.awardActId
                                            ? (0, a.dy)()
                                            : (0, a.dz)({
                                                  url: a.L.helpSellRewardDetail,
                                                  params: {
                                                      is_create_new: '1'
                                                  }
                                              });
                                    }
                                );
                            }
                        })();
                    }
                );
            }),
            handleShowIntr() {
                this.setData({
                    showLhbPanel: !this.showLhbPanel
                });
            },
            handleWxTips() {
                this.$showModal({
                    content: '帮卖团长达到奖励后加该微信领取对应奖励',
                    showCancel: false,
                    confirmText: '知道了'
                });
            },
            handleChangeTime() {
                this.$showToast({
                    title: '进行中的活动不允许修改时间',
                    icon: 'none'
                });
            },
            handleLookAll() {
                (0, i.n)({
                    url: a.L.helpSellRewardRecord
                });
            },
            handleChoose() {
                var { prohibitActNoList: t } = this;
                var e = !this.awardActId && !this.hasNavPage;
                this.hasNavPage = true;
                this.$eventChannel.cancel(248);
                this.$eventChannel.cancel(249);
                this.$eventChannel.once(248, (t) => {
                    var { selectList: e } = t;
                    this.setData({
                        prohibitActNoList: e
                    });
                });
                this.$eventChannel.emitPromise(249, {
                    selectList: t,
                    showLastModal: e
                });
                (0, a.O)({
                    url: a.L.chooseJoinActivity
                });
            },
            handleExplainTime() {
                this.setData({
                    showTimeModal: !this.showTimeModal
                });
            },
            changeRewardType(t) {
                var { type: e } = (0, a.g)(t);
                this.setData({
                    isAmountReward: e
                });
            },
            getCloudLhbInfo: (0, a._)(function () {
                var that = this;
                var { isGroupLhb: r } = that;
                return (0, a.f)(that.getCloudStorage(1008).catch(a.e), function (i) {
                    if (i) {
                        that.cloudLhbData = i;
                        var { nearType: d = o.ALL } = i;
                        var n = r ? o.SINGLE : d;
                        var s = (0, a.k)(i, n) || {};
                        var { operateTime: l } = s;
                        if (l) {
                            that.$showModal({
                                title: '是否自动填充上次设置？',
                                content: '您' + l + '设置过龙虎榜',
                                cancelText: '取消',
                                confirmText: '自动填充'
                            }).then((a) => {
                                var { confirm: r } = a;
                                if (r) {
                                    that.setData(
                                        e(
                                            e({}, s),
                                            {},
                                            {
                                                lhbType: n
                                            }
                                        )
                                    );
                                }
                            });
                        }
                    }
                });
            }),
            setCloudLhbInfo() {
                var { lhbType: e, editInfo: r, ownerWxAccount: i, rewardList: d, isAmountReward: n, remark: s, prohibitActNoList: l } = this;
                var h = {
                    editInfo: r,
                    ownerWxAccount: i,
                    rewardList: d,
                    isAmountReward: n,
                    remark: s,
                    operateTime: a.N.formatTime(Date.now() / 1000, 'MM-dd hh:mm').replace(/-/g, '/')
                };
                if (e === o.ALL) {
                    Object.assign(h, {
                        prohibitActNoList: l
                    });
                }
                this.setCloudStorage({
                    scene: 1008,
                    data: Object.assign({}, this.cloudLhbData, t(t({}, e, h), 'nearType', e))
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/setHelpSellReward/setHelpSellReward.js'
    }
);
require('./packageHelpSell/pages/setHelpSellReward/setHelpSellReward.js');
