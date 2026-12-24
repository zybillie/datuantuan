$gwx19_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_31 || [];
        function gz$gwx19_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_31_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '分渠道推广数据']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadMoreData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'listData']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'isLoading']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, '暂无渠道推广数据']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_31_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_31 = true;
        var x = ['./packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_31_1();
            var c16 = _n('r');
            _rz(z, c16, 'style', 0, e, s, gg);
            var a46 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(c16, a46);
            var o26 = _v();
            _(c16, o26);
            if (_oz(z, 2, e, s, gg)) {
                o26.wxVkey = 1;
                var t56 = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                _(o26, t56);
                var e66 = _n('t');
                _(o26, e66);
            }
            var l36 = _v();
            _(c16, l36);
            if (_oz(z, 7, e, s, gg)) {
                l36.wxVkey = 1;
                var b76 = _n('bw');
                _rz(z, b76, 'hintText', 8, e, s, gg);
                _(l36, b76);
            }
            o26.wxXCkey = 1;
            o26.wxXCkey = 3;
            l36.wxXCkey = 1;
            l36.wxXCkey = 3;
            _(r, c16);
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
                g = '$gwx19_XC_31';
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
    $gwx19_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxml'] = [$gwx19_XC_31, './packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxml'] = $gwx19_XC_31('./packageHelpSell/pages/helpSellChannelData/helpSellChannelData.wxml');
}
__wxRoute = 'packageHelpSell/pages/helpSellChannelData/helpSellChannelData';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellChannelData/helpSellChannelData.js';
define(
    'packageHelpSell/pages/helpSellChannelData/helpSellChannelData.js',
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
        var a = require('../../../c');
        var t = require('../../c');
        function i(t) {
            return e(
                e({}, t),
                {},
                {
                    recCommissionYuan: a.N.price(t.recCommission, 100)
                }
            );
        }
        class r extends a.B {
            constructor(a) {
                if (void 0 === a) {
                    a = {};
                }
                super({
                    requestConfig: e(
                        {
                            url: '/api/ktt_gateway/rec_channel/query_data/list',
                            $c: true,
                            $s: true
                        },
                        a
                    ),
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 20,
                    key: 'channelId',
                    name: 'ChannelDataModel'
                });
            }
            formatData(e) {
                var { recChannelDataVolist: a } = e.result;
                return (a || []).map(i);
            }
        }
        (0, a.f_)({
            pageProperties: t._,
            behaviors: [],
            initProperties: {
                channelModel: null
            },
            data: {
                listData: [],
                isLoading: true,
                hasMore: false
            },
            methods: {
                onSign() {
                    this.loadMoreData();
                },
                getModel() {
                    this.channelModel || (this.channelModel = new r());
                    return this.channelModel;
                },
                loadMoreData() {
                    var e = this.getModel();
                    this.s({
                        isLoading: true
                    });
                    return e
                        .getNextPage()
                        .then((e) => {
                            var { originList: a = [], list: t = [], pageNumber: i } = e;
                            this.s({
                                hasMore: a.length > 0,
                                listData: 1 === i ? t : this.listData.concat(t),
                                isLoading: false
                            });
                        })
                        .catch(() => {
                            this.s({
                                isLoading: false,
                                hasMore: false
                            });
                        });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellChannelData/helpSellChannelData.js'
    }
);
require('./packageHelpSell/pages/helpSellChannelData/helpSellChannelData.js');
