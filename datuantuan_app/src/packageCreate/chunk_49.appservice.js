$gwx10_XC_44 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_44 || [];
        function gz$gwx10_XC_44_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_44_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_44_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_44_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '商品编辑']);
                Z([3, 'd6z']);
                Z([[7], [3, 'rectificationMeasure']]);
                Z([3, 'gw']);
                Z([3, 'changeShowSelectCategoryPanel']);
                Z([[7], [3, 'canPassQualification']]);
                Z([[7], [3, 'qualificationCheckType']]);
                Z([[7], [3, 'missingQualificationAuditing']]);
                Z([[7], [3, 'qualificationMsg']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'showCategoryName']]);
                Z([3, 'gt']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'categoryInfo']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'isDroneRegulatedGoods']]);
                Z([[7], [3, 'goodsPropDataMp']]);
                Z([[7], [3, 'goodsPropTemplateList']]);
                Z([3, 'goods-property-list']);
                Z([3, 'handleEditItemClick']);
                Z([3, 'xe doc']);
                Z([3, 'handleGalleryUrlChange']);
                Z([1, 5]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'galleryUrl']]);
                Z([1, 24]);
                Z([3, 'doe']);
                Z([3, 'dod']);
                Z([1, 6]);
                Z([1, 118]);
                Z(z[26]);
                Z([1, 9]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'imageMark']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[26]);
                Z(z[26]);
                Z([3, 'appendVideoByUnique']);
                Z([3, 'handleDeleteVideo']);
                Z([[7], [3, 'isPlaying']]);
                Z([[6], [[6], [[7], [3, 'goodsInfo']], [3, 'videoList']], [1, 0]]);
                Z([1, 2]);
                Z([3, 'handleConfirm']);
                Z([3, '确认修改']);
                Z([3, 'confirm']);
                Z([3, 'gs']);
                Z([3, 'gq']);
                Z(z[12]);
                Z([[7], [3, 'categoryScene']]);
                Z([[7], [3, 'showSelectCategoryPanel']]);
                Z([[7], [3, 'subActivityType']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_44_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_44_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_44 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_44 = true;
        var x = ['./packageCreate/pages/goodsPartEdit/goodsPartEdit.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_44_1();
            var b93B = _n('r');
            _rz(z, b93B, 'style', 0, e, s, gg);
            var o03B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(b93B, o03B);
            var xA4B = _n('v');
            _rz(z, xA4B, 'class', 2, e, s, gg);
            var oB4B = _v();
            _(xA4B, oB4B);
            if (_oz(z, 3, e, s, gg)) {
                oB4B.wxVkey = 1;
            }
            var fC4B = _mz(
                z,
                'li',
                [
                    'bind:handleCheck',
                    4,
                    'bind:select',
                    1,
                    'canPassQualification',
                    2,
                    'checkType',
                    3,
                    'missingQualificationAuditing',
                    4,
                    'qualificationMsg',
                    5,
                    'showCategoryName',
                    6
                ],
                [],
                e,
                s,
                gg
            );
            _(xA4B, fC4B);
            var cD4B = _mz(z, 'lg', ['bind:changeGoodsPropSelect', 11, 'categoryInfo', 1, 'disabled', 2, 'goodsPropDataMp', 3, 'goodsPropTemplateList', 4, 'id', 5], [], e, s, gg);
            _(xA4B, cD4B);
            var hE4B = _mz(z, 'v', ['bindtap', 17, 'class', 1], [], e, s, gg);
            var oF4B = _mz(
                z,
                'ee',
                [
                    'useDefaultUpload',
                    -1,
                    'bind:onGalleryUrlChange',
                    19,
                    'countOneLine',
                    1,
                    'galleryUrl',
                    2,
                    'grap',
                    3,
                    'imgClass',
                    4,
                    'itemClass',
                    5,
                    'itemBorderRadius',
                    6,
                    'itemHeight',
                    7,
                    'itemWidth',
                    8,
                    'length',
                    9,
                    'markInfo',
                    10
                ],
                [],
                e,
                s,
                gg
            );
            _(hE4B, oF4B);
            _(xA4B, hE4B);
            var cG4B = _mz(z, 'v', ['bindtap', 30, 'class', 1], [], e, s, gg);
            var oH4B = _mz(z, 'hv', ['addHeight', 32, 'addWidth', 1, 'bind:add', 2, 'bind:onDelete', 3, 'isPlaying', 4, 'itemContent', 5, 'videoType', 6], [], e, s, gg);
            _(cG4B, oH4B);
            _(xA4B, cG4B);
            oB4B.wxXCkey = 1;
            _(b93B, xA4B);
            var lI4B = _mz(z, 'hw', ['bind:confirm', 39, 'okText', 1, 'type', 2], [], e, s, gg);
            _(b93B, lI4B);
            var aJ4B = _mz(z, 'lh', ['bind:close', 42, 'bind:select', 1, 'categoryInfo', 2, 'categoryScene', 3, 'show', 4, 'subActivityType', 5], [], e, s, gg);
            _(b93B, aJ4B);
            var tK4B = _n('an');
            _rz(z, tK4B, 'id', 48, e, s, gg);
            _(b93B, tK4B);
            _(r, b93B);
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
                g = '$gwx10_XC_44';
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
    $gwx10_XC_44();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/goodsPartEdit/goodsPartEdit.wxml'] = [$gwx10_XC_44, './packageCreate/pages/goodsPartEdit/goodsPartEdit.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/goodsPartEdit/goodsPartEdit.wxml'] = $gwx10_XC_44('./packageCreate/pages/goodsPartEdit/goodsPartEdit.wxml');
}
__wxRoute = 'packageCreate/pages/goodsPartEdit/goodsPartEdit';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/goodsPartEdit/goodsPartEdit.js';
define(
    'packageCreate/pages/goodsPartEdit/goodsPartEdit.js',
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

        var o = require('../../../c');
        var t = require('../../c');
        (0, o.f_)({
            pageProperties: t.cL,
            behaviors: [o.s, t.cA],
            initProperties: {},
            data: {
                goodsInfo: {},
                activityType: 0,
                subActivityType: 0,
                collectionActivityNo: '',
                PRODUCT_DES: t.P,
                rectificationMeasure: '',
                categoryScene: 6
            },
            methods: {
                onSign() {
                    this.GY();
                    this.GX();
                },
                GX() {
                    var { violation_id: t, goods_id: i } = this.$query;
                    if (t) {
                        this.$baseRequest({
                            url: '/api/ktt_gateway/punish/query/punish_list',
                            $c: true,
                            data: {
                                id: t,
                                goods_id: i
                            }
                        })
                            .then((t) => {
                                var i = (0, o.k)(t, 'result.punishInfoVolist.0.rectificationMeasure');
                                this.s({
                                    rectificationMeasure: i
                                });
                            })
                            .catch(o.e);
                    }
                },
                GY: (0, o._)(function () {
                    var that = this;
                    var { collection_activity_no: e, goods_id: a } = that.$query;
                    return (0, o.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/violation_governance/blocked_goods_edit/query_edit_info',
                                $c: true,
                                $e: true,
                                data: {
                                    activity_no: e,
                                    goods_id: a
                                }
                            })
                            .catch(
                                (0, o._)(function (t) {
                                    var { errorMsg: i } = t || {};
                                    return (0, o.f)(
                                        (0, o.aj)({
                                            title: i || '请稍后再试～'
                                        }),
                                        function () {
                                            (0, o.dy)();
                                        }
                                    );
                                })
                            ),
                        function (e) {
                            if (null == e ? void 0 : e.result) {
                                var { goodsInfoWithSkuVo: a, groupInfo: s } = e.result;
                                console.log('goodsInfoWithSkuVo', a, e.result);
                                var { activityType: d, subActivityType: r, activityNo: n } = s || {};
                                var c = (0, t.p)(a, {
                                    isModify: true,
                                    activityType: d
                                });
                                that.s({
                                    goodsInfo: c,
                                    goodsPropDataMp: (0, o.k)(c, 'goodsPropDataMp') || {},
                                    activityType: d,
                                    subActivityType: r,
                                    collectionActivityNo: n
                                });
                                that.gp(null == c ? void 0 : c.categoryInfo);
                            }
                        }
                    );
                }),
                changeShowSelectCategoryPanel() {
                    var { goodsInfo: o } = this;
                    o.isDroneRegulatedGoods
                        ? this.$showToast({
                              title: '该商品发布后不支持修改品类与基本信息'
                          })
                        : this.s({
                              showSelectCategoryPanel: true
                          });
                },
                handleGalleryUrlChange(t) {
                    var { galleryUrl: i } = (0, o.g)(t);
                    this.s({
                        'goodsInfo.galleryUrl': i
                    });
                },
                appendVideoByUnique(t) {
                    var { url: i, localCover: e, tmpFilePath: a } = (0, o.g)(t);
                    this.s({
                        'goodsInfo.videoList': [
                            {
                                videoUrl: i,
                                localCover: e,
                                tmpFilePath: a
                            }
                        ]
                    });
                },
                handleDeleteVideo() {
                    this.s({
                        'goodsInfo.videoList': [],
                        isPlaying: false
                    });
                },
                validateGoodsSuccess() {
                    var {
                        goodsInfo: { goodsName: i, goodsDesc: e, galleryUrl: a, categoryInfo: s },
                        activityType: d
                    } = this;
                    var r = new o.bN();
                    r.add('required', i, '请填写商品名称');
                    r.add('maxLength', i, 120, '商品名称最大长度不能超过120个字符');
                    if (d !== o.cm.DISTRIBUTION_HELPER) {
                        r.add('required', null == s ? void 0 : s.catId, '请选择商品品类');
                    }
                    r.add('required', a.length, '请上传商品图片');
                    r.add('maxLength', a, 9, '请最多上传9张商品图片');
                    this.gv(r);
                    if (e) {
                        r.add('maxLength', e, t.P, '商品描述最大不能超过' + t.P + '个字符');
                    }
                    var n = r.validate();
                    return (
                        !n ||
                        (this.$showToast({
                            title: n
                        }),
                        false)
                    );
                },
                handleConfirm: (0, o._)(function () {
                    var that = this;
                    if (that.validateGoodsSuccess() && that.validateQualification()) {
                        var { goodsInfo: i, collectionActivityNo: e } = that;
                        var { goodsId: a, goodsName: s, goodsDesc: d, galleryUrl: r, categoryInfo: n, videoList: c } = i || {};
                        if (that.hasEditCategory) {
                            that.gr();
                        }
                        var l = that.getSubmitGoodsPropertyList();
                        that.$showLoading();
                        return (0, o.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_group/violation_governance/blocked_goods_edit/submit_edit',
                                    $c: true,
                                    $s: true,
                                    $e: true,
                                    data: {
                                        activityNo: e,
                                        goodsId: a,
                                        goodsName: s,
                                        goodsDesc: d,
                                        goodsImageUrlList: (r || []).map((o) => o.url),
                                        videoList: c,
                                        catId: null == n ? void 0 : n.catId,
                                        goodsPropertyList: l
                                    }
                                })
                                .catch((o) => {
                                    var { errorCode: i, errorMsg: e } = o;
                                    440002 === i
                                        ? that.$showModal({
                                              content: e,
                                              showCancel: false
                                          })
                                        : that.$showToast({
                                              title: e
                                          });
                                }),
                            function (i) {
                                var { commitId: d, checkStatus: r, checkMessage: n, failGoodsId: c } = (null == i ? void 0 : i.result) || {};
                                if (d) {
                                    return (0, o.f)(
                                        that
                                            .batchPollingStatus({
                                                activityNo: e,
                                                goodsId: a,
                                                pollingTimes: 1,
                                                commitId: d
                                            })
                                            .catch(o.e),
                                        function () {
                                            that.$hideLoading();
                                        }
                                    );
                                }
                                that.$hideLoading();
                                if (3 === r) {
                                    var l = (0, o.eR)(s, 10);
                                    var g = c ? '商品ID：' + c + '，' : '';
                                    that.$showModal({
                                        content: '【' + g + '商品名称：' + l + '】' + n,
                                        showCancel: false
                                    });
                                }
                            }
                        );
                    }
                }),
                batchPollingStatus: (0, o._)(function (t) {
                    var { activityNo: i, goodsId: e, commitId: a, pollingTimes: s } = t;
                    var that = this;
                    var { goodsName: r } = that.goodsInfo || {};
                    return (0, o.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/violation_governance/blocked_goods_edit/query_status',
                                $c: true,
                                $s: true,
                                data: {
                                    activityNo: i,
                                    goodsId: e,
                                    commitId: a
                                }
                            })
                            .catch(o.e),
                        function (t) {
                            if (null == t ? void 0 : t.result) {
                                var { checkStatus: n, checkMessage: c, failGoodsId: l } = t.result;
                                return (0, o.D)(function () {
                                    return 1 === n
                                        ? (0, o.f)((0, o.cP)(1000), function () {
                                              return (0, o.a8)(
                                                  that.batchPollingStatus({
                                                      activityNo: i,
                                                      goodsId: e,
                                                      commitId: a,
                                                      pollingTimes: s + 1
                                                  })
                                              );
                                          })
                                        : (0, o.D)(function () {
                                              if (2 === n) {
                                                  that.$hideLoading();
                                                  return (0, o.f)(
                                                      (0, o.aj)({
                                                          title: '编辑商品审核中，请于两个工作日后查看最新处罚状态'
                                                      }),
                                                      function () {
                                                          (0, o.dy)();
                                                      }
                                                  );
                                              }
                                              if (3 === n) {
                                                  var t = (0, o.eR)(r, 10);
                                                  var i = l ? '商品ID：' + l + '，' : '';
                                                  that.$hideLoading();
                                                  that.$showModal({
                                                      content: '【' + i + '商品名称：' + t + '】' + c,
                                                      showCancel: false
                                                  });
                                              }
                                          });
                                });
                            }
                            that.$hideLoading();
                        }
                    );
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/goodsPartEdit/goodsPartEdit.js'
    }
);
require('./packageCreate/pages/goodsPartEdit/goodsPartEdit.js');
