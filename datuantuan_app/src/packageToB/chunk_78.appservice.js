$gwx7_XC_90 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_90 || [];
        function gz$gwx7_XC_90_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_90_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_90_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_90_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleInterceptBack']);
                Z([3, '客服通知']);
                Z([[7], [3, 'informObjectArray']]);
                Z([3, 'index']);
                Z([3, 'handleSelectCheckbox']);
                Z([
                    a,
                    [3, 'gnf '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '!'],
                                [[6], [[7], [3, 'item']], [3, 'value']]
                            ],
                            [
                                [2, '!'],
                                [[6], [[7], [3, 'item']], [3, 'remain']]
                            ]
                        ],
                        [1, 'b'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'value']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'remain']]
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'checked']]);
                Z(z[9]);
                Z([3, 'addImage']);
                Z([3, 'changeImage']);
                Z([3, 'deleteGallery']);
                Z([3, 'handleGalleryUrlChange']);
                Z([[7], [3, 'galleryUrl']]);
                Z([1, 24]);
                Z([1, 10]);
                Z([1, 212]);
                Z(z[18]);
                Z([[7], [3, 'galleryUrlMaxLength']]);
                Z([3, 'close']);
                Z([[6], [[7], [3, 'messageDialog']], [3, 'confirm']]);
                Z([3, 'messageDialog']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_90_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_90_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_90 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_90 = true;
        var x = ['./packageToB/pages/messageGroupSend/messageGroupSend.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_90_1();
            var lAPC = _n('r');
            _rz(z, lAPC, 'style', 0, e, s, gg);
            var aBPC = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(lAPC, aBPC);
            var tCPC = _v();
            _(lAPC, tCPC);
            var eDPC = function (oFPC, bEPC, xGPC, gg) {
                var fIPC = _mz(z, 'v', ['bind:tap', 5, 'class', 1, 'data-item', 2], [], oFPC, bEPC, gg);
                var hKPC = _mz(z, 'm', ['disabled', 8, 'select', 1], [], oFPC, bEPC, gg);
                _(fIPC, hKPC);
                var cJPC = _v();
                _(fIPC, cJPC);
                if (_oz(z, 10, oFPC, bEPC, gg)) {
                    cJPC.wxVkey = 1;
                }
                cJPC.wxXCkey = 1;
                _(xGPC, fIPC);
                return xGPC;
            };
            tCPC.wxXCkey = 4;
            _2z(z, 3, eDPC, e, s, gg, tCPC, 'item', 'index', 'index');
            var oLPC = _mz(
                z,
                'ee',
                [
                    'canEdit',
                    -1,
                    'bind:addImage',
                    11,
                    'bind:changeImage',
                    1,
                    'bind:deleteGallery',
                    2,
                    'bind:onGalleryUrlChange',
                    3,
                    'galleryUrl',
                    4,
                    'grap',
                    5,
                    'itemBorderRadius',
                    6,
                    'itemHeight',
                    7,
                    'itemWidth',
                    8,
                    'length',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(lAPC, oLPC);
            var cMPC = _n('t');
            _(lAPC, cMPC);
            var oNPC = _mz(z, 'i', ['overDialog', -1, 'wxModal', -1, 'bind:close', 21, 'bind:confirm', 1, 'id', 2], [], e, s, gg);
            _(lAPC, oNPC);
            _(r, lAPC);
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
                g = '$gwx7_XC_90';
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
    $gwx7_XC_90();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/messageGroupSend/messageGroupSend.wxml'] = [$gwx7_XC_90, './packageToB/pages/messageGroupSend/messageGroupSend.wxml'];
} else {
    __wxAppCode__['packageToB/pages/messageGroupSend/messageGroupSend.wxml'] = $gwx7_XC_90('./packageToB/pages/messageGroupSend/messageGroupSend.wxml');
}
__wxRoute = 'packageToB/pages/messageGroupSend/messageGroupSend';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/messageGroupSend/messageGroupSend.js';
define(
    'packageToB/pages/messageGroupSend/messageGroupSend.js',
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
        var a = require('../../$/a5');
        var i = require('../../c');
        var r = require('../../$/jb');
        var n = require('../../$/ji');
        var l = [
            {
                label: '已帮卖团长',
                value: 0,
                scene: 1001,
                checked: false,
                helpSellUserNoList: []
            },
            {
                label: '未帮卖团长',
                scene: 1002,
                value: 0,
                checked: false,
                helpSellUserNoList: []
            }
        ];
        (0, a.p)({
            pageProperties: i.bt,
            mixins: [t.gZ],
            data: {
                informObjectArray: [],
                messageMaxLength: 200,
                messageContent: '',
                galleryUrl: [],
                galleryUrlMaxLength: 1,
                alreadyHelpSellNumber: 0,
                canHelpSellNumber: 0,
                title: '',
                messageDialog: {
                    contentList: [
                        {
                            text: '每天可以给已帮卖和未帮卖团长'
                        },
                        {
                            text: '各发1次',
                            point: true
                        },
                        {
                            text: '群发消息'
                        }
                    ],
                    style: 'color: #58595B; width: 430rpx;'
                },
                freqShowStore: {
                    msgGroupSendLanding: false
                }
            },
            onLoad() {
                this.initQuery();
                this.initData();
                this.checkFacePopup();
            },
            checkFacePopup: (0, t._)(function () {
                var that = this;
                return (0, t.f)(that.checkFrequencyShow(['msgGroupSendLanding']), function () {
                    var { freqShowStore: t } = that;
                    if (t.msgGroupSendLanding) {
                        that.hideFrequencyShow('msgGroupSendLanding');
                        that.setData({
                            messageDialog: {
                                contentList: [
                                    {
                                        text: '每天可以给已帮卖和未帮卖团长'
                                    },
                                    {
                                        text: '各发1次',
                                        point: true
                                    },
                                    {
                                        text: '群发消息'
                                    }
                                ],
                                style: 'color: #58595B; width: 430rpx;',
                                confirm: ''
                            }
                        });
                        that.$showModal({
                            id: 'messageDialog',
                            title: '群发规则更新',
                            showCancel: false,
                            confirmText: '我知道了'
                        });
                    }
                });
            }),
            initQuery() {
                this.activityNo = this.$query.collection_activity_no;
            },
            initData() {
                this.initInformObjectArray();
                this.loadHelpSellNumber();
                this.initSubmitDataFromStorage();
            },
            initInformObjectArray: (0, t._)(function () {
                var a;
                var that = this;
                try {
                    a = uni.getStorageSync('56');
                } catch (a) {
                    console.log('CatchClause', a);
                    console.log('CatchClause', a);
                    that.$error({
                        e: a,
                        msg: 'initSubmitDataFromStorage StorageKeys.groupSendSubmitData error'
                    });
                }
                var { informObjectArray: r = [], collection_activity_no: o } = a;
                var s = r;
                if ((0, t.aE)(r) || that.activityNo !== o) {
                    s = (0, t.dB)(l);
                }
                return (0, t.f)(
                    Promise.all(
                        s.map((t, a) =>
                            that
                                .$baseRequest(
                                    e(
                                        e({}, n.g),
                                        {},
                                        {
                                            data: {
                                                scene: t.scene,
                                                activityNo: that.activityNo
                                            }
                                        }
                                    )
                                )
                                .then((e) => {
                                    var {
                                        result: { restChance: t }
                                    } = e;
                                    s[a].remain = t;
                                })
                                .catch(() => {
                                    s[a].remain = 0;
                                })
                        )
                    ),
                    function () {
                        that.setData({
                            informObjectArray: s
                        });
                    }
                );
            }),
            loadHelpSellNumber: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    Promise.all([
                        (0, i.bu)({
                            data: {
                                activityNo: that.activityNo
                            }
                        }).catch(t.e),
                        (0, i.bv)({
                            data: {
                                activityNo: that.activityNo,
                                type: 3,
                                sortType: 1,
                                pageNumber: 1,
                                pageSize: 1
                            }
                        }).catch(t.e)
                    ]),
                    function (t) {
                        var [a, i] = t;
                        if (a && (a || {}).success && i && (i || {}).success) {
                            var { title: r = '' } = a.result || {};
                            var { notHelpSellCnt: n, startHelpSellCnt: l } = i.result || {};
                            that.informObjectArray.forEach((e) => {
                                if (1001 === e.scene) {
                                    e.value = l;
                                } else {
                                    if (1002 === e.scene) {
                                        e.value = n;
                                    }
                                }
                            });
                            that.setData({
                                informObjectArray: that.informObjectArray,
                                title: r
                            });
                        }
                    }
                );
            }),
            initSubmitDataFromStorage() {
                var e;
                try {
                    e = uni.getStorageSync('56');
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    this.$error({
                        e: e,
                        msg: 'initSubmitDataFromStorage StorageKeys.groupSendSubmitData error'
                    });
                }
                if (e) {
                    var { collection_activity_no: t, messageContent: a = '', galleryUrl: i = [] } = e;
                    if (this.activityNo === t) {
                        this.setData({
                            messageContent: a,
                            galleryUrl: i
                        });
                    } else {
                        this.clearSubmitData();
                    }
                } else {
                    this.clearSubmitData();
                }
            },
            handleSelectCheckbox(e) {
                var { item: a } = (0, t.g)(e);
                var { scene: i } = a || {};
                if (a.value && a.remain) {
                    var { informObjectArray: r } = this;
                    r.forEach((e) => {
                        e.checked = false;
                        if (i === e.scene && e.value) {
                            e.checked = !e.checked;
                        }
                    });
                    this.setData({
                        informObjectArray: r
                    });
                }
            },
            handleInputMessage(e) {
                var { value: a = '' } = (0, t.g)(e);
                this.setData({
                    messageContent: a
                });
                if (a.length > this.messageMaxLength) {
                    (0, t.h)({
                        title: '消息通知最多输入个' + this.messageMaxLength + '字',
                        icon: 'none'
                    });
                }
            },
            changeImage: (0, t._)(function (e) {
                var that = this;
                var { index: i } = (0, t.g)(e);
                var { galleryUrl: r } = that;
                return (0, t.f)(
                    (0, t.bH)(1, {
                        area: 1048576,
                        anti: true,
                        isRect: false
                    }).catch(t.e),
                    function (e) {
                        if ((e = e || []) && e[0]) {
                            r.splice(i, 1, e[0]);
                            that.setData({
                                galleryUrl: r
                            });
                        }
                    }
                );
            }),
            addImage: (0, t._)(function () {
                var that = this;
                var { galleryUrl: a, galleryUrlMaxLength: i } = that;
                return (0, t.a8)(
                    (0, t.bH)(i - a.length, {
                        anti: true,
                        area: 1048576,
                        isRect: false,
                        onSizeChange: (t) => {
                            var i = [...a, ...t];
                            var r = {
                                galleryUrl: i,
                                showOutChangeHint: i.some((e) => e.showChangeHint)
                            };
                            that.setData(r);
                        }
                    }).catch(t.e)
                );
            }),
            deleteGallery(e) {
                var { index: a } = (0, t.g)(e);
                var { galleryUrl: i } = this;
                var r = [...i];
                r.splice(a, 1);
                this.setData({
                    galleryUrl: r
                });
            },
            handleGalleryUrlChange(e) {
                var { galleryUrl: a } = (0, t.g)(e);
                this.setData({
                    galleryUrl: a
                });
            },
            reqSendMsgApi: (0, t._)(function (a) {
                if (void 0 === a) {
                    a = {};
                }
                return (0, t.f)(
                    this.$baseRequest(
                        e(
                            e({}, r.b),
                            {},
                            {
                                data: a
                            }
                        )
                    ).catch(t.e),
                    function (e) {
                        if (e && e.success) {
                            return e.result || {};
                        }
                        (0, t.h)({
                            title: '请稍后重试',
                            icon: 'none'
                        });
                    }
                );
            }),
            handleConfirm() {
                this.beforeSubmit();
            },
            beforeSubmit() {
                if (this.validateSubmitData()) {
                    var e = this.informObjectArray.find((e) => e.checked);
                    if (1 === e.remain) {
                        var a = this.informObjectArray.find((e) => e.checked);
                        this.setData({
                            messageDialog: {
                                contentList: [
                                    {
                                        text: '今日通知' + a.label + '的次数剩余'
                                    },
                                    {
                                        text: '1',
                                        point: true
                                    },
                                    {
                                        text: '次，确认发送'
                                    }
                                ],
                                style: 'color: #151516; width: 376rpx;',
                                confirm: 'handleSubmit'
                            }
                        });
                        this.$showModal({
                            id: 'messageDialog',
                            confirmText: '确认发送'
                        });
                    } else {
                        e.remain > 1
                            ? this.handleSubmit()
                            : (0, t.h)({
                                  title: '今日群发次数已用完',
                                  icon: 'none'
                              });
                    }
                }
            },
            validateSubmitData() {
                var { informObjectArray: e = [], messageContent: a = '', messageMaxLength: i } = this;
                var r = e.find((e) => e.checked);
                return r
                    ? a.length
                        ? a.length > 200
                            ? ((0, t.h)({
                                  title: '消息通知最多输入个' + i + '字',
                                  icon: 'none'
                              }),
                              false)
                            : !!r.helpSellUserNoList.length ||
                              ((0, t.h)({
                                  title: '请选择' + r.label,
                                  icon: 'none'
                              }),
                              false)
                        : ((0, t.h)({
                              title: '请输入消息通知',
                              icon: 'none'
                          }),
                          false)
                    : ((0, t.h)({
                          title: '无群发对象',
                          icon: 'none'
                      }),
                      false);
            },
            handleSubmit: (0, t._)(function () {
                var that = this;
                var { informObjectArray: a = [], messageContent: i, galleryUrl: r = [] } = that;
                var { scene: n, value: l, helpSellUserNoList: o } = a.find((e) => e.checked) || {};
                return (0, t.f)(
                    that.reqSendMsgApi({
                        activityNo: that.activityNo,
                        scene: n,
                        textMessage: i,
                        imageList: r.map((e) => e.url),
                        helpSellUserNoList: o
                    }),
                    function (a) {
                        if (a) {
                            that.$click({
                                page_el_sn: 4507294,
                                extParams: {
                                    inform_object_scene: n,
                                    inform_object_value: l,
                                    has_upload_pic: !(!r || !r.length)
                                }
                            });
                            (0, t.h)({
                                title: '发送成功',
                                icon: 'none'
                            });
                            that.clearSubmitData();
                            return (0, t.f)((0, t.cP)(1500), function () {
                                (0, t.dy)();
                            });
                        }
                    }
                );
            }),
            clearSubmitData() {
                this.setData({
                    messageContent: '',
                    galleryUrl: []
                });
                uni.removeStorage({
                    key: '56'
                });
            },
            handleInterceptBack() {
                var that = this;
                var { messageContent: a, galleryUrl: i, informObjectArray: r } = this;
                var n = r.find((e) => e.checked);
                a || i.length || (0, t.k)(n, 'helpSellUserNoList.length')
                    ? t.w
                          .showModal({
                              title: '保留本次编辑',
                              cancelText: '不保留',
                              confirmText: '保留',
                              cancelColor: '#9C9C9C',
                              confirmColor: '#07C160'
                          })
                          .then(
                              (0, t._)(function (a) {
                                  return (0, t.D)(function () {
                                      return a.confirm
                                          ? (that.saveSubmitDataToStorage(),
                                            (0, t.f)((0, t.cP)(300), function () {
                                                (0, t.dy)();
                                            }))
                                          : (that.clearSubmitData(),
                                            (0, t.f)((0, t.cP)(300), function () {
                                                (0, t.dy)();
                                            }));
                                  });
                              })
                          )
                    : (0, t.dy)();
            },
            saveSubmitDataToStorage() {
                var { messageContent: e, galleryUrl: t = [], informObjectArray: a } = this;
                uni.setStorage({
                    key: '56',
                    data: {
                        collection_activity_no: this.activityNo,
                        messageContent: e,
                        galleryUrl: t,
                        informObjectArray: a
                    }
                });
            },
            navToMsgGroupSendLanding() {
                this.$click({
                    page_el_sn: 4714634
                });
                (0, t.O)({
                    url: t.L.msgGroupSendLanding
                });
            },
            goToSelectHelpSellReceiver(e) {
                var { scene: a, idx: i } = (0, t.g)(e);
                t.J.cancel(273);
                t.J.listen(273, (e) => {
                    var { informObjectArray: t } = this;
                    t.find((e) => e.checked).helpSellUserNoList = e;
                    this.setData({
                        informObjectArray: t
                    });
                });
                this.$eventChannel.emitPromise(274, this.informObjectArray[i].helpSellUserNoList);
                (0, t.O)({
                    url: t.L.helpSellMessageReceiverSelect,
                    params: {
                        help_sell_send_scene: a,
                        collection_activity_no: this.activityNo
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/messageGroupSend/messageGroupSend.js'
    }
);
require('./packageToB/pages/messageGroupSend/messageGroupSend.js');
