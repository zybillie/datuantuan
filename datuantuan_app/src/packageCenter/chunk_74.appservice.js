$gwx8_XC_82 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_82 || [];
        function gz$gwx8_XC_82_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_82_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_82_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_82_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '订阅通知设置']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'subscribeTipsBarVisible']],
                    [[7], [3, 'showSubscribeGuide']]
                ]);
                Z([3, 'handleSubscribeBtn']);
                Z([3, 'c99']);
                Z([3, 'handleSubscribeTipsBarBtnImpr']);
                Z([1, 0.6]);
                Z([3, 'ca2']);
                Z([3, 'listIndex']);
                Z([3, 'listItem']);
                Z([[7], [3, 'msgPushList']]);
                Z(z[8]);
                Z([[7], [3, 'listItem']]);
                Z([3, 'index']);
                Z([3, 'handleSettingItemImpr']);
                Z([[6], [[7], [3, 'item']], [3, 'extParams']]);
                Z(z[6]);
                Z(z[7]);
                Z([[7], [3, 'guideDialogVisible']]);
                Z([3, 'handleCloseGuideDlg']);
                Z([3, 'switchSupplyGroupPicker']);
                Z([[7], [3, 'supplyGroupPickerShow']]);
                Z([3, 'changeSubscribeGuide']);
                Z([3, 'handleSubscribeInfo']);
                Z([3, 'updateLockSubStatus']);
                Z([[7], [3, 'newGoodsIds']]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/b51b']]]);
                Z([3, 'subscribeGuide']);
                Z([[7], [3, 'triggerSubscribe']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_82_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_82_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_82 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_82 = true;
        var x = ['./packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_82_1();
            var fKNC = _n('r');
            _rz(z, fKNC, 'style', 0, e, s, gg);
            var oNNC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fKNC, oNNC);
            var cLNC = _v();
            _(fKNC, cLNC);
            if (_oz(z, 2, e, s, gg)) {
                cLNC.wxVkey = 1;
                var cONC = _mz(z, 'v', ['bindtap', 3, 'class', 1], [], e, s, gg);
                var oPNC = _mz(z, 'e', ['bind:onImpr', 5, 'intersectionRatio', 1, 'observerClass', 2], [], e, s, gg);
                _(cONC, oPNC);
                _(cLNC, cONC);
            }
            var lQNC = _v();
            _(fKNC, lQNC);
            var aRNC = function (eTNC, tSNC, bUNC, gg) {
                var xWNC = _v();
                _(bUNC, xWNC);
                var oXNC = function (cZNC, fYNC, h1NC, gg) {
                    var c3NC = _mz(z, 'e', ['bind:onImpr', 14, 'extParams', 1, 'intersectionRatio', 2, 'observerClass', 3], [], cZNC, fYNC, gg);
                    _(h1NC, c3NC);
                    return h1NC;
                };
                xWNC.wxXCkey = 4;
                _2z(z, 12, oXNC, eTNC, tSNC, gg, xWNC, 'item', 'index', 'index');
                return bUNC;
            };
            lQNC.wxXCkey = 4;
            _2z(z, 10, aRNC, e, s, gg, lQNC, 'listItem', 'listIndex', 'listIndex');
            var hMNC = _v();
            _(fKNC, hMNC);
            if (_oz(z, 18, e, s, gg)) {
                hMNC.wxVkey = 1;
                var o4NC = _n('c');
                _rz(z, o4NC, 'bindclose', 19, e, s, gg);
                _(hMNC, o4NC);
            }
            var l5NC = _mz(z, 'p', ['slow', -1, 'bind:close', 20, 'show', 1], [], e, s, gg);
            _(fKNC, l5NC);
            var a6NC = _mz(
                z,
                'd8',
                ['bind:changeSubscribeGuide', 22, 'bind:subscribeInfo', 1, 'bind:updateLockSubStatus', 2, 'checkTemplate', 3, 'guideSrc', 4, 'id', 5, 'triggerSubscribe', 6],
                [],
                e,
                s,
                gg
            );
            _(fKNC, a6NC);
            cLNC.wxXCkey = 1;
            cLNC.wxXCkey = 3;
            hMNC.wxXCkey = 1;
            hMNC.wxXCkey = 3;
            _(r, fKNC);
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
                g = '$gwx8_XC_82';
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
    $gwx8_XC_82();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.wxml'] = [$gwx8_XC_82, './packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.wxml'] = $gwx8_XC_82('./packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.wxml');
}
__wxRoute = 'packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.js';
define(
    'packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.js',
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
        var i = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var u = require('../../$/a5');
        var s = require('../../c');
        var r = require('../../$/fb');
        var c = require('../../$/r');
        var a = 4856667;
        var n = 4861185;
        var o = [
            {
                name: '不推送',
                value: -1
            },
            {
                name: '及时推送',
                value: 0
            },
            {
                name: '每5分钟推送1次',
                value: 300
            },
            {
                name: '每10分钟推送1次',
                value: 600
            },
            {
                name: '每30分钟推送1次',
                value: 1800
            },
            {
                name: '每60分钟推送1次',
                value: 3600
            }
        ];
        var d = [
            {
                name: '不推送',
                value: -1
            },
            {
                name: '每30分钟推送1次',
                value: 1800
            },
            {
                name: '每1小时推送1次',
                value: 3600
            },
            {
                name: '每2小时推送1次',
                value: 7200
            }
        ];
        var h = 'ktt_aggregate_help_sell_inform';
        (0, u.p)({
            pageProperties: s.c5,
            mixins: [c.a, t.g0],
            data: {
                PUSH_TIME_RANGE: o,
                SUPPLY_GROUP_PUSH_TIME_RANGE: d,
                HELP_SELL_INFORM_ID: h,
                guideDialogVisible: false,
                supplyGroupPickerIdx: -1,
                msgPushList: [],
                subscribeTipsBarVisible: true,
                pickerFrequencyIdIdexMap: {},
                supplyGroupPickerShow: false,
                triggerSubscribe: false,
                subscribeAccept: false,
                SUBSCRIBE_STATUS: t.cl,
                newGoodsIds: t.h6
            },
            isShowSubscribeGuide: false,
            subscribeGuideComp: null,
            onLoad() {
                this.loadMsgPushSetting();
                this.initSubscribeAccept();
            },
            initSubscribeAccept: function () {
                var that = this;
                return (0, t.A)(t.F, function (i) {
                    var { newGoodsTmpAccept: t } = i;
                    that.setData({
                        subscribeAccept: t
                    });
                });
            },
            onShow() {
                this.getSubscribeInfo();
                if (this.hasShow) {
                    this.checkSettingBackCaptainSubscribe();
                }
            },
            checkSettingBackCaptainSubscribe: (0, t._)(function () {
                var that = this;
                return (0, t.o)(
                    function () {
                        return (0, t.f)(that.settingBackCaptainSubscribeTrack(t.h6), function (i) {
                            if (void 0 !== i) {
                                var { supplyGroupPickerIdx: u } = that;
                                return (0, t.d)(
                                    function () {
                                        if (i) {
                                            return (0, t.D)(function () {
                                                if (that.isShowSubscribeGuide) {
                                                    return (0, t.f)(
                                                        that.modifyMsgPushSetting({
                                                            detail: {
                                                                accountId: h,
                                                                frequency: d[u].value
                                                            }
                                                        }),
                                                        function () {
                                                            that.switchSupplyGroupPicker();
                                                            var i = that.getSubscribeGuideComp();
                                                            if (i) {
                                                                i.switchGuidePanel();
                                                            }
                                                        }
                                                    );
                                                }
                                            });
                                        }
                                        if (-1 !== d[u].value) {
                                            that.modifyMsgPushSetting({
                                                detail: {
                                                    accountId: h,
                                                    frequency: -1
                                                }
                                            });
                                        }
                                    },
                                    function () {
                                        that.setData({
                                            subscribeAccept: i
                                        });
                                    }
                                );
                            }
                        });
                    },
                    function (i) {
                        that.$error({
                            msg: 'checkSettingBackCaptainSubscribe error',
                            e: i
                        });
                    }
                );
            }),
            getSubscribeGuideComp() {
                this.subscribeGuideComp || (this.subscribeGuideComp = this.zpSelectComponent('#subscribeGuide'));
                return this.subscribeGuideComp;
            },
            loadMsgPushSetting: (0, t._)(function () {
                var that = this;
                return (0, t.f)((0, s.c7)().catch(t.e), function (i) {
                    if (i && i.success) {
                        var { userPushMsgSettingVolist: t = [] } = i.result || {};
                        var u = {};
                        (t = t.filter((e) => [s.c6.ALL, s.c6.GROUP_COMMANDER].includes(e.dimension))).forEach((e) => {
                            var i = e.accountId === h ? d : o;
                            var t = i.findIndex((i) => i.value === e.frequency);
                            e.extParams = {
                                type: e.accountId,
                                frequency: i[t].value,
                                needPush: e.needPush
                            };
                            if (e.canSetFrequency) {
                                u[e.accountId] = e.needPush ? t : 0;
                            }
                        });
                        var r = {};
                        t.forEach((e) => {
                            var { accountIdType: i } = e;
                            r[i] ? r[i].push(e) : (r[i] = [e]);
                        });
                        var c = Object.values(r);
                        var a = u[h];
                        that.setData({
                            msgPushList: c,
                            pickerFrequencyIdIdexMap: u,
                            supplyGroupPickerIdx: a
                        });
                    }
                });
            }),
            modifyMsgPushSetting: (0, t._)(function (e) {
                var that = this;
                that.$showLoading({
                    mask: true,
                    title: ''
                });
                var { accountId: r, frequency: c, value: a = false } = (0, t.g)(e);
                var o = (void 0 !== c && -1 !== c) || a;
                that.$click({
                    page_el_sn: n,
                    extParams: {
                        type: r,
                        needPush: o,
                        frequency: c
                    }
                });
                var d = {};
                if (void 0 !== c) {
                    Object.assign(d, {
                        frequency: c
                    });
                }
                return (0, t.f)(
                    (0, s.c8)({
                        data: {
                            userPushMsgSettingVolist: [
                                i(
                                    {
                                        accountId: r,
                                        needPush: o
                                    },
                                    d
                                )
                            ]
                        }
                    }).catch(t.e),
                    function () {
                        return (0, t.f)(that.loadMsgPushSetting(), function () {
                            that.$hideLoading();
                        });
                    }
                );
            }),
            getSubscribeInfo: (0, t._)(function () {
                var e = this._bI;
                return (0, t.f)(e && this._bI(r.M.PERSON_CENTER_GUIDE), function (e) {}, !e);
            }),
            onPushTimeChange(i) {
                var { value: u, accountId: s } = (0, t.g)(i);
                this.setData(e({}, 'pickerFrequencyIdIdexMap.' + s, u));
                this.modifyMsgPushSetting({
                    detail: {
                        accountId: s,
                        frequency: o[u].value
                    }
                });
            },
            getOrderRemindAccountId(e) {
                return (this.msgPushList.reduce((e, i) => (Array.isArray(i) ? e.concat(i) : e), []).find((i) => i.accountId === e) || {}).accountId;
            },
            handleSubscribeBtn() {
                this.$click({
                    page_el_sn: a
                });
                this.handleSubscribe();
            },
            handleSubscribe() {
                if (this.showSubscribeGuide) {
                    this.showGuideDialog();
                }
            },
            handleCloseGuideDlg() {
                this.$click({
                    page_el_sn: 3101083
                });
                this.hideGuideDialog();
            },
            showGuideDialog() {
                this.setData({
                    guideDialogVisible: true
                });
            },
            hideGuideDialog() {
                this.setData({
                    guideDialogVisible: false
                });
            },
            handleForwardArticle() {
                this.$click({
                    page_el_sn: 3101084
                });
                this.goToMpArticle();
                this.hideGuideDialog();
            },
            goToMpArticle() {
                this.$click({
                    page_el_sn: 2641707
                });
                if (this._bK) {
                    this._bK();
                }
            },
            hideSubscribeTipsBar() {
                this.setData({
                    subscribeTipsBarVisible: false
                });
            },
            handleSubscribeTipsBarBtnImpr() {
                this.$impr({
                    page_el_sn: a
                });
            },
            handleSettingItemImpr(e) {
                var { type: i, frequency: u, needPush: s } = (0, t.g)(e);
                this.$impr({
                    page_el_sn: n,
                    extParams: {
                        type: i,
                        frequency: u,
                        needPush: s
                    }
                });
            },
            switchSupplyGroupPicker() {
                var { pickerFrequencyIdIdexMap: e, supplyGroupPickerShow: i, subscribeAccept: t } = this;
                var u = !i;
                var s = {
                    supplyGroupPickerShow: u
                };
                if (u) {
                    s.supplyGroupPickerIdx = t ? e[h] : 0;
                }
                this.setData(s);
            },
            handleConfirmSupplyGroup: (0, t._)(function () {
                var that = this;
                var { supplyGroupPickerIdx: i, subscribeAccept: u } = that;
                return (0, t.D)(function () {
                    if (u) {
                        return (0, t.f)(
                            that.modifyMsgPushSetting({
                                detail: {
                                    accountId: h,
                                    frequency: d[i].value
                                }
                            }),
                            function () {
                                that.switchSupplyGroupPicker();
                            }
                        );
                    }
                    that.showSubscribeGuide();
                });
            }),
            handlePickerViewChange(e) {
                var { value: i } = (0, t.g)(e);
                this.setData({
                    supplyGroupPickerIdx: i[0]
                });
            },
            showSubscribeGuide() {
                this.setData({
                    triggerSubscribe: !this.triggerSubscribe
                });
            },
            changeSubscribeGuide(e) {
                var { showSubscribeGuide: i } = (0, t.g)(e);
                this.isShowSubscribeGuide = i;
            },
            updateLockSubStatus: (0, t._)(function (e) {
                var that = this;
                var { isFollow: u } = (0, t.g)(e);
                return (0, t.D)(function () {
                    if (u) {
                        var { supplyGroupPickerIdx: e } = that;
                        return (0, t.f)(
                            that.modifyMsgPushSetting({
                                detail: {
                                    accountId: h,
                                    frequency: d[e].value
                                }
                            }),
                            function () {
                                that.switchSupplyGroupPicker();
                                that.setData({
                                    subscribeAccept: true
                                });
                            }
                        );
                    }
                });
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.js'
    }
);
require('./packageCenter/pages/mpSubscribeSettings/mpSubscribeSettings.js');
