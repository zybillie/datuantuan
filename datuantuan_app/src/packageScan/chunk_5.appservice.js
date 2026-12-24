$gwx12_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx12_XC_5 || [];
        function gz$gwx12_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1;
        }
        function gz$gwx12_XC_5_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_5_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '收款码筛选']);
                Z([3, 'hx1']);
                Z([3, 'body']);
                Z([3, 'loadList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'codeList']]);
                Z([3, 'index']);
                Z([3, 'changeCode']);
                Z([3, 'fpj']);
                Z([[7], [3, 'item']]);
                Z([3, 'j2']);
                Z([[6], [[7], [3, 'item']], [3, 'isDefault']]);
                Z([[6], [[7], [3, 'item']], [3, 'disable']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'selectedCode']], [3, 'codeNo']],
                    [[6], [[7], [3, 'item']], [3, 'codeNo']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx12_XC_5_2);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_2;
        }
        function gz$gwx12_XC_5_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_5_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '交易记录']);
                Z([3, 'b8b']);
                Z([[6], [[7], [3, 'recordList']], [3, 'length']]);
                Z([3, 'loadMoreRecord']);
                Z([[7], [3, 'hasMoreRecord']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'recordList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 1000]);
                Z([[7], [3, 'recordList']]);
                Z([3, 'index']);
                Z([3, 'l7']);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([3, 'handleDayEnter']);
                Z([3, 'handleDayLeave']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']]);
                Z([[8], 'record', [[7], [3, 'item']]]);
                Z([3, 'record-template']);
                Z([3, '暂无交易记录']);
                Z([3, 'default']);
                Z(z[19]);
                Z([3, 'handleRecordClick']);
                Z([3, 'fpd']);
                Z([[7], [3, 'record']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'record']], [3, 'avatar']]);
                Z([3, 'changeSelectCode']);
                Z([3, 'closeSelectCodePanel']);
                Z([[7], [3, 'selectedCode']]);
                Z([[7], [3, 'showSelectCodePanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx12_XC_5_3);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx12_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx12_XC_5 = true;
        var x = ['./packageScan/pages/payRecords/a/a.wxml', './packageScan/pages/payRecords/b/a.wxml', './packageScan/pages/payRecords/payRecords.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx12_XC_5_1();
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
            var z = gz$gwx12_XC_5_2();
            var aVE = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var tWE = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var eXE = _mz(z, 's', ['bind:loadMore', 5, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
            var bYE = _v();
            _(eXE, bYE);
            var oZE = function (o2E, x1E, f3E, gg) {
                var h5E = _mz(z, 'v', ['bind:tap', 13, 'class', 1, 'data-code', 2], [], o2E, x1E, gg);
                var c7E = _n('v');
                _rz(z, c7E, 'class', 16, o2E, x1E, gg);
                var o8E = _v();
                _(c7E, o8E);
                if (_oz(z, 17, o2E, x1E, gg)) {
                    o8E.wxVkey = 1;
                }
                var l9E = _v();
                _(c7E, l9E);
                if (_oz(z, 18, o2E, x1E, gg)) {
                    l9E.wxVkey = 1;
                }
                o8E.wxXCkey = 1;
                l9E.wxXCkey = 1;
                _(h5E, c7E);
                var o6E = _v();
                _(h5E, o6E);
                if (_oz(z, 19, o2E, x1E, gg)) {
                    o6E.wxVkey = 1;
                }
                o6E.wxXCkey = 1;
                _(f3E, h5E);
                return f3E;
            };
            bYE.wxXCkey = 2;
            _2z(z, 11, oZE, e, s, gg, bYE, 'item', 'index', 'index');
            _(tWE, eXE);
            var a0E = _n('t');
            _(tWE, a0E);
            _(aVE, tWE);
            _(r, aVE);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        d_[x[2]]['record-template'] = function (e, s, r, gg) {
            var z = gz$gwx12_XC_5_3();
            var b = x[2] + ':record-template';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageScan/pages/payRecords/payRecords.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[2]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _mz(z, 'v', ['catch:tap', 23, 'class', 1, 'data-record', 2], [], e, s, gg);
                var xC = _mz(z, 'j', ['externalClass', 26, 'src', 1], [], e, s, gg);
                _(oB, xC);
                _(r, oB);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx12_XC_5_3();
            var eBF = _n('r');
            _rz(z, eBF, 'style', 0, e, s, gg);
            var bCF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eBF, bCF);
            var oDF = _n('v');
            _rz(z, oDF, 'class', 2, e, s, gg);
            var xEF = _v();
            _(oDF, xEF);
            if (_oz(z, 3, e, s, gg)) {
                xEF.wxVkey = 1;
                var oFF = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var fGF = _v();
                _(oFF, fGF);
                var cHF = function (oJF, hIF, cKF, gg) {
                    var lMF = _n('v');
                    _rz(z, lMF, 'class', 12, oJF, hIF, gg);
                    var aNF = _v();
                    _(lMF, aNF);
                    if (_oz(z, 13, oJF, hIF, gg)) {
                        aNF.wxVkey = 1;
                        var tOF = _mz(z, 'q2', ['bind:enter', 14, 'bind:leave', 1, 'record', 2, 'topHeight', 3], [], oJF, hIF, gg);
                        _(aNF, tOF);
                    } else {
                        aNF.wxVkey = 2;
                        var ePF = _v();
                        _(aNF, ePF);
                        var bQF = _oz(z, 19, oJF, hIF, gg);
                        var oRF = _gd(x[2], bQF, e_, d_);
                        if (oRF) {
                            var xSF = _1z(z, 18, oJF, hIF, gg) || {};
                            var cur_globalf = gg.f;
                            ePF.wxXCkey = 3;
                            oRF(xSF, xSF, ePF, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(bQF, x[2], 5, 584);
                        }
                    }
                    aNF.wxXCkey = 1;
                    aNF.wxXCkey = 3;
                    _(cKF, lMF);
                    return cKF;
                };
                fGF.wxXCkey = 4;
                _2z(z, 10, cHF, e, s, gg, fGF, 'item', 'index', 'index');
                _(xEF, oFF);
            } else {
                xEF.wxVkey = 2;
                var oTF = _mz(z, 'bw', ['hintText', 20, 'type', 1], [], e, s, gg);
                _(xEF, oTF);
            }
            xEF.wxXCkey = 1;
            xEF.wxXCkey = 3;
            xEF.wxXCkey = 3;
            _(eBF, oDF);
            var fUF = _mz(z, 'q3', ['bind:change', 28, 'bind:close', 1, 'selectedCode', 2, 'show', 3], [], e, s, gg);
            _(eBF, fUF);
            _(r, eBF);
            return r;
        };
        e_[x[2]] = {
            f: m2,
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
                g = '$gwx12_XC_5';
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
    $gwx12_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/pages/payRecords/a/a.wxml'] = [$gwx12_XC_5, './packageScan/pages/payRecords/a/a.wxml'];
} else {
    __wxAppCode__['packageScan/pages/payRecords/a/a.wxml'] = $gwx12_XC_5('./packageScan/pages/payRecords/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/pages/payRecords/b/a.wxml'] = [$gwx12_XC_5, './packageScan/pages/payRecords/b/a.wxml'];
} else {
    __wxAppCode__['packageScan/pages/payRecords/b/a.wxml'] = $gwx12_XC_5('./packageScan/pages/payRecords/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/pages/payRecords/payRecords.wxml'] = [$gwx12_XC_5, './packageScan/pages/payRecords/payRecords.wxml'];
} else {
    __wxAppCode__['packageScan/pages/payRecords/payRecords.wxml'] = $gwx12_XC_5('./packageScan/pages/payRecords/payRecords.wxml');
}
__wxRoute = 'packageScan/pages/payRecords/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageScan/pages/payRecords/a/a.js';
define(
    'packageScan/pages/payRecords/a/a.js',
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

        var t = require('../../../../c');
        var { store: e = {} } = getApp();
        var {
            main: { systemInfo: r }
        } = e.getState && e.getState();
        var { windowWidth: i = 375, windowHeight: o } = r;
        (0, t.p)({
            p: {
                record: [3, {}],
                topHeight: Number
            },
            d: {},
            lifetimes: {
                attached() {
                    var t;
                    this.relativeTop = (void 0 === (t = this.topHeight + 140) && (t = 0), (t * i) / 750);
                    this.observer = this.createIntersectionObserver({
                        thresholds: [0, 1]
                    });
                    this.observer
                        .relativeToViewport({
                            top: 0,
                            bottom: -(o - this.relativeTop)
                        })
                        .observe('.observer', (t) => this.Yj(t));
                },
                detached() {
                    if (this.observer) {
                        this.observer.disconnect();
                        this.observer = null;
                    }
                }
            },
            m: {
                Yj(t) {
                    var { intersectionRatio: e } = t;
                    if (0 === e) {
                        this.Ic(t);
                    } else {
                        if (1 === e) {
                            this.Yk(t);
                        }
                    }
                },
                Yk(t) {
                    var { boundingClientRect: e } = t;
                    if (e.top > this.relativeTop / 2) {
                        this.t('enter', {
                            record: this.record
                        });
                    }
                },
                Ic(t) {
                    var { boundingClientRect: e } = t;
                    if (e.top > 0) {
                        this.t('leave', {
                            record: this.record
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageScan/pages/payRecords/a/a.js'
    }
);
require('./packageScan/pages/payRecords/a/a.js');
__wxRoute = 'packageScan/pages/payRecords/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageScan/pages/payRecords/b/a.js';
define(
    'packageScan/pages/payRecords/b/a.js',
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

        var e = require('../../../../@babel/runtime/w');
        var a = require('../../../../c');
        require('../../../../n/bh/a');
        var t = require('../../../c');
        var s = {
            codeNo: '',
            codeName: '全部收款码'
        };
        (0, a.p)({
            p: {
                show: [
                    2,
                    false,
                    function (e) {
                        if (e) {
                            this.firstInit || ((this.firstInit = true), this.loadList());
                        }
                    }
                ],
                selectedCode: [
                    3,
                    {
                        codeNo: ''
                    }
                ]
            },
            d: {
                hasMore: false,
                isLoading: false,
                codeList: []
            },
            attached() {
                this.pageNumber = 1;
            },
            m: {
                move() {},
                close() {
                    this.t('close');
                },
                loadList: (0, a._)(function () {
                    var that = this;
                    var { isLoading: o } = that;
                    o ||
                        that.s({
                            isLoading: true
                        });
                    var r = {
                        hasMore: false,
                        isLoading: false
                    };
                    var c = 1 === that.pageNumber;
                    return that
                        .$baseRequest(
                            e(
                                e({}, t.c),
                                {},
                                {
                                    data: {
                                        pageSize: 10,
                                        pageNo: that.pageNumber
                                    }
                                }
                            )
                        )
                        .then((e) => {
                            var o = (0, a.k)(e, 'result.list') || [];
                            if (o && o.length) {
                                that.pageNumber++;
                                r.hasMore = true;
                                o = o.map(t.d);
                                var d = c ? [s, ...o] : that.codeList.concat(o);
                                r.codeList = d;
                            }
                            that.s(r);
                        })
                        .catch(() => {
                            that.s(r);
                        });
                }),
                changeCode(e) {
                    var { code: t } = (0, a.g)(e);
                    var { selectedCode: s } = this;
                    if (t.codeNo !== s.codeNo) {
                        this.t('change', {
                            code: t
                        });
                        this.close();
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageScan/pages/payRecords/b/a.js'
    }
);
require('./packageScan/pages/payRecords/b/a.js');
__wxRoute = 'packageScan/pages/payRecords/payRecords';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageScan/pages/payRecords/payRecords.js';
define(
    'packageScan/pages/payRecords/payRecords.js',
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
        var t = require('../../../c');
        var a = require('../../$/a5');
        require('../../../n/bh/a');
        var i = require('../../c');
        (0, a.p)({
            pageProperties: i.o,
            mixins: [t.gf],
            data: {
                currentFilterInfo: {
                    displayDate: '',
                    date: null,
                    dayReceiveAmt: 0
                },
                selectedCode: {
                    codeName: '全部收款码',
                    codeNo: ''
                },
                showSelectCodePanel: false,
                fetchEndTime: null,
                recordList: []
            },
            onLoad() {
                var { code_no: e } = this.$query;
                if (e) {
                    this.codeNo = e;
                    var { selectedCode: t } = this;
                    t.codeNo = e;
                    this.setData({
                        selectedCode: t
                    });
                    this.fetchCodeInfo();
                }
                this.dayRecordList = [];
                this.todayDate = (0, i.g)();
                this.setData({
                    fetchEndTime: this.todayDate,
                    validEndDate: (0, i.a)(this.todayDate, 'YYYY-MM-DD'),
                    currentFilterInfo: {
                        displayDate: (0, i.a)(this.todayDate),
                        date: this.todayDate,
                        dayReceiveAmt: 0
                    }
                });
                this.initData();
            },
            initData() {
                this.dayRecordList = [];
                this.recordPageNumber = 1;
                this.setData({
                    recordList: []
                });
                this.loadRecordList(true);
            },
            fetchCodeInfo() {
                this.$baseRequest(
                    e(
                        e({}, i.h),
                        {},
                        {
                            data: {
                                codeNo: this.codeNo
                            }
                        }
                    )
                ).then((e) => {
                    if (e && e.result) {
                        var { selectedCode: t } = this;
                        t.codeName = e.result.codeName;
                        this.setData({
                            selectedCode: t
                        });
                    }
                });
            },
            getListParams() {
                var { fetchEndTime: e, selectedCode: t, recordList: a } = this;
                var i = a[a.length - 1];
                return {
                    endTime: e,
                    payCode: t.codeNo,
                    lastElementDate: i ? i.date : null
                };
            },
            loadMoreRecord() {
                this.loadRecordList();
            },
            loadRecordList(a) {
                if (a) {
                    this.$showLoading();
                }
                var { isLoading: s } = this;
                s ||
                    this.setData({
                        isLoading: true
                    });
                var r = {
                    hasMoreRecord: false,
                    isLoading: false
                };
                var d = 1 === this.recordPageNumber;
                return this.$baseRequest(
                    e(
                        e({}, i.r),
                        {},
                        {
                            data: e(
                                {
                                    pageSize: 10,
                                    pageNumber: this.recordPageNumber
                                },
                                this.getListParams()
                            )
                        }
                    )
                )
                    .then((e) => {
                        if (a) {
                            this.$hideLoading();
                        }
                        var s = (0, t.k)(e, 'result.flowElementVolist') || [];
                        if (s && s.length) {
                            this.recordPageNumber++;
                            r.hasMoreRecord = true;
                            s = s.map(i.b);
                            var o = d ? s : this.recordList.concat(s);
                            r.recordList = o;
                        } else {
                            if (d) {
                                r.recordList = [];
                            }
                        }
                        this.setData(r, () => {
                            if (d) {
                                this.updateFirstRecord();
                            }
                        });
                    })
                    .catch(() => {
                        if (a) {
                            this.$hideLoading();
                        }
                        this.setData(r);
                    });
            },
            updateFirstRecord() {
                var { recordList: e } = this;
                if (e && e[0]) {
                    var t = e[0];
                    this.dayRecordList.push(t);
                    this.setData({
                        currentFilterInfo: t
                    });
                }
            },
            handleDayLeave(e) {
                var { record: a } = (0, t.g)(e);
                if (this.dayRecordList.length > 0) {
                    this.dayRecordList.pop();
                    var i = this.dayRecordList[this.dayRecordList.length - 1];
                    this.setData({
                        currentFilterInfo: i
                    });
                } else {
                    this.setData({
                        currentFilterInfo: a
                    });
                }
            },
            handleDayEnter(e) {
                var { record: a } = (0, t.g)(e);
                if (this.dayRecordList) {
                    this.dayRecordList.push(a);
                }
                this.setData({
                    currentFilterInfo: a
                });
            },
            changeSelectDate(e) {
                this.$click({
                    page_el_sn: 5290802
                });
                var { value: a } = (0, t.g)(e);
                if (a) {
                    var s = (0, t.bW)(a + ' 23:59:59').getTime();
                    this.setData(
                        {
                            fetchEndTime: s,
                            recordList: [],
                            currentFilterInfo: {
                                displayDate: (0, i.a)(s),
                                date: s,
                                dayReceiveAmt: 0
                            }
                        },
                        () => {
                            uni.pageScrollTo(0);
                            this.initData();
                        }
                    );
                }
            },
            handleSelectCode() {
                this.setData({
                    showSelectCodePanel: true
                });
            },
            changeSelectCode(e) {
                this.$click({
                    page_el_sn: 5290803
                });
                var { currentFilterInfo: a } = this;
                var { code: i } = (0, t.g)(e);
                a.dayReceiveAmt = 0;
                this.setData(
                    {
                        selectedCode: i,
                        recordList: [],
                        currentFilterInfo: a
                    },
                    () => {
                        uni.pageScrollTo(0);
                        this.initData();
                    }
                );
            },
            closeSelectCodePanel() {
                this.setData({
                    showSelectCodePanel: false
                });
            },
            handleRecordClick(e) {
                this.$click({
                    page_el_sn: 5290805
                });
                var { record: a } = (0, t.g)(e);
                (0, t.O)({
                    url: t.L.payRecordDetail,
                    params: {
                        order_sn: a.orderSn
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageScan/pages/payRecords/payRecords.js'
    }
);
require('./packageScan/pages/payRecords/payRecords.js');
