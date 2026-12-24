$gwx16_XC_11 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_11 || [];
        function gz$gwx16_XC_11_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '店铺公告']);
                Z([3, 'ffw']);
                Z([3, 'wx/c768']);
                Z([3, 'ffx']);
                Z([[7], [3, 'list']]);
                Z([3, 'index']);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([3, 'closeDialog']);
                Z([3, 'O4']);
                Z([[7], [3, 'customShareDialogConfigObj']]);
                Z([3, 'showCustomShareDialog']);
                Z([[7], [3, 'showCustomShareDialog']]);
                Z([3, 'O5']);
                Z(z[8]);
                Z([3, 'O6']);
                Z([[7], [3, 'mallEntranceDialogConfigObj']]);
                Z([3, 'showMallEntranceDialog']);
                Z([[7], [3, 'showMallEntranceDialog']]);
                Z([[7], [3, 'showCanvas']]);
                Z([3, 'generatePoster']);
                Z([3, 'generatePosterFail']);
                Z([[7], [3, 'imageData']]);
                Z([3, 'saveImage']);
                Z([[7], [3, 'shareImage']]);
                Z([[7], [3, 'showShareImage']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_11 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_11 = true;
        var x = ['./packageMallToB/pages/mallLanding/mallLanding.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_11_1();
            var fSH = _n('r');
            _rz(z, fSH, 'style', 0, e, s, gg);
            var hUH = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fSH, hUH);
            var oVH = _n('v');
            _rz(z, oVH, 'class', 2, e, s, gg);
            var cWH = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(oVH, cWH);
            var oXH = _v();
            _(oVH, oXH);
            var lYH = function (t1H, aZH, e2H, gg) {
                var o4H = _v();
                _(e2H, o4H);
                if (_oz(z, 7, t1H, aZH, gg)) {
                    o4H.wxVkey = 1;
                }
                o4H.wxXCkey = 1;
                return e2H;
            };
            oXH.wxXCkey = 2;
            _2z(z, 5, lYH, e, s, gg, oXH, 'item', 'index', 'index');
            _(fSH, oVH);
            var x5H = _mz(z, 'px', ['bindclose', 8, 'bindconfirm', 1, 'config', 2, 'data-key', 3, 'show', 4], [], e, s, gg);
            _(fSH, x5H);
            var o6H = _mz(z, 'px', ['bindcancel', 13, 'bindclose', 1, 'bindconfirm', 2, 'config', 3, 'data-key', 4, 'show', 5], [], e, s, gg);
            _(fSH, o6H);
            var cTH = _v();
            _(fSH, cTH);
            if (_oz(z, 19, e, s, gg)) {
                cTH.wxVkey = 1;
                var f7H = _mz(z, 'dg', ['bind:generatePoster', 20, 'bind:generatePosterFail', 1, 'imageData', 2], [], e, s, gg);
                _(cTH, f7H);
            }
            var c8H = _mz(z, 'h', ['bind:save', 23, 'shareImage', 1, 'show', 2], [], e, s, gg);
            _(fSH, c8H);
            cTH.wxXCkey = 1;
            cTH.wxXCkey = 3;
            _(r, fSH);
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
                g = '$gwx16_XC_11';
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
    $gwx16_XC_11();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallLanding/mallLanding.wxml'] = [$gwx16_XC_11, './packageMallToB/pages/mallLanding/mallLanding.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallLanding/mallLanding.wxml'] = $gwx16_XC_11('./packageMallToB/pages/mallLanding/mallLanding.wxml');
}
__wxRoute = 'packageMallToB/pages/mallLanding/mallLanding';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/pages/mallLanding/mallLanding.js';
define(
    'packageMallToB/pages/mallLanding/mallLanding.js',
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
        var a = require('../../../@babel/runtime/a');
        var t = require('../../../c');
        var i = require('../../c');
        var r = require('../../$/gk');
        (0, t.f_)({
            pageProperties: i.e,
            data: {
                list: [
                    {
                        onlineDate: '1月28日',
                        title: '幸运大转盘',
                        description: '抽奖送0元奖品，与用户轻松互动'
                    },
                    {
                        onlineDate: '1月5日',
                        title: '店铺满减活动',
                        description: '满减活动在主页展示，吸引用户凑单'
                    },
                    {
                        onlineDate: '12月12日',
                        title: '店铺秒杀',
                        description: '低价吸引客源，快速获得高销量'
                    },
                    {
                        onlineDate: '12月11日',
                        title: '团详增加店铺入口',
                        description: '开放团详入口，获得更多店铺流量'
                    },
                    {
                        onlineDate: '12月09日',
                        title: '自定义分享图文',
                        description: '个性化定制分享内容，利于宣传店铺'
                    },
                    {
                        onlineDate: '12月03日',
                        title: '店铺朋友圈分享',
                        description: '高效便捷分享，快速获客',
                        btnText: '去分享'
                    }
                ],
                customShareDialogConfigObj: {
                    title: '可自定义分享文案和图片',
                    subTitle: '定制分享卡片，更容易吸引用户进入和购买',
                    imgUrl: (0, t.u)('wx/a94f'),
                    cancelText: '不了，已设置',
                    confirmText: '好的，去设置'
                },
                mallEntranceDialogConfigObj: {
                    title: '店铺超5个商品在团详展示入口',
                    subTitle: '增加店铺入口，更容易吸引客源',
                    imgUrl: (0, t.u)('wx/8d2e'),
                    cancelText: '去添加商品',
                    confirmText: '去设置入口'
                },
                showCustomShareDialog: false,
                showMallEntranceDialog: false,
                showShareImage: false,
                showCanvas: false,
                shareImage: '',
                imageData: {},
                requestParams: {},
                generateFail: false
            },
            methods: {
                handleClick(e) {
                    var { idx: a } = (0, t.g)(e);
                    var { list: i = [] } = this;
                    switch (i[a].title) {
                        case '幸运大转盘':
                            (0, t.eC)({
                                path: r.h.prizeWheelLanding
                            });
                            break;
                        case '店铺满减活动':
                            (0, t.eC)({
                                path: r.h.mallDiscountLanding
                            });
                            break;
                        case '店铺秒杀':
                            (0, t.eC)({
                                path: r.h.mallSpikeLanding
                            });
                            break;
                        case '团详增加店铺入口':
                            this.showDialog('showMallEntranceDialog');
                            break;
                        case '自定义分享图文':
                            this.showDialog('showCustomShareDialog');
                            break;
                        case '店铺朋友圈分享':
                            this.createPoster();
                    }
                },
                O4(e) {
                    this.closeDialog(e);
                    this.O0(t.L.mallShare);
                },
                O5(e) {
                    this.closeDialog(e);
                    this.O0(t.L.mallGoods);
                },
                O6(e) {
                    this.closeDialog(e);
                    this.O0(t.L.setActivityMallEntrance);
                },
                showDialog(e) {
                    this.s(a({}, e, true));
                },
                closeDialog(e) {
                    var { key: i } = (0, t.g)(e);
                    this.s(a({}, i, false));
                },
                O0(e) {
                    (0, t.O)({
                        url: e,
                        params: {
                            collection_activity_no: this.$query.collection_activity_no
                        }
                    });
                },
                createPoster: (0, t._)(function () {
                    var that = this;
                    var i = that.$query.collection_activity_no;
                    that.$showLoading({
                        title: '图片生成中...'
                    });
                    that.s({
                        shareImage: ''
                    });
                    var r = {
                        collectionActivityNo: i,
                        shareScene: 31,
                        shareType: t.ef.TIMELINE,
                        transparentParams: {
                            collection_activity_no: i
                        }
                    };
                    return (0, t.f)(
                        that
                            .$generalSharePoster({
                                data: e(
                                    {
                                        dataOnly: 0
                                    },
                                    r
                                )
                            })
                            .catch(t.e),
                        function (e) {
                            that.$hideLoading();
                            if (e && e.result) {
                                var { imageData: t, imageUrl: i } = e.result;
                                that.s({
                                    showShareImage: true,
                                    showCanvas: true,
                                    imageData: t || {},
                                    requestParams: r,
                                    shareImage: {
                                        url: i,
                                        width: 630,
                                        height: 1054
                                    }
                                });
                            }
                        }
                    );
                }),
                saveImage() {
                    var { shareImage: e } = this;
                    if ('string' != typeof e) {
                        (0, t.Q)(e.url, {
                            successToast: '图片保存成功，可以去朋友圈分享啦'
                        })
                            .then(() => {
                                this.s({
                                    generateFail: false,
                                    showShareImage: false
                                });
                            })
                            .catch((a) => {
                                this.$errorV2({
                                    name: '保存海报到相册失败: 店铺落地页',
                                    data: {
                                        imageUrl: e.url,
                                        errMsg: a
                                    },
                                    errorCode: 17723201
                                });
                            });
                    }
                },
                generatePoster(e) {
                    this.s({
                        shareImage: e.detail,
                        showCanvas: false
                    });
                },
                generatePosterFail: (0, t._)(function () {
                    var that = this;
                    var { requestParams: i } = that;
                    return (0, t.f)(
                        that
                            .$generalSharePoster({
                                data: e(
                                    {
                                        dataOnly: 0
                                    },
                                    i
                                )
                            })
                            .catch(t.e),
                        function (e) {
                            if (e && e.result) {
                                var { imageUrl: t } = e.result;
                                that.s({
                                    showCanvas: false,
                                    showShareImage: true,
                                    generateFail: true,
                                    requestParams: {},
                                    shareImage: {
                                        url: t,
                                        width: 630,
                                        height: 1054
                                    }
                                });
                            } else {
                                that.$hideLoading();
                            }
                        }
                    );
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageMallToB/pages/mallLanding/mallLanding.js'
    }
);
require('./packageMallToB/pages/mallLanding/mallLanding.js');
