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
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'changeStatus']);
                Z([3, 'd_d']);
                Z([3, 'd5p']);
                Z([[7], [3, 'showSelect']]);
                Z([
                    a,
                    [3, 'vr '],
                    [
                        [2, '?:'],
                        [[7], [3, 'selected']],
                        [1, 'hmc'],
                        [1, 'hmb']
                    ]
                ]);
                Z([3, 'hmd']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'serialNo']]]);
                Z([3, 'h']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'userInfo']], [3, 'avatar']]);
                Z([3, 'j2']);
                Z([a, [[6], [[6], [[7], [3, 'item']], [3, 'userInfo']], [3, 'nickname']]]);
                Z([3, 'cml']);
                Z([3, 'ek9']);
                Z([3, 'bd']);
                Z([a, [[6], [[6], [[7], [3, 'item']], [3, 'customPrize']], [3, 'customPrizeName']]]);
                Z([[7], [3, 'showTag']]);
                Z([3, 'bd hme']);
                Z([3, '已核销']);
                Z([3, 'bd bal']);
                Z([3, '兑换码：']);
                Z([a, [[6], [[6], [[7], [3, 'item']], [3, 'customPrize']], [3, 'redeemCode']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_73_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_73_1;
        }
        function gz$gwx8_XC_73_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_73_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_73_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_73_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '奖品核销']);
                Z([3, 'c8g']);
                Z([[7], [3, 'hasRecord']]);
                Z([3, 'byr']);
                Z([3, 'background-color: rgba(0,0,0,0.03);']);
                Z([3, 'handleSearch']);
                Z([3, 'c8i']);
                Z([3, '搜索兑换码/中奖序号']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z(z[10]);
                Z([3, 'c8j c8k']);
                Z([3, 't']);
                Z([3, '搜索结果']);
                Z([
                    [9],
                    [[9], [[9], [[8], 'verifyData', [[7], [3, 'verifyData']]], [[8], 'selectMap', [[7], [3, 'selectMap']]]], [[8], 'PRIZE_STATUS', [[7], [3, 'PRIZE_STATUS']]]],
                    [[8], 'searchValue', [[7], [3, 'searchValue']]]
                ]);
                Z([3, 'drawRecord']);
                Z(z[3]);
                Z([3, 'c8j']);
                Z(z[13]);
                Z([3, '待核销']);
                Z([[6], [[6], [[7], [3, 'waitData']], [3, 'list']], [3, 'length']]);
                Z([3, 'vc']);
                Z([[6], [[7], [3, 'waitData']], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'item-wrap']);
                Z([3, 'changeSelectStatus']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'selectMap']], [[6], [[7], [3, 'item']], [3, 'recordSn']]]
                    ]
                ]);
                Z([3, 'c8m']);
                Z([3, '暂无待核销的商品']);
                Z([[6], [[7], [3, 'waitData']], [3, 'hasMore']]);
                Z([3, 'loadWaitRecord']);
                Z([3, 'c8n']);
                Z([3, 'bvn c8o']);
                Z([3, '查看更多']);
                Z([3, 'wx/045e.png']);
                Z([3, 'c8j c8l']);
                Z(z[13]);
                Z([3, '已核销']);
                Z(z[15]);
                Z(z[16]);
                Z([
                    [2, '!'],
                    [[7], [3, 'loading']]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无可核销商品']);
                Z(z[3]);
                Z([3, 'aya']);
                Z([3, 'handleConfirm']);
                Z([
                    a,
                    [3, 'btn '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'selectList']], [3, 'length']],
                        [1, ''],
                        [1, 'c8p']
                    ]
                ]);
                Z([
                    a,
                    [3, '奖品核销（'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'selectList']], [3, 'length']],
                        [1, 0]
                    ],
                    [3, '）']
                ]);
                Z(z[16]);
                Z([[6], [[6], [[7], [3, 'verifyData']], [3, 'list']], [3, 'length']]);
                Z(z[22]);
                Z([3, 'loadVerifyRecord']);
                Z([[6], [[7], [3, 'verifyData']], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[6], [[7], [3, 'verifyData']], [3, 'list']]);
                Z(z[24]);
                Z(z[25]);
                Z(z[26]);
                Z(z[27]);
                Z(z[28]);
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
                Z(z[43]);
                Z(z[10]);
                Z([3, '请输入正确的兑换码或中奖序号(如“X782392”或“10”)']);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z(z[29]);
                Z([3, '暂无已核销的商品']);
                Z([[7], [3, 'showConfirm']]);
                Z([3, 'handleCancel']);
                Z([3, 'handleSubmit']);
                Z([3, '取消']);
                Z([3, '确认']);
                Z([3, 'lt']);
                Z([3, 'b0e']);
                Z(z[13]);
                Z([3, '确认核销以下奖品？']);
                Z([3, 'a6q']);
                Z([[7], [3, 'selectList']]);
                Z(z[24]);
                Z([3, 'ack']);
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
            var b1YG = _mz(z, 'v', ['catchtap', 0, 'class', 1], [], e, s, gg);
            var o2YG = _n('v');
            _rz(z, o2YG, 'class', 2, e, s, gg);
            var x3YG = _v();
            _(o2YG, x3YG);
            if (_oz(z, 3, e, s, gg)) {
                x3YG.wxVkey = 1;
                var o4YG = _n('v');
                _rz(z, o4YG, 'class', 4, e, s, gg);
                _(x3YG, o4YG);
            }
            var f5YG = _n('v');
            _rz(z, f5YG, 'class', 5, e, s, gg);
            var c6YG = _oz(z, 6, e, s, gg);
            _(f5YG, c6YG);
            _(o2YG, f5YG);
            var h7YG = _mz(z, 'j', ['externalClass', 7, 'src', 1], [], e, s, gg);
            _(o2YG, h7YG);
            var o8YG = _n('v');
            _rz(z, o8YG, 'class', 9, e, s, gg);
            var c9YG = _oz(z, 10, e, s, gg);
            _(o8YG, c9YG);
            _(o2YG, o8YG);
            x3YG.wxXCkey = 1;
            _(b1YG, o2YG);
            var o0YG = _n('v');
            _rz(z, o0YG, 'class', 11, e, s, gg);
            var lAZG = _n('v');
            _rz(z, lAZG, 'class', 12, e, s, gg);
            var tCZG = _n('text');
            _rz(z, tCZG, 'class', 13, e, s, gg);
            var eDZG = _oz(z, 14, e, s, gg);
            _(tCZG, eDZG);
            _(lAZG, tCZG);
            var aBZG = _v();
            _(lAZG, aBZG);
            if (_oz(z, 15, e, s, gg)) {
                aBZG.wxVkey = 1;
                var bEZG = _n('v');
                _rz(z, bEZG, 'class', 16, e, s, gg);
                var oFZG = _oz(z, 17, e, s, gg);
                _(bEZG, oFZG);
                _(aBZG, bEZG);
            }
            aBZG.wxXCkey = 1;
            _(o0YG, lAZG);
            var xGZG = _n('v');
            _rz(z, xGZG, 'class', 18, e, s, gg);
            var oHZG = _oz(z, 19, e, s, gg);
            _(xGZG, oHZG);
            var fIZG = _n('text');
            var cJZG = _oz(z, 20, e, s, gg);
            _(fIZG, cJZG);
            _(xGZG, fIZG);
            _(o0YG, xGZG);
            _(b1YG, o0YG);
            _(r, b1YG);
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
                if (_oz(z, 51, e, s, gg)) {
                    oB.wxVkey = 1;
                    var xC = _n('v');
                    _rz(z, xC, 'class', 52, e, s, gg);
                    var oD = _mz(z, 's', ['bind:loadMore', 53, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var fE = _v();
                    _(oD, fE);
                    var cF = function (oH, hG, cI, gg) {
                        var lK = _n('v');
                        _rz(z, lK, 'class', 60, oH, hG, gg);
                        var aL = _mz(z, 'kd', ['bind:changeStatus', 61, 'item', 1, 'selected', 2, 'showSelect', 3, 'showTag', 4], [], oH, hG, gg);
                        _(lK, aL);
                        _(cI, lK);
                        return cI;
                    };
                    fE.wxXCkey = 4;
                    _2z(z, 58, cF, e, s, gg, fE, 'item', 'index', 'index');
                    _(xC, oD);
                    _(oB, xC);
                } else if (_oz(z, 66, e, s, gg)) {
                    oB.wxVkey = 2;
                    var tM = _n('v');
                    _rz(z, tM, 'class', 67, e, s, gg);
                    var eN = _v();
                    _(tM, eN);
                    if (_oz(z, 68, e, s, gg)) {
                        eN.wxVkey = 1;
                        var bO = _mz(z, 'bw', ['content', 69, 'hintText', 1, 'type', 2], [], e, s, gg);
                        _(eN, bO);
                    } else {
                        eN.wxVkey = 2;
                        var oP = _n('v');
                        _rz(z, oP, 'class', 72, e, s, gg);
                        var xQ = _oz(z, 73, e, s, gg);
                        _(oP, xQ);
                        _(eN, oP);
                    }
                    eN.wxXCkey = 1;
                    eN.wxXCkey = 3;
                    _(oB, tM);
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
            var oLZG = _n('r');
            _rz(z, oLZG, 'style', 0, e, s, gg);
            var oNZG = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oLZG, oNZG);
            var lOZG = _n('v');
            _rz(z, lOZG, 'class', 2, e, s, gg);
            var aPZG = _v();
            _(lOZG, aPZG);
            if (_oz(z, 3, e, s, gg)) {
                aPZG.wxVkey = 1;
                var bSZG = _n('v');
                _rz(z, bSZG, 'class', 4, e, s, gg);
                var oTZG = _mz(z, 'cq', ['backStyle', 5, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
                _(bSZG, oTZG);
                _(aPZG, bSZG);
            }
            var tQZG = _v();
            _(lOZG, tQZG);
            if (_oz(z, 11, e, s, gg)) {
                tQZG.wxVkey = 1;
                var xUZG = _n('v');
                _rz(z, xUZG, 'class', 12, e, s, gg);
                var oVZG = _n('v');
                _rz(z, oVZG, 'class', 13, e, s, gg);
                var fWZG = _oz(z, 14, e, s, gg);
                _(oVZG, fWZG);
                _(xUZG, oVZG);
                var cXZG = _v();
                _(xUZG, cXZG);
                var hYZG = _oz(z, 16, e, s, gg);
                var oZZG = _gd(x[1], hYZG, e_, d_);
                if (oZZG) {
                    var c1ZG = _1z(z, 15, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    cXZG.wxXCkey = 3;
                    oZZG(c1ZG, c1ZG, cXZG, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(hYZG, x[1], 3, 358);
                }
                _(tQZG, xUZG);
            } else if (_oz(z, 17, e, s, gg)) {
                tQZG.wxVkey = 2;
                var o2ZG = _n('v');
                _rz(z, o2ZG, 'class', 18, e, s, gg);
                var t5ZG = _n('v');
                _rz(z, t5ZG, 'class', 19, e, s, gg);
                var e6ZG = _oz(z, 20, e, s, gg);
                _(t5ZG, e6ZG);
                _(o2ZG, t5ZG);
                var l3ZG = _v();
                _(o2ZG, l3ZG);
                if (_oz(z, 21, e, s, gg)) {
                    l3ZG.wxVkey = 1;
                    var b7ZG = _n('v');
                    _rz(z, b7ZG, 'class', 22, e, s, gg);
                    var o8ZG = _v();
                    _(b7ZG, o8ZG);
                    var x9ZG = function (fA1G, o0ZG, cB1G, gg) {
                        var oD1G = _n('v');
                        _rz(z, oD1G, 'class', 25, fA1G, o0ZG, gg);
                        var cE1G = _mz(z, 'kd', ['showSelect', -1, 'bind:changeStatus', 26, 'item', 1, 'selected', 2], [], fA1G, o0ZG, gg);
                        _(oD1G, cE1G);
                        _(cB1G, oD1G);
                        return cB1G;
                    };
                    o8ZG.wxXCkey = 4;
                    _2z(z, 23, x9ZG, e, s, gg, o8ZG, 'item', 'index', 'index');
                    _(l3ZG, b7ZG);
                } else {
                    l3ZG.wxVkey = 2;
                    var oF1G = _n('v');
                    _rz(z, oF1G, 'class', 29, e, s, gg);
                    var lG1G = _oz(z, 30, e, s, gg);
                    _(oF1G, lG1G);
                    _(l3ZG, oF1G);
                }
                var a4ZG = _v();
                _(o2ZG, a4ZG);
                if (_oz(z, 31, e, s, gg)) {
                    a4ZG.wxVkey = 1;
                    var aH1G = _mz(z, 'v', ['bindtap', 32, 'class', 1], [], e, s, gg);
                    var tI1G = _n('v');
                    _rz(z, tI1G, 'class', 34, e, s, gg);
                    var eJ1G = _oz(z, 35, e, s, gg);
                    _(tI1G, eJ1G);
                    _(aH1G, tI1G);
                    var bK1G = _n('a');
                    _rz(z, bK1G, 'src', 36, e, s, gg);
                    _(aH1G, bK1G);
                    _(a4ZG, aH1G);
                }
                l3ZG.wxXCkey = 1;
                l3ZG.wxXCkey = 3;
                a4ZG.wxXCkey = 1;
                a4ZG.wxXCkey = 3;
                _(tQZG, o2ZG);
                var oL1G = _n('v');
                _rz(z, oL1G, 'class', 37, e, s, gg);
                var xM1G = _n('v');
                _rz(z, xM1G, 'class', 38, e, s, gg);
                var oN1G = _oz(z, 39, e, s, gg);
                _(xM1G, oN1G);
                _(oL1G, xM1G);
                var fO1G = _v();
                _(oL1G, fO1G);
                var cP1G = _oz(z, 41, e, s, gg);
                var hQ1G = _gd(x[1], cP1G, e_, d_);
                if (hQ1G) {
                    var oR1G = _1z(z, 40, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    fO1G.wxXCkey = 3;
                    hQ1G(oR1G, oR1G, fO1G, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(cP1G, x[1], 3, 1000);
                }
                _(tQZG, oL1G);
            } else if (_oz(z, 42, e, s, gg)) {
                tQZG.wxVkey = 3;
                var cS1G = _n('v');
                _rz(z, cS1G, 'class', 43, e, s, gg);
                var oT1G = _n('bw');
                _rz(z, oT1G, 'hintText', 44, e, s, gg);
                _(cS1G, oT1G);
                _(tQZG, cS1G);
            }
            var lU1G = _n('t');
            _(lOZG, lU1G);
            var eRZG = _v();
            _(lOZG, eRZG);
            if (_oz(z, 45, e, s, gg)) {
                eRZG.wxVkey = 1;
                var aV1G = _n('v');
                _rz(z, aV1G, 'class', 46, e, s, gg);
                var tW1G = _mz(z, 'v', ['catchtap', 47, 'class', 1], [], e, s, gg);
                var eX1G = _oz(z, 49, e, s, gg);
                _(tW1G, eX1G);
                _(aV1G, tW1G);
                var bY1G = _n('t');
                _(aV1G, bY1G);
                _(eRZG, aV1G);
            }
            aPZG.wxXCkey = 1;
            aPZG.wxXCkey = 3;
            tQZG.wxXCkey = 1;
            tQZG.wxXCkey = 3;
            tQZG.wxXCkey = 3;
            eRZG.wxXCkey = 1;
            eRZG.wxXCkey = 3;
            _(oLZG, lOZG);
            var cMZG = _v();
            _(oLZG, cMZG);
            if (_oz(z, 74, e, s, gg)) {
                cMZG.wxVkey = 1;
                var oZ1G = _mz(z, 'i', ['bind:cancel', 75, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4], [], e, s, gg);
                var x11G = _n('v');
                _rz(z, x11G, 'class', 80, e, s, gg);
                var o21G = _n('v');
                _rz(z, o21G, 'class', 81, e, s, gg);
                var f31G = _oz(z, 82, e, s, gg);
                _(o21G, f31G);
                _(x11G, o21G);
                var c41G = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 83], [], e, s, gg);
                var h51G = _v();
                _(c41G, h51G);
                var o61G = function (o81G, c71G, l91G, gg) {
                    var tA2G = _n('v');
                    _rz(z, tA2G, 'class', 86, o81G, c71G, gg);
                    var eB2G = _mz(z, 'kd', ['externalClass', 87, 'item', 1], [], o81G, c71G, gg);
                    _(tA2G, eB2G);
                    _(l91G, tA2G);
                    return l91G;
                };
                h51G.wxXCkey = 4;
                _2z(z, 84, o61G, e, s, gg, h51G, 'item', 'index', 'index');
                _(x11G, c41G);
                _(oZ1G, x11G);
                _(cMZG, oZ1G);
            }
            cMZG.wxXCkey = 1;
            cMZG.wxXCkey = 3;
            _(r, oLZG);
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
            outerGlobal.__wxml_comp_version__ = 0.02;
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
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/luckyDrawConfirm/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'd_d{justify-content:space-between}\n.',
            [1],
            'd_d,.',
            [1],
            'd_d .',
            [1],
            'd5p{align-items:center;display:flex}\n.',
            [1],
            'd_d .',
            [1],
            'd5p .',
            [1],
            'vr{height:',
            [0, 36],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'd_d .',
            [1],
            'd5p .',
            [1],
            'vr.',
            [1],
            'hmb{border:',
            [0, 2],
            ' solid rgba(0,0,0,.16);border-radius:50%}\n.',
            [1],
            'd_d .',
            [1],
            'd5p .',
            [1],
            'vr.',
            [1],
            'hmc{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c7aa.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'd_d .',
            [1],
            'd5p .',
            [1],
            'hmd{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-right:',
            [0, 4],
            ';text-align:center;width:',
            [0, 60],
            '}\n.',
            [1],
            'd_d .',
            [1],
            'd5p .',
            [1],
            'h{border-radius:',
            [0, 4],
            ';height:',
            [0, 40],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'd_d .',
            [1],
            'd5p .',
            [1],
            'j2{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 32],
            ';margin-left:',
            [0, 12],
            ';max-width:',
            [0, 200],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'd_d .',
            [1],
            'cml{flex-shrink:0}\n.',
            [1],
            'd_d .',
            [1],
            'cml .',
            [1],
            'bd{font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';max-width:',
            [0, 240],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'd_d .',
            [1],
            'cml .',
            [1],
            'ek9{align-items:center;color:#151516;display:flex;justify-content:flex-end}\n.',
            [1],
            'd_d .',
            [1],
            'cml .',
            [1],
            'ek9 .',
            [1],
            'hme{background-color:rgba(7,193,96,.08);border-radius:',
            [0, 4],
            ';color:#07c160;height:',
            [0, 36],
            ';line-height:',
            [0, 36],
            ';margin-left:',
            [0, 8],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'd_d .',
            [1],
            'cml .',
            [1],
            'bal{align-items:center;color:#9c9c9c;display:flex;margin-top:',
            [0, 12],
            '}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/luckyDrawConfirm/a/a.wxss'
        }
    );
    __wxAppCode__['packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'c8g{padding-bottom:',
            [0, 162],
            '}\n.',
            [1],
            'c8g .',
            [1],
            'byr{background:#fff;border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'c8g .',
            [1],
            'byr .',
            [1],
            'c8i{width:',
            [0, 686],
            '}\n.',
            [1],
            'c8g .',
            [1],
            'c8j{background:#fff}\n.',
            [1],
            'c8g .',
            [1],
            'c8j.',
            [1],
            'c8k{min-height:',
            [0, 1160],
            '}\n.',
            [1],
            'c8g .',
            [1],
            'c8j.',
            [1],
            'c8l{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'c8g .',
            [1],
            'c8j .',
            [1],
            't{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 32],
            ';font-weight:500;height:',
            [0, 96],
            '}\n.',
            [1],
            'c8g .',
            [1],
            'c8j .',
            [1],
            't,.',
            [1],
            'c8g .',
            [1],
            'c8j .',
            [1],
            'vc{padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'c8g .',
            [1],
            'c8j .',
            [1],
            'vc .',
            [1],
            'item-wrap{border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 24],
            ' 0}\n.',
            [1],
            'c8g .',
            [1],
            'c8j .',
            [1],
            'vc .',
            [1],
            'item-wrap:first-child{border-top:none}\n.',
            [1],
            'c8g .',
            [1],
            'c8j .',
            [1],
            'c8m{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';padding:',
            [0, 64],
            ' 0;text-align:center}\n.',
            [1],
            'c8g .',
            [1],
            'c8j .',
            [1],
            'c8n{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;justify-content:center;padding:',
            [0, 32],
            ' 0}\n.',
            [1],
            'c8g .',
            [1],
            'c8j .',
            [1],
            'c8n .',
            [1],
            'c8o{color:#9c9c9c}\n.',
            [1],
            'c8g .',
            [1],
            'c8j .',
            [1],
            'c8n wx-image{height:',
            [0, 14],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 22],
            '}\n.',
            [1],
            'c8g .',
            [1],
            'aya{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;z-index:99}\n.',
            [1],
            'c8g .',
            [1],
            'aya .',
            [1],
            'btn{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 702],
            '}\n.',
            [1],
            'c8g .',
            [1],
            'aya .',
            [1],
            'btn.',
            [1],
            'c8p{background:rgba(7,193,96,.6)}\n.',
            [1],
            'lt{background:#fff;border-radius:',
            [0, 16],
            ';padding:0}\n.',
            [1],
            'lt .',
            [1],
            'b0e .',
            [1],
            't{border-bottom:1px solid rgba(0,0,0,.03);color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 34],
            ';padding-bottom:',
            [0, 48],
            ';text-align:center}\n.',
            [1],
            'lt .',
            [1],
            'b0e .',
            [1],
            'a6q{max-height:',
            [0, 900],
            '}\n.',
            [1],
            'lt .',
            [1],
            'b0e .',
            [1],
            'a6q .',
            [1],
            'ack{padding:',
            [0, 24],
            ' ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'lt .',
            [1],
            'b0e .',
            [1],
            'a6q .',
            [1],
            'ack:not(:last-child)::after{background:rgba(0,0,0,.02);bottom:0;content:"";height:',
            [0, 2],
            ';left:',
            [0, 32],
            ';position:absolute;right:',
            [0, 32],
            ';z-index:9}\n.',
            [1],
            'lt .',
            [1],
            'b0e .',
            [1],
            'a6q .',
            [1],
            'ack .',
            [1],
            'b6k{max-width:',
            [0, 160],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.wxss:1:834)',
        {
            path: './packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.wxss'
        }
    );
}
