$gwx19_XC_70 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_70 || [];
        function gz$gwx19_XC_70_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_70_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_70_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_70_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '明星团帮卖关系']);
                Z([[7], [3, 'showAutoPass']]);
                Z([3, 'J7']);
                Z([3, 'ezb']);
                Z([3, 'wx/ce98']);
                Z([3, 'ezc']);
                Z([1, false]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'cxc']);
                Z([3, 'loadData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'aiy']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'gn']);
                Z([3, 'J4']);
                Z([[6], [[7], [3, 'item']], [3, 'hsellUserNo']]);
                Z([3, 'wx/0c4d']);
                Z([3, 'a13']);
                Z(z[7]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'item']], [3, 'isHelpSell']]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'loading']]
                ]);
                Z([3, '暂无明星团帮卖关系']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_70_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_70_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_70 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_70 = true;
        var x = ['./packageHelpSell/pages/newRelationList/newRelationList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_70_1();
            var e83B = _n('r');
            _rz(z, e83B, 'style', 0, e, s, gg);
            var xA4B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(e83B, xA4B);
            var b93B = _v();
            _(e83B, b93B);
            if (_oz(z, 2, e, s, gg)) {
                b93B.wxVkey = 1;
                var oB4B = _mz(z, 'v', ['bindtap', 3, 'class', 1], [], e, s, gg);
                var fC4B = _mz(z, 'a', ['src', 5, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(oB4B, fC4B);
                _(b93B, oB4B);
            }
            var o03B = _v();
            _(e83B, o03B);
            if (_oz(z, 8, e, s, gg)) {
                o03B.wxVkey = 1;
                var cD4B = _n('v');
                _rz(z, cD4B, 'class', 9, e, s, gg);
                var hE4B = _mz(z, 's', ['bind:loadMore', 10, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var oF4B = _v();
                _(hE4B, oF4B);
                var cG4B = function (lI4B, oH4B, aJ4B, gg) {
                    var eL4B = _n('v');
                    _rz(z, eL4B, 'class', 16, lI4B, oH4B, gg);
                    var bM4B = _mz(z, 'j', ['externalClass', 17, 'src', 1], [], lI4B, oH4B, gg);
                    _(eL4B, bM4B);
                    var oN4B = _n('v');
                    _rz(z, oN4B, 'class', 19, lI4B, oH4B, gg);
                    var oP4B = _mz(z, 'a', ['bindtap', 20, 'data-user-no', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], lI4B, oH4B, gg);
                    _(oN4B, oP4B);
                    var xO4B = _v();
                    _(oN4B, xO4B);
                    if (_oz(z, 25, lI4B, oH4B, gg)) {
                        xO4B.wxVkey = 1;
                    }
                    xO4B.wxXCkey = 1;
                    _(eL4B, oN4B);
                    _(aJ4B, eL4B);
                    return aJ4B;
                };
                oF4B.wxXCkey = 4;
                _2z(z, 14, cG4B, e, s, gg, oF4B, 'item', 'index', 'index');
                _(cD4B, hE4B);
                var fQ4B = _n('t');
                _(cD4B, fQ4B);
                _(o03B, cD4B);
            } else if (_oz(z, 26, e, s, gg)) {
                o03B.wxVkey = 2;
                var cR4B = _n('bw');
                _rz(z, cR4B, 'hintText', 27, e, s, gg);
                _(o03B, cR4B);
            }
            var hS4B = _n('an');
            _rz(z, hS4B, 'id', 28, e, s, gg);
            _(e83B, hS4B);
            b93B.wxXCkey = 1;
            b93B.wxXCkey = 3;
            o03B.wxXCkey = 1;
            o03B.wxXCkey = 3;
            o03B.wxXCkey = 3;
            _(r, e83B);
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
                g = '$gwx19_XC_70';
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
    $gwx19_XC_70();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/newRelationList/newRelationList.wxml'] = [$gwx19_XC_70, './packageHelpSell/pages/newRelationList/newRelationList.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/newRelationList/newRelationList.wxml'] = $gwx19_XC_70('./packageHelpSell/pages/newRelationList/newRelationList.wxml');
}
__wxRoute = 'packageHelpSell/pages/newRelationList/newRelationList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/newRelationList/newRelationList.js';
define(
    'packageHelpSell/pages/newRelationList/newRelationList.js',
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

        var t = require('../../../@babel/runtime/w');
        var s = require('../../../c');
        var e = require('../../c');
        var a = require('../../$/kq');
        function r(e) {
            return t(
                t({}, e),
                {},
                {
                    comssAmtYuan: s.N.price(e.comssAmt, 100)
                }
            );
        }
        class l extends s.B {
            constructor(s) {
                if (void 0 === s) {
                    s = {};
                }
                super({
                    requestConfig: t(
                        {
                            url: '/api/ktt_gameplay/star_leader/hsell/stat/query',
                            $c: true,
                            $s: true
                        },
                        s
                    ),
                    name: 'StarHelpSellStatModel',
                    key: 'hsellUserNo',
                    pageNumberKey: 'page_no',
                    pageSizeKey: 'limit',
                    pageSize: 10
                });
            }
            formatList(t) {
                return (t.statList || []).map(r);
            }
        }
        (0, s.f_)({
            pageProperties: e.bs,
            initProperties: {
                starModel: void 0,
                comssAmt: 10000000000,
                hsellUserNo: ''
            },
            data: {
                listData: [],
                loading: true,
                hasMore: false,
                showAutoPass: false,
                autoPassStarHelpSell: false
            },
            methods: {
                onSign() {
                    this.loadData();
                    this.J5();
                },
                getModel() {
                    var { stat_type: t } = this.$query;
                    this.starModel ||
                        (this.starModel = new l({
                            data: {
                                statType: parseFloat(t)
                            }
                        }));
                    return this.starModel;
                },
                loadData() {
                    var t = this.getModel();
                    this.s({
                        loading: true
                    });
                    return t
                        .getNextPage({
                            data: {
                                comssAmt: this.comssAmt,
                                hsellUserNo: this.hsellUserNo
                            }
                        })
                        .then((t) => {
                            var { list: s = [], isFirstPage: e, abort: a } = t;
                            if (!a) {
                                var { comssAmt: r, hsellUserNo: l } = s[s.length - 1] || {};
                                this.comssAmt = r;
                                this.hsellUserNo = l;
                                this.s({
                                    loading: false,
                                    listData: (e ? [] : this.listData).concat(s),
                                    hasMore: s.length > 0
                                });
                            }
                        })
                        .catch(() => {
                            this.s({
                                loading: false,
                                hasMore: false
                            });
                        });
                },
                J4(t) {
                    var { userNo: e } = (0, s.g)(t);
                    (0, s.Y)({
                        toUserNo: e
                    });
                },
                J5() {
                    (0, a.g)({
                        data: {
                            settingGroup: 20
                        }
                    })
                        .then((t) => {
                            var {
                                result: { autoPassStarHelpSell: s }
                            } = t;
                            this.s({
                                showAutoPass: null != s,
                                autoPassStarHelpSell: s
                            });
                        })
                        .catch(s.e);
                },
                J6() {
                    var { autoPassStarHelpSell: t } = this;
                    (0, s.ct)({
                        data: {
                            auto_pass_star_help_sell: !t
                        }
                    })
                        .then(() => {
                            this.$showToast({
                                title: '设置成功'
                            });
                            this.s({
                                autoPassStarHelpSell: !t
                            });
                        })
                        .catch((t) => {
                            this.$showToast({
                                title: t.errorMsg || '网络错误，请稍后重试'
                            });
                        });
                },
                J7() {
                    this.$showModal({
                        content: '开启后，上线期间内明星团帮卖团长申请成为你的帮卖团长将直接通过，无需审核',
                        confirmText: '知道了',
                        showCancel: false
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/newRelationList/newRelationList.js'
    }
);
require('./packageHelpSell/pages/newRelationList/newRelationList.js');
