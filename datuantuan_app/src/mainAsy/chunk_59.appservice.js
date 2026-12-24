$gwx3_XC_57 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_57 || [];
        function gz$gwx3_XC_57_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[6], [[7], [3, 'subscribeInfo']], [3, 'guideContent']]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasSubscribed']]
                    ],
                    [
                        [2, '&&'],
                        [[7], [3, 'showBar']],
                        [[7], [3, 'showBarLimited']]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'publicNumber']], [3, 'action']],
                                [[6], [[7], [3, 'ACTION']], [3, 'BAR']]
                            ],
                            [[7], [3, 'showBar']]
                        ],
                        [[7], [3, 'showBarLimited']]
                    ],
                    [[7], [3, 'isBrandHeader']]
                ]);
                Z([3, 'subscribe']);
                Z([3, 'baz  public-bg']);
                Z([3, 'vi']);
                Z([3, 'vj']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'publicNumber']], [3, 'action']],
                            [[6], [[7], [3, 'ACTION']], [3, 'BAR']]
                        ],
                        [[7], [3, 'showBar']]
                    ],
                    [[7], [3, 'showBarLimited']]
                ]);
                Z(z[3]);
                Z([3, 'acd container-class']);
                Z([[7], [3, 'guideContainerStyle']]);
                Z(z[5]);
                Z(z[6]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'publicNumber']], [3, 'action']],
                        [[6], [[7], [3, 'ACTION']], [3, 'DIALOG']]
                    ],
                    [
                        [2, '!'],
                        [
                            [2, '&&'],
                            [[7], [3, 'hasSubscribed']],
                            [
                                [2, '?:'],
                                [[7], [3, 'locationSubscribeMessage']],
                                [
                                    [2, '==='],
                                    [[7], [3, 'lockSubStatusVal']],
                                    [[6], [[7], [3, 'SUBSCRIBE_STATUS']], [3, 'ACCEPT']]
                                ],
                                [1, true]
                            ]
                        ]
                    ]
                ]);
                Z([1, false]);
                Z([3, 'move']);
                Z([
                    a,
                    [3, 'ba3 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'newStyle']],
                        [1, 'bax'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'newStyle']]);
                Z(z[5]);
                Z([[6], [[7], [3, 'subscribeInfo']], [3, 'mockDialog']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'captainInfo']], [3, 'avatar']]);
                Z(z[3]);
                Z([3, 'lf']);
                Z([3, 'dialog']);
                Z(z[5]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showData']],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'publicNumber']], [3, 'action']],
                            [[6], [[7], [3, 'ACTION']], [3, 'BAR']]
                        ]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'publicNumber']], [3, 'pageName']],
                        [1, 'ktt_newpersonal']
                    ]
                ]);
                Z([3, 'ba5']);
                Z([3, 'onSubscribeChange']);
                Z([3, 'follow']);
                Z([[7], [3, 'locationSubscribeMessage']]);
                Z([3, '0']);
                Z([3, 'changeSubscribeGuide']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/4c7a']]]);
                Z([3, 'authRejectSubscribeGuide']);
                Z([[7], [3, 'showRejectGuide']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_57 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_57 = true;
        var x = ['./mainAsy/a/ci.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_57_1();
            var aXQ = _v();
            _(r, aXQ);
            if (_oz(z, 0, e, s, gg)) {
                aXQ.wxVkey = 1;
                var tYQ = _v();
                _(aXQ, tYQ);
                if (_oz(z, 1, e, s, gg)) {
                    tYQ.wxVkey = 1;
                    var o2Q = _n('slot');
                    _(tYQ, o2Q);
                }
                var eZQ = _v();
                _(aXQ, eZQ);
                if (_oz(z, 2, e, s, gg)) {
                    eZQ.wxVkey = 1;
                    var x3Q = _mz(z, 'v', ['bind:tap', 3, 'class', 1], [], e, s, gg);
                    var o4Q = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 5], [], e, s, gg);
                    _(x3Q, o4Q);
                    var f5Q = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 6], [], e, s, gg);
                    _(x3Q, f5Q);
                    _(eZQ, x3Q);
                } else if (_oz(z, 7, e, s, gg)) {
                    eZQ.wxVkey = 2;
                    var c6Q = _mz(z, 'v', ['bind:tap', 8, 'class', 1, 'style', 2], [], e, s, gg);
                    var h7Q = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 11], [], e, s, gg);
                    _(c6Q, h7Q);
                    var o8Q = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 12], [], e, s, gg);
                    _(c6Q, o8Q);
                    _(eZQ, c6Q);
                }
                var b1Q = _v();
                _(aXQ, b1Q);
                if (_oz(z, 13, e, s, gg)) {
                    b1Q.wxVkey = 1;
                    var c9Q = _n('c');
                    _rz(z, c9Q, 'showClose', 14, e, s, gg);
                    var o0Q = _mz(z, 'v', ['catchtap', 15, 'class', 1], [], e, s, gg);
                    var lAR = _v();
                    _(o0Q, lAR);
                    if (_oz(z, 17, e, s, gg)) {
                        lAR.wxVkey = 1;
                        var aBR = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 18], [], e, s, gg);
                        _(lAR, aBR);
                    } else {
                        lAR.wxVkey = 2;
                        var tCR = _v();
                        _(lAR, tCR);
                        if (_oz(z, 19, e, s, gg)) {
                            tCR.wxVkey = 1;
                            var eDR = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 20, 'src', 1], [], e, s, gg);
                            _(tCR, eDR);
                        }
                        var bER = _mz(z, 'v', ['bindtap', 22, 'class', 1, 'data-subscribe-type', 2], [], e, s, gg);
                        var oFR = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 25], [], e, s, gg);
                        _(bER, oFR);
                        _(lAR, bER);
                        tCR.wxXCkey = 1;
                        tCR.wxXCkey = 3;
                    }
                    lAR.wxXCkey = 1;
                    lAR.wxXCkey = 3;
                    lAR.wxXCkey = 3;
                    _(c9Q, o0Q);
                    _(b1Q, c9Q);
                }
                tYQ.wxXCkey = 1;
                eZQ.wxXCkey = 1;
                eZQ.wxXCkey = 3;
                eZQ.wxXCkey = 3;
                b1Q.wxXCkey = 1;
                b1Q.wxXCkey = 3;
            } else if (_oz(z, 26, e, s, gg)) {
                aXQ.wxVkey = 2;
                var xGR = _n('ej');
                _rz(z, xGR, 'subscribeBarClass', 27, e, s, gg);
                _(aXQ, xGR);
            }
            var oHR = _mz(z, 'bp', ['bind:onSubscribeChange', 28, 'id', 1, 'locationSubscribeMessage', 2, 'useExternal', 3], [], e, s, gg);
            _(r, oHR);
            var fIR = _mz(z, 'ek', ['bind:changeSubscribeGuide', 32, 'guideSrc', 1, 'id', 2, 'show', 3], [], e, s, gg);
            _(r, fIR);
            aXQ.wxXCkey = 1;
            aXQ.wxXCkey = 3;
            aXQ.wxXCkey = 3;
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
                g = '$gwx3_XC_57';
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
    $gwx3_XC_57();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/ci.wxml'] = [$gwx3_XC_57, './mainAsy/a/ci.wxml'];
} else {
    __wxAppCode__['mainAsy/a/ci.wxml'] = $gwx3_XC_57('./mainAsy/a/ci.wxml');
}
__wxRoute = 'mainAsy/a/ci';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/ci.js';
define(
    'mainAsy/a/ci.js',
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

        var e = require('../../@babel/runtime/w');
        var i = require('../../@babel/runtime/a');
        var t = require('../../c');
        var s = 'test' === t.aC.env ? [t.fA.ORDER_STATUS_REMINDER[0]] : [t.fA.ORDER_STATUS_REMINDER[1]];
        var a = [t.bJ.INDEX_ORDER_SUBSCRIBR.pageName, t.bJ.ORDER_DETAIL_NORMAL_SUBSCRIBE.pageName];
        var c = [t.bJ.CAPTAIN.pageName, t.bJ.ORDER_MANAGE.pageName, t.bJ.ALL_ORDER_MANAGE.pageName, t.bJ.PART_COMMISSION_MANAGER.pageName];
        var n = i({}, t.bJ.ORDER_DETAIL_NORMAL_SUBSCRIBE.pageName, 'permanentBarOrderDetail');
        (0, t.p)({
            externalClasses: ['external-class', 'public-bg', 'container-class', 'text-class', 'delete-class', 'button-class'],
            b: [
                (0, t.bI)({
                    mapState: {
                        hasSubscribed: t.fG
                    }
                }),
                t.v,
                t.cd,
                t.dF
            ],
            showBarTimeMap: {},
            cancelOnSignIn: void 0,
            p: {
                publicNumber: [
                    3,
                    {
                        pageName: '',
                        userNo: '',
                        action: 0,
                        expectShowCd: ''
                    }
                ],
                refresh: [
                    2,
                    false,
                    function (e) {
                        if (e) {
                            this.getSubscribeInfo();
                        }
                    }
                ],
                userNo: [
                    0,
                    '',
                    function (e) {
                        if (e) {
                            this.getSubscribeInfo();
                        }
                    }
                ],
                collectionActivityNo: [0, ''],
                orderSn: [0, ''],
                notClose: [2, false],
                trackingData: [3, null],
                subscribeScene: [3, {}],
                isBrandHeader: [2, false],
                guideContainerStyle: [0, ''],
                onShowRefresh: [2, true],
                locationSubscribeMessage: [2, false],
                useCaptainSubscribe: [2, false],
                captainInfo: [3, {}]
            },
            d: {
                ACTION: t.fB,
                ACTION_TYPE: t.fC,
                subscribeInfo: {},
                isSubscribed: true,
                showBar: true,
                showBarLimited: false,
                publicNumber: void 0,
                templateList: [],
                isOrderSubscribeGuide: false,
                showRejectGuide: false,
                showData: false
            },
            currentPageName: '',
            showedSubscribeGroupDialog: false,
            followComponent: null,
            subscribeGuideComp: null,
            pageLifetimes: {
                show() {
                    var e;
                    var i;
                    if (this.cancelOnSignIn) {
                        this.cancelOnSignIn();
                    }
                    this.cancelOnSignIn = t.J.listen('signIn', () => {
                        var { onShowRefresh: e } = this;
                        if (e && !this.showedSubscribeGroupDialog) {
                            this.getSubscribeInfo();
                        }
                    });
                    if (
                        (null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$hasShow) &&
                        (null === (i = this.publicNumber) || void 0 === i ? void 0 : i.pageName) === t.bJ.ORDER_DETAIL_NORMAL_SUBSCRIBE.pageName
                    ) {
                        this.checkSettingBackCaptainSubscribe();
                    }
                },
                hide() {
                    if (this.cancelOnSignIn) {
                        this.cancelOnSignIn();
                    }
                }
            },
            lifetimes: {
                ready() {
                    this.currentPageName = (0, t.k)(this, '$currentPage.pageProperties.page_name') || '';
                },
                detached() {
                    if (this.cancelOnSignIn) {
                        this.cancelOnSignIn();
                    }
                }
            },
            m: {
                getSubscribeGuideComp() {
                    this.subscribeGuideComp || (this.subscribeGuideComp = this.zpSelectComponent('#authRejectSubscribeGuide'));
                    return this.subscribeGuideComp;
                },
                checkSettingBackCaptainSubscribe: (0, t._)(function () {
                    var e;
                    var that = this;
                    return (0, t.f)(that.settingBackSubscribeStatusChange([s]), function (t) {
                        var [s] = t;
                        var { showRejectGuide: a } = that;
                        if (s && a) {
                            that.$showToast({
                                title: '设置成功，请点击订阅'
                            });
                            var c = that.getSubscribeGuideComp();
                            if (c && (null === (e = null == c ? void 0 : c.data) || void 0 === e ? void 0 : e.show)) {
                                null == c || c.switchGuidePanel();
                            }
                        }
                    });
                }),
                getSubscribeInfo: (0, t._)(function () {
                    var that = this;
                    var { publicNumber: s, userNo: a, useCaptainSubscribe: c, SUBSCRIBE_STATUS: n } = that;
                    return (0, t.n)(
                        (0, t.o)(
                            function () {
                                return (0, t.f)(
                                    that.$baseRequest(
                                        e(
                                            e({}, t.ai),
                                            {},
                                            {
                                                data: e(
                                                    e({}, s),
                                                    {},
                                                    {
                                                        userNo: a
                                                    }
                                                )
                                            }
                                        )
                                    ),
                                    function (e) {
                                        var { result: s } = e;
                                        var a = (null == s ? void 0 : s.action) === t.fC.NONE;
                                        return (0, t.d)(
                                            function () {
                                                if (a) {
                                                    return (0, t.D)(function () {
                                                        if (c) {
                                                            return (0, t.A)(t.F, function () {
                                                                var { store: e = {} } = getApp();
                                                                var {
                                                                    biz: { lockSubStatusVal: a }
                                                                } = e.getState && e.getState();
                                                                return (0, t.f)((0, t.E)().getStore().catch(t.e), function (e) {
                                                                    var { locationSubscribeMessage: c } = e || {};
                                                                    c && a !== n.ACCEPT
                                                                        ? ((that.showedSubscribeGroupDialog = true),
                                                                          Object.assign(s, {
                                                                              guideTitle: '订阅该团长',
                                                                              guideContent: '团购福利抢先通知',
                                                                              BTN_TEXT: '立即订阅',
                                                                              action: t.fC.GROUP_DIALOG,
                                                                              mockDialog: true
                                                                          }))
                                                                        : that.t('closeDialog');
                                                                });
                                                            });
                                                        }
                                                        that.t('closeDialog');
                                                    });
                                                }
                                                if ((null == s ? void 0 : s.action) === t.fC.GROUP_DIALOG && c) {
                                                    Object.assign(s, {
                                                        guideContent: '团购福利抢先通知',
                                                        mockDialog: true
                                                    });
                                                }
                                            },
                                            function () {
                                                that.s({
                                                    subscribeInfo: s,
                                                    isSubscribed: 1 === s.subscribeStatus,
                                                    showBarLimited: that.tc(),
                                                    showData: true
                                                });
                                                (0, t.b5)((0, t.fD)(a));
                                                that.t('update');
                                            }
                                        );
                                    }
                                );
                            },
                            function (e) {
                                that.$error({
                                    e: e,
                                    msg: 'getSubscribeInfo fail publicNumberGuide'
                                });
                            }
                        ),
                        function () {
                            that.getSubscribeData();
                        }
                    );
                }),
                handleAddSubscribe: (0, t._)(function () {
                    var that = this;
                    var { userNo: s } = that;
                    return s
                        ? (0, t.G)(
                              (0, t.o)(function () {
                                  return (0, t.f)(
                                      that.$baseRequest(
                                          e(
                                              e({}, t.z),
                                              {},
                                              {
                                                  data: {
                                                      user_no: s,
                                                      type: 1
                                                  }
                                              }
                                          )
                                      ),
                                      function () {
                                          (0, t.h)({
                                              title: '订阅成功',
                                              icon: 'none'
                                          });
                                          var {
                                              subscribeInfo: { mpArticleUrl: e, subscribeStatus: s }
                                          } = that;
                                          return (0, t.d)(
                                              function () {
                                                  if (0 === s) {
                                                      return (0, t.a8)(that.jumpArticle(e));
                                                  }
                                              },
                                              function () {
                                                  that.close();
                                              }
                                          );
                                      }
                                  );
                              }, t.q)
                          )
                        : ((0, t.h)({
                              title: '订阅失败，请稍后再试',
                              icon: 'none'
                          }),
                          void that.close({
                              isSuccess: false
                          }));
                }),
                vi() {
                    var {
                        publicNumber: { id: e }
                    } = this;
                    if (e) {
                        this.$impr({
                            page_el_sn: e,
                            extParams: {
                                popid: 1
                            }
                        });
                    }
                },
                vj() {
                    var {
                        publicNumber: { closePageElSn: e }
                    } = this;
                    if (e) {
                        this.$impr({
                            page_el_sn: e,
                            extParams: {
                                popid: 1
                            }
                        });
                    }
                },
                handleClose(e) {
                    this.standardLogClick(e);
                    this.close({
                        isSuccess: false
                    });
                },
                close(e) {
                    var { isSuccess: s = true } = void 0 === e ? {} : e;
                    var {
                        subscribeInfo: n,
                        notClose: r,
                        publicNumber: { pageName: o, action: u, closePageElSn: b }
                    } = this;
                    n.action = t.fC.NONE;
                    this.s({
                        subscribeInfo: n,
                        showBar: false,
                        showBarLimited: false
                    });
                    r || (0, t.b5)((0, t.fD)(true));
                    this.t('closeDialog');
                    if (
                        s &&
                        u === t.fC.BAR &&
                        (b &&
                            this.$click({
                                page_el_sn: b,
                                extParams: {
                                    popid: 1
                                }
                            }),
                        a.concat(c).includes(o))
                    ) {
                        var l = a.includes(o) ? 259200000 : 2592000000;
                        Object.assign(this.showBarTimeMap || {}, i({}, o, (0, t.fE)() + l));
                        t.w.setStorageSync('64', this.showBarTimeMap);
                    }
                },
                triggerFollowSubscribe(e, i) {
                    this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
                    if (this.followComponent) {
                        this.followComponent.s({
                            userNo: e,
                            isFollow: i,
                            hasFollow: i
                        });
                        var t = this.followComponent.getSubscribeMsgComp();
                        if (t) {
                            t.s({
                                bizData: {
                                    groupUserNo: e
                                }
                            });
                        }
                        this.followComponent.handleFollow();
                    }
                },
                subscribe: (0, t.bX)(function (e) {
                    var {
                        subscribeInfo: { mpArticleUrl: i, action: s },
                        isSubscribed: a,
                        locationSubscribeMessage: c,
                        lockSubStatusVal: n,
                        userNo: r,
                        hasSubscribed: o,
                        SUBSCRIBE_STATUS: u
                    } = this;
                    if (c && n !== u.ACCEPT) {
                        this.triggerFollowSubscribe(r, o);
                    } else {
                        var { subscribeType: b } = (0, t.g)(e);
                        this.$click({
                            page_el_sn: this.publicNumber.id,
                            extParams: {
                                popid: s === t.fC.DIALOG || s === t.fC.BAR ? 1 : 0
                            }
                        });
                        s === t.fC.BAR && a ? this.guideSubscribe() : s === t.fC.GROUP_BAR || s === t.fC.GROUP_DIALOG ? this.handleAddSubscribe() : this.jumpArticle(i);
                        this.doClickLog();
                        if (b) {
                            this.t('closeDialog', {
                                subscribe: true
                            });
                        }
                    }
                }, 1000),
                move() {},
                doClickLog() {
                    var { trackingData: e } = this;
                    if (e) {
                        this.$click({
                            page_el_sn: e.subscribeMessageBtn
                        });
                    }
                },
                jumpArticle: (0, t._)(function (e) {
                    return (0, t.f)(this.vk(), function () {
                        (0, t.O)({
                            url: t.L.web,
                            params: {
                                src: e
                            }
                        });
                    });
                }),
                changeSubscribeGuide(e) {
                    var { showSubscribeGuide: i } = (0, t.g)(e);
                    this.s({
                        showRejectGuide: i
                    });
                },
                guideSubscribe: (0, t._)(function () {
                    var that = this;
                    var { templateList: i = [], isOrderSubscribeGuide: a } = that;
                    return i.length
                        ? (0, t.f)((0, t.F)(i), function (c) {
                              var { canUseRequestSubscribeFunc: n, mainSwitch: r, allAuth: o, itemSettings: u } = c;
                              var b = that.zpSelectComponent('#authRejectSubscribeGuide');
                              var l = (0, t.fF)(u[s[0]]);
                              if (((o && !l) || (!r && b)) && a) {
                                  b.setTemplateList(i);
                                  return void that.s({
                                      showRejectGuide: true
                                  });
                              }
                              (0, t.dK)({
                                  canUseRequestSubscribeFunc: n,
                                  mainSwitch: r
                              });
                              if (n && r) {
                                  (0, t.cz)({
                                      templateList: that.templateList,
                                      scene: 'subscribeBar ' + that.publicNumber.pageName,
                                      someAceeptSuccess: true,
                                      directLog: !a,
                                      onSuccess(e) {
                                          var { allAuth: i } = e;
                                          i || (0, t.by)();
                                      },
                                      onCheckSubscribeAllow: (i) => {
                                          var { allAuth: t } = i;
                                          t || that.t('clickSubscribeButton');
                                      },
                                      onComplete: () => {
                                          that.t('onCompleteSbuscribe');
                                      },
                                      onAcceptSuccess: () => {
                                          (0, t.h)({
                                              title: '订阅成功',
                                              icon: 'none'
                                          });
                                          that.close();
                                          that.t('subscribeSuccess', {
                                              success: true
                                          });
                                      },
                                      onSomeAceeptSuccess: () => {
                                          if (l) {
                                              (0, t.h)({
                                                  title: '部分订阅成功，可前往小程序设置查看消息订阅详情',
                                                  icon: 'none'
                                              });
                                              that.close();
                                              that.t('subscribeSuccess', {
                                                  success: true
                                              });
                                          }
                                      },
                                      onBeforeCheckReject: () => {
                                          that.t('subscribeSuccess', {
                                              success: false
                                          });
                                          (0, t.h)({
                                              title: '操作失败，请前往小程序设置勾选消息类型',
                                              icon: 'none'
                                          });
                                      }
                                  });
                              }
                          })
                        : that.$infoByBatch({
                              msg: 'publicNumberGuide guideSubscribe templateList empty'
                          });
                }),
                vk: (0, t._)(function () {
                    var that = this;
                    var { collectionActivityNo: s, userNo: a, orderSn: c } = that;
                    return (0, t.a8)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_extopen/wx/official/account/prepare_subscribe',
                                $s: true,
                                $c: true,
                                data: e(
                                    e({}, that.publicNumber),
                                    {},
                                    {
                                        userNo: a,
                                        activityNo: s,
                                        parentOrderSn: c,
                                        pageName: that.currentPageName
                                    }
                                )
                            })
                            .catch(t.e)
                    );
                }),
                getSubscribeData: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(t.cA.getInstance(), function (i) {
                        i = i || {};
                        var { publicNumber: s = {} } = that;
                        var a = n[null == s ? void 0 : s.pageName] || 'permanentBar';
                        var c = false;
                        if (a === n[t.bJ.ORDER_DETAIL_NORMAL_SUBSCRIBE.pageName]) {
                            c = true;
                        }
                        var r = (0, t.k)(i, 'templateVoMap.' + a) || [];
                        that.s({
                            templateList: r,
                            isOrderSubscribeGuide: c
                        });
                    });
                }),
                tc() {
                    var e = true;
                    var { publicNumber: i } = this;
                    var t = Date.now();
                    this.showBarTimeMap = uni.getStorageSync('64') || {};
                    a.includes(i.pageName)
                        ? (e = (this.showBarTimeMap[i.pageName] || t) <= t)
                        : c.includes(i.pageName) &&
                          (e =
                              c.reduce((e, i) => {
                                  var t = this.showBarTimeMap[i];
                                  if (t && t >= e) {
                                      e = t;
                                  }
                                  return e;
                              }, t) <= t);
                    return e;
                },
                onSubscribeChange(e) {
                    var { isFollow: i } = (0, t.g)(e);
                    if (i) {
                        this.$click({
                            page_el_sn: this.publicNumber.id,
                            extParams: {
                                popid: 1
                            }
                        });
                        this.doClickLog();
                        this.t('closeDialog', {
                            subscribe: true
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/ci.js'
    }
);
require('./mainAsy/a/ci.js');
