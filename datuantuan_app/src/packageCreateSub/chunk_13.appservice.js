$gwx11_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_5 || [];
        function gz$gwx11_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '详情']);
                Z([[7], [3, 'momentsResourceList']]);
                Z([[7], [3, 'isSelf']]);
                Z([3, 'handleNavToXc']);
                Z([3, '前往买买相册小程序编辑']);
                Z([3, 'cancel']);
                Z([3, 'handleCancel']);
                Z([3, 'handleConfirm']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hasTrans']],
                    [1, 'b'],
                    [1, '']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hasTrans']],
                    [1, '已经转存'],
                    [1, '转存相册']
                ]);
                Z([3, '保存图文']);
                Z([3, 'cancel-confirm']);
                Z([[7], [3, 'showMediaPreviewer']]);
                Z([3, 'handleClosePreviewer']);
                Z([[7], [3, 'previewIndex']]);
                Z([[7], [3, 'momentsImgaes']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_5 = true;
        var x = ['./packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxml', 'a.wxml', '../../b/a/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_5_1();
            var eDD = _n('r');
            _rz(z, eDD, 'style', 0, e, s, gg);
            var bED = e_[x[0]].j;
            var oHD = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eDD, oHD);
            var oFD = _v();
            _(eDD, oFD);
            if (_oz(z, 2, e, s, gg)) {
                oFD.wxVkey = 1;
                var fID = _v();
                _(oFD, fID);
                if (_oz(z, 3, e, s, gg)) {
                    fID.wxVkey = 1;
                    var cJD = _mz(z, 'hw', ['bind:cancel', 4, 'cancelText', 1, 'type', 2], [], e, s, gg);
                    var hKD = e_[x[0]].j;
                    _ic(x[1], e_, x[0], e, s, cJD, gg);
                    hKD.pop();
                    _(fID, cJD);
                } else {
                    fID.wxVkey = 2;
                    var oLD = _mz(z, 'hw', ['bind:cancel', 7, 'bind:confirm', 1, 'cancelClass', 2, 'cancelText', 3, 'okText', 4, 'type', 5], [], e, s, gg);
                    var cMD = e_[x[0]].j;
                    _ic(x[1], e_, x[0], e, s, oLD, gg);
                    cMD.pop();
                    _(fID, oLD);
                }
                fID.wxXCkey = 1;
                fID.wxXCkey = 3;
                fID.wxXCkey = 3;
            }
            var xGD = _v();
            _(eDD, xGD);
            if (_oz(z, 13, e, s, gg)) {
                xGD.wxVkey = 1;
                var oND = _mz(z, 'm8', ['enableWXPreview', -1, 'bindclose', 14, 'current', 1, 'sources', 2], [], e, s, gg);
                _(xGD, oND);
            }
            _ic(x[2], e_, x[0], e, s, eDD, gg);
            oFD.wxXCkey = 1;
            oFD.wxXCkey = 3;
            xGD.wxXCkey = 1;
            xGD.wxXCkey = 3;
            bED.pop();
            _(r, eDD);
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
                g = '$gwx11_XC_5';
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
    $gwx11_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxml'] = [$gwx11_XC_5, './packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxml'];
} else {
    __wxAppCode__['packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxml'] = $gwx11_XC_5('./packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxml');
}
__wxRoute = 'packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.js';
define(
    'packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.js',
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
        var s = require('../../$/a5');
        var a = require('../../c');
        var i = require('../../$/ld');
        var n = {
            0: '销售价',
            1: '拿货价',
            2: '批发价',
            3: '打包价',
            4: '代发价'
        };
        var r = {
            0: 'image',
            1: 'video'
        };
        var o = {
            imgEle: '5539902',
            btnEle: '5539905'
        };
        (0, s.p)({
            mixins: [t.gl, a.e, a.h],
            pageProperties: a.i,
            data: {
                nickName: '',
                avatar: '',
                publishTime: '',
                momentsImgaes: [],
                momentsResourceList: [],
                momentsContent: '',
                priceInYuan: '',
                priceDesc: '',
                previewIndex: 0,
                showMediaPreviewer: false,
                trackingData: o,
                isSelf: false,
                hasTrans: false
            },
            onLoad() {
                var { moments_id: e } = this.$query;
                this.momentsId = e;
                this.queryMomentsDetail();
            },
            queryMomentsDetail: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, a.q),
                                {},
                                {
                                    data: {
                                        moments_id: that.momentsId
                                    }
                                }
                            )
                        )
                        .catch(t.e),
                    function (e) {
                        var { result: a = {} } = e || {};
                        if (a && a.momentsInfoVo) {
                            var { momentsInfoVo: i = {}, userInfoVo: o = {} } = a;
                            var { publishAt: m, isOwner: c, hasTrans: h, momentsDesc: l = {}, momentsResourceList: d = [], momentsGoodsInfo: u = {} } = i;
                            var { nickName: p, avatar: v } = o;
                            var g = d.map((e) => {
                                var { url: t, type: s, coverUrl: a } = e;
                                return {
                                    url: t,
                                    type: r[s],
                                    poster: a || ''
                                };
                            });
                            var { maxPrice: w, minPrice: f, priceType: I } = u;
                            var _ = t.N.price(f, 100);
                            var D = t.N.price(w, 100);
                            that.setData({
                                nickName: p,
                                avatar: v,
                                isSelf: c,
                                publishTime: t.N.time(m / 1000, 'YYYY.MM.dd'),
                                momentsImgaes: g,
                                momentsResourceList: d,
                                momentsContent: l.content || '',
                                minPrice: f,
                                hasTrans: h,
                                priceInYuan: f === w ? _ : _ + '-' + D,
                                priceDesc: n[I] || ''
                            });
                        }
                    }
                );
            }),
            handlePreview(e) {
                this.$click({
                    page_el_sn: o.imgEle
                });
                var { index: s } = (0, t.g)(e);
                this.setData({
                    previewIndex: s,
                    showMediaPreviewer: true
                });
            },
            handleClosePreviewer() {
                this.setData({
                    showMediaPreviewer: false
                });
            },
            handleNavToXc() {
                var e = this.$getCurrentProxyUserNo();
                this.$click({
                    page_el_sn: o.btnEle
                });
                e
                    ? this.setData({
                          showAdminIntroPopup: true
                      })
                    : (this.$addNextShowCallback(() => {
                          this.queryMomentsDetail();
                      }),
                      (0, i.b)({
                          url: 'packageCreate/pages/goodsEdit/goodsEdit',
                          params: {
                              moments_id: this.momentsId,
                              is_from_ktt: 1
                          }
                      }));
            },
            handleConfirm: (0, t._)(function () {
                var that = this;
                that.$click({
                    page_el_sn: '5605580'
                });
                (0, t.P)({
                    data: that.momentsContent
                });
                return (0, t.f)(that.handleMomentDownload(that.momentsResourceList).catch(t.e), function (t) {
                    if (t) {
                        that.$showToast({
                            title: '文案已复制，图片已保存'
                        });
                    }
                });
            }),
            handleCancel() {
                this.hasTrans ||
                    (this.$click({
                        page_el_sn: '5605579'
                    }),
                    this.handleMomentTrans(this.momentsId).then((e) => {
                        if (e) {
                            t.J.triggerOnce(37);
                            this.setData({
                                hasTrans: true
                            });
                        }
                    }));
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.js'
    }
);
require('./packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.js');
