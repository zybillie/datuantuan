$gwx14_XC_49 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_49 || [];
        function gz$gwx14_XC_49_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_49_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_49_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_49_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [3, 'be5 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isSelectView']],
                        [1, 'f8b'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isSelectView']],
                    [1, '选择门店'],
                    [1, '适用门店']
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isSelectView']]
                    ],
                    [
                        [2, '>'],
                        [[7], [3, 'storeNum']],
                        [1, 0]
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'locationList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'tryGetLocationList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'listStyle']]);
                Z([[7], [3, 'locationList']]);
                Z([3, 'index']);
                Z([[7], [3, 'isSelectView']]);
                Z([3, 'handleSelectStore']);
                Z([3, 'g7-']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'distanceDesc']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'storeNo']],
                    [[7], [3, 'selectedStoreNo']]
                ]);
                Z(z[19]);
                Z([[7], [3, 'firstPageLoaded']]);
                Z([3, '暂无门店']);
                Z([3, 'order']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_49_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_49_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_49 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_49 = true;
        var x = ['./packageToC/pages/storeList/storeList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_49_1();
            var lMDC = _n('r');
            _rz(z, lMDC, 'style', 0, e, s, gg);
            var aNDC = _n('v');
            _rz(z, aNDC, 'class', 1, e, s, gg);
            var bQDC = _mz(z, 'el', ['usePlace', -1, 'title', 2], [], e, s, gg);
            _(aNDC, bQDC);
            var tODC = _v();
            _(aNDC, tODC);
            if (_oz(z, 3, e, s, gg)) {
                tODC.wxVkey = 1;
            }
            var ePDC = _v();
            _(aNDC, ePDC);
            if (_oz(z, 4, e, s, gg)) {
                ePDC.wxVkey = 1;
                var oRDC = _mz(
                    z,
                    's',
                    ['bind:loadMore', 5, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreBgColor', 4, 'noMoreText', 5, 'rootMargin', 6, 'styles', 7],
                    [],
                    e,
                    s,
                    gg
                );
                var xSDC = _v();
                _(oRDC, xSDC);
                var oTDC = function (cVDC, fUDC, hWDC, gg) {
                    var cYDC = _v();
                    _(hWDC, cYDC);
                    if (_oz(z, 15, cVDC, fUDC, gg)) {
                        cYDC.wxVkey = 1;
                        var oZDC = _mz(z, 'v', ['bindtap', 16, 'class', 1, 'data-store-info', 2], [], cVDC, fUDC, gg);
                        var l1DC = _v();
                        _(oZDC, l1DC);
                        if (_oz(z, 19, cVDC, fUDC, gg)) {
                            l1DC.wxVkey = 1;
                        }
                        var a2DC = _v();
                        _(oZDC, a2DC);
                        if (_oz(z, 20, cVDC, fUDC, gg)) {
                            a2DC.wxVkey = 1;
                        }
                        l1DC.wxXCkey = 1;
                        a2DC.wxXCkey = 1;
                        _(cYDC, oZDC);
                    } else {
                        cYDC.wxVkey = 2;
                        var t3DC = _v();
                        _(cYDC, t3DC);
                        if (_oz(z, 21, cVDC, fUDC, gg)) {
                            t3DC.wxVkey = 1;
                        }
                        t3DC.wxXCkey = 1;
                    }
                    cYDC.wxXCkey = 1;
                    return hWDC;
                };
                xSDC.wxXCkey = 2;
                _2z(z, 13, oTDC, e, s, gg, xSDC, 'item', 'index', 'index');
                _(ePDC, oRDC);
            } else if (_oz(z, 22, e, s, gg)) {
                ePDC.wxVkey = 2;
                var e4DC = _mz(z, 'bw', ['hintText', 23, 'type', 1], [], e, s, gg);
                _(ePDC, e4DC);
            }
            var b5DC = _n('t');
            _(aNDC, b5DC);
            tODC.wxXCkey = 1;
            ePDC.wxXCkey = 1;
            ePDC.wxXCkey = 3;
            ePDC.wxXCkey = 3;
            _(lMDC, aNDC);
            _(r, lMDC);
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
                g = '$gwx14_XC_49';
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
    $gwx14_XC_49();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/storeList/storeList.wxml'] = [$gwx14_XC_49, './packageToC/pages/storeList/storeList.wxml'];
} else {
    __wxAppCode__['packageToC/pages/storeList/storeList.wxml'] = $gwx14_XC_49('./packageToC/pages/storeList/storeList.wxml');
}
__wxRoute = 'packageToC/pages/storeList/storeList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/storeList/storeList.js';
define(
    'packageToC/pages/storeList/storeList.js',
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

        var t = require('../../../c');
        var e = require('../../$/a5');
        var o = require('../../c');
        (0, e.p)({
            pageProperties: o.aj,
            data: {
                firstPageLoaded: false,
                locationList: [],
                hasMore: true,
                storeNum: null,
                isSelectView: false,
                selectedStoreNo: null
            },
            activityNo: String,
            cursor: null,
            locationId: '',
            location: {},
            goodsId: '',
            onLoad: (0, t._)(function () {
                var that = this;
                var { goods_id: o, selected_store_no: r, select_view: i } = that.$query;
                that.goodsId = o;
                that.setData({
                    selectedStoreNo: r || null,
                    isSelectView: !!i
                });
                return (0, t.f)(that.tryGetLocationList(), function () {
                    that.setData({
                        firstPageLoaded: true
                    });
                });
            }),
            callMember(e) {
                this.$click({
                    page_el_sn: 7450029
                });
                var { item: o } = (0, t.g)(e);
                var { phoneNo: r = 0 } = o || {};
                if (r) {
                    t.w
                        .makePhoneCall({
                            phoneNumber: r
                        })
                        .catch((t) => {
                            this.$error({
                                e: t,
                                msg: 'makePhoneCall fail'
                            });
                        });
                }
            },
            getLocation: () =>
                new Promise(
                    (0, t._)(function (e, o) {
                        var r = false;
                        var i = setTimeout(() => {
                            r || ((r = true), o());
                        }, 3000);
                        return (0, t.G)(
                            (0, t.o)(
                                function () {
                                    return (0, t.f)(t.w.getLocation({}), function (t) {
                                        r || ((r = true), clearTimeout(i), e(t));
                                    });
                                },
                                function (t) {
                                    r || ((r = true), clearTimeout(i), o(t));
                                }
                            )
                        );
                    })
                ),
            tryGetLocationList: (0, t.bM)(
                (0, t._)(function () {
                    var e;
                    var that = this;
                    var { activity_no: r } = that.$query;
                    return (0, t.d)(
                        function () {
                            if (!that.locationId) {
                                return (0, t.G)(
                                    (0, t.o)(function () {
                                        return (0, t.f)(that.getLocation().catch(t.e), function (e) {
                                            return (0, t.D)(function () {
                                                if (e) {
                                                    return (0, t.f)(
                                                        (0, t.eV)({
                                                            lat: e.latitude,
                                                            lng: e.longitude,
                                                            coord_type: 1
                                                        }),
                                                        function (t) {
                                                            that.locationId = t;
                                                        }
                                                    );
                                                }
                                            });
                                        });
                                    }, t.q)
                                );
                            }
                        },
                        function () {
                            return (0, t.G)(
                                (0, t.o)(function () {
                                    return (0, t.f)(
                                        that.$baseRequest({
                                            url: that.goodsId
                                                ? '/api/ktt_local_service/local_service_query/goods_store_list'
                                                : '/api/ktt_group/group_query/query_activity_store_list',
                                            convertToCamel: true,
                                            convertRequestToSnake: true,
                                            data: {
                                                locationId: that.locationId,
                                                size: 20,
                                                activityNo: r || null,
                                                cursor: that.cursor,
                                                goodsId: that.goodsId || null
                                            }
                                        }),
                                        function (r) {
                                            var i = (0, t.k)(r, 'result.storeList');
                                            that.setData({
                                                locationList: that.locationList.concat(i),
                                                storeNum: (null === (e = null == r ? void 0 : r.result) || void 0 === e ? void 0 : e.storeNum) || 0,
                                                hasMore: (0, t.k)(r, 'result.hasMore')
                                            });
                                            that.cursor = (0, t.k)(r, 'result.cursor');
                                        }
                                    );
                                }, t.q)
                            );
                        }
                    );
                })
            ),
            handleSelectStore(e) {
                var { storeInfo: o } = (0, t.g)(e);
                if (null == o ? void 0 : o.storeNo) {
                    this.setData({
                        selectedStoreNo: null == o ? void 0 : o.storeNo
                    });
                    this.$eventChannel.emitPromise(337, {
                        storeInfo: o
                    });
                    (0, t.dy)();
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/storeList/storeList.js'
    }
);
require('./packageToC/pages/storeList/storeList.js');
