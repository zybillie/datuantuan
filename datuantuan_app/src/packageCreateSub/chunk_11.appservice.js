$gwx11_XC_3 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_3 || [];
        function gz$gwx11_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '添加素材']);
                Z([3, 'bk6']);
                Z([[6], [[7], [3, 'describes']], [3, 'length']]);
                Z([[7], [3, 'showExpend']]);
                Z([[6], [[7], [3, 'medias']], [3, 'length']]);
                Z([[7], [3, 'medias']]);
                Z([3, 'content']);
                Z([3, 'handlePreview']);
                Z([3, 'd-']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'DEFAULT_GOODS_IMGS']]);
                Z([3, 'width:100%;height:100%;']);
                Z([3, 'aspectFit']);
                Z([3, '246']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'poster']],
                    [[6], [[7], [3, 'item']], [3, 'url']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'isVideo']]);
                Z([[7], [3, 'showMediaPreviewer']]);
                Z([3, 'setDataBooleanChange']);
                Z([[7], [3, 'previewIndex']]);
                Z([3, 'showMediaPreviewer']);
                Z([[7], [3, 'previewMedias']]);
                Z([[7], [3, 'showSuccessPopup']]);
                Z([3, 'handleCloseSuccessPopup']);
                Z([3, 'inner']);
                Z([3, '5896547']);
                Z([[7], [3, 'showGuidePopup']]);
                Z([3, 'handleCloseUserGuidePopup']);
                Z(z[24]);
                Z(z[25]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'describes']], [3, 'length']],
                    [[6], [[7], [3, 'medias']], [3, 'length']]
                ]);
                Z([3, 'handleConfirm']);
                Z([3, 'handleCancel']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '!'],
                                [[7], [3, 'describeCount']]
                            ],
                            [
                                [2, '!'],
                                [[7], [3, 'imgCount']]
                            ]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'videoCount']]
                        ]
                    ],
                    [1, 'efu'],
                    [1, '']
                ]);
                Z([3, '编辑后添加']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'imgCount']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'videoCount']]
                        ]
                    ],
                    [1, 'efu'],
                    [1, '']
                ]);
                Z([3, '直接添加']);
                Z([3, 'cancel-confirm']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_3 = true;
        var x = ['./packageCreateSub/pages/addActivityFeaturedMaterial/addActivityFeaturedMaterial.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_3_1();
            var xAC = _n('r');
            _rz(z, xAC, 'style', 0, e, s, gg);
            var oFC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xAC, oFC);
            var cGC = _n('v');
            _rz(z, cGC, 'class', 2, e, s, gg);
            var oHC = _v();
            _(cGC, oHC);
            if (_oz(z, 3, e, s, gg)) {
                oHC.wxVkey = 1;
                var aJC = _v();
                _(oHC, aJC);
                if (_oz(z, 4, e, s, gg)) {
                    aJC.wxVkey = 1;
                }
                aJC.wxXCkey = 1;
            }
            var lIC = _v();
            _(cGC, lIC);
            if (_oz(z, 5, e, s, gg)) {
                lIC.wxVkey = 1;
                var tKC = _v();
                _(lIC, tKC);
                var eLC = function (oNC, bMC, xOC, gg) {
                    var fQC = _mz(z, 'v', ['bindtap', 8, 'class', 1, 'data-index', 2], [], oNC, bMC, gg);
                    var hSC = _mz(z, 'g', ['lazyLoad', -1, 'errorSrc', 11, 'externalStyle', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], oNC, bMC, gg);
                    _(fQC, hSC);
                    var cRC = _v();
                    _(fQC, cRC);
                    if (_oz(z, 16, oNC, bMC, gg)) {
                        cRC.wxVkey = 1;
                    }
                    cRC.wxXCkey = 1;
                    _(xOC, fQC);
                    return xOC;
                };
                tKC.wxXCkey = 4;
                _2z(z, 6, eLC, e, s, gg, tKC, 'item', 'index', 'content');
            }
            oHC.wxXCkey = 1;
            lIC.wxXCkey = 1;
            lIC.wxXCkey = 3;
            _(xAC, cGC);
            var oBC = _v();
            _(xAC, oBC);
            if (_oz(z, 17, e, s, gg)) {
                oBC.wxVkey = 1;
                var oTC = _mz(z, 'm8', ['enableWXPreview', -1, 'bindclose', 18, 'current', 1, 'data-path', 2, 'sources', 3], [], e, s, gg);
                _(oBC, oTC);
            }
            var fCC = _v();
            _(xAC, fCC);
            if (_oz(z, 22, e, s, gg)) {
                fCC.wxVkey = 1;
                var cUC = _mz(z, 'c', ['bind:close', 23, 'closeType', 1], [], e, s, gg);
                var oVC = _mz(z, 'e', ['useNew', -1, 'log', 25], [], e, s, gg);
                _(cUC, oVC);
                _(fCC, cUC);
            }
            var cDC = _v();
            _(xAC, cDC);
            if (_oz(z, 26, e, s, gg)) {
                cDC.wxVkey = 1;
                var lWC = _mz(z, 'c', ['bind:close', 27, 'closeType', 1], [], e, s, gg);
                var aXC = _mz(z, 'e', ['useNew', -1, 'log', 29], [], e, s, gg);
                _(lWC, aXC);
                _(cDC, lWC);
            }
            var hEC = _v();
            _(xAC, hEC);
            if (_oz(z, 30, e, s, gg)) {
                hEC.wxVkey = 1;
                var tYC = _mz(z, 'hw', ['bindcancel', 31, 'bindconfirm', 1, 'cancelClass', 2, 'cancelText', 3, 'confirmClass', 4, 'okText', 5, 'type', 6], [], e, s, gg);
                _(hEC, tYC);
            }
            var eZC = _n('an');
            _rz(z, eZC, 'id', 38, e, s, gg);
            _(xAC, eZC);
            oBC.wxXCkey = 1;
            oBC.wxXCkey = 3;
            fCC.wxXCkey = 1;
            fCC.wxXCkey = 3;
            cDC.wxXCkey = 1;
            cDC.wxXCkey = 3;
            hEC.wxXCkey = 1;
            hEC.wxXCkey = 3;
            _(r, xAC);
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
                g = '$gwx11_XC_3';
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
    $gwx11_XC_3();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/pages/addActivityFeaturedMaterial/addActivityFeaturedMaterial.wxml'] = [
        $gwx11_XC_3,
        './packageCreateSub/pages/addActivityFeaturedMaterial/addActivityFeaturedMaterial.wxml'
    ];
} else {
    __wxAppCode__['packageCreateSub/pages/addActivityFeaturedMaterial/addActivityFeaturedMaterial.wxml'] = $gwx11_XC_3(
        './packageCreateSub/pages/addActivityFeaturedMaterial/addActivityFeaturedMaterial.wxml'
    );
}
__wxRoute = 'packageCreateSub/pages/addActivityFeaturedMaterial/addActivityFeaturedMaterial';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/pages/addActivityFeaturedMaterial/addActivityFeaturedMaterial.js';
define(
    'packageCreateSub/pages/addActivityFeaturedMaterial/addActivityFeaturedMaterial.js',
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
        var t = require('../../../@babel/runtime/a');
        var i = require('../../../@babel/runtime/y');
        var s = require('../../../c');
        var a = require('../../$/e3');
        var o = require('../../$/a5');
        var n = require('../../c');
        var r = require('../../$/gk');
        var c = ['momentsId'];
        var d = ['momentsId'];
        (0, o.p)({
            mixins: [s.hh, s.gl, n.c],
            pageProperties: n.A,
            data: {
                activityNo: null,
                chooseListLength: 0,
                isFilterChoose: false,
                describes: [],
                medias: [],
                DEFAULT_GOODS_IMGS: s.ar,
                videoCount: 0,
                describeCount: 0,
                imgCount: 0,
                showExpend: false,
                showSuccessPopup: false,
                showGuidePopup: false
            },
            listControl: null,
            onLoad() {
                var { collection_activity_no: e } = this.$query;
                this.setData({
                    activityNo: e
                });
                this.$showLoading();
                this.$baseRequest({
                    url: '/api/ktt_group/activity_query/image_text',
                    $c: true,
                    data: {
                        activity_no: e
                    }
                })
                    .then((e) => {
                        var { result: t } = e || {};
                        if (t) {
                            var { imageTextVos: i, title: o } = t;
                            var {
                                describes: n,
                                videos: r,
                                images: c
                            } = i.reduce(
                                (e, t) => {
                                    var { describes: i, videos: s, images: o } = e;
                                    if (a.M.POSTER === t.type) {
                                        o.push({
                                            url: t.content
                                        });
                                    } else {
                                        a.M.THUMBNAIL === t.type
                                            ? (o = o.concat(
                                                  ((null == t ? void 0 : t.contentList) || []).map((e) => ({
                                                      url: e
                                                  }))
                                              ))
                                            : a.M.DESCRIBE === t.type
                                            ? i.push({
                                                  content: t.content
                                              })
                                            : a.M.VIDEO === t.type &&
                                              s.push({
                                                  poster: t.cover,
                                                  url: t.content,
                                                  isVideo: true,
                                                  type: 'video'
                                              });
                                    }
                                    return {
                                        describes: i,
                                        images: o,
                                        videos: s
                                    };
                                },
                                {
                                    describes: [
                                        {
                                            content: o
                                        }
                                    ],
                                    images: [],
                                    videos: []
                                }
                            );
                            this.setData(
                                {
                                    loading: false,
                                    describes: n,
                                    medias: [...r, ...c]
                                },
                                () => {
                                    var e = uni.createSelectorQuery().in(this);
                                    if (e) {
                                        e.select('.describe-list').boundingClientRect();
                                        e.exec((e) => {
                                            var t = (0, s.k)(e || {}, '0.height');
                                            if (t && t > (0, s.I)(508) - 10) {
                                                this.setData({
                                                    showExpend: true
                                                });
                                            }
                                        });
                                    }
                                }
                            );
                        }
                    })
                    .catch(s.e);
                this.$hideLoading();
            },
            staticData: {
                describeChooseList: []
            },
            handleAddByAlbum() {
                this.$currentPage.$eventChannel.emitPromise(40, {
                    isLibraryStyle: true
                });
                var { init_with_none_material: e } = this.$query;
                (0, s.O)({
                    url: s.L.xcTimelineMaterial,
                    params: {
                        collection_activity_no: this.activityNo,
                        init_with_none_material: e || ''
                    }
                });
            },
            handleAddMaterial(e) {
                this.standardLogClick(e);
                this.$eventChannel.cancel(43);
                this.$eventChannel.cancel(42);
                this.$eventChannel.onceOnShow(42, (e) => {
                    var { momentsId: t } = e;
                    var s = i(e, c);
                    this.momentsId = t;
                    this.handleCreateMomentSuccess(s);
                });
                var { init_with_none_material: t } = this.$query;
                (0, s.O)({
                    url: s.L.xcAddMaterial,
                    params: {
                        collection_activity_no: this.activityNo,
                        init_with_none_material: t || ''
                    }
                });
            },
            handlePreview(e) {
                var { index: t } = (0, s.g)(e);
                this.setData({
                    showMediaPreviewer: true,
                    previewIndex: 0,
                    previewMedias: [this.medias[t]]
                });
            },
            handleChoose(e) {
                this.standardLogClick(e);
                var { index: i } = (0, s.g)(e);
                var { medias: a, videoCount: o, imgCount: n } = this;
                var { choose: r, disable: c, isVideo: d } = a[i];
                var h = {};
                c
                    ? d
                        ? this.$showToast({
                              title: '最多选择1个视频'
                          })
                        : this.$showToast({
                              title: '最多选择20张图片'
                          })
                    : (r
                          ? (d
                                ? (Object.assign(h, {
                                      videoCount: o - 1
                                  }),
                                  a.reduce(
                                      (e, t, i) => (
                                          (null == t ? void 0 : t.isVideo)
                                              ? ((e['medias[' + i + '].choose'] = false), (e['medias[' + i + '].disable'] = false))
                                              : t.choose > r && (e['medias[' + i + '].choose'] = t.choose - 1),
                                          e
                                      ),
                                      h
                                  ))
                                : (Object.assign(h, {
                                      imgCount: n - 1
                                  }),
                                  a.reduce(
                                      (e, t, i) => (
                                          t.choose > r && (e['medias[' + i + '].choose'] = t.choose - 1), 20 !== n || t.isVideo || (e['medias[' + i + '].disable'] = false), e
                                      ),
                                      h
                                  )),
                            Object.assign(h, t({}, 'medias[' + i + '].choose', false)))
                          : (d
                                ? (Object.assign(h, {
                                      videoCount: o + 1
                                  }),
                                  a.reduce((e, t, i) => (t.isVideo && (e['medias[' + i + '].disable'] = true), e), h))
                                : (Object.assign(h, {
                                      imgCount: n + 1
                                  }),
                                  19 === n && a.reduce((e, t, i) => (t.isVideo || t.choose || (e['medias[' + i + '].disable'] = true), e), h)),
                            Object.assign(h, t(t({}, 'medias[' + i + '].choose', o + n + 1), 'medias[' + i + '].disable', false))),
                      this.setData(h));
            },
            handleDescribeChoose(e) {
                this.standardLogClick(e);
                var { index: i } = (0, s.g)(e);
                var { describes: a, describeCount: o } = this;
                var { describeChooseList: n } = this.staticData;
                var { choose: r } = a[i];
                if (r) {
                    this.setData(
                        a.reduce(
                            (e, t, i) => (t.choose > r && (e['describes[' + i + '].choose'] = t.choose - 1), e),
                            t(t({}, 'describes[' + i + '].choose', false), 'describeCount', o - 1)
                        )
                    );
                    Object.assign(this.staticData, {
                        describeChooseList: n.filter((e) => e !== i)
                    });
                } else {
                    var c = o + 1;
                    if (!(this.getMomentsDesc(n.concat([i])).length <= 1500)) {
                        return this.$showToast({
                            title: '最多支持1500个字'
                        });
                    }
                    Object.assign(this.staticData, {
                        describeChooseList: n.concat([i])
                    });
                    this.setData(t(t({}, 'describes[' + i + '].choose', c), 'describeCount', c));
                }
            },
            getMomentsDesc(e) {
                var { describes: t } = this;
                return e.map((e) => t[e].content).join('\n');
            },
            momentsId: null,
            handleConfirm() {
                var { describeCount: t, imgCount: a, videoCount: o } = this;
                if (t || a || o) {
                    this.$click({
                        page_el_sn: '7121970'
                    });
                    this.$eventChannel.emitPromise(23, e({}, this.prepareCreateParams()));
                    this.$eventChannel.cancel(42);
                    this.$eventChannel.onceOnShow(42, (e) => {
                        var { momentsId: t } = e;
                        var s = i(e, d);
                        this.momentsId = t;
                        this.handleCreateMomentSuccess(s);
                    });
                    var { init_with_none_material: n } = this.$query;
                    (0, s.O)({
                        url: s.L.xcAddMaterial,
                        params: {
                            init_with_none_material: n || ''
                        }
                    });
                } else {
                    this.$showToast({
                        title: '请选择文案、图片或视频'
                    });
                }
            },
            mapMomentsWithKtt: (0, s._)(function (t, i, a) {
                return (0, s.f)(
                    this.$baseRequest(
                        e(
                            e({}, n.m),
                            {},
                            {
                                noErrorToast: a,
                                data: {
                                    activityNo: t,
                                    momentsIdList: i
                                }
                            }
                        )
                    ).catch(s.e),
                    function (e) {
                        return e || {};
                    }
                );
            }),
            handleCancel() {
                var that = this;
                this.$click({
                    page_el_sn: '7121969'
                });
                var { momentsDesc: t, momentsResourceList: i, activityNo: a } = this.prepareCreateParams();
                if (i.length < 1) {
                    return this.$showToast({
                        icon: 'none',
                        title: '请至少选择1张图片或1个视频'
                    });
                }
                this.createMoments(
                    this.getCreateParams({
                        momentsDesc: t,
                        momentsResourceList: i,
                        activityNo: a
                    })
                )
                    .then(
                        (0, s._)(function (t) {
                            var {
                                result: { status: i }
                            } = t;
                            that.handleCreateMomentSuccess({
                                status: i
                            });
                            var a = that.$eventChannel;
                            var o = a.emit;
                            return (0, s.f)(that.getMomentsId(), function (e) {
                                o.call(a, 43, {
                                    momentsId: e
                                });
                            });
                        })
                    )
                    .catch(s.e);
            },
            prepareCreateParams() {
                var { describeChooseList: e } = this.staticData;
                var { medias: t } = this;
                var { collection_activity_no: i } = this.$query;
                return {
                    activityNo: i,
                    momentsDesc: this.getMomentsDesc(e),
                    momentsResourceList: t
                        .filter((e) => e.choose)
                        .sort((e, t) => (t.isVideo || (!e.isVideo && t.choose > e.choose) ? 1 : e.isVideo || (!t.isVideo && t.choose > e.choose) ? -1 : 0))
                        .map((e) =>
                            e.isVideo
                                ? {
                                      url: e.url,
                                      content: e.url,
                                      type: 1,
                                      cover: null == e ? void 0 : e.poster
                                  }
                                : {
                                      url: e.url,
                                      type: 0
                                  }
                        )
                };
            },
            handleCreateMomentSuccess(e) {
                var { status: t } = void 0 === e ? {} : e;
                this.setData({
                    successDesc: 1 === t ? '快团团App动态已发布' : '团购素材和快团团App动态已发布',
                    showSuccessPopup: true
                });
            },
            handleCloseSuccessPopup(t) {
                this.standardLogClick(t);
                this.setData({
                    showSuccessPopup: false
                });
                this.momentsId = null;
                var { describes: i, medias: s } = this;
                this.setData(
                    e(
                        e(
                            {
                                imgCount: 0,
                                videoCount: 0,
                                describeCount: 0
                            },
                            i.reduce((e, t, i) => ((e['describes[' + i + '].choose'] = false), (e['describes[' + i + '].disable'] = false), e), {})
                        ),
                        s.reduce((e, t, i) => ((e['medias[' + i + '].choose'] = false), (e['medias[' + i + '].disable'] = false), e), {})
                    )
                );
                Object.assign(this.staticData, {
                    describeChooseList: []
                });
            },
            handleComplish(e) {
                this.standardLogClick(e);
                var { activityNo: t } = this;
                var { init_with_none_material: i } = this.$query;
                this.setData({
                    showSuccessPopup: false
                });
                (0, s.dz)({
                    url: s.L.activityFeaturedMaterial,
                    params: {
                        collection_activity_no: t,
                        active_tab: 'timeline',
                        init_with_none_material: i || ''
                    }
                });
            },
            handleBack(e) {
                var t;
                var i;
                this.standardLogClick(e);
                (null === (i = null === (t = this.$referPage) || void 0 === t ? void 0 : t.pageProperties) || void 0 === i ? void 0 : i.page_name) === n.d.page_name
                    ? (0, s.dy)({
                          delta: 2
                      })
                    : (0, s.dy)();
            },
            handleUserGuideClick(e) {
                this.standardLogClick(e);
                this.setData({
                    showGuidePopup: true
                });
            },
            handleCloseUserGuidePopup(e) {
                this.standardLogClick(e);
                this.setData({
                    showGuidePopup: false
                });
            },
            handleMaterialUseClick(e) {
                this.standardLogClick(e);
                var { init_with_none_material: t } = this.$query;
                (0, s.O)({
                    url: s.L.addActivityFeaturedMaterialGuide,
                    params: {
                        init_with_none_material: t || ''
                    }
                });
            },
            handleHowToGenAlbumStuff(e) {
                this.standardLogClick(e);
                (0, s.eC)({
                    path: r.h.xcAddByActivity
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreateSub/pages/addActivityFeaturedMaterial/addActivityFeaturedMaterial.js'
    }
);
require('./packageCreateSub/pages/addActivityFeaturedMaterial/addActivityFeaturedMaterial.js');
