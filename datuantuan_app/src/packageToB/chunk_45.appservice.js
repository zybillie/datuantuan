$gwx7_XC_54 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_54 || [];
        function gz$gwx7_XC_54_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'showPageData']]);
                Z([3, 'UZ']);
                Z([3, 'fn3']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/ef09.png.slim.png']);
                Z(z[1]);
                Z([3, '添加图片']);
                Z([3, 'handleImgChange']);
                Z([[7], [3, 'wxCodeImg']]);
                Z([1, 116]);
                Z(z[9]);
                Z([3, '9226404']);
                Z([3, 'handleConfirm']);
                Z([3, '生成寄样贴纸']);
                Z([[7], [3, 'showPosterDialog']]);
                Z([3, 'handleClose']);
                Z([1, false]);
                Z([3, 'asp']);
                Z([3, 'UX']);
                Z([[7], [3, 'currentIndex']]);
                Z([3, '250']);
                Z([3, '100rpx']);
                Z(z[21]);
                Z([3, 'width: 100%;height: 800rpx;']);
                Z([[7], [3, 'shareImages']]);
                Z([3, 'index']);
                Z([3, 'gk']);
                Z([
                    a,
                    [3, 'transform: scale('],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'currentIndex']],
                            [[7], [3, 'index']]
                        ],
                        [1, 1],
                        [
                            [2, '-'],
                            [1, 1],
                            [[7], [3, 'depth']]
                        ]
                    ],
                    [3, ')']
                ]);
                Z([3, 'sb']);
                Z([3, 'width: 520rpx; border-radius: 8rpx;']);
                Z([3, 'widthFix']);
                Z([[6], [[7], [3, 'item']], [3, 'url']]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isModify']],
                    [
                        [2, '==='],
                        [[7], [3, 'currentIndex']],
                        [[7], [3, 'index']]
                    ]
                ]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'item']], [3, 'name']],
                    [[6], [[7], [3, 'POSTER_TYPE']], [3, 'ONLY_QRCODE']]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'shareImages']], [3, 'length']],
                    [1, 1]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isModify']]
                ]);
                Z([3, 'saveImage']);
                Z([3, 'btn']);
                Z([3, '9226405']);
                Z([3, 'sc']);
                Z([3, 'btn b-']);
                Z([3, '9226751']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_54 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_54 = true;
        var x = ['./packageToB/pages/createStickerPoster/createStickerPoster.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_54_1();
            var t73B = _n('r');
            _rz(z, t73B, 'style', 0, e, s, gg);
            var o03B = _n('el');
            o03B.attr['usePlace'] = true;
            var xA4B = _v();
            _(o03B, xA4B);
            if (_oz(z, 1, e, s, gg)) {
                xA4B.wxVkey = 1;
                var oB4B = _mz(z, 'g', ['catch:tap', 2, 'externalClass', 1, 'src', 2], [], e, s, gg);
                _(xA4B, oB4B);
            }
            xA4B.wxXCkey = 1;
            xA4B.wxXCkey = 3;
            _(t73B, o03B);
            var e83B = _v();
            _(t73B, e83B);
            if (_oz(z, 5, e, s, gg)) {
                e83B.wxVkey = 1;
                var fC4B = _n('v');
                var cD4B = _mz(z, 'cr', ['anti', -1, 'noProcessUrl', -1, 'addTitle', 6, 'bind:onImgChange', 1, 'data', 2, 'itemHeight', 3, 'itemWidth', 4], [], e, s, gg);
                _(fC4B, cD4B);
                var hE4B = _mz(z, 'e', ['useNew', -1, 'log', 11], [], e, s, gg);
                var oF4B = _mz(z, 'hw', ['bind:confirm', 12, 'okText', 1], [], e, s, gg);
                _(hE4B, oF4B);
                _(fC4B, hE4B);
                _(e83B, fC4B);
            }
            var b93B = _v();
            _(t73B, b93B);
            if (_oz(z, 14, e, s, gg)) {
                b93B.wxVkey = 1;
                var cG4B = _mz(z, 'c', ['bind:close', 15, 'showClose', 1], [], e, s, gg);
                var oH4B = _n('v');
                _rz(z, oH4B, 'class', 17, e, s, gg);
                var tK4B = _mz(z, 'swiper', ['bindanimationfinish', 18, 'current', 1, 'duration', 2, 'nextMargin', 3, 'previousMargin', 4, 'style', 5], [], e, s, gg);
                var eL4B = _v();
                _(tK4B, eL4B);
                var bM4B = function (xO4B, oN4B, oP4B, gg) {
                    var cR4B = _mz(z, 'v', ['class', 26, 'style', 1], [], xO4B, oN4B, gg);
                    var oT4B = _mz(z, 'g', ['showImgLoading', -1, 'bind:imgLoadFinish', 28, 'externalStyle', 1, 'mode', 2, 'src', 3], [], xO4B, oN4B, gg);
                    _(cR4B, oT4B);
                    var hS4B = _v();
                    _(cR4B, hS4B);
                    if (_oz(z, 32, xO4B, oN4B, gg)) {
                        hS4B.wxVkey = 1;
                        var cU4B = _v();
                        _(hS4B, cU4B);
                        if (_oz(z, 33, xO4B, oN4B, gg)) {
                            cU4B.wxVkey = 1;
                        }
                        cU4B.wxXCkey = 1;
                    }
                    hS4B.wxXCkey = 1;
                    _(oP4B, cR4B);
                    return oP4B;
                };
                eL4B.wxXCkey = 4;
                _2z(z, 24, bM4B, e, s, gg, eL4B, 'item', 'index', 'index');
                _(oH4B, tK4B);
                var lI4B = _v();
                _(oH4B, lI4B);
                if (_oz(z, 34, e, s, gg)) {
                    lI4B.wxVkey = 1;
                }
                var aJ4B = _v();
                _(oH4B, aJ4B);
                if (_oz(z, 35, e, s, gg)) {
                    aJ4B.wxVkey = 1;
                    var oV4B = _mz(z, 'v', ['catch:tap', 36, 'class', 1], [], e, s, gg);
                    var lW4B = _mz(z, 'e', ['useNew', -1, 'log', 38], [], e, s, gg);
                    _(oV4B, lW4B);
                    _(aJ4B, oV4B);
                    var aX4B = _mz(z, 'v', ['catch:tap', 39, 'class', 1], [], e, s, gg);
                    var tY4B = _mz(z, 'e', ['useNew', -1, 'log', 41], [], e, s, gg);
                    _(aX4B, tY4B);
                    _(aJ4B, aX4B);
                }
                lI4B.wxXCkey = 1;
                aJ4B.wxXCkey = 1;
                aJ4B.wxXCkey = 3;
                _(cG4B, oH4B);
                _(b93B, cG4B);
            }
            e83B.wxXCkey = 1;
            e83B.wxXCkey = 3;
            b93B.wxXCkey = 1;
            b93B.wxXCkey = 3;
            _(r, t73B);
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
                g = '$gwx7_XC_54';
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
    $gwx7_XC_54();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/createStickerPoster/createStickerPoster.wxml'] = [$gwx7_XC_54, './packageToB/pages/createStickerPoster/createStickerPoster.wxml'];
} else {
    __wxAppCode__['packageToB/pages/createStickerPoster/createStickerPoster.wxml'] = $gwx7_XC_54('./packageToB/pages/createStickerPoster/createStickerPoster.wxml');
}
__wxRoute = 'packageToB/pages/createStickerPoster/createStickerPoster';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/createStickerPoster/createStickerPoster.js';
define(
    'packageToB/pages/createStickerPoster/createStickerPoster.js',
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

        var e = require('../../../c');
        var t = require('../../c');
        (0, e.f_)({
            pageProperties: t.ai,
            behaviors: [e.s],
            initProperties: {
                lastUrl: ''
            },
            data: {
                depth: 0.15,
                urrentIndex: 0,
                showPosterDialog: false,
                isModify: false,
                posterTitle: '',
                posterDesc: '',
                wxCodeImg: {
                    url: ''
                },
                activityTitle: '',
                activityNo: '',
                POSTER_TYPE: {
                    ACT_PIC: 'leader_sticker_activity_pic',
                    ACT_QRCODE: 'leader_sticker_activity_qrcode',
                    ONLY_QRCODE: 'leader_sticker_personal_qrcode'
                },
                shareImages: [],
                currentIndex: 0,
                showPageData: false
            },
            methods: {
                onSign() {
                    this.UW();
                },
                UW() {
                    var { is_from_intr: t } = this.$query;
                    this.$baseRequest({
                        url: '/api/ktt_gateway/user/biz/wx_qr_code/query',
                        $c: true
                    })
                        .then((a) => {
                            var {
                                result: { qrCodeUrl: s }
                            } = a;
                            if (s || t) {
                                this.lastUrl = s;
                                this.s({
                                    wxCodeImg: {
                                        url: s
                                    },
                                    showPageData: true
                                });
                            } else {
                                (0, e.je)({
                                    pageName: 'ktt_sticker_poster_intr'
                                });
                            }
                        })
                        .catch(() => {
                            this.s({
                                showPageData: true
                            });
                        });
                },
                UX(t) {
                    var { current: a } = (0, e.g)(t);
                    this.s({
                        currentIndex: a
                    });
                },
                handleModify() {
                    this.s({
                        isModify: true
                    });
                },
                handleSave: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(that.UY(), function (e) {
                        if (e) {
                            that.$showToast({
                                title: '保存成功'
                            });
                        }
                    });
                }),
                handleImgChange(t) {
                    var { url: a } = (0, e.g)(t);
                    this.s({
                        wxCodeImg: {
                            url: a
                        }
                    });
                },
                handleSelectActivity() {
                    var { activityNo: t } = this;
                    this.$eventChannel.cancel(263);
                    this.$eventChannel.emitPromise(263, {
                        activityNoList: t ? [t] : [],
                        canCancel: true
                    });
                    this.$eventChannel.cancel(264);
                    this.$eventChannel.once(264, (e) => {
                        var t;
                        var a;
                        var { activityList: s = [] } = e;
                        this.s({
                            activityTitle: (null === (t = s[0]) || void 0 === t ? void 0 : t.activityTitle) || '',
                            activityNo: (null === (a = s[0]) || void 0 === a ? void 0 : a.activityNo) || '',
                            posterTitle: '',
                            posterDesc: ''
                        });
                    });
                    (0, e.O)({
                        url: e.L.crmSelectActivity
                    });
                },
                handleConfirm: (0, e._)(function () {
                    var that = this;
                    that.$click({
                        page_el_sn: 9226404
                    });
                    var {
                        wxCodeImg: { url: a }
                    } = that;
                    if (a) {
                        return (0, e.D)(function () {
                            if (that.lastUrl !== a) {
                                return (0, e.f)(
                                    that
                                        .$baseRequest({
                                            url: '/api/ktt_gateway/user/biz/wx_qr_code/save',
                                            $c: true,
                                            data: {
                                                qr_code_url: a
                                            }
                                        })
                                        .catch(e.e),
                                    function (e) {
                                        if (null == e ? void 0 : e.success) {
                                            that.lastUrl = a;
                                            that.UY();
                                        }
                                    }
                                );
                            }
                            that.UY();
                        });
                    }
                    that.$showToast({
                        title: '请上传微信二维码'
                    });
                }),
                UY: (0, e._)(function () {
                    var that = this;
                    var { activityNo: a, posterTitle: s, posterDesc: i } = that;
                    return (0, e.f)(
                        that
                            .$generalShareTicket(
                                {
                                    noSignRetry: true,
                                    data: {
                                        shareType: e.ef.TIMELINE,
                                        shareScene: 112,
                                        collectionActivityNo: a,
                                        customTitle: s,
                                        customContent: i
                                    }
                                },
                                false
                            )
                            .catch((e) => {
                                var { errorMsg: a } = e;
                                that.$showToast({
                                    title: a || '贴纸生成失败'
                                });
                            }),
                        function (a) {
                            var { result: s = {} } = a || {};
                            var { imageData: i, shareImages: r } = s || {};
                            if (r) {
                                var { customContent: o = '', customTitle: c = '' } = i || {};
                                that.s({
                                    shareImages: r,
                                    showPosterDialog: true,
                                    isModify: false,
                                    posterTitle: (0, e.dX)(c),
                                    posterDesc: (0, e.dX)(o)
                                });
                                return true;
                            }
                        }
                    );
                }),
                handleClose() {
                    this.s({
                        showPosterDialog: false
                    });
                },
                saveImage() {
                    this.$click({
                        page_el_sn: 9226405
                    });
                    var { currentIndex: t, shareImages: a } = this;
                    var { url: s } = a[t] || {};
                    (0, e.Q)(s, {
                        successToast: '图片保存成功，可以去朋友圈分享啦'
                    })
                        .then(() => {
                            this.s({
                                generateFail: false,
                                showShareImage: false
                            });
                            this.handleClose();
                        })
                        .catch(e.e);
                },
                sc() {
                    this.$click({
                        page_el_sn: 9226751
                    });
                    var { SDKVersion: t } = (0, e.b4)();
                    if ((0, e.aK)(t, '2.14.3') >= 0) {
                        var { currentIndex: a, shareImages: s } = this;
                        var { url: i } = s[a] || {};
                        if (i) {
                            i.startsWith('https://')
                                ? (0, e.eF)(i)
                                      .then((t) => {
                                          e.w
                                              .showShareImageMenu({
                                                  path: t.tempFilePath,
                                                  style: 'v2'
                                              })
                                              .catch(e.e)
                                              .finally(() => {
                                                  this.handleClose();
                                              });
                                      })
                                      .catch(e.e)
                                : e.w
                                      .showShareImageMenu({
                                          path: i,
                                          style: 'v2'
                                      })
                                      .catch(e.e)
                                      .finally(() => {
                                          this.handleClose();
                                      });
                        }
                    } else {
                        this.$showToast({
                            title: '请升级微信版本'
                        });
                    }
                },
                UZ() {
                    (0, e.T)({
                        pageName: 'ktt_sticker_poster_intr',
                        params: {
                            is_from_create: 1
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/createStickerPoster/createStickerPoster.js'
    }
);
require('./packageToB/pages/createStickerPoster/createStickerPoster.js');
