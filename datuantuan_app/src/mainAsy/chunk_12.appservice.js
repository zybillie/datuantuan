$gwx3_XC_6 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_6 || [];
        function gz$gwx3_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '请选择团购']);
                Z([[7], [3, 'hasShowed']]);
                Z([3, 'tp']);
                Z([3, 'body']);
                Z([[7], [3, 'showSelectedTab']]);
                Z([3, 'scroll-container']);
                Z([[7], [3, 'scrollTop']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([3, '没有更多了']);
                Z([1, 100]);
                Z([[7], [3, 'activityList']]);
                Z([3, 'index']);
                Z([3, 'uc']);
                Z([3, 'tr']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'createAt']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'toRefundMap']], [[6], [[7], [3, 'item']], [3, 'activityNo']]],
                    [1, 0]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'id']],
                    [[6], [[7], [3, 'selectActivity']], [3, 'id']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_6 = true;
        var x = ['./mainAsy/a/b0.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_6_1();
            var lCB = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var aDB = _v();
            _(lCB, aDB);
            if (_oz(z, 3, e, s, gg)) {
                aDB.wxVkey = 1;
                var tEB = _mz(z, 'v', ['class', 4, 'slot', 1], [], e, s, gg);
                var eFB = _v();
                _(tEB, eFB);
                if (_oz(z, 6, e, s, gg)) {
                    eFB.wxVkey = 1;
                }
                var bGB = _mz(z, 'scroll-view', ['scrollWithAnimation', -1, 'scrollY', -1, 'class', 7, 'scrollTop', 1], [], e, s, gg);
                var oHB = _mz(z, 's', ['bind:loadMore', 9, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var xIB = _v();
                _(oHB, xIB);
                var oJB = function (cLB, fKB, hMB, gg) {
                    var cOB = _mz(z, 'v', ['bindtap', 17, 'class', 1, 'data-item', 2], [], cLB, fKB, gg);
                    var oPB = _v();
                    _(cOB, oPB);
                    if (_oz(z, 20, cLB, fKB, gg)) {
                        oPB.wxVkey = 1;
                        var aRB = _v();
                        _(oPB, aRB);
                        if (_oz(z, 21, cLB, fKB, gg)) {
                            aRB.wxVkey = 1;
                        }
                        aRB.wxXCkey = 1;
                    }
                    var lQB = _v();
                    _(cOB, lQB);
                    if (_oz(z, 22, cLB, fKB, gg)) {
                        lQB.wxVkey = 1;
                    }
                    oPB.wxXCkey = 1;
                    lQB.wxXCkey = 1;
                    _(hMB, cOB);
                    return hMB;
                };
                xIB.wxXCkey = 2;
                _2z(z, 15, oJB, e, s, gg, xIB, 'item', 'index', 'index');
                _(bGB, oHB);
                var tSB = _n('t');
                _(bGB, tSB);
                _(tEB, bGB);
                eFB.wxXCkey = 1;
                _(aDB, tEB);
            }
            aDB.wxXCkey = 1;
            aDB.wxXCkey = 3;
            _(r, lCB);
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
                g = '$gwx3_XC_6';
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
    $gwx3_XC_6();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b0.wxml'] = [$gwx3_XC_6, './mainAsy/a/b0.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b0.wxml'] = $gwx3_XC_6('./mainAsy/a/b0.wxml');
}
__wxRoute = 'mainAsy/a/b0';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/b0.js';
define(
    'mainAsy/a/b0.js',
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

        var t = require('../../@babel/runtime/w');
        var i = require('../../c');
        var a = function (a) {
            if (void 0 === a) {
                a = {};
            }
            return t(
                t({}, a),
                {},
                {
                    id: a.activityNo,
                    tagName: a.activityTitle,
                    createAt: i.N.formatTime(a.activityCreatedAt / 1000, 'YYYY/MM/dd hh:mm'),
                    fetchParams: {
                        activityNo: a.activityNo
                    }
                }
            );
        };
        (0, i.p)({
            p: {
                show: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.t9();
                            this.hasShowed ||
                                this.s({
                                    hasShowed: true
                                });
                        }
                    }
                ],
                selectActivity: [3, {}],
                trackingData: [3, {}],
                showLocalLifeServerOption: [2, false],
                onlyQueryAcgAct: [2, false],
                showSelectedTab: [2, true]
            },
            d: {
                DISPLAY_TYPE: i.bG,
                defaultActivity: {
                    activityNo: '',
                    activityTitle: '全部团购'
                },
                FILTER_TAB_LIST: i.fg,
                FILTER_TAB_MAP: i.fh,
                activityList: [],
                hasMore: false,
                isLoading: false,
                toRefundMap: {},
                selectedTab: i.fh.ALL,
                hasShowed: false,
                scrollTop: 0
            },
            pageNumber: 1,
            componentId: i.al.activitySelectPanel,
            attached() {
                this.initData();
            },
            m: {
                close() {
                    this.t('close');
                },
                _t8() {
                    this.s({
                        activityList: [],
                        hasMore: false,
                        isLoading: false,
                        toRefundMap: {},
                        selectedTab: i.fh.ALL
                    });
                    this.initData();
                },
                t9() {
                    var { trackingData: t } = this;
                    if (t && t.panelShowEle) {
                        this.$impr({
                            page_el_sn: t.panelShowEle
                        });
                    }
                },
                t_(t) {
                    var { trackingData: a } = this;
                    if (a) {
                        var e = a.allTabBtn;
                        if (t === i.fh.OWN) {
                            e = a.myPublishTabBtn;
                        } else {
                            if (t === i.fh.HELP_SELL) {
                                e = a.myHelpSellTabBtn;
                            }
                        }
                        if (e) {
                            this.$click({
                                page_el_sn: e
                            });
                        }
                    }
                },
                handleTapTab(t) {
                    var a = (0, i.g)(t, 'item');
                    this.s({
                        selectedTab: a.id,
                        scrollTop: 0
                    });
                    this.t_(a.id);
                    this.initData({
                        loading: true
                    });
                },
                getListParams() {
                    var { FILTER_TAB_LIST: i, selectedTab: a, onlyQueryAcgAct: e } = this;
                    var s = i.find((t) => t.id === a) || {
                        fetchParams: {}
                    };
                    var r = t(
                        {
                            pageNumber: this.pageNumber,
                            pageSize: 10
                        },
                        s.fetchParams
                    );
                    if (e) {
                        r.onlyQueryAcgAct = true;
                    }
                    return r;
                },
                initData(t) {
                    var { loading: e = false } = void 0 === t ? {} : t;
                    this.pageNumber = 1;
                    this.s({
                        isLoading: true
                    });
                    if (e) {
                        this.$showLoading();
                    }
                    (0, i.cB)({
                        data: this.getListParams(),
                        noErrorToast: true
                    })
                        .then((t) => {
                            if (e) {
                                this.$hideLoading();
                            }
                            var i = t && t.result;
                            var s = (null == i ? void 0 : i.map(a)) || [];
                            var r = [this.ua(), this.ub()].filter((t) => !!t).concat(s);
                            i && i.length > 0
                                ? (this.pageNumber++,
                                  this.qK(s || []),
                                  this.s({
                                      isLoading: false,
                                      hasMore: true,
                                      activityList: r
                                  }))
                                : this.s({
                                      isLoading: false,
                                      hasMore: false,
                                      activityList: r
                                  });
                        })
                        .catch((t) => {
                            if (e) {
                                this.$hideLoading();
                            }
                            this.$showToast({
                                title: t.erroMsg
                            });
                            this.s({
                                isLoading: false,
                                hasMore: false
                            });
                        });
                },
                ua() {
                    var { selectedTab: t } = this;
                    return i.fi[t];
                },
                ub() {
                    var { showLocalLifeServerOption: t, selectedTab: a } = this;
                    return t && a === i.fh.ALL ? i.cJ : null;
                },
                loadMore() {
                    var { isLoading: t } = this;
                    t ||
                        (this.s({
                            isLoading: true
                        }),
                        (0, i.cB)({
                            data: this.getListParams()
                        })
                            .then((t) => {
                                var i = t && t.result;
                                var { activityList: e = [] } = this;
                                if (i && i.length > 0) {
                                    this.pageNumber++;
                                    var s = i.map(a) || [];
                                    this.qK(s);
                                    this.s({
                                        isLoading: false,
                                        activityList: e.concat(s),
                                        hasMore: true
                                    });
                                } else {
                                    this.s({
                                        isLoading: false,
                                        hasMore: false
                                    });
                                }
                            })
                            .catch(() => {
                                this.s({
                                    isLoading: false,
                                    hasMore: false
                                });
                            }));
                },
                qK: (0, i._)(function (a) {
                    var that = this;
                    var s = a.map((t) => t.activityNo).filter((t) => !!t);
                    if (0 !== s.length) {
                        return (0, i.f)(
                            (function (a) {
                                if (void 0 === a) {
                                    a = {};
                                }
                                return (0, i.b)(
                                    t(
                                        {
                                            url: '/api/ktt_order/business/statistics/batch_activity_after_sales',
                                            $c: true
                                        },
                                        a
                                    )
                                );
                            })({
                                data: {
                                    activity_no_list: s
                                },
                                noErrorToast: true
                            }).catch(i.e),
                            function (t) {
                                var { toRefundMap: a } = that;
                                var r = (0, i.k)(t, 'result.items') || [];
                                s.forEach((t) => {
                                    var i = r.find((i) => i.activityNo === t);
                                    a[t] = i ? i.refundOrderNumber : 0;
                                });
                                that.s({
                                    toRefundMap: a
                                });
                            }
                        );
                    }
                }),
                uc(t) {
                    var { item: a } = (0, i.g)(t);
                    this.t('changeActivity', {
                        activity: a
                    });
                    this.close();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/b0.js'
    }
);
require('./mainAsy/a/b0.js');
