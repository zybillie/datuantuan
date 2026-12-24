$gwx10_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_8 || [];
        function gz$gwx10_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'agc '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'goodsInfo']], [3, 'goodsActivityType']],
                                [1, 1]
                            ]
                        ],
                        [1, 'dn6'],
                        [1, '']
                    ]
                ]);
                Z([3, 'r5']);
                Z([3, 'sk']);
                Z([3, 'un']);
                Z([3, '160']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'galleryUrl']], [1, 0]], [3, 'url']],
                    [[7], [3, 'defaultImg']]
                ]);
                Z([
                    a,
                    [3, 'agr '],
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'quantity']],
                            [1, 20]
                        ],
                        [1, 'dnw'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'quantityType']],
                    [1, 1]
                ]);
                Z([3, '库存不限']);
                Z([
                    [2, '&&'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'quantity']],
                        [1, 1000000]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'quantityType']],
                        [1, 0]
                    ]
                ]);
                Z([3, '剩100w+件']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '<='],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'quantity']],
                            [1, 20]
                        ],
                        [1, '仅剩'],
                        [1, '剩']
                    ]
                ]);
                Z([3, 'agp']);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'quantity']]]);
                Z([3, '件']);
                Z([3, 'age']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'goodsActivityType']],
                        [1, 1]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']]
                    ]
                ]);
                Z([3, 'dnx']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']],
                    [1, 'dnz'],
                    [1, 'dny']
                ]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']]
                ]);
                Z([3, 'kd']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'noStartGoodsSpike']],
                    [1, '后开始'],
                    [1, '后结束']
                ]);
                Z([3, 'agM']);
                Z(z[22]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'spikeEndTime']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'noStartGoodsSpike']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'goodsSpikeGoing']]
                    ]
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'spikeStartTime']]);
                Z([3, 'dn0']);
                Z([3, '已结束']);
                Z([3, 'z_']);
                Z([3, 'z-']);
                Z([3, 'dn1']);
                Z([3, '_a']);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'goodsName']]]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsDesc']]);
                Z([3, '_i']);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'goodsDesc']]]);
                Z([3, 'dn2']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'minBuy']]
                    ],
                    [
                        [2, '&&'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'labels']],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'labels']], [3, 'length']]
                    ]
                ]);
                Z([3, 'dn3']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'minBuy']]
                ]);
                Z([3, 'ag6']);
                Z([3, 'ag7']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']],
                    [1, 'dn5'],
                    [1, '_t']
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']]);
                Z([a, [3, '限购'], [[6], [[7], [3, 'goodsInfo']], [3, 'limitBuy']], z[14]]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'minBuy']]);
                Z([3, '必须购买']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'labels']]);
                Z([3, 'index']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'labels']],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'labels']], [3, 'length']]
                ]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'hadEndGoodsSpike']],
                    [1, 'dn4'],
                    [1, 'aba']
                ]);
                Z([a, [3, ' '], [[7], [3, 'item']], [3, ' ']]);
                Z([3, 'ag_']);
                Z([3, 'aha']);
                Z([3, 'ep']);
                Z([3, '￥']);
                Z([a, z[52][1], [[7], [3, 'fmtPrice']], z[52][1]]);
                Z([[7], [3, 'marketPriceYuan']]);
                Z([3, '_z']);
                Z([a, [3, ' ￥'], [[7], [3, 'marketPriceYuan']], z[52][1]]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'skuStrList']], [3, 'length']]
                    ],
                    [
                        [2, '==='],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'skuStrList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, '_v']);
                Z([[7], [3, 'selectSkuName']]);
                Z([3, 'goods-spec-text']);
                Z([a, [3, '/'], [[7], [3, 'selectSkuName']]]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'totalSoldQuantity']]);
                Z([3, 'ag8']);
                Z([3, 'ag9']);
                Z([a, [3, '已团'], [[6], [[7], [3, 'goodsInfo']], [3, 'totalSoldQuantity']]]);
                Z(z[38]);
                Z(z[53]);
                Z(z[54]);
                Z(z[55]);
                Z(z[56]);
                Z([a, z[52][1], z[57][2], z[52][1]]);
                Z(z[58]);
                Z(z[59]);
                Z([a, z[60][1], z[60][2], z[52][1]]);
                Z(z[61]);
                Z(z[62]);
                Z(z[63]);
                Z(z[64]);
                Z([a, z[65][1], z[65][2]]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'skuStrList']]);
                Z(z[49]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'skuStrList']],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'skuStrList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'dn7']);
                Z([a, z[52][2]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_8 = true;
        var x = ['./packageCreate/a/h/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_8_1();
            var o6MB = _n('v');
            var l7MB = _n('v');
            _rz(z, l7MB, 'class', 0, e, s, gg);
            var a8MB = _n('v');
            _rz(z, a8MB, 'class', 1, e, s, gg);
            var t9MB = _n('v');
            _rz(z, t9MB, 'class', 2, e, s, gg);
            var e0MB = _n('j');
            var bANB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 3, 'resizeWidth', 1, 'src', 2], [], e, s, gg);
            _(e0MB, bANB);
            _(t9MB, e0MB);
            var oBNB = _n('v');
            _rz(z, oBNB, 'class', 6, e, s, gg);
            var xCNB = _v();
            _(oBNB, xCNB);
            if (_oz(z, 7, e, s, gg)) {
                xCNB.wxVkey = 1;
                var oDNB = _n('text');
                var fENB = _oz(z, 8, e, s, gg);
                _(oDNB, fENB);
                _(xCNB, oDNB);
            } else if (_oz(z, 9, e, s, gg)) {
                xCNB.wxVkey = 2;
                var cFNB = _n('text');
                var hGNB = _oz(z, 10, e, s, gg);
                _(cFNB, hGNB);
                _(xCNB, cFNB);
            } else {
                xCNB.wxVkey = 3;
                var oHNB = _n('text');
                var cINB = _oz(z, 11, e, s, gg);
                _(oHNB, cINB);
                var oJNB = _n('text');
                _rz(z, oJNB, 'class', 12, e, s, gg);
                var lKNB = _oz(z, 13, e, s, gg);
                _(oJNB, lKNB);
                _(oHNB, oJNB);
                var aLNB = _oz(z, 14, e, s, gg);
                _(oHNB, aLNB);
                _(xCNB, oHNB);
            }
            xCNB.wxXCkey = 1;
            _(t9MB, oBNB);
            _(a8MB, t9MB);
            var tMNB = _n('v');
            _rz(z, tMNB, 'class', 15, e, s, gg);
            var eNNB = _v();
            _(tMNB, eNNB);
            if (_oz(z, 16, e, s, gg)) {
                eNNB.wxVkey = 1;
                var bONB = _n('v');
                _rz(z, bONB, 'class', 17, e, s, gg);
                var xQNB = _n('v');
                _rz(z, xQNB, 'class', 18, e, s, gg);
                _(bONB, xQNB);
                var oPNB = _v();
                _(bONB, oPNB);
                if (_oz(z, 19, e, s, gg)) {
                    oPNB.wxVkey = 1;
                    var oRNB = _n('v');
                    _rz(z, oRNB, 'class', 20, e, s, gg);
                    var fSNB = _mz(z, 'q', ['afterText', 21, 'bind:activityStart', 1, 'bind:activityStop', 2, 'endTime', 3, 'notStart', 4, 'startTime', 5], [], e, s, gg);
                    _(oRNB, fSNB);
                    _(oPNB, oRNB);
                } else {
                    oPNB.wxVkey = 2;
                    var cTNB = _n('v');
                    _rz(z, cTNB, 'class', 27, e, s, gg);
                    var hUNB = _oz(z, 28, e, s, gg);
                    _(cTNB, hUNB);
                    _(oPNB, cTNB);
                }
                oPNB.wxXCkey = 1;
                oPNB.wxXCkey = 3;
                _(eNNB, bONB);
            }
            var oVNB = _n('v');
            _rz(z, oVNB, 'class', 29, e, s, gg);
            var oXNB = _n('v');
            _rz(z, oXNB, 'class', 30, e, s, gg);
            var lYNB = _n('v');
            _rz(z, lYNB, 'class', 31, e, s, gg);
            var t1NB = _n('v');
            _rz(z, t1NB, 'class', 32, e, s, gg);
            var e2NB = _oz(z, 33, e, s, gg);
            _(t1NB, e2NB);
            _(lYNB, t1NB);
            var aZNB = _v();
            _(lYNB, aZNB);
            if (_oz(z, 34, e, s, gg)) {
                aZNB.wxVkey = 1;
                var b3NB = _n('v');
                _rz(z, b3NB, 'class', 35, e, s, gg);
                var o4NB = _oz(z, 36, e, s, gg);
                _(b3NB, o4NB);
                _(aZNB, b3NB);
            }
            aZNB.wxXCkey = 1;
            _(oXNB, lYNB);
            _(oVNB, oXNB);
            var x5NB = _n('v');
            _rz(z, x5NB, 'class', 37, e, s, gg);
            var o6NB = _v();
            _(x5NB, o6NB);
            if (_oz(z, 38, e, s, gg)) {
                o6NB.wxVkey = 1;
                var c8NB = _n('v');
                _rz(z, c8NB, 'class', 39, e, s, gg);
                var h9NB = _v();
                _(c8NB, h9NB);
                if (_oz(z, 40, e, s, gg)) {
                    h9NB.wxVkey = 1;
                    var o0NB = _n('v');
                    _rz(z, o0NB, 'class', 41, e, s, gg);
                    var cAOB = _n('v');
                    _rz(z, cAOB, 'class', 42, e, s, gg);
                    var oBOB = _n('v');
                    _rz(z, oBOB, 'class', 43, e, s, gg);
                    var lCOB = _v();
                    _(oBOB, lCOB);
                    if (_oz(z, 44, e, s, gg)) {
                        lCOB.wxVkey = 1;
                        var aDOB = _oz(z, 45, e, s, gg);
                        _(lCOB, aDOB);
                    } else if (_oz(z, 46, e, s, gg)) {
                        lCOB.wxVkey = 2;
                        var tEOB = _oz(z, 47, e, s, gg);
                        _(lCOB, tEOB);
                    }
                    lCOB.wxXCkey = 1;
                    _(cAOB, oBOB);
                    _(o0NB, cAOB);
                    _(h9NB, o0NB);
                }
                var eFOB = _v();
                _(c8NB, eFOB);
                var bGOB = function (xIOB, oHOB, oJOB, gg) {
                    var cLOB = _v();
                    _(oJOB, cLOB);
                    if (_oz(z, 50, xIOB, oHOB, gg)) {
                        cLOB.wxVkey = 1;
                        var hMOB = _n('v');
                        _rz(z, hMOB, 'class', 51, xIOB, oHOB, gg);
                        var oNOB = _oz(z, 52, xIOB, oHOB, gg);
                        _(hMOB, oNOB);
                        _(cLOB, hMOB);
                    }
                    cLOB.wxXCkey = 1;
                    return oJOB;
                };
                eFOB.wxXCkey = 2;
                _2z(z, 48, bGOB, e, s, gg, eFOB, 'item', 'index', 'index');
                h9NB.wxXCkey = 1;
                _(o6NB, c8NB);
            } else {
                o6NB.wxVkey = 2;
                var cOOB = _n('v');
                _rz(z, cOOB, 'class', 53, e, s, gg);
                var oPOB = _n('v');
                _rz(z, oPOB, 'class', 54, e, s, gg);
                var tSOB = _n('v');
                _rz(z, tSOB, 'class', 55, e, s, gg);
                var eTOB = _n('text');
                var bUOB = _oz(z, 56, e, s, gg);
                _(eTOB, bUOB);
                _(tSOB, eTOB);
                var oVOB = _oz(z, 57, e, s, gg);
                _(tSOB, oVOB);
                _(oPOB, tSOB);
                var lQOB = _v();
                _(oPOB, lQOB);
                if (_oz(z, 58, e, s, gg)) {
                    lQOB.wxVkey = 1;
                    var xWOB = _n('v');
                    _rz(z, xWOB, 'class', 59, e, s, gg);
                    var oXOB = _oz(z, 60, e, s, gg);
                    _(xWOB, oXOB);
                    _(lQOB, xWOB);
                }
                var aROB = _v();
                _(oPOB, aROB);
                if (_oz(z, 61, e, s, gg)) {
                    aROB.wxVkey = 1;
                    var fYOB = _n('v');
                    _rz(z, fYOB, 'class', 62, e, s, gg);
                    var cZOB = _v();
                    _(fYOB, cZOB);
                    if (_oz(z, 63, e, s, gg)) {
                        cZOB.wxVkey = 1;
                        var h1OB = _n('v');
                        _rz(z, h1OB, 'class', 64, e, s, gg);
                        var o2OB = _oz(z, 65, e, s, gg);
                        _(h1OB, o2OB);
                        _(cZOB, h1OB);
                    }
                    cZOB.wxXCkey = 1;
                    _(aROB, fYOB);
                }
                lQOB.wxXCkey = 1;
                aROB.wxXCkey = 1;
                _(cOOB, oPOB);
                _(o6NB, cOOB);
            }
            var f7NB = _v();
            _(x5NB, f7NB);
            if (_oz(z, 66, e, s, gg)) {
                f7NB.wxVkey = 1;
                var c3OB = _n('v');
                _rz(z, c3OB, 'class', 67, e, s, gg);
                var o4OB = _n('v');
                _rz(z, o4OB, 'class', 68, e, s, gg);
                var l5OB = _oz(z, 69, e, s, gg);
                _(o4OB, l5OB);
                _(c3OB, o4OB);
                _(f7NB, c3OB);
            }
            o6NB.wxXCkey = 1;
            f7NB.wxXCkey = 1;
            _(oVNB, x5NB);
            var cWNB = _v();
            _(oVNB, cWNB);
            if (_oz(z, 70, e, s, gg)) {
                cWNB.wxVkey = 1;
                var a6OB = _n('v');
                _rz(z, a6OB, 'class', 71, e, s, gg);
                var t7OB = _n('v');
                _rz(z, t7OB, 'class', 72, e, s, gg);
                var o0OB = _n('v');
                _rz(z, o0OB, 'class', 73, e, s, gg);
                var xAPB = _n('text');
                var oBPB = _oz(z, 74, e, s, gg);
                _(xAPB, oBPB);
                _(o0OB, xAPB);
                var fCPB = _oz(z, 75, e, s, gg);
                _(o0OB, fCPB);
                _(t7OB, o0OB);
                var e8OB = _v();
                _(t7OB, e8OB);
                if (_oz(z, 76, e, s, gg)) {
                    e8OB.wxVkey = 1;
                    var cDPB = _n('v');
                    _rz(z, cDPB, 'class', 77, e, s, gg);
                    var hEPB = _oz(z, 78, e, s, gg);
                    _(cDPB, hEPB);
                    _(e8OB, cDPB);
                }
                var b9OB = _v();
                _(t7OB, b9OB);
                if (_oz(z, 79, e, s, gg)) {
                    b9OB.wxVkey = 1;
                    var oFPB = _n('v');
                    _rz(z, oFPB, 'class', 80, e, s, gg);
                    var cGPB = _v();
                    _(oFPB, cGPB);
                    if (_oz(z, 81, e, s, gg)) {
                        cGPB.wxVkey = 1;
                        var oHPB = _n('v');
                        _rz(z, oHPB, 'class', 82, e, s, gg);
                        var lIPB = _oz(z, 83, e, s, gg);
                        _(oHPB, lIPB);
                        _(cGPB, oHPB);
                    }
                    cGPB.wxXCkey = 1;
                    _(b9OB, oFPB);
                }
                e8OB.wxXCkey = 1;
                b9OB.wxXCkey = 1;
                _(a6OB, t7OB);
                _(cWNB, a6OB);
            }
            cWNB.wxXCkey = 1;
            _(tMNB, oVNB);
            var aJPB = _v();
            _(tMNB, aJPB);
            var tKPB = function (bMPB, eLPB, oNPB, gg) {
                var oPPB = _v();
                _(oNPB, oPPB);
                if (_oz(z, 86, bMPB, eLPB, gg)) {
                    oPPB.wxVkey = 1;
                    var fQPB = _n('v');
                    _rz(z, fQPB, 'class', 87, bMPB, eLPB, gg);
                    var cRPB = _oz(z, 88, bMPB, eLPB, gg);
                    _(fQPB, cRPB);
                    _(oPPB, fQPB);
                }
                oPPB.wxXCkey = 1;
                return oNPB;
            };
            aJPB.wxXCkey = 2;
            _2z(z, 84, tKPB, e, s, gg, aJPB, 'item', 'index', 'index');
            var hSPB = _n('slot');
            _(tMNB, hSPB);
            eNNB.wxXCkey = 1;
            eNNB.wxXCkey = 3;
            _(a8MB, tMNB);
            _(l7MB, a8MB);
            _(o6MB, l7MB);
            _(r, o6MB);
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
                g = '$gwx10_XC_8';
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
    $gwx10_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/h/a.wxml'] = [$gwx10_XC_8, './packageCreate/a/h/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/h/a.wxml'] = $gwx10_XC_8('./packageCreate/a/h/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/a/h/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'agc:first-child{margin-top:0}\n.',
            [1],
            'agc .',
            [1],
            'r5{display:flex}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk{border-radius:',
            [0, 7],
            ';flex-shrink:0;height:',
            [0, 184],
            ';margin-right:',
            [0, 24],
            ';overflow:hidden;position:relative;width:',
            [0, 184],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'un{display:block;height:',
            [0, 184],
            ';width:',
            [0, 184],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'agr{align-items:center;background-color:rgba(0,0,0,.5);bottom:0;color:#fff;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 40],
            ';justify-content:center;left:0;position:absolute;width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'agr.',
            [1],
            'dnw{background-color:rgba(255,103,34,.7)}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'agr .',
            [1],
            'agp{margin:0 ',
            [0, 2],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'age{display:flex;flex-direction:column;flex-grow:1;overflow:hidden;position:relative}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'z_{min-height:',
            [0, 44],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'dnx{align-items:center;display:flex;height:',
            [0, 32],
            ';justify-content:flex-start;margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'dnx .',
            [1],
            'dny{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5af7.png.slim.png")}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'dnx .',
            [1],
            'dny,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'dnx .',
            [1],
            'dnz{background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';width:',
            [0, 64],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'dnx .',
            [1],
            'dnz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d52e.png.slim.png")}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'dnx .',
            [1],
            'kd{align-items:center;display:flex;flex-direction:row;flex-grow:1;flex-shrink:0;flex-wrap:wrap;justify-content:space-between;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'dnx .',
            [1],
            'dn0{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z-{display:flex;justify-content:space-between;position:relative}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z-,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z- .',
            [1],
            'dn1{overflow:hidden;width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z- .',
            [1],
            'dn1 .',
            [1],
            '_a{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;font-size:',
            [0, 30],
            ';line-height:',
            [0, 40],
            ';word-break:break-all}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z- .',
            [1],
            'dn1 .',
            [1],
            '_a,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z- .',
            [1],
            'dn1 .',
            [1],
            '_i{margin-bottom:',
            [0, 8],
            ';overflow:hidden;text-overflow:ellipsis;width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'z- .',
            [1],
            'dn1 .',
            [1],
            '_i{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';white-space:nowrap}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn2{align-items:flex-start;display:flex;flex-direction:row;justify-content:space-between}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn2 .',
            [1],
            'ag8{align-items:center;display:flex;flex:0 0 auto}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn2 .',
            [1],
            'ag9{color:#ff6722;display:flex;font-size:',
            [0, 26],
            ';font-weight:500;height:',
            [0, 32],
            ';margin-bottom:',
            [0, 16],
            ';margin-top:',
            [0, -2],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn2 .',
            [1],
            'ag7{margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn3{align-items:center;color:#333;display:flex;flex:1 1 auto;flex-wrap:wrap;font-size:0;margin-bottom:',
            [0, 5],
            ';overflow:hidden;width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn3 .',
            [1],
            'aba{background:rgba(7,193,96,.1);color:var(--theme-color-green,#07c160);margin:0 ',
            [0, 6],
            ' ',
            [0, 8],
            ' 0;padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn3 .',
            [1],
            'aba,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn3 .',
            [1],
            'dn4{border-radius:',
            [0, 4],
            ';font-size:',
            [0, 24],
            ';height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            ';max-width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn3 .',
            [1],
            'dn4{background:rgba(88,89,91,.08);color:#9c9c9c;margin:0 ',
            [0, 8],
            ' ',
            [0, 8],
            ' 0;padding:0 ',
            [0, 6],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn3 .',
            [1],
            'ag6{align-items:center;display:flex;justify-content:space-between}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn3 .',
            [1],
            'ag6 .',
            [1],
            'dn5{color:#9c9c9c}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn3 .',
            [1],
            'ag6 .',
            [1],
            '_t,.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn3 .',
            [1],
            'ag6 .',
            [1],
            'dn5{align-items:center;border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 4],
            ';display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 32],
            ';justify-content:center;margin-bottom:',
            [0, 8],
            ';margin-right:',
            [0, 4],
            ';padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'dn3 .',
            [1],
            'ag6 .',
            [1],
            '_t{color:#58595b}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'ag_{align-items:stretch;display:flex;flex-wrap:wrap;justify-content:flex-start;width:100%}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'ag_ .',
            [1],
            'aha{align-items:center;display:flex;flex-wrap:wrap;overflow:hidden}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'ag_ .',
            [1],
            'aha .',
            [1],
            'ep{color:#ff6722;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 38],
            ';padding-left:',
            [0, 24],
            ';position:relative;word-break:break-all}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'ag_ .',
            [1],
            'aha .',
            [1],
            'ep wx-text{font-size:',
            [0, 24],
            ';left:0;line-height:1;position:absolute;top:',
            [0, 10],
            '}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'ag_ .',
            [1],
            'aha .',
            [1],
            '_z{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-left:',
            [0, 8],
            ';text-decoration:line-through}\n.',
            [1],
            'agc .',
            [1],
            'r5 .',
            [1],
            'ag_ .',
            [1],
            'aha .',
            [1],
            '_v{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 32],
            ';word-break:break-all}\n.',
            [1],
            'agc.',
            [1],
            'dn6 .',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'ep,.',
            [1],
            'agc.',
            [1],
            'dn6 .',
            [1],
            'r5 .',
            [1],
            'age wx-text,.',
            [1],
            'agc.',
            [1],
            'dn6 .',
            [1],
            'r5 .',
            [1],
            'age wx-v,.',
            [1],
            'agc.',
            [1],
            'dn6 .',
            [1],
            'r5 .',
            [1],
            'age wx-view{border-color:#9c9c9c;color:#9c9c9c}\n.',
            [1],
            'dn7{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 32],
            ';word-break:break-all}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/a/h/a.wxss:1:3710)',
        {
            path: './packageCreate/a/h/a.wxss'
        }
    );
}
