$gwx6_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_16 || [];
        function gz$gwx6_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'by5']);
                Z([3, 'h']);
                Z([[7], [3, 'avatar']]);
                Z([3, 'g4']);
                Z([a, [[7], [3, 'nickName']]]);
                Z([3, 'by6']);
                Z([a, [[7], [3, 'title']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isPast']]
                ]);
                Z([[7], [3, 'needCountDown']]);
                Z([3, 'a5c']);
                Z([3, '距开播还有：']);
                Z([3, 'a5d a04']);
                Z([a, [[7], [3, 'hour']]]);
                Z([3, 'a5e']);
                Z([3, '时']);
                Z(z[11]);
                Z([a, [[7], [3, 'min']]]);
                Z(z[13]);
                Z([3, '分']);
                Z(z[11]);
                Z([a, [[7], [3, 'sec']]]);
                Z([3, 'a5f']);
                Z([3, '秒']);
                Z(z[9]);
                Z([3, '开播时间：']);
                Z([3, 'a5d']);
                Z([a, [[6], [[7], [3, 'dateArr']], [1, 0]]]);
                Z(z[13]);
                Z([3, '月']);
                Z(z[25]);
                Z([a, [[6], [[7], [3, 'dateArr']], [1, 1]]]);
                Z(z[13]);
                Z([3, '日']);
                Z(z[25]);
                Z([a, [[6], [[7], [3, 'dateArr']], [1, 2]]]);
                Z(z[21]);
                Z([3, ':']);
                Z(z[25]);
                Z([a, [[6], [[7], [3, 'dateArr']], [1, 3]]]);
                Z([[7], [3, 'isB']]);
                Z([[7], [3, 'isPast']]);
                Z([3, 'by7']);
                Z([3, '已过开播时间']);
                Z([[7], [3, 'canSubscribe']]);
                Z([3, 'by8']);
                Z([3, 'handleSubscribe']);
                Z([
                    a,
                    [3, 'aac '],
                    [
                        [2, '?:'],
                        [[7], [3, 'subscribeAccept']],
                        [1, 'by-'],
                        [1, '']
                    ]
                ]);
                Z([3, 'avv']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'subscribeAccept']],
                    [[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/fb66']]],
                    [[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/59c2']]]
                ]);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '?:'],
                        [[7], [3, 'subscribeAccept']],
                        [1, '已设置开播提醒'],
                        [1, '提醒我开播']
                    ],
                    [3, ' ']
                ]);
                Z([[6], [[7], [3, 'reserveRedPacketVo']], [3, 'eventNo']]);
                Z([3, 'handleRedPacketDetail']);
                Z([3, 'by9']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'reserveRedPacketVo']], [3, 'isUsing']],
                        [1, '预约红包已设置'],
                        [1, '预约红包已停发']
                    ]
                ]);
                Z([3, 'by_']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/2500.png.slim.png']);
                Z(z[40]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isExceed30Min']]
                ]);
                Z([3, 'bza']);
                Z(z[47]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/3092.png.slim.png']);
                Z([3, ' 团长火速赶来中 ']);
                Z([3, 'bzb']);
                Z([3, 'gr']);
                Z([3, '本场直播已失效']);
                Z([3, 'go2Home']);
                Z([3, 'bzc']);
                Z([3, '返回首页']);
                Z([3, 'bzd']);
                Z(z[39]);
                Z([3, 'v0']);
                Z([
                    a,
                    [3, 'btn biw '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isPast']],
                        [1, 'bzf'],
                        [1, '']
                    ]
                ]);
                Z([3, '立即开播']);
                Z(z[7]);
                Z([3, 'handleShare']);
                Z([3, 'btn _g']);
                Z([3, 'as-']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/111a.png.slim.png']);
                Z([3, ' 分享 ']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isPast']]
                    ],
                    [[7], [3, 'showCustomSubscribe']]
                ]);
                Z(z[45]);
                Z([
                    a,
                    [3, 'btn _g '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '!'],
                                [[7], [3, 'canSubscribe']]
                            ],
                            [[7], [3, 'subscribeAccept']]
                        ],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z(z[76]);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/0c7c.png.slim.png']);
                Z([3, 'v1']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [[7], [3, 'canSubscribe']]
                        ],
                        [1, '直播即将开始'],
                        [
                            [2, '?:'],
                            [[7], [3, 'subscribeAccept']],
                            [1, '已设置提醒'],
                            [1, '提醒我']
                        ]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'receiveStatus']],
                            [[6], [[7], [3, 'RECEIVE_STAUS']], [3, 'CAN']]
                        ],
                        [[7], [3, 'canSubscribe']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'subscribeAccept']]
                    ]
                ]);
                Z([3, 'bze']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/eb4a.png.slim.png']);
                Z([3, 'tf']);
                Z([3, 'updateLockSubStatus']);
                Z(z[90]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/8772']]]);
                Z([3, 'subscribeGuide']);
                Z([3, 'liveReservation']);
                Z([3, 'liveSub']);
                Z([[7], [3, 'triggerSubscribe']]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/03fc.gif']]]);
                Z([3, '两步操作，直播开播不错过']);
                Z([[7], [3, 'showRedPacketDialog']]);
                Z([3, 'qn']);
                Z([3, 'act']);
                Z([3, 'vv']);
                Z([3, 'bzg']);
                Z([3, '预约成功']);
                Z([3, 'bzh']);
                Z([3, '直播开始前3分钟将会提醒你']);
                Z([
                    [2, '==='],
                    [[7], [3, 'receiveStatus']],
                    [[6], [[7], [3, 'RECEIVE_STAUS']], [3, 'HAS']]
                ]);
                Z([3, 'v4']);
                Z([3, 'bzi']);
                Z([3, 'bzj']);
                Z([3, 'bzk']);
                Z([3, 'bzl']);
                Z([3, '¥']);
                Z([a, [[7], [3, 'couponAmountYuan']]]);
                Z([[7], [3, 'couponThresholdYuan']]);
                Z([3, 'vx']);
                Z([a, [3, '满'], [[7], [3, 'couponThresholdYuan']], [3, '可用']]);
                Z(z[116]);
                Z([3, '无门槛']);
                Z([3, 'bzm']);
                Z([[7], [3, 'activityTitle']]);
                Z([3, 'bzo']);
                Z([a, [3, '仅该团长的指定团购可用：'], [[7], [3, 'activityTitle']]]);
                Z([3, 'bzn']);
                Z([3, '仅该团长团可用']);
                Z([3, 'd1']);
                Z([a, [[7], [3, 'expireTime']], [3, '前有效']]);
                Z(z[100]);
                Z([3, 'bzp']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/092d.png.slim.png']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_16 = true;
        var x = ['./packageA/a/c/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_16_1();
            var xM6B = _n('v');
            _rz(z, xM6B, 'class', 0, e, s, gg);
            var cP6B = _mz(z, 'g', ['externalClass', 1, 'src', 1], [], e, s, gg);
            _(xM6B, cP6B);
            var hQ6B = _n('v');
            _rz(z, hQ6B, 'class', 3, e, s, gg);
            var oR6B = _oz(z, 4, e, s, gg);
            _(hQ6B, oR6B);
            _(xM6B, hQ6B);
            var cS6B = _n('v');
            _rz(z, cS6B, 'class', 5, e, s, gg);
            var oT6B = _oz(z, 6, e, s, gg);
            _(cS6B, oT6B);
            _(xM6B, cS6B);
            var oN6B = _v();
            _(xM6B, oN6B);
            if (_oz(z, 7, e, s, gg)) {
                oN6B.wxVkey = 1;
                var lU6B = _v();
                _(oN6B, lU6B);
                if (_oz(z, 8, e, s, gg)) {
                    lU6B.wxVkey = 1;
                    var aV6B = _n('v');
                    _rz(z, aV6B, 'class', 9, e, s, gg);
                    var tW6B = _n('v');
                    var eX6B = _oz(z, 10, e, s, gg);
                    _(tW6B, eX6B);
                    _(aV6B, tW6B);
                    var bY6B = _n('v');
                    _rz(z, bY6B, 'class', 11, e, s, gg);
                    var oZ6B = _oz(z, 12, e, s, gg);
                    _(bY6B, oZ6B);
                    _(aV6B, bY6B);
                    var x16B = _n('v');
                    _rz(z, x16B, 'class', 13, e, s, gg);
                    var o26B = _oz(z, 14, e, s, gg);
                    _(x16B, o26B);
                    _(aV6B, x16B);
                    var f36B = _n('v');
                    _rz(z, f36B, 'class', 15, e, s, gg);
                    var c46B = _oz(z, 16, e, s, gg);
                    _(f36B, c46B);
                    _(aV6B, f36B);
                    var h56B = _n('v');
                    _rz(z, h56B, 'class', 17, e, s, gg);
                    var o66B = _oz(z, 18, e, s, gg);
                    _(h56B, o66B);
                    _(aV6B, h56B);
                    var c76B = _n('v');
                    _rz(z, c76B, 'class', 19, e, s, gg);
                    var o86B = _oz(z, 20, e, s, gg);
                    _(c76B, o86B);
                    _(aV6B, c76B);
                    var l96B = _n('v');
                    _rz(z, l96B, 'class', 21, e, s, gg);
                    var a06B = _oz(z, 22, e, s, gg);
                    _(l96B, a06B);
                    _(aV6B, l96B);
                    _(lU6B, aV6B);
                } else {
                    lU6B.wxVkey = 2;
                    var tA7B = _n('v');
                    _rz(z, tA7B, 'class', 23, e, s, gg);
                    var eB7B = _n('v');
                    var bC7B = _oz(z, 24, e, s, gg);
                    _(eB7B, bC7B);
                    _(tA7B, eB7B);
                    var oD7B = _n('v');
                    _rz(z, oD7B, 'class', 25, e, s, gg);
                    var xE7B = _oz(z, 26, e, s, gg);
                    _(oD7B, xE7B);
                    _(tA7B, oD7B);
                    var oF7B = _n('v');
                    _rz(z, oF7B, 'class', 27, e, s, gg);
                    var fG7B = _oz(z, 28, e, s, gg);
                    _(oF7B, fG7B);
                    _(tA7B, oF7B);
                    var cH7B = _n('v');
                    _rz(z, cH7B, 'class', 29, e, s, gg);
                    var hI7B = _oz(z, 30, e, s, gg);
                    _(cH7B, hI7B);
                    _(tA7B, cH7B);
                    var oJ7B = _n('v');
                    _rz(z, oJ7B, 'class', 31, e, s, gg);
                    var cK7B = _oz(z, 32, e, s, gg);
                    _(oJ7B, cK7B);
                    _(tA7B, oJ7B);
                    var oL7B = _n('v');
                    _rz(z, oL7B, 'class', 33, e, s, gg);
                    var lM7B = _oz(z, 34, e, s, gg);
                    _(oL7B, lM7B);
                    _(tA7B, oL7B);
                    var aN7B = _n('v');
                    _rz(z, aN7B, 'class', 35, e, s, gg);
                    var tO7B = _oz(z, 36, e, s, gg);
                    _(aN7B, tO7B);
                    _(tA7B, aN7B);
                    var eP7B = _n('v');
                    _rz(z, eP7B, 'class', 37, e, s, gg);
                    var bQ7B = _oz(z, 38, e, s, gg);
                    _(eP7B, bQ7B);
                    _(tA7B, eP7B);
                    _(lU6B, tA7B);
                }
                lU6B.wxXCkey = 1;
            }
            var fO6B = _v();
            _(xM6B, fO6B);
            if (_oz(z, 39, e, s, gg)) {
                fO6B.wxVkey = 1;
                var oR7B = _v();
                _(fO6B, oR7B);
                if (_oz(z, 40, e, s, gg)) {
                    oR7B.wxVkey = 1;
                    var xS7B = _n('v');
                    _rz(z, xS7B, 'class', 41, e, s, gg);
                    var oT7B = _oz(z, 42, e, s, gg);
                    _(xS7B, oT7B);
                    _(oR7B, xS7B);
                } else if (_oz(z, 43, e, s, gg)) {
                    oR7B.wxVkey = 2;
                    var fU7B = _n('v');
                    _rz(z, fU7B, 'class', 44, e, s, gg);
                    var hW7B = _mz(z, 'v', ['bind:tap', 45, 'class', 1], [], e, s, gg);
                    var oX7B = _mz(z, 'g', ['externalClass', 47, 'src', 1], [], e, s, gg);
                    _(hW7B, oX7B);
                    var cY7B = _oz(z, 49, e, s, gg);
                    _(hW7B, cY7B);
                    _(fU7B, hW7B);
                    var cV7B = _v();
                    _(fU7B, cV7B);
                    if (_oz(z, 50, e, s, gg)) {
                        cV7B.wxVkey = 1;
                        var oZ7B = _mz(z, 'v', ['bindtap', 51, 'class', 1], [], e, s, gg);
                        var l17B = _n('v');
                        var a27B = _oz(z, 53, e, s, gg);
                        _(l17B, a27B);
                        _(oZ7B, l17B);
                        var t37B = _mz(z, 'g', ['externalClass', 54, 'src', 1], [], e, s, gg);
                        _(oZ7B, t37B);
                        _(cV7B, oZ7B);
                    }
                    cV7B.wxXCkey = 1;
                    cV7B.wxXCkey = 3;
                    _(oR7B, fU7B);
                }
                oR7B.wxXCkey = 1;
                oR7B.wxXCkey = 3;
            } else {
                fO6B.wxVkey = 2;
                var e47B = _v();
                _(fO6B, e47B);
                if (_oz(z, 56, e, s, gg)) {
                    e47B.wxVkey = 1;
                    var b57B = _v();
                    _(e47B, b57B);
                    if (_oz(z, 57, e, s, gg)) {
                        b57B.wxVkey = 1;
                        var o67B = _n('v');
                        _rz(z, o67B, 'class', 58, e, s, gg);
                        var x77B = _mz(z, 'g', ['externalClass', 59, 'src', 1], [], e, s, gg);
                        _(o67B, x77B);
                        var o87B = _oz(z, 61, e, s, gg);
                        _(o67B, o87B);
                        _(b57B, o67B);
                    } else {
                        b57B.wxVkey = 2;
                        var f97B = _n('v');
                        _rz(z, f97B, 'class', 62, e, s, gg);
                        var c07B = _n('v');
                        _rz(z, c07B, 'class', 63, e, s, gg);
                        var hA8B = _oz(z, 64, e, s, gg);
                        _(c07B, hA8B);
                        _(f97B, c07B);
                        var oB8B = _mz(z, 'v', ['bind:tap', 65, 'class', 1], [], e, s, gg);
                        var cC8B = _oz(z, 67, e, s, gg);
                        _(oB8B, cC8B);
                        _(f97B, oB8B);
                        _(b57B, f97B);
                    }
                    b57B.wxXCkey = 1;
                    b57B.wxXCkey = 3;
                }
                e47B.wxXCkey = 1;
                e47B.wxXCkey = 3;
            }
            var oD8B = _n('v');
            _rz(z, oD8B, 'class', 68, e, s, gg);
            var lE8B = _v();
            _(oD8B, lE8B);
            if (_oz(z, 69, e, s, gg)) {
                lE8B.wxVkey = 1;
                var tG8B = _mz(z, 'v', ['bind:tap', 70, 'class', 1], [], e, s, gg);
                var eH8B = _oz(z, 72, e, s, gg);
                _(tG8B, eH8B);
                _(lE8B, tG8B);
                var aF8B = _v();
                _(lE8B, aF8B);
                if (_oz(z, 73, e, s, gg)) {
                    aF8B.wxVkey = 1;
                    var bI8B = _mz(z, 'v', ['bind:tap', 74, 'class', 1], [], e, s, gg);
                    var oJ8B = _mz(z, 'g', ['externalClass', 76, 'src', 1], [], e, s, gg);
                    _(bI8B, oJ8B);
                    var xK8B = _oz(z, 78, e, s, gg);
                    _(bI8B, xK8B);
                    _(aF8B, bI8B);
                }
                aF8B.wxXCkey = 1;
                aF8B.wxXCkey = 3;
            } else if (_oz(z, 79, e, s, gg)) {
                lE8B.wxVkey = 2;
                var oL8B = _mz(z, 'v', ['bind:tap', 80, 'class', 1], [], e, s, gg);
                var cN8B = _mz(z, 'g', ['externalClass', 82, 'src', 1], [], e, s, gg);
                _(oL8B, cN8B);
                var hO8B = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 84], [], e, s, gg);
                var oP8B = _oz(z, 85, e, s, gg);
                _(hO8B, oP8B);
                _(oL8B, hO8B);
                var fM8B = _v();
                _(oL8B, fM8B);
                if (_oz(z, 86, e, s, gg)) {
                    fM8B.wxVkey = 1;
                    var cQ8B = _mz(z, 'g', ['externalClass', 87, 'src', 1], [], e, s, gg);
                    _(fM8B, cQ8B);
                }
                fM8B.wxXCkey = 1;
                fM8B.wxXCkey = 3;
                _(lE8B, oL8B);
            }
            lE8B.wxXCkey = 1;
            lE8B.wxXCkey = 3;
            lE8B.wxXCkey = 3;
            _(xM6B, oD8B);
            oN6B.wxXCkey = 1;
            fO6B.wxXCkey = 1;
            fO6B.wxXCkey = 3;
            fO6B.wxXCkey = 3;
            _(r, xM6B);
            var oR8B = _mz(
                z,
                'd8',
                [
                    'bind:changeSubscribeGuide',
                    89,
                    'bind:onSubscribeChange',
                    1,
                    'bind:updateLockSubStatus',
                    2,
                    'guideSrc',
                    3,
                    'id',
                    4,
                    'scene',
                    5,
                    'templateName',
                    6,
                    'triggerSubscribe',
                    7,
                    'unAuthGuideSrc',
                    8,
                    'unAuthGuideTitle',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(r, oR8B);
            var oL6B = _v();
            _(r, oL6B);
            if (_oz(z, 99, e, s, gg)) {
                oL6B.wxVkey = 1;
                var lS8B = _mz(z, 'c', ['bind:close', 100, 'closeType', 1], [], e, s, gg);
                var aT8B = _n('v');
                _rz(z, aT8B, 'class', 102, e, s, gg);
                var eV8B = _n('v');
                _rz(z, eV8B, 'class', 103, e, s, gg);
                var bW8B = _oz(z, 104, e, s, gg);
                _(eV8B, bW8B);
                _(aT8B, eV8B);
                var oX8B = _n('v');
                _rz(z, oX8B, 'class', 105, e, s, gg);
                var xY8B = _oz(z, 106, e, s, gg);
                _(oX8B, xY8B);
                _(aT8B, oX8B);
                var tU8B = _v();
                _(aT8B, tU8B);
                if (_oz(z, 107, e, s, gg)) {
                    tU8B.wxVkey = 1;
                    var oZ8B = _mz(z, 'v', ['bindtap', 108, 'class', 1], [], e, s, gg);
                    var f18B = _n('v');
                    _rz(z, f18B, 'class', 110, e, s, gg);
                    var c28B = _n('v');
                    _rz(z, c28B, 'class', 111, e, s, gg);
                    var o48B = _n('v');
                    _rz(z, o48B, 'class', 112, e, s, gg);
                    var c58B = _n('text');
                    var o68B = _oz(z, 113, e, s, gg);
                    _(c58B, o68B);
                    _(o48B, c58B);
                    var l78B = _oz(z, 114, e, s, gg);
                    _(o48B, l78B);
                    _(c28B, o48B);
                    var h38B = _v();
                    _(c28B, h38B);
                    if (_oz(z, 115, e, s, gg)) {
                        h38B.wxVkey = 1;
                        var a88B = _n('v');
                        _rz(z, a88B, 'class', 116, e, s, gg);
                        var t98B = _oz(z, 117, e, s, gg);
                        _(a88B, t98B);
                        _(h38B, a88B);
                    } else {
                        h38B.wxVkey = 2;
                        var e08B = _n('v');
                        _rz(z, e08B, 'class', 118, e, s, gg);
                        var bA9B = _oz(z, 119, e, s, gg);
                        _(e08B, bA9B);
                        _(h38B, e08B);
                    }
                    h38B.wxXCkey = 1;
                    _(f18B, c28B);
                    var oB9B = _n('v');
                    _rz(z, oB9B, 'class', 120, e, s, gg);
                    var xC9B = _v();
                    _(oB9B, xC9B);
                    if (_oz(z, 121, e, s, gg)) {
                        xC9B.wxVkey = 1;
                        var oD9B = _n('v');
                        _rz(z, oD9B, 'class', 122, e, s, gg);
                        var fE9B = _oz(z, 123, e, s, gg);
                        _(oD9B, fE9B);
                        _(xC9B, oD9B);
                    } else {
                        xC9B.wxVkey = 2;
                        var cF9B = _n('v');
                        _rz(z, cF9B, 'class', 124, e, s, gg);
                        var hG9B = _oz(z, 125, e, s, gg);
                        _(cF9B, hG9B);
                        _(xC9B, cF9B);
                    }
                    var oH9B = _n('v');
                    _rz(z, oH9B, 'class', 126, e, s, gg);
                    var cI9B = _oz(z, 127, e, s, gg);
                    _(oH9B, cI9B);
                    _(oB9B, oH9B);
                    xC9B.wxXCkey = 1;
                    _(f18B, oB9B);
                    _(oZ8B, f18B);
                    _(tU8B, oZ8B);
                } else {
                    tU8B.wxVkey = 2;
                    var oJ9B = _mz(z, 'g', ['bindtap', 128, 'externalClass', 1, 'src', 2], [], e, s, gg);
                    _(tU8B, oJ9B);
                }
                tU8B.wxXCkey = 1;
                tU8B.wxXCkey = 3;
                _(lS8B, aT8B);
                _(oL6B, lS8B);
            }
            oL6B.wxXCkey = 1;
            oL6B.wxXCkey = 3;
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
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx6_XC_16';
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
    $gwx6_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/a/c/a.wxml'] = [$gwx6_XC_16, './packageA/a/c/a.wxml'];
} else {
    __wxAppCode__['packageA/a/c/a.wxml'] = $gwx6_XC_16('./packageA/a/c/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageA/a/c/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'by5{align-items:center;display:flex;flex-direction:column;height:100vh;justify-content:center;text-align:center;width:100vw}\n.',
            [1],
            'h{border-radius:50%;display:block;height:',
            [0, 132],
            ';margin:0 auto;width:',
            [0, 132],
            '}\n.',
            [1],
            'g4{font-size:',
            [0, 28],
            ';font-weight:700;margin-top:',
            [0, 28],
            '}\n.',
            [1],
            'by6,.',
            [1],
            'g4{color:#fff}\n.',
            [1],
            'by6{font-size:',
            [0, 40],
            ';font-weight:500;line-height:',
            [0, 40],
            ';margin-top:',
            [0, 128],
            '}\n.',
            [1],
            'by7{color:#fff;opacity:.75}\n.',
            [1],
            'a5c,.',
            [1],
            'by7{font-size:',
            [0, 28],
            ';margin-top:',
            [0, 48],
            '}\n.',
            [1],
            'a5c{color:hsla(0,0%,100%,.75);display:inline-flex;font-family:ktt-number;line-height:',
            [0, 40],
            '}\n.',
            [1],
            'a5c .',
            [1],
            'a5d{color:#fff;font-size:',
            [0, 40],
            ';position:relative;top:-2px}\n.',
            [1],
            'a5c .',
            [1],
            'a04{color:#ff6722}\n.',
            [1],
            'a5c .',
            [1],
            'a5e{margin:0 ',
            [0, 8],
            '}\n.',
            [1],
            'a5c .',
            [1],
            'a5f{margin:0 ',
            [0, 4],
            '}\n.',
            [1],
            'by8{justify-content:center;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'by8,.',
            [1],
            'by8 .',
            [1],
            'by9{align-items:center;display:flex}\n.',
            [1],
            'by8 .',
            [1],
            'by9{background:hsla(0,0%,100%,.1);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 24],
            ';height:',
            [0, 40],
            ';line-height:1;margin-left:',
            [0, 16],
            ';padding:0 ',
            [0, 12],
            ' 0 ',
            [0, 16],
            '}\n.',
            [1],
            'by8 .',
            [1],
            'by9 .',
            [1],
            'by_{height:',
            [0, 24],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'aac{align-items:center;background:hsla(0,0%,100%,.1);border-radius:',
            [0, 8],
            ';color:hsla(0,0%,100%,.95);display:inline-flex;font-size:',
            [0, 24],
            ';height:',
            [0, 40],
            ';justify-content:center;line-height:1;width:',
            [0, 184],
            '}\n.',
            [1],
            'aac.',
            [1],
            'by-{color:hsla(0,0%,100%,.5);width:',
            [0, 232],
            '}\n.',
            [1],
            'aac .',
            [1],
            'avv{height:',
            [0, 24],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'bza{align-items:center;color:hsla(0,0%,100%,.75);display:inline-flex;font-size:',
            [0, 34],
            ';justify-content:center;line-height:1;margin-top:',
            [0, 48],
            '}\n.',
            [1],
            'bza .',
            [1],
            'avv{height:',
            [0, 34],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 34],
            '}\n.',
            [1],
            'bzb{margin-top:',
            [0, 48],
            ';width:100%}\n.',
            [1],
            'bzb .',
            [1],
            'gr{color:hsla(0,0%,100%,.75);font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            'bzb .',
            [1],
            'bzc{background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin:',
            [0, 128],
            ' ',
            [0, 48],
            ' 0}\n.',
            [1],
            'bzb .',
            [1],
            'bzc,.',
            [1],
            'bzd{align-items:center;display:flex}\n.',
            [1],
            'bzd{justify-content:space-between;margin-top:',
            [0, 128],
            ';padding:0 ',
            [0, 48],
            ';width:100%}\n.',
            [1],
            'bzd .',
            [1],
            'btn{align-items:center;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;flex-grow:1;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:1;margin-right:',
            [0, 22],
            ';position:relative}\n.',
            [1],
            'bzd .',
            [1],
            'btn:last-child{margin-right:0}\n.',
            [1],
            'bzd .',
            [1],
            'btn.',
            [1],
            'ab{opacity:.5}\n.',
            [1],
            'bzd .',
            [1],
            'btn .',
            [1],
            'bze{animation:btnTips 1.6s linear 0s infinite;height:',
            [0, 56],
            ';left:50%;position:absolute;top:',
            [0, -64],
            ';transform:translateX(-50%);width:',
            [0, 196],
            '}\n.',
            [1],
            'bzd .',
            [1],
            'biw{border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);color:#07c160}\n.',
            [1],
            'bzd .',
            [1],
            'as-{height:',
            [0, 34],
            ';margin-right:',
            [0, 12],
            ';width:',
            [0, 34],
            '}\n.',
            [1],
            'bzd .',
            [1],
            '_g,.',
            [1],
            'bzd .',
            [1],
            'bzf{background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff}\n.',
            [1],
            'vv .',
            [1],
            'bzg{color:#ffe6ae;font-size:',
            [0, 48],
            ';font-weight:700}\n.',
            [1],
            'vv .',
            [1],
            'bzg,.',
            [1],
            'vv .',
            [1],
            'bzh{line-height:1;text-align:center}\n.',
            [1],
            'vv .',
            [1],
            'bzh{color:#fec;font-size:',
            [0, 30],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'vv .',
            [1],
            'bzi{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0003.png.slim.png");height:',
            [0, 656],
            ';margin-top:',
            [0, 48],
            ';padding-top:',
            [0, 174],
            ';width:',
            [0, 578],
            '}\n.',
            [1],
            'vv .',
            [1],
            'bzi,.',
            [1],
            'vv .',
            [1],
            'bzi .',
            [1],
            'bzj{background-position:50%;background-repeat:no-repeat;background-size:contain}\n.',
            [1],
            'vv .',
            [1],
            'bzi .',
            [1],
            'bzj{align-items:center;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/85e3.png.slim.png");display:flex;height:',
            [0, 148],
            ';margin:0 auto;width:',
            [0, 428],
            '}\n.',
            [1],
            'vv .',
            [1],
            'bzi .',
            [1],
            'bzj .',
            [1],
            'bzk{text-align:center;width:',
            [0, 154],
            '}\n.',
            [1],
            'vv .',
            [1],
            'bzi .',
            [1],
            'bzj .',
            [1],
            'bzl{color:#ff6722;font-family:ktt-number;font-size:',
            [0, 56],
            ';line-height:1}\n.',
            [1],
            'vv .',
            [1],
            'bzi .',
            [1],
            'bzj .',
            [1],
            'bzl wx-text{font-size:',
            [0, 34],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'vv .',
            [1],
            'bzi .',
            [1],
            'bzj .',
            [1],
            'vx{color:#ff6722;font-size:',
            [0, 22],
            ';line-height:',
            [0, 24],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'vv .',
            [1],
            'bzi .',
            [1],
            'bzj .',
            [1],
            'bzm{padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'vv .',
            [1],
            'bzi .',
            [1],
            'bzj .',
            [1],
            'bzm .',
            [1],
            'bzn{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'vv .',
            [1],
            'bzi .',
            [1],
            'bzj .',
            [1],
            'bzm .',
            [1],
            'bzo{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;font-size:',
            [0, 26],
            ';font-weight:700;line-height:',
            [0, 34],
            ';overflow:hidden;text-overflow:ellipsis;white-space:normal;width:',
            [0, 236],
            ';word-break:break-all}\n.',
            [1],
            'vv .',
            [1],
            'bzi .',
            [1],
            'bzj .',
            [1],
            'bzm .',
            [1],
            'd1{color:#9c9c9c;font-size:',
            [0, 20],
            ';line-height:',
            [0, 24],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'vv .',
            [1],
            'bzp{height:',
            [0, 656],
            ';margin-top:',
            [0, 48],
            ';width:',
            [0, 578],
            '}\n@keyframes btnTips{0%{top:',
            [0, -64],
            '}\n50%{top:',
            [0, -90],
            '}\n100%{top:',
            [0, -64],
            '}\n}'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/a/c/a.wxss:1:3100)',
        {
            path: './packageA/a/c/a.wxss'
        }
    );
}
