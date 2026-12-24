$gwx19_XC_86 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_86 || [];
        function gz$gwx19_XC_86_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_86_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_86_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_86_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '推荐组回收站']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [[7], [3, 'hasMore']],
                            [[7], [3, 'loading']]
                        ],
                        [[7], [3, 'loadMoreError']]
                    ],
                    [[6], [[7], [3, 'supplyOwnerGroupList']], [3, 'length']]
                ]);
                Z([3, 'loadSupplyGroup']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 250]);
                Z([[7], [3, 'supplyOwnerGroupList']]);
                Z([3, 'index']);
                Z([3, 'ack']);
                Z([3, 'exl']);
                Z([3, 'el']);
                Z([[6], [[7], [3, 'item']], [3, 'recOwnerUserInfos']]);
                Z(z[10]);
                Z([
                    [2, '<'],
                    [[7], [3, 'index']],
                    [1, 3]
                ]);
                Z([[6], [[7], [3, 'el']], [3, 'avatar']]);
                Z([3, 'cwu']);
                Z([1, false]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'recOwnerUserInfos']], [3, 'length']],
                    [1, 3]
                ]);
                Z([3, 'aspectFit']);
                Z([3, 'wx/8b3a']);
                Z([3, 'exm']);
                Z([3, 'handleRecycle']);
                Z([[6], [[7], [3, 'item']], [3, 'groupId']]);
                Z([3, 'a76']);
                Z([3, '还原']);
                Z([3, 'cancel']);
                Z([3, '暂无数据']);
                Z([3, 'search']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_86_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_86_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_86 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_86 = true;
        var x = ['./packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_86_1();
            var b1HC = _n('r');
            _rz(z, b1HC, 'style', 0, e, s, gg);
            var x3HC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(b1HC, x3HC);
            var o2HC = _v();
            _(b1HC, o2HC);
            if (_oz(z, 2, e, s, gg)) {
                o2HC.wxVkey = 1;
                var o4HC = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var f5HC = _v();
                _(o4HC, f5HC);
                var c6HC = function (o8HC, h7HC, c9HC, gg) {
                    var lAIC = _n('v');
                    _rz(z, lAIC, 'class', 11, o8HC, h7HC, gg);
                    var aBIC = _n('v');
                    _rz(z, aBIC, 'class', 12, o8HC, h7HC, gg);
                    var eDIC = _v();
                    _(aBIC, eDIC);
                    var bEIC = function (xGIC, oFIC, oHIC, gg) {
                        var cJIC = _v();
                        _(oHIC, cJIC);
                        if (_oz(z, 16, xGIC, oFIC, gg)) {
                            cJIC.wxVkey = 1;
                            var hKIC = _mz(z, 'a', ['src', 17, 'vClass', 1, 'webp', 2], [], xGIC, oFIC, gg);
                            _(cJIC, hKIC);
                        }
                        cJIC.wxXCkey = 1;
                        cJIC.wxXCkey = 3;
                        return oHIC;
                    };
                    eDIC.wxXCkey = 4;
                    _2z(z, 14, bEIC, o8HC, h7HC, gg, eDIC, 'el', 'index', 'index');
                    var tCIC = _v();
                    _(aBIC, tCIC);
                    if (_oz(z, 20, o8HC, h7HC, gg)) {
                        tCIC.wxVkey = 1;
                        var oLIC = _mz(z, 'a', ['mode', 21, 'src', 1, 'vClass', 2], [], o8HC, h7HC, gg);
                        _(tCIC, oLIC);
                    }
                    tCIC.wxXCkey = 1;
                    tCIC.wxXCkey = 3;
                    _(lAIC, aBIC);
                    var cMIC = _mz(z, 'b9', ['bindtap', 24, 'data-id', 1, 'exClsButtonClass', 2, 'text', 3, 'type', 4], [], o8HC, h7HC, gg);
                    _(lAIC, cMIC);
                    _(c9HC, lAIC);
                    return c9HC;
                };
                f5HC.wxXCkey = 4;
                _2z(z, 9, c6HC, e, s, gg, f5HC, 'item', 'index', 'index');
                _(o2HC, o4HC);
            } else {
                o2HC.wxVkey = 2;
                var oNIC = _mz(z, 'bw', ['hintText', 29, 'type', 1], [], e, s, gg);
                _(o2HC, oNIC);
            }
            var lOIC = _n('t');
            _(b1HC, lOIC);
            o2HC.wxXCkey = 1;
            o2HC.wxXCkey = 3;
            o2HC.wxXCkey = 3;
            _(r, b1HC);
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
                g = '$gwx19_XC_86';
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
    $gwx19_XC_86();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxml'] = [
        $gwx19_XC_86,
        './packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxml'] = $gwx19_XC_86(
        './packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.js';
define(
    'packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.js',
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
        var t = require('../../c');
        class a extends e.B {
            constructor() {
                super({
                    requestConfig: {
                        url: '/api/ktt_gateway/rec_owner_group/query_deleted_group',
                        $c: true
                    },
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 20,
                    key: 'groupId',
                    name: 'RecOwnerGroupInfosModel'
                });
            }
            formatList(e) {
                return e.recOwnerGroupInfos;
            }
        }
        (0, r.p)({
            pageProperties: t.bX,
            data: {
                supplyOwnerGroupList: [],
                hasMore: true,
                loading: false,
                loadMoreError: false
            },
            model: null,
            onLoad() {
                this.loadSupplyGroup();
            },
            getModel() {
                this.model || (this.model = new a());
                return this.model;
            },
            loadSupplyGroup() {
                this.setData({
                    loading: true,
                    hasMore: true,
                    loadMoreError: false
                });
                this.getModel()
                    .getNextPage()
                    .then((e) => {
                        var { abort: r, originList: t = [], list: a = [], isFirstPage: o } = e;
                        r ||
                            this.setData({
                                supplyOwnerGroupList: o ? a : this.supplyOwnerGroupList.concat(a),
                                hasMore: !!t.length,
                                loading: false
                            });
                    })
                    .catch(() => {
                        this.setData({
                            loading: false,
                            hasMore: false,
                            loadMoreError: true
                        });
                    });
            },
            handleRecycle(r) {
                var { id: t } = (0, e.g)(r);
                this.$showLoading();
                this.$baseRequest({
                    url: '/api/ktt_gateway/rec_owner_group/create_group',
                    $c: true,
                    data: {
                        group_id: t
                    }
                })
                    .then(() => {
                        this.setData({
                            supplyOwnerGroupList: this.supplyOwnerGroupList.filter((e) => e.groupId !== t)
                        });
                        this.$hideLoading();
                        this.$showToast({
                            title: '还原成功'
                        });
                    })
                    .catch(e.e);
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.js'
    }
);
require('./packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.js');
