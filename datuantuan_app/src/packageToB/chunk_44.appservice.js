$gwx7_XC_53 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_53 || [];
        function gz$gwx7_XC_53_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_53_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_53_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_53_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'gkt']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'recoActivity']],
                    [[6], [[7], [3, 'recoActivity']], [3, 'activityNo']]
                ]);
                Z([3, 'e9e']);
                Z([[6], [[7], [3, 'recoActivity']], [3, 'goodsPicList']]);
                Z([3, 'index']);
                Z([3, 'a0i']);
                Z([3, 'aco']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'picUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'FEEDS_IMG_DISPLAY_TYPE']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'picUrl']]
                ]);
                Z([3, 'ea']);
                Z([[7], [3, 'ICON_PLAY']]);
                Z([[7], [3, 'hasRecoTopicAct']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'recoTopicActivity']],
                    [[6], [[7], [3, 'recoTopicActivity']], [3, 'activityTopicNo']]
                ]);
                Z([3, 'h2e']);
                Z([[7], [3, 'recoTopicActivity']]);
                Z([[7], [3, 'hasRecoAct']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'hasRecoAct']],
                    [[7], [3, 'hasRecoTopicAct']]
                ]);
                Z([3, 'h2h']);
                Z(z[16]);
                Z(z[12]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_53_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_53_1;
        }
        function gz$gwx7_XC_53_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_53_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_53_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_53_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '创建运营计划']);
                Z([
                    [2, '!'],
                    [[7], [3, '_isVipUser']]
                ]);
                Z([[7], [3, '_userGroupDesc']]);
                Z([3, 'gjh']);
                Z([3, 'selectVipUserType']);
                Z([3, 'gji']);
                Z([3, 'allVipMember']);
                Z([[6], [[7], [3, 'selectVipUserTypeMap']], [3, 'allVipMember']]);
                Z(z[5]);
                Z([3, '_l']);
                Z([3, 'vipRankMember']);
                Z([[6], [[7], [3, 'selectVipUserTypeMap']], [3, 'vipRankMember']]);
                Z([[7], [3, 'subVipGroupSelectUserCnt']]);
                Z([[7], [3, 'subUserGroupDigest']]);
                Z([3, 'vipLevel']);
                Z([3, 'selectVipLevel']);
                Z([3, 'gjl']);
                Z([
                    [2, '<='],
                    [[6], [[7], [3, 'item']], [3, 'userCount']],
                    [1, 0]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'userGroupSn']]);
                Z(z[18]);
                Z([[6], [[7], [3, 'vipLevelSelectMap']], [[6], [[7], [3, 'item']], [3, 'userGroupSn']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLimitSn']]
                ]);
                Z([3, 'gjr']);
                Z([3, 'gjt']);
                Z([3, 'selectSendNow']);
                Z([3, 'gju']);
                Z([
                    [2, '!'],
                    [[7], [3, 'sendAtFuture']]
                ]);
                Z([3, 'selectSendAtFuture']);
                Z([3, 'gju gjv']);
                Z([[7], [3, 'sendAtFuture']]);
                Z(z[30]);
                Z([3, 'changeSendTime']);
                Z([[4], [[5], [[5], [[5], [[5], [1, 0]], [1, 1]], [1, 2]], [1, 3]]]);
                Z([3, '#58595B']);
                Z([[7], [3, 'maxSendTime']]);
                Z([[7], [3, 'minSendTime']]);
                Z([[7], [3, 'sendTime']]);
                Z([3, 'onRecoActivityChange']);
                Z([3, 'onRecoTopicActivityChange']);
                Z([[7], [3, 'hasRecoAct']]);
                Z([[7], [3, 'hasRecoTopicAct']]);
                Z([[7], [3, 'recoActivity']]);
                Z([[7], [3, 'recoTopicActivity']]);
                Z([
                    [2, '!'],
                    [[7], [3, '_forbiddenPaidSms']]
                ]);
                Z([3, 'handleChangeChannel']);
                Z([3, 'gjz']);
                Z([[6], [[7], [3, 'CHANNEL_TYPE_ENUM']], [3, 'SMS']]);
                Z([[7], [3, 'isProxy']]);
                Z([[7], [3, 'smsTemplate']]);
                Z([3, 'gj6']);
                Z([[7], [3, 'balanceSmsCnt']]);
                Z([[7], [3, 'rechargeSmsCnt']]);
                Z([[6], [[7], [3, 'channelTypeMap']], [[6], [[7], [3, 'CHANNEL_TYPE_ENUM']], [3, 'SMS']]]);
                Z([
                    [2, '+'],
                    [1, 140],
                    [1, 24]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'shownCrmSmsGuideVisible']],
                    [
                        [2, '!'],
                        [[7], [3, '_forbiddenPaidSms']]
                    ]
                ]);
                Z([3, 'hideCrmSmsGuide']);
                Z([3, 'emptyMove']);
                Z([3, 'gj8']);
                Z([3, 'handleImprCrmSmsGuide']);
                Z([3, 'ca2']);
                Z([[7], [3, 'confirmModalVisible']]);
                Z([3, 'hideConfirmModal']);
                Z([3, 'handleCreate']);
                Z([3, '再想想']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'channelTypeMap']], [[6], [[7], [3, 'CHANNEL_TYPE_ENUM']], [3, 'SMS']]],
                        [[7], [3, 'rechargeSmsCnt']]
                    ],
                    [1, '支付并创建'],
                    [1, '确认']
                ]);
                Z([3, 'vu']);
                Z([3, 'handleImprCreateOperationPlan']);
                Z(z[60]);
                Z([3, 'vv']);
                Z(z[53]);
                Z([3, 'dh']);
                Z(z[30]);
                Z(z[53]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showCouponControlModal']]);
                Z([3, 'showConfirmModal']);
                Z([3, 'aQ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_53_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_53_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_53 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_53 = true;
        var x = ['./packageToB/pages/createCrmProject/a/a.wxml', './packageToB/pages/createCrmProject/createCrmProject.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_53_1();
            var o61B = _n('v');
            _rz(z, o61B, 'class', 0, e, s, gg);
            var l71B = _v();
            _(o61B, l71B);
            if (_oz(z, 1, e, s, gg)) {
                l71B.wxVkey = 1;
                var a81B = _n('v');
                _rz(z, a81B, 'class', 2, e, s, gg);
                var e01B = _v();
                _(a81B, e01B);
                var bA2B = function (xC2B, oB2B, oD2B, gg) {
                    var cF2B = _n('v');
                    _rz(z, cF2B, 'class', 5, xC2B, oB2B, gg);
                    var oH2B = _mz(z, 'g', ['externalClass', 6, 'mode', 1, 'src', 2], [], xC2B, oB2B, gg);
                    _(cF2B, oH2B);
                    var hG2B = _v();
                    _(cF2B, hG2B);
                    if (_oz(z, 9, xC2B, oB2B, gg)) {
                        hG2B.wxVkey = 1;
                        var cI2B = _mz(z, 'g', ['externalClass', 10, 'src', 1], [], xC2B, oB2B, gg);
                        _(hG2B, cI2B);
                    }
                    hG2B.wxXCkey = 1;
                    hG2B.wxXCkey = 3;
                    _(oD2B, cF2B);
                    return oD2B;
                };
                e01B.wxXCkey = 4;
                _2z(z, 3, bA2B, e, s, gg, e01B, 'item', 'index', 'index');
                var t91B = _v();
                _(a81B, t91B);
                if (_oz(z, 12, e, s, gg)) {
                    t91B.wxVkey = 1;
                }
                t91B.wxXCkey = 1;
                _(l71B, a81B);
            } else if (_oz(z, 13, e, s, gg)) {
                l71B.wxVkey = 2;
                var oJ2B = _n('v');
                _rz(z, oJ2B, 'class', 14, e, s, gg);
                var aL2B = _n('ny');
                _rz(z, aL2B, 'item', 15, e, s, gg);
                _(oJ2B, aL2B);
                var lK2B = _v();
                _(oJ2B, lK2B);
                if (_oz(z, 16, e, s, gg)) {
                    lK2B.wxVkey = 1;
                }
                lK2B.wxXCkey = 1;
                _(l71B, oJ2B);
            } else if (_oz(z, 17, e, s, gg)) {
                l71B.wxVkey = 3;
                var tM2B = _n('v');
                _rz(z, tM2B, 'class', 18, e, s, gg);
                var eN2B = _v();
                _(tM2B, eN2B);
                if (_oz(z, 19, e, s, gg)) {
                    eN2B.wxVkey = 1;
                }
                var bO2B = _v();
                _(tM2B, bO2B);
                if (_oz(z, 20, e, s, gg)) {
                    bO2B.wxVkey = 1;
                }
                eN2B.wxXCkey = 1;
                bO2B.wxXCkey = 1;
                _(l71B, tM2B);
            } else {
                l71B.wxVkey = 4;
            }
            l71B.wxXCkey = 1;
            l71B.wxXCkey = 3;
            l71B.wxXCkey = 3;
            _(r, o61B);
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
            var z = gz$gwx7_XC_53_2();
            var xQ2B = _n('r');
            _rz(z, xQ2B, 'style', 0, e, s, gg);
            var oX2B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xQ2B, oX2B);
            var oR2B = _v();
            _(xQ2B, oR2B);
            if (_oz(z, 2, e, s, gg)) {
                oR2B.wxVkey = 1;
                var lY2B = _v();
                _(oR2B, lY2B);
                if (_oz(z, 3, e, s, gg)) {
                    lY2B.wxVkey = 1;
                }
                lY2B.wxXCkey = 1;
            } else {
                oR2B.wxVkey = 2;
                var aZ2B = _n('v');
                _rz(z, aZ2B, 'class', 4, e, s, gg);
                var t12B = _mz(z, 'v', ['bind:tap', 5, 'class', 1, 'data-type', 2], [], e, s, gg);
                var e22B = _n('m');
                _rz(z, e22B, 'select', 8, e, s, gg);
                _(t12B, e22B);
                _(aZ2B, t12B);
                var b32B = _mz(z, 'v', ['bind:tap', 9, 'class', 1, 'data-type', 2], [], e, s, gg);
                var x52B = _n('m');
                _rz(z, x52B, 'select', 12, e, s, gg);
                _(b32B, x52B);
                var o42B = _v();
                _(b32B, o42B);
                if (_oz(z, 13, e, s, gg)) {
                    o42B.wxVkey = 1;
                }
                o42B.wxXCkey = 1;
                _(aZ2B, b32B);
                var o62B = _v();
                _(aZ2B, o62B);
                var f72B = function (h92B, c82B, o02B, gg) {
                    var oB3B = _mz(z, 'v', ['bind:tap', 16, 'class', 1, 'data-disable', 2, 'data-user-group-sn', 3], [], h92B, c82B, gg);
                    var lC3B = _mz(z, 'm', ['disabled', 20, 'select', 1], [], h92B, c82B, gg);
                    _(oB3B, lC3B);
                    _(o02B, oB3B);
                    return o02B;
                };
                o62B.wxXCkey = 4;
                _2z(z, 14, f72B, e, s, gg, o62B, 'item', 'index', 'vipLevel');
                _(oR2B, aZ2B);
            }
            var fS2B = _v();
            _(xQ2B, fS2B);
            if (_oz(z, 22, e, s, gg)) {
                fS2B.wxVkey = 1;
            }
            var aD3B = _n('v');
            _rz(z, aD3B, 'class', 23, e, s, gg);
            var eF3B = _n('v');
            _rz(z, eF3B, 'class', 24, e, s, gg);
            var bG3B = _mz(z, 'v', ['bindtap', 25, 'class', 1], [], e, s, gg);
            var oH3B = _n('m');
            _rz(z, oH3B, 'select', 27, e, s, gg);
            _(bG3B, oH3B);
            _(eF3B, bG3B);
            var xI3B = _mz(z, 'v', ['bindtap', 28, 'class', 1], [], e, s, gg);
            var oJ3B = _n('m');
            _rz(z, oJ3B, 'select', 30, e, s, gg);
            _(xI3B, oJ3B);
            _(eF3B, xI3B);
            _(aD3B, eF3B);
            var tE3B = _v();
            _(aD3B, tE3B);
            if (_oz(z, 31, e, s, gg)) {
                tE3B.wxVkey = 1;
                var fK3B = _mz(z, 'g3', ['bindchange', 32, 'columnIndex', 1, 'customTextColor', 2, 'endTime', 3, 'startTime', 4, 'value', 5], [], e, s, gg);
                _(tE3B, fK3B);
            }
            tE3B.wxXCkey = 1;
            tE3B.wxXCkey = 3;
            _(xQ2B, aD3B);
            var cL3B = _mz(
                z,
                'tv',
                ['bind:recoActivityChange', 38, 'bind:recoTopicActivityChange', 1, 'hasRecoAct', 2, 'hasRecoTopicAct', 3, 'recoActivity', 4, 'recoTopicActivity', 5],
                [],
                e,
                s,
                gg
            );
            _(xQ2B, cL3B);
            var cT2B = _v();
            _(xQ2B, cT2B);
            if (_oz(z, 44, e, s, gg)) {
                cT2B.wxVkey = 1;
                var hM3B = _mz(z, 'v', ['bindtap', 45, 'class', 1, 'data-type', 2], [], e, s, gg);
                var oN3B = _v();
                _(hM3B, oN3B);
                if (_oz(z, 48, e, s, gg)) {
                    oN3B.wxVkey = 1;
                }
                var cO3B = _v();
                _(hM3B, cO3B);
                if (_oz(z, 49, e, s, gg)) {
                    cO3B.wxVkey = 1;
                    var oP3B = _n('v');
                    _rz(z, oP3B, 'class', 50, e, s, gg);
                    var lQ3B = _v();
                    _(oP3B, lQ3B);
                    if (_oz(z, 51, e, s, gg)) {
                        lQ3B.wxVkey = 1;
                        var aR3B = _v();
                        _(lQ3B, aR3B);
                        if (_oz(z, 52, e, s, gg)) {
                            aR3B.wxVkey = 1;
                        }
                        aR3B.wxXCkey = 1;
                    } else {
                        lQ3B.wxVkey = 2;
                    }
                    lQ3B.wxXCkey = 1;
                    _(cO3B, oP3B);
                } else if (_oz(z, 53, e, s, gg)) {
                    cO3B.wxVkey = 2;
                }
                oN3B.wxXCkey = 1;
                cO3B.wxXCkey = 1;
                _(cT2B, hM3B);
            }
            var tS3B = _n('t');
            _rz(z, tS3B, 'deltaHeight', 54, e, s, gg);
            _(xQ2B, tS3B);
            var eT3B = _n('t');
            _(xQ2B, eT3B);
            var hU2B = _v();
            _(xQ2B, hU2B);
            if (_oz(z, 55, e, s, gg)) {
                hU2B.wxVkey = 1;
                var bU3B = _mz(z, 'v', ['bind:tap', 56, 'catchtouchmove', 1, 'class', 2], [], e, s, gg);
                var oV3B = _mz(z, 'e', ['bind:onImpr', 59, 'observerClass', 1], [], e, s, gg);
                _(bU3B, oV3B);
                _(hU2B, bU3B);
            }
            var oV2B = _v();
            _(xQ2B, oV2B);
            if (_oz(z, 61, e, s, gg)) {
                oV2B.wxVkey = 1;
                var xW3B = _mz(z, 'i', ['bind:cancel', 62, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4], [], e, s, gg);
                var oX3B = _mz(z, 'e', ['bind:onImpr', 67, 'observerClass', 1], [], e, s, gg);
                _(xW3B, oX3B);
                var fY3B = _n('v');
                _rz(z, fY3B, 'class', 69, e, s, gg);
                var cZ3B = _v();
                _(fY3B, cZ3B);
                if (_oz(z, 70, e, s, gg)) {
                    cZ3B.wxVkey = 1;
                }
                var h13B = _n('v');
                _rz(z, h13B, 'class', 71, e, s, gg);
                var o23B = _v();
                _(h13B, o23B);
                if (_oz(z, 72, e, s, gg)) {
                    o23B.wxVkey = 1;
                }
                var c33B = _v();
                _(h13B, c33B);
                if (_oz(z, 73, e, s, gg)) {
                    c33B.wxVkey = 1;
                }
                o23B.wxXCkey = 1;
                c33B.wxXCkey = 1;
                _(fY3B, h13B);
                cZ3B.wxXCkey = 1;
                _(xW3B, fY3B);
                _(oV2B, xW3B);
            }
            var o43B = _n('an');
            _rz(z, o43B, 'id', 74, e, s, gg);
            _(xQ2B, o43B);
            var cW2B = _v();
            _(xQ2B, cW2B);
            if (_oz(z, 75, e, s, gg)) {
                cW2B.wxVkey = 1;
                var l53B = _mz(z, 'ca', ['bind:cancel', 76, 'bind:confirm', 1], [], e, s, gg);
                _(cW2B, l53B);
            }
            oR2B.wxXCkey = 1;
            oR2B.wxXCkey = 3;
            fS2B.wxXCkey = 1;
            cT2B.wxXCkey = 1;
            hU2B.wxXCkey = 1;
            hU2B.wxXCkey = 3;
            oV2B.wxXCkey = 1;
            oV2B.wxXCkey = 3;
            cW2B.wxXCkey = 1;
            cW2B.wxXCkey = 3;
            _(r, xQ2B);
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
                g = '$gwx7_XC_53';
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
    $gwx7_XC_53();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/createCrmProject/a/a.wxml'] = [$gwx7_XC_53, './packageToB/pages/createCrmProject/a/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/createCrmProject/a/a.wxml'] = $gwx7_XC_53('./packageToB/pages/createCrmProject/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/createCrmProject/createCrmProject.wxml'] = [$gwx7_XC_53, './packageToB/pages/createCrmProject/createCrmProject.wxml'];
} else {
    __wxAppCode__['packageToB/pages/createCrmProject/createCrmProject.wxml'] = $gwx7_XC_53('./packageToB/pages/createCrmProject/createCrmProject.wxml');
}
__wxRoute = 'packageToB/pages/createCrmProject/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/createCrmProject/a/a.js';
define(
    'packageToB/pages/createCrmProject/a/a.js',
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
        (0, t.p)({
            p: {
                hasRecoAct: [2, false],
                recoActivity: [3, {}],
                hasRecoTopicAct: [2, false],
                recoTopicActivity: [3, {}]
            },
            d: {
                FEEDS_IMG_DISPLAY_TYPE: t.a0,
                ICON_PLAY: (0, t.u)('wx/3138')
            },
            m: {
                UU() {
                    this.$showModal({
                        content: '团员收到优惠券后，系统会推荐团员浏览这个团；暂无推荐团购时，会推荐团长浏览团长主页',
                        showCancel: false,
                        confirmText: '知道了',
                        isInPage: true
                    });
                },
                H2() {
                    this.t('recoActivityChange', {
                        recoActivity: null
                    });
                },
                fJ() {
                    var i;
                    var c;
                    var e;
                    var { activityNo: n } = this.recoActivity || {};
                    null === (i = this.$currentPage) ||
                        void 0 === i ||
                        i.$eventChannel.emitPromise(263, {
                            activityNoList: n ? [n] : []
                        });
                    null === (c = this.$currentPage) || void 0 === c || c.$eventChannel.cancel(264);
                    null === (e = this.$currentPage) ||
                        void 0 === e ||
                        e.$eventChannel.once(264, (t) => {
                            var { activityList: i = [] } = t;
                            var c = i[0];
                            if (c) {
                                this.H1();
                                this.t('recoActivityChange', {
                                    recoActivity: c
                                });
                            }
                        });
                    (0, t.O)({
                        url: t.L.crmSelectActivity
                    });
                },
                H1() {
                    this.t('recoTopicActivityChange', {
                        recoTopicActivity: null
                    });
                },
                UV() {
                    var i;
                    var c;
                    var e;
                    var { activityTopicNo: n } = this.recoTopicActivity || {};
                    null === (i = this.$currentPage) ||
                        void 0 === i ||
                        i.$eventChannel.emitPromise(263, {
                            isTopicActivity: true,
                            activityNoList: n ? [n] : []
                        });
                    null === (c = this.$currentPage) || void 0 === c || c.$eventChannel.cancel(264);
                    null === (e = this.$currentPage) ||
                        void 0 === e ||
                        e.$eventChannel.once(264, (t) => {
                            var { activityList: i = [] } = t;
                            var c = i[0];
                            if (c) {
                                this.H2();
                                this.t('recoTopicActivityChange', {
                                    recoTopicActivity: c
                                });
                            }
                        });
                    (0, t.O)({
                        url: t.L.crmSelectActivity
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/createCrmProject/a/a.js'
    }
);
require('./packageToB/pages/createCrmProject/a/a.js');
__wxRoute = 'packageToB/pages/createCrmProject/createCrmProject';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/createCrmProject/createCrmProject.js';
define(
    'packageToB/pages/createCrmProject/createCrmProject.js',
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
        var t = require('../../../@babel/runtime/a');
        var a = require('../../../c');
        var i = require('../../$/a5');
        var s = require('../../c');
        var n = require('../../$/g');
        function r(e) {
            return Math.round(100 * parseFloat(e));
        }
        (0, i.p)({
            pageProperties: s.a3,
            mixins: [a.gm, n.a, a.gZ],
            data: {
                CHANNEL_TYPE_ENUM: s.a4,
                CHANNEL_TYPE_MAP: s.a5,
                MAX_COUPON_AMOUNT_WHITE_YUAN: a.N.price(3000, 100),
                COUPON_TYPE: s.a6,
                _userGroupSn: null,
                _userGroupName: '',
                _userCount: 0,
                planName: '',
                couponType: s.a6.CASH_COUPON,
                nonWhiteListMaxCouponAmount: 0,
                nonWhiteListMaxCouponAmountYuan: '0',
                nonWhiteListMaxDurationDays: 0,
                nonWhiteListMaxCost: 0,
                nonWhiteListMaxCostYuan: '0',
                isMaxCouponAmountWhite: false,
                isMaxDurationDaysWhite: false,
                isMaxCostWhite: false,
                couponThresholdYuan: '',
                couponAmountYuan: '',
                couponPeriod: '',
                totalCost: 0,
                totalCostYuan: '0',
                channelTypeMap: t({}, s.a4.SYSTEM_INFORM, true),
                isProxy: false,
                freqShowStore: {
                    couponControlModal: false
                },
                selectVipUserTypeMap: {
                    allVipMember: true,
                    vipRankMember: false
                },
                vipLevelSelectMap: {},
                vipSelectSummitText: '',
                subUserGroupDigest: [],
                subVipGroupSelectUserCnt: 0,
                showVipSubGroup: false,
                hasRecoAct: false,
                recoActivity: null,
                hasRecoTopicAct: false,
                recoTopicActivity: null,
                sendAtFuture: false,
                sendTime: '',
                minSendTime: '',
                maxSendTime: '',
                _forbiddenPaidSms: true
            },
            onLoad() {
                this.initQuery();
                this.initData();
                this.$eventChannel.once(331, (e) => {
                    var { subUserGroupDigest: t } = e;
                    this.setData({
                        subUserGroupDigest: t
                    });
                });
            },
            initQuery() {
                this.setData({
                    _userGroupSn: this.$query.user_group_sn || '',
                    _userGroupName: this.$query.user_group_name || '',
                    _userGroupDesc: this.$query.user_group_desc || '',
                    _userCount: parseInt(this.$query.user_count, 10) || 0
                });
            },
            initData: (0, a._)(function () {
                var that = this;
                var { _userGroupName: t, _userGroupSn: i } = that;
                that.setData({
                    planName: '' + t + a.N.formatTime(Date.now(), 'YYYYMMddhhmmss'),
                    _isVipUser: parseInt(i, 10) === s.a7,
                    isLimitSn: 100 === parseInt(i, 10)
                });
                if (that.$getCurrentProxyUserNo()) {
                    that.setData({
                        isProxy: true
                    });
                }
                return (0, a.d)(
                    function () {
                        if (!that.isProxy) {
                            return (0, a.f)(that.createSmsAccount(), function (t) {
                                that.openAccountSuccess = t;
                            });
                        }
                    },
                    function () {
                        that.loadUserBaseConfig();
                        that.initRecoAct();
                        that.getCrmSmsGuideVisible();
                        that.loadUserGroupInfo();
                    }
                );
            }),
            loadUserBaseConfig: function () {
                var that = this;
                return (0, a.A)(s.a8, function (t) {
                    if (t && t.success) {
                        var {
                            nonWhiteListMaxCouponAmount: i,
                            nonWhiteListMaxDurationDays: s,
                            nonWhiteListMaxCost: n,
                            isMaxCouponAmountWhite: r,
                            isMaxDurationDaysWhite: o,
                            isMaxCostWhite: u
                        } = t.result || {};
                        var { isLimitSn: c } = that;
                        that.setData({
                            nonWhiteListMaxCouponAmount: i,
                            nonWhiteListMaxCouponAmountYuan: a.N.price(c ? 500 : i, 100),
                            nonWhiteListMaxDurationDays: s,
                            nonWhiteListMaxCost: n,
                            nonWhiteListMaxCostYuan: a.N.price(n, 100),
                            isMaxCouponAmountWhite: r,
                            isMaxDurationDaysWhite: o,
                            isMaxCostWhite: u
                        });
                    }
                });
            },
            initRecoAct: (0, a._)(function () {
                var that = this;
                return (0, a.f)(Promise.all([that.loadRecommendedFeeds(), that.loadRecommendedTopicAct()]).catch(a.e), function (t) {
                    var [a, i] = t;
                    that.setData({
                        hasRecoAct: !!a,
                        hasRecoTopicAct: !!i,
                        recoActivity: a || null,
                        recoTopicActivity: !a && i ? i : null
                    });
                });
            }),
            loadRecommendedFeeds: (0, a._)(function () {
                return (0, a.f)(
                    (0, s.a9)({
                        data: {
                            platform: 'xcx',
                            recommendMaxNum: 1
                        }
                    }),
                    function (e) {
                        if (e && e.success) {
                            var { activityFeeds: t = [] } = e.result || {};
                            var i = t[0];
                            return i
                                ? Object.assign(i, {
                                      createTime: a.N.formatTime(i.createdAt, 'MM月dd日'),
                                      goodsPriceRange:
                                          i.goodsMinPrice === i.goodsMaxPrice
                                              ? a.N.price(i.goodsMinPrice, 100)
                                              : a.N.price(i.goodsMinPrice, 100) + '-' + a.N.price(i.goodsMaxPrice, 100) || 0
                                  })
                                : void 0;
                        }
                    }
                );
            }),
            loadRecommendedTopicAct: (0, a._)(function () {
                var that = this;
                return (0, a.f)(that.h(), function (i) {
                    var { userNo: n } = i;
                    return (0, a.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, s.aa),
                                    {},
                                    {
                                        data: {
                                            pageNumber: 1,
                                            pageSize: 1,
                                            userNo: n
                                        }
                                    }
                                )
                            )
                            .catch(a.e),
                        function (e) {
                            if (e && e.success) {
                                var { activityTopicVolist: t = [] } = e.result || {};
                                return t[0];
                            }
                        }
                    );
                });
            }),
            createSmsAccount: function () {
                return (0, a.A)(s.ab, function (e) {
                    return !(!e || !e.success);
                });
            },
            loadSmsCost: (0, a._)(function () {
                var that = this;
                var { smsTemplate: t } = that;
                var i = t && t.templateId;
                var n = that.getSelectUserCnt();
                if (i && n) {
                    return (0, a.f)(
                        (0, s.v)({
                            data: {
                                templateId: i,
                                expectSendUserNum: n
                            }
                        }),
                        function (t) {
                            if (t && t.success) {
                                var {
                                    estimateSign: a = '',
                                    expectSmsCnt: i = 0,
                                    balanceSmsCnt: s = 0,
                                    fmtSmsUnitPrize: n = '',
                                    rechargeSmsCnt: r = 0,
                                    fmtRechargeAmount: o = ''
                                } = t.result || {};
                                that.setData({
                                    estimateSign: a,
                                    expectSmsCnt: i,
                                    balanceSmsCnt: s,
                                    fmtSmsUnitPrize: n,
                                    rechargeSmsCnt: r,
                                    fmtRechargeAmount: o
                                });
                            }
                        }
                    );
                }
            }),
            prepareRechargeSms: (0, a._)(function () {
                var that = this;
                var { estimateSign: i, smsTemplate: n, expectSmsCnt: r } = that;
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, s.ac),
                                {},
                                {
                                    data: {
                                        estimateSign: i,
                                        templateId: n.templateId,
                                        expectSendUserNum: r,
                                        clientType: 8
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (e) {
                        if (e && e.success) {
                            var { finTicket: a, rechargeId: i } = e.result || {};
                            that.setData({
                                rechargeId: i,
                                finTicket: a
                            });
                        }
                    }
                );
            }),
            loadUserGroupInfo: (0, a._)(function () {
                var that = this;
                var { _userGroupSn: t } = that;
                if (t) {
                    return (0, a.A)(s.ad, function (a) {
                        if (a && a.success) {
                            var { userGroupDigestList: i = [] } = a.result || {};
                            var s = i.find((e) => e.userGroupSn === Number(t));
                            if (s) {
                                that.setData({
                                    _forbiddenPaidSms: !!s.forbiddenPaidSms
                                });
                            }
                        }
                    });
                }
            }),
            handleCreate: (0, a.t)(
                (0, a._)(function () {
                    var that = this;
                    that.$click({
                        page_el_sn: 5275077
                    });
                    return (0, a.d)(
                        function () {
                            if (that.channelTypeMap[s.a4.SMS] && that.balanceSmsCnt < that.expectSmsCnt) {
                                return (0, a.a8)(that.prepareRechargeSms());
                            }
                        },
                        function () {
                            that.createOperationPlan();
                        }
                    );
                })
            ),
            createOperationPlan: (0, a.t)(
                (0, a._)(function () {
                    var that = this;
                    var {
                        planName: i,
                        _userGroupSn: n,
                        couponType: o,
                        couponThresholdYuan: u,
                        couponAmountYuan: c,
                        couponPeriod: p,
                        rechargeId: d,
                        smsTemplate: m,
                        channelTypeMap: l = {},
                        recoActivity: h = {},
                        recoTopicActivity: v = {},
                        _isVipUser: S,
                        vipLevelSelectMap: M,
                        selectVipUserTypeMap: C,
                        subUserGroupDigest: T,
                        sendAtFuture: f,
                        sendTime: g
                    } = that;
                    var y = r(u);
                    var A = r(c);
                    var b = {};
                    var N = Object.entries(l)
                        .filter((e) => {
                            var [t, a] = e;
                            return a;
                        })
                        .map((e) => {
                            var [t] = e;
                            return Number(t);
                        });
                    h && h.activityNo
                        ? Object.assign(b, {
                              promoteActivityNo: h.activityNo
                          })
                        : v &&
                          v.activityTopicNo &&
                          Object.assign(b, {
                              promoteActivityNo: v.activityTopicNo,
                              activityNoType: 1
                          });
                    if (N.includes(s.a4.SMS)) {
                        if (d) {
                            Object.assign(b, {
                                rechargeId: d
                            });
                        }
                        Object.assign(b, {
                            smsTemplateId: m.templateId
                        });
                    }
                    if (f) {
                        Object.assign(b, {
                            planSendAt: (0, a.bW)(g).getTime()
                        });
                    }
                    var _ = [n];
                    if (S) {
                        _ = (T || []).reduce((e, t) => {
                            var { userGroupSn: a } = t;
                            if (C.allVipMember || M[a]) {
                                e.push(a);
                            }
                            return e;
                        }, []);
                    }
                    return (0, a.f)(
                        (0, s.af)({
                            data: e(
                                {
                                    couponSource: s.ag.OWNER,
                                    operationType: s.ah.OWNER_COUPON_MINA,
                                    everyUserQuantity: 1,
                                    discountAmount: A,
                                    minAmount: o === s.a6.CASH_COUPON ? A : y,
                                    durationDays: p,
                                    planName: i,
                                    userGroupSnList: _,
                                    couponType: o,
                                    informType: N
                                },
                                b
                            )
                        }),
                        function (e) {
                            if (e && e.success) {
                                var { operationPlanId: i } = e.result || {};
                                that.setData({
                                    operationPlanId: i
                                });
                                l[s.a4.SMS] && that.balanceSmsCnt < that.expectSmsCnt && that.finTicket
                                    ? (that.hideConfirmModal(),
                                      that.$addNextShowCallback(() => {
                                          that.nvReloadCrmHistory(i, false);
                                      }),
                                      (0, a.O)({
                                          url: a.L.web,
                                          params: {
                                              src: s.ae + '?ticket=' + that.finTicket
                                          }
                                      }))
                                    : that.nvReloadCrmHistory(i);
                            }
                        }
                    );
                })
            ),
            nvReloadCrmHistory(e, t) {
                if (void 0 === t) {
                    t = true;
                }
                if (e) {
                    (0, a.dz)({
                        url: a.L.crmHistory,
                        params: {
                            create_success: t ? 1 : ''
                        }
                    });
                }
            },
            handleTabChange(e) {
                var { couponType: t } = (0, a.g)(e);
                this.setData({
                    couponType: t
                });
            },
            changePlanName(e) {
                var { value: t } = (0, a.g)(e);
                this.setData({
                    planName: t
                });
            },
            changeThreshold(e) {
                var { value: t } = (0, a.g)(e);
                this.setData({
                    couponThresholdYuan: t
                });
            },
            changeAmount(e) {
                var { value: t } = (0, a.g)(e);
                this.setData({
                    couponAmountYuan: t,
                    totalCost: this.getTotalCost(t),
                    totalCostYuan: a.N.price(this.getTotalCost(t), 100)
                });
            },
            changeAmountBlur(e) {
                var { value: t } = (0, a.g)(e);
                var i = new a.bN();
                i.add('shouldBePrice', t, '输入金额不正确');
                var s = i.validate();
                if (t && s) {
                    this.$showToast({
                        title: s
                    });
                }
            },
            changePeriod(e) {
                var { value: t } = (0, a.g)(e);
                this.setData({
                    couponPeriod: t
                });
            },
            getTotalCost(e) {
                var { _userCount: t = 0 } = this;
                var i = new a.bN();
                i.add('shouldBePrice', e, '输入金额不正确');
                return i.validate() ? 0 : t * r(e);
            },
            handleChangeChannel(e) {
                var { type: i } = (0, a.g)(e);
                if (i !== s.a4.SYSTEM_INFORM) {
                    if (i !== s.a4.SMS || (!this.isProxy && !this._forbiddenPaidSms)) {
                        var n = !this.channelTypeMap[i];
                        this.setData(t({}, 'channelTypeMap.' + i, n));
                        if (i === s.a4.SMS && n && !this.smsTemplate) {
                            this.navToAddMsg();
                        }
                    }
                } else {
                    this.$showToast({
                        title: '默认通知方式不可取消'
                    });
                }
            },
            validateSubmit() {
                var {
                    couponType: e,
                    couponAmountYuan: t,
                    couponThresholdYuan: i,
                    couponPeriod: n,
                    isMaxCostWhite: r,
                    isMaxDurationDaysWhite: o,
                    isMaxCouponAmountWhite: u,
                    MAX_COUPON_AMOUNT_WHITE_YUAN: c,
                    nonWhiteListMaxCostYuan: p,
                    nonWhiteListMaxCouponAmountYuan: d,
                    nonWhiteListMaxDurationDays: m,
                    totalCostYuan: l,
                    planName: h,
                    channelTypeMap: v = {},
                    smsTemplate: S,
                    selectVipUserTypeMap: M,
                    vipLevelSelectMap: C,
                    sendAtFuture: T,
                    sendTime: f,
                    isLimitSn: g
                } = this;
                var y = new a.bN();
                var A = u ? c : d;
                var b = o ? 365 : m;
                y.add('required', h, '请输入计划名称');
                y.add('maxLength', h, 20, '计划名称不能超过20个字');
                if (M.vipRankMember) {
                    var N = Object.keys(C || {}).filter((e) => C[e]);
                    y.add('minLength', N, 1, '请选择运营人群');
                }
                y.add('required', t, '请输入金额');
                y.add('shouldBePrice', t, '输入金额不正确');
                g || y.add('maxValue', t, A, '输入金额不能大于' + A + '元');
                if (e === s.a6.DISCOUNT_COUPON) {
                    y.add('required', i, '请输入满减金额');
                    y.add('shouldBePrice', i, '输入满减金额不正确');
                    y.add('moreThan', i, parseFloat(t), '满减金额必须大于优惠金额');
                }
                y.add('required', n, '请输入有效期');
                y.add('onlyPositiveNumber', n, '有效期期必须是正整数');
                y.add('maxValue', n, b, '有效期最多' + b + '天，如需延长请联系客服');
                r || y.add('maxValue', l, parseFloat(p), '您当前的运营成本过高，请降低优惠券金额或联系城市经理开通发送特权');
                g || y.add('maxValue', this.getSelectUserCnt(), 50000, '单次运营人群数量上限为50000，可拆分不同等级会员进行运营');
                if (v[s.a4.SMS]) {
                    y.add('required', S, '您已选择短信通知，请添加短信内容');
                }
                if (T) {
                    y.add('minValue', (0, a.bW)(f).getTime(), Date.now(), '定时发送时间不能早于当前时间');
                }
                if (g) {
                    y.add('minValue', t, 5, '单个金额不能低于5元');
                }
                var _ = y.validate();
                return (
                    !_ ||
                    (this.$showToast({
                        title: _
                    }),
                    false)
                );
            },
            handleSubmit: (0, a._)(function () {
                var that = this;
                if (that.validateSubmit()) {
                    var { couponType: t, couponThresholdYuan: i, couponAmountYuan: n } = that;
                    var r = t === s.a6.DISCOUNT_COUPON;
                    return (0, a.f)(
                        r && that.aP(i, n),
                        function (t) {
                            (r && !t) || that.showConfirmModal();
                        },
                        !r
                    );
                }
            }),
            showConfirmModal() {
                this.setData({
                    confirmModalVisible: true
                });
            },
            hideConfirmModal() {
                this.setData({
                    confirmModalVisible: false
                });
            },
            handleImprCreateOperationPlan() {
                this.$impr({
                    page_el_sn: 5275076
                });
            },
            navToDefaultMsgPreview() {
                (0, a.T)({
                    pageName: 'ktt_default_msg_preview',
                    params: {
                        is_new_version: 1
                    }
                });
            },
            navToAddMsg() {
                var that = this;
                this.$eventChannel.emitPromise(268, {
                    template: this.smsTemplate,
                    expectSendUserNum: this.getSelectUserCnt()
                });
                this.$eventChannel.cancel(267);
                this.$eventChannel.once(
                    267,
                    (0, a._)(function (t) {
                        var { template: i } = t;
                        if (i) {
                            that.setData({
                                smsTemplate: i
                            });
                            return (0, a.d)(
                                function () {
                                    if (!that.openAccountSuccess) {
                                        return (0, a.f)(that.createSmsAccount(), function (t) {
                                            that.openAccountSuccess = t;
                                        });
                                    }
                                },
                                function () {
                                    that.loadSmsCost();
                                }
                            );
                        }
                    })
                );
                (0, a.O)({
                    url: a.L.addMsg
                });
            },
            showSmsAccountHint() {
                this.$showModal({
                    content: '历史发送失败的短信条数会归还到账户余额',
                    showCancel: false,
                    confirmText: '知道了'
                });
            },
            getSelectUserCnt() {
                var { _isVipUser: e, _userCount: t, subVipGroupSelectUserCnt: a, selectVipUserTypeMap: i } = this;
                return e ? (i.allVipMember ? t : a) : t;
            },
            getCrmSmsGuideVisible: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    that.getCloudStorage(44).catch(() => {}),
                    function (t) {
                        var { shown: a } = t || {};
                        that.setData({
                            shownCrmSmsGuideVisible: !a
                        });
                    }
                );
            }),
            setCrmSmsGuideVisible() {
                this.setCloudStorage({
                    scene: 44,
                    data: {
                        shown: true
                    }
                });
            },
            hideCrmSmsGuide() {
                this.setData({
                    shownCrmSmsGuideVisible: false
                });
                this.setCrmSmsGuideVisible();
            },
            handleImprCrmSmsGuide() {
                this.$impr({
                    page_el_sn: 5802023
                });
            },
            emptyMove() {},
            selectVipUserType(e) {
                var { type: t } = (0, a.g)(e);
                var { selectVipUserTypeMap: i } = this;
                if (i !== t) {
                    Object.keys(i).forEach((e) => {
                        e !== t ? (i[e] = false) : (i[t] = true);
                    });
                    this.setData({
                        selectVipUserTypeMap: i,
                        vipLevelSelectMap: {},
                        subVipGroupSelectUserCnt: 0,
                        showVipSubGroup: i.vipRankMember
                    });
                    this.loadSmsCost();
                }
            },
            toggleVipSubGroupList() {
                this.setData({
                    showVipSubGroup: !this.showVipSubGroup
                });
            },
            selectVipLevel(e) {
                var { userGroupSn: i, disable: s } = (0, a.g)(e);
                if (!s) {
                    var n = this.vipLevelSelectMap[i];
                    var { selectVipUserTypeMap: r } = this;
                    if (r.allVipMember) {
                        r.allVipMember = false;
                        r.vipRankMember = true;
                    }
                    this.setData(t(t(t({}, 'vipLevelSelectMap.' + i, !n), 'selectVipUserTypeMap', r), 'showVipSubGroup', r.vipRankMember));
                    this.genSelectVipSummitText();
                    this.loadSmsCost();
                }
            },
            genSelectVipSummitText() {
                var { _isVipUser: e, selectVipUserTypeMap: t, vipLevelSelectMap: a, subUserGroupDigest: i } = this;
                if (e && t.vipRankMember) {
                    var { vipList: s, totalCnt: n } = (i || []).reduce(
                        (e, t) => {
                            var { userGroupSn: i, userCount: s, userGroupName: n } = t;
                            if (a[i]) {
                                e.vipList.push(n);
                                e.totalCnt += s;
                            }
                            return e;
                        },
                        {
                            vipList: [],
                            totalCnt: 0
                        }
                    );
                    this.setData({
                        vipSelectSummitText: s.join('/') + '会员用户(共' + n + '人)',
                        subVipGroupSelectUserCnt: n
                    });
                }
            },
            onRecoActivityChange(e) {
                var { recoActivity: t } = (0, a.g)(e);
                this.setData({
                    recoActivity: t
                });
            },
            onRecoTopicActivityChange(e) {
                var { recoTopicActivity: t } = (0, a.g)(e);
                this.setData({
                    recoTopicActivity: t
                });
            },
            selectSendNow() {
                this.setData({
                    sendAtFuture: false,
                    sendTime: ''
                });
            },
            selectSendAtFuture() {
                var e = this.getNearestHour();
                this.setData({
                    sendAtFuture: true,
                    sendTime: a.N.formatTime(e, 'YYYY/MM/dd hh:mm'),
                    minSendTime: a.N.formatTime(e, 'YYYY/MM/dd hh:mm'),
                    maxSendTime: a.N.formatTime(e + 604800000, 'YYYY/MM/dd hh:mm')
                });
            },
            getNearestHour() {
                var e = (0, a.cX)();
                return (0, a.dA)(e.year, e.month, e.date, e.hours + 1);
            },
            changeSendTime(e) {
                var { value: t } = (0, a.g)(e);
                var i = t.replace(/-/g, '/');
                this.setData({
                    sendTime: i
                });
            },
            openBalanceExplainModal() {
                this.$showModal({
                    content: '历史发送失败的短信条数会归还到账户余额',
                    showCancel: false,
                    confirmText: '我知道了',
                    isInPage: true
                });
            },
            frowardSmsLog() {
                (0, a.O)({
                    url: a.L.smsRechargeLog
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/createCrmProject/createCrmProject.js'
    }
);
require('./packageToB/pages/createCrmProject/createCrmProject.js');
