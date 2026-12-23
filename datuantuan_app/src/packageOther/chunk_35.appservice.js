$gwx15_XC_29 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_29 || [];
        function gz$gwx15_XC_29_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_29_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_29_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_29_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '记录详情']);
                Z([3, 'dd']);
                Z([[7], [3, 'subType']]);
                Z([[6], [[7], [3, 'imageList']], [3, 'length']]);
                Z([[7], [3, 'imageList']]);
                Z([3, 'index']);
                Z([3, 'handlePreviewImg']);
                Z([[7], [3, 'index']]);
                Z([3, 'e_']);
                Z([3, 'aspectFill']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'orderInfo']], [3, 'parentOrderSn']]);
                Z([3, 'a6h']);
                Z([[7], [3, 'orderInfo']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_29_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_29_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_29 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_29 = true;
        var x = ['./packageOther/pages/feedBackDetail/feedBackDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_29_1();
            var oZZ = _n('r');
            _rz(z, oZZ, 'style', 0, e, s, gg);
            var o2Z = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oZZ, o2Z);
            var f3Z = _n('v');
            _rz(z, f3Z, 'class', 2, e, s, gg);
            var c4Z = _v();
            _(f3Z, c4Z);
            if (_oz(z, 3, e, s, gg)) {
                c4Z.wxVkey = 1;
            }
            var h5Z = _v();
            _(f3Z, h5Z);
            if (_oz(z, 4, e, s, gg)) {
                h5Z.wxVkey = 1;
                var o6Z = _v();
                _(h5Z, o6Z);
                var c7Z = function (l9Z, o8Z, a0Z, gg) {
                    var eB1 = _mz(z, 'g', ['bindtap', 7, 'data-idx', 1, 'externalClass', 2, 'mode', 3, 'src', 4], [], l9Z, o8Z, gg);
                    _(a0Z, eB1);
                    return a0Z;
                };
                o6Z.wxXCkey = 4;
                _2z(z, 5, c7Z, e, s, gg, o6Z, 'item', 'index', 'index');
            }
            c4Z.wxXCkey = 1;
            h5Z.wxXCkey = 1;
            h5Z.wxXCkey = 3;
            _(oZZ, f3Z);
            var x1Z = _v();
            _(oZZ, x1Z);
            if (_oz(z, 12, e, s, gg)) {
                x1Z.wxVkey = 1;
                var bC1 = _mz(z, 'qm', ['externalClass', 13, 'orderInfo', 1], [], e, s, gg);
                _(x1Z, bC1);
            }
            var oD1 = _n('t');
            _(oZZ, oD1);
            var xE1 = _n('t');
            _(oZZ, xE1);
            var oF1 = _n('an');
            _rz(z, oF1, 'id', 15, e, s, gg);
            _(oZZ, oF1);
            x1Z.wxXCkey = 1;
            x1Z.wxXCkey = 3;
            _(r, oZZ);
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
                g = '$gwx15_XC_29';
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
    $gwx15_XC_29();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/feedBackDetail/feedBackDetail.wxml'] = [$gwx15_XC_29, './packageOther/pages/feedBackDetail/feedBackDetail.wxml'];
} else {
    __wxAppCode__['packageOther/pages/feedBackDetail/feedBackDetail.wxml'] = $gwx15_XC_29('./packageOther/pages/feedBackDetail/feedBackDetail.wxml');
}
__wxRoute = 'packageOther/pages/feedBackDetail/feedBackDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/feedBackDetail/feedBackDetail.js';
define(
    'packageOther/pages/feedBackDetail/feedBackDetail.js',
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
            pageProperties: i.aN,
            data: {
                type: '',
                subType: '',
                timeStr: '',
                describe: '',
                imageList: [],
                contact: '',
                mobile: '',
                orderInfo: {}
            },
            onLoad() {
                this.feedBackId = this.$query.feed_back_id;
                this.loadDetail();
            },
            onUnload() {},
            loadDetail: (0, a._)(function () {
                var that = this;
                if (that.feedBackId) {
                    that.$showLoading({
                        title: '加载中'
                    });
                    return (0, a.f)(
                        (0, i.aQ)({
                            data: {
                                complaintId: that.feedBackId
                            }
                        }).catch(a.e),
                        function (t) {
                            that.$hideLoading();
                            var { detailVO: d } = t || {};
                            if (d) {
                                that.setData({
                                    type: i.aO[d.type] || '',
                                    subType: i.aP[d.secondaryType] || '',
                                    timeStr: a.N.formatTime(d.createdAt, 'YYYY/MM/dd hh:mm:ss'),
                                    describe: d.content || '',
                                    imageList: d.images || [],
                                    contact: d.name || '',
                                    mobile: d.mobile || '',
                                    orderInfo: d.orderInfo ? (0, a.ec)(d.orderInfo) : {}
                                });
                            }
                        }
                    );
                }
            }),
            handlePreviewImg(e) {
                var { idx: t } = (0, a.g)(e);
                var { imageList: i } = this;
                a.w.previewImage({
                    current: (0, a.$)(i[t]),
                    urls: i.map((e) => (0, a.$)(e))
                });
            },
            handleCancel: (0, a._)(function () {
                var that = this;
                if (that.feedBackId) {
                    return (0, a.f)(
                        that.$showModal({
                            isInPage: true,
                            title: '确定取消这条投诉吗？',
                            content: '取消操作不可恢复，将不再展示此记录',
                            cancelText: '再想想',
                            confirmText: '确定'
                        }),
                        function (d) {
                            if (d.confirm) {
                                that.$showLoading();
                                return (0, a.f)(
                                    that
                                        .$baseRequest(
                                            e(
                                                e({}, i.aR),
                                                {},
                                                {
                                                    data: {
                                                        complaintId: that.feedBackId
                                                    }
                                                }
                                            )
                                        )
                                        .catch(a.e),
                                    function (e) {
                                        that.$hideLoading();
                                        if (e) {
                                            a.J.trigger(316, {
                                                feedBackId: that.feedBackId
                                            });
                                            (0, a.dy)();
                                        }
                                    }
                                );
                            }
                        }
                    );
                }
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/feedBackDetail/feedBackDetail.js'
    }
);
require('./packageOther/pages/feedBackDetail/feedBackDetail.js');
