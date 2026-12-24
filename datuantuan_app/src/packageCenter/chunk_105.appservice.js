$gwx8_XC_8 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_8 || [];
        function gz$gwx8_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'step']],
                        [[6], [[7], [3, 'STEP']], [3, 'create']]
                    ],
                    [1, '订阅红包'],
                    [1, '订阅红包历史记录']
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'step']],
                    [[6], [[7], [3, 'STEP']], [3, 'create']]
                ]);
                Z([3, 'dho']);
                Z([[6], [[7], [3, 'endList']], [3, 'length']]);
                Z([[6], [[7], [3, 'usingList']], [3, 'length']]);
                Z([[7], [3, 'usingList']]);
                Z([3, 'index']);
                Z([[9], [[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'index', [[7], [3, 'index']]]], [[8], 'using', [1, true]]]);
                Z([3, 'packet']);
                Z([[7], [3, 'endList']]);
                Z(z[8]);
                Z([[9], [[8], 'item', [[7], [3, 'item']]], [[8], 'index', [[7], [3, 'index']]]]);
                Z(z[10]);
                Z(z[10]);
                Z([[7], [3, 'showConfirmRedPacketModal']]);
                Z([3, 'cancelPacketModal']);
                Z([3, 'submit']);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [[6], [[7], [3, 'RED_TYPE']], [3, 'MALL']]
                ]);
                Z([[7], [3, 'everyAmount']]);
                Z([[7], [3, 'packetNumber']]);
                Z([[7], [3, 'payAmount']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_8 = true;
        var x = ['./packageCenter/pages/subscribeRedPacket/subscribeRedPacket.wxml', '../../a/h/a.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['packet'] = function (e, s, r, gg) {
            var z = gz$gwx8_XC_8_1();
            var b = x[0] + ':packet';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCenter/pages/subscribeRedPacket/subscribeRedPacket.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_8_1();
            var oD8 = _n('r');
            _rz(z, oD8, 'style', 0, e, s, gg);
            var fG8 = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(oD8, fG8);
            var xE8 = _v();
            _(oD8, xE8);
            if (_oz(z, 3, e, s, gg)) {
                xE8.wxVkey = 1;
                var cH8 = _n('v');
                _rz(z, cH8, 'class', 4, e, s, gg);
                var hI8 = _v();
                _(cH8, hI8);
                if (_oz(z, 5, e, s, gg)) {
                    hI8.wxVkey = 1;
                }
                var oJ8 = _v();
                _(cH8, oJ8);
                if (_oz(z, 6, e, s, gg)) {
                    oJ8.wxVkey = 1;
                    var cK8 = _v();
                    _(oJ8, cK8);
                    var oL8 = function (aN8, lM8, tO8, gg) {
                        var bQ8 = _v();
                        _(tO8, bQ8);
                        var oR8 = _oz(z, 10, aN8, lM8, gg);
                        var xS8 = _gd(x[0], oR8, e_, d_);
                        if (xS8) {
                            var oT8 = _1z(z, 9, aN8, lM8, gg) || {};
                            var cur_globalf = gg.f;
                            bQ8.wxXCkey = 3;
                            xS8(oT8, oT8, bQ8, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(oR8, x[0], 4, 448);
                        }
                        return tO8;
                    };
                    cK8.wxXCkey = 2;
                    _2z(z, 7, oL8, e, s, gg, cK8, 'item', 'index', 'index');
                    var fU8 = _n('t');
                    _(oJ8, fU8);
                } else {
                    oJ8.wxVkey = 2;
                    var cV8 = e_[x[0]].j;
                    _ic(x[1], e_, x[0], e, s, oJ8, gg);
                    var hW8 = _n('t');
                    _(oJ8, hW8);
                    cV8.pop();
                }
                var oX8 = _n('t');
                _(cH8, oX8);
                hI8.wxXCkey = 1;
                oJ8.wxXCkey = 1;
                oJ8.wxXCkey = 3;
                oJ8.wxXCkey = 3;
                _(xE8, cH8);
            } else {
                xE8.wxVkey = 2;
                var cY8 = _v();
                _(xE8, cY8);
                var oZ8 = function (a28, l18, t38, gg) {
                    var b58 = _v();
                    _(t38, b58);
                    var o68 = _oz(z, 14, a28, l18, gg);
                    var x78 = _gd(x[0], o68, e_, d_);
                    if (x78) {
                        var o88 = _1z(z, 13, a28, l18, gg) || {};
                        var cur_globalf = gg.f;
                        b58.wxXCkey = 3;
                        x78(o88, o88, b58, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(o68, x[0], 6, 130);
                    }
                    return t38;
                };
                cY8.wxXCkey = 2;
                _2z(z, 11, oZ8, e, s, gg, cY8, 'item', 'index', 'index');
            }
            var oF8 = _v();
            _(oD8, oF8);
            if (_oz(z, 16, e, s, gg)) {
                oF8.wxVkey = 1;
                var f98 = _mz(z, 'j7', ['bind:cancel', 17, 'bind:submit', 1, 'isFromMall', 2, 'oneAmount', 3, 'packetNum', 4, 'totalAmount', 5], [], e, s, gg);
                _(oF8, f98);
            }
            xE8.wxXCkey = 1;
            xE8.wxXCkey = 3;
            oF8.wxXCkey = 1;
            oF8.wxXCkey = 3;
            _(r, oD8);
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
                g = '$gwx8_XC_8';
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
    $gwx8_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/subscribeRedPacket/subscribeRedPacket.wxml'] = [$gwx8_XC_8, './packageCenter/pages/subscribeRedPacket/subscribeRedPacket.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/subscribeRedPacket/subscribeRedPacket.wxml'] = $gwx8_XC_8('./packageCenter/pages/subscribeRedPacket/subscribeRedPacket.wxml');
}
__wxRoute = 'packageCenter/pages/subscribeRedPacket/subscribeRedPacket';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/subscribeRedPacket/subscribeRedPacket.js';
define(
    'packageCenter/pages/subscribeRedPacket/subscribeRedPacket.js',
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
        var e = require('../../../c');
        var a = require('../../$/a5');
        var r = require('../../c');
        var s = require('../../$/gf');
        var n = require('../../$/ge');
        var i = require('../../$/cj');
        var o = {
            using: 0,
            end: 1
        };
        var u = {
            create: 1,
            showEnd: 2
        };
        var c = {
            kttPacketEle: 4607553,
            mallPacketEle: 4607554,
            detailRecord: 4607630
        };
        (0, a.p)({
            pageProperties: r.dh,
            mixins: [i.c, r.aB],
            trackingInfo: c,
            data: {
                STATUS: o,
                everyAmount: '',
                packetNumber: '',
                payAmount: 0,
                usingList: [],
                endList: [],
                step: u.create,
                STEP: u,
                shareType: 10001,
                userInfo: {},
                $gray: {
                    mallRedPacketAmount: n.G.MAX_AMOUNT,
                    packetAmountLimit: {}
                }
            },
            onLoad() {
                var t = +this.$query.red_account_type || s.R.MALL;
                this.isFromCommunityChainDetail = this.$query.is_from_community_chain_detail;
                this.type = t;
                this.setData({
                    type: t
                });
                this.getSubscribeData();
            },
            getSubscribeData: (0, e._)(function () {
                var that = this;
                return (0, e.f)(
                    (0, e.b)(
                        t(
                            t({}, r.di),
                            {},
                            {
                                data: {
                                    type: that.type
                                }
                            }
                        )
                    ).catch(() => {
                        (0, e.dy)();
                    }),
                    function (t) {
                        if (t && t.result) {
                            var { packetInfos: r = [] } = t.result || {};
                            var s = [];
                            var n = [];
                            (r || []).forEach((t) => {
                                t.createdTime = e.N.formatTime(t.createdTime / 1000, 'YYYY/MM/dd hh:mm');
                                if (t.status === o.using) {
                                    s.push(t);
                                } else {
                                    n.push(t);
                                }
                            });
                            that.setData({
                                usingList: s,
                                endList: n
                            });
                            that.prePareSharePocket();
                        }
                    }
                );
            }),
            prePareSharePocket() {
                var { scene_user_no: t = '' } = this.$query;
                this.$prepareShare(
                    {
                        cardMsgFromServer: {
                            path: e.L.captain,
                            shareScene: 10001,
                            params: {
                                user_no: t || this.userInfo.userNo,
                                is_auto_subscribe: 1,
                                owner_user_no: t || this.userInfo.userNo
                            }
                        }
                    },
                    10001
                );
            },
            onShareAppMessage(t) {
                var { type: a } = (0, e.gb)(t);
                var r = this.$share({
                    type: a
                });
                r.title = r.title || '邀你来订阅啦～';
                r.imageUrl = r.imageUrl || 'https://promotion.pddpic.com/promo/ktt/wx/eb91.jpeg';
                return r;
            },
            changeAmount(t) {
                var e = (parseFloat(t.detail.value, 10) || 0) * (parseFloat(this.packetNumber, 10) || 0);
                this.setData({
                    everyAmount: t.detail.value,
                    payAmount: Math.round(100 * e) / 100
                });
            },
            changeAmountBlur(t) {
                var a;
                var r = t.detail.value;
                var { packetAmountLimit: i, mallRedPacketAmount: o } = this.$gray;
                var u = parseFloat(i.packetMinAmount) / 100 || 0;
                var c = parseFloat(i.packetMaxAmount) / 100 || 0;
                if (this.type === s.R.MALL) {
                    u = n.G.MIN_AMOUNT;
                    c = o || n.G.MAX_AMOUNT;
                }
                if (/^\d+(\.\d{1,2})?$/.test(r)) {
                    u >= 0 && parseFloat(r, 10) < u ? (a = '输入金额不能小于' + u + '元') : c && parseFloat(r, 10) > c && (a = '输入金额不能大于' + c + '元');
                } else {
                    a = '输入金额不正确';
                }
                if (a) {
                    (0, e.h)({
                        title: a,
                        icon: 'none'
                    });
                }
                var p = (parseFloat(r, 10) || 0) * (parseFloat(this.packetNumber, 10) || 0);
                this.setData({
                    everyAmount: t.detail.value,
                    payAmount: Math.round(100 * p) / 100
                });
            },
            changeNumber(t) {
                var { value: e } = t.detail;
                var a = (parseFloat(e, 10) || 0) * (parseFloat(this.everyAmount, 10) || 0);
                this.setData({
                    packetNumber: t.detail.value,
                    payAmount: Math.round(100 * a) / 100
                });
            },
            changeNumberBlur(t) {
                var e;
                var a = t.detail.value;
                var { type: r } = this;
                /^\d+$/.test(a) ? r === s.R.MALL && parseFloat(a, 10) > n.G.MAX_NUM && (e = '红包数量不能大于' + n.G.MAX_NUM + '个') : (e = '红包应该为整数个');
                if (e) {
                    this.$showToast({
                        title: e
                    });
                }
                var i = (parseFloat(a, 10) || 0) * (parseFloat(this.everyAmount, 10) || 0);
                this.setData({
                    packetNumber: t.detail.value,
                    payAmount: Math.round(100 * i) / 100
                });
            },
            setEndStatus: (0, e._)(function (a) {
                var that = this;
                var { index: i } = (0, e.g)(a);
                var u = {
                    content: '确定结束当前订阅红包吗？',
                    cancelText: '取消',
                    confirmText: '确定结束',
                    confirmColor: '#07C160'
                };
                if (that.type === s.R.LIMITED_TIME) {
                    u.title = '确定结束当前订阅红包吗？';
                    u.content = '限时红包未发完的金额将不会退还至账户';
                }
                return (0, e.f)(e.w.showModal(u), function (a) {
                    return (0, e.d)(
                        function () {
                            if (a.confirm) {
                                var { usingList: s, endList: u } = that;
                                var c = s[i] || {};
                                var { eventNo: p } = c;
                                return (0, e.f)(
                                    (0, e.b)(
                                        t(
                                            t({}, r.s),
                                            {},
                                            {
                                                data: {
                                                    event_no: p
                                                }
                                            }
                                        )
                                    ).catch(e.e),
                                    function (t) {
                                        if (t && t.result) {
                                            (0, e.h)({
                                                title: '订阅红包已结束',
                                                icon: 'none'
                                            });
                                            c.status = o.end;
                                            s.splice(i, 1);
                                            u.push(c);
                                            that.setData({
                                                usingList: s,
                                                endList: u
                                            });
                                        }
                                    }
                                );
                            }
                        },
                        function () {
                            (0, e.y)({
                                page_el_sn: r.az.endSubscribeRedBtnEle
                            });
                        }
                    );
                });
            }),
            submit: (0, e._)(function () {
                var that = this;
                if (!that.creating) {
                    var i;
                    var { everyAmount: o, packetNumber: u, type: c } = that;
                    var { packetAmountLimit: p, mallRedPacketAmount: l } = that.$gray;
                    var d = parseFloat(p.packetMinAmount) / 100 || 0;
                    var m = parseFloat(p.packetMaxAmount) / 100 || 0;
                    if (c === s.R.MALL) {
                        d = n.G.MIN_AMOUNT;
                        m = l || n.G.MAX_AMOUNT;
                    }
                    /^\d+(\.\d{1,2})?$/.test(o)
                        ? d >= 0 && parseFloat(o, 10) < d
                            ? ((i = '输入金额不能小于' + d + '元'),
                              that.setData({
                                  payAmount: d * u,
                                  everyAmount: d
                              }))
                            : m && parseFloat(o, 10) > m
                            ? ((i = '输入金额不能大于' + m + '元'),
                              c === s.R.MALL && (i += ',如需提额请联系客服'),
                              that.setData({
                                  payAmount: m * u,
                                  everyAmount: m
                              }))
                            : (!/^\d+$/.test(u) || parseFloat(u, 10) < 1) && (i = '输入红包个数不正确')
                        : (i = '输入金额不正确');
                    c !== s.R.MALL || i || (parseFloat(u, 10) > n.G.MAX_NUM && (i = '红包数量不能大于' + n.G.MAX_NUM + '个'));
                    if (!i) {
                        that.creating = true;
                        return (0, e.f)(
                            (0, e.b)(
                                t(
                                    t({}, r.dj),
                                    {},
                                    {
                                        data: {
                                            packet_amount: Math.round(100 * parseFloat(o, 10)),
                                            packet_num: parseFloat(u, 10) || 0,
                                            type: c
                                        }
                                    }
                                )
                            ).catch(e.e),
                            function (t) {
                                that.creating = false;
                                if (t && t.result) {
                                    if (that.cancelPacketModal) {
                                        that.cancelPacketModal();
                                    }
                                    var { couponAmount: s, sendNum: n, totalNum: i, usedNum: o, status: u, eventNo: c } = t.result;
                                    var { usingList: p } = that;
                                    that.setData({
                                        usingList: p.concat({
                                            couponAmount: s,
                                            sendNum: n,
                                            totalNum: i,
                                            usedNum: o,
                                            status: u,
                                            eventNo: c
                                        })
                                    });
                                    (0, e.h)({
                                        title: '创建红包成功',
                                        icon: 'none'
                                    });
                                    if (that.isFromCommunityChainDetail) {
                                        e.J.trigger(295);
                                    }
                                    that.prePareSharePocket();
                                }
                                (0, e.y)({
                                    page_el_sn: r.az.createSubscribeRedBtnEle
                                });
                            }
                        );
                    }
                    (0, e.h)({
                        title: i,
                        icon: 'none'
                    });
                }
            }),
            goToReceive() {
                (0, e.y)({
                    page_el_sn: r.az.obtainMoreRedBtnEle
                });
                e.J.trigger(161, {
                    receive: true
                });
                (0, e.dy)();
            },
            lookDetail() {
                this.setData({
                    step: u.showEnd
                });
                this.$impr({
                    page_el_sn: c.detailRecord
                });
            },
            handleBack() {
                var { step: t } = this;
                t === u.showEnd
                    ? this.setData({
                          step: u.create
                      })
                    : (0, e.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/subscribeRedPacket/subscribeRedPacket.js'
    }
);
require('./packageCenter/pages/subscribeRedPacket/subscribeRedPacket.js');
