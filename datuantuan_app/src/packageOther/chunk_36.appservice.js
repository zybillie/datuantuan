$gwx15_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_30 || [];
        function gz$gwx15_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_30_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '反馈记录']);
                Z([[6], [[7], [3, 'feedBackList']], [3, 'length']]);
                Z([3, 'loadFeedBackList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '感谢您的反馈～']);
                Z([[7], [3, 'feedBackList']]);
                Z([3, 'index']);
                Z([3, 'forwardDetail']);
                Z([3, 'fmi']);
                Z([[6], [[7], [3, 'item']], [3, 'complaintId']]);
                Z([3, 'fml']);
                Z([[6], [[7], [3, 'item']], [3, 'subTitle']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'images']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'images']], [3, 'length']]
                ]);
                Z([3, 'img']);
                Z([[6], [[7], [3, 'item']], [3, 'images']]);
                Z(z[9]);
                Z([3, 'e_']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'img']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'loading']]
                ]);
                Z([3, '暂无数据']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_30 = true;
        var x = ['./packageOther/pages/feedBackList/feedBackList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_30_1();
            var cH1 = _n('r');
            _rz(z, cH1, 'style', 0, e, s, gg);
            var oJ1 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cH1, oJ1);
            var hI1 = _v();
            _(cH1, hI1);
            if (_oz(z, 2, e, s, gg)) {
                hI1.wxVkey = 1;
                var cK1 = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4], [], e, s, gg);
                var oL1 = _v();
                _(cK1, oL1);
                var lM1 = function (tO1, aN1, eP1, gg) {
                    var oR1 = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-feed-back-id', 2], [], tO1, aN1, gg);
                    var xS1 = _n('v');
                    _rz(z, xS1, 'class', 13, tO1, aN1, gg);
                    var oT1 = _v();
                    _(xS1, oT1);
                    if (_oz(z, 14, tO1, aN1, gg)) {
                        oT1.wxVkey = 1;
                    }
                    var fU1 = _v();
                    _(xS1, fU1);
                    if (_oz(z, 15, tO1, aN1, gg)) {
                        fU1.wxVkey = 1;
                        var cV1 = _v();
                        _(fU1, cV1);
                        var hW1 = function (cY1, oX1, oZ1, gg) {
                            var a21 = _mz(z, 'g', ['externalClass', 19, 'mode', 1, 'src', 2], [], cY1, oX1, gg);
                            _(oZ1, a21);
                            return oZ1;
                        };
                        cV1.wxXCkey = 4;
                        _2z(z, 17, hW1, tO1, aN1, gg, cV1, 'img', 'index', 'index');
                    }
                    oT1.wxXCkey = 1;
                    fU1.wxXCkey = 1;
                    fU1.wxXCkey = 3;
                    _(oR1, xS1);
                    _(eP1, oR1);
                    return eP1;
                };
                oL1.wxXCkey = 4;
                _2z(z, 8, lM1, e, s, gg, oL1, 'item', 'index', 'index');
                _(hI1, cK1);
            } else if (_oz(z, 22, e, s, gg)) {
                hI1.wxVkey = 2;
                var t31 = _n('bw');
                _rz(z, t31, 'hintText', 23, e, s, gg);
                _(hI1, t31);
            }
            var e41 = _n('an');
            _rz(z, e41, 'id', 24, e, s, gg);
            _(cH1, e41);
            hI1.wxXCkey = 1;
            hI1.wxXCkey = 3;
            hI1.wxXCkey = 3;
            _(r, cH1);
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
                g = '$gwx15_XC_30';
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
    $gwx15_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/feedBackList/feedBackList.wxml'] = [$gwx15_XC_30, './packageOther/pages/feedBackList/feedBackList.wxml'];
} else {
    __wxAppCode__['packageOther/pages/feedBackList/feedBackList.wxml'] = $gwx15_XC_30('./packageOther/pages/feedBackList/feedBackList.wxml');
}
__wxRoute = 'packageOther/pages/feedBackList/feedBackList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/feedBackList/feedBackList.js';
define(
    'packageOther/pages/feedBackList/feedBackList.js',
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
        var t = require('../../$/a5');
        var i = require('../../c');
        (0, t.p)({
            pageProperties: i.aS,
            data: {
                loading: false,
                hasMore: false,
                feedBackList: []
            },
            pageNum: 1,
            pageSize: 20,
            onLoad: (0, a._)(function () {
                this.loadFeedBackList();
                return (0, a.f)();
            }),
            onUnload() {
                a.J.cancel(316);
            },
            loadFeedBackList: (0, a._)(function () {
                var that = this;
                that.setData({
                    loading: true
                });
                var n = 1 === that.pageNum;
                return (0, a.f)(
                    (0, i.aT)({
                        data: {
                            page: that.pageNum++,
                            pageSize: that.pageSize
                        }
                    }).catch(a.e),
                    function (c) {
                        var d = (0, a.k)(c || {}, 'complaintVOS') || [];
                        that.listHelper =
                            that.listHelper ||
                            new a.ap({
                                uniqueKey: 'complaintId'
                            });
                        var r = that.listHelper.formatListData(
                            (d || []).map((t) =>
                                e(
                                    e({}, t),
                                    {},
                                    {
                                        title: i.aO[t.type] || '',
                                        subTitle: i.aP[t.secondaryType] || '',
                                        timeStr: a.N.formatTime(t.createdAt, 'YYYY/MM/dd hh:mm:ss')
                                    }
                                )
                            )
                        );
                        that.setData({
                            feedBackList: (n ? [] : that.feedBackList).concat(r),
                            loading: false,
                            hasMore: d.length > 0
                        });
                    }
                );
            }),
            forwardDetail(e) {
                var { feedBackId: t } = (0, a.g)(e);
                if (t) {
                    a.J.cancel(316);
                    this.$addNextShowCallback(() => {
                        a.J.listen(316, (e) => {
                            var { feedBackId: a } = e;
                            this.onFeedBackCancel(a);
                        });
                    });
                    (0, a.O)({
                        url: a.L.feedBackDetail,
                        params: {
                            feed_back_id: t
                        }
                    });
                }
            },
            handleCancel: (0, a._)(function (t) {
                var that = this;
                var { feedBackId: c } = (0, a.g)(t);
                if (c) {
                    return (0, a.f)(
                        that.$showModal({
                            isInPage: true,
                            title: '确定取消这条投诉吗？',
                            content: '取消操作不可恢复，将不再展示此记录',
                            cancelText: '再想想',
                            confirmText: '确定'
                        }),
                        function (t) {
                            if (t.confirm) {
                                that.$showLoading();
                                return (0, a.f)(
                                    that
                                        .$baseRequest(
                                            e(
                                                e({}, i.aR),
                                                {},
                                                {
                                                    data: {
                                                        complaintId: c
                                                    }
                                                }
                                            )
                                        )
                                        .catch(a.e),
                                    function (e) {
                                        that.$hideLoading();
                                        if (e) {
                                            that.onFeedBackCancel(c);
                                        }
                                    }
                                );
                            }
                        }
                    );
                }
            }),
            onFeedBackCancel(e) {
                if (e) {
                    this.setData({
                        feedBackList: this.feedBackList.filter((a) => a.complaintId !== e)
                    });
                    this.pageNum--;
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/feedBackList/feedBackList.js'
    }
);
require('./packageOther/pages/feedBackList/feedBackList.js');
