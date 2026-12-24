$gwx15_XC_20 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_20 || [];
        function gz$gwx15_XC_20_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([[6], [[7], [3, 'detail']], [3, 'parentOrderSn']]);
                Z([3, 'goToOrderDetail']);
                Z([3, 'card']);
                Z([[7], [3, 'extParams']]);
                Z([[7], [3, 'cardElSn']]);
                Z([3, 'dd3']);
                Z([[6], [[7], [3, 'detail']], [3, 'goodsImg']]);
                Z([3, 'm4']);
                Z([
                    [2, '==='],
                    [[7], [3, 'role']],
                    [1, 'c']
                ]);
                Z([1, false]);
                Z([[6], [[7], [3, 'detail']], [3, 'fmtContentImg']]);
                Z([1, 16]);
                Z([3, 'att']);
                Z([1, 174]);
                Z(z[15]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'detail']], [3, 'parentOrderSn']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'detail']], [3, 'orderComplaintStatus']],
                        [[6], [[7], [3, 'COMPLAINT_STATUS']], [3, 'COMPLETE']]
                    ]
                ]);
                Z([3, 'ha']);
                Z([3, 'ak4']);
                Z([
                    [2, '==='],
                    [[7], [3, 'role']],
                    [1, 'b']
                ]);
                Z([3, 'P7']);
                Z([3, 'btn as_']);
                Z(z[5]);
                Z([[6], [[7], [3, 'PAGE_EL_SN']], [3, 'detailAppealBtn']]);
                Z(z[3]);
                Z([3, 'btn as9']);
                Z([3, 'button']);
                Z(z[5]);
                Z([[6], [[7], [3, 'PAGE_EL_SN']], [3, 'detailHandleBtn']]);
                Z(z[10]);
                Z([3, 'withdraw']);
                Z(z[22]);
                Z(z[5]);
                Z([[6], [[7], [3, 'PAGE_EL_SN']], [3, 'detailWithDrawBtn']]);
                Z([[7], [3, 'showAppealFailDialog']]);
                Z([3, 'P_']);
                Z([3, 'inner']);
                Z([3, 'ak3']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'detail']], [3, 'curAppealCount']],
                    [1, 2]
                ]);
                Z([3, 'forwardOfficialCustomer']);
                Z([3, 'c6t']);
                Z([3, 'wx/e468']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_20 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_20 = true;
        var x = ['./packageOther/pages/complaintDetail/complaintDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_20_1();
            var cKT = _n('r');
            _rz(z, cKT, 'style', 0, e, s, gg);
            var ePT = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cKT, ePT);
            var oLT = _v();
            _(cKT, oLT);
            if (_oz(z, 2, e, s, gg)) {
                oLT.wxVkey = 1;
                var bQT = _mz(z, 'e', ['useNew', -1, 'bindtap', 3, 'data-element', 1, 'extParams', 2, 'log', 3, 'observerClass', 4], [], e, s, gg);
                var oRT = _mz(z, 'a', ['src', 8, 'vClass', 1], [], e, s, gg);
                _(bQT, oRT);
                _(oLT, bQT);
            }
            var lMT = _v();
            _(cKT, lMT);
            if (_oz(z, 10, e, s, gg)) {
                lMT.wxVkey = 1;
                var xST = _mz(z, 'ee', ['noGrayBg', -1, 'canEdit', 11, 'galleryUrl', 1, 'grap', 2, 'imgClass', 3, 'itemHeight', 4, 'itemWidth', 5], [], e, s, gg);
                _(lMT, xST);
            }
            var oTT = _n('t');
            _(cKT, oTT);
            var aNT = _v();
            _(cKT, aNT);
            if (_oz(z, 17, e, s, gg)) {
                aNT.wxVkey = 1;
                var fUT = _n('v');
                _rz(z, fUT, 'class', 18, e, s, gg);
                var cVT = _n('v');
                _rz(z, cVT, 'class', 19, e, s, gg);
                var hWT = _v();
                _(cVT, hWT);
                if (_oz(z, 20, e, s, gg)) {
                    hWT.wxVkey = 1;
                    var cYT = _mz(z, 'v', ['bindtap', 21, 'class', 1], [], e, s, gg);
                    var oZT = _mz(z, 'e', ['useNew', -1, 'extParams', 23, 'log', 1], [], e, s, gg);
                    _(cYT, oZT);
                    _(hWT, cYT);
                    var l1T = _mz(z, 'v', ['bindtap', 25, 'class', 1, 'data-element', 2], [], e, s, gg);
                    var a2T = _mz(z, 'e', ['useNew', -1, 'extParams', 28, 'log', 1], [], e, s, gg);
                    _(l1T, a2T);
                    _(hWT, l1T);
                }
                var oXT = _v();
                _(cVT, oXT);
                if (_oz(z, 30, e, s, gg)) {
                    oXT.wxVkey = 1;
                    var t3T = _mz(z, 'v', ['bindtap', 31, 'class', 1], [], e, s, gg);
                    var e4T = _mz(z, 'e', ['useNew', -1, 'extParams', 33, 'log', 1], [], e, s, gg);
                    _(t3T, e4T);
                    _(oXT, t3T);
                }
                hWT.wxXCkey = 1;
                hWT.wxXCkey = 3;
                oXT.wxXCkey = 1;
                oXT.wxXCkey = 3;
                _(fUT, cVT);
                var b5T = _n('t');
                _(fUT, b5T);
                _(aNT, fUT);
            }
            var tOT = _v();
            _(cKT, tOT);
            if (_oz(z, 35, e, s, gg)) {
                tOT.wxVkey = 1;
                var o6T = _mz(z, 'c', ['bind:close', 36, 'closeType', 1], [], e, s, gg);
                var x7T = _n('v');
                _rz(z, x7T, 'class', 38, e, s, gg);
                var o8T = _v();
                _(x7T, o8T);
                if (_oz(z, 39, e, s, gg)) {
                    o8T.wxVkey = 1;
                    var f9T = _mz(z, 'v', ['bindtap', 40, 'class', 1], [], e, s, gg);
                    var c0T = _n('a');
                    _rz(z, c0T, 'src', 42, e, s, gg);
                    _(f9T, c0T);
                    _(o8T, f9T);
                } else {
                    o8T.wxVkey = 2;
                }
                o8T.wxXCkey = 1;
                o8T.wxXCkey = 3;
                _(o6T, x7T);
                _(tOT, o6T);
            }
            oLT.wxXCkey = 1;
            oLT.wxXCkey = 3;
            lMT.wxXCkey = 1;
            lMT.wxXCkey = 3;
            aNT.wxXCkey = 1;
            aNT.wxXCkey = 3;
            tOT.wxXCkey = 1;
            tOT.wxXCkey = 3;
            _(r, cKT);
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
                g = '$gwx15_XC_20';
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
    $gwx15_XC_20();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/complaintDetail/complaintDetail.wxml'] = [$gwx15_XC_20, './packageOther/pages/complaintDetail/complaintDetail.wxml'];
} else {
    __wxAppCode__['packageOther/pages/complaintDetail/complaintDetail.wxml'] = $gwx15_XC_20('./packageOther/pages/complaintDetail/complaintDetail.wxml');
}
__wxRoute = 'packageOther/pages/complaintDetail/complaintDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/complaintDetail/complaintDetail.js';
define(
    'packageOther/pages/complaintDetail/complaintDetail.js',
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

        var a = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var e = require('../../c');
        require('../../../n/bh/a');
        (0, t.f_)({
            pageProperties: e.ak,
            behaviors: [],
            data: {
                role: '',
                orderComplaintId: '',
                title: '',
                detail: {},
                APPEAL_STATUS_MAP: e.ah,
                COMPLAINT_2ND_TYPE_MAP: e.al,
                COMPLAINT_STATUS: e.ag,
                showAppealFailDialog: false,
                PAGE_EL_SN: e.am,
                cardElSn: '',
                extParams: {}
            },
            methods: {
                onSignIn() {
                    var { order_complaint_role: a, order_complaint_id: t } = this.$query;
                    this.s({
                        role: a,
                        orderComplaintId: t
                    });
                    this.loadDetail();
                },
                loadDetail() {
                    var { role: a, orderComplaintId: i } = this;
                    this.$showLoading();
                    this.$baseRequest({
                        url: '/api/ktt_gateway/safe/order/complaint/query/detail',
                        $s: true,
                        $c: true,
                        data: {
                            orderComplaintId: i,
                            roleType: 'b' === a ? e.an.B : e.an.C
                        }
                    })
                        .then((a) => {
                            this.$hideLoading();
                            var { role: i } = this;
                            var r = (0, t.k)(a, 'result.detail') || {};
                            var { orderComplaintId: l, orderComplaintStatus: o, complaintAppealId: d, appealStatus: s } = r;
                            this.s({
                                title: e.ao[o],
                                detail: this.P6(r),
                                cardElSn: 'b' === i ? e.am.detailCardB : e.am.detailCard,
                                extParams: {
                                    order_complaint_id: l,
                                    order_complaint_status: o,
                                    appeal_id: d,
                                    appeal_status: s
                                }
                            });
                        })
                        .catch(() => {
                            this.$hideLoading();
                        });
                },
                P6(e) {
                    var { complaintAt: i, contentImg: r } = e;
                    return a(
                        a({}, e),
                        {},
                        {
                            fmtComplaintAt: i ? t.N.formatTime(i, 'YYYY/MM/dd hh:mm') : '',
                            fmtContentImg: Array.isArray(r)
                                ? r.map((a) => ({
                                      url: a
                                  }))
                                : []
                        }
                    );
                },
                P7() {
                    var {
                        extParams: a,
                        detail: { orderComplaintStatus: t, appealStatus: i }
                    } = this;
                    this.$click({
                        page_el_sn: e.am.detailAppealBtn,
                        extParams: a
                    });
                    if (t !== e.ag.COMPLETE) {
                        i !== e.ai.FAIL
                            ? this.P8()
                            : this.s({
                                  showAppealFailDialog: true
                              });
                    }
                },
                P8() {
                    if (this.showAppealFailDialog) {
                        this.s({
                            showAppealFailDialog: false
                        });
                    }
                    var {
                        orderComplaintId: a,
                        orderComplaintStatus: e,
                        complaintSecondType: i,
                        appealStatus: r,
                        curAppealCount: l,
                        appealContentImg: o,
                        appealContentText: d
                    } = this.detail;
                    t.J.trigger('complaintAppealDetail', {
                        orderComplaintId: a,
                        orderComplaintStatus: e,
                        complaintSecondType: i,
                        appealStatus: r,
                        curAppealCount: l,
                        appealContentImg: o,
                        appealContentText: d
                    });
                    this.P9();
                    (0, t.O)({
                        url: t.L.complaintAppeal,
                        params: {
                            canEdit: true
                        }
                    });
                },
                P9() {
                    this.$addNextShowCallback(() => {
                        this.loadDetail();
                    });
                },
                P_() {
                    this.s({
                        showAppealFailDialog: false
                    });
                },
                goToOrderDetail(a) {
                    var { element: i } = (0, t.g)(a);
                    var {
                        role: r,
                        detail: { parentOrderSn: l },
                        cardElSn: o,
                        extParams: d
                    } = this;
                    this.$click({
                        page_el_sn: 'card' === i ? o : e.am.detailHandleBtn,
                        extParams: d
                    });
                    if (r && l) {
                        this.P9();
                        (0, t.O)({
                            url: 'b' === r ? t.L.orderDetailB : t.L.orderDetail,
                            params: {
                                order_sn: l
                            }
                        });
                    }
                },
                withdraw: (0, t._)(function () {
                    var that = this;
                    var {
                        extParams: i,
                        detail: { orderComplaintStatus: r, orderComplaintId: l }
                    } = that;
                    that.$click({
                        page_el_sn: e.am.detailWithDrawBtn,
                        extParams: i
                    });
                    if (r !== e.ag.COMPLETE) {
                        return (0, t.f)(
                            that.$baseRequest({
                                url: '/api/ktt_gateway/safe/order/complaint/deal',
                                $s: true,
                                $e: true,
                                data: {
                                    orderComplaintId: l,
                                    dealType: e.ap.WITHDRAW
                                }
                            }),
                            function (t) {
                                if (null == t ? void 0 : t.success) {
                                    that.$showToast({
                                        title: '已撤销'
                                    });
                                    that.loadDetail();
                                }
                            }
                        );
                    }
                }),
                forwardOfficialCustomer() {
                    (0, t.es)();
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/complaintDetail/complaintDetail.js'
    }
);
require('./packageOther/pages/complaintDetail/complaintDetail.js');
