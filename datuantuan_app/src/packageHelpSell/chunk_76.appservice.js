$gwx19_XC_74 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_74 || [];
        function gz$gwx19_XC_74_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_74_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_74_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_74_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([a, [[7], [3, 'nickname']], [3, '的推荐佣金']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'hasMore']],
                    [[6], [[7], [3, 'list']], [3, 'length']]
                ]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'item']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'inProtectTime']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, '暂无数据']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_74_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_74_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_74 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_74 = true;
        var x = ['./packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_74_1();
            var tI6B = _n('r');
            _rz(z, tI6B, 'style', 0, e, s, gg);
            var bK6B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tI6B, bK6B);
            var eJ6B = _v();
            _(tI6B, eJ6B);
            if (_oz(z, 2, e, s, gg)) {
                eJ6B.wxVkey = 1;
                var oL6B = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var xM6B = _v();
                _(oL6B, xM6B);
                var oN6B = function (cP6B, fO6B, hQ6B, gg) {
                    var cS6B = _n('v');
                    _rz(z, cS6B, 'class', 11, cP6B, fO6B, gg);
                    var lU6B = _mz(z, 'j', ['externalClass', 12, 'src', 1], [], cP6B, fO6B, gg);
                    _(cS6B, lU6B);
                    var oT6B = _v();
                    _(cS6B, oT6B);
                    if (_oz(z, 14, cP6B, fO6B, gg)) {
                        oT6B.wxVkey = 1;
                    }
                    oT6B.wxXCkey = 1;
                    _(hQ6B, cS6B);
                    return hQ6B;
                };
                xM6B.wxXCkey = 4;
                _2z(z, 9, oN6B, e, s, gg, xM6B, 'item', 'index', 'index');
                _(eJ6B, oL6B);
            } else if (_oz(z, 15, e, s, gg)) {
                eJ6B.wxVkey = 2;
                var aV6B = _n('bw');
                _rz(z, aV6B, 'hintText', 16, e, s, gg);
                _(eJ6B, aV6B);
            }
            eJ6B.wxXCkey = 1;
            eJ6B.wxXCkey = 3;
            eJ6B.wxXCkey = 3;
            _(r, tI6B);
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
                g = '$gwx19_XC_74';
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
    $gwx19_XC_74();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxml'] = [
        $gwx19_XC_74,
        './packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxml'] = $gwx19_XC_74(
        './packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.js';
define(
    'packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.js',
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
        var r = require('../../$/a5');
        var a = require('../../c');
        class s extends t.B {
            constructor(t) {
                if (void 0 === t) {
                    t = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gateway/rec_help_sell/query_rec_help_sell_comm/detail_list',
                            $s: true,
                            $c: true
                        },
                        t
                    ),
                    key: 'userNo',
                    name: 'RecHelpSellCommDetailModel'
                });
            }
            formatList(e) {
                return e.recCommissionList || [];
            }
        }
        (0, r.p)({
            pageProperties: a.bA,
            data: {
                nickname: '',
                userNo: '',
                list: [],
                hasMore: false,
                isLoading: true,
                loadMoreError: false
            },
            listModel: void 0,
            onLoad() {
                var { nick_name: e, user_no: r } = this.$query;
                this.setData({
                    nickname: (0, t.eK)(e, 5),
                    userNo: r
                });
                this.loadMore();
            },
            getListModel() {
                this.listModel ||
                    (this.listModel = new s({
                        data: {
                            beRecUserNo: this.userNo
                        }
                    }));
                return this.listModel;
            },
            loadMore: (0, t._)(function () {
                var that = this;
                that.setData({
                    isLoading: true,
                    loadMoreError: false
                });
                return (0, t.a8)(
                    that
                        .getListModel()
                        .getNextPage()
                        .then((t) => {
                            var { abort: r, list: a = [], pageNumber: s, originList: i } = t;
                            r ||
                                that.setData({
                                    list: 1 === s ? a : that.list.concat(a),
                                    hasMore: !!(null == i ? void 0 : i.length),
                                    isLoading: false
                                });
                        })
                        .catch(() => {
                            that.setData({
                                hasMore: false,
                                isLoading: false,
                                loadMoreError: true
                            });
                        })
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.js'
    }
);
require('./packageHelpSell/pages/recHelpSellerCommissionDetail/recHelpSellerCommissionDetail.js');
