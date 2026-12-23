$gwx19_XC_32 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_32 || [];
        function gz$gwx19_XC_32_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_32_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_32_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_32_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '渠道列表']);
                Z([3, 'eqi']);
                Z([[7], [3, 'channelList']]);
                Z([3, 'index']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'channelList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, '_wxModal']);
                Z([3, 'u']);
                Z([[7], [3, 'shareParams']]);
                Z([[6], [[7], [3, '$shareConfig']], [3, 'show']]);
                Z([[7], [3, 'showEditDialog']]);
                Z([3, 'Eq']);
                Z([3, 'inner']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_32_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_32_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_32 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_32 = true;
        var x = ['./packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_32_1();
            var x96 = _n('r');
            _rz(z, x96, 'style', 0, e, s, gg);
            var cB7 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(x96, cB7);
            var hC7 = _n('v');
            _rz(z, hC7, 'class', 2, e, s, gg);
            var oD7 = _v();
            _(hC7, oD7);
            var cE7 = function (lG7, oF7, aH7, gg) {
                var eJ7 = _v();
                _(aH7, eJ7);
                if (_oz(z, 5, lG7, oF7, gg)) {
                    eJ7.wxVkey = 1;
                }
                eJ7.wxXCkey = 1;
                return aH7;
            };
            oD7.wxXCkey = 2;
            _2z(z, 3, cE7, e, s, gg, oD7, 'item', 'index', 'index');
            var bK7 = _n('t');
            _(hC7, bK7);
            _(x96, hC7);
            var oL7 = _n('t');
            _(x96, oL7);
            var xM7 = _n('an');
            _rz(z, xM7, 'id', 6, e, s, gg);
            _(x96, xM7);
            var oN7 = _mz(z, 'eu', ['newVersion', -1, 'wordPassword', -1, 'bind:close', 7, 'shareParams', 1, 'show', 2], [], e, s, gg);
            _(x96, oN7);
            var o06 = _v();
            _(x96, o06);
            if (_oz(z, 10, e, s, gg)) {
                o06.wxVkey = 1;
                var fO7 = _mz(z, 'c', ['bind:close', 11, 'closeType', 1], [], e, s, gg);
                _(o06, fO7);
            }
            var fA7 = _v();
            _(x96, fA7);
            if (_oz(z, 13, e, s, gg)) {
                fA7.wxVkey = 1;
                var cP7 = _mz(z, 'a1', ['bind:close', 14, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(fA7, cP7);
            }
            o06.wxXCkey = 1;
            o06.wxXCkey = 3;
            fA7.wxXCkey = 1;
            fA7.wxXCkey = 3;
            _(r, x96);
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
                g = '$gwx19_XC_32';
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
    $gwx19_XC_32();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxml'] = [$gwx19_XC_32, './packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxml'] = $gwx19_XC_32('./packageHelpSell/pages/helpSellChannelList/helpSellChannelList.wxml');
}
__wxRoute = 'packageHelpSell/pages/helpSellChannelList/helpSellChannelList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellChannelList/helpSellChannelList.js';
define(
    'packageHelpSell/pages/helpSellChannelList/helpSellChannelList.js',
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

        var e = require('../../../@babel/runtime/a');
        var a = require('../../../c');
        var n = require('../../c');
        (0, a.f_)({
            pageProperties: n.$,
            behaviors: [a.s, a.c2],
            initProperties: {},
            data: {
                shareParams: {},
                inputName: '',
                channelList: [],
                editIndex: null,
                showEditDialog: false
            },
            methods: {
                onSign() {
                    (0, a.g2)();
                    this.Ip();
                },
                Ip: (0, a._)(function () {
                    var that = this;
                    return (0, a.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/rec_channel/query_channel/list',
                                $c: true
                            })
                            .catch(a.e),
                        function (a) {
                            if (a && a.result) {
                                var { recChannelBaseVolist: n } = a.result;
                                if (null == n ? void 0 : n.length) {
                                    that.s({
                                        channelList: n
                                    });
                                } else {
                                    that.$baseRequest({
                                        url: '/api/ktt_gateway/rec_channel/add_or_update',
                                        $c: true,
                                        data: {
                                            channel_name: '默认渠道'
                                        }
                                    }).then((a) => {
                                        var {
                                            result: { channelId: n }
                                        } = a;
                                        that.s({
                                            channelList: [
                                                {
                                                    channelId: n,
                                                    channelName: '默认渠道'
                                                }
                                            ]
                                        });
                                    });
                                }
                            }
                        }
                    );
                }),
                handleDelete: (0, a._)(function (e) {
                    var that = this;
                    var { index: t } = (0, a.g)(e);
                    var { channelList: i } = that;
                    var { channelName: l, channelId: h } = i[t] || {};
                    return (0, a.f)(
                        that.$showModal({
                            title: '确定删除「' + l + '」吗？',
                            content: '删除该渠道后无法继续查看该渠道推荐数据，不影响已分享的推广链接和二维码正常使用',
                            confirmText: '删除',
                            cancelText: '再想想'
                        }),
                        function (e) {
                            if (e.confirm) {
                                that.$baseRequest({
                                    url: '/api/ktt_gateway/rec_channel/delete',
                                    $c: true,
                                    data: {
                                        channel_id: h
                                    }
                                })
                                    .then(() => {
                                        that.$showToast({
                                            title: '删除成功'
                                        });
                                        that.s({
                                            channelList: i.filter((e) => e.channelId !== h)
                                        });
                                    })
                                    .catch(a.e);
                            }
                        }
                    );
                }),
                handleEdit(e) {
                    var { index: n } = (0, a.g)(e);
                    var { channelName: t } = this.channelList[n] || {};
                    this.s({
                        editIndex: n + 1,
                        showEditDialog: true,
                        inputName: t
                    });
                },
                handleAdd() {
                    this.s({
                        editIndex: null,
                        showEditDialog: true,
                        inputName: ''
                    });
                },
                onConfirm() {
                    var { editIndex: n, channelList: t, inputName: i } = this;
                    var l = n ? (0, a.k)(t, n - 1 + '.channelId') : null;
                    if (i) {
                        return this.$baseRequest({
                            url: '/api/ktt_gateway/rec_channel/add_or_update',
                            $c: true,
                            data: {
                                channel_id: l,
                                channel_name: i
                            }
                        })
                            .then((a) => {
                                var {
                                    result: { channelId: l }
                                } = a;
                                this.$showToast({
                                    title: n ? '修改成功' : '添加成功'
                                });
                                n
                                    ? this.s(e(e({}, 'channelList[' + (n - 1) + '].channelName', i), 'showEditDialog', false))
                                    : this.s({
                                          showEditDialog: false,
                                          channelList: t.concat({
                                              channelId: l,
                                              channelName: i
                                          })
                                      });
                            })
                            .catch(a.e);
                    }
                    this.$showToast({
                        title: '请输入渠道名称'
                    });
                },
                Iq() {
                    (0, a.O)({
                        url: a.L.helpSellChannelData
                    });
                },
                handleShare: (0, a._)(function (e) {
                    var that = this;
                    return (0, a.f)(that.signHelpSellProtocol(), function (t) {
                        var { success: i } = t;
                        if (i) {
                            var { index: l } = (0, a.g)(e);
                            var { channelId: h } = that.channelList[l] || {};
                            that.s({
                                shareParams: {
                                    shareScene: 77,
                                    path: a.L.helpSellCircleIntro,
                                    sharePwdScene: a.f4.PTK,
                                    params: {
                                        paramsFromServer: ['ticket'],
                                        rec_channel_id: h
                                    }
                                }
                            });
                            that.$showShare();
                        }
                    });
                }),
                Eq() {
                    this.s({
                        showEditDialog: false
                    });
                },
                onShareAppMessage() {
                    return this.$share({
                        type: 77
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellChannelList/helpSellChannelList.js'
    }
);
require('./packageHelpSell/pages/helpSellChannelList/helpSellChannelList.js');
