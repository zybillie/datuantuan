$gwx7_XC_61 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_61 || [];
        function gz$gwx7_XC_61_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_61_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_61_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_61_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '导出订单小票']);
                Z([3, 'gk_']);
                Z([3, 'page-container']);
                Z([3, 'ads']);
                Z([[7], [3, 'showMoneyInfo']]);
                Z([[7], [3, 'showCaptainInfo']]);
                Z([3, 'e_']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/99fd.jpeg']]]);
                Z([3, '#f0f0f0']);
                Z([[7], [3, 'ready']]);
                Z([3, 'white']);
                Z([[7], [3, 'showEmailDialog']]);
                Z([3, 'closeEmailDialog']);
                Z([3, 'send']);
                Z([3, 'RECEIPT']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_61_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_61_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_61 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_61 = true;
        var x = ['./packageToB/pages/customPrint/customPrint.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_61_1();
            var cFFC = _n('r');
            _rz(z, cFFC, 'style', 0, e, s, gg);
            var cIFC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cFFC, cIFC);
            var oJFC = _mz(z, 'v', ['class', 2, 'id', 1], [], e, s, gg);
            var lKFC = _n('v');
            _rz(z, lKFC, 'class', 4, e, s, gg);
            var aLFC = _v();
            _(lKFC, aLFC);
            if (_oz(z, 5, e, s, gg)) {
                aLFC.wxVkey = 1;
            }
            var tMFC = _v();
            _(lKFC, tMFC);
            if (_oz(z, 6, e, s, gg)) {
                tMFC.wxVkey = 1;
                var eNFC = _mz(z, 'g', ['externalClass', 7, 'src', 1], [], e, s, gg);
                _(tMFC, eNFC);
            }
            aLFC.wxXCkey = 1;
            tMFC.wxXCkey = 1;
            tMFC.wxXCkey = 3;
            _(oJFC, lKFC);
            var bOFC = _n('t');
            _rz(z, bOFC, 'bgColor', 9, e, s, gg);
            _(oJFC, bOFC);
            _(cFFC, oJFC);
            var hGFC = _v();
            _(cFFC, hGFC);
            if (_oz(z, 10, e, s, gg)) {
                hGFC.wxVkey = 1;
                var oPFC = _n('t');
                _rz(z, oPFC, 'bgColor', 11, e, s, gg);
                _(hGFC, oPFC);
            }
            var oHFC = _v();
            _(cFFC, oHFC);
            if (_oz(z, 12, e, s, gg)) {
                oHFC.wxVkey = 1;
                var xQFC = _mz(z, 'cy', ['bind:close', 13, 'bind:submit', 1, 'exportType', 2], [], e, s, gg);
                _(oHFC, xQFC);
            }
            hGFC.wxXCkey = 1;
            hGFC.wxXCkey = 3;
            oHFC.wxXCkey = 1;
            oHFC.wxXCkey = 3;
            _(r, cFFC);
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
                g = '$gwx7_XC_61';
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
    $gwx7_XC_61();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/customPrint/customPrint.wxml'] = [$gwx7_XC_61, './packageToB/pages/customPrint/customPrint.wxml'];
} else {
    __wxAppCode__['packageToB/pages/customPrint/customPrint.wxml'] = $gwx7_XC_61('./packageToB/pages/customPrint/customPrint.wxml');
}
__wxRoute = 'packageToB/pages/customPrint/customPrint';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/customPrint/customPrint.js';
define(
    'packageToB/pages/customPrint/customPrint.js',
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
        var n = require('../../$/a5');
        var o = require('../../c');
        var i = (e) =>
            e
                ? {
                      nickname: '晴空万里',
                      phone: '188****8888',
                      receiver: '张*',
                      receiveAddress: '河北省秦皇岛市北戴河区中山大道12号'
                  }
                : {
                      nickname: '晴空万里',
                      phone: '18888888888',
                      receiver: '张三',
                      receiveAddress: '河北省秦皇岛市北戴河区中山大道12号'
                  };
        (0, n.p)({
            pageProperties: o.az,
            data: {
                hideSensitiveInfo: false,
                sensitiveInfo: i(),
                showMoneyInfo: false,
                moneyInfo: {
                    moneyLabel: '',
                    moneyValue: ''
                },
                showCaptainInfo: false,
                orderTypes: [
                    {
                        name: '按跟团号顺序导出',
                        sort: 0
                    },
                    {
                        name: '按团长顺序导出',
                        sort: 3
                    },
                    {
                        name: '按物流类型导出',
                        sort: 1
                    },
                    {
                        name: '相同下单人的订单排在一起',
                        sort: 2
                    }
                ],
                typeIndex: 0
            },
            baseTop: 68,
            sensitiveInfoTop: 165,
            moneyInfoTop: 260,
            onLoad: (0, t._)(function (e) {
                var that = this;
                that.query = that.$query || e || {};
                that.fetchLastConfig();
                that.initDomInfo();
                that.initEvents();
                return (0, t.f)();
            }),
            onUnload() {
                if (this.onCancelSetCustomPrint) {
                    this.onCancelSetCustomPrint();
                }
            },
            initDomInfo() {
                try {
                    var e = uni.createSelectorQuery();
                    e.select('#page-container').boundingClientRect((e) => {
                        this.baseTop = e.top;
                    });
                    e.select('#sensitive-info').boundingClientRect((e) => {
                        this.sensitiveInfoTop = e.top;
                    });
                    e.select('#money-info').boundingClientRect((e) => {
                        this.moneyInfoTop = e.top;
                    });
                    e.select('#captain-info').boundingClientRect((e) => {
                        this.captainInfoTop = e.top;
                    });
                    e.exec();
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    this.$error({
                        name: 'customPrint initDomInfo error',
                        msg: 'customPrint initDomInfo error',
                        e: e
                    });
                }
            },
            initEvents() {
                this.onCancelSetCustomPrint = t.J.listenOnce(116, (e) => {
                    var { collectionActivityNo: t, startDate: n, endDate: o, filterCondition: i = [], isSelectOrderSn: a = false, startOrderSn: s, endOrderSn: r } = e || {};
                    this.setData({
                        collectionActivityNo: t,
                        startDate: n,
                        endDate: o,
                        filterCondition: i,
                        isSelectOrderSn: a,
                        startOrderSn: s,
                        endOrderSn: r
                    });
                });
            },
            fetchLastConfig: (0, t._)(function () {
                var that = this;
                var { orderTypes: n } = that;
                return (0, t.n)(
                    (0, t.o)(function () {
                        return (0, t.A)(o.aA, function (t) {
                            if (t) {
                                var { maskSensitiveInfo: o, showGoodsAmount: i, showActivityOwnerInfo: a, sortType: s = 0 } = t;
                                var r = n.findIndex((e) => e.sort === s);
                                that.setData(
                                    {
                                        hideSensitiveInfo: !!o,
                                        showMoneyInfo: !!i,
                                        showCaptainInfo: !!a,
                                        typeIndex: r >= 0 ? r : 0
                                    },
                                    () => {
                                        that.changeInitData();
                                    }
                                );
                            }
                        });
                    }, t.q),
                    function () {
                        that.setData({
                            ready: true
                        });
                    }
                );
            }),
            changeInitData() {
                var { hideSensitiveInfo: e, showMoneyInfo: t } = this;
                if (e) {
                    this.setData({
                        sensitiveInfo: i(e)
                    });
                }
                if (t) {
                    this.setData({
                        moneyInfo: {
                            moneyLabel: '金额',
                            moneyValue: '8'
                        }
                    });
                }
            },
            onSensitiveChange(e) {
                var { value: n } = (0, t.g)(e);
                var o = i(n);
                this.setData({
                    hideSensitiveInfo: n,
                    sensitiveInfo: o
                });
                uni.pageScrollTo({
                    scrollTop: this.sensitiveInfoTop - this.baseTop,
                    duration: 300
                });
            },
            onMoneyChange(e) {
                var { value: n } = (0, t.g)(e);
                this.setData({
                    showMoneyInfo: n
                });
                n
                    ? this.setData({
                          moneyInfo: {
                              moneyLabel: '金额',
                              moneyValue: '8'
                          }
                      })
                    : this.setData({
                          moneyInfo: {
                              moneyLabel: '',
                              moneyValue: ''
                          }
                      });
                uni.pageScrollTo({
                    scrollTop: this.moneyInfoTop - this.baseTop,
                    duration: 300
                });
            },
            onCaptainChange(e) {
                var { value: n } = (0, t.g)(e);
                this.setData({
                    showCaptainInfo: n
                });
                uni.pageScrollTo({
                    scrollTop: this.captainInfoTop - this.baseTop,
                    duration: 300
                });
            },
            onOrderTypeChange(e) {
                var { value: n } = (0, t.g)(e);
                this.setData({
                    typeIndex: n
                });
            },
            openEmailDialog: (0, t._)(function () {
                this.setData({
                    showEmailDialog: true
                });
                return (0, t.f)();
            }),
            closeEmailDialog() {
                this.setData({
                    showEmailDialog: false
                });
            },
            send: (0, t._)(function (n) {
                var that = this;
                var {
                    collectionActivityNo: a,
                    startDate: s,
                    endDate: r,
                    hideSensitiveInfo: c,
                    showMoneyInfo: l,
                    showCaptainInfo: h,
                    typeIndex: d,
                    orderTypes: f,
                    filterCondition: p,
                    isSelectOrderSn: u,
                    startOrderSn: m,
                    endOrderSn: v
                } = that;
                var I = (0, o.aB)(p);
                var y = {};
                Object.assign(
                    y,
                    e({}, I),
                    u
                        ? {
                              participateNoStart: m,
                              participateNoEnd: v
                          }
                        : {}
                );
                var D = f[d] || {};
                var { email: T } = (0, t.g)(n);
                return (0, t.f)(
                    (0, o.aC)({
                        data: e(
                            {
                                emailAddress: T,
                                fileType: o.aD.ORDER_RECEIPT,
                                activityNo: a,
                                startDate: s,
                                endDate: r,
                                maskSensitiveInfo: c ? 1 : 0,
                                showGoodsAmount: l ? 1 : 0,
                                showActivityOwnerInfo: h ? 1 : 0,
                                sortType: D.sort || 0
                            },
                            y
                        )
                    }).catch(t.e),
                    function (e) {
                        if (e && e.success) {
                            that.hasSended = true;
                            that.showToast('操作成功，正在导出到邮箱', 2000);
                            setTimeout(() => {
                                that.closeEmailDialog();
                            }, 500);
                        }
                    }
                );
            }),
            showToast(e, n) {
                if (void 0 === n) {
                    n = 1500;
                }
                (0, t.h)({
                    title: e,
                    icon: 'none',
                    duration: n
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/customPrint/customPrint.js'
    }
);
require('./packageToB/pages/customPrint/customPrint.js');
