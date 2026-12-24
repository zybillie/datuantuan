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
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'headerTitle']]);
                Z([[7], [3, 'ready']]);
                Z([3, 'order-refund-to-c-page']);
                Z([[7], [3, 'showApplyType']]);
                Z([3, 'apply-refund-detail']);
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
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'applyTypeList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'ciu age']);
                Z([3, 'subOrder']);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'subOrderList']]);
                Z([3, 'subOrderSn']);
                Z([[6], [[7], [3, 'subOrder']], [3, 'platformDiscountAmount']]);
                Z([[6], [[7], [3, 'freightItem']], [3, 'freightAmount']]);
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
                Z(z[24]);
                Z([[7], [3, 'MAX_IMG_NUM']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'showApplyType']]
                ]);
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
                Z([[7], [3, 'item']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectedReasonId']],
                    [[6], [[7], [3, 'item']], [3, 'id']]
                ]);
                Z([3, 'hideChooseApplyTypeDialog']);
                Z([[7], [3, 'chooseApplyTypeDialogVisible']]);
                Z([3, '请选择申请类型']);
                Z([3, 'f1-']);
                Z(z[33]);
                Z([[7], [3, 'applyTypeList']]);
                Z([3, 'index']);
                Z([3, 'selectApplyType']);
                Z([3, 'f2a']);
                Z(z[38]);
                Z([
                    [2, '==='],
                    [[7], [3, 'applyType']],
                    [[6], [[7], [3, 'item']], [3, 'type']]
                ]);
                Z([[7], [3, 'confirmDialogVisible']]);
                Z([3, 'hideConfirmDialog']);
                Z([1, false]);
                Z([3, 'a6q']);
                Z([[7], [3, 'refundSuborderMap']]);
                Z([3, '*this']);
                Z([[6], [[7], [3, 'item']], [3, 'selected']]);
                Z([[6], [[7], [3, 'item']], [3, 'goodsSpecification']]);
                Z([[6], [[7], [3, 'freightItem']], [3, 'selected']]);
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
                Z(z[71]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_48 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_48 = true;
        var x = ['./packageToC/pages/orderRefundToC/orderRefundToC.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_48_1();
            var oTBC = _n('r');
            _rz(z, oTBC, 'style', 0, e, s, gg);
            var o2BC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oTBC, o2BC);
            var xUBC = _v();
            _(oTBC, xUBC);
            if (_oz(z, 2, e, s, gg)) {
                xUBC.wxVkey = 1;
                var l3BC = _n('v');
                _rz(z, l3BC, 'class', 3, e, s, gg);
                var a4BC = _v();
                _(l3BC, a4BC);
                if (_oz(z, 4, e, s, gg)) {
                    a4BC.wxVkey = 1;
                } else {
                    a4BC.wxVkey = 2;
                    var t5BC = _n('v');
                    _rz(z, t5BC, 'class', 5, e, s, gg);
                    var e6BC = _mz(z, 'v', ['bind:tap', 6, 'class', 1], [], e, s, gg);
                    var b7BC = _v();
                    _(e6BC, b7BC);
                    if (_oz(z, 8, e, s, gg)) {
                        b7BC.wxVkey = 1;
                    }
                    b7BC.wxXCkey = 1;
                    _(t5BC, e6BC);
                    var o8BC = _n('v');
                    _rz(z, o8BC, 'class', 9, e, s, gg);
                    var o0BC = _v();
                    _(o8BC, o0BC);
                    var fACC = function (hCCC, cBCC, oDCC, gg) {
                        var oFCC = _v();
                        _(oDCC, oFCC);
                        if (_oz(z, 13, hCCC, cBCC, gg)) {
                            oFCC.wxVkey = 1;
                        }
                        oFCC.wxXCkey = 1;
                        return oDCC;
                    };
                    o0BC.wxXCkey = 2;
                    _2z(z, 11, fACC, e, s, gg, o0BC, 'subOrder', 'index', 'subOrderSn');
                    var x9BC = _v();
                    _(o8BC, x9BC);
                    if (_oz(z, 14, e, s, gg)) {
                        x9BC.wxVkey = 1;
                    }
                    x9BC.wxXCkey = 1;
                    _(t5BC, o8BC);
                    var lGCC = _mz(
                        z,
                        'ee',
                        [
                            'bind:addImage',
                            15,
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
                    _(t5BC, lGCC);
                    var aHCC = _n('t');
                    _(t5BC, aHCC);
                    _(a4BC, t5BC);
                }
                a4BC.wxXCkey = 1;
                a4BC.wxXCkey = 3;
                _(xUBC, l3BC);
            }
            var oVBC = _v();
            _(oTBC, oVBC);
            if (_oz(z, 27, e, s, gg)) {
                oVBC.wxVkey = 1;
                var tICC = _n('t');
                _(oVBC, tICC);
            }
            var eJCC = _n('an');
            _rz(z, eJCC, 'id', 28, e, s, gg);
            _(oTBC, eJCC);
            var bKCC = _mz(z, 'p', ['bind:close', 29, 'show', 1, 'title', 2], [], e, s, gg);
            var oLCC = _mz(z, 'v', ['class', 32, 'slot', 1], [], e, s, gg);
            var xMCC = _v();
            _(oLCC, xMCC);
            var oNCC = function (cPCC, fOCC, hQCC, gg) {
                var cSCC = _mz(z, 'v', ['bind:tap', 36, 'class', 1, 'data-reason', 2], [], cPCC, fOCC, gg);
                var oTCC = _v();
                _(cSCC, oTCC);
                if (_oz(z, 39, cPCC, fOCC, gg)) {
                    oTCC.wxVkey = 1;
                }
                oTCC.wxXCkey = 1;
                _(hQCC, cSCC);
                return hQCC;
            };
            xMCC.wxXCkey = 2;
            _2z(z, 34, oNCC, e, s, gg, xMCC, 'item', 'index', 'id');
            var lUCC = _n('t');
            _(oLCC, lUCC);
            _(bKCC, oLCC);
            _(oTBC, bKCC);
            var aVCC = _mz(z, 'p', ['bind:close', 40, 'show', 1, 'title', 2], [], e, s, gg);
            var tWCC = _mz(z, 'v', ['class', 43, 'slot', 1], [], e, s, gg);
            var eXCC = _v();
            _(tWCC, eXCC);
            var bYCC = function (x1CC, oZCC, o2CC, gg) {
                var c4CC = _mz(z, 'v', ['bind:tap', 47, 'class', 1, 'data-item', 2], [], x1CC, oZCC, gg);
                var h5CC = _v();
                _(c4CC, h5CC);
                if (_oz(z, 50, x1CC, oZCC, gg)) {
                    h5CC.wxVkey = 1;
                }
                h5CC.wxXCkey = 1;
                _(o2CC, c4CC);
                return o2CC;
            };
            eXCC.wxXCkey = 2;
            _2z(z, 45, bYCC, e, s, gg, eXCC, 'item', 'index', 'index');
            var o6CC = _n('t');
            _(tWCC, o6CC);
            _(aVCC, tWCC);
            _(oTBC, aVCC);
            var fWBC = _v();
            _(oTBC, fWBC);
            if (_oz(z, 51, e, s, gg)) {
                fWBC.wxVkey = 1;
                var c7CC = _mz(z, 'c', ['bind:close', 52, 'showClose', 1], [], e, s, gg);
                var o8CC = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 54], [], e, s, gg);
                var a0CC = _v();
                _(o8CC, a0CC);
                var tADC = function (bCDC, eBDC, oDDC, gg) {
                    var oFDC = _v();
                    _(oDDC, oFDC);
                    if (_oz(z, 57, bCDC, eBDC, gg)) {
                        oFDC.wxVkey = 1;
                        var fGDC = _v();
                        _(oFDC, fGDC);
                        if (_oz(z, 58, bCDC, eBDC, gg)) {
                            fGDC.wxVkey = 1;
                        }
                        fGDC.wxXCkey = 1;
                    }
                    oFDC.wxXCkey = 1;
                    return oDDC;
                };
                a0CC.wxXCkey = 2;
                _2z(z, 55, tADC, e, s, gg, a0CC, 'item', 'index', '*this');
                var l9CC = _v();
                _(o8CC, l9CC);
                if (_oz(z, 59, e, s, gg)) {
                    l9CC.wxVkey = 1;
                }
                l9CC.wxXCkey = 1;
                _(c7CC, o8CC);
                _(fWBC, c7CC);
            }
            var cXBC = _v();
            _(oTBC, cXBC);
            if (_oz(z, 60, e, s, gg)) {
                cXBC.wxVkey = 1;
                var cHDC = _mz(z, 'dv', ['bind:close', 61, 'bind:subscribe', 1], [], e, s, gg);
                _(cXBC, cHDC);
            }
            var hYBC = _v();
            _(oTBC, hYBC);
            if (_oz(z, 63, e, s, gg)) {
                hYBC.wxVkey = 1;
                var hIDC = _mz(z, 'pa', ['bind:hiddenNewSubscribeGuide', 64, 'limitsLineNumber', 1, 'title', 2], [], e, s, gg);
                _(hYBC, hIDC);
            }
            var oZBC = _v();
            _(oTBC, oZBC);
            if (_oz(z, 67, e, s, gg)) {
                oZBC.wxVkey = 1;
                var oJDC = _mz(z, 'o1', ['bind:close', 68, 'bind:repeatSubscribe', 1, 'subscribeTimes', 2], [], e, s, gg);
                _(oZBC, oJDC);
            }
            var c1BC = _v();
            _(oTBC, c1BC);
            if (_oz(z, 71, e, s, gg)) {
                c1BC.wxVkey = 1;
                var cKDC = _mz(z, 'cs', ['bind:closeDialog', 72, 'orderSn', 1, 'publicNumber', 2, 'refresh', 3], [], e, s, gg);
                _(c1BC, cKDC);
            }
            xUBC.wxXCkey = 1;
            xUBC.wxXCkey = 3;
            oVBC.wxXCkey = 1;
            oVBC.wxXCkey = 3;
            fWBC.wxXCkey = 1;
            fWBC.wxXCkey = 3;
            cXBC.wxXCkey = 1;
            cXBC.wxXCkey = 3;
            hYBC.wxXCkey = 1;
            hYBC.wxXCkey = 3;
            oZBC.wxXCkey = 1;
            oZBC.wxXCkey = 3;
            c1BC.wxXCkey = 1;
            c1BC.wxXCkey = 3;
            _(r, oTBC);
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
    $gwx14_XC_48();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/orderRefundToC/orderRefundToC.wxml'] = [$gwx14_XC_48, './packageToC/pages/orderRefundToC/orderRefundToC.wxml'];
} else {
    __wxAppCode__['packageToC/pages/orderRefundToC/orderRefundToC.wxml'] = $gwx14_XC_48('./packageToC/pages/orderRefundToC/orderRefundToC.wxml');
}
__wxRoute = 'packageToC/pages/orderRefundToC/orderRefundToC';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/orderRefundToC/orderRefundToC.js';
define(
    'packageToC/pages/orderRefundToC/orderRefundToC.js',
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
        var s = require('../../../c');
        var i = require('../../$/a5');
        require('../../../n/bh/a');
        var r = require('../../$/hh');
        var a = require('../../$/kl');
        var o = require('../../c');
        var u = require('../../$/gr');
        var n = require('../../$/hj');
        var d = require('../../$/ho');
        var l = require('../../$/hn');
        function c(e) {
            if (void 0 === e) {
                e = {};
            }
            return (0, s.b)(
                t(
                    t(
                        {
                            url: '/api/ktt_order/customer/after_sales/create',
                            method: 'POST'
                        },
                        e
                    ),
                    {},
                    {
                        $c: true,
                        $e: true,
                        $s: true
                    }
                )
            );
        }
        function h(e) {
            if (void 0 === e) {
                e = {};
            }
            return (0, s.b)(
                t(
                    t(
                        {
                            url: '/api/ktt_order/customer/after_sales/modify',
                            method: 'POST'
                        },
                        e
                    ),
                    {},
                    {
                        $c: true,
                        $e: true,
                        $s: true
                    }
                )
            );
        }
        var p = 'realGoodsAmount';
        var b = [
            {
                type: r.R.REFUND,
                title: '我要退款（无需退货）',
                desc: '未收到货，或申请不退货直接退款'
            },
            {
                type: r.R.RETURN_GOODS,
                title: '我要退货退款',
                desc: '已收到货，申请寄回货物并退款'
            }
        ];
        var f = b.reduce((e, t) => ((e[t.type] = t), e), {});
        (0, i.p)({
            pageProperties: o.af,
            data: {
                MAX_DESC_LENGTH: 170,
                MAX_IMG_NUM: 6,
                MAX_CAN_REFUND_AMOUNT_KEY: p,
                REFUND_REASON_MAP: l.R,
                applyTypeList: b,
                APPLY_TYPE_MAP: f,
                refundReasonList: (0, d.g)(),
                REFUND_APPLY_TYPE: r.R,
                operationDesc: '',
                imageList: [],
                isEdit: false,
                showApplyType: false,
                headerTitle: '申请退款',
                applyType: r.R.REFUND,
                chooseReasonDialogVisible: false,
                selectedReasonId: '',
                orderInfo: {},
                freightItem: {},
                refundSuborderMap: {},
                totalRefundAmount: 0,
                totalRefundAmountStr: '0',
                isSelectAll: false,
                confirmDialogVisible: false,
                showPublicNumberDialog: false,
                publicNumber: s.bJ.INDEX_REFUND_DIALOG,
                orderRefundTemplateList: [],
                subscribeGuideVisible: false,
                subscribeTimes: 0,
                touchAllGuideDialog: false,
                repeatSubscribeShow: false
            },
            submitSuccessTime: 0,
            submiting: false,
            logList: [],
            onUnload() {
                if (this.timer) {
                    clearTimeout(this.timer);
                }
                if (this.logList.find((e) => 'repeat tap' === e.op)) {
                    this.$errorV2({
                        name: 'repeat_refund_submit',
                        errorCode: 17728302,
                        data: {
                            submitSuccessTime: this.submitSuccessTime,
                            activityNo: (this.orderInfo || {}).activityNo,
                            logList: this.logList
                        }
                    });
                }
            },
            onSignIn() {
                this.setBaseData();
                this.initData();
            },
            setBaseData() {
                var { order_sn: e } = this.$query;
                this.setData({
                    orderSn: e
                });
            },
            initData: (0, s._)(function () {
                var that = this;
                that.$showLoading({
                    mask: true
                });
                return (0, s.n)(
                    (0, s.o)(
                        function () {
                            that.loadSubscribeData();
                            return (0, s.f)(Promise.all([that.getAfterSalesDetail(), that.getOrderDetail()]), function () {
                                that.initApplyStatus();
                                that.setEditStatus();
                            });
                        },
                        function () {
                            that.$error({
                                msg: 'orderRefundToC initData error'
                            });
                        }
                    ),
                    function () {
                        that.$hideLoading();
                    }
                );
            }),
            getAfterSalesDetail: (0, s._)(function () {
                var that = this;
                var { orderSn: i } = that;
                if (i) {
                    return (0, s.f)(
                        that.$baseRequest(
                            t(
                                t({}, a.a),
                                {},
                                {
                                    data: {
                                        parentOrderSn: i,
                                        afterSalesBizSn: i
                                    }
                                }
                            )
                        ),
                        function (t) {
                            if (t && t.result) {
                                var { result: s } = t;
                                if (!(null == s ? void 0 : s.afterSalesBizSn)) {
                                    return;
                                }
                                that.setData({
                                    isEdit: true
                                });
                                that.lastAfterSalesDetail = s;
                            }
                        }
                    );
                }
            }),
            loadSubscribeData() {
                var that = this;
                s.cA.getInstance().then(function (t) {
                    if (void 0 === t) {
                        t = {};
                    }
                    var { refund: i } = (0, s.k)(t, 'templateVoMap') || {};
                    that.setData({
                        orderRefundTemplateList: i || []
                    });
                });
            },
            initApplyStatus() {
                var { isEdit: e, orderInfo: i } = this;
                var a = {};
                if (i.subActivityType === s.S.LOCAL_LIFE) {
                    a.applyTypeList = b.filter((e) => e.type === r.R.REFUND);
                }
                if (e) {
                    var o = (this.lastAfterSalesDetail || {}).applyType;
                    var u = o === r.R.RETURN_GOODS ? '修改退货退款申请' : '修改申请';
                    this.initApplyReasonList(o);
                    a.headerTitle = u;
                } else {
                    a.showApplyType = true;
                    a.headerTitle = '请选择退款类型';
                }
                this.setData(
                    t(
                        t({}, a),
                        {},
                        {
                            ready: true
                        }
                    )
                );
            },
            initApplyReasonList(e) {
                this.setData({
                    refundReasonList: (0, d.g)(e === r.R.RETURN_GOODS ? 'return' : 'refund')
                });
            },
            selectApplyType: (0, s._)(function (e) {
                var t = false;
                var that = this;
                var { item: a } = (0, s.g)(e);
                var o = a.type;
                that.$click({
                    page_el_sn: o === r.R.REFUND ? 5508426 : 5508425
                });
                return (0, s.d)(
                    function () {
                        if (o === r.R.RETURN_GOODS) {
                            return (0, s.f)(
                                that.$showModal({
                                    title: '您确认已收货，申请退货退款吗？',
                                    content: '需要您寄回商品，请确认已收货',
                                    cancelText: '暂不申请',
                                    confirmText: '确定申请',
                                    isInPage: true
                                }),
                                function (e) {
                                    that.$click({
                                        page_el_sn: e.confirm ? 5509644 : 5509647
                                    });
                                    e.confirm || (t = true);
                                }
                            );
                        }
                    },
                    function (e) {
                        if (t) {
                            return e;
                        }
                        that.initApplyReasonList(o);
                        that.hideChooseApplyTypeDialog();
                        that.setData({
                            applyType: o,
                            showApplyType: false,
                            headerTitle: o === r.R.REFUND ? '申请退款' : '申请退货退款'
                        });
                    }
                );
            }),
            getReasonIdByText(e) {
                var t = '';
                Object.entries(l.R).find((s) => {
                    var [i, r] = s;
                    if (e === r) {
                        t = i;
                        return true;
                    }
                });
                t || (t = n.D);
                return t;
            },
            getOrderDetail: (0, s._)(function () {
                var that = this;
                var { orderSn: i } = that;
                return (0, s.f)(
                    that.$baseRequest(
                        t(
                            t({}, s.fy),
                            {},
                            {
                                data: {
                                    parent_order_sn: i
                                }
                            }
                        )
                    ),
                    function (t) {
                        var i = (0, s.k)(t, 'result.order') || {};
                        that.setData({
                            orderInfo: (0, s.ec)(i),
                            refundSuborderMap: that.getRefundSuborderMapBySuborder(i.subOrderList)
                        });
                        that.initFreightItem();
                    }
                );
            }),
            getRefundSuborderMapBySuborder: (t) =>
                t.reduce((t, s) => {
                    var i = s.realGoodsAmount <= 0;
                    return Object.assign(
                        t,
                        e({}, s.subOrderSn, {
                            disable: i,
                            refundGoodsAmount: 0,
                            refundGoodsAmountStr: i ? '0' : '',
                            selected: false,
                            goodsName: s.goodsName,
                            goodsSpecification: s.goodsSpecification
                        })
                    );
                }, {}),
            initFreightItem() {
                var { orderInfo: e } = this;
                var { shippingAmount: t, serviceAmount: i } = e;
                var r = t || i;
                var a = {
                    selected: false,
                    freightAmount: r,
                    freightAmountStr: s.N.price(r, 100)
                };
                this.setData({
                    freightItem: a
                });
            },
            setEditStatus() {
                var { isEdit: e, refundSuborderMap: t, freightItem: i } = this;
                if (e && this.lastAfterSalesDetail) {
                    var a = this.lastAfterSalesDetail.applyType || r.R.REFUND;
                    var o = (0, s.k)(this.lastAfterSalesDetail, 'applyExtension.subExtensions') || [];
                    var u = (0, s.k)(this.lastAfterSalesDetail, 'applyExtension.description') || '';
                    var n = (0, s.k)(this.lastAfterSalesDetail, 'applyExtension.imageList') || [];
                    var d = (0, s.k)(this.lastAfterSalesDetail, 'applyExtension.reason') || '';
                    var l = (0, s.k)(this.lastAfterSalesDetail, 'applyExtension.refundShippingAmount') || 0;
                    o.forEach((e) => {
                        Object.assign(t[e.orderSn], {
                            selected: true,
                            subOrderSn: e.orderSn,
                            refundGoodsAmount: e.refundGoodsAmount,
                            refundGoodsAmountStr: s.N.price(e.refundGoodsAmount, 100)
                        });
                    });
                    Object.assign(i, {
                        selected: l > 0
                    });
                    this.setData({
                        applyType: a,
                        operationDesc: u,
                        imageList: n.map((e) => ({
                            url: e
                        })),
                        selectedReasonId: this.getReasonIdByText(d),
                        refundSuborderMap: t,
                        freightItem: i
                    });
                    this.updateTotalStatus();
                }
            },
            updateRefundSuborderMap(e, t) {
                var { refundSuborderMap: s } = this;
                Object.assign(s[e], t);
                this.setData({
                    refundSuborderMap: s
                });
                this.updateTotalStatus();
            },
            checkSelectAll() {
                var { refundSuborderMap: e, freightItem: t } = this;
                var s = !t.freightAmount || t.selected;
                return Object.values(e).reduce((e, t) => e && (t.disable || t.selected), true) && s;
            },
            handleSelectSubOrder(e) {
                var t = (0, s.g)(e, 'subOrderSn');
                var { refundSuborderMap: i, orderInfo: r } = this;
                var a = i[t];
                if (!a.disable) {
                    var o = {
                        selected: !a.selected
                    };
                    if (!a.selected && '' === a.refundGoodsAmountStr) {
                        var u = r.subOrderList.find((e) => e.subOrderSn === t)[p];
                        o.refundGoodsAmount = u;
                        o.refundGoodsAmountStr = s.N.price(u, 100);
                    }
                    this.updateRefundSuborderMap(t, o);
                }
            },
            handleAmountInput(e) {
                var { value: t, subOrderSn: i } = (0, s.g)(e);
                var { refundSuborderMap: r } = this;
                (0, s.c5)(r, i + '.refundGoodsAmountStr', t);
                (0, s.c5)(r, i + '.refundGoodsAmount', Math.round(100 * parseFloat(t)));
                this.setData({
                    refundSuborderMap: r
                });
            },
            handleAmountBlur(e) {
                var { value: t, subOrderSn: i } = (0, s.g)(e);
                var { success: r, errorMsg: a, validateValue: o } = this.validateRefund(t, i);
                r ||
                    this.$showToast({
                        title: a
                    });
                this.updateRefundSuborderMap(i, {
                    selected: true,
                    refundGoodsAmountStr: o,
                    refundGoodsAmount: Math.round(100 * parseFloat(o))
                });
            },
            validateRefund(e, t) {
                var i = e.split('.');
                var r = i.length > 2 || (i[0].length > 1 && 0 === i[0].indexOf('0'));
                if (!/^[0-9]+([.]{1}[0-9]{0,2}){0,1}$/.test(e) || parseFloat(e, 10) < 0.01 || r) {
                    return {
                        success: false,
                        errorMsg: '请输入正确的金额数',
                        validateValue: '0'
                    };
                }
                var a = Math.round(100 * parseFloat(e, 10));
                var { orderInfo: o } = this;
                var u = o.subOrderList.find((e) => e.subOrderSn === t)[p];
                return a > u
                    ? {
                          success: false,
                          errorMsg: '输入退款金额超出范围',
                          validateValue: s.N.price(u, 100)
                      }
                    : {
                          success: true,
                          validateValue: e
                      };
            },
            handleSelectFright() {
                var { freightItem: e } = this;
                this.setData({
                    'freightItem.selected': !e.selected
                });
                this.updateTotalStatus();
            },
            handleSelectAll() {
                var { refundSuborderMap: e, isSelectAll: t, freightItem: i, orderInfo: r } = this;
                if (r.subOrderList) {
                    r.subOrderList.forEach((i) => {
                        var r = e[i.subOrderSn];
                        if (!r.disable && ((r.selected = !t), !t && '' === r.refundGoodsAmountStr)) {
                            var a = i[p];
                            r.refundGoodsAmount = a;
                            r.refundGoodsAmountStr = s.N.price(a, 100);
                        }
                    });
                    var a = {
                        refundSuborderMap: e
                    };
                    if (i.freightAmount) {
                        i.selected = !t;
                        a.freightItem = i;
                    }
                    this.setData(a);
                    this.updateTotalStatus();
                }
            },
            updateTotalStatus() {
                var { refundSuborderMap: e, freightItem: t } = this;
                var i = Object.values(e).reduce((e, t) => e + (t.selected ? t.refundGoodsAmount : 0), 0) + (t.selected ? t.freightAmount : 0);
                var r = s.N.price(i, 100);
                this.setData({
                    totalRefundAmount: i,
                    totalRefundAmountStr: r,
                    isSelectAll: this.checkSelectAll()
                });
            },
            showChooseReasonDialog() {
                this.setData({
                    chooseReasonDialogVisible: true
                });
            },
            hideChooseReasonDialog() {
                this.setData({
                    chooseReasonDialogVisible: false
                });
            },
            showChooseApplyTypeDialog() {
                this.setData({
                    chooseApplyTypeDialogVisible: true
                });
            },
            hideChooseApplyTypeDialog() {
                this.setData({
                    chooseApplyTypeDialogVisible: false
                });
            },
            handleTapReasonItem(e) {
                var t = (0, s.g)(e, 'reason');
                this.setData({
                    selectedReasonId: t.id
                });
                this.hideChooseReasonDialog();
            },
            handleTextareaInput(e) {
                var t = (0, s.g)(e, 'value') || '';
                this.setData({
                    operationDesc: t
                });
            },
            handleGalleryUrlChange(e) {
                var { galleryUrl: t } = (0, s.g)(e);
                this.setData({
                    imageList: t
                });
            },
            deleteThumbnail(e) {
                var { imageList: t = [] } = this;
                var { index: i } = (0, s.g)(e);
                t.splice(i, 1);
                this.setData({
                    imageList: t
                });
            },
            addThumbnail: (0, s._)(function () {
                var that = this;
                return (0, s.f)(
                    that.chooseImg().catch((e) => {}),
                    function (t) {
                        if (!((t = t || []).length <= 0)) {
                            var i = [];
                            that.$showLoading({
                                mask: true
                            });
                            var r = [];
                            return (0, s.n)(
                                (0, s.fv)(t.entries(), function (e) {
                                    var [t, a] = e;
                                    return (0, s.f)(
                                        (0, s.at)({
                                            filePath: a,
                                            anti: true,
                                            antiOptions: {
                                                routeType: s.R.BASE_PICTURE_RISK,
                                                pictureTypeCode: u.A.CUSTOMER_EDIT_AFTER_SALES,
                                                hideToast: true
                                            }
                                        }).catch((e) => {}),
                                        function (e) {
                                            var { originUrl: s } = e || {};
                                            s
                                                ? i.push({
                                                      url: s
                                                  })
                                                : r.push(t);
                                        }
                                    );
                                }),
                                function () {
                                    that.$hideLoading();
                                    if (r.length > 0) {
                                        var t = r.reduce((e, t) => (e ? e + '、' + (t + 1) : t + 1), '');
                                        that.$showToast({
                                            title: '第' + t + '张图片存在违规信息，请重新上传',
                                            duration: 2000
                                        });
                                    }
                                    i = i.filter((e) => e.url);
                                    var { imageList: s } = that;
                                    that.setData({
                                        imageList: s.concat(i)
                                    });
                                }
                            );
                        }
                    }
                );
            }),
            chooseImg: (0, s._)(function () {
                var { imageList: e } = this;
                var t = 6 - e.length;
                return t <= 0
                    ? []
                    : (0, s.f)(
                          (0, s.as)({
                              count: t,
                              sizeType: ['original', 'compressed'],
                              sourceType: ['album', 'camera']
                          }).catch(() => ({})),
                          function (e) {
                              var { tempFilePaths: t = [] } = e;
                              return t;
                          }
                      );
            }),
            handleTapSubmit() {
                this.$click({
                    page_el_sn: 4741080
                });
                this.submitSuccessTime
                    ? this.logList.push({
                          op: 'repeat tap',
                          position: 'submitBtn'
                      })
                    : this.checkSubmit() &&
                      this.setData({
                          confirmDialogVisible: true
                      });
            },
            hideConfirmDialog() {
                this.setData({
                    confirmDialogVisible: false
                });
            },
            handleConfirmRefund: (0, s.bX)(
                (0, s._)(function () {
                    var that = this;
                    if (!that.submiting) {
                        if (!that.submitSuccessTime) {
                            that.submiting = true;
                            return (0, s.f)(
                                that.customerEditAfterSales().catch((e) => {}),
                                function (t) {
                                    that.submiting = false;
                                    if (t) {
                                        that.submitSuccessTime = Date.now();
                                        that.$showToast({
                                            title: '提交成功'
                                        });
                                        that.hideConfirmDialog();
                                        that.afterRefundSuccess();
                                    }
                                }
                            );
                        }
                        that.logList.push({
                            op: 'repeat tap',
                            position: 'confirmBtn'
                        });
                    }
                }),
                500
            ),
            backToOrder() {
                if (this.timer) {
                    clearTimeout(this.timer);
                }
                var e = () => {
                    var { showPublicNumberDialog: e, touchAllGuideDialog: t, subscribeGuideVisible: i, repeatSubscribeShow: r } = this;
                    e || t || i || r
                        ? this.logList.push({
                              op: 'backToOrder fail',
                              data: {
                                  showPublicNumberDialog: e,
                                  touchAllGuideDialog: t,
                                  subscribeGuideVisible: i,
                                  repeatSubscribeShow: r
                              }
                          })
                        : (0, s.dy)();
                };
                this.submitSuccessTime && Date.now() - this.submitSuccessTime < 1000
                    ? (this.logList.push({
                          op: 'backToOrder',
                          sleep: true
                      }),
                      (this.timer = setTimeout(() => {
                          e();
                      }, 1000)))
                    : (this.logList.push({
                          op: 'backToOrder',
                          sleep: false
                      }),
                      e());
            },
            afterRefundSuccess() {
                this.updatePublicNumberGuide(s.bJ.INDEX_REFUND_DIALOG);
            },
            checkSubscribe() {
                var { orderRefundTemplateList: e } = this;
                e.length ? this.guideAndSubscribe() : this.backToOrder();
            },
            guideAndSubscribe: (0, s._)(function () {
                var that = this;
                var { orderRefundTemplateList: t } = that;
                return (0, s.f)((0, s.F)(t), function (t) {
                    var { allAuth: s, mainSwitch: i, canUseRequestSubscribeFunc: r } = t;
                    r && i
                        ? s
                            ? that.subscribeMessage()
                            : (that.setData({
                                  subscribeGuideVisible: true
                              }),
                              that.logList.push({
                                  op: 'showSubscribeGuide'
                              }))
                        : that.backToOrder();
                });
            }),
            hideSubscribeGuide() {
                this.setData({
                    subscribeGuideVisible: false
                });
            },
            subscribeMessage: (0, s._)(function (e) {
                if (void 0 === e) {
                    e = {};
                }
                var that = this;
                var { orderRefundTemplateList: i, orderSn: r, subscribeTimes: a } = that;
                return (0, s.f)((0, s.F)(i), function (o) {
                    var { allAccept: u, allAuth: n } = o;
                    (e && e.repeat) ||
                        that.setData({
                            subscribeTimes: 0
                        });
                    n ||
                        0 !== a ||
                        that.setData({
                            touchAllGuideDialog: true
                        });
                    that.logList.push({
                        op: 'subscribeMessage',
                        allAuth: n,
                        subscribeTimes: a
                    });
                    (0, s.cz)({
                        templateList: i,
                        orderSn: r,
                        scene: 'orderRefundToC',
                        directLog: true,
                        onAbort: () => {
                            that.setData({
                                touchAllGuideDialog: false
                            });
                            that.backToOrder();
                        },
                        onComplete: () => {
                            that.logList.push({
                                op: 'subscribeMessage onComplete'
                            });
                            that.setData({
                                touchAllGuideDialog: false
                            });
                        },
                        onSuccess: function (e) {
                            var { acceptCnt: s } = void 0 === e ? {} : e;
                            that.logList.push({
                                op: 'subscribeMessage onSuccess',
                                acceptCnt: s,
                                allAccept: u,
                                subscribeTimes: that.subscribeTimes
                            });
                            if (!u && s >= 1) {
                                var { subscribeTimes: i } = that;
                                i += 1;
                                that.$showToast({
                                    title: '订阅成功'
                                });
                                if (i < 20) {
                                    return void that.setData({
                                        subscribeTimes: i,
                                        repeatSubscribeShow: true
                                    });
                                }
                            }
                            that.backToOrder();
                        }
                    });
                });
            }),
            closeRepeatSubscribe() {
                this.logList.push({
                    op: 'closeRepeatSubscribe'
                });
                this.setData({
                    repeatSubscribeShow: false
                });
                this.backToOrder();
            },
            repeatSubscribe() {
                this.logList.push({
                    op: 'repeatSubscribe'
                });
                this.setData({
                    repeatSubscribeShow: false
                });
                this.subscribeMessage({
                    repeat: true
                });
            },
            hiddenNewSubscribeGuide() {
                this.logList.push({
                    op: 'hiddenNewSubscribeGuide'
                });
                this.setData({
                    touchAllGuideDialog: false
                });
            },
            subscribeSuccess(e) {
                var { success: t } = (0, s.g)(e);
                if (t) {
                    var { subscribeTimes: i } = this;
                    if ((i += 1) < 20) {
                        this.setData({
                            subscribeTimes: i,
                            repeatSubscribeShow: true
                        });
                    }
                } else {
                    this.backToOrder();
                }
            },
            updatePublicNumberGuide(e) {
                this.logList.push({
                    op: 'showPublicNumberDialog'
                });
                this.setData({
                    showPublicNumberDialog: true,
                    publicNumber: e
                });
            },
            closePublicNumberDialog(e) {
                var { subscribe: t } = (0, s.g)(e);
                this.logList.push({
                    op: 'closePublicNumberDialog',
                    subscribe: t
                });
                this.setData({
                    showPublicNumberDialog: false
                });
                t
                    ? this.$addNextShowCallback(() => {
                          this.checkSubscribe();
                      })
                    : this.checkSubscribe();
            },
            checkSubmit() {
                var { operationDesc: e, selectedReasonId: t } = this;
                var { success: s = false, errorMsg: i } = this.checkSelectedSubOrder();
                return s
                    ? l.R[t]
                        ? !!e ||
                          (this.$showToast({
                              title: '补充描述不得为空'
                          }),
                          false)
                        : (this.$showToast({
                              title: '您还未选择申请原因'
                          }),
                          false)
                    : (this.$showToast({
                          title: i
                      }),
                      false);
            },
            checkSelectedSubOrder() {
                var { refundSuborderMap: e, freightItem: t } = this;
                var s = Object.entries(e).filter((e) => {
                    var [t, s] = e;
                    return s.selected;
                });
                if (!(0 !== s.length || (t.freightAmount && t.selected))) {
                    return {
                        success: false,
                        errorMsg: '请选择退款商品'
                    };
                }
                for (var [i, r] of s) {
                    var { success: a, errorMsg: o } = this.validateRefund(r.refundGoodsAmountStr, i);
                    if (!a) {
                        return {
                            success: a,
                            errorMsg: o
                        };
                    }
                }
                return {
                    success: true
                };
            },
            customerEditAfterSales: (0, s._)(function () {
                var that = this;
                var { orderSn: t, operationDesc: i, imageList: r, isEdit: a, selectedReasonId: o, refundSuborderMap: u, totalRefundAmount: n, freightItem: d, applyType: p } = that;
                var b = a ? h : c;
                var f = Object.entries(u)
                    .filter((e) => {
                        var [t, s] = e;
                        return s.selected;
                    })
                    .map((e) => {
                        var [t, s] = e;
                        return {
                            subOrderSn: t,
                            refundGoodsAmount: s.refundGoodsAmount
                        };
                    });
                return (0, s.o)(
                    function () {
                        that.$showLoading({
                            mask: true
                        });
                        return (0, s.f)(
                            b({
                                data: {
                                    apply_type: p,
                                    parent_order_sn: t,
                                    refund_amount: n,
                                    operation_desc: i,
                                    image_list: r.map((e) => e.url),
                                    reason: l.R[o],
                                    sub_order_list: f,
                                    need_refund_shipping_fee: d.selected
                                }
                            }),
                            function () {
                                that.$hideLoading();
                                return true;
                            }
                        );
                    },
                    function (t) {
                        that.$hideLoading();
                        that.$showToast({
                            title: t.errorMsg || '系统错误'
                        });
                        return false;
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/orderRefundToC/orderRefundToC.js'
    }
);
require('./packageToC/pages/orderRefundToC/orderRefundToC.js');
