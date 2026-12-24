$gwx14_XC_37 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_37 || [];
        function gz$gwx14_XC_37_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'backgroundColor']]);
                Z([1, false]);
                Z([3, '#fff']);
                Z([[7], [3, 'resourceName']]);
                Z(z[3]);
                Z([3, 'bwr']);
                Z([a, [3, 'background-color:'], z[1]]);
                Z([[7], [3, 'headImageUrl']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z(z[1]);
                Z([1, 300]);
                Z([
                    [2, '!'],
                    [[7], [3, 'pageLoading']]
                ]);
                Z([[7], [3, 'listData']]);
                Z([3, 'handleItemImpr']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsId']]);
                Z([3, 'small']);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'ownerUserNo']]);
                Z([[7], [3, 'itemTracking']]);
                Z([[7], [3, 'type']]);
                Z(z[1]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'type']],
                        [1, 'b']
                    ],
                    [1, 140],
                    [1, 0]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'b']
                ]);
                Z([3, 'hideShare']);
                Z([[7], [3, 'externalLinkData']]);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'showShare']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_37 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_37 = true;
        var x = ['./packageToC/pages/localLivingResourceLand/localLivingResourceLand.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_37_1();
            var oV3B = _n('r');
            _rz(z, oV3B, 'style', 0, e, s, gg);
            var oX3B = _mz(z, 'el', ['backgroundColor', 1, 'showHeader', 1, 'showHeaderTitleColor', 2, 'title', 3, 'titleColor', 4], [], e, s, gg);
            _(oV3B, oX3B);
            var fY3B = _mz(z, 'g', ['externalClass', 6, 'externalStyle', 1, 'src', 2], [], e, s, gg);
            _(oV3B, fY3B);
            var cZ3B = _mz(z, 's', ['bind:loadMore', 9, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'observerBgColor', 5, 'rootMargin', 6], [], e, s, gg);
            var h13B = _v();
            _(cZ3B, h13B);
            if (_oz(z, 16, e, s, gg)) {
                h13B.wxVkey = 1;
                var o23B = _v();
                _(h13B, o23B);
                var c33B = function (l53B, o43B, a63B, gg) {
                    var e83B = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 18, 'data-goods-id', 1], [], l53B, o43B, gg);
                    var b93B = _mz(z, 'vi', ['bottomSize', 20, 'item', 1, 'ownerUserNo', 2, 'tracking', 3, 'type', 4], [], l53B, o43B, gg);
                    _(e83B, b93B);
                    _(a63B, e83B);
                    return a63B;
                };
                o23B.wxXCkey = 4;
                _2z(z, 17, c33B, e, s, gg, o23B, 'item', 'index', '');
            }
            h13B.wxXCkey = 1;
            h13B.wxXCkey = 3;
            _(oV3B, cZ3B);
            var o03B = _mz(z, 't', ['bgColor', 25, 'deltaHeight', 1], [], e, s, gg);
            _(oV3B, o03B);
            var xW3B = _v();
            _(oV3B, xW3B);
            if (_oz(z, 27, e, s, gg)) {
                xW3B.wxVkey = 1;
                var xA4B = _n('t');
                _(xW3B, xA4B);
            }
            var oB4B = _mz(
                z,
                'eu',
                ['canShowShortLink', -1, 'externalLink', -1, 'newVersion', -1, 'supportPreview', -1, 'bind:close', 28, 'externalLinkData', 1, 'shareParams', 2, 'show', 3],
                [],
                e,
                s,
                gg
            );
            _(oV3B, oB4B);
            xW3B.wxXCkey = 1;
            xW3B.wxXCkey = 3;
            _(r, oV3B);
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
                g = '$gwx14_XC_37';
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
    $gwx14_XC_37();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/localLivingResourceLand/localLivingResourceLand.wxml'] = [
        $gwx14_XC_37,
        './packageToC/pages/localLivingResourceLand/localLivingResourceLand.wxml'
    ];
} else {
    __wxAppCode__['packageToC/pages/localLivingResourceLand/localLivingResourceLand.wxml'] = $gwx14_XC_37(
        './packageToC/pages/localLivingResourceLand/localLivingResourceLand.wxml'
    );
}
__wxRoute = 'packageToC/pages/localLivingResourceLand/localLivingResourceLand';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/localLivingResourceLand/localLivingResourceLand.js';
define(
    'packageToC/pages/localLivingResourceLand/localLivingResourceLand.js',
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
        var r = require('../../$/a5');
        var a = require('../../c');
        require('../../../n/bh/a');
        var o = {
            FIRST_ACCEPT: 0,
            ACCEPTED: 1,
            AUTO_ACCEPTED: 2
        };
        var t = {
            1: 'b',
            2: 'c'
        };
        var s = {
            RESOURCE_NO_EXIST: 53001,
            RESOURCE_NO_ONLINE: 53002
        };
        class i extends e.B {
            constructor() {
                super({
                    requestConfig: {
                        url: '/api/ktt_local_service/local_service_resource/query_goods_list',
                        method: 'POST',
                        $c: true,
                        $s: true
                    },
                    pageSize: 20,
                    pageNumberKey: 'offset',
                    key: 'goodsId',
                    initialPageNumber: 0,
                    name: 'ResourceGoodsListModel'
                });
            }
            formatList(e) {
                var r;
                var o = null === (r = e.goodsList) || void 0 === r ? void 0 : r.map((e) => (0, a.j)(e));
                this.userRole = e.userRole;
                this.headImageUrl = e.headImageUrl;
                this.offset = e.offset;
                this.backgroundColor = e.backgroundColor;
                this.resourceName = e.resourceName;
                return o || [];
            }
        }
        (0, r.p)({
            pageProperties: a.W,
            withTicket: true,
            localInviteTicket: '',
            data: {
                tracking: a.X,
                loading: true,
                loadMoreError: false,
                hasMore: false,
                listData: [],
                type: 'c',
                ownerUserNo: '',
                pageLoading: true,
                showShare: false,
                shareParams: {},
                shareLoading: true,
                headImageUrl: '',
                backgroundColor: '',
                resourceName: '',
                itemTracking: {},
                externalLinkData: {
                    scene: 14,
                    params: {}
                }
            },
            resourceGoodsListModel: null,
            resourceSn: '',
            onLoad() {
                var { owner_user_no: r = '', resource_sn: a, local_service_resource_sn: o = '', ticket: t } = this.$query;
                this.resourceSn = a || o;
                var s = decodeURIComponent(r) || this.$getCurrentUserNo();
                if (!this.resourceSn || !s) {
                    this.$showToast({
                        title: '缺少必要参数，请稍后重试'
                    });
                    return (0, e.dy)();
                }
                this.localInviteTicket = this.$sceneTicket ? this.$sceneTicket : t;
                var { externalLinkData: i } = this;
                i.params.owner_user_no = s;
                i.params.resource_sn = this.resourceSn;
                this.setData({
                    ownerUserNo: s,
                    externalLinkData: i
                });
                this.initData();
            },
            acceptUserInvite: (0, e._)(function () {
                var that = this;
                var a = false;
                return (0, e.o)(
                    function () {
                        return (0, e.f)(
                            that.$baseRequest({
                                url: '/api/ktt_gateway/user/local_life/accept_follow_invite',
                                $c: true,
                                $e: true,
                                data: {
                                    ticket: that.localInviteTicket
                                }
                            }),
                            function (e) {
                                if (null == e ? void 0 : e.result) {
                                    var { isAccepted: r } = e.result;
                                    a = Object.values(o).includes(r);
                                }
                                return a;
                            }
                        );
                    },
                    function (r) {
                        return (
                            400001 === r.errorCode ||
                            (0, e.f)(
                                (0, e.aj)({
                                    title: r.errorMsg,
                                    duration: 3000
                                }),
                                function () {
                                    return a;
                                }
                            )
                        );
                    }
                );
            }),
            initData: (0, e._)(function () {
                var that = this;
                var a = true;
                return (0, e.d)(
                    function () {
                        if (that.localInviteTicket) {
                            return (0, e.f)(that.acceptUserInvite(), function (e) {
                                a = e;
                            });
                        }
                    },
                    function () {
                        a
                            ? that.loadMore()
                            : (0, e.bk)({
                                  url: e.L.index
                              });
                    }
                );
            }),
            getResourceGoodsListModel() {
                this.resourceGoodsListModel || (this.resourceGoodsListModel = new i());
                return this.resourceGoodsListModel;
            },
            loadMore: (0, e._)(function () {
                var that = this;
                var o = that.getResourceGoodsListModel();
                that.setData({
                    loading: true,
                    loadMoreError: false
                });
                var { ownerUserNo: i } = that;
                return (0, e.f)(
                    o
                        .getNextPage({
                            data: {
                                ownerUserNo: i,
                                resourceSn: that.resourceSn
                            }
                        })
                        .catch(
                            (0, e._)(function (a) {
                                return (0, e.d)(
                                    function () {
                                        if ([s.RESOURCE_NO_EXIST, s.RESOURCE_NO_ONLINE].includes(a.errorCode)) {
                                            return (0, e.f)(
                                                (0, e.aj)({
                                                    title: '活动已结束',
                                                    duration: 3000
                                                }),
                                                function () {
                                                    i !== that.$getCurrentUserNo() && i
                                                        ? (0, e.dz)({
                                                              url: e.L.captainLocalLivingGoods,
                                                              params: {
                                                                  owner_user_no: i
                                                              }
                                                          })
                                                        : (0, e.dz)({
                                                              url: e.L.localLivingGoodsLibrary
                                                          });
                                                }
                                            );
                                        }
                                        60001 === a.errorCode
                                            ? (0, e.bk)({
                                                  url: e.L.index
                                              })
                                            : 60002 === a.errorCode &&
                                              (0, e.dz)({
                                                  url: e.L.localLivingResourceLand,
                                                  params: {
                                                      resource_sn: that.resourceSn
                                                  }
                                              });
                                    },
                                    function () {
                                        that.setData({
                                            loading: false,
                                            hasMore: false,
                                            loadMoreError: true
                                        });
                                        return {
                                            abort: true
                                        };
                                    }
                                );
                            })
                        ),
                    function (e) {
                        var { list: s = [], abort: i, hasMore: n } = e || {};
                        if (
                            !i &&
                            ((o.pageNumber = o.offset || 0),
                            that.setData({
                                hasMore: n,
                                loading: false,
                                listData: that.listData.concat(s)
                            }),
                            that.pageLoading)
                        ) {
                            if (!o.userRole) {
                                return that.$showToast({
                                    title: '用户角色识别失败，请稍后重试'
                                });
                            }
                            var c = t[o.userRole];
                            that.setData({
                                pageLoading: false,
                                type: c,
                                itemTracking: {
                                    goodsItem: 'b' === c ? a.X.bGoodsItem : a.X.cGoodsItem
                                },
                                headImageUrl: o.headImageUrl,
                                backgroundColor: o.backgroundColor,
                                resourceName: o.resourceName
                            });
                            if ('b' === that.type) {
                                that.prepareShare();
                            }
                        }
                    }
                );
            }),
            hideShare() {
                this.setData({
                    showShare: false
                });
            },
            prepareShare: (0, e._)(function () {
                var that = this;
                that.setData({
                    shareLoading: true
                });
                return (0, e.f)(
                    that.$prepareShare(
                        {
                            cardMsgFromServer: {
                                path: e.L.localLivingResourceLand,
                                shareScene: 105,
                                params: {
                                    owner_user_no: that.$getCurrentUserNo(),
                                    local_service_resource_sn: that.resourceSn,
                                    paramsFromServer: ['ticket']
                                }
                            }
                        },
                        105
                    ),
                    function () {
                        that.setData({
                            shareLoading: false
                        });
                    }
                );
            }),
            onShareAppMessage(r) {
                var a = (0, e.k)(r, 'from');
                return this.$share({
                    type: 105,
                    extUrlParams: {
                        _x_ref_share_src: (0, e.k)(this, 'pageProperties.page_sn') + '_' + (a || 'sharePanel') + '_card'
                    },
                    defaultShareInfo: e.gx
                });
            },
            rightNowShare() {
                var { shareLoading: r } = this;
                r ||
                    (this.setData({
                        showShare: true,
                        shareParams: {
                            path: e.L.localLivingResourceLand,
                            shareScene: 105,
                            params: {
                                owner_user_no: this.$getCurrentUserNo(),
                                _x_ref_share_src: (0, e.k)(this, 'pageProperties.page_sn') + '_sharePanel_poster',
                                local_service_resource_sn: this.resourceSn
                            },
                            multiShareParams: {
                                shareCard: (0, e.k)(this, '$shareInfoMessageMap.105')
                            }
                        }
                    }),
                    this.$click({
                        page_el_sn: a.X.bShareBtn
                    }));
            },
            handleItemImpr(r) {
                var { goodsId: o } = (0, e.g)(r);
                var { type: t } = this;
                var s = 'b' === t ? a.X.bGoodsItem : a.X.cGoodsItem;
                this.$impr({
                    page_el_sn: s,
                    extParams: {
                        goods_id: o
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/localLivingResourceLand/localLivingResourceLand.js'
    }
);
require('./packageToC/pages/localLivingResourceLand/localLivingResourceLand.js');
