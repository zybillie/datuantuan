$gwx11_XC_7 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_7 || [];
        function gz$gwx11_XC_7_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleFilter']);
                Z([3, 'handleSearch']);
                Z([[7], [3, 'logs']]);
                Z([[7], [3, 'userNo']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [[7], [3, 'keyWords']],
                            [
                                [2, '!'],
                                [[7], [3, 'loading']]
                            ]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'goodsList']], [3, 'length']]
                    ]
                ]);
                Z([a, [3, '未找到“'], [[7], [3, 'keyWords']], [3, '”相关素材']]);
                Z([3, 'search']);
                Z([3, 'loadMoreData']);
                Z(z[1]);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '#ffffff']);
                Z([3, 'goodsListIndex']);
                Z([[7], [3, 'goodsList']]);
                Z([3, 'id']);
                Z([3, 'abe']);
                Z([3, 'h']);
                Z([[7], [3, 'avatar']]);
                Z([3, '84']);
                Z([3, 'handleToDetail']);
                Z([3, 'hrj']);
                Z([[6], [[7], [3, 'item']], [3, 'id']]);
                Z([3, '5605578']);
                Z([3, 'ef6 adg']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'maxPriceYuan']]);
                Z([[6], [[7], [3, 'item']], [3, 'content']]);
                Z(z[25]);
                Z([3, '7']);
                Z([[6], [[7], [3, 'item']], [3, 'momentsResourceList']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSelf']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1;
        }
        function gz$gwx11_XC_7_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_7_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_7_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_7_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([1, false]);
                Z([3, 'dy']);
                Z([3, 'h']);
                Z([[7], [3, 'avatar']]);
                Z([3, 'wx/7546']);
                Z([3, 'eg1']);
                Z([[7], [3, 'introduction']]);
                Z([3, 'eg3']);
                Z(z[1]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasDownloadAlbum']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isSelf']],
                    [
                        [2, '>='],
                        [[7], [3, 'visibleIndex']],
                        [1, 0]
                    ]
                ]);
                Z([3, '6189218']);
                Z([[7], [3, 'userNo']]);
                Z(z[4]);
                Z([[7], [3, 'isSelf']]);
                Z([[7], [3, 'nickName']]);
                Z(z[13]);
                Z([[7], [3, 'showSetting']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '确认设置']);
                Z([3, 'eg6 eg7']);
                Z([3, 'showSetting']);
                Z([3, 'xc_wxModal']);
                Z([3, '6188532']);
                Z([3, 'eg8']);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_7_2);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_7_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_7 = true;
        var x = ['./packageCreateSub/pages/xcPersonalCenter/a/a.wxml', './packageCreateSub/pages/xcPersonalCenter/xcPersonalCenter.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_7_1();
            var lGE = _mz(z, 'nb', ['bind:onFilter', 0, 'bind:onSearch', 1, 'logs', 1, 'userNo', 2], [], e, s, gg);
            _(r, lGE);
            var oFE = _v();
            _(r, oFE);
            if (_oz(z, 4, e, s, gg)) {
                oFE.wxVkey = 1;
                var aHE = _mz(z, 'bw', ['hintText', 5, 'type', 1], [], e, s, gg);
                _(oFE, aHE);
            } else {
                oFE.wxVkey = 2;
                var tIE = _mz(z, 's', ['bind:loadMore', 7, 'bind:onSearch', 1, 'hasMore', 2, 'loading', 3, 'noMoreBgColor', 4], [], e, s, gg);
                var eJE = _v();
                _(tIE, eJE);
                var bKE = function (xME, oLE, oNE, gg) {
                    var cPE = _n('v');
                    _rz(z, cPE, 'class', 15, xME, oLE, gg);
                    var hQE = _mz(z, 'nc', ['externalClass', 16, 'src', 1, 'width', 2], [], xME, oLE, gg);
                    _(cPE, hQE);
                    var oRE = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-id', 2, 'data-log', 3], [], xME, oLE, gg);
                    var oTE = _n('v');
                    _rz(z, oTE, 'class', 23, xME, oLE, gg);
                    var lUE = _v();
                    _(oTE, lUE);
                    if (_oz(z, 24, xME, oLE, gg)) {
                        lUE.wxVkey = 1;
                    }
                    var aVE = _v();
                    _(oTE, aVE);
                    if (_oz(z, 25, xME, oLE, gg)) {
                        aVE.wxVkey = 1;
                        var tWE = _mz(z, 'n', ['content', 26, 'line', 1], [], xME, oLE, gg);
                        _(aVE, tWE);
                    }
                    lUE.wxXCkey = 1;
                    aVE.wxXCkey = 1;
                    aVE.wxXCkey = 3;
                    _(oRE, oTE);
                    var eXE = _n('nd');
                    _rz(z, eXE, 'momentsResourceList', 28, xME, oLE, gg);
                    _(oRE, eXE);
                    var cSE = _v();
                    _(oRE, cSE);
                    if (_oz(z, 29, xME, oLE, gg)) {
                        cSE.wxVkey = 1;
                    }
                    cSE.wxXCkey = 1;
                    _(cPE, oRE);
                    _(oNE, cPE);
                    return oNE;
                };
                eJE.wxXCkey = 4;
                _2z(z, 13, bKE, e, s, gg, eJE, 'item', 'goodsListIndex', 'id');
                _(oFE, tIE);
            }
            oFE.wxXCkey = 1;
            oFE.wxXCkey = 3;
            oFE.wxXCkey = 3;
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_7_2();
            var oZE = _n('r');
            _rz(z, oZE, 'style', 0, e, s, gg);
            var c4E = _n('el');
            _rz(z, c4E, 'showHeader', 1, e, s, gg);
            _(oZE, c4E);
            var h5E = _n('v');
            _rz(z, h5E, 'class', 2, e, s, gg);
            var c7E = _mz(z, 'j', ['externalClass', 3, 'src', 1], [], e, s, gg);
            _(h5E, c7E);
            var o8E = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
            _(h5E, o8E);
            var l9E = _mz(z, 'n', ['showArrow', -1, 'content', 7, 'expendClass', 1, 'showFolder', 2], [], e, s, gg);
            _(h5E, l9E);
            var o6E = _v();
            _(h5E, o6E);
            if (_oz(z, 10, e, s, gg)) {
                o6E.wxVkey = 1;
            }
            o6E.wxXCkey = 1;
            _(oZE, h5E);
            var x1E = _v();
            _(oZE, x1E);
            if (_oz(z, 11, e, s, gg)) {
                x1E.wxVkey = 1;
                var a0E = _mz(z, 'e', ['useNew', -1, 'log', 12], [], e, s, gg);
                _(x1E, a0E);
            }
            var o2E = _v();
            _(oZE, o2E);
            if (_oz(z, 13, e, s, gg)) {
                o2E.wxVkey = 1;
                var tAF = _mz(z, 'nj', ['avatar', 14, 'isSelf', 1, 'nickName', 2, 'userNo', 3], [], e, s, gg);
                _(o2E, tAF);
            }
            var f3E = _v();
            _(oZE, f3E);
            if (_oz(z, 18, e, s, gg)) {
                f3E.wxVkey = 1;
                var eBF = _mz(z, 'i', ['bindcancel', 19, 'bindconfirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4, 'data-path', 5], [], e, s, gg);
                _(f3E, eBF);
            }
            var bCF = _mz(z, 'i', ['wxModal', -1, 'id', 25], [], e, s, gg);
            var oDF = _mz(z, 'e', ['useNew', -1, 'log', 26, 'observerClass', 1], [], e, s, gg);
            _(bCF, oDF);
            _(oZE, bCF);
            x1E.wxXCkey = 1;
            x1E.wxXCkey = 3;
            o2E.wxXCkey = 1;
            o2E.wxXCkey = 3;
            f3E.wxXCkey = 1;
            f3E.wxXCkey = 3;
            _(r, oZE);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx11_XC_7';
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
    $gwx11_XC_7();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/pages/xcPersonalCenter/a/a.wxml'] = [$gwx11_XC_7, './packageCreateSub/pages/xcPersonalCenter/a/a.wxml'];
} else {
    __wxAppCode__['packageCreateSub/pages/xcPersonalCenter/a/a.wxml'] = $gwx11_XC_7('./packageCreateSub/pages/xcPersonalCenter/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/pages/xcPersonalCenter/xcPersonalCenter.wxml'] = [$gwx11_XC_7, './packageCreateSub/pages/xcPersonalCenter/xcPersonalCenter.wxml'];
} else {
    __wxAppCode__['packageCreateSub/pages/xcPersonalCenter/xcPersonalCenter.wxml'] = $gwx11_XC_7('./packageCreateSub/pages/xcPersonalCenter/xcPersonalCenter.wxml');
}
__wxRoute = 'packageCreateSub/pages/xcPersonalCenter/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/pages/xcPersonalCenter/a/a.js';
define(
    'packageCreateSub/pages/xcPersonalCenter/a/a.js',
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

        var a = require('../../../../@babel/runtime/a');
        var e = require('../../../../c');
        var t = require('../../../c');
        (0, e.p)({
            b: [t.b, t.k, e.cd],
            p: {
                avatar: [0, ''],
                nickName: [0, ''],
                isSelf: [2, true],
                userNo: [0, '']
            },
            lifetimes: {
                detached() {
                    e.J.cancel(37);
                }
            },
            m: {
                _overwriteGetExtModelData() {
                    var { isSelf: a, userNo: e } = this;
                    return a
                        ? {}
                        : {
                              userNo: e
                          };
                },
                handleToDetail(a) {
                    var { id: t } = (0, e.g)(a);
                    this.standardLogClick(a);
                    e.J.cancel(37);
                    e.J.listenOnce(37, () => {
                        this.handleMomentTransSuccess(t);
                    });
                    (0, e.O)({
                        url: e.L.xcMaterialDetail,
                        params: {
                            moments_id: t
                        }
                    });
                },
                handleMomentTransSuccess(e) {
                    var t = this.goodsList.findIndex((a) => a.id === e);
                    if (t > -1) {
                        this.s(a({}, 'goodsList[' + t + '].hasTrans', true));
                    }
                },
                handleTrans(a) {
                    var { id: t, hasTrans: s } = (0, e.g)(a);
                    s ||
                        (this.standardLogClick(a),
                        this.handleMomentTrans(t).then((a) => {
                            if (a) {
                                this.handleMomentTransSuccess(t);
                            }
                        }));
                },
                handleDownload: (0, e._)(function (a) {
                    var that = this;
                    var { index: s } = (0, e.g)(a);
                    var { goodsList: n } = that;
                    var { momentsResourceList: i, content: r } = n[s];
                    that.standardLogClick(a);
                    (0, e.P)({
                        data: r
                    });
                    return (0, e.f)(that.handleMomentDownload(i).catch(e.e), function (a) {
                        if (a) {
                            that.$showToast({
                                title: '文案已复制，图片已保存'
                            });
                        }
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreateSub/pages/xcPersonalCenter/a/a.js'
    }
);
require('./packageCreateSub/pages/xcPersonalCenter/a/a.js');
__wxRoute = 'packageCreateSub/pages/xcPersonalCenter/xcPersonalCenter';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/pages/xcPersonalCenter/xcPersonalCenter.js';
define(
    'packageCreateSub/pages/xcPersonalCenter/xcPersonalCenter.js',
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
        var a = require('../../c');
        var i = require('../../$/kq');
        var s = require('../../$/ki');
        (0, e.p)({
            mixins: [t.gl, t.hh],
            pageProperties: a.l,
            data: {
                showSetting: false,
                nickName: '',
                avatar: '',
                introduction: '',
                userNo: '',
                visibleIndex: -1,
                transformIndex: -1,
                visibleSettings: [
                    {
                        desc: '仅自己可见',
                        text: '仅自己可见',
                        backEnd: 0
                    },
                    {
                        desc: '成功帮卖1单可见',
                        text: '成功帮卖1单的帮卖团长可见',
                        backEnd: 1
                    },
                    {
                        desc: '帮卖团长可见',
                        text: '帮卖团长可见',
                        backEnd: 2
                    }
                ],
                transformSettings: [
                    {
                        desc: '不转存素材',
                        text: '否',
                        backEnd: 0
                    },
                    {
                        desc: '转存素材',
                        text: '是',
                        backEnd: 1
                    }
                ],
                ACTION_PROP: t.bJ,
                isSelf: true,
                hasDownloadAlbum: true
            },
            onLoad() {
                var { user_no: e } = this.$query;
                var { transformSettings: a, visibleSettings: s } = this;
                (this.$getCurrentProxyUserNo() || (0, t.ae)()) !== e
                    ? this.setData({
                          isSelf: false,
                          userNo: e
                      })
                    : (this.setData({
                          userNo: e
                      }),
                      (0, i.g)({
                          data: {
                              settingGroup: 12
                          }
                      }).then((t) => {
                          var {
                              result: { syncSupplyMatToMx: e, mxMaterialModShow: i }
                          } = t;
                          var n = a.findIndex((t) => t.backEnd === e);
                          var r = s.findIndex((t) => t.backEnd === i);
                          this.setData({
                              transformIndex: n >= 0 ? n : 0,
                              visibleIndex: r >= 0 ? r : 0
                          });
                      }));
                this.initXcAlbumDownload();
                this.$baseRequest({
                    url: '/api/ktt_gateway/moments/query_user_info',
                    $c: true,
                    $s: true,
                    data: {
                        showUserNo: e
                    }
                }).then((t) => {
                    var {
                        result: {
                            userInfoVo: { nickName: e, avatar: a, introduction: i }
                        }
                    } = t;
                    this.setData({
                        nickName: e,
                        avatar: a,
                        introduction: i
                    });
                });
            },
            initXcAlbumDownload: function () {
                var e;
                var that = this;
                return (0, t.A)(s.c, function (t) {
                    if ((null == t ? void 0 : t.result) && !(null === (e = null == t ? void 0 : t.result) || void 0 === e ? void 0 : e.isDownloadApp)) {
                        that.setData({
                            hasDownloadAlbum: false
                        });
                    }
                });
            },
            handleShowSetting(t) {
                var { visibleIndex: e, transformIndex: a, transformSettings: i, visibleSettings: s } = this;
                this.setData({
                    cacheVisibleIndex: e,
                    cacheTransformIndex: a,
                    transformText: i[a].text,
                    visibleText: s[e].desc,
                    showSetting: true
                });
                this.standardLogClick(t);
            },
            onVisibleChange(t) {
                var e = parseInt(t.detail.value, 10);
                if (0 !== e) {
                    this.$showToast({
                        title: '如果快团团App设置了审核可见，需要申请通过'
                    });
                }
                this.setData({
                    cacheVisibleIndex: e,
                    visibleText: this.visibleSettings[e].desc
                });
            },
            onTransformChange(t) {
                var e = t.detail.value;
                this.setData({
                    cacheTransformIndex: e,
                    transformText: this.transformSettings[e].text
                });
            },
            handleShowXcMaterial() {
                this.$showModal({
                    title: '素材号是什么',
                    confirmText: '我知道了',
                    showCancel: false,
                    id: 'xc_wxModal'
                });
            },
            confirm: (0, t._)(function () {
                var that = this;
                var { cacheVisibleIndex: a, cacheTransformIndex: i } = that;
                that.$showLoading();
                return (0, t.f)(
                    (0, t.ct)({
                        data: {
                            syncSupplyMatToMx: that.transformSettings[i].backEnd,
                            mxMaterialModShow: that.visibleSettings[a].backEnd
                        }
                    })
                        .then(() => {
                            that.setData({
                                visibleIndex: a,
                                transformIndex: i,
                                showSetting: false
                            });
                        })
                        .catch(t.e),
                    function () {
                        that.$hideLoading();
                    }
                );
            }),
            go2UpdateAlbum() {
                (0, t.T)({
                    pageName: 'ktt_update_album'
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreateSub/pages/xcPersonalCenter/xcPersonalCenter.js'
    }
);
require('./packageCreateSub/pages/xcPersonalCenter/xcPersonalCenter.js');
