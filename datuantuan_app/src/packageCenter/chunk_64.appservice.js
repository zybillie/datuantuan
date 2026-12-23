$gwx8_XC_71 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_71 || [];
        function gz$gwx8_XC_71_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_71_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_71_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_71_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团购优惠券']);
                Z([
                    a,
                    [3, 'c1_ '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'couponList']], [3, 'length']],
                        [1, ''],
                        [1, 'c6w']
                    ]
                ]);
                Z([[6], [[7], [3, '$gray']], [3, 'doubleEleActivitiesRedPacket']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'couponList']], [3, 'length']],
                    [[7], [3, 'loadMoreError']]
                ]);
                Z([3, 'queryCouponList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'couponList']]);
                Z([3, 'index']);
                Z([3, 'akd']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'status']],
                            [[6], [[7], [3, 'STATUS_TYPE']], [3, 'using']]
                        ],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ]
                    ],
                    [[6], [[7], [3, 'freqShowStore']], [[6], [[7], [3, 'FREQUENCY_SHOW_KEY']], [3, 'shareInputCouponTips']]]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'STATUS_TYPE']], [3, 'paused']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'STATUS_TYPE']], [3, 'received']]
                ]);
                Z([3, 's-']);
                Z(z[3]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'couponList']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无优惠券']);
                Z([3, 'order']);
                Z([[7], [3, 'activityInfo']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'showActivityDetail']);
                Z([[7], [3, 'showActivityDetail']]);
                Z([3, 'cancelModal']);
                Z([[7], [3, 'showDetail']]);
                Z([3, '领用详情']);
                Z([3, 'bk_']);
                Z([[7], [3, 'totalNum']]);
                Z([3, 'c3a']);
                Z([3, 'body']);
                Z([3, 'height: 704rpx; padding-left: 32rpx']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'userList']], [3, 'length']],
                    [[7], [3, 'userLoadMoreError']]
                ]);
                Z([3, 'queryUserList']);
                Z([[7], [3, 'userHasMore']]);
                Z([[7], [3, 'userLoadMoreError']]);
                Z([[7], [3, 'isUserLoading']]);
                Z(z[9]);
                Z([[7], [3, 'userList']]);
                Z(z[12]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isUserLoading']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'userList']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无领取记录']);
                Z(z[21]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'freqShowStore']], [[6], [[7], [3, 'FREQUENCY_SHOW_KEY']], [3, 'showInputCouponModal']]],
                    [[7], [3, 'isFirstCreate']]
                ]);
                Z([3, 'closeInputModal']);
                Z([3, 'inner']);
                Z([3, 'wx/620b.png']);
                Z([3, 'c7a']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'showInputCouponModal']]
                    ],
                    [[6], [[7], [3, 'freqShowStore']], [[6], [[7], [3, 'FREQUENCY_SHOW_KEY']], [3, 'showCompanyCouponModal']]]
                ]);
                Z([3, 'closeCompanyModal']);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z([3, '_wxModal']);
                Z([3, 'u']);
                Z([1, false]);
                Z([[6], [[7], [3, '$shareInfoPosterMap']], [[6], [[7], [3, 'SERVER_SHARE_SCENE']], [3, 'INPUT_COUPON']]]);
                Z([[6], [[7], [3, '$shareConfig']], [3, 'show']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_71_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_71_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_71 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_71 = true;
        var x = ['./packageCenter/pages/inputCoupon/inputCoupon.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_71_1();
            var oP0B = _n('r');
            _rz(z, oP0B, 'style', 0, e, s, gg);
            var eT0B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oP0B, eT0B);
            var bU0B = _n('v');
            _rz(z, bU0B, 'class', 2, e, s, gg);
            var oV0B = _v();
            _(bU0B, oV0B);
            if (_oz(z, 3, e, s, gg)) {
                oV0B.wxVkey = 1;
            }
            var xW0B = _v();
            _(bU0B, xW0B);
            if (_oz(z, 4, e, s, gg)) {
                xW0B.wxVkey = 1;
                var oX0B = _mz(z, 's', ['bind:loadMore', 5, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var fY0B = _v();
                _(oX0B, fY0B);
                var cZ0B = function (o20B, h10B, c30B, gg) {
                    var l50B = _n('v');
                    _rz(z, l50B, 'class', 13, o20B, h10B, gg);
                    var a60B = _v();
                    _(l50B, a60B);
                    if (_oz(z, 14, o20B, h10B, gg)) {
                        a60B.wxVkey = 1;
                    }
                    var t70B = _v();
                    _(l50B, t70B);
                    if (_oz(z, 15, o20B, h10B, gg)) {
                        t70B.wxVkey = 1;
                    }
                    var e80B = _v();
                    _(l50B, e80B);
                    if (_oz(z, 16, o20B, h10B, gg)) {
                        e80B.wxVkey = 1;
                    }
                    a60B.wxXCkey = 1;
                    t70B.wxXCkey = 1;
                    e80B.wxXCkey = 1;
                    _(c30B, l50B);
                    return c30B;
                };
                fY0B.wxXCkey = 2;
                _2z(z, 11, cZ0B, e, s, gg, fY0B, 'item', 'index', 'index');
                _(xW0B, oX0B);
            }
            var b90B = _n('v');
            _rz(z, b90B, 'class', 17, e, s, gg);
            var o00B = _v();
            _(b90B, o00B);
            if (_oz(z, 18, e, s, gg)) {
                o00B.wxVkey = 1;
            }
            var xAAC = _n('t');
            _(b90B, xAAC);
            o00B.wxXCkey = 1;
            _(bU0B, b90B);
            var oBAC = _n('t');
            _(bU0B, oBAC);
            oV0B.wxXCkey = 1;
            xW0B.wxXCkey = 1;
            xW0B.wxXCkey = 3;
            _(oP0B, bU0B);
            var lQ0B = _v();
            _(oP0B, lQ0B);
            if (_oz(z, 19, e, s, gg)) {
                lQ0B.wxVkey = 1;
                var fCAC = _mz(z, 'bw', ['hintText', 20, 'type', 1], [], e, s, gg);
                _(lQ0B, fCAC);
            }
            var cDAC = _mz(z, 'j6', ['activityInfo', 22, 'bind:close', 1, 'data-path', 2, 'show', 3], [], e, s, gg);
            _(oP0B, cDAC);
            var hEAC = _mz(z, 'p', ['slow', -1, 'bind:close', 26, 'show', 1, 'title', 2, 'titleClass', 3], [], e, s, gg);
            var oFAC = _v();
            _(hEAC, oFAC);
            if (_oz(z, 30, e, s, gg)) {
                oFAC.wxVkey = 1;
            }
            var cGAC = _mz(z, 'v', ['class', 31, 'slot', 1], [], e, s, gg);
            var oHAC = _mz(z, 'scroll-view', ['scrollY', -1, 'style', 33], [], e, s, gg);
            var lIAC = _v();
            _(oHAC, lIAC);
            if (_oz(z, 34, e, s, gg)) {
                lIAC.wxVkey = 1;
                var aJAC = _mz(z, 's', ['bind:loadMore', 35, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4], [], e, s, gg);
                var tKAC = _v();
                _(aJAC, tKAC);
                var eLAC = function (oNAC, bMAC, xOAC, gg) {
                    var fQAC = _mz(z, 'j', ['externalClass', 42, 'src', 1], [], oNAC, bMAC, gg);
                    _(xOAC, fQAC);
                    return xOAC;
                };
                tKAC.wxXCkey = 4;
                _2z(z, 40, eLAC, e, s, gg, tKAC, 'item', 'index', 'index');
                _(lIAC, aJAC);
            } else if (_oz(z, 44, e, s, gg)) {
                lIAC.wxVkey = 2;
                var cRAC = _mz(z, 'bw', ['hintText', 45, 'type', 1], [], e, s, gg);
                _(lIAC, cRAC);
            }
            lIAC.wxXCkey = 1;
            lIAC.wxXCkey = 3;
            lIAC.wxXCkey = 3;
            _(cGAC, oHAC);
            var hSAC = _n('t');
            _(cGAC, hSAC);
            _(hEAC, cGAC);
            oFAC.wxXCkey = 1;
            _(oP0B, hEAC);
            var aR0B = _v();
            _(oP0B, aR0B);
            if (_oz(z, 47, e, s, gg)) {
                aR0B.wxVkey = 1;
                var oTAC = _mz(z, 'c', ['bind:close', 48, 'closeType', 1], [], e, s, gg);
                var cUAC = _mz(z, 'a', ['src', 50, 'vClass', 1], [], e, s, gg);
                _(oTAC, cUAC);
                _(aR0B, oTAC);
            }
            var tS0B = _v();
            _(oP0B, tS0B);
            if (_oz(z, 52, e, s, gg)) {
                tS0B.wxVkey = 1;
                var oVAC = _mz(z, 'c', ['bind:close', 53, 'closeType', 1], [], e, s, gg);
                var lWAC = _mz(z, 'a', ['src', 55, 'vClass', 1], [], e, s, gg);
                _(oVAC, lWAC);
                _(tS0B, oVAC);
            }
            var aXAC = _n('an');
            _rz(z, aXAC, 'id', 57, e, s, gg);
            _(oP0B, aXAC);
            var tYAC = _mz(z, 'eu', ['canShowShortLink', -1, 'bind:close', 58, 'preLoad', 1, 'shareParams', 2, 'show', 3], [], e, s, gg);
            _(oP0B, tYAC);
            lQ0B.wxXCkey = 1;
            lQ0B.wxXCkey = 3;
            aR0B.wxXCkey = 1;
            aR0B.wxXCkey = 3;
            tS0B.wxXCkey = 1;
            tS0B.wxXCkey = 3;
            _(r, oP0B);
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
                g = '$gwx8_XC_71';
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
    $gwx8_XC_71();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/inputCoupon/inputCoupon.wxml'] = [$gwx8_XC_71, './packageCenter/pages/inputCoupon/inputCoupon.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/inputCoupon/inputCoupon.wxml'] = $gwx8_XC_71('./packageCenter/pages/inputCoupon/inputCoupon.wxml');
}
__wxRoute = 'packageCenter/pages/inputCoupon/inputCoupon';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/inputCoupon/inputCoupon.js';
define(
    'packageCenter/pages/inputCoupon/inputCoupon.js',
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
        var o = require('../../$/a5');
        var a = require('../../c');
        var { navBarHeight: s } = (0, t.H)();
        var r = {
            using: 0,
            paused: 1,
            received: 3
        };
        var n = [
            {
                type: r.using,
                name: '进行中'
            },
            {
                type: r.paused,
                name: '已停用'
            },
            {
                type: r.received,
                name: '已领完'
            }
        ];
        class i extends t.B {
            constructor(t) {
                super({
                    requestConfig: e(e({}, a.b7), t),
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 10,
                    key: 'eventNo',
                    name: 'InputCouponModel'
                });
                this.ownerUserNo = '';
            }
            formatData(o) {
                var { inputMethodRedPacketVolist: a, ownerUserNo: s } = o.result;
                this.ownerUserNo = s;
                return a.map((o) => {
                    var { couponAmount: a, couponThreshold: s, createdTime: r, sendNum: n = 0, totalNum: i = 0 } = o;
                    return e(
                        e({}, o),
                        {},
                        {
                            createdTime: t.N.formatTime(r, 'YYYY/M/d hh:mm'),
                            couponAmountYuan: a,
                            couponThresholdYuan: s,
                            remainNum: Math.max(i - n, 0)
                        }
                    );
                });
            }
        }
        class u extends t.B {
            constructor(t) {
                super({
                    requestConfig: e(e({}, a.b8), t),
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 10,
                    key: 'userNo',
                    name: 'PacketUserModel'
                });
            }
            formatData(o) {
                var { userInfoVolist: a, totalNum: s, sendNum: r } = o.result;
                this.totalNum = s;
                this.sendNum = r;
                return a.map((o) => {
                    var { sendTime: a, expireTime: s } = o;
                    return e(
                        e({}, o),
                        {},
                        {
                            createdTime: t.N.formatTime(a, 'YYYY/M/d hh:mm'),
                            expireTime: t.N.formatTime(s, 'YYYY/M/d')
                        }
                    );
                });
            }
        }
        (0, o.p)(
            e(
                e(
                    {
                        pageProperties: a.b5,
                        mixins: [t.gZ, a.am, a.at],
                        data: e(
                            {},
                            {
                                showDetail: false,
                                tabType: 0,
                                isLoading: true,
                                hasMore: false,
                                couponList: [],
                                INPUT_COUPON_TYPE: a.ak,
                                TAB_LIST: n,
                                STATUS_TYPE: r,
                                userList: [],
                                userHasMore: false,
                                isUserLoading: true,
                                totalNum: 0,
                                sendNum: 0,
                                navBarHeight: s,
                                freqShowStore: {
                                    showInputCouponModal: false,
                                    showCompanyCouponModal: false,
                                    shareInputCouponTips: false
                                },
                                showInputCouponModal: false,
                                FREQUENCY_SHOW_KEY: {
                                    showInputCouponModal: 'showInputCouponModal',
                                    showCompanyCouponModal: 'showCompanyCouponModal',
                                    shareInputCouponTips: 'shareInputCouponTips'
                                },
                                loadMoreError: false,
                                userLoadMoreError: false,
                                isFirstCreate: false,
                                $gray: {
                                    dcRedPacket: false,
                                    doubleEleActivitiesRedPacket: true
                                }
                            }
                        )
                    },
                    {
                        inputCouponModel: void 0,
                        packetUserModel: void 0,
                        ownerUserNo: void 0
                    }
                ),
                {},
                {
                    onLoad() {
                        var { is_first: e } = this.$query;
                        this.setData({
                            isFirstCreate: e
                        });
                        this.queryCouponList();
                        this.handleFreqStore();
                        (0, t.g2)();
                    },
                    handleFreqStore: (0, t._)(function () {
                        var that = this;
                        return (0, t.f)(that.checkFrequencyShow(['showInputCouponModal', 'showCompanyCouponModal', 'shareInputCouponTips']), function () {
                            var { isFirstCreate: t, freqShowStore: o } = that;
                            if (o.showInputCouponModal && t) {
                                that.setData({
                                    showInputCouponModal: true
                                });
                            }
                        });
                    }),
                    getModel() {
                        this.inputCouponModel || (this.inputCouponModel = new i());
                        return this.inputCouponModel;
                    },
                    getPacketUserModel() {
                        this.packetUserModel || (this.packetUserModel = new u());
                        return this.packetUserModel;
                    },
                    queryCouponList() {
                        var e = this.getModel();
                        this.setData({
                            isLoading: true,
                            loadMoreError: false
                        });
                        e.getNextPage({
                            data: {
                                status: this.tabType
                            }
                        })
                            .then((t) => {
                                var { list: o, pageNumber: a, abort: s, originList: r } = t;
                                s ||
                                    ((this.ownerUserNo = this.ownerUserNo || e.ownerUserNo),
                                    this.setData({
                                        hasMore: r.length > 0,
                                        couponList: 1 === a ? o : this.couponList.concat(o),
                                        isLoading: false
                                    }));
                            })
                            .catch(() => {
                                this.setData({
                                    isLoading: false,
                                    hasMore: false,
                                    loadMoreError: true
                                });
                            });
                    },
                    handleLookDetail: (0, t.bM)(
                        (0, t._)(function (e) {
                            var that = this;
                            var { eventNo: a } = (0, t.g)(e);
                            var s = that.getPacketUserModel();
                            s.reset();
                            s.updateRequestParams({
                                data: {
                                    event_no: a,
                                    owner_user_no: that.ownerUserNo
                                }
                            });
                            return (0, t.f)(that.queryUserList(), function () {
                                that.setData({
                                    showDetail: true
                                });
                            });
                        })
                    ),
                    queryUserList() {
                        var e = this.getPacketUserModel();
                        this.setData({
                            isUserLoading: true,
                            userLoadMoreError: false
                        });
                        e.getNextPage()
                            .then((t) => {
                                var { list: o, pageNumber: a, abort: s, originList: r } = t;
                                if (!s) {
                                    var n = e.totalNum;
                                    var i = e.sendNum;
                                    this.setData({
                                        userHasMore: r.length > 0,
                                        userList: 1 === a ? o : this.userList.concat(o),
                                        isUserLoading: false,
                                        totalNum: n,
                                        sendNum: i
                                    });
                                }
                            })
                            .catch(() => {
                                this.setData({
                                    isUserLoading: false,
                                    userHasMore: false,
                                    userLoadMoreError: true
                                });
                            });
                    },
                    cancelModal() {
                        this.setData({
                            showDetail: false
                        });
                    },
                    handlePause: (0, t.bM)(
                        (0, t._)(function (o) {
                            var that = this;
                            var { eventNo: r } = (0, t.g)(o);
                            return (0, t.f)(
                                that.$showModal({
                                    title: '确认停用优惠券吗？',
                                    content: '停用后团员将无法继续领取，已经领取的优惠券有效期内仍可正常使用',
                                    cancelText: '再想想',
                                    confirmText: '确认'
                                }),
                                function (o) {
                                    if (o.confirm) {
                                        return (0, t.f)(
                                            that
                                                .$baseRequest(
                                                    e(
                                                        e({}, a.b6),
                                                        {},
                                                        {
                                                            data: {
                                                                event_no: r
                                                            }
                                                        }
                                                    )
                                                )
                                                .catch(t.e),
                                            function (e) {
                                                var { success: t } = e || {};
                                                if (t) {
                                                    that.$showToast({
                                                        title: '券已停用'
                                                    });
                                                    that.setData({
                                                        couponList: that.couponList.filter((e) => e.eventNo !== r)
                                                    });
                                                }
                                            }
                                        );
                                    }
                                }
                            );
                        })
                    ),
                    handleChangeTab(e) {
                        var { type: o } = (0, t.g)(e);
                        if (o !== this.tabType) {
                            this.setData({
                                tabType: o,
                                couponList: [],
                                isLoading: true
                            });
                            this.getModel().reset();
                            this.queryCouponList();
                        }
                    },
                    handleToGuide() {
                        (0, t.T)({
                            pageName: 'ktt_input_coupon_guide',
                            params: {
                                from_input_coupon: 1
                            }
                        });
                    },
                    handleCreate() {
                        this.$addNextShowCallback(() => {
                            if (this.tabType === r.using) {
                                this.getModel().reset();
                                this.queryCouponList();
                            }
                        });
                        (0, t.O)({
                            url: t.L.createInputCoupon,
                            params: {
                                is_create_new: 1
                            }
                        });
                    },
                    closeInputModal() {
                        this.hideFrequencyShow('showInputCouponModal');
                    },
                    handleInputModal() {
                        this.closeInputModal();
                        this.handleToGuide();
                    },
                    closeCompanyModal() {
                        this.hideFrequencyShow('showCompanyCouponModal');
                    },
                    handleCompanyModal() {
                        this.closeCompanyModal();
                        (0, t.T)({
                            pageName: 'ktt_input_coupon_guide',
                            params: {
                                from_input_coupon: 1,
                                is_company: 1
                            }
                        });
                    },
                    handleShare(e) {
                        if (this.freqShowStore.shareInputCouponTips) {
                            this.hideFrequencyShow('shareInputCouponTips');
                        }
                        var { eventNo: o, period: a, activityNo: s } = (0, t.g)(e);
                        this._handleShare({
                            eventNo: o,
                            period: a,
                            activityNo: s
                        });
                    }
                }
            )
        );
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/inputCoupon/inputCoupon.js'
    }
);
require('./packageCenter/pages/inputCoupon/inputCoupon.js');
