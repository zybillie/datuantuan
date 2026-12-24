$gwx7_XC_96 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_96 || [];
        function gz$gwx7_XC_96_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_96_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_96_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_96_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '操作日志']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'list']], [3, 'length']],
                    [[7], [3, 'loading']]
                ]);
                Z([[6], [[7], [3, 'list']], [3, 'length']]);
                Z([3, 'getList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([
                    [2, '!'],
                    [[7], [3, 'loading']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_96_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_96_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_96 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_96 = true;
        var x = ['./packageToB/pages/operationLog/operationLog.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_96_1();
            var aRUC = _n('r');
            _rz(z, aRUC, 'style', 0, e, s, gg);
            var eTUC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aRUC, eTUC);
            var tSUC = _v();
            _(aRUC, tSUC);
            if (_oz(z, 2, e, s, gg)) {
                tSUC.wxVkey = 1;
                var bUUC = _v();
                _(tSUC, bUUC);
                if (_oz(z, 3, e, s, gg)) {
                    bUUC.wxVkey = 1;
                    var oVUC = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                    _(bUUC, oVUC);
                }
                bUUC.wxXCkey = 1;
                bUUC.wxXCkey = 3;
            } else if (_oz(z, 10, e, s, gg)) {
                tSUC.wxVkey = 2;
            }
            tSUC.wxXCkey = 1;
            tSUC.wxXCkey = 3;
            _(r, aRUC);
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
                g = '$gwx7_XC_96';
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
    $gwx7_XC_96();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/operationLog/operationLog.wxml'] = [$gwx7_XC_96, './packageToB/pages/operationLog/operationLog.wxml'];
} else {
    __wxAppCode__['packageToB/pages/operationLog/operationLog.wxml'] = $gwx7_XC_96('./packageToB/pages/operationLog/operationLog.wxml');
}
__wxRoute = 'packageToB/pages/operationLog/operationLog';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/operationLog/operationLog.js';
define(
    'packageToB/pages/operationLog/operationLog.js',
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
        var e = require('../../../@babel/runtime/a');
        var a = require('../../../c');
        var i = require('../../$/a5');
        var o = require('../../c');
        var r = e(e(e(e(e(e(e(e({}, 1, '创建'), 2, '隐藏'), 3, '取消隐藏'), 4, '置顶'), 5, '取消置顶'), 6, '修改'), 7, '结束'), 8, '重启');
        (0, i.p)({
            pageProperties: o.bT,
            data: {
                hasMore: true,
                collectionActivityNo: 0,
                list: [],
                activityName: '',
                loading: true
            },
            pageNum: 1,
            onLoad() {
                var { collection_activity_no: t } = this.$query;
                this.setData({
                    collectionActivityNo: t
                });
                this.getList();
            },
            onPullDownRefresh() {
                this.pageNum = 1;
                this.setData({
                    activityName: '',
                    list: []
                });
                this.getList().then(() => {
                    uni.stopPullDownRefresh();
                });
            },
            getList: (0, a._)(function () {
                var that = this;
                that.setData({
                    loading: true
                });
                return (0, a.G)(
                    (0, a.o)(
                        function () {
                            return (0, a.f)(
                                (0, a.b)(
                                    t(
                                        t({}, o.bU),
                                        {},
                                        {
                                            data: {
                                                activityNo: that.collectionActivityNo,
                                                pageNo: that.pageNum,
                                                pageSize: 20
                                            }
                                        }
                                    )
                                ),
                                function (t) {
                                    var { result: { modifyLogItemVos: i, activityName: o = '', hasNextPage: s } = {} } = t;
                                    i.forEach((t) => {
                                        t.displayTime = a.N.formatTime(t.updateDate / 1000, 'YYYY-MM-dd hh:mm:ss');
                                        t.displayType = r[t.operateType];
                                    });
                                    that.setData({
                                        activityName: o,
                                        list: that.list.concat(i),
                                        hasMore: s,
                                        loading: false,
                                        loadMoreError: false
                                    });
                                    that.pageNum++;
                                }
                            );
                        },
                        function () {
                            that.setData({
                                loadMoreError: true,
                                loading: false
                            });
                        }
                    )
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/operationLog/operationLog.js'
    }
);
require('./packageToB/pages/operationLog/operationLog.js');
