$gwx3_XC_50 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_50 || [];
        function gz$gwx3_XC_50_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '复制订单信息']);
                Z([3, 'a-z']);
                Z([3, 'body']);
                Z([[7], [3, 'optionsList']]);
                Z([3, 'index']);
                Z([3, 'vb']);
                Z([3, 'a6o']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'selectOptionsMap']], [[6], [[7], [3, 'item']], [3, 'type']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_50 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_50 = true;
        var x = ['./mainAsy/a/cb.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_50_1();
            var tMO = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var eNO = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var bOO = _v();
            _(eNO, bOO);
            var oPO = function (oRO, xQO, fSO, gg) {
                var hUO = _mz(z, 'v', ['catch:tap', 7, 'class', 1, 'data-index', 2, 'data-option', 3], [], oRO, xQO, gg);
                var oVO = _n('m');
                _rz(z, oVO, 'select', 11, oRO, xQO, gg);
                _(hUO, oVO);
                _(fSO, hUO);
                return fSO;
            };
            bOO.wxXCkey = 4;
            _2z(z, 5, oPO, e, s, gg, bOO, 'item', 'index', 'index');
            var cWO = _n('t');
            _(eNO, cWO);
            _(tMO, eNO);
            _(r, tMO);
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
                g = '$gwx3_XC_50';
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
    $gwx3_XC_50();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cb.wxml'] = [$gwx3_XC_50, './mainAsy/a/cb.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cb.wxml'] = $gwx3_XC_50('./mainAsy/a/cb.wxml');
}
__wxRoute = 'mainAsy/a/cb';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cb.js';
define(
    'mainAsy/a/cb.js',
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

        Object.defineProperty(exports, '__esModule', {
            value: true
        });
        exports.getOrderDetailToB = a;
        exports.getOrderDetailToC = r;
        var e = require('../../@babel/runtime/w');
        var t = require('../../c');
        function a(a) {
            if (void 0 === a) {
                a = {};
            }
            return (0, t.b)(
                e(
                    {
                        url: '/api/ktt_order/business/query/order_detail',
                        $c: true,
                        $s: true
                    },
                    a
                )
            ).then((e) => (e || {}).result || {});
        }
        function r(a) {
            if (void 0 === a) {
                a = {};
            }
            return (0, t.b)(
                e(
                    e({}, t.fy),
                    {},
                    {
                        convertRequestToSnake: true
                    },
                    a
                )
            ).then((e) => (e || {}).result || {});
        }
        var s = [
            {
                type: 1,
                name: '跟团号'
            },
            {
                type: 2,
                name: '订单编号'
            },
            {
                type: 3,
                name: '订单状态'
            },
            {
                type: 4,
                name: '团员微信昵称'
            },
            {
                type: 5,
                name: '商品信息'
            },
            {
                type: 11,
                name: '快递单号'
            },
            {
                type: 6,
                name: '收货信息'
            },
            {
                type: 7,
                name: '团员备注'
            },
            {
                type: 8,
                name: '团长备注'
            },
            {
                type: 9,
                name: '团长私密备注'
            }
        ];
        var i = [1, 11];
        var n = {
            1: false,
            2: false,
            3: false,
            4: false,
            5: true,
            11: false,
            6: true,
            7: false,
            8: false,
            9: false
        };
        (0, t.p)({
            componentId: t.al.copyOrderPanel,
            p: {
                item: [3, {}],
                orderSn: [
                    0,
                    '',
                    function (e) {
                        if (e) {
                            this.vd(e);
                        }
                    }
                ],
                isB: [2, true]
            },
            d: {
                show: false,
                OPTION_TYPES: {
                    FILTER_CANCEL: 10
                },
                optionsList: [],
                selectOptionsMap: {}
            },
            cloudStorageOptions: {},
            attached() {
                this.s({
                    show: true
                });
                this.u_();
                this.va();
            },
            m: {
                close() {
                    this.t('close');
                },
                u_() {
                    var { item: e } = this;
                    var a = [];
                    if (e.displayType === t.bG.localLifeServer) {
                        a = i;
                    }
                    this.s({
                        optionsList: s.filter((e) => {
                            var { type: t } = e;
                            return -1 === a.indexOf(t);
                        })
                    });
                },
                va: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, t.l),
                                    {},
                                    {
                                        data: {
                                            scene: 7
                                        }
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            var t = {};
                            if (null == e ? void 0 : e.result) {
                                that.cloudStorageOptions = e.result;
                                t = JSON.parse(that.cloudStorageOptions);
                            }
                            that.s({
                                selectOptionsMap: Object.assign({}, n, t)
                            });
                        }
                    );
                }),
                vb(e) {
                    var { selectOptionsMap: a } = this;
                    var { option: r } = (0, t.g)(e);
                    a[r.type] = !a[r.type];
                    this.s({
                        selectOptionsMap: a
                    });
                },
                vc(e) {
                    var { selectOptionsMap: a } = this;
                    var { type: r } = (0, t.g)(e);
                    a[r] = !a[r];
                    this.s({
                        selectOptionsMap: a
                    });
                },
                vd: (0, t._)(function (e) {
                    var s;
                    var that = this;
                    return (0, t.G)(
                        (0, t.o)(function () {
                            return (0, t.d)(
                                function () {
                                    return that.isB
                                        ? (0, t.f)(
                                              a({
                                                  noErrorToast: true,
                                                  data: {
                                                      parentOrderSn: e
                                                  }
                                              }),
                                              function (e) {
                                                  s = e;
                                              }
                                          )
                                        : (0, t.f)(
                                              r({
                                                  noErrorToast: true,
                                                  data: {
                                                      parentOrderSn: e
                                                  }
                                              }),
                                              function (e) {
                                                  s = (s = e) && s.order;
                                              }
                                          );
                                },
                                function () {
                                    if (s && s.activityNo) {
                                        that.s({
                                            item: s
                                        });
                                    }
                                }
                            );
                        }, t.q)
                    );
                }),
                ve() {
                    var { item: e, optionsList: a, selectOptionsMap: r = {} } = this;
                    var s = r[10];
                    return a
                        .filter((e) => r[e.type])
                        .map((a) => {
                            var r = '';
                            switch (a.type) {
                                case 1:
                                    r = '跟团号：' + e.participateNo;
                                    break;
                                case 2:
                                    r = '订单编号：' + e.parentOrderSn;
                                    break;
                                case 3:
                                    r = '订单状态：' + (0, t.fx)(e.aggregateStatus);
                                    break;
                                case 4:
                                    r = '团员微信昵称：' + e.nickName;
                                    break;
                                case 5:
                                    r = (function (e, a) {
                                        var { filterCancel: r = false } = void 0 === a ? {} : a;
                                        return (
                                            '商品信息：\n' +
                                            (e.subOrderList || [])
                                                .map((e) => {
                                                    if (r && e.cancelStatus === t.d8.CANCELLED) {
                                                        return '';
                                                    }
                                                    var a = e.goodsSpecification ? '(' + e.goodsSpecification + ')' : '';
                                                    var s = !r && e.alreadyCancelNumber ? '已取消' + e.alreadyCancelNumber + '件' : '';
                                                    var i = e.verificationNumber ? '已核销' + e.verificationNumber + '件' : '';
                                                    var n = r ? (e.goodsNumber || 0) - (e.alreadyCancelNumber || 0) : e.goodsNumber;
                                                    var o = [s, i].filter((e) => !!e).join(',');
                                                    o = o ? '(含' + o + ')' : '';
                                                    return '' + e.goodsName + a + ' +' + n + o;
                                                })
                                                .filter((e) => !!e)
                                                .join(',\n')
                                        );
                                    })(e, {
                                        filterCancel: s
                                    });
                                    break;
                                case 11:
                                    r = '快递信息：' + ((0, t.fw)(e) || '暂无');
                                    break;
                                case 6:
                                    r = '收货信息：' + (0, t.dj)(e);
                                    break;
                                case 7:
                                    r = '团员备注：' + (e.buyerMemo || '暂无');
                                    break;
                                case 8:
                                    r = '团长备注：' + (e.businessNote || '暂无');
                                    break;
                                case 9:
                                    r = '团长私密备注：' + (e.secretRemark || '暂无');
                            }
                            return r;
                        });
                },
                or() {
                    var e = this.ve();
                    if (e && e.length) {
                        var a = e.reduce((e, t) => (t && (e = e + '\n' + t), e));
                        this.vf();
                        (0, t.P)({
                            data: a
                        }).then(() => {
                            this.close();
                        });
                    }
                },
                vf() {
                    var { selectOptionsMap: a } = this;
                    var r = Object.keys(a)
                        .filter((e) => a[e])
                        .reduce((e, t) => ((e[t] = true), e), {});
                    var s = JSON.stringify(r);
                    if (s !== this.cloudStorageOptions) {
                        this.$baseRequest(
                            e(
                                e({}, t.m),
                                {},
                                {
                                    data: {
                                        scene: 7,
                                        value: s
                                    }
                                }
                            )
                        );
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cb.js'
    }
);
require('./mainAsy/a/cb.js');
