$gwx16_XC_9 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_9 || [];
        function gz$gwx16_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isEdit']],
                        [1, '修改'],
                        [1, '新建']
                    ],
                    [3, '满减优惠']
                ]);
                Z([3, 'mall-discount-container']);
                Z([
                    [2, '<'],
                    [[6], [[7], [3, 'items']], [3, 'length']],
                    [[7], [3, 'DISCOUNT_ITEMS_MAX_NUM']]
                ]);
                Z([1, 162]);
                Z([3, 'N3']);
                Z([3, 'N4']);
                Z([a, [[7], [3, 'usedGoodsNum']], [3, '个商品已设置该满减优惠，修改后，对应商品中满减优惠将自动修改']]);
                Z([3, 'showEditConfirmDialog']);
                Z([[7], [3, 'showEditConfirmDialog']]);
                Z([3, '确认修改该满减优惠吗？']);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_9 = true;
        var x = ['./packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_9_1();
            var bAH = _n('r');
            _rz(z, bAH, 'style', 0, e, s, gg);
            var oBH = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bAH, oBH);
            var xCH = _n('v');
            _rz(z, xCH, 'class', 2, e, s, gg);
            var oDH = _v();
            _(xCH, oDH);
            if (_oz(z, 3, e, s, gg)) {
                oDH.wxVkey = 1;
            }
            var fEH = _n('t');
            _rz(z, fEH, 'deltaHeight', 4, e, s, gg);
            _(xCH, fEH);
            oDH.wxXCkey = 1;
            _(bAH, xCH);
            var cFH = _n('t');
            _(bAH, cFH);
            var hGH = _mz(z, 'pv', ['bindclose', 5, 'bindconfirm', 1, 'contentText', 2, 'data-path', 3, 'show', 4, 'title', 5], [], e, s, gg);
            _(bAH, hGH);
            _(r, bAH);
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
                g = '$gwx16_XC_9';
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
    $gwx16_XC_9();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxml'] = [$gwx16_XC_9, './packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxml'] = $gwx16_XC_9('./packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.wxml');
}
__wxRoute = 'packageMallToB/pages/mallDiscountEdit/mallDiscountEdit';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.js';
define(
    'packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.js',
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

        var t = require('../../../@babel/runtime/a');
        var i = require('../../../@babel/runtime/w');
        var o = require('../../../c');
        require('../../../n/bh/a');
        var n = require('../../c');
        var e = require('../../$/ie');
        var a = require('../../$/if');
        var s = require('../../$/ky');
        var r = {
            minAmount: '',
            discountAmount: ''
        };
        (0, o.f_)({
            behaviors: [o.s],
            pageProperties: n.a,
            initProperties: {
                kttMallActivityNo: '',
                discountActivityNo: '',
                index: -1
            },
            data: {
                DISCOUNT_NAME_MAX_LENGTH: 18,
                DISCOUNT_ITEMS_MAX_NUM: 5,
                SHOW_DISCOUNT_ACTIVITY_MAX_NUM: a.S,
                isEdit: false,
                showEditConfirmDialog: false,
                discountActivityName: '',
                showInHomepage: false,
                canHomeShow: true,
                items: [i({}, r)],
                usedGoodsNum: 0
            },
            methods: {
                onLoad(t) {
                    var that = this;
                    this.N4 = (0, o.bX)(this.N4, 1000);
                    var { isEdit: n = '', discount_activity_no: e, collection_activity_no: a, can_home_show: s = '' } = t || {};
                    this.kttMallActivityNo = a || '';
                    this.discountActivityNo = e || '';
                    this.s({
                        isEdit: !!n,
                        canHomeShow: !!s
                    });
                    o.J.listen(95, function (t) {
                        if (void 0 === t) {
                            t = {};
                        }
                        var { discountActivity: n = {}, index: e } = t;
                        that.index = e;
                        var a = (function (t) {
                            var { promotionName: i = '', isHomepageShow: n = 0, discountInfoList: e = [], goodsNum: a = 0 } = t;
                            return {
                                discountActivityName: i,
                                showInHomepage: !!n,
                                items: e.map((t) => ({
                                    minAmount: parseFloat(o.N.price(t.minAmount || 0, 100)),
                                    discountAmount: parseFloat(o.N.price(t.discountAmount || 0, 100))
                                })),
                                usedGoodsNum: a
                            };
                        })(n);
                        that.s(a);
                    });
                },
                onUnload() {
                    o.J.cancel(95);
                },
                N0: (0, o.bX)(
                    function (t) {
                        var { value: i = '' } = (0, o.g)(t);
                        i = i.trim();
                        var { discountActivityName: n } = this;
                        if (i !== n) {
                            if (i.length >= 18) {
                                (0, o.h)({
                                    title: '最多设置18个字符',
                                    icon: 'none'
                                }),
                                    (i = i.slice(0, 18));
                            }
                            this.s({
                                discountActivityName: i
                            });
                        }
                    },
                    300,
                    {
                        trailing: true
                    }
                ),
                N1() {
                    var { showInHomepage: t, canHomeShow: i } = this;
                    if (i) {
                        this.s({
                            showInHomepage: !t
                        });
                    } else {
                        (0, o.h)({
                            title: '首页已展示' + a.S + '个满减',
                            icon: 'none'
                        });
                    }
                },
                N2(i) {
                    var { value: n, path: e } = (0, o.g)(i);
                    this.s(t({}, e, Math.max(Math.round(100 * parseFloat(n) || 0) / 100, 0)));
                },
                handleDelete(t) {
                    var { index: n } = (0, o.g)(t);
                    var { items: e = [] } = this;
                    n < 0 ||
                        n >= e.length ||
                        (0 === n ? e.splice(n, 1, i({}, r)) : e.splice(n, 1),
                        this.s({
                            items: e
                        }));
                },
                handleAdd() {
                    var { items: t = [] } = this;
                    if (t.length >= 5) {
                        return (0, o.h)({
                            title: '最多设置5个梯度',
                            icon: 'none'
                        });
                    }
                    t.push(i({}, r));
                    this.s({
                        items: t
                    });
                },
                handleSubmit() {
                    var { isEdit: t, usedGoodsNum: i } = this;
                    if (t && i) {
                        return this.s({
                            showEditConfirmDialog: true
                        });
                    }
                    this.N4();
                },
                N3(i) {
                    var { path: n } = (0, o.g)(i);
                    this.s(t({}, n, false));
                },
                N4: (0, o._)(function () {
                    var that = this;
                    var { isEdit: i, items: n = [], discountActivityName: a } = that;
                    var r = (0, s.a)({
                        items: n
                    });
                    if (r) {
                        return (0, o.h)({
                            title: r,
                            icon: 'none'
                        });
                    }
                    that.$showLoading({
                        mask: true,
                        title: ''
                    });
                    var u = (function (t) {
                        var { activityNo: i, promotionType: o, promotionEventSn: n, data: e } = t;
                        var { discountActivityName: a = '', showInHomepage: s = false, items: r = [] } = e || {};
                        var u = {
                            activityNo: i,
                            promotionType: o,
                            promotionName: a || (r.length ? '满' + r[0].minAmount + '减' + r[0].discountAmount : ''),
                            isHomepageShow: s ? 1 : 0,
                            discountInfoList: r
                                .sort((t, i) => t.minAmount - i.minAmount)
                                .map((t) => ({
                                    discountType: o,
                                    discountDesc: '',
                                    minAmount: Math.round(100 * parseFloat(t.minAmount)),
                                    discountAmount: Math.round(100 * parseFloat(t.discountAmount))
                                }))
                        };
                        if (n) {
                            u.promotionEventSn = n;
                        }
                        return u;
                    })({
                        activityNo: that.kttMallActivityNo,
                        promotionType: e.D,
                        promotionEventSn: i ? that.discountActivityNo : '',
                        data: that
                    });
                    if (!a && u.promotionName) {
                        that.s({
                            discountActivityName: u.promotionName
                        });
                    }
                    that.$baseRequest({
                        url: i ? '/api/ktt_shop/shop_coupon/edit' : '/api/ktt_shop/shop_coupon/create',
                        convertToCamel: true,
                        convertRequestToSnake: true,
                        noErrorToast: false,
                        data: u
                    }).then(
                        (0, o._)(function (n) {
                            var { promotionEventSn: e } = n.result || {};
                            if (e) {
                                u.promotionEventSn = e;
                            }
                            o.J.trigger(96, {
                                discountActivity: u,
                                index: that.index
                            });
                            that.$hideLoading();
                            return (0, o.f)(
                                (0, o.aj)({
                                    title: (i ? '修改' : '保存') + '成功',
                                    icon: 'none'
                                }),
                                function () {
                                    (0, o.dy)();
                                }
                            );
                        })
                    );
                    return (0, o.f)();
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.js'
    }
);
require('./packageMallToB/pages/mallDiscountEdit/mallDiscountEdit.js');
