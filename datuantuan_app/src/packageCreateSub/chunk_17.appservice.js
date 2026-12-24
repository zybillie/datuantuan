$gwx11_XC_9 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_9 || [];
        function gz$gwx11_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isLibraryStyle']],
                    [1, ''],
                    [1, '添加本团素材']
                ]);
                Z([[7], [3, 'isLibraryStyle']]);
                Z([3, 'width: 100%']);
                Z([3, 'bk6']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLibraryStyle']]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isCreateNew']]
                ]);
                Z([[7], [3, 'init']]);
                Z([3, 'handleItemClick']);
                Z([3, 'handleListChange']);
                Z([3, 'xcMaterialList']);
                Z([[7], [3, 'timelineMaterialIdList']]);
                Z([[7], [3, 'logs']]);
                Z([[7], [3, 'newMomentsId']]);
                Z([1, false]);
                Z([[7], [3, 'xcNickname']]);
                Z(z[6]);
                Z([3, 'ha']);
                Z([3, 'handleToggleFilterChoose']);
                Z([3, 'ehc']);
                Z([3, '5511240']);
                Z([3, 'isFilterChoose']);
                Z([[7], [3, 'isFilterChoose']]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showTransferMomentsPopup']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'showTransferMomentsPopup']);
                Z(z[15]);
                Z([3, '5581358']);
                Z(z[26]);
                Z([3, 'd2n']);
                Z([3, 'ignoreTransferMoments']);
                Z([3, '28']);
                Z([[7], [3, 'ignoreTransferMoments']]);
                Z(z[33]);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_9 = true;
        var x = ['./packageCreateSub/pages/xcTimelineMaterial/xcTimelineMaterial.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_9_1();
            var oXF = _n('r');
            _rz(z, oXF, 'style', 0, e, s, gg);
            var oZF = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'title', 1], [], e, s, gg);
            var l1F = _v();
            _(oZF, l1F);
            if (_oz(z, 3, e, s, gg)) {
                l1F.wxVkey = 1;
                var a2F = _n('ni');
                _rz(z, a2F, 'style', 4, e, s, gg);
                _(l1F, a2F);
            }
            l1F.wxXCkey = 1;
            l1F.wxXCkey = 3;
            _(oXF, oZF);
            var t3F = _n('v');
            _rz(z, t3F, 'class', 5, e, s, gg);
            var e4F = _v();
            _(t3F, e4F);
            if (_oz(z, 6, e, s, gg)) {
                e4F.wxVkey = 1;
                var o6F = _v();
                _(e4F, o6F);
                if (_oz(z, 7, e, s, gg)) {
                    o6F.wxVkey = 1;
                }
                o6F.wxXCkey = 1;
            }
            var b5F = _v();
            _(t3F, b5F);
            if (_oz(z, 8, e, s, gg)) {
                b5F.wxVkey = 1;
                var x7F = _mz(
                    z,
                    'nj',
                    [
                        'customEmpty',
                        -1,
                        'bind:onItemClick',
                        9,
                        'bind:onListChange',
                        1,
                        'id',
                        2,
                        'initialChooseList',
                        3,
                        'logs',
                        4,
                        'newMomentsId',
                        5,
                        'showPrice',
                        6,
                        'xcNickname',
                        7
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                var o8F = _v();
                _(x7F, o8F);
                if (_oz(z, 17, e, s, gg)) {
                    o8F.wxVkey = 1;
                }
                o8F.wxXCkey = 1;
                _(b5F, x7F);
            }
            e4F.wxXCkey = 1;
            b5F.wxXCkey = 1;
            b5F.wxXCkey = 3;
            _(oXF, t3F);
            var f9F = _n('v');
            _rz(z, f9F, 'class', 18, e, s, gg);
            var c0F = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-log', 2, 'data-path', 3], [], e, s, gg);
            var hAG = _n('m');
            _rz(z, hAG, 'select', 23, e, s, gg);
            _(c0F, hAG);
            _(f9F, c0F);
            var oBG = _n('t');
            _(f9F, oBG);
            _(oXF, f9F);
            var cCG = _n('an');
            _rz(z, cCG, 'id', 24, e, s, gg);
            _(oXF, cCG);
            var cYF = _v();
            _(oXF, cYF);
            if (_oz(z, 25, e, s, gg)) {
                cYF.wxVkey = 1;
                var oDG = _mz(z, 'c', ['bind:close', 26, 'data-path', 1, 'showClose', 2], [], e, s, gg);
                var lEG = _mz(z, 'e', ['useNew', -1, 'log', 29], [], e, s, gg);
                var aFG = _mz(z, 'v', ['bindtap', 30, 'class', 1, 'data-path', 2], [], e, s, gg);
                var tGG = _mz(z, 'm', ['height', 33, 'select', 1, 'width', 2], [], e, s, gg);
                _(aFG, tGG);
                _(lEG, aFG);
                _(oDG, lEG);
                _(cYF, oDG);
            }
            cYF.wxXCkey = 1;
            cYF.wxXCkey = 3;
            _(r, oXF);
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
                g = '$gwx11_XC_9';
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
    $gwx11_XC_9();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/pages/xcTimelineMaterial/xcTimelineMaterial.wxml'] = [$gwx11_XC_9, './packageCreateSub/pages/xcTimelineMaterial/xcTimelineMaterial.wxml'];
} else {
    __wxAppCode__['packageCreateSub/pages/xcTimelineMaterial/xcTimelineMaterial.wxml'] = $gwx11_XC_9('./packageCreateSub/pages/xcTimelineMaterial/xcTimelineMaterial.wxml');
}
__wxRoute = 'packageCreateSub/pages/xcTimelineMaterial/xcTimelineMaterial';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/pages/xcTimelineMaterial/xcTimelineMaterial.js';
define(
    'packageCreateSub/pages/xcTimelineMaterial/xcTimelineMaterial.js',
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

        var t = require('../../../c');
        var e = require('../../$/a5');
        var i = require('../../c');
        var a = require('../../$/j');
        var s = require('../../$/g9');
        (0, e.p)({
            mixins: [t.gl, t.gZ, t.hh, i.p, a.f],
            pageProperties: i.r,
            data: {
                init: false,
                timelineMaterialIdList: [],
                chooseListLength: 0,
                isFilterChoose: false,
                logs: {
                    listItemImpr: '5511247',
                    btnFilterClick: '5511238'
                },
                freqShowStore: {
                    32: false,
                    transferMoments: false
                },
                newMomentsId: '',
                notRelated: false,
                isLibraryStyle: false,
                collectionActivityNo: '',
                isCreateNew: false,
                noSceneTagList: []
            },
            staticData: {
                initialList: []
            },
            onLoad() {
                var { collection_activity_no: t, is_create_new: e } = this.$query;
                this.setData({
                    collectionActivityNo: t,
                    isCreateNew: !!e
                });
                this.$eventChannel.once(40, (t) => {
                    var { timelineMaterialIdList: e = [], transferMoments: i, notRelated: a = false, isLibraryStyle: s = false } = t;
                    this.staticData.initialList = [...e].sort();
                    this.setData({
                        timelineMaterialIdList: e,
                        init: true,
                        notRelated: a,
                        isLibraryStyle: s
                    });
                    if (i) {
                        this.checkFrequencyShow('transferMoments').then(() => {
                            if (this.freqShowStore.transferMoments) {
                                this.setData({
                                    showTransferMomentsPopup: true
                                });
                            }
                        });
                    }
                });
            },
            handleUpdateMaterial(t) {
                var e = this.getListControl();
                var { chooseListLength: i, isFilterChoose: a } = this;
                if (e) {
                    if (i < s.M) {
                        e.handleItemSelect(t, 'unShift');
                    }
                    if (a) {
                        this.setData({
                            isFilterChoose: false
                        }),
                            e.hideCustomList();
                    }
                    e.updateList();
                    this.setData({
                        newMomentsId: t
                    });
                }
            },
            handleTransferConfirm() {
                if (this.ignoreTransferMoments) {
                    this.hideFrequencyShow('transferMoments');
                }
                this.setData({
                    showTransferMomentsPopup: false
                });
            },
            handleListChange(e) {
                var { isSelectAll: i, chooseListLength: a, goodsListLength: s, needScrollTop: n } = (0, t.g)(e);
                this.setData({
                    isSelectAll: i,
                    chooseListLength: a,
                    goodsListLength: s
                });
                if (n) {
                    var o = this.getListControl();
                    if (o) {
                        o.handleScrollTop();
                    }
                }
            },
            getListControl() {
                this.listControl || (this.listControl = this.zpSelectComponent('#xcMaterialList'));
                return this.listControl;
            },
            handleItemClick(e) {
                var { isSelect: i, type: a } = (0, t.g)(e);
                var n = this.getListControl();
                if ('info' === a) {
                    this.$click({
                        page_el_sn: '5511247'
                    });
                } else {
                    this.$click({
                        page_el_sn: '5511237'
                    });
                }
                if (n) {
                    if (!i && this.chooseListLength >= s.M) {
                        return this.$showToast({
                            title: '最多选' + s.M + '件'
                        });
                    }
                    n.handleToggleChoose(e);
                }
            },
            getChooseTimelineMaterialIdList() {
                if (this.timelineMaterialIdList) {
                    return this.timelineMaterialIdList;
                }
                var t = this.getListControl();
                if (t) {
                    var e = t.getChooseGoods().chooseList;
                    this.timelineMaterialIdList = e;
                    return e;
                }
                return this.timelineMaterialIdList;
            },
            isFromAddActivityFeaturedMaterial() {
                var t;
                var e;
                return (
                    (null === (e = null === (t = this.$currentPage.$referPage) || void 0 === t ? void 0 : t.pageProperties) || void 0 === e ? void 0 : e.page_name) ===
                    i.A.page_name
                );
            },
            nvAfterFinish() {
                var { collectionActivityNo: e } = this;
                var { init_with_none_material: i } = this.$query;
                this.isFromAddActivityFeaturedMaterial() && e
                    ? (0, t.dz)({
                          url: t.L.activityFeaturedMaterial,
                          params: {
                              collection_activity_no: e,
                              active_tab: 'timeline',
                              init_with_none_material: i || ''
                          }
                      })
                    : (0, t.dy)();
            },
            handleConfirm(t) {
                this.standardLogClick(t);
                var e = this.getChooseTimelineMaterialIdList();
                this.$showLoading();
                return this.updateXcList(e, true).finally(() => {
                    this.$hideLoading();
                    this.nvAfterFinish();
                });
            },
            updateXcList(e, i) {
                return this.$baseRequest({
                    url: '/api/ktt_gateway/moments/map_moments_with_ktt',
                    $c: true,
                    data: {
                        activity_no: this.collectionActivityNo,
                        moments_id_list: e
                    }
                }).then(() => {
                    this.$eventChannel.emit(294, {
                        showPanel: true
                    });
                    this.$eventChannel.emit(22, {
                        timelineMaterialIdList: e
                    });
                    if (!i) {
                        (0, t.dy)();
                    }
                });
            },
            updateXcListContent(e) {
                var i = e.map((t) => t.id);
                return this.$baseRequest({
                    url: '/api/ktt_gateway/moments/map_moments_with_ktt',
                    $c: true,
                    data: {
                        activity_no: this.collectionActivityNo,
                        moments_id_list: i
                    }
                }).then(() => {
                    (0, t.dy)();
                });
            },
            handleAddMaterial(e) {
                this.standardLogClick(e);
                this.$eventChannel.cancel(43);
                this.$eventChannel.cancel(42);
                this.$eventChannel.onceOnShow(42, (t) => {
                    var { momentsId: e } = t;
                    this.handleUpdateMaterial(e);
                });
                var { init_with_none_material: i } = this.$query;
                (0, t.O)({
                    url: t.L.xcAddMaterial,
                    params: {
                        init_with_none_material: i || ''
                    }
                });
            },
            handleToggleFilterChoose(t) {
                this.setDataBooleanChange(t);
                var { isFilterChoose: e } = this;
                var i = this.getListControl();
                if (i) {
                    if (e) {
                        var { goodsList: a, chooseList: s } = i.getChooseGoods();
                        a.some((t) => !t)
                            ? this.$baseRequest({
                                  url: '/api/ktt_gateway/moments/batch_query',
                                  $c: true,
                                  data: {
                                      moments_id_list: s
                                  }
                              }).then((t) => {
                                  var {
                                      result: { momentsInfoList: e }
                                  } = t;
                                  i.setCustomList({
                                      momentsInfoList: e
                                  });
                              })
                            : i.setCustomList({
                                  goodsList: a
                              });
                    } else {
                        i.hideCustomList();
                    }
                }
            },
            handleBack: (0, t._)(function () {
                var e = false;
                var that = this;
                var a = that.getListControl();
                return (0, t.d)(
                    function () {
                        if (a) {
                            var s = a.getChooseGoods().chooseList;
                            return (function () {
                                if (s.sort().join(' ') !== that.staticData.initialList.join(' ')) {
                                    return (0, t.f)(
                                        that.$showModal({
                                            content: '您在本页所做修改尚未保存确认直接退出吗？',
                                            confirmText: '留在本页',
                                            cancelText: '仍然退出'
                                        }),
                                        function (t) {
                                            if (t.confirm) {
                                                e = true;
                                            }
                                        }
                                    );
                                }
                            })();
                        }
                    },
                    function (i) {
                        if (e) {
                            return i;
                        }
                        (0, t.dy)();
                    }
                );
            }),
            handleAddByActivity() {
                this.$click({
                    page_el_sn: 6544635
                });
                var { collectionActivityNo: e } = this;
                this.$eventChannel.cancel(42);
                this.$eventChannel.cancel(43);
                this.$eventChannel.onceOnShow(43, (t) => {
                    var { momentsId: e } = t;
                    this.handleUpdateMaterial(e);
                });
                var { init_with_none_material: i } = this.$query;
                if (e) {
                    (0, t.O)({
                        url: t.L.xcAddByActivity,
                        params: {
                            collection_activity_no: e,
                            not_related: this.notRelated ? 1 : '',
                            init_with_none_material: i || ''
                        }
                    });
                }
            },
            handleTipClick() {
                var { init_with_none_material: e } = this.$query;
                (0, t.O)({
                    url: t.L.addActivityFeaturedMaterialGuide,
                    params: {
                        init_with_none_material: e || ''
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreateSub/pages/xcTimelineMaterial/xcTimelineMaterial.js'
    }
);
require('./packageCreateSub/pages/xcTimelineMaterial/xcTimelineMaterial.js');
