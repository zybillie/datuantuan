$gwx4_XC_39 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_39 || [];
        function gz$gwx4_XC_39_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_39_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_39_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_39_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, 'bl0']);
                Z([3, 'body']);
                Z(z[0]);
                Z([3, 'g0']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/b2e5']]]);
                Z([[7], [3, 'isReady']]);
                Z([3, 'l6']);
                Z([[6], [[7], [3, 'receiveList']], [3, 'length']]);
                Z([3, 'lF']);
                Z([[7], [3, 'hasMore']]);
                Z([3, 'transparent']);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'receiveList']]);
                Z([3, 'index']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'bl4']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/b2f2']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_39_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_39_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_39 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_39 = true;
        var x = ['./activityAsy/a/7/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_39_1();
            var hKR = _mz(z, 'p', ['bind:close', 0, 'show', 1], [], e, s, gg);
            var oLR = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var oNR = _mz(z, 'v', ['catchtap', 4, 'class', 1], [], e, s, gg);
            var lOR = _n('g');
            _rz(z, lOR, 'src', 6, e, s, gg);
            _(oNR, lOR);
            _(oLR, oNR);
            var cMR = _v();
            _(oLR, cMR);
            if (_oz(z, 7, e, s, gg)) {
                cMR.wxVkey = 1;
                var aPR = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 8], [], e, s, gg);
                var tQR = _v();
                _(aPR, tQR);
                if (_oz(z, 9, e, s, gg)) {
                    tQR.wxVkey = 1;
                    var eRR = _mz(z, 's', ['bind:loadMore', 10, 'hasMore', 1, 'noMoreBgColor', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var bSR = _v();
                    _(eRR, bSR);
                    var oTR = function (oVR, xUR, fWR, gg) {
                        var hYR = _n('g');
                        _rz(z, hYR, 'src', 17, oVR, xUR, gg);
                        _(fWR, hYR);
                        return fWR;
                    };
                    bSR.wxXCkey = 4;
                    _2z(z, 15, oTR, e, s, gg, bSR, 'item', 'index', 'index');
                    _(tQR, eRR);
                } else {
                    tQR.wxVkey = 2;
                    var oZR = _mz(z, 'g', ['externalClass', 18, 'src', 1], [], e, s, gg);
                    _(tQR, oZR);
                }
                tQR.wxXCkey = 1;
                tQR.wxXCkey = 3;
                tQR.wxXCkey = 3;
                _(cMR, aPR);
            }
            cMR.wxXCkey = 1;
            cMR.wxXCkey = 3;
            _(hKR, oLR);
            _(r, hKR);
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
                g = '$gwx4_XC_39';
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
    $gwx4_XC_39();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/7/a.wxml'] = [$gwx4_XC_39, './activityAsy/a/7/a.wxml'];
} else {
    __wxAppCode__['activityAsy/a/7/a.wxml'] = $gwx4_XC_39('./activityAsy/a/7/a.wxml');
}
__wxRoute = 'activityAsy/a/7/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/7/a.js';
define(
    'activityAsy/a/7/a.js',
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

        var t = require('../../../c');
        (0, t.p)({
            p: {
                show: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.initData();
                        }
                    }
                ],
                collectionActivityNo: [0, ''],
                couponType: [1]
            },
            pageNum: 1,
            isLoading: false,
            listHelper: null,
            lifetimes: {
                created() {
                    this.pageNum = 1;
                    this.isLoading = false;
                    this.listHelper = null;
                }
            },
            d: {
                receiveList: [],
                hasMore: true,
                sendNum: 0,
                totalNum: 0,
                PROMOTION_TYPE: t.ak,
                isReady: false
            },
            m: {
                initData() {
                    this.pageNum = 1;
                    this.isLoading = false;
                    this.s(
                        {
                            hasMore: true,
                            receiveList: [],
                            sendNum: 0,
                            totalNum: 0
                        },
                        () => {
                            this.listHelper = this.getListHelper();
                            this.listHelper.reset();
                            this.lF();
                        }
                    );
                },
                lF() {
                    var { hasMore: e, couponType: i } = this;
                    if (e && !this.isLoading) {
                        this.isLoading = true;
                        if (i === t.ak.NEW_COMMER) {
                            this.lG();
                        } else {
                            this.lH();
                        }
                    }
                },
                lG() {
                    this.$baseRequest({
                        url: '/api/ktt_group/mall_coupon/event/coupon_record_list',
                        $c: true,
                        data: {
                            page_number: this.pageNum,
                            page_size: 20,
                            activity_no: this.collectionActivityNo
                        }
                    })
                        .then((t) => {
                            if (t && t.result) {
                                var { couponReceiveList: e, sendNum: i, totalNum: s } = t.result || {};
                                this.lJ({
                                    sendNum: i,
                                    totalNum: s,
                                    recordList: e
                                });
                            } else {
                                this.s({
                                    hasMore: false,
                                    isReady: true
                                });
                            }
                            this.isLoading = false;
                        })
                        .catch(() => {
                            this.s({
                                hasMore: false,
                                isReady: true
                            });
                            this.isLoading = false;
                        });
                },
                lH() {
                    this.$baseRequest({
                        url: '/api/ktt_group/platform_subsidy/v2/packet/receive/list',
                        $c: true,
                        data: {
                            activity_no: this.collectionActivityNo,
                            page_size: 20,
                            page_number: this.pageNum
                        }
                    })
                        .then((t) => {
                            if (t && t.result) {
                                var { couponReceiveVolist: e, groupRedPacketNumInfo: i } = t.result || {};
                                var { sendNum: s, totalNum: a } = i;
                                this.lJ({
                                    sendNum: s,
                                    totalNum: a,
                                    recordList: e
                                });
                            } else {
                                this.s({
                                    hasMore: false,
                                    isReady: true
                                });
                            }
                            this.isLoading = false;
                        })
                        .catch(() => {
                            this.s({
                                hasMore: false
                            });
                            this.isLoading = false;
                        });
                },
                close() {
                    this.t('close');
                },
                lI() {
                    this.t('onShare');
                },
                lJ(t) {
                    var { sendNum: e, totalNum: i, recordList: s } = t;
                    var a = 1 === this.pageNum;
                    var { receiveList: o } = this;
                    var l = {
                        hasMore: !!s.length,
                        isReady: true,
                        sendNum: e,
                        totalNum: i
                    };
                    if (s.length) {
                        var r = this.listHelper.formatListData(s || []);
                        l.receiveList = a ? r : o.concat(r);
                        this.pageNum++;
                    }
                    this.s(l);
                },
                getListHelper() {
                    this.listHelper ||
                        (this.listHelper = new t.ap({
                            uniqueKey: 'userNo'
                        }));
                    return this.listHelper;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/7/a.js'
    }
);
require('./activityAsy/a/7/a.js');
