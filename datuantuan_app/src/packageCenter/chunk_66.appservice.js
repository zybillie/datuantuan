$gwx8_XC_73 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_73 || [];
        function gz$gwx8_XC_73_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_73_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_73_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_73_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'changeStatus']);
                Z([3, 'd_d']);
                Z([3, 'd5p']);
                Z([[7], [3, 'showSelect']]);
                Z([3, 'h']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'userInfo']], [3, 'avatar']]);
                Z([[7], [3, 'showTag']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_73_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_73_1;
        }
        function gz$gwx8_XC_73_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_73_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_73_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_73_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '奖品核销']);
                Z([3, 'c8g']);
                Z([[7], [3, 'hasRecord']]);
                Z([3, 'background-color: rgba(0,0,0,0.03);']);
                Z([3, 'handleSearch']);
                Z([3, 'c8i']);
                Z([3, '搜索兑换码/中奖序号']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z(z[9]);
                Z([
                    [9],
                    [[9], [[9], [[8], 'verifyData', [[7], [3, 'verifyData']]], [[8], 'selectMap', [[7], [3, 'selectMap']]]], [[8], 'PRIZE_STATUS', [[7], [3, 'PRIZE_STATUS']]]],
                    [[8], 'searchValue', [[7], [3, 'searchValue']]]
                ]);
                Z([3, 'drawRecord']);
                Z(z[3]);
                Z([3, 'c8j']);
                Z([[6], [[6], [[7], [3, 'waitData']], [3, 'list']], [3, 'length']]);
                Z([[6], [[7], [3, 'waitData']], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'changeSelectStatus']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'selectMap']], [[6], [[7], [3, 'item']], [3, 'recordSn']]]
                    ]
                ]);
                Z([[6], [[7], [3, 'waitData']], [3, 'hasMore']]);
                Z([3, 'loadWaitRecord']);
                Z([3, 'c8n']);
                Z([3, 'wx/045e.png']);
                Z(z[11]);
                Z(z[12]);
                Z([
                    [2, '!'],
                    [[7], [3, 'loading']]
                ]);
                Z([3, '暂无可核销商品']);
                Z(z[3]);
                Z(z[12]);
                Z([[6], [[6], [[7], [3, 'verifyData']], [3, 'list']], [3, 'length']]);
                Z([3, 'loadVerifyRecord']);
                Z([[6], [[7], [3, 'verifyData']], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[6], [[7], [3, 'verifyData']], [3, 'list']]);
                Z(z[17]);
                Z(z[18]);
                Z(z[19]);
                Z(z[20]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'verify']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'customPrize']], [3, 'prizeStatus']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'searchValue']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'PRIZE_STATUS']], [3, 'verify']],
                        [[6], [[6], [[7], [3, 'item']], [3, 'customPrize']], [3, 'prizeStatus']]
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'verifyData']], [3, 'hasMore']]
                ]);
                Z([3, 'tt']);
                Z(z[9]);
                Z([3, '请输入正确的兑换码或中奖序号(如“X782392”或“10”)']);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z([[7], [3, 'showConfirm']]);
                Z([3, 'handleCancel']);
                Z([3, 'handleSubmit']);
                Z([3, '取消']);
                Z([3, '确认']);
                Z([3, 'lt']);
                Z([[7], [3, 'selectList']]);
                Z(z[17]);
                Z([3, 'b6k']);
                Z([[6], [[7], [3, 'selectMap']], [[7], [3, 'item']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_73_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_73_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_73 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_73 = true;
        var x = ['./packageCenter/pages/luckyDrawConfirm/a/a.wxml', './packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_73_1();
            var oXEC = _mz(z, 'v', ['catchtap', 0, 'class', 1], [], e, s, gg);
            var oZEC = _n('v');
            _rz(z, oZEC, 'class', 2, e, s, gg);
            var f1EC = _v();
            _(oZEC, f1EC);
            if (_oz(z, 3, e, s, gg)) {
                f1EC.wxVkey = 1;
            }
            var c2EC = _mz(z, 'j', ['externalClass', 4, 'src', 1], [], e, s, gg);
            _(oZEC, c2EC);
            f1EC.wxXCkey = 1;
            _(oXEC, oZEC);
            var xYEC = _v();
            _(oXEC, xYEC);
            if (_oz(z, 6, e, s, gg)) {
                xYEC.wxVkey = 1;
            }
            xYEC.wxXCkey = 1;
            _(r, oXEC);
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
        d_[x[1]]['drawRecord'] = function (e, s, r, gg) {
            var z = gz$gwx8_XC_73_2();
            var b = x[1] + ':drawRecord';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[1]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _v();
                _(r, oB);
                if (_oz(z, 31, e, s, gg)) {
                    oB.wxVkey = 1;
                    var xC = _mz(z, 's', ['bind:loadMore', 32, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var oD = _v();
                    _(xC, oD);
                    var fE = function (hG, cF, oH, gg) {
                        var oJ = _mz(z, 'kd', ['bind:changeStatus', 39, 'item', 1, 'selected', 2, 'showSelect', 3, 'showTag', 4], [], hG, cF, gg);
                        _(oH, oJ);
                        return oH;
                    };
                    oD.wxXCkey = 4;
                    _2z(z, 37, fE, e, s, gg, oD, 'item', 'index', 'index');
                    _(oB, xC);
                } else if (_oz(z, 44, e, s, gg)) {
                    oB.wxVkey = 2;
                    var lK = _n('v');
                    _rz(z, lK, 'class', 45, e, s, gg);
                    var aL = _v();
                    _(lK, aL);
                    if (_oz(z, 46, e, s, gg)) {
                        aL.wxVkey = 1;
                        var tM = _mz(z, 'bw', ['content', 47, 'hintText', 1, 'type', 2], [], e, s, gg);
                        _(aL, tM);
                    } else {
                        aL.wxVkey = 2;
                    }
                    aL.wxXCkey = 1;
                    aL.wxXCkey = 3;
                    _(oB, lK);
                }
                oB.wxXCkey = 1;
                oB.wxXCkey = 3;
                oB.wxXCkey = 3;
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_73_2();
            var o4EC = _n('r');
            _rz(z, o4EC, 'style', 0, e, s, gg);
            var o6EC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o4EC, o6EC);
            var l7EC = _n('v');
            _rz(z, l7EC, 'class', 2, e, s, gg);
            var a8EC = _v();
            _(l7EC, a8EC);
            if (_oz(z, 3, e, s, gg)) {
                a8EC.wxVkey = 1;
                var bAFC = _mz(z, 'cq', ['backStyle', 4, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                _(a8EC, bAFC);
            }
            var t9EC = _v();
            _(l7EC, t9EC);
            if (_oz(z, 10, e, s, gg)) {
                t9EC.wxVkey = 1;
                var oBFC = _v();
                _(t9EC, oBFC);
                var xCFC = _oz(z, 12, e, s, gg);
                var oDFC = _gd(x[1], xCFC, e_, d_);
                if (oDFC) {
                    var fEFC = _1z(z, 11, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    oBFC.wxXCkey = 3;
                    oDFC(fEFC, fEFC, oBFC, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(xCFC, x[1], 3, 358);
                }
            } else if (_oz(z, 13, e, s, gg)) {
                t9EC.wxVkey = 2;
                var cFFC = _n('v');
                _rz(z, cFFC, 'class', 14, e, s, gg);
                var hGFC = _v();
                _(cFFC, hGFC);
                if (_oz(z, 15, e, s, gg)) {
                    hGFC.wxVkey = 1;
                    var cIFC = _v();
                    _(hGFC, cIFC);
                    var oJFC = function (aLFC, lKFC, tMFC, gg) {
                        var bOFC = _mz(z, 'kd', ['showSelect', -1, 'bind:changeStatus', 18, 'item', 1, 'selected', 2], [], aLFC, lKFC, gg);
                        _(tMFC, bOFC);
                        return tMFC;
                    };
                    cIFC.wxXCkey = 4;
                    _2z(z, 16, oJFC, e, s, gg, cIFC, 'item', 'index', 'index');
                } else {
                    hGFC.wxVkey = 2;
                }
                var oHFC = _v();
                _(cFFC, oHFC);
                if (_oz(z, 21, e, s, gg)) {
                    oHFC.wxVkey = 1;
                    var oPFC = _mz(z, 'v', ['bindtap', 22, 'class', 1], [], e, s, gg);
                    var xQFC = _n('a');
                    _rz(z, xQFC, 'src', 24, e, s, gg);
                    _(oPFC, xQFC);
                    _(oHFC, oPFC);
                }
                hGFC.wxXCkey = 1;
                hGFC.wxXCkey = 3;
                oHFC.wxXCkey = 1;
                oHFC.wxXCkey = 3;
                _(t9EC, cFFC);
                var oRFC = _v();
                _(t9EC, oRFC);
                var fSFC = _oz(z, 26, e, s, gg);
                var cTFC = _gd(x[1], fSFC, e_, d_);
                if (cTFC) {
                    var hUFC = _1z(z, 25, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    oRFC.wxXCkey = 3;
                    cTFC(hUFC, hUFC, oRFC, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(fSFC, x[1], 3, 1000);
                }
            } else if (_oz(z, 27, e, s, gg)) {
                t9EC.wxVkey = 3;
                var oVFC = _n('bw');
                _rz(z, oVFC, 'hintText', 28, e, s, gg);
                _(t9EC, oVFC);
            }
            var cWFC = _n('t');
            _(l7EC, cWFC);
            var e0EC = _v();
            _(l7EC, e0EC);
            if (_oz(z, 29, e, s, gg)) {
                e0EC.wxVkey = 1;
                var oXFC = _n('t');
                _(e0EC, oXFC);
            }
            a8EC.wxXCkey = 1;
            a8EC.wxXCkey = 3;
            t9EC.wxXCkey = 1;
            t9EC.wxXCkey = 3;
            t9EC.wxXCkey = 3;
            e0EC.wxXCkey = 1;
            e0EC.wxXCkey = 3;
            _(o4EC, l7EC);
            var c5EC = _v();
            _(o4EC, c5EC);
            if (_oz(z, 50, e, s, gg)) {
                c5EC.wxVkey = 1;
                var lYFC = _mz(z, 'i', ['bind:cancel', 51, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4], [], e, s, gg);
                var aZFC = _v();
                _(lYFC, aZFC);
                var t1FC = function (b3FC, e2FC, o4FC, gg) {
                    var o6FC = _mz(z, 'kd', ['externalClass', 58, 'item', 1], [], b3FC, e2FC, gg);
                    _(o4FC, o6FC);
                    return o4FC;
                };
                aZFC.wxXCkey = 4;
                _2z(z, 56, t1FC, e, s, gg, aZFC, 'item', 'index', 'index');
                _(c5EC, lYFC);
            }
            c5EC.wxXCkey = 1;
            c5EC.wxXCkey = 3;
            _(r, o4EC);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx8_XC_73';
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
    $gwx8_XC_73();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawConfirm/a/a.wxml'] = [$gwx8_XC_73, './packageCenter/pages/luckyDrawConfirm/a/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawConfirm/a/a.wxml'] = $gwx8_XC_73('./packageCenter/pages/luckyDrawConfirm/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.wxml'] = [$gwx8_XC_73, './packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.wxml'] = $gwx8_XC_73('./packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.wxml');
}
__wxRoute = 'packageCenter/pages/luckyDrawConfirm/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/luckyDrawConfirm/a/a.js';
define(
    'packageCenter/pages/luckyDrawConfirm/a/a.js',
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

        (0, require('../../../../c').p)({
            externalClasses: ['external-class'],
            p: {
                item: [3, {}],
                showSelect: [2, false],
                selected: [2, false],
                showTag: [2, false]
            },
            d: {},
            m: {
                changeStatus() {
                    var { selected: e, showSelect: t, item: s } = this;
                    if (t) {
                        this.t('changeStatus', {
                            selectStatus: !e,
                            item: s
                        });
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/luckyDrawConfirm/a/a.js'
    }
);
require('./packageCenter/pages/luckyDrawConfirm/a/a.js');
__wxRoute = 'packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.js';
define(
    'packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.js',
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
        class i extends e.B {
            constructor(e) {
                super({
                    requestConfig: t(
                        {
                            url: '/api/ktt_gameplay/lottery/bis/page_verify_record',
                            $c: true
                        },
                        e
                    ),
                    pageSizeKey: 'size',
                    pageNumberKey: 'page',
                    pageSize: 20,
                    key: 'recordSn',
                    name: 'DrawRecordsModel'
                });
            }
            formatData(t) {
                var { records: e = [], serverTime: a, hasMore: i } = t.result || {};
                this.hasMore = i;
                return e.map((t) => (0, r.br)(t, a));
            }
        }
        (0, a.p)({
            pageProperties: r.bp,
            data: {
                waitData: {
                    total: 0,
                    hasMore: true,
                    list: []
                },
                verifyData: {
                    total: 0,
                    hasMore: true,
                    list: []
                },
                loading: true,
                hasRecord: false,
                PRIZE_STATUS: r.bq,
                selectMap: {},
                showConfirm: false
            },
            onLoad() {
                var { lottery_id: t } = this.$query;
                this.lotteryId = t;
                this.loadWaitRecord();
                this.loadVerifyRecord();
            },
            getVerifyModel() {
                this.verifyModel ||
                    (this.verifyModel = new i({
                        data: {
                            lottery_id: this.lotteryId,
                            verify_status_list: [1]
                        }
                    }));
                return this.verifyModel;
            },
            getWaitModel() {
                this.waitModel ||
                    (this.waitModel = new i({
                        data: {
                            lottery_id: this.lotteryId,
                            verify_status_list: [0]
                        }
                    }));
                return this.waitModel;
            },
            loadWaitRecord() {
                this.getWaitModel()
                    .getNextPage()
                    .then((t) => {
                        var { list: e, pageNumber: a, abort: r, hasMore: i } = t;
                        if (!r) {
                            var { waitData: s, hasRecord: o } = this;
                            this.setData({
                                waitData: {
                                    hasMore: i,
                                    list: 1 === a ? e : s.list.concat(e)
                                },
                                hasRecord: o || e.length > 0
                            });
                        }
                    })
                    .catch(() => {
                        this.setData({
                            'waitData.hasMore': false
                        });
                    });
            },
            loadVerifyRecord() {
                var t = this.getVerifyModel();
                this.setData({
                    loading: true
                });
                t.getNextPage()
                    .then((t) => {
                        var { list: e, pageNumber: a, abort: r, hasMore: i } = t;
                        if (!r) {
                            var { verifyData: s, hasRecord: o } = this;
                            this.setData({
                                verifyData: {
                                    hasMore: i,
                                    list: 1 === a ? e : s.list.concat(e)
                                },
                                loading: false,
                                hasRecord: o || e.length > 0
                            });
                        }
                    })
                    .catch(() => {
                        this.setData({
                            loading: false,
                            'verifyData.hasMore': false
                        });
                    });
            },
            handleSearch(t) {
                var { value: a } = (0, e.g)(t);
                this.setData({
                    searchValue: a,
                    verifyData: {
                        hasMore: true,
                        list: []
                    }
                });
                var r = this.getVerifyModel();
                r.reset();
                r.updateRequestParams({
                    data: {
                        search_keyword: a,
                        verify_status_list: a ? [1, 0] : [1]
                    }
                });
                this.loadVerifyRecord();
            },
            changeSelectStatus(t) {
                var { selectStatus: a, item: r } = (0, e.g)(t);
                var { recordSn: i } = r;
                var { selectMap: s } = this;
                a ? (s[i] = r) : delete s[i];
                var o = Object.keys(s).filter((t) => s[t]);
                this.setData({
                    selectMap: s,
                    selectList: o
                });
            },
            handleConfirm() {
                var { selectList: t } = this;
                if (t.length) {
                    this.setData({
                        showConfirm: true
                    });
                }
            },
            handleCancel() {
                this.setData({
                    showConfirm: false
                });
            },
            handleSubmit: (0, e._)(function () {
                var that = this;
                var { selectList: a } = that;
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gameplay/lottery/bis/verify_win_record',
                            $c: true,
                            data: {
                                record_sn_list: a
                            }
                        })
                        .catch(e.e),
                    function (a) {
                        return (0, e.D)(function () {
                            if (a && a.success) {
                                return (0, e.f)(
                                    (0, e.aj)({
                                        title: '核销成功'
                                    }),
                                    function () {
                                        that.setData({
                                            showConfirm: false,
                                            selectList: [],
                                            selectMap: {}
                                        });
                                        that.initData();
                                    }
                                );
                            }
                        });
                    }
                );
            }),
            initData() {
                this.getVerifyModel().reset();
                this.getWaitModel().reset();
                this.loadWaitRecord();
                this.loadVerifyRecord();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.js'
    }
);
require('./packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.js');
