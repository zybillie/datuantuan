$gwx15_XC_17 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_17 || [];
        function gz$gwx15_XC_17_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '客服管理']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isB']],
                    [[7], [3, 'fromBannerSetting']]
                ]);
                Z([3, 'fku']);
                Z([3, 'forwardAutoReplySetting']);
                Z([3, 'des']);
                Z([
                    [2, '!'],
                    [[7], [3, 'showChatAutoReplyTips']]
                ]);
                Z([3, 'nl']);
                Z([3, 'forwardChatSetting']);
                Z(z[5]);
                Z([
                    [2, '!'],
                    [[7], [3, 'showChatManagerTips']]
                ]);
                Z(z[7]);
                Z([3, 'forwardChatTransfer']);
                Z(z[5]);
                Z([
                    [2, '!'],
                    [[7], [3, 'showChatTransferTips']]
                ]);
                Z(z[7]);
                Z([3, 'forwardCustomerServiceStatistics']);
                Z(z[5]);
                Z([
                    [2, '!'],
                    [[7], [3, 'showCustomerServiceStatistics']]
                ]);
                Z(z[7]);
                Z([
                    [2, '!'],
                    [[7], [3, 'proxyUserNo']]
                ]);
                Z([3, 'forwardAfterSalesTel']);
                Z(z[5]);
                Z([
                    [2, '!'],
                    [[7], [3, 'showAfterSalesTelTips']]
                ]);
                Z(z[7]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isB']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isS']]
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'fromBannerSetting']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_17 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_17 = true;
        var x = ['./packageOther/pages/chatSetting/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_17_1();
            var xGR = _n('r');
            _rz(z, xGR, 'style', 0, e, s, gg);
            var hKR = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xGR, hKR);
            var oHR = _v();
            _(xGR, oHR);
            if (_oz(z, 2, e, s, gg)) {
                oHR.wxVkey = 1;
                var oLR = _n('v');
                _rz(z, oLR, 'class', 3, e, s, gg);
                var oNR = _mz(z, 'v', ['bind:tap', 4, 'class', 1], [], e, s, gg);
                var lOR = _v();
                _(oNR, lOR);
                if (_oz(z, 6, e, s, gg)) {
                    lOR.wxVkey = 1;
                    var aPR = _mz(z, 'b4', ['dot', -1, 'pureText', -1, 'externalClass', 7], [], e, s, gg);
                    _(lOR, aPR);
                }
                lOR.wxXCkey = 1;
                lOR.wxXCkey = 3;
                _(oLR, oNR);
                var tQR = _mz(z, 'v', ['bind:tap', 8, 'class', 1], [], e, s, gg);
                var eRR = _v();
                _(tQR, eRR);
                if (_oz(z, 10, e, s, gg)) {
                    eRR.wxVkey = 1;
                    var bSR = _mz(z, 'b4', ['dot', -1, 'pureText', -1, 'externalClass', 11], [], e, s, gg);
                    _(eRR, bSR);
                }
                eRR.wxXCkey = 1;
                eRR.wxXCkey = 3;
                _(oLR, tQR);
                var oTR = _mz(z, 'v', ['bind:tap', 12, 'class', 1], [], e, s, gg);
                var xUR = _v();
                _(oTR, xUR);
                if (_oz(z, 14, e, s, gg)) {
                    xUR.wxVkey = 1;
                    var oVR = _mz(z, 'b4', ['dot', -1, 'pureText', -1, 'externalClass', 15], [], e, s, gg);
                    _(xUR, oVR);
                }
                xUR.wxXCkey = 1;
                xUR.wxXCkey = 3;
                _(oLR, oTR);
                var fWR = _mz(z, 'v', ['bind:tap', 16, 'class', 1], [], e, s, gg);
                var cXR = _v();
                _(fWR, cXR);
                if (_oz(z, 18, e, s, gg)) {
                    cXR.wxVkey = 1;
                    var hYR = _mz(z, 'b4', ['dot', -1, 'pureText', -1, 'externalClass', 19], [], e, s, gg);
                    _(cXR, hYR);
                }
                cXR.wxXCkey = 1;
                cXR.wxXCkey = 3;
                _(oLR, fWR);
                var cMR = _v();
                _(oLR, cMR);
                if (_oz(z, 20, e, s, gg)) {
                    cMR.wxVkey = 1;
                    var oZR = _mz(z, 'v', ['bind:tap', 21, 'class', 1], [], e, s, gg);
                    var c1R = _v();
                    _(oZR, c1R);
                    if (_oz(z, 23, e, s, gg)) {
                        c1R.wxVkey = 1;
                        var o2R = _mz(z, 'b4', ['dot', -1, 'pureText', -1, 'externalClass', 24], [], e, s, gg);
                        _(c1R, o2R);
                    }
                    c1R.wxXCkey = 1;
                    c1R.wxXCkey = 3;
                    _(cMR, oZR);
                }
                cMR.wxXCkey = 1;
                cMR.wxXCkey = 3;
                _(oHR, oLR);
            }
            var fIR = _v();
            _(xGR, fIR);
            if (_oz(z, 25, e, s, gg)) {
                fIR.wxVkey = 1;
            }
            var cJR = _v();
            _(xGR, cJR);
            if (_oz(z, 26, e, s, gg)) {
                cJR.wxVkey = 1;
            }
            oHR.wxXCkey = 1;
            oHR.wxXCkey = 3;
            fIR.wxXCkey = 1;
            cJR.wxXCkey = 1;
            _(r, xGR);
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
                g = '$gwx15_XC_17';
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
    $gwx15_XC_17();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatSetting/index.wxml'] = [$gwx15_XC_17, './packageOther/pages/chatSetting/index.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatSetting/index.wxml'] = $gwx15_XC_17('./packageOther/pages/chatSetting/index.wxml');
}
__wxRoute = 'packageOther/pages/chatSetting/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/chatSetting/index.js';
define(
    'packageOther/pages/chatSetting/index.js',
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
        var e = require('../../../@babel/runtime/a');
        var s = require('../../../c');
        var i = require('../../$/a5');
        var a = require('../../c');
        var r = require('../../$/gk');
        var o = e(e({}, a.ab.NO_RECEIVE_GROUP, ['已开启接收该团长的群发消息', '不再接收该团长的群发消息']), a.ab.NO_DISTURB, ['开启免打扰', '关闭免打扰']);
        (0, i.p)({
            pageProperties: a.aa,
            data: {
                accountId: '',
                ownerUserNo: '',
                oppositeUserNo: '',
                isB: false,
                isS: false,
                receiveMsgActive: false,
                showChatManagerTips: false,
                showChatAutoReplyTips: false,
                showCsNicknameTips: false,
                showChatTransferTips: false,
                showAfterSalesTelTips: false,
                noDisturbActive: false,
                fromBannerSetting: false,
                showCustomerServiceStatistics: false,
                proxyUserNo: '',
                fromLeaf: false,
                noDisturbList: []
            },
            isFinished: true,
            onLoad(t) {
                var { is_b: e, from_banner_setting: i, accountId: a, isS: r, noDisturbActive: o, fromLeaf: n } = t;
                var { owner_user_no: c, opposite_user_no: u } = t;
                c = decodeURIComponent(c);
                u = decodeURIComponent(u);
                this.setData({
                    isB: !!e,
                    isS: !!r,
                    accountId: a,
                    noDisturbActive: 'true' === o,
                    fromLeaf: 'true' === n,
                    ownerUserNo: c,
                    oppositeUserNo: u,
                    fromBannerSetting: i,
                    proxyUserNo: this.$getCurrentProxyUserNo()
                });
                if ('true' === n) {
                    s.J.listenOnce(347, (t) => {
                        var e = (null == t ? void 0 : t.noDisturbList) || [];
                        this.setData({
                            noDisturbList: e
                        });
                    });
                }
                r || this.fromBannerSetting || this.queryReceiveMsgStatus();
                if (!e) {
                    (0, s.aq)({
                        page_el_sn: 4617752
                    });
                }
            },
            onUnload() {
                s.J.cancel(347);
            },
            onShow() {
                if (this.$query.is_b) {
                    try {
                        var e = s.w.getStorageSync('53');
                        if (e) {
                            this.setData(t({}, e));
                        }
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                }
            },
            setChatSetting(i, a) {
                var r = t(t({}, s.w.getStorageSync('53')), {}, e({}, i, a));
                s.w.setStorageSync('53', r);
            },
            forwardChatSetting() {
                this.setChatSetting('showChatManagerTips', true);
                (0, s.O)({
                    url: s.L.messageReceiveOverview
                });
            },
            forwardAutoReplySetting() {
                this.setChatSetting('showChatAutoReplyTips', true);
                (0, s.O)({
                    url: s.L.chatAutoReplySettingList,
                    params: {
                        owner_user_no: this.ownerUserNo
                    }
                });
            },
            nvToEditGroup() {
                (0, s.O)({
                    url: s.L.editReplyMsg,
                    params: {}
                });
            },
            queryReceiveMsgStatus() {
                var t = this.isB ? '/api/ktt_chat/switch/bis/batch_query/switch_status' : '/api/ktt_chat/switch/batch_query/switch_status';
                this.$baseRequest({
                    url: t,
                    convertToCamel: true,
                    convertRequestToSnake: true,
                    data: {
                        managedUid: this.oppositeUserNo,
                        switchTypeList: [a.ab.NO_RECEIVE_GROUP, a.ab.NO_DISTURB]
                    }
                })
                    .then((t) => {
                        if (t.success) {
                            var e = (0, s.k)(t, 'result.userManagementSwitchStatusVolist') || [];
                            var i = e.filter((t) => t.switchType === a.ab.NO_RECEIVE_GROUP)[0].isOpened;
                            var r = e.filter((t) => t.switchType === a.ab.NO_DISTURB)[0].isOpened;
                            this.setData({
                                receiveMsgActive: i,
                                noDisturbActive: r
                            });
                        }
                    })
                    .catch(s.e);
            },
            changeValue(t) {
                var { value: e } = t.detail;
                (0, s.y)({
                    page_el_sn: 4617753,
                    extParams: {
                        switch_type: e ? '1' : '2'
                    }
                });
                this.updateReceiveMsgStatus({
                    activeStatus: e,
                    type: a.ab.NO_RECEIVE_GROUP
                });
            },
            changeNoDisturbValue(t) {
                var { isS: e } = this;
                var { value: i } = t.detail;
                var { accountId: r } = (0, s.g)(t);
                if (e) {
                    return this.setInnerNoticeAccountSwitch(i, r);
                }
                this.updateReceiveMsgStatus({
                    activeStatus: i,
                    type: a.ab.NO_DISTURB
                });
            },
            updateReceiveMsgStatus: (0, s._)(function (t) {
                var { activeStatus: e, type: i } = t;
                var that = this;
                if (that.isFinished) {
                    that.isFinished = false;
                    var { oppositeUserNo: r, isB: n } = that;
                    return (0, s.n)(
                        (0, s.o)(
                            function () {
                                var t = n ? '/api/ktt_chat/switch/bis/update/switch_status' : '/api/ktt_chat/switch/update/switch_status';
                                return (0, s.f)(
                                    that.$baseRequest({
                                        url: t,
                                        convertToCamel: true,
                                        convertRequestToSnake: true,
                                        data: {
                                            managedUid: r,
                                            switchType: i,
                                            isOpened: e
                                        }
                                    }),
                                    function (t) {
                                        if (t.success) {
                                            var a = o[i];
                                            var [r, n] = a;
                                            (0, s.h)({
                                                title: e ? r : n,
                                                icon: 'none'
                                            });
                                        }
                                    }
                                );
                            },
                            function () {
                                (0, s.h)({
                                    title: '请稍后重试',
                                    icon: 'none'
                                });
                            }
                        ),
                        function () {
                            that.isFinished = true;
                        }
                    );
                }
            }),
            setInnerNoticeAccountSwitch: (0, s._)(function (e, i) {
                var that = this;
                if (void 0 === i) {
                    i = that.accountId;
                }
                return (0, s.G)(
                    (0, s.o)(
                        function () {
                            return (0, s.f)(
                                that.$baseRequest(
                                    t(
                                        t({}, a.ac),
                                        {},
                                        {
                                            convertRequestToSnake: true,
                                            data: {
                                                accountId: i,
                                                opened: e,
                                                switchType: 1
                                            }
                                        }
                                    )
                                ),
                                function (t) {
                                    if (t.success) {
                                        (0, s.h)({
                                            title: e ? '开启免打扰' : '关闭免打扰',
                                            icon: 'none'
                                        });
                                        s.J.trigger(278, {
                                            accountId: i,
                                            noDisturbActive: e
                                        });
                                    }
                                }
                            );
                        },
                        function () {
                            (0, s.h)({
                                title: '请稍后重试',
                                icon: 'none'
                            });
                        }
                    )
                );
            }),
            gotoChatSystemGuide() {
                (0, s.O)({
                    url: s.L.web,
                    params: {
                        src: '' + (0, s.c6)() + r.h.chatSystemGuide,
                        set_share: 1,
                        share_title: '点击即懂的客服系统讲解',
                        share_img: 'https://promotion.pddpic.com/promo/ktt/wx/8348.png.slim.png'
                    }
                });
            },
            forwardChatTransfer() {
                this.setChatSetting('showChatTransferTips', true);
                (0, s.O)({
                    url: s.L.chatTransfer
                });
            },
            forwardCustomerServiceStatistics() {
                this.setChatSetting('showCustomerServiceStatistics', true);
                (0, s.T)({
                    pageName: 'ktt_customer_service_data_statistics'
                });
            },
            forwardAfterSalesTel() {
                this.setChatSetting('showAfterSalesTelTips', true);
                (0, s.O)({
                    url: s.L.afterSalesTel
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/chatSetting/index.js'
    }
);
require('./packageOther/pages/chatSetting/index.js');
