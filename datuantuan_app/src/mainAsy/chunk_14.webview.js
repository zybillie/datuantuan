$gwx3_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_8 || [];
        function gz$gwx3_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'a9y']);
                Z([3, 'header-block-acg']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'headerBlockFixed']],
                    [
                        [2, '+'],
                        [
                            [2, '+'],
                            [1, 'position:fixed;top:'],
                            [
                                [2, '+'],
                                [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']],
                                [[7], [3, 'topTipsHeight']]
                            ]
                        ],
                        [1, 'px;']
                    ],
                    [1, '']
                ]);
                Z([3, 't7']);
                Z([3, 'handleSearch']);
                Z([3, 'search-input']);
                Z([3, 't8']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'nG']);
                Z([3, 't9']);
                Z([
                    [2, '>'],
                    [[7], [3, 'afterSalesTotalCount']],
                    [1, 0]
                ]);
                Z([3, ' 售后 ']);
                Z([3, 'ev']);
                Z([[7], [3, 'firstLoaded']]);
                Z([3, 'handleTabChange']);
                Z([[7], [3, 'currentTab']]);
                Z([[7], [3, 'orderTabNumMap']]);
                Z([3, 'handleRemarkFilterChange']);
                Z([3, 'showActivityPanel']);
                Z([3, 'showTimePanel']);
                Z([[7], [3, 'changeActivityPanelVisible']]);
                Z([[7], [3, 'changeTimePanelVisible']]);
                Z([[7], [3, 'endDateStr']]);
                Z([[7], [3, 'selectActivity']]);
                Z([[7], [3, 'selectedRemarkFilter']]);
                Z([[7], [3, 'startDateStr']]);
                Z([[7], [3, 'timeLabel']]);
                Z([
                    [6],
                    [
                        [12],
                        [[6], [[7], [3, 'util']], [3, 'tipList']],
                        [
                            [5],
                            [
                                [5],
                                [
                                    [5],
                                    [
                                        [5],
                                        [[5], [[5], [[5], [[7], [3, 'currentTab']]], [[7], [3, 'showPushReceiveTip']]], [[7], [3, 'showOrderConfirmTip']]],
                                        [[7], [3, 'ORDER_TAB_MAP']]
                                    ],
                                    [[7], [3, 'noTips']]
                                ],
                                [[7], [3, 'closedTips']]
                            ],
                            [[7], [3, 'hasFulfillNannerTip']]
                        ]
                    ],
                    [3, 'length']
                ]);
                Z([3, 't_']);
                Z([1, 500]);
                Z([1, 5000]);
                Z([
                    [12],
                    [[6], [[7], [3, 'util']], [3, 'tipList']],
                    [
                        [5],
                        [
                            [5],
                            [
                                [5],
                                [
                                    [5],
                                    [[5], [[5], [[5], [[7], [3, 'currentTab']]], [[7], [3, 'showPushReceiveTip']]], [[7], [3, 'showOrderConfirmTip']]],
                                    [[7], [3, 'ORDER_TAB_MAP']]
                                ],
                                [[7], [3, 'noTips']]
                            ],
                            [[7], [3, 'closedTips']]
                        ],
                        [[7], [3, 'hasFulfillNannerTip']]
                    ]
                ]);
                Z([[9], [[8], 'trackingData', [[7], [3, 'trackingData']]], [[8], 'showClose', [[6], [[7], [3, 'item']], [3, 'showClose']]]]);
                Z([[6], [[7], [3, 'item']], [3, 'name']]);
                Z([[7], [3, 'headerBlockFixed']]);
                Z([3, 'a9z']);
                Z([a, [3, 'height: '], [[7], [3, 'headerBlockHeight']], [3, 'px']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'changeTimePanelVisible']]
                ]);
                Z([
                    a,
                    [3, 't5 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'pullDownLoadingVisible']],
                        [1, ''],
                        [1, 't6']
                    ]
                ]);
                Z([3, 'ly']);
                Z(z[39]);
                Z(z[39]);
                Z(z[13]);
                Z([3, 'nC']);
                Z([3, 'firstLoadedImprTime']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'currentTab']], [3, 'id']],
                        [[6], [[7], [3, 'ORDER_TAB_MAP']], [3, 'ACG_UNPAY']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'currentTab']], [3, 'id']],
                        [[6], [[7], [3, 'ORDER_TAB_MAP']], [3, 'ALL']]
                    ]
                ]);
                Z([3, 'a90']);
                Z([3, 'a91']);
                Z([3, '付款凭证批量对账']);
                Z([3, 'handleToCheckOrderPay']);
                Z([3, 'a92']);
                Z([3, '查看']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'firstLoaded']],
                    [[6], [[7], [3, 'orderIdList']], [3, 'length']]
                ]);
                Z([3, 'ub']);
                Z([3, 'loadMoreOrderList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isFetching']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'orderIdList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 1000]);
                Z([[7], [3, 'orderIdList']]);
                Z([3, '*this']);
                Z([3, 'updateListItem']);
                Z([3, 'updateListItemWithData']);
                Z([[6], [[7], [3, '$gray']], [3, 'orderListIgnoreEmoji']]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'orderMap']], [[7], [3, 'item']]]);
                Z([3, 'item-wrap']);
                Z([[7], [3, 'trackingData']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'firstLoaded']],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'orderIdList']], [3, 'length']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([
                    a,
                    [3, 'height: calc(100vh - '],
                    [
                        [2, '+'],
                        [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']],
                        [[7], [3, 'topTipsHeight']]
                    ],
                    [3, 'px - '],
                    z[36][2],
                    [3, 'px)']
                ]);
                Z([3, '暂无相关订单~']);
                Z([3, 'order']);
                Z([3, 'handleChangeTime']);
                Z([3, 'e8']);
                Z([3, 'change-time-panel']);
                Z(z[21]);
                Z([[7], [3, 'selectActivityInited']]);
                Z([3, 'handleChangeActivity']);
                Z([3, 'closeActivityPanel']);
                Z([3, 'activitySelectPanel']);
                Z(z[23]);
                Z(z[20]);
                Z([1, false]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'trackingData']], [3, 'selectActivityPanel']],
                    [1, null]
                ]);
                Z([[7], [3, 'shipGuideVisible']]);
                Z([3, 'ny']);
                Z([[7], [3, 'shipGuideImgList']]);
                Z([3, 'ship-tips']);
                Z([3, 'empty']);
                Z([3, 't-']);
                Z([3, 'dd']);
                Z([3, '添加物流信息，订单发货状态一目了然']);
                Z([3, 'nx']);
                Z([3, 'btn']);
                Z([3, '如何发货']);
                Z([3, 'acg-uppay']);
                Z(z[90]);
                Z(z[91]);
                Z([3, 'dd ua']);
                Z([3, '使用【合并订单】，请前往【团购详情-订单管理】']);
                Z([3, 'mention-order-confirm-tips']);
                Z(z[90]);
                Z(z[91]);
                Z(z[100]);
                Z([3, '订单收货率较低, 团员提货时请扫码核销']);
                Z([3, 'nE']);
                Z([3, 'kg']);
                Z([3, '核销码']);
                Z([[7], [3, 'orderConfirmDialogVisible']]);
                Z(z[107]);
                Z([[7], [3, 'showTipDialog']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_8 = true;
        var x = ['./mainAsy/a/b2.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['ship-tips'] = function (e, s, r, gg) {
            var z = gz$gwx3_XC_8_1();
            var b = x[0] + ':ship-tips';
            r.wxVkey = b;
            gg.f = $gdc(f_['./mainAsy/a/b2.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('swiper-item');
                _rz(z, oB, 'catch:touchmove', 90, e, s, gg);
                var xC = _n('v');
                _rz(z, xC, 'class', 91, e, s, gg);
                var oD = _n('v');
                _rz(z, oD, 'class', 92, e, s, gg);
                var fE = _oz(z, 93, e, s, gg);
                _(oD, fE);
                _(xC, oD);
                var cF = _mz(z, 'v', ['catch:tap', 94, 'class', 1], [], e, s, gg);
                var hG = _oz(z, 96, e, s, gg);
                _(cF, hG);
                _(xC, cF);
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
        d_[x[0]]['acg-uppay'] = function (e, s, r, gg) {
            var z = gz$gwx3_XC_8_1();
            var b = x[0] + ':acg-uppay';
            r.wxVkey = b;
            gg.f = $gdc(f_['./mainAsy/a/b2.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('swiper-item');
                _rz(z, oB, 'catch:touchmove', 98, e, s, gg);
                var xC = _n('v');
                _rz(z, xC, 'class', 99, e, s, gg);
                var oD = _n('v');
                _rz(z, oD, 'class', 100, e, s, gg);
                var fE = _oz(z, 101, e, s, gg);
                _(oD, fE);
                _(xC, oD);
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
        d_[x[0]]['mention-order-confirm-tips'] = function (e, s, r, gg) {
            var z = gz$gwx3_XC_8_1();
            var b = x[0] + ':mention-order-confirm-tips';
            r.wxVkey = b;
            gg.f = $gdc(f_['./mainAsy/a/b2.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('swiper-item');
                _rz(z, oB, 'catch:touchmove', 103, e, s, gg);
                var xC = _n('v');
                _rz(z, xC, 'class', 104, e, s, gg);
                var oD = _n('v');
                _rz(z, oD, 'class', 105, e, s, gg);
                var fE = _oz(z, 106, e, s, gg);
                _(oD, fE);
                _(xC, oD);
                var cF = _mz(z, 'v', ['catch:tap', 107, 'class', 1], [], e, s, gg);
                var hG = _oz(z, 109, e, s, gg);
                _(cF, hG);
                _(xC, cF);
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
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_8_1();
            var oDE = _mz(z, 'v', ['class', 0, 'id', 1, 'style', 1], [], e, s, gg);
            var oFE = _n('v');
            _rz(z, oFE, 'class', 3, e, s, gg);
            var lGE = _mz(z, 'by', ['bind:onSearch', 4, 'inputClass', 1, 'searchClass', 2, 'searchValue', 3], [], e, s, gg);
            var aHE = _mz(z, 'div', ['bindtap', 8, 'class', 1], [], e, s, gg);
            var tIE = _mz(z, 'b4', ['pureText', -1, 'dot', 10], [], e, s, gg);
            var eJE = _oz(z, 11, e, s, gg);
            _(tIE, eJE);
            _(aHE, tIE);
            var bKE = _n('v');
            _rz(z, bKE, 'class', 12, e, s, gg);
            _(aHE, bKE);
            _(lGE, aHE);
            _(oFE, lGE);
            _(oDE, oFE);
            var cEE = _v();
            _(oDE, cEE);
            if (_oz(z, 13, e, s, gg)) {
                cEE.wxVkey = 1;
                var xME = _mz(z, 'bz', ['bind:onTabChange', 14, 'currentTab', 1, 'orderTabNumMap', 2], [], e, s, gg);
                _(cEE, xME);
                var oNE = _mz(
                    z,
                    'b1',
                    [
                        'bind:handleRemarkFilterChange',
                        17,
                        'bind:showActivityPanel',
                        1,
                        'bind:showTimePanel',
                        2,
                        'changeActivityPanelVisible',
                        3,
                        'changeTimePanelVisible',
                        4,
                        'endDateStr',
                        5,
                        'selectActivity',
                        6,
                        'selectedRemarkFilter',
                        7,
                        'startDateStr',
                        8,
                        'timeLabel',
                        9
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(cEE, oNE);
                var oLE = _v();
                _(cEE, oLE);
                if (_oz(z, 27, e, s, gg)) {
                    oLE.wxVkey = 1;
                    var fOE = _mz(z, 'swiper', ['autoplay', -1, 'circular', -1, 'vertical', -1, 'class', 28, 'duration', 1, 'interval', 2], [], e, s, gg);
                    var cPE = _v();
                    _(fOE, cPE);
                    var hQE = function (cSE, oRE, oTE, gg) {
                        var aVE = _v();
                        _(oTE, aVE);
                        var tWE = _oz(z, 33, cSE, oRE, gg);
                        var eXE = _gd(x[0], tWE, e_, d_);
                        if (eXE) {
                            var bYE = _1z(z, 32, cSE, oRE, gg) || {};
                            var cur_globalf = gg.f;
                            aVE.wxXCkey = 3;
                            eXE(bYE, bYE, aVE, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(tWE, x[0], 31, 1332);
                        }
                        return oTE;
                    };
                    cPE.wxXCkey = 2;
                    _2z(z, 31, hQE, e, s, gg, cPE, 'item', 'index', '');
                    _(oLE, fOE);
                }
                oLE.wxXCkey = 1;
            }
            cEE.wxXCkey = 1;
            cEE.wxXCkey = 3;
            _(r, oDE);
            var e6D = _v();
            _(r, e6D);
            if (_oz(z, 34, e, s, gg)) {
                e6D.wxVkey = 1;
                var oZE = _mz(z, 'v', ['class', 35, 'style', 1], [], e, s, gg);
                var x1E = _v();
                _(oZE, x1E);
                if (_oz(z, 37, e, s, gg)) {
                    x1E.wxVkey = 1;
                    var o2E = _n('v');
                    _rz(z, o2E, 'class', 38, e, s, gg);
                    var f3E = _n('v');
                    _rz(z, f3E, 'class', 39, e, s, gg);
                    _(o2E, f3E);
                    var c4E = _n('v');
                    _rz(z, c4E, 'class', 40, e, s, gg);
                    _(o2E, c4E);
                    var h5E = _n('v');
                    _rz(z, h5E, 'class', 41, e, s, gg);
                    _(o2E, h5E);
                    _(x1E, o2E);
                }
                x1E.wxXCkey = 1;
                _(e6D, oZE);
            }
            var b7D = _v();
            _(r, b7D);
            if (_oz(z, 42, e, s, gg)) {
                b7D.wxVkey = 1;
                var o6E = _mz(z, 'e', ['bind:onImpr', 43, 'data-time-key', 1], [], e, s, gg);
                _(b7D, o6E);
            }
            var o8D = _v();
            _(r, o8D);
            if (_oz(z, 45, e, s, gg)) {
                o8D.wxVkey = 1;
                var c7E = _n('v');
                _rz(z, c7E, 'class', 46, e, s, gg);
                var o8E = _n('v');
                _rz(z, o8E, 'class', 47, e, s, gg);
                var l9E = _oz(z, 48, e, s, gg);
                _(o8E, l9E);
                _(c7E, o8E);
                var a0E = _mz(z, 'v', ['bindtap', 49, 'class', 1], [], e, s, gg);
                var tAF = _oz(z, 51, e, s, gg);
                _(a0E, tAF);
                _(c7E, a0E);
                _(o8D, c7E);
            }
            var x9D = _v();
            _(r, x9D);
            if (_oz(z, 52, e, s, gg)) {
                x9D.wxVkey = 1;
                var eBF = _n('v');
                _rz(z, eBF, 'class', 53, e, s, gg);
                var bCF = _mz(z, 's', ['bind:loadMore', 54, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var oDF = _v();
                _(bCF, oDF);
                var xEF = function (fGF, oFF, cHF, gg) {
                    var oJF = _mz(
                        z,
                        'b2',
                        ['bind:updateListItem', 62, 'bind:updateListItemWithData', 1, 'ignoreEmoji', 2, 'index', 3, 'item', 4, 'itemWrapClass', 5, 'trackingInfo', 6],
                        [],
                        fGF,
                        oFF,
                        gg
                    );
                    _(cHF, oJF);
                    return cHF;
                };
                oDF.wxXCkey = 4;
                _2z(z, 60, xEF, e, s, gg, oDF, 'item', 'index', '*this');
                _(eBF, bCF);
                _(x9D, eBF);
            }
            var o0D = _v();
            _(r, o0D);
            if (_oz(z, 69, e, s, gg)) {
                o0D.wxVkey = 1;
                var cKF = _mz(z, 'v', ['class', 70, 'style', 1], [], e, s, gg);
                var oLF = _mz(z, 'bw', ['hintText', 72, 'type', 1], [], e, s, gg);
                _(cKF, oLF);
                _(o0D, cKF);
            }
            var lMF = _mz(z, 'b3', ['bind:changeTime', 74, 'bind:close', 1, 'id', 2, 'show', 3], [], e, s, gg);
            _(r, lMF);
            var fAE = _v();
            _(r, fAE);
            if (_oz(z, 78, e, s, gg)) {
                fAE.wxVkey = 1;
                var aNF = _mz(
                    z,
                    'bx',
                    ['onlyQueryAcgAct', -1, 'bind:changeActivity', 79, 'bind:close', 1, 'id', 2, 'selectActivity', 3, 'show', 4, 'showLocalLifeServerOption', 5, 'trackingData', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(fAE, aNF);
            }
            var cBE = _v();
            _(r, cBE);
            if (_oz(z, 86, e, s, gg)) {
                cBE.wxVkey = 1;
                var tOF = _mz(z, 'b0', ['visible', -1, 'bind:end', 87, 'imgList', 1], [], e, s, gg);
                _(cBE, tOF);
            }
            var hCE = _v();
            _(r, hCE);
            if (_oz(z, 110, e, s, gg)) {
                hCE.wxVkey = 1;
                var ePF = _mz(z, 'b7', ['bind:close', 111, 'showTipDialog', 1], [], e, s, gg);
                _(hCE, ePF);
            }
            e6D.wxXCkey = 1;
            b7D.wxXCkey = 1;
            b7D.wxXCkey = 3;
            o8D.wxXCkey = 1;
            x9D.wxXCkey = 1;
            x9D.wxXCkey = 3;
            o0D.wxXCkey = 1;
            o0D.wxXCkey = 3;
            fAE.wxXCkey = 1;
            fAE.wxXCkey = 3;
            cBE.wxXCkey = 1;
            cBE.wxXCkey = 3;
            hCE.wxXCkey = 1;
            hCE.wxXCkey = 3;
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
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx3_XC_8';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                if (typeof outerGlobal.__webview_engine_version__ != 'undefined' && outerGlobal.__webview_engine_version__ + 0.000001 >= 0.020001 && outerGlobal.__mergeData__) {
                    env = outerGlobal.__mergeData__(env, dd);
                }
                try {
                    main(env, {}, root, global);
                    _tsd(root);
                    if (typeof outerGlobal.__webview_engine_version__ == 'undefined' || outerGlobal.__webview_engine_version__ + 0.000001 < 0.010001) {
                        return _ev(root);
                    }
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
    $gwx3_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b2.wxml'] = [$gwx3_XC_8, './mainAsy/a/b2.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b2.wxml'] = $gwx3_XC_8('./mainAsy/a/b2.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/b2.wxss'] = setCssToHead(
        [
            '@keyframes dotLoading{0%{background-color:#7b7b7b}\n25%{background-color:#a9a9a9}\n75%{background-color:#d0d0d0}\n100%{background-color:#7b7b7b}\n}.',
            [1],
            'a9y{display:initial;z-index:20}\n.',
            [1],
            'a9y,.',
            [1],
            'a9z{width:100%}\n.',
            [1],
            'a9z{position:relative;z-index:0}\n.',
            [1],
            'a9z .',
            [1],
            't5{align-items:center;bottom:',
            [0, 40],
            ';display:flex;left:50%;opacity:1;position:absolute;transform:translateX(-50%)}\n.',
            [1],
            'a9z .',
            [1],
            't5.',
            [1],
            't6{opacity:0}\n.',
            [1],
            'a9z .',
            [1],
            't5 .',
            [1],
            'ly{border-radius:50%;height:',
            [0, 14],
            ';width:',
            [0, 14],
            '}\n.',
            [1],
            'a9z .',
            [1],
            't5 .',
            [1],
            'ly:nth-child(1){animation:dotLoading 1s 0s infinite}\n.',
            [1],
            'a9z .',
            [1],
            't5 .',
            [1],
            'ly:nth-child(2){animation:dotLoading 1s .25s infinite}\n.',
            [1],
            'a9z .',
            [1],
            't5 .',
            [1],
            'ly:nth-child(3){animation:dotLoading 1s .5s infinite}\n.',
            [1],
            'a9z .',
            [1],
            't5 .',
            [1],
            'ly:not(:last-child){margin-right:',
            [0, 12],
            '}\n.',
            [1],
            't7{background:#fff;position:relative}\n.',
            [1],
            't7 .',
            [1],
            't8{border-bottom:1px solid rgba(0,0,0,.03);border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            't7 .',
            [1],
            't9{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 32],
            ';margin-left:',
            [0, 32],
            '}\n.',
            [1],
            't7 .',
            [1],
            't9 .',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            't_{width:100%}\n.',
            [1],
            't-,.',
            [1],
            't_{height:',
            [0, 70],
            '}\n.',
            [1],
            't-{align-items:center;background-color:#fff9e4;display:flex;justify-content:space-between;padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            't-:empty{background-color:initial;display:none}\n.',
            [1],
            't- .',
            [1],
            'dd{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            '}\n.',
            [1],
            't- .',
            [1],
            'dd.',
            [1],
            'ua{color:#ff6722}\n.',
            [1],
            't- .',
            [1],
            'right{align-items:center;display:flex;flex-wrap:nowrap}\n.',
            [1],
            't- .',
            [1],
            'btn,.',
            [1],
            't- .',
            [1],
            'btn::after{background-color:initial!important;border:none;margin:0}\n.',
            [1],
            't- .',
            [1],
            'btn{border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 4],
            ';color:#58595b;font-size:',
            [0, 26],
            ';line-height:1;padding:',
            [0, 8],
            ' ',
            [0, 12],
            '}\n.',
            [1],
            't- .',
            [1],
            'kg{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';justify-content:center;width:',
            [0, 104],
            '}\n.',
            [1],
            'a90,.',
            [1],
            'ub .',
            [1],
            'item-wrap{border-radius:',
            [0, 16],
            ';margin:',
            [0, 16],
            ' ',
            [0, 24],
            ';width:calc(100vw - 2 * ',
            [0, 24],
            ')}\n.',
            [1],
            'a90{background-color:#fff;color:#151519;font-size:',
            [0, 28],
            ';justify-content:space-between;padding:',
            [0, 20],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'a90,.',
            [1],
            'a90 .',
            [1],
            'a91{align-items:center;display:flex}\n.',
            [1],
            'a90 .',
            [1],
            'a91::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/df4b.png.slim.png");background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 36],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'a90 .',
            [1],
            'a92{background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;height:',
            [0, 42],
            ';line-height:',
            [0, 42],
            ';text-align:center;width:',
            [0, 84],
            '}\n.',
            [1],
            'tt{width:100%}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/b2.wxss'
        }
    );
}
