$gwx7_XC_40 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_40 || [];
        function gz$gwx7_XC_40_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '上传账单对账']);
                Z([3, 'handleChangeActivity']);
                Z([3, 'jv']);
                Z([[6], [[6], [[7], [3, 'activityDetail']], [3, 'goodsPicList']], [1, 0]]);
                Z([3, 'ghn']);
                Z([3, 'aspectFill']);
                Z([[6], [[6], [[6], [[7], [3, 'activityDetail']], [3, 'goodsPicList']], [1, 0]], [3, 'picUrl']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_40 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_40 = true;
        var x = ['./packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_40_1();
            var xAPB = _n('r');
            _rz(z, xAPB, 'style', 0, e, s, gg);
            var oBPB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xAPB, oBPB);
            var fCPB = _mz(z, 'v', ['bindtap', 2, 'class', 1], [], e, s, gg);
            var cDPB = _v();
            _(fCPB, cDPB);
            if (_oz(z, 4, e, s, gg)) {
                cDPB.wxVkey = 1;
                var hEPB = _mz(z, 'g', ['externalClass', 5, 'mode', 1, 'src', 2], [], e, s, gg);
                _(cDPB, hEPB);
            }
            cDPB.wxXCkey = 1;
            cDPB.wxXCkey = 3;
            _(xAPB, fCPB);
            var oFPB = _n('an');
            _rz(z, oFPB, 'id', 8, e, s, gg);
            _(xAPB, oFPB);
            _(r, xAPB);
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
                g = '$gwx7_XC_40';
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
    $gwx7_XC_40();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxml'] = [$gwx7_XC_40, './packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxml'];
} else {
    __wxAppCode__['packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxml'] = $gwx7_XC_40('./packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxml');
}
__wxRoute = 'packageToB/pages/acgOrderBillUpload/acgOrderBillUpload';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.js';
define(
    'packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.js',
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

        var t = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        var e = require('../../$/a5');
        var a = require('../../c');
        var c = require('../../$/ld');
        (0, e.p)({
            pageProperties: a.A,
            behaviors: [i.s, i.cd],
            data: {
                activityDetail: {
                    goodsPicList: [],
                    activityTitle: '',
                    time: '',
                    activityNo: ''
                }
            },
            onLoad() {
                var { activity_no: t } = this.$query;
                this.getActivityDetail({
                    activityNo: t
                });
            },
            getActivityDetail(t) {
                var { activityNo: e } = t;
                this.$baseRequest({
                    url: '/api/ktt_group/activity_feeds/query_feeds_by_no_list',
                    method: 'POST',
                    $c: true,
                    $s: true,
                    data: {
                        activityNoList: [e]
                    }
                }).then((t) => {
                    var { result: { activityFeedList: a = [] } = {} } = t;
                    var c = a[0];
                    if (c) {
                        var { activityTitle: r, startAt: s, endAt: o, goodsPicList: n } = c;
                        this.setData({
                            activityDetail: {
                                goodsPicList: n || [],
                                activityNo: e,
                                activityTitle: r || '',
                                time: i.N.formatTime(s, 'YYYY/M/d') + '-' + i.N.formatTime(o, 'YYYY/M/d')
                            }
                        });
                    }
                });
            },
            handleChangeActivity() {
                var {
                    activityDetail: { activityNo: t }
                } = this;
                this.$eventChannel.emitPromise(263, {
                    ListModel: a.Q,
                    activityNoList: t ? [t] : [],
                    onSelect: (t) => {
                        this.getActivityDetail(t[0]);
                        (0, i.dy)();
                    }
                });
                return (0, i.O)({
                    url: i.L.crmSelectActivity
                });
            },
            handleToWechatGuide() {
                (0, i.O)({
                    url: i.L.web,
                    params: {
                        src: 'https://mp.weixin.qq.com/s/kIbbo-2bGceCR46Nk8w5tA'
                    }
                });
            },
            handleToZFBGuide() {
                (0, i.O)({
                    url: i.L.web,
                    params: {
                        src: 'https://mp.weixin.qq.com/s/FbyGG5HrREeZn0BFJjc6qg'
                    }
                });
            },
            handleChooseFile(e) {
                var that = this;
                this.standardLogClick(e);
                var s = () => {
                    this.$hideLoading();
                    this.$showToast({
                        title: '没有匹配的账单，请重新选择文件'
                    });
                };
                i.w
                    .chooseMessageFile({
                        count: 1,
                        type: 'file',
                        extension: ['csv']
                    })
                    .then(
                        (0, i._)(function (e) {
                            var { path: o } = e.tempFiles[0] || {};
                            if (o) {
                                that.$showLoading();
                                return (0, i.f)((0, i.bP)('chain_sell', o).catch(i.e), function (e) {
                                    var { url: o = '' } = e || {};
                                    if (o) {
                                        var {
                                            activityDetail: { activityTitle: n, activityNo: l }
                                        } = that;
                                        return (0, i.f)(
                                            that
                                                .$baseRequest({
                                                    url: '/api/ktt_export/acg/upload_bill',
                                                    method: 'POST',
                                                    $s: true,
                                                    $c: true,
                                                    data: {
                                                        url: o,
                                                        activityNo: l
                                                    }
                                                })
                                                .catch(i.e),
                                            function (e) {
                                                var { result: s } = e || {};
                                                return (0, i.D)(function () {
                                                    if (null == s ? void 0 : s.ticket) {
                                                        var e = false;
                                                        return (0, i.G)(
                                                            (0, i.eT)(
                                                                function () {
                                                                    return !e;
                                                                },
                                                                void 0,
                                                                function () {
                                                                    return (0, i.f)(
                                                                        that
                                                                            .$baseRequest(
                                                                                t(
                                                                                    t({}, a.j),
                                                                                    {},
                                                                                    {
                                                                                        data: {
                                                                                            ticket: s.ticket
                                                                                        }
                                                                                    }
                                                                                )
                                                                            )
                                                                            .then((t) => t.result)
                                                                            .catch(i.e),
                                                                        function (t) {
                                                                            var { status: a } = t || {};
                                                                            return a === i.js.SUCCEED
                                                                                ? (that.$hideLoading(),
                                                                                  that.$eventChannel.emitPromise(18, {
                                                                                      selectActivity: {
                                                                                          activityTitle: n,
                                                                                          tagName: n,
                                                                                          id: l,
                                                                                          fetchParams: {
                                                                                              activityNo: l
                                                                                          }
                                                                                      }
                                                                                  }),
                                                                                  (0, c.a)({
                                                                                      url: i.L.checkAcgOrderPay
                                                                                  }),
                                                                                  void (e = true))
                                                                                : a !== i.js.RUNNING
                                                                                ? (that.$hideLoading(),
                                                                                  that.$showToast({
                                                                                      title: '没有匹配的账单，请重新选择文件'
                                                                                  }),
                                                                                  void (e = true))
                                                                                : (0, i.a8)((0, i.cP)(2000));
                                                                        }
                                                                    );
                                                                }
                                                            )
                                                        );
                                                    }
                                                    that.$hideLoading();
                                                });
                                            }
                                        );
                                    }
                                    s();
                                });
                            }
                        })
                    );
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.js'
    }
);
require('./packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.js');
