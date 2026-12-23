$gwx7_XC_88 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_88 || [];
        function gz$gwx7_XC_88_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_88_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_88_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_88_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '自提点佣金支出']);
                Z([3, 'gm2']);
                Z([[7], [3, 'bonusPercentConfig']]);
                Z([3, 'getMentionCaptainList']);
                Z([3, 'b52']);
                Z([[7], [3, 'hasMoreMentionCaptainList']]);
                Z([[7], [3, 'mentionCaptainListLoading']]);
                Z([1, 'transparent']);
                Z([3, '没有更多了～']);
                Z([[7], [3, 'mentionCaptainList']]);
                Z([3, 'index']);
                Z([3, 'bd9']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_88_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_88_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_88 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_88 = true;
        var x = ['./packageToB/pages/mentionAddressSalary/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_88_1();
            var b9NC = _n('r');
            _rz(z, b9NC, 'style', 0, e, s, gg);
            var o0NC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(b9NC, o0NC);
            var xAOC = _n('v');
            _rz(z, xAOC, 'class', 2, e, s, gg);
            var oBOC = _v();
            _(xAOC, oBOC);
            if (_oz(z, 3, e, s, gg)) {
                oBOC.wxVkey = 1;
            }
            var fCOC = _mz(z, 's', ['bind:loadMore', 4, 'exClsNoMoreClass', 1, 'hasMore', 2, 'loading', 3, 'noMoreBgColor', 4, 'noMoreText', 5], [], e, s, gg);
            var cDOC = _v();
            _(fCOC, cDOC);
            var hEOC = function (cGOC, oFOC, oHOC, gg) {
                var aJOC = _mz(z, 'g', ['externalClass', 12, 'src', 1], [], cGOC, oFOC, gg);
                _(oHOC, aJOC);
                return oHOC;
            };
            cDOC.wxXCkey = 4;
            _2z(z, 10, hEOC, e, s, gg, cDOC, 'item', 'index', 'index');
            _(xAOC, fCOC);
            oBOC.wxXCkey = 1;
            _(b9NC, xAOC);
            _(r, b9NC);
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
                g = '$gwx7_XC_88';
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
    $gwx7_XC_88();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/mentionAddressSalary/index.wxml'] = [$gwx7_XC_88, './packageToB/pages/mentionAddressSalary/index.wxml'];
} else {
    __wxAppCode__['packageToB/pages/mentionAddressSalary/index.wxml'] = $gwx7_XC_88('./packageToB/pages/mentionAddressSalary/index.wxml');
}
__wxRoute = 'packageToB/pages/mentionAddressSalary/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/mentionAddressSalary/index.js';
define(
    'packageToB/pages/mentionAddressSalary/index.js',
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
        var i = require('../../$/a5');
        require('../../../n/bh/a');
        var e = require('../../c');
        var n = (t) => t;
        var a = {
            INCREASE: 1,
            DECREASE: 2
        };
        var o = [
            {
                label: '订单金额',
                type: 1,
                sortOrder: a.DECREASE,
                isSelected: true
            },
            {
                label: '订单数量',
                type: 2,
                sortOrder: a.DECREASE,
                isSelected: false
            }
        ];
        (0, i.p)({
            pageNum: 1,
            pageSize: 999999,
            pageProperties: e.bl,
            data: {
                SORT_ORDER: a,
                filterTabMapList: (0, t.dB)(o),
                mentionCaptainList: [],
                hasMoreMentionCaptainList: true,
                mentionCaptainListLoading: false,
                curDimension: o[0].type,
                curSortOrder: o[0].sortOrder,
                collectionActivityNo: ''
            },
            onLoad(t) {
                var { manage_num: i = 0, order_total_amount: e = 0, bonus_out: n = 0, bonus_percent_config: a = '', collection_activity_no: o = '' } = this.$query;
                this.setData({
                    manageNum: i,
                    orderTotalAmount: e,
                    bonusOut: n,
                    bonusPercentConfig: a,
                    collectionActivityNo: o
                });
                this.getMentionCaptainList().catch((t) => {});
            },
            onUnload() {
                t.J.cancel(158);
            },
            handleClickFilterTab(i) {
                var { index: e } = (0, t.g)(i);
                this.changeSortOrderOrDimension(e);
                this.setData({
                    hasMoreMentionCaptainList: true
                });
                this.pageNum = 1;
                this.getMentionCaptainList();
            },
            changeSortOrderOrDimension(t) {
                var { filterTabMapList: i } = this;
                i.forEach((i, e) => {
                    if (e === t) {
                        if (i.isSelected) {
                            i.sortOrder = i.sortOrder === a.DECREASE ? a.INCREASE : a.DECREASE;
                        }
                        i.isSelected = true;
                    } else {
                        i.isSelected = false;
                    }
                });
                this.setData({
                    filterTabMapList: i,
                    curDimension: i[t].type,
                    curSortOrder: i[t].sortOrder
                });
            },
            getMentionCaptainList: (0, t._)(function () {
                var that = this;
                var { mentionCaptainListLoading: a, hasMoreMentionCaptainList: o, curDimension: r, curSortOrder: s, mentionCaptainList: c = [], collectionActivityNo: l } = that;
                if (!a && o) {
                    that.setData({
                        mentionCaptainListLoading: true
                    });
                    return (0, t.G)(
                        (0, t.o)(
                            function () {
                                return (0, t.f)(
                                    (0, e.bn)({
                                        data: {
                                            activityNo: l,
                                            sortByColumn: r,
                                            sortType: s
                                        }
                                    }),
                                    function (t) {
                                        var { list: e } = t;
                                        var a = e.map(n);
                                        var o = {};
                                        1 === that.pageNum ? (o.mentionCaptainList = a) : (o.mentionCaptainList = c.concat(a));
                                        a.length < that.pageSize ? (o.hasMoreMentionCaptainList = false) : (that.pageNum++, (o.hasMoreMentionCaptainList = true));
                                        o.mentionCaptainListLoading = false;
                                        that.setData(o);
                                    }
                                );
                            },
                            function () {
                                that.setData({
                                    mentionCaptainListLoading: false
                                });
                            }
                        )
                    );
                }
            }),
            nvToMentionAdminCommissionDetail(i) {
                var { userNo: n, siteNo: a } = (0, t.g)(i);
                (0, t.O)({
                    url: t.L.commissionDetail,
                    params: {
                        user_no: n,
                        site_no: a,
                        collection_activity_no: this.collectionActivityNo,
                        sense_type: e.bm.MENTION
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/mentionAddressSalary/index.js'
    }
);
require('./packageToB/pages/mentionAddressSalary/index.js');
