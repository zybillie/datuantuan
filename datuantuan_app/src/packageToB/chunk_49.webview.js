$gwx7_XC_58 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_58 || [];
        function gz$gwx7_XC_58_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '运营计划详情']);
                Z([3, 'fo']);
                Z([3, 'a8x']);
                Z([3, 't']);
                Z([a, [[7], [3, 'planName']]]);
                Z([3, 'dl']);
                Z([a, [[7], [3, 'planUserPkgName']], [3, '('], [[7], [3, 'planUserPkgDesc']], [3, '，共'], [[7], [3, 'planUserPkgCount']], [3, '人)']]);
                Z([3, 'a6l']);
                Z([a, [3, '创建时间：'], [[7], [3, 'createdAtStr']]]);
                Z([3, 'gh_']);
                Z([a, [3, '发送时间：'], [[7], [3, 'sendAtStr']]]);
                Z([
                    a,
                    [3, 'em6 '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'status']],
                                [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'PAY_FAILED']]
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'status']],
                                [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'PAYING']]
                            ]
                        ],
                        [1, 'bw8'],
                        [1, '']
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'PLAN_STATUS_MAP']], [[7], [3, 'status']]]]);
                Z([3, 'kk']);
                Z([3, 'j0']);
                Z([3, 'akf']);
                Z([3, 'g5']);
                Z([3, 'eo']);
                Z([3, '¥']);
                Z([a, [[6], [[7], [3, 'couponPlan']], [3, 'discountAmountYuan']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'couponPlan']], [3, 'couponType']],
                    [[6], [[7], [3, 'COUPON_TYPE']], [3, 'CASH_COUPON']]
                ]);
                Z(z[6]);
                Z([3, '无门槛']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'couponPlan']], [3, 'couponType']],
                    [[6], [[7], [3, 'COUPON_TYPE']], [3, 'DISCOUNT_COUPON']]
                ]);
                Z(z[6]);
                Z([a, [3, '满'], [[6], [[7], [3, 'couponPlan']], [3, 'minAmountYuan']], [3, '元可用']]);
                Z([3, 'akm']);
                Z([3, 'a8c']);
                Z([3, '团员专属优惠券']);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'couponPlan']], [3, 'formattedMaxExpiredTime']]
                    ]
                ]);
                Z([3, 'kp']);
                Z([a, [[6], [[7], [3, 'couponPlan']], [3, 'formattedMaxExpiredTime']], [3, '前可使用']]);
                Z([3, 'ko']);
                Z([a, [3, '仅限“'], [[7], [3, 'nickname']], [3, '”团购使用']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'INIT']]
                    ],
                    [[7], [3, 'showDelete']]
                ]);
                Z([3, 'ak4']);
                Z([3, 'deleteDetail']);
                Z([3, 'btn']);
                Z([3, 'mini']);
                Z([3, ' 删除运营计划 ']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'promoteActivityVo']],
                    [[6], [[7], [3, 'promoteActivityVo']], [3, 'createdAt']]
                ]);
                Z([3, 'gkt']);
                Z([3, 'gjo']);
                Z(z[4]);
                Z([3, '团购推荐']);
                Z([3, 'e9e']);
                Z([[7], [3, 'isTopicAct']]);
                Z([[7], [3, 'promoteActivityVo']]);
                Z([3, 'tr']);
                Z([3, 'cln']);
                Z([a, [[6], [[7], [3, 'promoteActivityVo']], [3, 'activityTitle']]]);
                Z([3, 'gku']);
                Z([3, 'ep']);
                Z(z[18]);
                Z(z[19]);
                Z(z[17]);
                Z([a, [[6], [[7], [3, 'promoteActivityVo']], [3, 'goodsPriceRange']]]);
                Z([3, 'ad3']);
                Z([a, [[6], [[7], [3, 'promoteActivityVo']], [3, 'createTime']]]);
                Z([3, 'clo']);
                Z([[6], [[7], [3, 'promoteActivityVo']], [3, 'goodsPicList']]);
                Z([3, 'index']);
                Z([3, 'a0i']);
                Z([3, 'aco']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'item']]);
                Z([3, 'gkv']);
                Z(z[4]);
                Z([3, '通知渠道']);
                Z([3, 'gkw']);
                Z([[7], [3, 'informType']]);
                Z([3, 'item']);
                Z([3, 'eqj']);
                Z(z[72]);
                Z([3, 'gkx']);
                Z([3, 'channel-item-name']);
                Z([a, [[6], [[7], [3, 'CHANNEL_TYPE_MAP']], [[7], [3, 'item']]]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'item']],
                    [[6], [[7], [3, 'CHANNEL_TYPE_ENUM']], [3, 'SMS']]
                ]);
                Z([3, 'gky']);
                Z([3, 'sms-count']);
                Z([a, [3, '计划发送：'], z[7][5], [3, '条']]);
                Z([3, 'gkz']);
                Z([a, [3, '短信内容：'], [[7], [3, 'smsPaidContent']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'SUCCESS']]
                ]);
                Z([3, 'gk0']);
                Z([3, 'gk1']);
                Z(z[4]);
                Z([3, '运营效果']);
                Z(z[6]);
                Z([a, [[7], [3, 'updateTime']]]);
                Z([3, 'gk2']);
                Z([3, 'gk3']);
                Z(z[17]);
                Z(z[18]);
                Z(z[19]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'planResultData']], [3, 'totalPayAmountYuan']],
                        [1, 0]
                    ]
                ]);
                Z(z[6]);
                Z([3, '订单支付金额']);
                Z(z[92]);
                Z(z[17]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'planResultData']], [3, 'paidOrderCount']],
                        [1, 0]
                    ]
                ]);
                Z(z[6]);
                Z([3, '订单数']);
                Z(z[92]);
                Z(z[17]);
                Z(z[18]);
                Z(z[19]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'planResultData']], [3, 'discountAmountYuan']],
                        [1, 0]
                    ]
                ]);
                Z(z[6]);
                Z([3, '优惠总金额']);
                Z(z[92]);
                Z(z[17]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'planResultData']], [3, 'roi']],
                        [1, 0]
                    ]
                ]);
                Z(z[6]);
                Z([3, '投入产出比']);
                Z([3, 'gk4']);
                Z([3, 'beq']);
                Z(z[17]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'planTransformData']], [3, 'couponSendUserCount']],
                        [1, 0]
                    ]
                ]);
                Z(z[6]);
                Z([3, '优惠券发送人数']);
                Z(z[117]);
                Z(z[17]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'planTransformData']], [3, 'usedUserCount']],
                        [1, 0]
                    ]
                ]);
                Z(z[6]);
                Z([3, '优惠券使用人数']);
                Z(z[117]);
                Z(z[17]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'planTransformData']], [3, 'usage']],
                        [1, 0]
                    ],
                    [3, '%']
                ]);
                Z(z[6]);
                Z([3, '使用比例']);
                Z(z[117]);
                Z(z[17]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'planUserData']], [3, 'newUserCount']],
                        [1, 0]
                    ]
                ]);
                Z(z[6]);
                Z([3, '用券新用户数']);
                Z(z[117]);
                Z(z[17]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'planUserData']], [3, 'oldUserCount']],
                        [1, 0]
                    ]
                ]);
                Z(z[6]);
                Z([3, '用券老用户数']);
                Z([3, 'gk5']);
                Z(z[117]);
                Z(z[17]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'smsSendData']], [3, 'successCnt']],
                        [1, 0]
                    ]
                ]);
                Z(z[6]);
                Z([3, '发送成功短信数']);
                Z(z[117]);
                Z(z[17]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'smsSendData']], [3, 'failedCnt']],
                        [1, 0]
                    ]
                ]);
                Z(z[6]);
                Z([3, '发送失败短信数 ']);
                Z([3, 'showFailSmsHint']);
                Z([3, 'cvy']);
                Z(z[117]);
                Z(z[17]);
                Z(z[18]);
                Z(z[19]);
                Z(z[18]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'smsSendData']], [3, 'costCntYuan']],
                        [1, 0]
                    ]
                ]);
                Z(z[6]);
                Z([3, '短信充值金额 ']);
                Z([3, 'showSmsCostHint']);
                Z(z[154]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'SUCCESS']]
                    ],
                    [[7], [3, 'showDetailButton']]
                ]);
                Z([3, 'gk6']);
                Z(z[4]);
                Z([3, 'r7']);
                Z([3, 'lj']);
                Z([3, '优惠券使用详情']);
                Z([[7], [3, 'updateTime']]);
                Z(z[6]);
                Z([a, z[90][1]]);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'curCouponStatus']],
                        [[6], [[7], [3, 'COUPON_STATUS_ENUM']], [3, 'ALL']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'curCouponStatus']],
                        [[6], [[7], [3, 'COUPON_STATUS_ENUM']], [3, 'UNUSED']]
                    ]
                ]);
                Z([3, 'handleRemind']);
                Z([3, 'aab']);
                Z([3, 'share']);
                Z([3, '提醒团员使用']);
                Z([3, 'een']);
                Z([[7], [3, 'FILTER_OPTIONS']]);
                Z(z[62]);
                Z([3, 'handleChangeCouponStatus']);
                Z([
                    a,
                    [3, 'cp5 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'type']],
                            [[7], [3, 'curCouponStatus']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'label']], [3, ' ']]);
                Z([[6], [[7], [3, 'couponUseDetailList']], [3, 'length']]);
                Z([3, 'loadUserUseDetail']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([1, 100]);
                Z([[7], [3, 'couponUseDetailList']]);
                Z([3, 'ack']);
                Z([3, 'd5p']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'j']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([3, 'by2']);
                Z([a, [[6], [[7], [3, 'COUPON_STATUS_TEXT']], [[6], [[7], [3, 'item']], [3, 'status']]]]);
                Z([3, 'tt']);
                Z([3, '暂无数据']);
                Z([3, '#fff']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'status']],
                        [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'PAYING']]
                    ],
                    [1, 164],
                    [1, 0]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'PLAN_STATUS_ENUM']], [3, 'PAYING']]
                ]);
                Z([3, 'cy5']);
                Z([3, 'prepareRechargeSms']);
                Z([3, 'b4o']);
                Z([3, '去支付']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_58 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_58 = true;
        var x = ['./packageToB/pages/crmProjectDetail/crmProjectDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_58_1();
            var lO9E = _n('r');
            _rz(z, lO9E, 'style', 0, e, s, gg);
            var xU9E = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lO9E, xU9E);
            var oV9E = _n('v');
            _rz(z, oV9E, 'class', 2, e, s, gg);
            var fW9E = _n('v');
            _rz(z, fW9E, 'class', 3, e, s, gg);
            var cX9E = _n('v');
            _rz(z, cX9E, 'class', 4, e, s, gg);
            var hY9E = _oz(z, 5, e, s, gg);
            _(cX9E, hY9E);
            _(fW9E, cX9E);
            var oZ9E = _n('v');
            _rz(z, oZ9E, 'class', 6, e, s, gg);
            var c19E = _oz(z, 7, e, s, gg);
            _(oZ9E, c19E);
            _(fW9E, oZ9E);
            var o29E = _n('v');
            _rz(z, o29E, 'class', 8, e, s, gg);
            var l39E = _oz(z, 9, e, s, gg);
            _(o29E, l39E);
            _(fW9E, o29E);
            var a49E = _n('v');
            _rz(z, a49E, 'class', 10, e, s, gg);
            var t59E = _oz(z, 11, e, s, gg);
            _(a49E, t59E);
            _(fW9E, a49E);
            _(oV9E, fW9E);
            var e69E = _n('v');
            _rz(z, e69E, 'class', 12, e, s, gg);
            var b79E = _oz(z, 13, e, s, gg);
            _(e69E, b79E);
            _(oV9E, e69E);
            _(lO9E, oV9E);
            var o89E = _n('v');
            _rz(z, o89E, 'class', 14, e, s, gg);
            var x99E = _n('v');
            _rz(z, x99E, 'class', 15, e, s, gg);
            var o09E = _n('v');
            _rz(z, o09E, 'class', 16, e, s, gg);
            var cB0E = _n('v');
            _rz(z, cB0E, 'class', 17, e, s, gg);
            var hC0E = _n('text');
            _rz(z, hC0E, 'class', 18, e, s, gg);
            var oD0E = _oz(z, 19, e, s, gg);
            _(hC0E, oD0E);
            _(cB0E, hC0E);
            var cE0E = _n('text');
            var oF0E = _oz(z, 20, e, s, gg);
            _(cE0E, oF0E);
            _(cB0E, cE0E);
            _(o09E, cB0E);
            var fA0E = _v();
            _(o09E, fA0E);
            if (_oz(z, 21, e, s, gg)) {
                fA0E.wxVkey = 1;
                var lG0E = _n('v');
                _rz(z, lG0E, 'class', 22, e, s, gg);
                var aH0E = _oz(z, 23, e, s, gg);
                _(lG0E, aH0E);
                _(fA0E, lG0E);
            } else if (_oz(z, 24, e, s, gg)) {
                fA0E.wxVkey = 2;
                var tI0E = _n('v');
                _rz(z, tI0E, 'class', 25, e, s, gg);
                var eJ0E = _oz(z, 26, e, s, gg);
                _(tI0E, eJ0E);
                _(fA0E, tI0E);
            }
            fA0E.wxXCkey = 1;
            _(x99E, o09E);
            var bK0E = _n('v');
            _rz(z, bK0E, 'class', 27, e, s, gg);
            var xM0E = _n('v');
            _rz(z, xM0E, 'class', 28, e, s, gg);
            var oN0E = _oz(z, 29, e, s, gg);
            _(xM0E, oN0E);
            _(bK0E, xM0E);
            var oL0E = _v();
            _(bK0E, oL0E);
            if (_oz(z, 30, e, s, gg)) {
                oL0E.wxVkey = 1;
                var fO0E = _n('v');
                _rz(z, fO0E, 'class', 31, e, s, gg);
                var cP0E = _oz(z, 32, e, s, gg);
                _(fO0E, cP0E);
                _(oL0E, fO0E);
            }
            var hQ0E = _n('v');
            _rz(z, hQ0E, 'class', 33, e, s, gg);
            var oR0E = _oz(z, 34, e, s, gg);
            _(hQ0E, oR0E);
            _(bK0E, hQ0E);
            oL0E.wxXCkey = 1;
            _(x99E, bK0E);
            _(o89E, x99E);
            _(lO9E, o89E);
            var aP9E = _v();
            _(lO9E, aP9E);
            if (_oz(z, 35, e, s, gg)) {
                aP9E.wxVkey = 1;
                var cS0E = _n('v');
                _rz(z, cS0E, 'class', 36, e, s, gg);
                var oT0E = _mz(z, 'button', ['bindtap', 37, 'class', 1, 'size', 2], [], e, s, gg);
                var lU0E = _oz(z, 40, e, s, gg);
                _(oT0E, lU0E);
                _(cS0E, oT0E);
                _(aP9E, cS0E);
            }
            var tQ9E = _v();
            _(lO9E, tQ9E);
            if (_oz(z, 41, e, s, gg)) {
                tQ9E.wxVkey = 1;
                var aV0E = _n('v');
                _rz(z, aV0E, 'class', 42, e, s, gg);
                var tW0E = _n('v');
                _rz(z, tW0E, 'class', 43, e, s, gg);
                var eX0E = _n('v');
                _rz(z, eX0E, 'class', 44, e, s, gg);
                var bY0E = _oz(z, 45, e, s, gg);
                _(eX0E, bY0E);
                _(tW0E, eX0E);
                _(aV0E, tW0E);
                var oZ0E = _n('v');
                _rz(z, oZ0E, 'class', 46, e, s, gg);
                var x10E = _v();
                _(oZ0E, x10E);
                if (_oz(z, 47, e, s, gg)) {
                    x10E.wxVkey = 1;
                    var o20E = _n('ny');
                    _rz(z, o20E, 'item', 48, e, s, gg);
                    _(x10E, o20E);
                } else {
                    x10E.wxVkey = 2;
                    var f30E = _n('v');
                    _rz(z, f30E, 'class', 49, e, s, gg);
                    var c40E = _n('v');
                    _rz(z, c40E, 'class', 50, e, s, gg);
                    var h50E = _oz(z, 51, e, s, gg);
                    _(c40E, h50E);
                    _(f30E, c40E);
                    var o60E = _n('v');
                    _rz(z, o60E, 'class', 52, e, s, gg);
                    var c70E = _n('v');
                    _rz(z, c70E, 'class', 53, e, s, gg);
                    var o80E = _n('text');
                    _rz(z, o80E, 'class', 54, e, s, gg);
                    var l90E = _oz(z, 55, e, s, gg);
                    _(o80E, l90E);
                    _(c70E, o80E);
                    var a00E = _n('text');
                    _rz(z, a00E, 'class', 56, e, s, gg);
                    var tAAF = _oz(z, 57, e, s, gg);
                    _(a00E, tAAF);
                    _(c70E, a00E);
                    _(o60E, c70E);
                    var eBAF = _n('v');
                    _rz(z, eBAF, 'class', 58, e, s, gg);
                    var bCAF = _oz(z, 59, e, s, gg);
                    _(eBAF, bCAF);
                    _(o60E, eBAF);
                    _(f30E, o60E);
                    var oDAF = _n('v');
                    _rz(z, oDAF, 'class', 60, e, s, gg);
                    var xEAF = _v();
                    _(oDAF, xEAF);
                    var oFAF = function (cHAF, fGAF, hIAF, gg) {
                        var cKAF = _n('v');
                        _rz(z, cKAF, 'class', 63, cHAF, fGAF, gg);
                        var oLAF = _mz(z, 'g', ['externalClass', 64, 'mode', 1, 'src', 2], [], cHAF, fGAF, gg);
                        _(cKAF, oLAF);
                        _(hIAF, cKAF);
                        return hIAF;
                    };
                    xEAF.wxXCkey = 4;
                    _2z(z, 61, oFAF, e, s, gg, xEAF, 'item', 'index', 'index');
                    _(f30E, oDAF);
                    _(x10E, f30E);
                }
                x10E.wxXCkey = 1;
                x10E.wxXCkey = 3;
                x10E.wxXCkey = 3;
                _(aV0E, oZ0E);
                _(tQ9E, aV0E);
            }
            var lMAF = _n('v');
            _rz(z, lMAF, 'class', 67, e, s, gg);
            var aNAF = _n('v');
            _rz(z, aNAF, 'class', 68, e, s, gg);
            var tOAF = _oz(z, 69, e, s, gg);
            _(aNAF, tOAF);
            _(lMAF, aNAF);
            var ePAF = _n('v');
            _rz(z, ePAF, 'class', 70, e, s, gg);
            var bQAF = _v();
            _(ePAF, bQAF);
            var oRAF = function (oTAF, xSAF, fUAF, gg) {
                var hWAF = _n('v');
                _rz(z, hWAF, 'class', 73, oTAF, xSAF, gg);
                var cYAF = _n('v');
                _rz(z, cYAF, 'class', 74, oTAF, xSAF, gg);
                var oZAF = _n('v');
                _rz(z, oZAF, 'class', 75, oTAF, xSAF, gg);
                _(cYAF, oZAF);
                var l1AF = _n('v');
                _rz(z, l1AF, 'class', 76, oTAF, xSAF, gg);
                var a2AF = _oz(z, 77, oTAF, xSAF, gg);
                _(l1AF, a2AF);
                _(cYAF, l1AF);
                _(hWAF, cYAF);
                var oXAF = _v();
                _(hWAF, oXAF);
                if (_oz(z, 78, oTAF, xSAF, gg)) {
                    oXAF.wxVkey = 1;
                    var t3AF = _n('v');
                    _rz(z, t3AF, 'class', 79, oTAF, xSAF, gg);
                    var e4AF = _n('v');
                    _rz(z, e4AF, 'class', 80, oTAF, xSAF, gg);
                    var b5AF = _oz(z, 81, oTAF, xSAF, gg);
                    _(e4AF, b5AF);
                    _(t3AF, e4AF);
                    var o6AF = _n('v');
                    _rz(z, o6AF, 'class', 82, oTAF, xSAF, gg);
                    var x7AF = _oz(z, 83, oTAF, xSAF, gg);
                    _(o6AF, x7AF);
                    _(t3AF, o6AF);
                    _(oXAF, t3AF);
                }
                oXAF.wxXCkey = 1;
                _(fUAF, hWAF);
                return fUAF;
            };
            bQAF.wxXCkey = 2;
            _2z(z, 71, oRAF, e, s, gg, bQAF, 'item', 'index', 'item');
            _(lMAF, ePAF);
            _(lO9E, lMAF);
            var eR9E = _v();
            _(lO9E, eR9E);
            if (_oz(z, 84, e, s, gg)) {
                eR9E.wxVkey = 1;
                var o8AF = _n('v');
                _rz(z, o8AF, 'class', 85, e, s, gg);
                var f9AF = _n('v');
                _rz(z, f9AF, 'class', 86, e, s, gg);
                var c0AF = _n('v');
                _rz(z, c0AF, 'class', 87, e, s, gg);
                var hABF = _oz(z, 88, e, s, gg);
                _(c0AF, hABF);
                _(f9AF, c0AF);
                var oBBF = _n('v');
                _rz(z, oBBF, 'class', 89, e, s, gg);
                var cCBF = _oz(z, 90, e, s, gg);
                _(oBBF, cCBF);
                _(f9AF, oBBF);
                _(o8AF, f9AF);
                var oDBF = _n('v');
                _rz(z, oDBF, 'class', 91, e, s, gg);
                var lEBF = _n('v');
                _rz(z, lEBF, 'class', 92, e, s, gg);
                var aFBF = _n('v');
                _rz(z, aFBF, 'class', 93, e, s, gg);
                var tGBF = _n('text');
                _rz(z, tGBF, 'class', 94, e, s, gg);
                var eHBF = _oz(z, 95, e, s, gg);
                _(tGBF, eHBF);
                _(aFBF, tGBF);
                var bIBF = _n('text');
                var oJBF = _oz(z, 96, e, s, gg);
                _(bIBF, oJBF);
                _(aFBF, bIBF);
                _(lEBF, aFBF);
                var xKBF = _n('v');
                _rz(z, xKBF, 'class', 97, e, s, gg);
                var oLBF = _oz(z, 98, e, s, gg);
                _(xKBF, oLBF);
                _(lEBF, xKBF);
                _(oDBF, lEBF);
                var fMBF = _n('v');
                _rz(z, fMBF, 'class', 99, e, s, gg);
                var cNBF = _n('v');
                _rz(z, cNBF, 'class', 100, e, s, gg);
                var hOBF = _oz(z, 101, e, s, gg);
                _(cNBF, hOBF);
                _(fMBF, cNBF);
                var oPBF = _n('v');
                _rz(z, oPBF, 'class', 102, e, s, gg);
                var cQBF = _oz(z, 103, e, s, gg);
                _(oPBF, cQBF);
                _(fMBF, oPBF);
                _(oDBF, fMBF);
                var oRBF = _n('v');
                _rz(z, oRBF, 'class', 104, e, s, gg);
                var lSBF = _n('v');
                _rz(z, lSBF, 'class', 105, e, s, gg);
                var aTBF = _n('text');
                _rz(z, aTBF, 'class', 106, e, s, gg);
                var tUBF = _oz(z, 107, e, s, gg);
                _(aTBF, tUBF);
                _(lSBF, aTBF);
                var eVBF = _n('text');
                var bWBF = _oz(z, 108, e, s, gg);
                _(eVBF, bWBF);
                _(lSBF, eVBF);
                _(oRBF, lSBF);
                var oXBF = _n('v');
                _rz(z, oXBF, 'class', 109, e, s, gg);
                var xYBF = _oz(z, 110, e, s, gg);
                _(oXBF, xYBF);
                _(oRBF, oXBF);
                _(oDBF, oRBF);
                var oZBF = _n('v');
                _rz(z, oZBF, 'class', 111, e, s, gg);
                var f1BF = _n('v');
                _rz(z, f1BF, 'class', 112, e, s, gg);
                var c2BF = _n('text');
                var h3BF = _oz(z, 113, e, s, gg);
                _(c2BF, h3BF);
                _(f1BF, c2BF);
                _(oZBF, f1BF);
                var o4BF = _n('v');
                _rz(z, o4BF, 'class', 114, e, s, gg);
                var c5BF = _oz(z, 115, e, s, gg);
                _(o4BF, c5BF);
                _(oZBF, o4BF);
                _(oDBF, oZBF);
                _(o8AF, oDBF);
                var o6BF = _n('v');
                _rz(z, o6BF, 'class', 116, e, s, gg);
                var l7BF = _n('v');
                _rz(z, l7BF, 'class', 117, e, s, gg);
                var a8BF = _n('v');
                _rz(z, a8BF, 'class', 118, e, s, gg);
                var t9BF = _oz(z, 119, e, s, gg);
                _(a8BF, t9BF);
                _(l7BF, a8BF);
                var e0BF = _n('v');
                _rz(z, e0BF, 'class', 120, e, s, gg);
                var bACF = _oz(z, 121, e, s, gg);
                _(e0BF, bACF);
                _(l7BF, e0BF);
                _(o6BF, l7BF);
                var oBCF = _n('v');
                _rz(z, oBCF, 'class', 122, e, s, gg);
                var xCCF = _n('v');
                _rz(z, xCCF, 'class', 123, e, s, gg);
                var oDCF = _oz(z, 124, e, s, gg);
                _(xCCF, oDCF);
                _(oBCF, xCCF);
                var fECF = _n('v');
                _rz(z, fECF, 'class', 125, e, s, gg);
                var cFCF = _oz(z, 126, e, s, gg);
                _(fECF, cFCF);
                _(oBCF, fECF);
                _(o6BF, oBCF);
                var hGCF = _n('v');
                _rz(z, hGCF, 'class', 127, e, s, gg);
                var oHCF = _n('v');
                _rz(z, oHCF, 'class', 128, e, s, gg);
                var cICF = _oz(z, 129, e, s, gg);
                _(oHCF, cICF);
                _(hGCF, oHCF);
                var oJCF = _n('v');
                _rz(z, oJCF, 'class', 130, e, s, gg);
                var lKCF = _oz(z, 131, e, s, gg);
                _(oJCF, lKCF);
                _(hGCF, oJCF);
                _(o6BF, hGCF);
                var aLCF = _n('v');
                _rz(z, aLCF, 'class', 132, e, s, gg);
                var tMCF = _n('v');
                _rz(z, tMCF, 'class', 133, e, s, gg);
                var eNCF = _oz(z, 134, e, s, gg);
                _(tMCF, eNCF);
                _(aLCF, tMCF);
                var bOCF = _n('v');
                _rz(z, bOCF, 'class', 135, e, s, gg);
                var oPCF = _oz(z, 136, e, s, gg);
                _(bOCF, oPCF);
                _(aLCF, bOCF);
                _(o6BF, aLCF);
                var xQCF = _n('v');
                _rz(z, xQCF, 'class', 137, e, s, gg);
                var oRCF = _n('v');
                _rz(z, oRCF, 'class', 138, e, s, gg);
                var fSCF = _oz(z, 139, e, s, gg);
                _(oRCF, fSCF);
                _(xQCF, oRCF);
                var cTCF = _n('v');
                _rz(z, cTCF, 'class', 140, e, s, gg);
                var hUCF = _oz(z, 141, e, s, gg);
                _(cTCF, hUCF);
                _(xQCF, cTCF);
                _(o6BF, xQCF);
                var oVCF = _n('v');
                _rz(z, oVCF, 'class', 142, e, s, gg);
                var cWCF = _n('v');
                _rz(z, cWCF, 'class', 143, e, s, gg);
                var oXCF = _n('v');
                _rz(z, oXCF, 'class', 144, e, s, gg);
                var lYCF = _oz(z, 145, e, s, gg);
                _(oXCF, lYCF);
                _(cWCF, oXCF);
                var aZCF = _n('v');
                _rz(z, aZCF, 'class', 146, e, s, gg);
                var t1CF = _oz(z, 147, e, s, gg);
                _(aZCF, t1CF);
                _(cWCF, aZCF);
                _(oVCF, cWCF);
                var e2CF = _n('v');
                _rz(z, e2CF, 'class', 148, e, s, gg);
                var b3CF = _n('v');
                _rz(z, b3CF, 'class', 149, e, s, gg);
                var o4CF = _oz(z, 150, e, s, gg);
                _(b3CF, o4CF);
                _(e2CF, b3CF);
                var x5CF = _n('v');
                _rz(z, x5CF, 'class', 151, e, s, gg);
                var o6CF = _oz(z, 152, e, s, gg);
                _(x5CF, o6CF);
                var f7CF = _mz(z, 'v', ['bindtap', 153, 'class', 1], [], e, s, gg);
                _(x5CF, f7CF);
                _(e2CF, x5CF);
                _(oVCF, e2CF);
                var c8CF = _n('v');
                _rz(z, c8CF, 'class', 155, e, s, gg);
                var h9CF = _n('v');
                _rz(z, h9CF, 'class', 156, e, s, gg);
                var o0CF = _n('text');
                _rz(z, o0CF, 'class', 157, e, s, gg);
                var cADF = _oz(z, 158, e, s, gg);
                _(o0CF, cADF);
                _(h9CF, o0CF);
                var oBDF = _n('text');
                _rz(z, oBDF, 'class', 159, e, s, gg);
                var lCDF = _oz(z, 160, e, s, gg);
                _(oBDF, lCDF);
                _(h9CF, oBDF);
                _(c8CF, h9CF);
                var aDDF = _n('v');
                _rz(z, aDDF, 'class', 161, e, s, gg);
                var tEDF = _oz(z, 162, e, s, gg);
                _(aDDF, tEDF);
                var eFDF = _mz(z, 'v', ['bindtap', 163, 'class', 1], [], e, s, gg);
                _(aDDF, eFDF);
                _(c8CF, aDDF);
                _(oVCF, c8CF);
                _(o6BF, oVCF);
                _(o8AF, o6BF);
                _(eR9E, o8AF);
            }
            var bS9E = _v();
            _(lO9E, bS9E);
            if (_oz(z, 165, e, s, gg)) {
                bS9E.wxVkey = 1;
                var bGDF = _n('v');
                _rz(z, bGDF, 'class', 166, e, s, gg);
                var xIDF = _n('v');
                _rz(z, xIDF, 'class', 167, e, s, gg);
                var fKDF = _n('v');
                _rz(z, fKDF, 'class', 168, e, s, gg);
                var hMDF = _n('v');
                _rz(z, hMDF, 'class', 169, e, s, gg);
                var oNDF = _oz(z, 170, e, s, gg);
                _(hMDF, oNDF);
                _(fKDF, hMDF);
                var cLDF = _v();
                _(fKDF, cLDF);
                if (_oz(z, 171, e, s, gg)) {
                    cLDF.wxVkey = 1;
                    var cODF = _n('v');
                    _rz(z, cODF, 'class', 172, e, s, gg);
                    var oPDF = _oz(z, 173, e, s, gg);
                    _(cODF, oPDF);
                    _(cLDF, cODF);
                }
                cLDF.wxXCkey = 1;
                _(xIDF, fKDF);
                var oJDF = _v();
                _(xIDF, oJDF);
                if (_oz(z, 174, e, s, gg)) {
                    oJDF.wxVkey = 1;
                    var lQDF = _mz(z, 'button', ['bindtap', 175, 'class', 1, 'openType', 2], [], e, s, gg);
                    var aRDF = _oz(z, 178, e, s, gg);
                    _(lQDF, aRDF);
                    _(oJDF, lQDF);
                }
                oJDF.wxXCkey = 1;
                _(bGDF, xIDF);
                var tSDF = _n('v');
                _rz(z, tSDF, 'class', 179, e, s, gg);
                var eTDF = _v();
                _(tSDF, eTDF);
                var bUDF = function (xWDF, oVDF, oXDF, gg) {
                    var cZDF = _mz(z, 'v', ['bind:tap', 182, 'class', 1, 'data-type', 2], [], xWDF, oVDF, gg);
                    var h1DF = _oz(z, 185, xWDF, oVDF, gg);
                    _(cZDF, h1DF);
                    _(oXDF, cZDF);
                    return oXDF;
                };
                eTDF.wxXCkey = 2;
                _2z(z, 180, bUDF, e, s, gg, eTDF, 'item', 'index', 'index');
                _(bGDF, tSDF);
                var oHDF = _v();
                _(bGDF, oHDF);
                if (_oz(z, 186, e, s, gg)) {
                    oHDF.wxVkey = 1;
                    var o2DF = _mz(z, 's', ['bindloadMore', 187, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'rootMargin', 4], [], e, s, gg);
                    var c3DF = _v();
                    _(o2DF, c3DF);
                    var o4DF = function (a6DF, l5DF, t7DF, gg) {
                        var b9DF = _n('v');
                        _rz(z, b9DF, 'class', 193, a6DF, l5DF, gg);
                        var o0DF = _n('v');
                        _rz(z, o0DF, 'class', 194, a6DF, l5DF, gg);
                        var xAEF = _n('v');
                        _rz(z, xAEF, 'class', 195, a6DF, l5DF, gg);
                        var oBEF = _n('g');
                        _rz(z, oBEF, 'src', 196, a6DF, l5DF, gg);
                        _(xAEF, oBEF);
                        _(o0DF, xAEF);
                        var fCEF = _n('v');
                        _rz(z, fCEF, 'class', 197, a6DF, l5DF, gg);
                        var cDEF = _oz(z, 198, a6DF, l5DF, gg);
                        _(fCEF, cDEF);
                        _(o0DF, fCEF);
                        _(b9DF, o0DF);
                        var hEEF = _n('v');
                        _rz(z, hEEF, 'class', 199, a6DF, l5DF, gg);
                        var oFEF = _oz(z, 200, a6DF, l5DF, gg);
                        _(hEEF, oFEF);
                        _(b9DF, hEEF);
                        _(t7DF, b9DF);
                        return t7DF;
                    };
                    c3DF.wxXCkey = 4;
                    _2z(z, 192, o4DF, e, s, gg, c3DF, 'item', 'index', '');
                    _(oHDF, o2DF);
                } else {
                    oHDF.wxVkey = 2;
                    var cGEF = _n('v');
                    _rz(z, cGEF, 'class', 201, e, s, gg);
                    var oHEF = _n('bw');
                    _rz(z, oHEF, 'hintText', 202, e, s, gg);
                    _(cGEF, oHEF);
                    _(oHDF, cGEF);
                }
                oHDF.wxXCkey = 1;
                oHDF.wxXCkey = 3;
                oHDF.wxXCkey = 3;
                _(bS9E, bGDF);
            }
            var lIEF = _mz(z, 't', ['bgColor', 203, 'deltaHeight', 1], [], e, s, gg);
            _(lO9E, lIEF);
            var oT9E = _v();
            _(lO9E, oT9E);
            if (_oz(z, 205, e, s, gg)) {
                oT9E.wxVkey = 1;
                var aJEF = _n('v');
                _rz(z, aJEF, 'class', 206, e, s, gg);
                var tKEF = _mz(z, 'button', ['bindtap', 207, 'class', 1], [], e, s, gg);
                var eLEF = _oz(z, 209, e, s, gg);
                _(tKEF, eLEF);
                _(aJEF, tKEF);
                var bMEF = _n('t');
                _(aJEF, bMEF);
                _(oT9E, aJEF);
            }
            var oNEF = _n('an');
            _rz(z, oNEF, 'id', 210, e, s, gg);
            _(lO9E, oNEF);
            aP9E.wxXCkey = 1;
            tQ9E.wxXCkey = 1;
            tQ9E.wxXCkey = 3;
            eR9E.wxXCkey = 1;
            bS9E.wxXCkey = 1;
            bS9E.wxXCkey = 3;
            oT9E.wxXCkey = 1;
            oT9E.wxXCkey = 3;
            _(r, lO9E);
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
                g = '$gwx7_XC_58';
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
    $gwx7_XC_58();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/crmProjectDetail/crmProjectDetail.wxml'] = [$gwx7_XC_58, './packageToB/pages/crmProjectDetail/crmProjectDetail.wxml'];
} else {
    __wxAppCode__['packageToB/pages/crmProjectDetail/crmProjectDetail.wxml'] = $gwx7_XC_58('./packageToB/pages/crmProjectDetail/crmProjectDetail.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/crmProjectDetail/crmProjectDetail.wxss'] = setCssToHead(
        [
            'wx-button,wx-button::after{background-color:initial;border:none;border-radius:0;margin:0}\n.',
            [1],
            'fo{background-color:#fff;display:flex;justify-content:space-between;padding:',
            [0, 32],
            '}\n.',
            [1],
            'fo .',
            [1],
            't{color:#151516;flex:auto;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'fo .',
            [1],
            'a8x{flex:auto;width:50%}\n.',
            [1],
            'fo .',
            [1],
            'em6{color:#07c160;flex:none;font-size:',
            [0, 26],
            ';line-height:',
            [0, 32],
            ';margin-left:',
            [0, 24],
            ';text-align:right}\n.',
            [1],
            'fo .',
            [1],
            'em6.',
            [1],
            'bw8{color:#ff6722}\n.',
            [1],
            'fo .',
            [1],
            'dl{line-height:',
            [0, 34],
            '}\n.',
            [1],
            'fo .',
            [1],
            'a6l,.',
            [1],
            'fo .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';padding-top:',
            [0, 12],
            '}\n.',
            [1],
            'fo .',
            [1],
            'a6l,.',
            [1],
            'fo .',
            [1],
            'gh_{line-height:1}\n.',
            [1],
            'fo .',
            [1],
            'gh_{color:#9c9c9c;font-size:',
            [0, 26],
            ';padding-top:',
            [0, 20],
            '}\n.',
            [1],
            'kk{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 32],
            '}\n.',
            [1],
            'kk .',
            [1],
            'j0{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/8289.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 184],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'kk .',
            [1],
            'j0,.',
            [1],
            'kk .',
            [1],
            'j0 .',
            [1],
            'akf{align-items:center;display:flex}\n.',
            [1],
            'kk .',
            [1],
            'j0 .',
            [1],
            'akf{flex:none;flex-direction:column;height:100%;justify-content:center;width:',
            [0, 246],
            '}\n.',
            [1],
            'kk .',
            [1],
            'j0 .',
            [1],
            'akf .',
            [1],
            'g5{color:#6a4f3d;font-family:ktt-number;font-size:',
            [0, 64],
            ';line-height:1}\n.',
            [1],
            'kk .',
            [1],
            'j0 .',
            [1],
            'akf .',
            [1],
            'g5 .',
            [1],
            'eo{font-size:',
            [0, 36],
            ';padding-right:',
            [0, 4],
            '}\n.',
            [1],
            'kk .',
            [1],
            'j0 .',
            [1],
            'akf .',
            [1],
            'dl{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';padding-top:',
            [0, 8],
            '}\n.',
            [1],
            'kk .',
            [1],
            'j0 .',
            [1],
            'akm{flex:auto;padding:',
            [0, 36],
            ' ',
            [0, 40],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'kk .',
            [1],
            'j0 .',
            [1],
            'akm .',
            [1],
            'a8c{color:#6a4f3d;font-size:',
            [0, 30],
            ';font-weight:700;line-height:',
            [0, 30],
            ';padding-bottom:',
            [0, 18],
            '}\n.',
            [1],
            'kk .',
            [1],
            'j0 .',
            [1],
            'akm .',
            [1],
            'ko,.',
            [1],
            'kk .',
            [1],
            'j0 .',
            [1],
            'akm .',
            [1],
            'kp{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#58595b;display:-webkit-box;font-size:',
            [0, 24],
            ';line-height:',
            [0, 34],
            ';overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.',
            [1],
            'ak4{background-color:#fff;padding:0 ',
            [0, 32],
            ' ',
            [0, 32],
            ';text-align:right}\n.',
            [1],
            'ak4 .',
            [1],
            'btn{border:',
            [0, 2],
            ' solid rgba(0,0,0,.16);border-radius:',
            [0, 6],
            ';line-height:1;padding:',
            [0, 16],
            '}\n.',
            [1],
            'gkt{background-color:#fff;line-height:1;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'gkt .',
            [1],
            'gjo{align-items:center;display:flex;height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'gkt .',
            [1],
            'gjo .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'gkt .',
            [1],
            'e9e{padding:0 ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'gkt .',
            [1],
            'e9e .',
            [1],
            'tr{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'gkt .',
            [1],
            'e9e .',
            [1],
            'tr .',
            [1],
            'cln{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 48],
            ';line-height:1.5;margin:',
            [0, -12],
            ' 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'gkt .',
            [1],
            'e9e .',
            [1],
            'tr .',
            [1],
            'gku{align-items:center;display:flex;justify-content:space-between;padding:',
            [0, 16],
            ' 0 ',
            [0, 10],
            '}\n.',
            [1],
            'gkt .',
            [1],
            'e9e .',
            [1],
            'tr .',
            [1],
            'ep{color:#ff6722;font-family:ktt-number}\n.',
            [1],
            'gkt .',
            [1],
            'e9e .',
            [1],
            'tr .',
            [1],
            'ep .',
            [1],
            'eo{font-weight:',
            [0, 28],
            '}\n.',
            [1],
            'gkt .',
            [1],
            'e9e .',
            [1],
            'tr .',
            [1],
            'ep .',
            [1],
            'g5{font-size:',
            [0, 40],
            ';font-weight:700}\n.',
            [1],
            'gkt .',
            [1],
            'e9e .',
            [1],
            'tr .',
            [1],
            'ad3{color:#9c9c9c;font-size:',
            [0, 26],
            '}\n.',
            [1],
            'gkt .',
            [1],
            'e9e .',
            [1],
            'tr .',
            [1],
            'clo{align-items:center;display:flex}\n.',
            [1],
            'gkt .',
            [1],
            'e9e .',
            [1],
            'tr .',
            [1],
            'a0i{border-radius:',
            [0, 8],
            ';height:',
            [0, 200],
            ';overflow:hidden;position:relative;width:',
            [0, 200],
            '}\n.',
            [1],
            'gkt .',
            [1],
            'e9e .',
            [1],
            'tr .',
            [1],
            'a0i:not(:first-child){margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'gkt .',
            [1],
            'e9e .',
            [1],
            'tr .',
            [1],
            'a0i .',
            [1],
            'aco{display:block;height:100%;width:100%}\n.',
            [1],
            'gkv{background-color:#fff;line-height:1;margin-top:',
            [0, 24],
            ';overflow:hidden}\n.',
            [1],
            'gkv .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;padding:',
            [0, 28],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'gkv .',
            [1],
            'gkw{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'gkv .',
            [1],
            'gkw .',
            [1],
            'eqj{color:#58595b;font-size:',
            [0, 30],
            ';position:relative}\n.',
            [1],
            'gkv .',
            [1],
            'gkw .',
            [1],
            'eqj:not(:first-child)::after{background:rgba(0,0,0,.03);content:"";display:block;height:1px;left:',
            [0, 80],
            ';position:absolute;top:0;width:',
            [0, 666],
            '}\n.',
            [1],
            'gkv .',
            [1],
            'gkw .',
            [1],
            'eqj .',
            [1],
            'item{align-items:center;display:flex;height:',
            [0, 96],
            '}\n.',
            [1],
            'gkv .',
            [1],
            'gkw .',
            [1],
            'eqj .',
            [1],
            'gkx{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4f2d.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';margin-left:',
            [0, 32],
            ';margin-right:',
            [0, 12],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'gkv .',
            [1],
            'gkw .',
            [1],
            'eqj .',
            [1],
            'gky{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 36],
            ';margin-bottom:',
            [0, 24],
            ';margin-left:',
            [0, 80],
            ';padding:',
            [0, 24],
            ';width:',
            [0, 626],
            '}\n.',
            [1],
            'gkv .',
            [1],
            'gkw .',
            [1],
            'eqj .',
            [1],
            'gky .',
            [1],
            'gkz{padding-top:',
            [0, 16],
            '}\n.',
            [1],
            'gk0{margin-top:',
            [0, 24],
            ';overflow:hidden}\n.',
            [1],
            'gk0,.',
            [1],
            'gk0 .',
            [1],
            'gk1{background-color:#fff}\n.',
            [1],
            'gk0 .',
            [1],
            'gk1{padding:',
            [0, 28],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'gk0 .',
            [1],
            'gk1 .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'gk0 .',
            [1],
            'gk1 .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;padding-top:',
            [0, 16],
            '}\n.',
            [1],
            'gk0 .',
            [1],
            'gk2{border-top:1px solid rgba(0,0,0,.03);display:flex;flex-wrap:wrap;padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' 0}\n.',
            [1],
            'gk0 .',
            [1],
            'gk2 .',
            [1],
            'gk3{text-align:center;width:25%}\n.',
            [1],
            'gk0 .',
            [1],
            'gk2 .',
            [1],
            'gk3 .',
            [1],
            'g5{color:#151516;font-family:ktt-number;font-size:',
            [0, 40],
            ';line-height:1}\n.',
            [1],
            'gk0 .',
            [1],
            'gk2 .',
            [1],
            'gk3 .',
            [1],
            'g5 .',
            [1],
            'eo{font-size:',
            [0, 32],
            '}\n.',
            [1],
            'gk0 .',
            [1],
            'gk2 .',
            [1],
            'gk3 .',
            [1],
            'dl{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';padding-top:',
            [0, 16],
            '}\n.',
            [1],
            'gk0 .',
            [1],
            'gk4{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';display:flex;flex-wrap:wrap;margin:',
            [0, 32],
            ';padding:',
            [0, 8],
            ' 0}\n.',
            [1],
            'gk0 .',
            [1],
            'gk4 .',
            [1],
            'beq{padding:',
            [0, 20],
            ' 0;text-align:center;width:33.3333%}\n.',
            [1],
            'gk0 .',
            [1],
            'gk4 .',
            [1],
            'beq .',
            [1],
            'g5{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700;line-height:',
            [0, 30],
            '}\n.',
            [1],
            'gk0 .',
            [1],
            'gk4 .',
            [1],
            'beq .',
            [1],
            'dl{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';justify-content:center;line-height:',
            [0, 32],
            ';padding-top:',
            [0, 16],
            '}\n.',
            [1],
            'gk0 .',
            [1],
            'gk4 .',
            [1],
            'beq .',
            [1],
            'cvy{margin-left:',
            [0, 2],
            ';position:relative}\n.',
            [1],
            'gk0 .',
            [1],
            'gk4 .',
            [1],
            'beq .',
            [1],
            'cvy::after{box-sizing:initial;content:"";display:block;height:100%;left:50%;padding:',
            [0, 20],
            ';position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.',
            [1],
            'gk0 .',
            [1],
            'gk4 .',
            [1],
            'beq .',
            [1],
            'cvy{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5498.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'gk0 .',
            [1],
            'gk4 .',
            [1],
            'gk5{display:flex;flex-wrap:wrap;margin-top:',
            [0, 24],
            ';padding-top:',
            [0, 24],
            ';position:relative;width:100%}\n.',
            [1],
            'gk0 .',
            [1],
            'gk4 .',
            [1],
            'gk5::before{background:rgba(0,0,0,.03);content:"";display:block;height:1px;left:',
            [0, 24],
            ';position:absolute;right:',
            [0, 24],
            ';top:0}\n.',
            [1],
            'gk6{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'gk6 .',
            [1],
            't{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'gk6 .',
            [1],
            't .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;padding-top:',
            [0, 16],
            '}\n.',
            [1],
            'gk6 .',
            [1],
            't .',
            [1],
            'lj{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'gk6 .',
            [1],
            't .',
            [1],
            'aab{border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';padding:',
            [0, 10],
            '}\n.',
            [1],
            'gk6 .',
            [1],
            'een{background:#fff;border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 18],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'gk6 .',
            [1],
            'een,.',
            [1],
            'gk6 .',
            [1],
            'een .',
            [1],
            'cp5{align-items:center;display:flex}\n.',
            [1],
            'gk6 .',
            [1],
            'een .',
            [1],
            'cp5{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;line-height:1;padding:0 ',
            [0, 16],
            '}\n.',
            [1],
            'gk6 .',
            [1],
            'een .',
            [1],
            'cp5:not(:first-child){margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'gk6 .',
            [1],
            'een .',
            [1],
            'cp5.',
            [1],
            'lz{background:rgba(7,193,96,.12);color:#07c160;line-height:',
            [0, 28],
            '}\n.',
            [1],
            'gk6 .',
            [1],
            'ack{align-items:center;background-color:#fff;display:flex;justify-content:space-between;overflow:hidden;padding:',
            [0, 24],
            ' ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'gk6 .',
            [1],
            'ack:not(:last-child)::after{background:rgba(0,0,0,.03);bottom:0;content:"";display:block;height:1px;left:',
            [0, 32],
            ';position:absolute;width:100%}\n.',
            [1],
            'gk6 .',
            [1],
            'ack .',
            [1],
            'd5p{align-items:center;display:flex}\n.',
            [1],
            'gk6 .',
            [1],
            'ack .',
            [1],
            'h{border-radius:',
            [0, 4],
            ';border-radius:',
            [0, 8],
            ';height:',
            [0, 48],
            ';overflow:hidden;position:relative;width:',
            [0, 48],
            '}\n.',
            [1],
            'gk6 .',
            [1],
            'ack .',
            [1],
            'h::after{background:rgba(0,0,0,.03);content:"";height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}\n.',
            [1],
            'gk6 .',
            [1],
            'ack .',
            [1],
            'h wx-image{display:block;height:100%;width:100%}\n.',
            [1],
            'gk6 .',
            [1],
            'ack .',
            [1],
            'j{color:#151516;font-size:',
            [0, 30],
            ';max-width:',
            [0, 500],
            ';overflow:hidden;padding-left:',
            [0, 16],
            ';text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'gk6 .',
            [1],
            'ack .',
            [1],
            'by2{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'cy5{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ' ',
            [0, 32],
            ';position:fixed;right:0;z-index:1}\n.',
            [1],
            'cy5 .',
            [1],
            'b4o{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';font-weight:700;height:',
            [0, 90],
            ';justify-content:center}\n.',
            [1],
            'tt{background-color:#fff;min-height:',
            [0, 400],
            ';position:relative}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/crmProjectDetail/crmProjectDetail.wxss:1:6995)',
        {
            path: './packageToB/pages/crmProjectDetail/crmProjectDetail.wxss'
        }
    );
}
