$gwx19_XC_33 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_33 || [];
        function gz$gwx19_XC_33_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_33_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_33_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_33_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isEdit']],
                    [1, '编辑主页'],
                    [1, '创建主页']
                ]);
                Z([[7], [3, 'stepsList']]);
                Z([[7], [3, 'antiOptions']]);
                Z([3, 'handleImgChange']);
                Z([[7], [3, 'editInfo']]);
                Z([3, '8']);
                Z([3, '116']);
                Z(z[7]);
                Z([[7], [3, 'isShowAddLabelDialog']]);
                Z([[7], [3, 'IntroMediaType']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'onUpdateLabel']);
                Z([3, 'isShowAddLabelDialog']);
                Z([[7], [3, 'imageContentList']]);
                Z([[7], [3, 'imageContentMap']]);
                Z([3, '1']);
                Z([1, 6]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_33_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_33_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_33 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_33 = true;
        var x = ['./packageHelpSell/pages/helpSellCircle/helpSellCircle.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_33_1();
            var oR7 = _n('r');
            _rz(z, oR7, 'style', 0, e, s, gg);
            var oT7 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oR7, oT7);
            var lU7 = _n('n9');
            _rz(z, lU7, 'list', 2, e, s, gg);
            _(oR7, lU7);
            var aV7 = _mz(z, 'cr', ['anti', -1, 'antiOptions', 3, 'bind:onImgChange', 1, 'data', 2, 'itemBorderRadius', 3, 'itemHeight', 4, 'itemWidth', 5], [], e, s, gg);
            _(oR7, aV7);
            var tW7 = _n('t');
            _(oR7, tW7);
            var cS7 = _v();
            _(oR7, cS7);
            if (_oz(z, 9, e, s, gg)) {
                cS7.wxVkey = 1;
                var eX7 = _mz(
                    z,
                    'h6',
                    ['show', -1, 'MediaType', 10, 'bind:close', 1, 'bind:onSelected', 2, 'data-path', 3, 'imageContentList', 4, 'imageContentMap', 5, 'scene', 6, 'textLength', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(cS7, eX7);
            }
            cS7.wxXCkey = 1;
            cS7.wxXCkey = 3;
            _(r, oR7);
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
                g = '$gwx19_XC_33';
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
    $gwx19_XC_33();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellCircle/helpSellCircle.wxml'] = [$gwx19_XC_33, './packageHelpSell/pages/helpSellCircle/helpSellCircle.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellCircle/helpSellCircle.wxml'] = $gwx19_XC_33('./packageHelpSell/pages/helpSellCircle/helpSellCircle.wxml');
}
__wxRoute = 'packageHelpSell/pages/helpSellCircle/helpSellCircle';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellCircle/helpSellCircle.js';
define(
    'packageHelpSell/pages/helpSellCircle/helpSellCircle.js',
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
        var t = require('../../$/a5');
        var n = require('../../c');
        var a = require('../../$/gx');
        (0, t.p)({
            pageProperties: n.a0,
            mixins: [e.gl],
            data: {
                stepsList: ['基本介绍设置', '推荐团长设置'],
                editInfo: {},
                antiOptions: {
                    routeType: e.R.BATCH_CONTENT_CHECK,
                    type: e.c.QR_CODE_CHECK
                },
                promiseLabels: [],
                personIntro: [],
                helpSellIntro: [],
                IntroMediaType: a.I,
                imageContentMap: {
                    default: {
                        type: a.I.LABEL,
                        contentList: []
                    }
                },
                imageContentList: ['default'],
                isEdit: false
            },
            onLoad() {
                var { is_edit: e } = this.$query;
                this.setData({
                    isEdit: !!e
                });
                this.getInfo();
            },
            getInfo() {
                var t = {};
                this.$baseRequest({
                    url: '/api/ktt_gateway/rec_owner_group/query_hsell_circle_intro',
                    method: 'POST',
                    $c: true
                }).then((a) => {
                    var {
                        result: { helpSellCircleIntroVolist: i }
                    } = a;
                    i.forEach((a) => {
                        var { scene: i, textImg: s } = a;
                        if (i === n.a1.CODE) {
                            Object.assign(t, {
                                editInfo: {
                                    url: (0, e.k)(s, '[0].contentList[0]') || ''
                                }
                            });
                        } else {
                            if (i === n.a1.PROMISE) {
                                Object.assign(t, {
                                    promiseLabels: (0, e.k)(s, '[0].contentList') || []
                                });
                            } else {
                                i === n.a1.PERSONAL
                                    ? Object.assign(t, {
                                          personIntro: s
                                      })
                                    : i === n.a1.HELPSELL &&
                                      Object.assign(t, {
                                          helpSellIntro: s
                                      });
                            }
                        }
                        this.setData(t);
                    });
                });
            },
            handleImgChange: (0, e._)(function (t) {
                var that = this;
                var { url: s } = (0, e.g)(t);
                return (0, e.D)(function () {
                    if (s) {
                        that.$showLoading();
                        return (0, e.f)(
                            that
                                .updateHelpSellCircle(n.a1.CODE, [
                                    {
                                        type: a.I.CODE,
                                        contentList: [s]
                                    }
                                ])
                                .then(() => {
                                    that.setData({
                                        'editInfo.url': s
                                    });
                                })
                                .catch(e.e),
                            function () {
                                that.$hideLoading();
                            }
                        );
                    }
                    that.setData({
                        'editInfo.url': ''
                    });
                });
            }),
            updateHelpSellCircle(e, t) {
                return this.$baseRequest({
                    url: '/api/ktt_gateway/rec_owner_group/create_hsell_circle_intro',
                    method: 'POST',
                    $c: true,
                    $s: true,
                    data: {
                        scene: e,
                        textImg: t
                    }
                });
            },
            handleShowAddLabel() {
                this.setData({
                    isShowAddLabelDialog: true,
                    imageContentMap: {
                        default: {
                            type: a.I.LABEL,
                            contentList: this.promiseLabels
                        }
                    }
                });
            },
            onUpdateLabel: (0, e._)(function (t) {
                var that = this;
                var { labelList: s } = (0, e.g)(t);
                return (0, e.D)(function () {
                    if (s.length) {
                        that.$showLoading();
                        return (0, e.f)(
                            that
                                .updateHelpSellCircle(n.a1.PROMISE, [
                                    {
                                        type: a.I.LABEL,
                                        contentList: s
                                    }
                                ])
                                .then(() => {
                                    that.setData({
                                        promiseLabels: s
                                    });
                                })
                                .catch(e.e),
                            function () {
                                that.$hideLoading();
                            }
                        );
                    }
                });
            }),
            handleNext() {
                var { editInfo: t, promiseLabels: n } = this;
                return t.url
                    ? n.length
                        ? void (0, e.O)({
                              url: e.L.helpSellCircleCenter,
                              params: {
                                  is_edit: this.isEdit ? 1 : '',
                                  is_b: 1
                              }
                          })
                        : this.$showToast({
                              title: '请设置服务承诺'
                          })
                    : this.$showToast({
                          title: '请上传二维码'
                      });
            },
            handleEditPersonIntro() {
                this.handleToRelationIntroduce(true);
            },
            handleEditHelpSellIntro() {
                this.handleToRelationIntroduce();
            },
            handleToRelationIntroduce(t) {
                if (void 0 === t) {
                    t = false;
                }
                var { personIntro: n, helpSellIntro: a } = this;
                this.$eventChannel.cancel(299);
                this.$eventChannel.cancel(298);
                this.$eventChannel.emitPromise(299, {
                    textImg: t ? n : a,
                    isIntroduce: t
                });
                this.$eventChannel.onceOnShow(298, (e) => {
                    var { textImg: n } = e;
                    var a = t
                        ? {
                              personIntro: n
                          }
                        : {
                              helpSellIntro: n
                          };
                    this.setData(a);
                });
                (0, e.O)({
                    url: e.L.helpSellRelationIntroduce
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellCircle/helpSellCircle.js'
    }
);
require('./packageHelpSell/pages/helpSellCircle/helpSellCircle.js');
