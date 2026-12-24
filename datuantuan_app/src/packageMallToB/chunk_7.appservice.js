$gwx16_XC_10 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_10 || [];
        function gz$gwx16_XC_10_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '满减优惠']);
                Z([3, 'mall-discount-container']);
                Z([[7], [3, 'canEdit']]);
                Z([[6], [[7], [3, 'discountList']], [3, 'length']]);
                Z([
                    [2, '<'],
                    [[6], [[7], [3, 'discountList']], [3, 'length']],
                    [[7], [3, 'DISCOUNT_ACTIVITY_MAX_NUM']]
                ]);
                Z([1, 138]);
                Z([3, 'N3']);
                Z([3, 'N7']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'selectItemUsedGoodsNum']],
                    [
                        [2, '+'],
                        [[7], [3, 'selectItemUsedGoodsNum']],
                        [1, '个商品已设置该满减优惠，删除后，将自动从对应商品中移除该满减优惠']
                    ],
                    [1, '']
                ]);
                Z([3, 'showDeleteConfirmDialog']);
                Z([[7], [3, 'showDeleteConfirmDialog']]);
                Z([3, '确认删除该满减优惠吗？']);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_10 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_10 = true;
        var x = ['./packageMallToB/pages/mallDiscountList/mallDiscountList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_10_1();
            var cIH = _n('r');
            _rz(z, cIH, 'style', 0, e, s, gg);
            var oJH = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cIH, oJH);
            var lKH = _n('v');
            _rz(z, lKH, 'class', 2, e, s, gg);
            var aLH = _v();
            _(lKH, aLH);
            if (_oz(z, 3, e, s, gg)) {
                aLH.wxVkey = 1;
            } else {
                aLH.wxVkey = 2;
                var eNH = _v();
                _(aLH, eNH);
                if (_oz(z, 4, e, s, gg)) {
                    eNH.wxVkey = 1;
                }
                eNH.wxXCkey = 1;
            }
            var tMH = _v();
            _(lKH, tMH);
            if (_oz(z, 5, e, s, gg)) {
                tMH.wxVkey = 1;
            }
            aLH.wxXCkey = 1;
            tMH.wxXCkey = 1;
            _(cIH, lKH);
            var bOH = _n('t');
            _rz(z, bOH, 'deltaHeight', 6, e, s, gg);
            _(cIH, bOH);
            var oPH = _n('t');
            _(cIH, oPH);
            var xQH = _mz(z, 'pv', ['bindclose', 7, 'bindconfirm', 1, 'contentText', 2, 'data-path', 3, 'show', 4, 'title', 5], [], e, s, gg);
            _(cIH, xQH);
            _(r, cIH);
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
                g = '$gwx16_XC_10';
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
    $gwx16_XC_10();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallDiscountList/mallDiscountList.wxml'] = [$gwx16_XC_10, './packageMallToB/pages/mallDiscountList/mallDiscountList.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallDiscountList/mallDiscountList.wxml'] = $gwx16_XC_10('./packageMallToB/pages/mallDiscountList/mallDiscountList.wxml');
}
__wxRoute = 'packageMallToB/pages/mallDiscountList/mallDiscountList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/pages/mallDiscountList/mallDiscountList.js';
define(
    'packageMallToB/pages/mallDiscountList/mallDiscountList.js',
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
        var e = require('../../../c');
        var n = require('../../c');
        var o = require('../../$/ky');
        var s = require('../../$/if');
        function c(t) {
            if (void 0 === t) {
                t = {};
            }
            return i(
                i({}, t),
                {},
                {
                    discountText: (0, o.f)({
                        items: t.discountInfoList || []
                    })
                }
            );
        }
        (0, e.f_)({
            behaviors: [e.s],
            pageProperties: n.b,
            initProperties: {
                selectOptIndex: -1,
                kttMallActivityNo: '',
                discountActivityNo: ''
            },
            data: {
                SELECT_NULL_DISCOUNT_INDEX: -1,
                DISCOUNT_ACTIVITY_MAX_NUM: 20,
                canEdit: false,
                showDeleteConfirmDialog: false,
                selectIndex: -1,
                discountList: [],
                selectItemUsedGoodsNum: 0
            },
            methods: {
                onSign(i) {
                    var { canEdit: n = '', discount_activity_no: o = '', collection_activity_no: s } = i || {};
                    this.kttMallActivityNo = s || '';
                    this.discountActivityNo = o;
                    this.s({
                        canEdit: !!n
                    });
                    e.J.cancel(96);
                    e.J.listen(96, (i) => {
                        var { discountActivity: e = {}, index: n } = i;
                        var { discountList: o = [], canEdit: s = false } = this;
                        s || (e = c(e));
                        var a = n >= 0 && n < o.length ? n : o.length;
                        this.s(t(t({}, 'discountList[' + a + ']', e), 'selectIndex', a));
                    });
                    this.N5();
                },
                onUnload() {
                    e.J.cancel(96);
                },
                handleSelect(t) {
                    var { index: i } = (0, e.g)(t);
                    if (i !== this.selectIndex) {
                        this.s({
                            selectIndex: i
                        });
                    }
                },
                handleDelete(t) {
                    var { index: i } = (0, e.g)(t);
                    var { discountList: n = [] } = this;
                    if (i >= 0 && i < n.length) {
                        this.selectOptIndex = i;
                        this.s({
                            showDeleteConfirmDialog: true,
                            selectItemUsedGoodsNum: n[i].goodsNum
                        });
                    }
                },
                handleSubmit() {
                    var { discountList: i = [], selectIndex: n } = this;
                    if (this.$query.canEdit) {
                        return (0, e.dy)();
                    }
                    var o =
                        n >= 0 && n < i.length
                            ? (function (i) {
                                  var { promotionName: e = '', promotionEventSn: n = '', promotionType: o, discountInfoList: s = [] } = i;
                                  return {
                                      promotionEventName: e,
                                      promotionEventSn: n,
                                      discountInfoMap: t({}, o, s)
                                  };
                              })(i[n])
                            : {};
                    e.J.trigger(94, o);
                    (0, e.dy)();
                },
                N3(i) {
                    var { path: n } = (0, e.g)(i);
                    this.s(t({}, n, false));
                },
                N5: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_shop/shop_coupon/list',
                                $c: true,
                                $s: true,
                                $e: false,
                                data: {
                                    activityNo: that.kttMallActivityNo
                                }
                            })
                            .catch(e.e),
                        function (i) {
                            var { promotionInfoList: e = [] } = (i || {}).result || {};
                            var n = e.findIndex((i) => i.promotionEventSn === that.discountActivityNo);
                            that.s({
                                discountList: e.map(c),
                                selectIndex: n
                            });
                        }
                    );
                }),
                N6() {
                    this.s({
                        canEdit: true
                    });
                },
                N7() {
                    var { discountList: t = [] } = this;
                    if (this.selectOptIndex >= 0 && this.selectOptIndex < t.length) {
                        this.$baseRequest({
                            url: '/api/ktt_shop/shop_coupon/delete',
                            $c: true,
                            $s: true,
                            $e: false,
                            data: {
                                activityNo: this.kttMallActivityNo,
                                promotionEventSn: t[this.selectOptIndex].promotionEventSn
                            }
                        }).then(() => {
                            t.splice(this.selectOptIndex, 1);
                            this.s({
                                discountList: t,
                                selectIndex: -1
                            });
                            (0, e.h)({
                                title: '删除成功',
                                icon: 'none'
                            });
                        });
                    }
                },
                N8(t) {
                    var { index: i, edit: n } = (0, e.g)(t);
                    var { discountList: o = [] } = this;
                    var c = o.filter((t) => t.isHomepageShow).map((t) => t.promotionEventSn);
                    if (n) {
                        if (i >= 0 && i < o.length) {
                            var a = o[i].promotionEventSn;
                            e.J.trigger(95, {
                                discountActivity: o[i],
                                index: i
                            });
                            (0, e.O)({
                                url: e.L.mallDiscountEdit,
                                params: {
                                    collection_activity_no: this.kttMallActivityNo,
                                    discount_activity_no: a,
                                    isEdit: '1',
                                    can_home_show: c.length < s.S || c.includes(a) ? '1' : ''
                                }
                            });
                        }
                    } else {
                        if (o.length >= 20) {
                            return (0, e.h)({
                                title: '最多设置20个店铺满减优惠',
                                icon: 'none'
                            });
                        }
                        (0, e.O)({
                            url: e.L.mallDiscountEdit,
                            params: {
                                collection_activity_no: this.kttMallActivityNo,
                                can_home_show: c.length < s.S ? '1' : ''
                            }
                        });
                    }
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageMallToB/pages/mallDiscountList/mallDiscountList.js'
    }
);
require('./packageMallToB/pages/mallDiscountList/mallDiscountList.js');
