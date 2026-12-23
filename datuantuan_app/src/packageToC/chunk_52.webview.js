$gwx14_XC_48 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_48 || [];
        function gz$gwx14_XC_48_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'headerTitle']]);
                Z([[7], [3, 'ready']]);
                Z([3, 'order-refund-to-c-page']);
                Z([[7], [3, 'showApplyType']]);
                Z([3, 'g6_']);
                Z([[7], [3, 'applyTypeList']]);
                Z([3, 'index']);
                Z([3, 'selectApplyType']);
                Z([3, 'g6-']);
                Z([[7], [3, 'item']]);
                Z([3, 'f2b']);
                Z([3, 'dl6']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'title']]]);
                Z([3, 'f2c']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'desc']]]);
                Z([3, 'g7a']);
                Z([3, 'apply-refund-detail']);
                Z([3, 'ciu']);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'applyTypeList']], [3, 'length']],
                        [1, 1]
                    ],
                    [1, 'showChooseApplyTypeDialog'],
                    [1, '']
                ]);
                Z([3, 'ao5']);
                Z([3, 'ic']);
                Z([3, ' 申请类型 ']);
                Z([3, 'f1z']);
                Z([a, [3, ' '], [[6], [[6], [[7], [3, 'APPLY_TYPE_MAP']], [[7], [3, 'applyType']]], [3, 'title']], [3, ' ']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'applyTypeList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'ev']);
                Z([3, 'showChooseReasonDialog']);
                Z(z[20]);
                Z(z[21]);
                Z([3, ' 申请原因 ']);
                Z([
                    a,
                    [3, 'f1z '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'REFUND_REASON_MAP']], [[7], [3, 'selectedReasonId']]],
                        [1, ''],
                        [1, 'g7b']
                    ]
                ]);
                Z([
                    a,
                    z[24][1],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'REFUND_REASON_MAP']], [[7], [3, 'selectedReasonId']]],
                        [1, '请选择']
                    ],
                    z[24][1]
                ]);
                Z(z[26]);
                Z([3, 'ciu age']);
                Z([3, 't']);
                Z([3, ' 退款商品 ']);
                Z([3, 'b6c']);
                Z([3, 'subOrder']);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'subOrderList']]);
                Z([3, 'subOrderSn']);
                Z([
                    a,
                    [3, 'f10 '],
                    [
                        [2, '?:'],
                        [[6], [[6], [[7], [3, 'refundSuborderMap']], [[6], [[7], [3, 'subOrder']], [3, 'subOrderSn']]], [3, 'disable']],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z([3, 'handleSelectSubOrder']);
                Z([
                    a,
                    [3, 'f15 left '],
                    [
                        [2, '&&'],
                        [[6], [[6], [[7], [3, 'refundSuborderMap']], [[6], [[7], [3, 'subOrder']], [3, 'subOrderSn']]], [3, 'selected']],
                        [1, 'h7']
                    ]
                ]);
                Z([[6], [[7], [3, 'subOrder']], [3, 'subOrderSn']]);
                Z([3, 'right']);
                Z(z[42]);
                Z([3, 'ai0']);
                Z(z[44]);
                Z([3, 'ellipsis']);
                Z([a, z[24][1], [[6], [[7], [3, 'subOrder']], [3, 'goodsName']]]);
                Z([3, 'dl']);
                Z([a, [[12], [[6], [[7], [3, 'utils']], [3, 'getSubOrderDesc']], [[5], [[7], [3, 'subOrder']]]]]);
                Z([3, 'f11']);
                Z([3, ' 退款金额 ']);
                Z([3, 'ah4']);
                Z([a, [3, 'f12 '], z[43][2]]);
                Z([3, 'ay4']);
                Z([3, '¥']);
                Z([3, 'handleAmountBlur']);
                Z([3, 'handleAmountInput']);
                Z(z[44]);
                Z([[6], [[6], [[7], [3, 'refundSuborderMap']], [[6], [[7], [3, 'subOrder']], [3, 'subOrderSn']]], [3, 'disable']]);
                Z([3, '请输入退款金额']);
                Z([3, 'aam']);
                Z([[6], [[6], [[7], [3, 'refundSuborderMap']], [[6], [[7], [3, 'subOrder']], [3, 'subOrderSn']]], [3, 'refundGoodsAmountStr']]);
                Z([3, 'cve']);
                Z([a, [3, ' 最多可退¥'], [[6], [[7], [3, 'subOrder']], [3, 'realGoodsAmountStr']], z[24][1]]);
                Z([[6], [[7], [3, 'subOrder']], [3, 'platformDiscountAmount']]);
                Z([3, 'f13']);
                Z([3, '(含平台红包)']);
                Z([[6], [[7], [3, 'freightItem']], [3, 'freightAmount']]);
                Z([3, 'handleSelectFright']);
                Z([3, 'f14']);
                Z([3, 'left']);
                Z([
                    a,
                    [3, 'f15 '],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'freightItem']], [3, 'selected']],
                        [1, 'h7']
                    ]
                ]);
                Z([3, ' 运费 ']);
                Z(z[45]);
                Z([a, [3, ' ¥'], [[6], [[7], [3, 'freightItem']], [3, 'freightAmountStr']], z[24][1]]);
                Z([3, 'ciu gn']);
                Z([3, 'f16']);
                Z([3, 'e1h']);
                Z([3, 'b2z']);
                Z([3, '补充描述']);
                Z([3, 'f17']);
                Z([3, 'f18']);
                Z([a, z[24][1], [[6], [[7], [3, 'operationDesc']], [3, 'length']], z[24][1]]);
                Z([a, [3, ' /'], [[7], [3, 'MAX_DESC_LENGTH']], z[24][1]]);
                Z([3, 'f19']);
                Z([
                    [2, '||'],
                    [[7], [3, 'chooseReasonDialogVisible']],
                    [[7], [3, 'confirmDialogVisible']]
                ]);
                Z([3, 'cz_']);
                Z([a, [[7], [3, 'operationDesc']]]);
                Z([3, 'handleTextareaInput']);
                Z([3, 'f1_ cz_']);
                Z([[7], [3, 'MAX_DESC_LENGTH']]);
                Z([3, '必填，您可以补充申请理由便于团长快速处理哦']);
                Z([[7], [3, 'operationDesc']]);
                Z([3, 'amw']);
                Z([3, 'addThumbnail']);
                Z([3, 'deleteThumbnail']);
                Z([3, 'handleGalleryUrlChange']);
                Z([3, 'bq']);
                Z([1, 4]);
                Z([
                    [2, '||'],
                    [[7], [3, 'imageList']],
                    [[4], [[5]]]
                ]);
                Z([1, 24]);
                Z([3, 'doe']);
                Z([3, 'dtf']);
                Z([1, 152]);
                Z(z[107]);
                Z([[7], [3, 'MAX_IMG_NUM']]);
                Z([3, 'ha']);
                Z([3, 'br1']);
                Z([3, 'handleSelectAll']);
                Z(z[74]);
                Z([
                    a,
                    z[75][1],
                    [
                        [2, '&&'],
                        [[7], [3, 'isSelectAll']],
                        [1, 'h7']
                    ]
                ]);
                Z([3, ' 全选 ']);
                Z(z[45]);
                Z([3, ' 共退款： ']);
                Z([3, 'ep']);
                Z([a, z[78][1], [[7], [3, 'totalRefundAmountStr']], z[24][1]]);
                Z([3, 'handleTapSubmit']);
                Z([3, 'lf']);
                Z([
                    a,
                    z[24][1],
                    [
                        [2, '?:'],
                        [[7], [3, 'isEdit']],
                        [1, '确认修改'],
                        [1, '提交申请']
                    ],
                    z[24][1]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'showApplyType']]
                ]);
                Z([3, 'bis']);
                Z([3, '_wxModal']);
                Z([3, 'hideChooseReasonDialog']);
                Z([[7], [3, 'chooseReasonDialogVisible']]);
                Z([3, '请选择申请原因']);
                Z([3, 'vp']);
                Z([3, 'body']);
                Z([[7], [3, 'refundReasonList']]);
                Z([3, 'id']);
                Z([3, 'handleTapReasonItem']);
                Z([3, 'vq']);
                Z(z[10]);
                Z([a, z[24][1], z[15][1], z[24][1]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectedReasonId']],
                    [[6], [[7], [3, 'item']], [3, 'id']]
                ]);
                Z([3, 'vr']);
                Z([3, 'hideChooseApplyTypeDialog']);
                Z([[7], [3, 'chooseApplyTypeDialogVisible']]);
                Z([3, '请选择申请类型']);
                Z([3, 'f1-']);
                Z(z[130]);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z([3, 'f2a']);
                Z(z[10]);
                Z(z[11]);
                Z(z[12]);
                Z([a, z[13][1]]);
                Z(z[14]);
                Z([a, z[15][1]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'applyType']],
                    [[6], [[7], [3, 'item']], [3, 'type']]
                ]);
                Z(z[138]);
                Z([[7], [3, 'confirmDialogVisible']]);
                Z([3, 'hideConfirmDialog']);
                Z([1, false]);
                Z([3, 'c8j']);
                Z(z[35]);
                Z([3, ' 是否要申请退款 ']);
                Z(z[118]);
                Z([a, z[78][1], z[119][2], z[24][1]]);
                Z([3, 'a6q']);
                Z([[7], [3, 'refundSuborderMap']]);
                Z([3, '*this']);
                Z([[6], [[7], [3, 'item']], [3, 'selected']]);
                Z([3, 'f10']);
                Z(z[74]);
                Z([a, z[24][1], [[6], [[7], [3, 'item']], [3, 'goodsName']]]);
                Z([[6], [[7], [3, 'item']], [3, 'goodsSpecification']]);
                Z([a, [3, '('], [[6], [[7], [3, 'item']], [3, 'goodsSpecification']], [3, ')']]);
                Z(z[45]);
                Z([3, ' 退款 ']);
                Z(z[118]);
                Z([a, z[78][1], [[6], [[7], [3, 'item']], [3, 'refundGoodsAmountStr']], z[24][1]]);
                Z([[6], [[7], [3, 'freightItem']], [3, 'selected']]);
                Z(z[168]);
                Z(z[74]);
                Z(z[76]);
                Z(z[45]);
                Z(z[174]);
                Z(z[118]);
                Z([a, z[78][1], z[78][2], z[24][1]]);
                Z([3, 'z']);
                Z(z[157]);
                Z([3, '_']);
                Z([3, '取消']);
                Z([3, 'handleConfirmRefund']);
                Z([3, 'aa']);
                Z([3, '确定']);
                Z([[7], [3, 'subscribeGuideVisible']]);
                Z([3, 'hideSubscribeGuide']);
                Z([3, 'subscribeMessage']);
                Z([[7], [3, 'touchAllGuideDialog']]);
                Z([3, 'hiddenNewSubscribeGuide']);
                Z([[6], [[7], [3, 'orderTemplateList']], [3, 'length']]);
                Z([3, '两步操作，退款状态及时同步']);
                Z([[7], [3, 'repeatSubscribeShow']]);
                Z([3, 'closeRepeatSubscribe']);
                Z([3, 'repeatSubscribe']);
                Z([[7], [3, 'subscribeTimes']]);
                Z([[7], [3, 'showPublicNumberDialog']]);
                Z([3, 'closePublicNumberDialog']);
                Z([[7], [3, 'orderSn']]);
                Z([[7], [3, 'publicNumber']]);
                Z(z[203]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_48 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_48 = true;
        var x = ['./packageToC/pages/orderRefundToC/orderRefundToC.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_48_1();
            var o28E = _n('r');
            _rz(z, o28E, 'style', 0, e, s, gg);
            var o08E = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o28E, o08E);
            var x38E = _v();
            _(o28E, x38E);
            if (_oz(z, 2, e, s, gg)) {
                x38E.wxVkey = 1;
                var lA9E = _n('v');
                _rz(z, lA9E, 'class', 3, e, s, gg);
                var aB9E = _v();
                _(lA9E, aB9E);
                if (_oz(z, 4, e, s, gg)) {
                    aB9E.wxVkey = 1;
                    var tC9E = _n('v');
                    _rz(z, tC9E, 'class', 5, e, s, gg);
                    var eD9E = _v();
                    _(tC9E, eD9E);
                    var bE9E = function (xG9E, oF9E, oH9E, gg) {
                        var cJ9E = _mz(z, 'v', ['catch:tap', 8, 'class', 1, 'data-item', 2], [], xG9E, oF9E, gg);
                        var hK9E = _n('v');
                        _rz(z, hK9E, 'class', 11, xG9E, oF9E, gg);
                        var oL9E = _n('v');
                        _rz(z, oL9E, 'class', 12, xG9E, oF9E, gg);
                        var cM9E = _oz(z, 13, xG9E, oF9E, gg);
                        _(oL9E, cM9E);
                        _(hK9E, oL9E);
                        var oN9E = _n('v');
                        _rz(z, oN9E, 'class', 14, xG9E, oF9E, gg);
                        var lO9E = _oz(z, 15, xG9E, oF9E, gg);
                        _(oN9E, lO9E);
                        _(hK9E, oN9E);
                        _(cJ9E, hK9E);
                        var aP9E = _n('v');
                        _rz(z, aP9E, 'class', 16, xG9E, oF9E, gg);
                        _(cJ9E, aP9E);
                        _(oH9E, cJ9E);
                        return oH9E;
                    };
                    eD9E.wxXCkey = 2;
                    _2z(z, 6, bE9E, e, s, gg, eD9E, 'item', 'index', 'index');
                    _(aB9E, tC9E);
                } else {
                    aB9E.wxVkey = 2;
                    var tQ9E = _n('v');
                    _rz(z, tQ9E, 'class', 17, e, s, gg);
                    var eR9E = _n('v');
                    _rz(z, eR9E, 'class', 18, e, s, gg);
                    var bS9E = _mz(z, 'v', ['bind:tap', 19, 'class', 1], [], e, s, gg);
                    var xU9E = _n('v');
                    _rz(z, xU9E, 'class', 21, e, s, gg);
                    var oV9E = _oz(z, 22, e, s, gg);
                    _(xU9E, oV9E);
                    _(bS9E, xU9E);
                    var fW9E = _n('v');
                    _rz(z, fW9E, 'class', 23, e, s, gg);
                    var cX9E = _oz(z, 24, e, s, gg);
                    _(fW9E, cX9E);
                    _(bS9E, fW9E);
                    var oT9E = _v();
                    _(bS9E, oT9E);
                    if (_oz(z, 25, e, s, gg)) {
                        oT9E.wxVkey = 1;
                        var hY9E = _n('v');
                        _rz(z, hY9E, 'class', 26, e, s, gg);
                        _(oT9E, hY9E);
                    }
                    oT9E.wxXCkey = 1;
                    _(eR9E, bS9E);
                    var oZ9E = _mz(z, 'v', ['bind:tap', 27, 'class', 1], [], e, s, gg);
                    var c19E = _n('v');
                    _rz(z, c19E, 'class', 29, e, s, gg);
                    var o29E = _oz(z, 30, e, s, gg);
                    _(c19E, o29E);
                    _(oZ9E, c19E);
                    var l39E = _n('v');
                    _rz(z, l39E, 'class', 31, e, s, gg);
                    var a49E = _oz(z, 32, e, s, gg);
                    _(l39E, a49E);
                    _(oZ9E, l39E);
                    var t59E = _n('v');
                    _rz(z, t59E, 'class', 33, e, s, gg);
                    _(oZ9E, t59E);
                    _(eR9E, oZ9E);
                    _(tQ9E, eR9E);
                    var e69E = _n('v');
                    _rz(z, e69E, 'class', 34, e, s, gg);
                    var o89E = _n('v');
                    _rz(z, o89E, 'class', 35, e, s, gg);
                    var x99E = _oz(z, 36, e, s, gg);
                    _(o89E, x99E);
                    _(e69E, o89E);
                    var o09E = _n('v');
                    _rz(z, o09E, 'class', 37, e, s, gg);
                    var fA0E = _v();
                    _(o09E, fA0E);
                    var cB0E = function (oD0E, hC0E, cE0E, gg) {
                        var lG0E = _n('v');
                        _rz(z, lG0E, 'class', 41, oD0E, hC0E, gg);
                        var aH0E = _mz(z, 'v', ['bind:tap', 42, 'class', 1, 'data-sub-order-sn', 2], [], oD0E, hC0E, gg);
                        _(lG0E, aH0E);
                        var tI0E = _n('v');
                        _rz(z, tI0E, 'class', 45, oD0E, hC0E, gg);
                        var bK0E = _mz(z, 'v', ['bind:tap', 46, 'class', 1, 'data-sub-order-sn', 2], [], oD0E, hC0E, gg);
                        var oL0E = _n('v');
                        _rz(z, oL0E, 'class', 49, oD0E, hC0E, gg);
                        var xM0E = _oz(z, 50, oD0E, hC0E, gg);
                        _(oL0E, xM0E);
                        var oN0E = _n('text');
                        _rz(z, oN0E, 'class', 51, oD0E, hC0E, gg);
                        var fO0E = _oz(z, 52, oD0E, hC0E, gg);
                        _(oN0E, fO0E);
                        _(oL0E, oN0E);
                        _(bK0E, oL0E);
                        _(tI0E, bK0E);
                        var cP0E = _n('v');
                        _rz(z, cP0E, 'class', 53, oD0E, hC0E, gg);
                        var hQ0E = _oz(z, 54, oD0E, hC0E, gg);
                        _(cP0E, hQ0E);
                        _(tI0E, cP0E);
                        var oR0E = _n('v');
                        _rz(z, oR0E, 'class', 55, oD0E, hC0E, gg);
                        var cS0E = _n('v');
                        _rz(z, cS0E, 'class', 56, oD0E, hC0E, gg);
                        var oT0E = _n('v');
                        _rz(z, oT0E, 'class', 57, oD0E, hC0E, gg);
                        var lU0E = _oz(z, 58, oD0E, hC0E, gg);
                        _(oT0E, lU0E);
                        _(cS0E, oT0E);
                        var aV0E = _mz(
                            z,
                            'input',
                            ['bindblur', 59, 'bindinput', 1, 'data-sub-order-sn', 2, 'disabled', 3, 'placeholder', 4, 'placeholderClass', 5, 'value', 6],
                            [],
                            oD0E,
                            hC0E,
                            gg
                        );
                        _(cS0E, aV0E);
                        _(oR0E, cS0E);
                        var tW0E = _n('v');
                        _rz(z, tW0E, 'class', 66, oD0E, hC0E, gg);
                        var eX0E = _oz(z, 67, oD0E, hC0E, gg);
                        _(tW0E, eX0E);
                        _(oR0E, tW0E);
                        _(tI0E, oR0E);
                        var eJ0E = _v();
                        _(tI0E, eJ0E);
                        if (_oz(z, 68, oD0E, hC0E, gg)) {
                            eJ0E.wxVkey = 1;
                            var bY0E = _n('v');
                            _rz(z, bY0E, 'class', 69, oD0E, hC0E, gg);
                            var oZ0E = _oz(z, 70, oD0E, hC0E, gg);
                            _(bY0E, oZ0E);
                            _(eJ0E, bY0E);
                        }
                        eJ0E.wxXCkey = 1;
                        _(lG0E, tI0E);
                        _(cE0E, lG0E);
                        return cE0E;
                    };
                    fA0E.wxXCkey = 2;
                    _2z(z, 39, cB0E, e, s, gg, fA0E, 'subOrder', 'index', 'subOrderSn');
                    _(e69E, o09E);
                    var b79E = _v();
                    _(e69E, b79E);
                    if (_oz(z, 71, e, s, gg)) {
                        b79E.wxVkey = 1;
                        var x10E = _mz(z, 'v', ['bind:tap', 72, 'class', 1], [], e, s, gg);
                        var o20E = _n('v');
                        _rz(z, o20E, 'class', 74, e, s, gg);
                        var f30E = _n('v');
                        _rz(z, f30E, 'class', 75, e, s, gg);
                        _(o20E, f30E);
                        var c40E = _oz(z, 76, e, s, gg);
                        _(o20E, c40E);
                        _(x10E, o20E);
                        var h50E = _n('v');
                        _rz(z, h50E, 'class', 77, e, s, gg);
                        var o60E = _oz(z, 78, e, s, gg);
                        _(h50E, o60E);
                        _(x10E, h50E);
                        _(b79E, x10E);
                    }
                    b79E.wxXCkey = 1;
                    _(tQ9E, e69E);
                    var c70E = _n('v');
                    _rz(z, c70E, 'class', 79, e, s, gg);
                    var o80E = _n('v');
                    _rz(z, o80E, 'class', 80, e, s, gg);
                    var l90E = _n('v');
                    _rz(z, l90E, 'class', 81, e, s, gg);
                    var a00E = _n('v');
                    _rz(z, a00E, 'class', 82, e, s, gg);
                    var tAAF = _oz(z, 83, e, s, gg);
                    _(a00E, tAAF);
                    _(l90E, a00E);
                    var eBAF = _n('v');
                    _rz(z, eBAF, 'class', 84, e, s, gg);
                    var bCAF = _n('v');
                    _rz(z, bCAF, 'class', 85, e, s, gg);
                    var oDAF = _oz(z, 86, e, s, gg);
                    _(bCAF, oDAF);
                    _(eBAF, bCAF);
                    var xEAF = _oz(z, 87, e, s, gg);
                    _(eBAF, xEAF);
                    _(l90E, eBAF);
                    _(o80E, l90E);
                    var oFAF = _n('v');
                    _rz(z, oFAF, 'class', 88, e, s, gg);
                    var fGAF = _v();
                    _(oFAF, fGAF);
                    if (_oz(z, 89, e, s, gg)) {
                        fGAF.wxVkey = 1;
                        var cHAF = _n('text');
                        _rz(z, cHAF, 'class', 90, e, s, gg);
                        var hIAF = _oz(z, 91, e, s, gg);
                        _(cHAF, hIAF);
                        _(fGAF, cHAF);
                    } else {
                        fGAF.wxVkey = 2;
                        var oJAF = _mz(
                            z,
                            'textarea',
                            ['autoHeight', -1, 'disableDefaultPadding', -1, 'bindinput', 92, 'class', 1, 'maxlength', 2, 'placeholder', 3, 'value', 4],
                            [],
                            e,
                            s,
                            gg
                        );
                        _(fGAF, oJAF);
                    }
                    var cKAF = _n('v');
                    _rz(z, cKAF, 'class', 97, e, s, gg);
                    var oLAF = _mz(
                        z,
                        'ee',
                        [
                            'bind:addImage',
                            98,
                            'bind:deleteGallery',
                            1,
                            'bind:onGalleryUrlChange',
                            2,
                            'closeClass',
                            3,
                            'countOneLine',
                            4,
                            'galleryUrl',
                            5,
                            'grap',
                            6,
                            'imgClass',
                            7,
                            'itemClass',
                            8,
                            'itemHeight',
                            9,
                            'itemWidth',
                            10,
                            'length',
                            11
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(cKAF, oLAF);
                    _(oFAF, cKAF);
                    fGAF.wxXCkey = 1;
                    _(o80E, oFAF);
                    _(c70E, o80E);
                    _(tQ9E, c70E);
                    var lMAF = _n('v');
                    _rz(z, lMAF, 'class', 110, e, s, gg);
                    var aNAF = _n('v');
                    _rz(z, aNAF, 'class', 111, e, s, gg);
                    var tOAF = _mz(z, 'v', ['bind:tap', 112, 'class', 1], [], e, s, gg);
                    var ePAF = _n('v');
                    _rz(z, ePAF, 'class', 114, e, s, gg);
                    _(tOAF, ePAF);
                    var bQAF = _oz(z, 115, e, s, gg);
                    _(tOAF, bQAF);
                    _(aNAF, tOAF);
                    var oRAF = _n('v');
                    _rz(z, oRAF, 'class', 116, e, s, gg);
                    var xSAF = _oz(z, 117, e, s, gg);
                    _(oRAF, xSAF);
                    var oTAF = _n('v');
                    _rz(z, oTAF, 'class', 118, e, s, gg);
                    var fUAF = _oz(z, 119, e, s, gg);
                    _(oTAF, fUAF);
                    _(oRAF, oTAF);
                    var cVAF = _mz(z, 'v', ['bind:tap', 120, 'class', 1], [], e, s, gg);
                    var hWAF = _oz(z, 122, e, s, gg);
                    _(cVAF, hWAF);
                    _(oRAF, cVAF);
                    _(aNAF, oRAF);
                    _(lMAF, aNAF);
                    var oXAF = _n('t');
                    _(lMAF, oXAF);
                    _(tQ9E, lMAF);
                    _(aB9E, tQ9E);
                }
                aB9E.wxXCkey = 1;
                aB9E.wxXCkey = 3;
                _(x38E, lA9E);
            }
            var o48E = _v();
            _(o28E, o48E);
            if (_oz(z, 123, e, s, gg)) {
                o48E.wxVkey = 1;
                var cYAF = _n('v');
                var oZAF = _n('t');
                _(cYAF, oZAF);
                var l1AF = _n('v');
                _rz(z, l1AF, 'class', 124, e, s, gg);
                _(cYAF, l1AF);
                _(o48E, cYAF);
            }
            var a2AF = _n('an');
            _rz(z, a2AF, 'id', 125, e, s, gg);
            _(o28E, a2AF);
            var t3AF = _mz(z, 'p', ['bind:close', 126, 'show', 1, 'title', 2], [], e, s, gg);
            var e4AF = _mz(z, 'v', ['class', 129, 'slot', 1], [], e, s, gg);
            var b5AF = _v();
            _(e4AF, b5AF);
            var o6AF = function (o8AF, x7AF, f9AF, gg) {
                var hABF = _mz(z, 'v', ['bind:tap', 133, 'class', 1, 'data-reason', 2], [], o8AF, x7AF, gg);
                var cCBF = _oz(z, 136, o8AF, x7AF, gg);
                _(hABF, cCBF);
                var oBBF = _v();
                _(hABF, oBBF);
                if (_oz(z, 137, o8AF, x7AF, gg)) {
                    oBBF.wxVkey = 1;
                    var oDBF = _n('v');
                    _rz(z, oDBF, 'class', 138, o8AF, x7AF, gg);
                    _(oBBF, oDBF);
                }
                oBBF.wxXCkey = 1;
                _(f9AF, hABF);
                return f9AF;
            };
            b5AF.wxXCkey = 2;
            _2z(z, 131, o6AF, e, s, gg, b5AF, 'item', 'index', 'id');
            var lEBF = _n('t');
            _(e4AF, lEBF);
            _(t3AF, e4AF);
            _(o28E, t3AF);
            var aFBF = _mz(z, 'p', ['bind:close', 139, 'show', 1, 'title', 2], [], e, s, gg);
            var tGBF = _mz(z, 'v', ['class', 142, 'slot', 1], [], e, s, gg);
            var eHBF = _v();
            _(tGBF, eHBF);
            var bIBF = function (xKBF, oJBF, oLBF, gg) {
                var cNBF = _mz(z, 'v', ['bind:tap', 146, 'class', 1, 'data-item', 2], [], xKBF, oJBF, gg);
                var oPBF = _n('v');
                _rz(z, oPBF, 'class', 149, xKBF, oJBF, gg);
                var cQBF = _n('v');
                _rz(z, cQBF, 'class', 150, xKBF, oJBF, gg);
                var oRBF = _oz(z, 151, xKBF, oJBF, gg);
                _(cQBF, oRBF);
                _(oPBF, cQBF);
                var lSBF = _n('v');
                _rz(z, lSBF, 'class', 152, xKBF, oJBF, gg);
                var aTBF = _oz(z, 153, xKBF, oJBF, gg);
                _(lSBF, aTBF);
                _(oPBF, lSBF);
                _(cNBF, oPBF);
                var hOBF = _v();
                _(cNBF, hOBF);
                if (_oz(z, 154, xKBF, oJBF, gg)) {
                    hOBF.wxVkey = 1;
                    var tUBF = _n('v');
                    _rz(z, tUBF, 'class', 155, xKBF, oJBF, gg);
                    _(hOBF, tUBF);
                }
                hOBF.wxXCkey = 1;
                _(oLBF, cNBF);
                return oLBF;
            };
            eHBF.wxXCkey = 2;
            _2z(z, 144, bIBF, e, s, gg, eHBF, 'item', 'index', 'index');
            var eVBF = _n('t');
            _(tGBF, eVBF);
            _(aFBF, tGBF);
            _(o28E, aFBF);
            var f58E = _v();
            _(o28E, f58E);
            if (_oz(z, 156, e, s, gg)) {
                f58E.wxVkey = 1;
                var bWBF = _mz(z, 'c', ['bind:close', 157, 'showClose', 1], [], e, s, gg);
                var oXBF = _n('v');
                _rz(z, oXBF, 'class', 159, e, s, gg);
                var xYBF = _n('v');
                _rz(z, xYBF, 'class', 160, e, s, gg);
                var oZBF = _oz(z, 161, e, s, gg);
                _(xYBF, oZBF);
                var f1BF = _n('v');
                _rz(z, f1BF, 'class', 162, e, s, gg);
                var c2BF = _oz(z, 163, e, s, gg);
                _(f1BF, c2BF);
                _(xYBF, f1BF);
                _(oXBF, xYBF);
                var h3BF = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 164], [], e, s, gg);
                var c5BF = _v();
                _(h3BF, c5BF);
                var o6BF = function (a8BF, l7BF, t9BF, gg) {
                    var bACF = _v();
                    _(t9BF, bACF);
                    if (_oz(z, 167, a8BF, l7BF, gg)) {
                        bACF.wxVkey = 1;
                        var oBCF = _n('v');
                        _rz(z, oBCF, 'class', 168, a8BF, l7BF, gg);
                        var xCCF = _n('v');
                        _rz(z, xCCF, 'class', 169, a8BF, l7BF, gg);
                        var fECF = _oz(z, 170, a8BF, l7BF, gg);
                        _(xCCF, fECF);
                        var oDCF = _v();
                        _(xCCF, oDCF);
                        if (_oz(z, 171, a8BF, l7BF, gg)) {
                            oDCF.wxVkey = 1;
                            var cFCF = _oz(z, 172, a8BF, l7BF, gg);
                            _(oDCF, cFCF);
                        }
                        oDCF.wxXCkey = 1;
                        _(oBCF, xCCF);
                        var hGCF = _n('v');
                        _rz(z, hGCF, 'class', 173, a8BF, l7BF, gg);
                        var oHCF = _oz(z, 174, a8BF, l7BF, gg);
                        _(hGCF, oHCF);
                        var cICF = _n('v');
                        _rz(z, cICF, 'class', 175, a8BF, l7BF, gg);
                        var oJCF = _oz(z, 176, a8BF, l7BF, gg);
                        _(cICF, oJCF);
                        _(hGCF, cICF);
                        _(oBCF, hGCF);
                        _(bACF, oBCF);
                    }
                    bACF.wxXCkey = 1;
                    return t9BF;
                };
                c5BF.wxXCkey = 2;
                _2z(z, 165, o6BF, e, s, gg, c5BF, 'item', 'index', '*this');
                var o4BF = _v();
                _(h3BF, o4BF);
                if (_oz(z, 177, e, s, gg)) {
                    o4BF.wxVkey = 1;
                    var lKCF = _n('v');
                    _rz(z, lKCF, 'class', 178, e, s, gg);
                    var aLCF = _n('v');
                    _rz(z, aLCF, 'class', 179, e, s, gg);
                    var tMCF = _oz(z, 180, e, s, gg);
                    _(aLCF, tMCF);
                    _(lKCF, aLCF);
                    var eNCF = _n('v');
                    _rz(z, eNCF, 'class', 181, e, s, gg);
                    var bOCF = _oz(z, 182, e, s, gg);
                    _(eNCF, bOCF);
                    var oPCF = _n('v');
                    _rz(z, oPCF, 'class', 183, e, s, gg);
                    var xQCF = _oz(z, 184, e, s, gg);
                    _(oPCF, xQCF);
                    _(eNCF, oPCF);
                    _(lKCF, eNCF);
                    _(o4BF, lKCF);
                }
                o4BF.wxXCkey = 1;
                _(oXBF, h3BF);
                var oRCF = _n('v');
                _rz(z, oRCF, 'class', 185, e, s, gg);
                var fSCF = _mz(z, 'v', ['bind:tap', 186, 'class', 1], [], e, s, gg);
                var cTCF = _oz(z, 188, e, s, gg);
                _(fSCF, cTCF);
                _(oRCF, fSCF);
                var hUCF = _mz(z, 'v', ['bind:tap', 189, 'class', 1], [], e, s, gg);
                var oVCF = _oz(z, 191, e, s, gg);
                _(hUCF, oVCF);
                _(oRCF, hUCF);
                _(oXBF, oRCF);
                _(bWBF, oXBF);
                _(f58E, bWBF);
            }
            var c68E = _v();
            _(o28E, c68E);
            if (_oz(z, 192, e, s, gg)) {
                c68E.wxVkey = 1;
                var cWCF = _mz(z, 'dv', ['bind:close', 193, 'bind:subscribe', 1], [], e, s, gg);
                _(c68E, cWCF);
            }
            var h78E = _v();
            _(o28E, h78E);
            if (_oz(z, 195, e, s, gg)) {
                h78E.wxVkey = 1;
                var oXCF = _mz(z, 'pa', ['bind:hiddenNewSubscribeGuide', 196, 'limitsLineNumber', 1, 'title', 2], [], e, s, gg);
                _(h78E, oXCF);
            }
            var o88E = _v();
            _(o28E, o88E);
            if (_oz(z, 199, e, s, gg)) {
                o88E.wxVkey = 1;
                var lYCF = _mz(z, 'o1', ['bind:close', 200, 'bind:repeatSubscribe', 1, 'subscribeTimes', 2], [], e, s, gg);
                _(o88E, lYCF);
            }
            var c98E = _v();
            _(o28E, c98E);
            if (_oz(z, 203, e, s, gg)) {
                c98E.wxVkey = 1;
                var aZCF = _mz(z, 'cs', ['bind:closeDialog', 204, 'orderSn', 1, 'publicNumber', 2, 'refresh', 3], [], e, s, gg);
                _(c98E, aZCF);
            }
            x38E.wxXCkey = 1;
            x38E.wxXCkey = 3;
            o48E.wxXCkey = 1;
            o48E.wxXCkey = 3;
            f58E.wxXCkey = 1;
            f58E.wxXCkey = 3;
            c68E.wxXCkey = 1;
            c68E.wxXCkey = 3;
            h78E.wxXCkey = 1;
            h78E.wxXCkey = 3;
            o88E.wxXCkey = 1;
            o88E.wxXCkey = 3;
            c98E.wxXCkey = 1;
            c98E.wxXCkey = 3;
            _(r, o28E);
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
                g = '$gwx14_XC_48';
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
    $gwx14_XC_48();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/orderRefundToC/orderRefundToC.wxml'] = [$gwx14_XC_48, './packageToC/pages/orderRefundToC/orderRefundToC.wxml'];
} else {
    __wxAppCode__['packageToC/pages/orderRefundToC/orderRefundToC.wxml'] = $gwx14_XC_48('./packageToC/pages/orderRefundToC/orderRefundToC.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/pages/orderRefundToC/orderRefundToC.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'g6_{background-color:#fff;line-height:1;min-height:100vh;padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'g6_ .',
            [1],
            'g6-{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 160],
            ';justify-content:space-between;padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'g6_ .',
            [1],
            'g6- .',
            [1],
            'f2b .',
            [1],
            'dl6{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'g6_ .',
            [1],
            'g6- .',
            [1],
            'f2b .',
            [1],
            'f2c{color:#9c9c9c;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'g6_ .',
            [1],
            'g6- .',
            [1],
            'g7a{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-repeat:no-repeat;background-size:cover;height:',
            [0, 32],
            ';margin-top:',
            [0, -30],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'ciu{background-color:#fff;margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'ciu .',
            [1],
            't{font-weight:700;padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'ciu .',
            [1],
            'ao5,.',
            [1],
            'ciu .',
            [1],
            't{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 104],
            '}\n.',
            [1],
            'ciu .',
            [1],
            'ao5{padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'ciu .',
            [1],
            'ao5 .',
            [1],
            'ic{color:#151516;flex-shrink:0;font-weight:700;margin-right:',
            [0, 32],
            '}\n.',
            [1],
            'ciu .',
            [1],
            'ao5 .',
            [1],
            'f1z{color:#58595b;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ciu .',
            [1],
            'ao5 .',
            [1],
            'f1z.',
            [1],
            'g7b{color:#9c9c9c}\n.',
            [1],
            'ciu .',
            [1],
            'ao5 .',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7f48.png.slim.png");flex-shrink:0;height:',
            [0, 48],
            ';margin-left:',
            [0, 8],
            ';white-space:nowrap;width:',
            [0, 24],
            '}\n.',
            [1],
            'ciu .',
            [1],
            'ao5 .',
            [1],
            'ev,.',
            [1],
            'f15{background-size:contain}\n.',
            [1],
            'f15{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5b99.png");height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'f15.',
            [1],
            'h7{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c145.png")}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10{align-items:flex-start;display:flex;padding:',
            [0, 28],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10:not(:last-of-type){border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10.',
            [1],
            'ab{opacity:.5}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'left{flex-shrink:0;margin-top:',
            [0, 4],
            '}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right{margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'ai0{border-bottom:1px solid rgba(0,0,0,.03);color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 44],
            ';padding-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'ai0 .',
            [1],
            'ellipsis{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'ai0 .',
            [1],
            'ellipsis .',
            [1],
            'dl{color:#58595b}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'f11{font-size:',
            [0, 30],
            ';line-height:1;margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'ah4{justify-content:space-between;margin-top:',
            [0, 26],
            '}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'ah4,.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'ah4 .',
            [1],
            'f12{align-items:center;display:flex}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'ah4 .',
            [1],
            'f12 .',
            [1],
            'ay4{font-size:',
            [0, 40],
            ';line-height:1;margin-right:',
            [0, 8],
            '}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'ah4 .',
            [1],
            'f12 wx-input{font-size:',
            [0, 48],
            ';font-weight:700;height:',
            [0, 58],
            '}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'ah4 .',
            [1],
            'f12 .',
            [1],
            'aam{color:#9c9c9c;font-size:',
            [0, 30],
            ';font-weight:400}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'ah4 .',
            [1],
            'f12.',
            [1],
            'h7{color:#ff6722}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'ah4 .',
            [1],
            'cve{color:#9c9c9c;flex-shrink:0;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'age .',
            [1],
            'b6c .',
            [1],
            'f10 .',
            [1],
            'right .',
            [1],
            'f13{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 12],
            ';text-align:right}\n.',
            [1],
            'age .',
            [1],
            'f14{border-top:1px solid rgba(0,0,0,.03);font-size:',
            [0, 30],
            ';justify-content:space-between;line-height:1;padding:',
            [0, 32],
            '}\n.',
            [1],
            'age .',
            [1],
            'f14,.',
            [1],
            'age .',
            [1],
            'f14 .',
            [1],
            'left{align-items:center;display:flex}\n.',
            [1],
            'age .',
            [1],
            'f14 .',
            [1],
            'left{color:#151516}\n.',
            [1],
            'age .',
            [1],
            'f14 .',
            [1],
            'left .',
            [1],
            'f15{margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'age .',
            [1],
            'f14 .',
            [1],
            'right{color:#58595b}\n.',
            [1],
            'gn .',
            [1],
            'f16 .',
            [1],
            'e1h{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 104],
            ';line-height:1;padding:',
            [0, 32],
            '}\n.',
            [1],
            'gn .',
            [1],
            'f16 .',
            [1],
            'e1h .',
            [1],
            'b2z{font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'gn .',
            [1],
            'f16 .',
            [1],
            'e1h .',
            [1],
            'f17{color:#9c9c9c;display:flex;font-size:',
            [0, 28],
            ';margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'gn .',
            [1],
            'f16 .',
            [1],
            'e1h .',
            [1],
            'f17 .',
            [1],
            'f18{color:#58595b}\n.',
            [1],
            'gn .',
            [1],
            'f16 .',
            [1],
            'f19{padding:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'gn .',
            [1],
            'f16 .',
            [1],
            'cz_{color:#58595b;display:block;font-size:',
            [0, 30],
            ';line-height:',
            [0, 44],
            ';margin-bottom:',
            [0, 40],
            ';min-height:',
            [0, 160],
            ';overflow:hidden}\n.',
            [1],
            'gn .',
            [1],
            'f16 .',
            [1],
            'f1_{width:100%}\n.',
            [1],
            'gn .',
            [1],
            'f16 .',
            [1],
            'amw{display:flex;flex-wrap:wrap}\n.',
            [1],
            'bis{height:',
            [0, 140],
            '}\n.',
            [1],
            'ha{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;position:fixed;right:0;z-index:10}\n.',
            [1],
            'ha .',
            [1],
            'br1{color:#58595b;font-size:',
            [0, 28],
            ';height:',
            [0, 140],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'ha .',
            [1],
            'br1,.',
            [1],
            'ha .',
            [1],
            'br1 .',
            [1],
            'left{align-items:center;display:flex}\n.',
            [1],
            'ha .',
            [1],
            'br1 .',
            [1],
            'left .',
            [1],
            'f15{margin-right:',
            [0, 12],
            '}\n.',
            [1],
            'ha .',
            [1],
            'br1 .',
            [1],
            'right{align-items:center;display:flex}\n.',
            [1],
            'ha .',
            [1],
            'br1 .',
            [1],
            'right .',
            [1],
            'ep{color:#ff6722;font-size:',
            [0, 36],
            ';margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'ha .',
            [1],
            'br1 .',
            [1],
            'right .',
            [1],
            'lf{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:',
            [0, 234],
            '}\n.',
            [1],
            'vr{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/8449.png.slim.png");background-size:contain;height:',
            [0, 40],
            ';margin-right:',
            [0, 32],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'vp{background-color:#fff;padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'vp .',
            [1],
            'vq{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#58595b;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';justify-content:space-between}\n.',
            [1],
            'f1-{background-color:#fff;line-height:1;min-height:40vh;padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'f1- .',
            [1],
            'f2a{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#58595b;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 140],
            ';justify-content:space-between}\n.',
            [1],
            'f1- .',
            [1],
            'f2a .',
            [1],
            'f2b .',
            [1],
            'dl6{color:#151516;font-size:',
            [0, 32],
            ';margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'f1- .',
            [1],
            'f2a .',
            [1],
            'f2b .',
            [1],
            'f2c{color:#9c9c9c;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'c8j{background-color:#fff;border-radius:',
            [0, 16],
            ';color:#151516;overflow:hidden;width:',
            [0, 580],
            '}\n.',
            [1],
            'c8j .',
            [1],
            'ep{color:#ff6722}\n.',
            [1],
            'c8j .',
            [1],
            't{display:flex;font-size:',
            [0, 34],
            ';font-weight:700;justify-content:center;line-height:',
            [0, 46],
            ';margin-top:',
            [0, 48],
            '}\n.',
            [1],
            'c8j .',
            [1],
            'a6q{max-height:',
            [0, 400],
            '}\n.',
            [1],
            'c8j .',
            [1],
            'f10{align-items:center;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 80],
            ';justify-content:space-between;margin:0 auto;width:',
            [0, 516],
            '}\n.',
            [1],
            'c8j .',
            [1],
            'f10:not(:first-of-type){border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'c8j .',
            [1],
            'f10 .',
            [1],
            'left{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;max-width:',
            [0, 350],
            ';overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.',
            [1],
            'c8j .',
            [1],
            'f10 .',
            [1],
            'right{color:#58595b;display:flex}\n.',
            [1],
            'c8j .',
            [1],
            'z{align-items:stretch;border-top:1px solid rgba(0,0,0,.03);display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 112],
            ';line-height:',
            [0, 112],
            ';margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'c8j .',
            [1],
            'z .',
            [1],
            '_{border-right:1px solid rgba(0,0,0,.03);color:#9c9c9c}\n.',
            [1],
            'c8j .',
            [1],
            'z .',
            [1],
            '_,.',
            [1],
            'c8j .',
            [1],
            'z .',
            [1],
            'aa{flex:1;text-align:center}\n.',
            [1],
            'c8j .',
            [1],
            'z .',
            [1],
            'aa{color:var(--theme-color-green,#07c160);font-weight:700}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToC/pages/orderRefundToC/orderRefundToC.wxss:1:2393)',
        {
            path: './packageToC/pages/orderRefundToC/orderRefundToC.wxss'
        }
    );
}
