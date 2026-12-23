$gwx15_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_5 || [];
        function gz$gwx15_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '渠道订阅码']);
                Z([[7], [3, 'showPageContent']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'loadChannelSubscribeList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([[7], [3, 'listData']]);
                Z([3, 'codeNo']);
                Z([3, 'goToChannelData']);
                Z([3, 'eqj']);
                Z([[7], [3, 'index']]);
                Z([3, 'bk6']);
                Z([3, 'handlePreviewImg']);
                Z(z[13]);
                Z([3, 'att']);
                Z([3, 'aspectFill']);
                Z([1, 50]);
                Z([1, 140]);
                Z([[6], [[7], [3, 'item']], [3, 'codeUrl']]);
                Z([3, 'handleMore']);
                Z(z[13]);
                Z([3, 'f1']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/08b8']]]);
                Z([3, '暂无渠道订阅码']);
                Z([3, 'search']);
                Z([3, '140']);
                Z([3, 'ha']);
                Z([3, 'fi7']);
                Z([3, 'goToIntro']);
                Z([3, 'fi8']);
                Z([3, 'gp']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/96d4']]]);
                Z([3, 'goToCreate']);
                Z([3, 'btn']);
                Z([3, 'a-u']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/e14a']]]);
                Z([3, 'cancelDeleteModal']);
                Z([3, 'confirmDeleteModal']);
                Z([3, '取消']);
                Z([3, '确定']);
                Z([[7], [3, 'showDeleteModal']]);
                Z([3, 'switchOperationPanel']);
                Z([3, 'handleOperateChange']);
                Z([[7], [3, 'operatePanelOptions']]);
                Z([[7], [3, 'showOperatePanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_5 = true;
        var x = ['./packageOther/pages/channelSubscribe/channelSubscribe.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_5_1();
            var o2L = _n('r');
            _rz(z, o2L, 'style', 0, e, s, gg);
            var c4L = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o2L, c4L);
            var f3L = _v();
            _(o2L, f3L);
            if (_oz(z, 2, e, s, gg)) {
                f3L.wxVkey = 1;
                var h5L = _v();
                _(f3L, h5L);
                if (_oz(z, 3, e, s, gg)) {
                    h5L.wxVkey = 1;
                    var o6L = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreBgColor', 4], [], e, s, gg);
                    var c7L = _v();
                    _(o6L, c7L);
                    var o8L = function (a0L, l9L, tAM, gg) {
                        var bCM = _mz(z, 'v', ['bind:tap', 11, 'class', 1, 'data-idx', 2], [], a0L, l9L, gg);
                        var oDM = _n('v');
                        _rz(z, oDM, 'class', 14, a0L, l9L, gg);
                        var xEM = _mz(
                            z,
                            'g',
                            ['lazyLoad', -1, 'showImgLoading', -1, 'catch:tap', 15, 'data-idx', 1, 'externalClass', 2, 'mode', 3, 'quality', 4, 'resizeMaxWidth', 5, 'src', 6],
                            [],
                            a0L,
                            l9L,
                            gg
                        );
                        _(oDM, xEM);
                        var oFM = _mz(z, 'g', ['catch:tap', 22, 'data-idx', 1, 'externalClass', 2, 'src', 3], [], a0L, l9L, gg);
                        _(oDM, oFM);
                        _(bCM, oDM);
                        _(tAM, bCM);
                        return tAM;
                    };
                    c7L.wxXCkey = 4;
                    _2z(z, 9, o8L, e, s, gg, c7L, 'item', 'index', 'codeNo');
                    _(h5L, o6L);
                } else {
                    h5L.wxVkey = 2;
                    var fGM = _mz(z, 'bw', ['hintText', 26, 'type', 1], [], e, s, gg);
                    _(h5L, fGM);
                }
                var cHM = _n('t');
                _rz(z, cHM, 'deltaHeight', 28, e, s, gg);
                _(f3L, cHM);
                var hIM = _n('v');
                _rz(z, hIM, 'class', 29, e, s, gg);
                var oJM = _n('v');
                _rz(z, oJM, 'class', 30, e, s, gg);
                var cKM = _mz(z, 'v', ['bind:tap', 31, 'class', 1], [], e, s, gg);
                var oLM = _mz(z, 'g', ['externalClass', 33, 'src', 1], [], e, s, gg);
                _(cKM, oLM);
                _(oJM, cKM);
                var lMM = _mz(z, 'v', ['bind:tap', 35, 'class', 1], [], e, s, gg);
                var aNM = _mz(z, 'g', ['externalClass', 37, 'src', 1], [], e, s, gg);
                _(lMM, aNM);
                _(oJM, lMM);
                _(hIM, oJM);
                var tOM = _n('t');
                _(hIM, tOM);
                _(f3L, hIM);
                h5L.wxXCkey = 1;
                h5L.wxXCkey = 3;
                h5L.wxXCkey = 3;
            }
            var ePM = _mz(z, 'i', ['wxModal', -1, 'bind:cancel', 39, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'show', 4], [], e, s, gg);
            _(o2L, ePM);
            var bQM = _mz(z, 'd2', ['bind:close', 44, 'bind:onValueChange', 1, 'options', 2, 'show', 3], [], e, s, gg);
            _(o2L, bQM);
            f3L.wxXCkey = 1;
            f3L.wxXCkey = 3;
            _(r, o2L);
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
                g = '$gwx15_XC_5';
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
    $gwx15_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/channelSubscribe/channelSubscribe.wxml'] = [$gwx15_XC_5, './packageOther/pages/channelSubscribe/channelSubscribe.wxml'];
} else {
    __wxAppCode__['packageOther/pages/channelSubscribe/channelSubscribe.wxml'] = $gwx15_XC_5('./packageOther/pages/channelSubscribe/channelSubscribe.wxml');
}
__wxRoute = 'packageOther/pages/channelSubscribe/channelSubscribe';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/channelSubscribe/channelSubscribe.js';
define(
    'packageOther/pages/channelSubscribe/channelSubscribe.js',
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
        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var o = require('../../$/a5');
        var i = require('../../$/ld');
        var r = require('../../c');
        (0, o.p)({
            pageProperties: r.i,
            data: {
                listData: [],
                loading: false,
                hasMore: false,
                showOperatePanel: false,
                operatePanelOptions: [
                    {
                        key: 0,
                        title: '修改名称'
                    },
                    {
                        key: 1,
                        title: '删除'
                    }
                ],
                showDeleteModal: false,
                loadMoreError: false,
                showPageContent: false
            },
            currentItem: {
                codeNo: '',
                idx: -1
            },
            pagination: {
                pageNumber: 1,
                pageSize: 20
            },
            codeImgMap: {},
            onSignIn: (0, a._)(function () {
                var that = this;
                that.$showLoading();
                return (0, a.f)(that.loadChannelSubscribeList(), function () {
                    if (that.listData.length) {
                        that.setData({
                            showPageContent: true
                        });
                    } else {
                        (0, a.je)({
                            pageName: 'ktt_channel_subscribe_intro'
                        });
                    }
                    that.$hideLoading();
                });
            }),
            loadChannelSubscribeList: (0, a._)(function () {
                var that = this;
                var { pageNumber: o, pageSize: i } = that.pagination;
                that.setData({
                    loading: true,
                    loadMoreError: false
                });
                return (0, a.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, r.j),
                                {},
                                {
                                    data: {
                                        page_number: o,
                                        page_size: i
                                    }
                                }
                            )
                        )
                        .catch(() => {
                            that.setData({
                                loadMoreError: true
                            });
                        }),
                    function (t) {
                        var { result: i = {} } = t || {};
                        var r = that.genStatInfoProcesser(i.stat_info);
                        var { codeList: n } = (0, a.gA)(i);
                        var s = that.formatCodeList(n, [r]);
                        that.setData({
                            listData: 1 === o ? s : that.listData.concat(s),
                            loading: false,
                            hasMore: s.length >= that.pagination.pageSize
                        });
                        that.pagination.pageNumber += 1;
                    }
                );
            }),
            formatCode(e, o) {
                if (void 0 === o) {
                    o = [];
                }
                var { creator: i = '', createdTime: r = 0 } = e;
                var n = o.reduce((a, o) => t(t({}, a), o(e)), {});
                return t(
                    t(t({}, e), n),
                    {},
                    {
                        createStr: a.N.formatTime(r / 1000, 'YYYY/MM/dd hh:mm') + '由' + i + '创建'
                    }
                );
            },
            formatCodeList(e, t) {
                var that = this;
                if (void 0 === e) {
                    e = [];
                }
                if (void 0 === t) {
                    t = [];
                }
                return e.map(function (e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    return that.formatCode(e, t);
                });
            },
            genStatInfoProcesser: function (e) {
                if (void 0 === e) {
                    e = {};
                }
                return (t) => {
                    var { codeNo: o = '' } = t;
                    var { incrSubCnt: i = 0, subCnt: r = 0 } = (0, a.gA)(e[o]) || {};
                    return {
                        statList: ['昨日新增订阅：' + i, '累计新增订阅：' + r]
                    };
                };
            },
            goToCreate() {
                this.$addNextShowCallback(() => {
                    this.reset();
                    this.loadChannelSubscribeList();
                });
                (0, i.n)({
                    url: a.L.createChannelSubscribe
                });
            },
            reset() {
                this.pagination = {
                    pageNumber: 1,
                    pageSize: 20
                };
            },
            handleMore(e) {
                var { idx: t } = (0, a.g)(e);
                var { listData: o } = this;
                var { codeNo: i } = o[t];
                if (i) {
                    this.currentItem = {
                        codeNo: i,
                        idx: t
                    };
                    this.setData({
                        showOperatePanel: !this.showOperatePanel
                    });
                }
            },
            handleOperateChange(o) {
                var { value: i } = (0, a.g)(o);
                var { idx: r } = this.currentItem;
                var { codeName: n, codeNo: s } = this.listData[r];
                switch (i) {
                    case 0:
                        this.$eventChannel.cancel(289);
                        this.$eventChannel.on(289, (a) => {
                            var o = this.formatCode(a);
                            var i = this.listData[r];
                            this.codeImgMap[a.codeNo] = o.codeUrl;
                            this.setData(e({}, 'listData[' + this.currentItem.idx + ']', t(t({}, i), o)));
                        });
                        (0, a.O)({
                            url: a.L.createChannelSubscribe,
                            params: {
                                code_no: s
                            }
                        });
                        break;
                    case 1:
                        if (n) {
                            this.setData({
                                deleteName: n.length > 7 ? n.slice(0, 7) + '...' : n,
                                showDeleteModal: true
                            });
                        }
                }
            },
            handlePreviewImg: (0, a._)(function (e) {
                var { idx: t } = (0, a.g)(e);
                var { codeNo: o } = this.listData[t];
                return (0, a.f)(
                    this.updateCodeImg({
                        codeNo: o,
                        idx: t
                    }),
                    function (e) {
                        a.w
                            .previewImage({
                                current: e,
                                urls: [e]
                            })
                            .catch(a.e);
                    }
                );
            }),
            updateCodeImg: (0, a._)(function (o) {
                var { codeNo: i = '', idx: n = -1, needUpdate: s = false } = void 0 === o ? {} : o;
                var that = this;
                return !s && i && that.codeImgMap[i]
                    ? that.codeImgMap[i]
                    : (0, a.f)(
                          that
                              .$baseRequest(
                                  t(
                                      t({}, r.k),
                                      {},
                                      {
                                          data: {
                                              code_no: i
                                          }
                                      }
                                  )
                              )
                              .catch(a.e),
                          function (t) {
                              var { result: { codeInfo: { codeUrl: a = '' } = {} } = {} } = t || {};
                              if (a) {
                                  that.codeImgMap[i] = a;
                                  if (n >= 0) {
                                      that.setData(e({}, 'listData[' + n + '].codeUrl', a));
                                  }
                              }
                              return a;
                          }
                      );
            }),
            switchOperationPanel() {
                this.setData({
                    showOperatePanel: !this.showOperatePanel
                });
            },
            deleteItem: (0, a._)(function () {
                var that = this;
                var { codeNo: o, idx: i } = that.currentItem;
                return (0, a.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, r.l),
                                {},
                                {
                                    data: {
                                        code_no: o
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (t) {
                        var { success: a = false } = t || {};
                        if (a) {
                            var { listData: r } = that;
                            r.splice(i, 1);
                            that.setData({
                                listData: r
                            });
                            delete that.codeImgMap[o];
                            that.$showToast({
                                icon: 'none',
                                title: '删除成功'
                            });
                        }
                    }
                );
            }),
            cancelDeleteModal() {
                this.setData({
                    showDeleteModal: false
                });
            },
            confirmDeleteModal() {
                this.deleteItem();
                this.setData({
                    showDeleteModal: false
                });
            },
            goToIntro() {
                (0, a.T)({
                    pageName: 'ktt_channel_subscribe_intro'
                });
            },
            handleSaveSubscribe: (0, a._)(function (e) {
                var { idx: t } = (0, a.g)(e);
                var { codeNo: o } = this.listData[t];
                return (0, a.f)(
                    this.updateCodeImg({
                        codeNo: o,
                        idx: t
                    }),
                    function (e) {
                        (0, a.Q)(e, {
                            successToast: '已保存到系统相册'
                        }).catch(a.e);
                    }
                );
            }),
            goToChannelData(e) {
                var { idx: t } = (0, a.g)(e);
                var { codeNo: o, codeName: i } = this.listData[t];
                (0, a.T)({
                    pageName: 'ktt_channel_subscribe_data',
                    params: {
                        code_no: o,
                        code_name: i
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/channelSubscribe/channelSubscribe.js'
    }
);
require('./packageOther/pages/channelSubscribe/channelSubscribe.js');
