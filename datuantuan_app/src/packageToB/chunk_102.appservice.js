$gwx7_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_5 || [];
        function gz$gwx7_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '奖励有效期']);
                Z([3, 'br4']);
                Z([3, 'body']);
                Z([3, 'type']);
                Z([[7], [3, 'validTimeTypeList']]);
                Z([3, 'index']);
                Z([3, 'onSelect']);
                Z([3, 'fl1']);
                Z([[7], [3, 'type']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeType']],
                    [[7], [3, 'type']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1;
        }
        function gz$gwx7_XC_5_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[6], [[7], [3, 'TITLE']], [[7], [3, 'settingType']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'settingType']],
                    [[6], [[7], [3, 'SETTING_TYPE']], [3, 'AWARDS']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'settingType']],
                    [[6], [[7], [3, 'SETTING_TYPE']], [3, 'LIMIT']]
                ]);
                Z([1, 164]);
                Z([[7], [3, 'validTimeType']]);
                Z([3, 'handleValidTimeTypeChange']);
                Z([3, 'toggleValidTimeSettingPanel']);
                Z([[7], [3, 'showValidTimeSettingPanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_5 = true;
        var x = ['./packageToB/pages/shareOrderSettings/c/a.wxml', './packageToB/pages/shareOrderSettings/shareOrderSettings.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_5_1();
            var bSK = _mz(z, 'p', ['slow', -1, 'bindclose', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var oTK = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var xUK = _v();
            _(oTK, xUK);
            var oVK = function (cXK, fWK, hYK, gg) {
                var c1K = _mz(z, 'v', ['bindtap', 8, 'class', 1, 'data-type', 2], [], cXK, fWK, gg);
                var o2K = _v();
                _(c1K, o2K);
                if (_oz(z, 11, cXK, fWK, gg)) {
                    o2K.wxVkey = 1;
                }
                o2K.wxXCkey = 1;
                _(hYK, c1K);
                return hYK;
            };
            xUK.wxXCkey = 2;
            _2z(z, 6, oVK, e, s, gg, xUK, 'type', 'index', 'index');
            _(bSK, oTK);
            _(r, bSK);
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
            var z = gz$gwx7_XC_5_2();
            var a4K = _n('r');
            _rz(z, a4K, 'style', 0, e, s, gg);
            var b7K = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(a4K, b7K);
            var t5K = _v();
            _(a4K, t5K);
            if (_oz(z, 2, e, s, gg)) {
                t5K.wxVkey = 1;
                var o8K = _n('u_');
                _(t5K, o8K);
            }
            var e6K = _v();
            _(a4K, e6K);
            if (_oz(z, 3, e, s, gg)) {
                e6K.wxVkey = 1;
            }
            var x9K = _n('t');
            _rz(z, x9K, 'deltaHeight', 4, e, s, gg);
            _(a4K, x9K);
            var o0K = _n('t');
            _(a4K, o0K);
            var fAL = _mz(z, 'va', ['activeType', 5, 'bindchange', 1, 'bindclose', 2, 'show', 3], [], e, s, gg);
            _(a4K, fAL);
            t5K.wxXCkey = 1;
            t5K.wxXCkey = 3;
            e6K.wxXCkey = 1;
            _(r, a4K);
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
                g = '$gwx7_XC_5';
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
    $gwx7_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/shareOrderSettings/c/a.wxml'] = [$gwx7_XC_5, './packageToB/pages/shareOrderSettings/c/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/shareOrderSettings/c/a.wxml'] = $gwx7_XC_5('./packageToB/pages/shareOrderSettings/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/shareOrderSettings/shareOrderSettings.wxml'] = [$gwx7_XC_5, './packageToB/pages/shareOrderSettings/shareOrderSettings.wxml'];
} else {
    __wxAppCode__['packageToB/pages/shareOrderSettings/shareOrderSettings.wxml'] = $gwx7_XC_5('./packageToB/pages/shareOrderSettings/shareOrderSettings.wxml');
}
__wxRoute = 'packageToB/pages/shareOrderSettings/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/shareOrderSettings/c/a.js';
define(
    'packageToB/pages/shareOrderSettings/c/a.js',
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

        var e = require('../../../../c');
        var t = require('../../../c');
        (0, e.p)({
            p: {
                show: Boolean,
                activeType: String
            },
            d: {
                VALID_TIME_TYPE_DESC: t.e8,
                validTimeTypeList: [t.e7.IN_30_DAYS, t.e7.IN_14_DAYS, t.e7.IN_7_DAYS, t.e7.NO_LIMIT]
            },
            m: {
                close() {
                    this.t('close');
                },
                onSelect(t) {
                    var { type: i } = (0, e.g)(t);
                    this.t('change', {
                        type: i
                    });
                    this.close();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/shareOrderSettings/c/a.js'
    }
);
require('./packageToB/pages/shareOrderSettings/c/a.js');
__wxRoute = 'packageToB/pages/shareOrderSettings/shareOrderSettings';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/shareOrderSettings/shareOrderSettings.js';
define(
    'packageToB/pages/shareOrderSettings/shareOrderSettings.js',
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
        var i = require('../../../@babel/runtime/a');
        var t = require('../../../c');
        var a = require('../../$/a5');
        var r = require('../../c');
        var n = require('../../$/id');
        var d = [
            {
                picUrl: (0, t.u)('wx/fe5a'),
                text: '邀请团员晒单'
            },
            {
                picUrl: (0, t.u)('wx/0a7a'),
                text: '团员分享晒单到群'
            },
            {
                picUrl: (0, t.u)('wx/484d'),
                text: '群成员跟团购买'
            }
        ];
        (0, a.p)({
            pageProperties: r.e4,
            data: {
                TITLE: i(i({}, r.dW.AWARDS, '晒单奖励设置'), r.dW.LIMIT, '晒单要求设置'),
                SETTING_TYPE: {
                    AWARDS: r.dW.AWARDS,
                    LIMIT: r.dW.LIMIT
                },
                SHARE_ORDER_DESC: d,
                COMMENTS_LIMIT_OPTIONS: r.e5,
                PIC_LIMIT_OPTIONS: r.e6,
                SHARE_ORDER_PRIZE_TYPE: n.S,
                settingType: r.dW.AWARDS,
                commentsLimitIndex: 1,
                picLimitIndex: 2,
                shareOrderPrizeType: n.S.NO_PRIZE,
                shareOrderPrizeYuan: '',
                showValidTimeSettingPanel: false,
                validTimeType: r.e7.NO_LIMIT,
                VALID_TIME_TYPE_DESC: r.e8
            },
            onLoad() {
                this.initQuery();
                this.initData();
            },
            initQuery() {
                var { type: e, is_modify_share_order_settings: i } = this.$query;
                this.isModifyShareOrderSettings = '1' === i;
                this.setData({
                    settingType: e || r.dW.AWARDS
                });
            },
            initData() {
                this.loadOrderCommentsConfig();
            },
            loadOrderCommentsConfig: (0, t._)(function () {
                var that = this;
                return (0, t.f)((0, r.dZ)().catch(t.e), function (i) {
                    if (i && i.success) {
                        var { wordNumBottomLimit: t = 0, picNumBottomLimit: a = 0, awardInfo: r = {} } = i.result || {};
                        that.refillOrderCommentsConfig({
                            wordNumBottomLimit: t,
                            picNumBottomLimit: a,
                            awardInfo: r
                        });
                    }
                });
            }),
            refillOrderCommentsConfig(e) {
                var { wordNumBottomLimit: i, picNumBottomLimit: a, awardInfo: d } = e;
                var s = {};
                s.commentsLimitIndex = (0, r.dX)(i).index || 0;
                s.picLimitIndex = (0, r.dY)(a).index || 0;
                var { awardType: o, redPacketAmount: m, limitTime: u } = d || {};
                var h = r.e7.NO_LIMIT;
                if (u && 30 === Math.floor(u / 24 / 60 / 60 / 1000)) {
                    h = r.e7.IN_30_DAYS;
                }
                if (u && 14 === Math.floor(u / 24 / 60 / 60 / 1000)) {
                    h = r.e7.IN_14_DAYS;
                }
                if (u && 7 === Math.floor(u / 24 / 60 / 60 / 1000)) {
                    h = r.e7.IN_7_DAYS;
                }
                s.shareOrderPrizeType = o;
                s.shareOrderPrizeYuan = o === n.S.HAS_PRIZE ? t.N.price(m, 100) : '';
                s.validTimeType = h;
                this.setData(s);
            },
            handleChangeCommentsLimit(e) {
                var { value: i = '0' } = (0, t.g)(e);
                this.$click({
                    page_el_sn: 4863495
                });
                this.setData({
                    commentsLimitIndex: parseInt(i, 10)
                });
            },
            handleChangePicLimit(e) {
                var { value: i = '0' } = (0, t.g)(e);
                this.$click({
                    page_el_sn: 4863496
                });
                this.setData({
                    picLimitIndex: parseInt(i, 10)
                });
            },
            handleSwitchShareOrderPrizeConfig(i) {
                var { type: a = n.S.NO_PRIZE } = (0, t.g)(i);
                if (this.shareOrderPrizeType !== a) {
                    var r;
                    this.$click({
                        page_el_sn: ((r = a), r === n.S.NO_PRIZE ? 4863498 : r === n.S.HAS_PRIZE ? 4863499 : void 0)
                    });
                    var d = {};
                    if (a === n.S.NO_PRIZE) {
                        d.shareOrderPrizeYuan = '';
                    }
                    this.setData(
                        e(
                            e({}, d),
                            {},
                            {
                                shareOrderPrizeType: a
                            }
                        )
                    );
                }
            },
            handleInputShareOrderPrize(e) {
                var { value: i = '' } = (0, t.g)(e);
                this.setData({
                    shareOrderPrizeYuan: i
                });
                var a = Math.round(100 * (parseFloat(this.shareOrderPrizeYuan) || 0));
                this.validRedPacketAmount(a);
            },
            handleSubmitConfigs: (0, t._)(function () {
                var e = false;
                var that = this;
                that.$click({
                    page_el_sn: 4863501
                });
                var a;
                var { settingType: d, shareOrderPrizeType: s, shareOrderPrizeYuan: o, commentsLimitIndex: m, picLimitIndex: u, validTimeType: h } = that;
                return (0, t.d)(
                    function () {
                        if (d === r.dW.AWARDS) {
                            var l = {
                                awardType: s || n.S.NO_PRIZE
                            };
                            if (s === n.S.HAS_PRIZE) {
                                var c = Math.round(100 * (parseFloat(o) || 0));
                                if (!c) {
                                    that.$showToast({
                                        title: '请输入团长红包奖励'
                                    });
                                    return void (e = true);
                                }
                                if (!that.validRedPacketAmount(c)) {
                                    return void (e = true);
                                }
                                var I = null;
                                if (h === r.e7.IN_30_DAYS) {
                                    I = 2592000000;
                                }
                                if (h === r.e7.IN_14_DAYS) {
                                    I = 1209600000;
                                }
                                if (h === r.e7.IN_7_DAYS) {
                                    I = 604800000;
                                }
                                Object.assign(l, {
                                    redPacketAmount: c,
                                    limitTime: I
                                });
                            }
                            return (0, t.f)(
                                (0, r.e9)({
                                    data: {
                                        awardInfo: l
                                    }
                                }).catch(t.e),
                                function (e) {
                                    a = e;
                                }
                            );
                        }
                        return (0, t.D)(function () {
                            if (d === r.dW.LIMIT) {
                                return (0, t.f)(
                                    (0, r.ea)({
                                        data: {
                                            wordNumBottomLimit: r.e5[m || 0].value || 0,
                                            picNumBottomLimit: r.e6[u || 0].value || 0
                                        }
                                    }).catch(t.e),
                                    function (e) {
                                        a = e;
                                    }
                                );
                            }
                        });
                    },
                    function (r) {
                        return e
                            ? r
                            : a && a.success
                            ? (that.$showToast({
                                  title: '设置成功'
                              }),
                              (0, t.f)((0, t.cP)(1000), function () {
                                  that.isModifyShareOrderSettings
                                      ? (0, t.dy)()
                                      : (0, t.dz)({
                                            url: t.L.shareOrderManage
                                        });
                              }))
                            : void 0;
                    }
                );
            }),
            validRedPacketAmount: (e) =>
                !(
                    e > 1000 &&
                    ((0, t.h)({
                        title: '单个红包金额最多不超过' + t.N.price(1000, 100) + '元'
                    }),
                    1)
                ),
            toggleValidTimeSettingPanel() {
                this.setData({
                    showValidTimeSettingPanel: !this.showValidTimeSettingPanel
                });
            },
            handleValidTimeTypeChange(e) {
                var { type: i } = (0, t.g)(e);
                if (i !== this.validTimeType) {
                    this.setData({
                        validTimeType: i
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/shareOrderSettings/shareOrderSettings.js'
    }
);
require('./packageToB/pages/shareOrderSettings/shareOrderSettings.js');
