$gwx6_XC_17 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_17 || [];
        function gz$gwx6_XC_17_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'customIndex']]);
                Z([[7], [3, 'showPacketDetailPanel']]);
                Z([[7], [3, 'panelTitle']]);
                Z([3, 'bzq']);
                Z([3, 'body']);
                Z([
                    a,
                    [3, 'bzr '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'isPreviewLive']],
                            [[6], [[7], [3, 'previewRedPacketInfo']], [3, 'isUsing']]
                        ],
                        [1, 'bzs'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isPreviewLive']]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadListData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, '暂无用户领取']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isPreviewLive']],
                    [[6], [[7], [3, 'previewRedPacketInfo']], [3, 'isUsing']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_17 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_17 = true;
        var x = ['./packageA/a/d/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_17_1();
            var oH3 = _mz(z, 'p', ['bind:close', 0, 'customIndex', 1, 'show', 1, 'title', 2], [], e, s, gg);
            var cI3 = _mz(z, 'v', ['class', 4, 'slot', 1], [], e, s, gg);
            var lK3 = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 6], [], e, s, gg);
            var aL3 = _v();
            _(lK3, aL3);
            if (_oz(z, 7, e, s, gg)) {
                aL3.wxVkey = 1;
            }
            var tM3 = _v();
            _(lK3, tM3);
            if (_oz(z, 8, e, s, gg)) {
                tM3.wxVkey = 1;
                var eN3 = _mz(z, 's', ['bind:loadMore', 9, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var bO3 = _v();
                _(eN3, bO3);
                var oP3 = function (oR3, xQ3, fS3, gg) {
                    var hU3 = _mz(z, 'j', ['externalClass', 17, 'src', 1], [], oR3, xQ3, gg);
                    _(fS3, hU3);
                    return fS3;
                };
                bO3.wxXCkey = 4;
                _2z(z, 15, oP3, e, s, gg, bO3, 'item', 'index', 'index');
                _(tM3, eN3);
            } else if (_oz(z, 19, e, s, gg)) {
                tM3.wxVkey = 2;
                var oV3 = _n('bw');
                _rz(z, oV3, 'hintText', 20, e, s, gg);
                _(tM3, oV3);
            }
            aL3.wxXCkey = 1;
            tM3.wxXCkey = 1;
            tM3.wxXCkey = 3;
            tM3.wxXCkey = 3;
            _(cI3, lK3);
            var oJ3 = _v();
            _(cI3, oJ3);
            if (_oz(z, 21, e, s, gg)) {
                oJ3.wxVkey = 1;
            }
            var cW3 = _n('t');
            _(cI3, cW3);
            oJ3.wxXCkey = 1;
            _(oH3, cI3);
            _(r, oH3);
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
                g = '$gwx6_XC_17';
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
    $gwx6_XC_17();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/a/d/a.wxml'] = [$gwx6_XC_17, './packageA/a/d/a.wxml'];
} else {
    __wxAppCode__['packageA/a/d/a.wxml'] = $gwx6_XC_17('./packageA/a/d/a.wxml');
}
__wxRoute = 'packageA/a/d/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/a/d/a.js';
define(
    'packageA/a/d/a.js',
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
        var i = require('../../c');
        function a(i) {
            var { sendTime: a, expireTime: o } = i;
            return e(
                e({}, i),
                {},
                {
                    expireTime: t.N.formatTime(o / 1000, 'YYYY/MM/dd hh:mm'),
                    sendTime: t.N.formatTime(a / 1000, 'YYYY/MM/dd hh:mm')
                }
            );
        }
        class o extends t.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_group/live_show/red_packet/query_detail',
                            $c: true
                        },
                        t
                    ),
                    pageSizeKey: 'page_size',
                    pageNumberKey: 'page_number',
                    pageSize: 10,
                    key: 'userNo',
                    name: 'PacketDetailModel'
                });
                this.liveShowRedPacketVo = {};
            }
            formatData(e) {
                var { userInfoVolist: t, liveShowRedPacketVo: i } = e.result;
                this.liveShowRedPacketVo = i;
                return (t || []).map(a);
            }
        }
        (0, t.p)({
            p: {
                eventNo: [0, ''],
                showPacketDetailPanel: [
                    2,
                    false,
                    function (e) {
                        if (e) {
                            this.initData();
                        }
                    }
                ],
                isPreviewLive: [2, false],
                previewRedPacketInfo: [
                    3,
                    {},
                    function (e) {
                        var { eventNo: t, isUsing: i } = e || {};
                        if (t) {
                            this.s({
                                panelTitle: i ? '预约红包详情' : '预约红包详情  (已停发)'
                            });
                        }
                    }
                ]
            },
            packetModel: null,
            d: {
                isLoading: true,
                hasMore: false,
                listData: [],
                isNormal: false,
                viewDuration: 0,
                needSubscribe: false,
                couponAmount: '',
                couponThreshold: '',
                totalNum: 0,
                sendNum: 0,
                couponPeriod: 0,
                title: '',
                customIndex: {
                    'z-index': 10000
                },
                panelTitle: '红包领取详情'
            },
            m: {
                initData() {
                    this.getModel().reset();
                    this.loadListData();
                },
                getModel() {
                    this.packetModel || (this.packetModel = new o());
                    return this.packetModel;
                },
                loadListData() {
                    var e = this.getModel();
                    this.s({
                        isLoading: true
                    });
                    return e
                        .getNextPage({
                            data: {
                                event_no: this.eventNo
                            }
                        })
                        .then((t) => {
                            var { abort: a, list: o = [], pageNumber: s, originList: n = [] } = t;
                            if (!a) {
                                var r = {
                                    listData: (1 === s ? [] : this.listData).concat(o),
                                    hasMore: !!n.length,
                                    isLoading: false
                                };
                                if (1 === s) {
                                    var {
                                        isNormal: u,
                                        viewDuration: l,
                                        needSubscribe: d,
                                        couponAmount: c,
                                        couponThreshold: h,
                                        totalNum: m,
                                        sendNum: p,
                                        couponPeriod: v,
                                        title: g
                                    } = (0, i.f)(e.liveShowRedPacketVo);
                                    Object.assign(r, {
                                        isNormal: u,
                                        viewDuration: l,
                                        needSubscribe: d,
                                        couponAmount: c,
                                        couponThreshold: h,
                                        totalNum: m,
                                        sendNum: p,
                                        couponPeriod: v,
                                        title: g || ''
                                    });
                                }
                                this.s(r);
                            }
                        })
                        .catch(() => {
                            this.s({
                                hasMore: false,
                                isLoading: false
                            });
                        });
                },
                close() {
                    this.t('close');
                },
                handlePause: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(
                        that.$showModal({
                            content: '确认停止发红包吗？停止后将无法再次开启',
                            confirmText: '确认',
                            cancelText: '再想想',
                            isInPage: true
                        }),
                        function (i) {
                            if (null == i ? void 0 : i.confirm) {
                                var { eventNo: a } = that.previewRedPacketInfo;
                                that.$baseRequest({
                                    url: '/api/ktt_group/live_show/red_packet/close',
                                    data: {
                                        event_no: a
                                    }
                                })
                                    .then(() => {
                                        that.$showToast({
                                            title: '已停止发红包'
                                        });
                                        that.t('handlePause', {
                                            status: 1
                                        });
                                    })
                                    .catch(t.e);
                            }
                        }
                    );
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageA/a/d/a.js'
    }
);
require('./packageA/a/d/a.js');
