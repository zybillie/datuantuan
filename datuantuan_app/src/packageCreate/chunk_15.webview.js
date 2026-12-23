$gwx10_XC_7 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_7 || [];
        function gz$gwx10_XC_7_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    a,
                    [3, 'agr '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '!=='],
                                [[6], [[7], [3, 'goodsInfo']], [3, 'quantityType']],
                                [1, 1]
                            ],
                            [
                                [2, '<='],
                                [[6], [[7], [3, 'goodsInfo']], [3, 'quantity']],
                                [1, 20]
                            ]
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
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1;
        }
        function gz$gwx10_XC_7_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'r5']);
                Z([3, 'sk']);
                Z([3, 'un']);
                Z([3, '160']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'goodsCover']],
                    [[7], [3, 'defaultImg']]
                ]);
                Z([[7], [3, 'goodsInfo']]);
                Z([3, 'age']);
                Z([3, 'z_']);
                Z([3, '_a']);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'goodsName']]]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsDesc']]);
                Z([3, '_i']);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'goodsDesc']]]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'totalSoldQuantity']]);
                Z([3, 'ag8']);
                Z([3, 'ag9']);
                Z([a, [3, '已团'], [[6], [[7], [3, 'goodsInfo']], [3, 'totalSoldQuantity']]]);
                Z([3, 'aha']);
                Z([
                    [2, '&&'],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'priceInterval']], [1, 0]],
                    [
                        [2, '!=='],
                        [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'priceInterval']], [1, 0]],
                        [1, '0']
                    ]
                ]);
                Z([3, 'ep']);
                Z([3, '￥']);
                Z([
                    [2, '!=='],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'priceInterval']], [1, 0]],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'priceInterval']], [1, 1]]
                ]);
                Z([
                    a,
                    [3, ' '],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'priceInterval']], [1, 0]],
                    [3, '-'],
                    [[6], [[6], [[7], [3, 'goodsInfo']], [3, 'priceInterval']], [1, 1]],
                    [3, ' ']
                ]);
                Z([a, z[22][2]]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'selectSkuName']]);
                Z([3, '_v']);
                Z([a, [3, '/'], [[6], [[7], [3, 'goodsInfo']], [3, 'selectSkuName']]]);
                Z([3, 'handleClick']);
                Z([3, 'dn8']);
                Z([a, [[7], [3, 'btnText']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_2;
        }
        function gz$gwx10_XC_7_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'z2']);
                Z([3, 'b9d']);
                Z([3, 't']);
                Z([3, '赠品']);
                Z([3, 'z']);
                Z([3, 'handleEdit']);
                Z([3, 'bm1']);
                Z([3, '编辑']);
                Z([3, 'handleDelete']);
                Z(z[6]);
                Z([3, '删除']);
                Z([3, 'r5']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsCover']]);
                Z([3, 'sk']);
                Z([3, 'un']);
                Z([3, '180']);
                Z(z[12]);
                Z([3, 'age']);
                Z([3, '_a']);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'goodsName']]]);
                Z([3, 'agp']);
                Z([3, 'dtb']);
                Z([
                    a,
                    [3, '库存'],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'quantityType']],
                            [1, 1]
                        ],
                        [1, '不限'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'totalQuantity']]
                    ]
                ]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'soldQuantity']]);
                Z(z[21]);
                Z([a, [3, '已售'], [[6], [[7], [3, 'goodsInfo']], [3, 'soldQuantity']]]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'reserveQuantity']]);
                Z(z[21]);
                Z([a, [3, '预占'], [[6], [[7], [3, 'goodsInfo']], [3, 'reserveQuantity']]]);
                Z(z[21]);
                Z([
                    a,
                    [3, '可售'],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'goodsInfo']], [3, 'quantityType']],
                            [1, 1]
                        ],
                        [1, '不限'],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'quantity']]
                    ]
                ]);
                Z([3, 'ep']);
                Z([3, '¥']);
                Z([3, 'e9z']);
                Z([3, '0']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'marketPriceYuan']]);
                Z([3, '_z']);
                Z([3, 'a62']);
                Z(z[32]);
                Z([a, [[6], [[7], [3, 'goodsInfo']], [3, 'marketPriceYuan']], [3, ' ']]);
                Z([3, '_0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_3);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_3;
        }
        function gz$gwx10_XC_7_4() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_4) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_4;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_4 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '设置赠品']);
                Z([3, 'dr1']);
                Z([3, 'handleSearch']);
                Z([3, 'du4']);
                Z([3, '搜索商品名称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'showList']]);
                Z([3, '*this']);
                Z([3, 'abe']);
                Z([3, 'handleAdd']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'goodsList']], [[7], [3, 'item']]]);
                Z([[6], [[6], [[7], [3, 'goodsList']], [[7], [3, 'item']]], [3, 'giveawayEditable']]);
                Z([3, 'dr2']);
                Z([3, 'handleDelete']);
                Z([3, 'handleEdit']);
                Z(z[11]);
                Z(z[13]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'showList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z([3, 'submit']);
                Z([3, 'ha']);
                Z([3, 'b4o']);
                Z([3, '确定']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_4);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_4;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_7 = true;
        var x = ['./packageCreate/a/g/a.wxml', './packageCreate/a/i/a.wxml', './packageCreate/pages/addGifts/a/a.wxml', './packageCreate/pages/addGifts/addGifts.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_7_1();
            var x9JB = _n('v');
            _rz(z, x9JB, 'class', 0, e, s, gg);
            var o0JB = _v();
            _(x9JB, o0JB);
            if (_oz(z, 1, e, s, gg)) {
                o0JB.wxVkey = 1;
                var fAKB = _n('text');
                var cBKB = _oz(z, 2, e, s, gg);
                _(fAKB, cBKB);
                _(o0JB, fAKB);
            } else if (_oz(z, 3, e, s, gg)) {
                o0JB.wxVkey = 2;
                var hCKB = _n('text');
                var oDKB = _oz(z, 4, e, s, gg);
                _(hCKB, oDKB);
                _(o0JB, hCKB);
            } else {
                o0JB.wxVkey = 3;
                var cEKB = _n('text');
                var oFKB = _oz(z, 5, e, s, gg);
                _(cEKB, oFKB);
                var lGKB = _n('text');
                _rz(z, lGKB, 'class', 6, e, s, gg);
                var aHKB = _oz(z, 7, e, s, gg);
                _(lGKB, aHKB);
                _(cEKB, lGKB);
                var tIKB = _oz(z, 8, e, s, gg);
                _(cEKB, tIKB);
                _(o0JB, cEKB);
            }
            o0JB.wxXCkey = 1;
            _(r, x9JB);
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
            var z = gz$gwx10_XC_7_2();
            var bKKB = _n('v');
            _rz(z, bKKB, 'class', 0, e, s, gg);
            var oLKB = _n('v');
            _rz(z, oLKB, 'class', 1, e, s, gg);
            var xMKB = _n('j');
            var oNKB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 2, 'resizeWidth', 1, 'src', 2], [], e, s, gg);
            _(xMKB, oNKB);
            _(oLKB, xMKB);
            var fOKB = _n('lb');
            _rz(z, fOKB, 'goodsInfo', 5, e, s, gg);
            _(oLKB, fOKB);
            _(bKKB, oLKB);
            var cPKB = _n('v');
            _rz(z, cPKB, 'class', 6, e, s, gg);
            var hQKB = _n('v');
            _rz(z, hQKB, 'class', 7, e, s, gg);
            var oTKB = _n('v');
            _rz(z, oTKB, 'class', 8, e, s, gg);
            var lUKB = _oz(z, 9, e, s, gg);
            _(oTKB, lUKB);
            _(hQKB, oTKB);
            var oRKB = _v();
            _(hQKB, oRKB);
            if (_oz(z, 10, e, s, gg)) {
                oRKB.wxVkey = 1;
                var aVKB = _n('v');
                _rz(z, aVKB, 'class', 11, e, s, gg);
                var tWKB = _oz(z, 12, e, s, gg);
                _(aVKB, tWKB);
                _(oRKB, aVKB);
            }
            var cSKB = _v();
            _(hQKB, cSKB);
            if (_oz(z, 13, e, s, gg)) {
                cSKB.wxVkey = 1;
                var eXKB = _n('v');
                _rz(z, eXKB, 'class', 14, e, s, gg);
                var bYKB = _n('v');
                _rz(z, bYKB, 'class', 15, e, s, gg);
                var oZKB = _oz(z, 16, e, s, gg);
                _(bYKB, oZKB);
                _(eXKB, bYKB);
                _(cSKB, eXKB);
            }
            oRKB.wxXCkey = 1;
            cSKB.wxXCkey = 1;
            _(cPKB, hQKB);
            var x1KB = _n('v');
            _rz(z, x1KB, 'class', 17, e, s, gg);
            var o2KB = _v();
            _(x1KB, o2KB);
            if (_oz(z, 18, e, s, gg)) {
                o2KB.wxVkey = 1;
                var c4KB = _n('v');
                _rz(z, c4KB, 'class', 19, e, s, gg);
                var o6KB = _oz(z, 20, e, s, gg);
                _(c4KB, o6KB);
                var h5KB = _v();
                _(c4KB, h5KB);
                if (_oz(z, 21, e, s, gg)) {
                    h5KB.wxVkey = 1;
                    var c7KB = _oz(z, 22, e, s, gg);
                    _(h5KB, c7KB);
                } else {
                    h5KB.wxVkey = 2;
                    var o8KB = _oz(z, 23, e, s, gg);
                    _(h5KB, o8KB);
                }
                h5KB.wxXCkey = 1;
                _(o2KB, c4KB);
            }
            var f3KB = _v();
            _(x1KB, f3KB);
            if (_oz(z, 24, e, s, gg)) {
                f3KB.wxVkey = 1;
                var l9KB = _n('v');
                _rz(z, l9KB, 'class', 25, e, s, gg);
                var a0KB = _oz(z, 26, e, s, gg);
                _(l9KB, a0KB);
                _(f3KB, l9KB);
            }
            var tALB = _mz(z, 'v', ['bindtap', 27, 'class', 1], [], e, s, gg);
            var eBLB = _oz(z, 29, e, s, gg);
            _(tALB, eBLB);
            _(x1KB, tALB);
            o2KB.wxXCkey = 1;
            f3KB.wxXCkey = 1;
            _(cPKB, x1KB);
            _(bKKB, cPKB);
            _(r, bKKB);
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
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_7_3();
            var oDLB = _n('v');
            _rz(z, oDLB, 'class', 0, e, s, gg);
            var xELB = _n('v');
            _rz(z, xELB, 'class', 1, e, s, gg);
            var oFLB = _n('v');
            _rz(z, oFLB, 'class', 2, e, s, gg);
            var fGLB = _oz(z, 3, e, s, gg);
            _(oFLB, fGLB);
            _(xELB, oFLB);
            var cHLB = _n('v');
            _rz(z, cHLB, 'class', 4, e, s, gg);
            var hILB = _mz(z, 'v', ['bindtap', 5, 'class', 1], [], e, s, gg);
            var oJLB = _oz(z, 7, e, s, gg);
            _(hILB, oJLB);
            _(cHLB, hILB);
            var cKLB = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], e, s, gg);
            var oLLB = _oz(z, 10, e, s, gg);
            _(cKLB, oLLB);
            _(cHLB, cKLB);
            _(xELB, cHLB);
            _(oDLB, xELB);
            var lMLB = _n('v');
            _rz(z, lMLB, 'class', 11, e, s, gg);
            var aNLB = _v();
            _(lMLB, aNLB);
            if (_oz(z, 12, e, s, gg)) {
                aNLB.wxVkey = 1;
                var tOLB = _n('v');
                _rz(z, tOLB, 'class', 13, e, s, gg);
                var ePLB = _n('j');
                var bQLB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 14, 'resizeWidth', 1, 'src', 2], [], e, s, gg);
                _(ePLB, bQLB);
                _(tOLB, ePLB);
                _(aNLB, tOLB);
            }
            var oRLB = _n('v');
            _rz(z, oRLB, 'class', 17, e, s, gg);
            var xSLB = _n('v');
            _rz(z, xSLB, 'class', 18, e, s, gg);
            var oTLB = _oz(z, 19, e, s, gg);
            _(xSLB, oTLB);
            _(oRLB, xSLB);
            var fULB = _n('v');
            _rz(z, fULB, 'class', 20, e, s, gg);
            var oXLB = _n('text');
            _rz(z, oXLB, 'class', 21, e, s, gg);
            var cYLB = _oz(z, 22, e, s, gg);
            _(oXLB, cYLB);
            _(fULB, oXLB);
            var cVLB = _v();
            _(fULB, cVLB);
            if (_oz(z, 23, e, s, gg)) {
                cVLB.wxVkey = 1;
                var oZLB = _n('text');
                _rz(z, oZLB, 'class', 24, e, s, gg);
                var l1LB = _oz(z, 25, e, s, gg);
                _(oZLB, l1LB);
                _(cVLB, oZLB);
            }
            var hWLB = _v();
            _(fULB, hWLB);
            if (_oz(z, 26, e, s, gg)) {
                hWLB.wxVkey = 1;
                var a2LB = _n('text');
                _rz(z, a2LB, 'class', 27, e, s, gg);
                var t3LB = _oz(z, 28, e, s, gg);
                _(a2LB, t3LB);
                _(hWLB, a2LB);
            }
            var e4LB = _n('text');
            _rz(z, e4LB, 'class', 29, e, s, gg);
            var b5LB = _oz(z, 30, e, s, gg);
            _(e4LB, b5LB);
            _(fULB, e4LB);
            cVLB.wxXCkey = 1;
            hWLB.wxXCkey = 1;
            _(oRLB, fULB);
            var o6LB = _n('v');
            _rz(z, o6LB, 'class', 31, e, s, gg);
            var o8LB = _n('v');
            var f9LB = _oz(z, 32, e, s, gg);
            _(o8LB, f9LB);
            var c0LB = _n('text');
            _rz(z, c0LB, 'class', 33, e, s, gg);
            var hAMB = _oz(z, 34, e, s, gg);
            _(c0LB, hAMB);
            _(o8LB, c0LB);
            _(o6LB, o8LB);
            var x7LB = _v();
            _(o6LB, x7LB);
            if (_oz(z, 35, e, s, gg)) {
                x7LB.wxVkey = 1;
                var oBMB = _n('v');
                _rz(z, oBMB, 'class', 36, e, s, gg);
                var cCMB = _n('v');
                _rz(z, cCMB, 'class', 37, e, s, gg);
                var oDMB = _oz(z, 38, e, s, gg);
                _(cCMB, oDMB);
                _(oBMB, cCMB);
                var lEMB = _oz(z, 39, e, s, gg);
                _(oBMB, lEMB);
                var aFMB = _n('v');
                _rz(z, aFMB, 'class', 40, e, s, gg);
                _(oBMB, aFMB);
                _(x7LB, oBMB);
            }
            x7LB.wxXCkey = 1;
            _(oRLB, o6LB);
            _(lMLB, oRLB);
            aNLB.wxXCkey = 1;
            aNLB.wxXCkey = 3;
            _(oDLB, lMLB);
            _(r, oDLB);
            return r;
        };
        e_[x[2]] = {
            f: m2,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[3]] = {};
        var m3 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_7_4();
            var eHMB = _n('r');
            _rz(z, eHMB, 'style', 0, e, s, gg);
            var bIMB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eHMB, bIMB);
            var oJMB = _n('v');
            _rz(z, oJMB, 'class', 2, e, s, gg);
            var oLMB = _mz(z, 'eg', ['doesLiveSearch', -1, 'bind:onSearch', 3, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
            _(oJMB, oLMB);
            var fMMB = _v();
            _(oJMB, fMMB);
            var cNMB = function (oPMB, hOMB, cQMB, gg) {
                var lSMB = _n('v');
                _rz(z, lSMB, 'class', 9, oPMB, hOMB, gg);
                var tUMB = _mz(z, 'lj', ['bind:onBtnClick', 10, 'data-index', 1, 'goodsInfo', 2], [], oPMB, hOMB, gg);
                _(lSMB, tUMB);
                var aTMB = _v();
                _(lSMB, aTMB);
                if (_oz(z, 13, oPMB, hOMB, gg)) {
                    aTMB.wxVkey = 1;
                    var eVMB = _n('v');
                    _rz(z, eVMB, 'class', 14, oPMB, hOMB, gg);
                    var bWMB = _mz(z, 'lk', ['bindonDelete', 15, 'bindonEdit', 1, 'data-index', 2, 'goodsInfo', 3], [], oPMB, hOMB, gg);
                    _(eVMB, bWMB);
                    _(aTMB, eVMB);
                }
                aTMB.wxXCkey = 1;
                aTMB.wxXCkey = 3;
                _(cQMB, lSMB);
                return cQMB;
            };
            fMMB.wxXCkey = 4;
            _2z(z, 7, cNMB, e, s, gg, fMMB, 'item', 'index', '*this');
            var xKMB = _v();
            _(oJMB, xKMB);
            if (_oz(z, 19, e, s, gg)) {
                xKMB.wxVkey = 1;
                var oXMB = _mz(z, 'bw', ['hintText', 20, 'type', 1], [], e, s, gg);
                _(xKMB, oXMB);
            }
            var xYMB = _n('t');
            _(oJMB, xYMB);
            var oZMB = _mz(z, 'v', ['bindtap', 22, 'class', 1], [], e, s, gg);
            var f1MB = _n('v');
            _rz(z, f1MB, 'class', 24, e, s, gg);
            var c2MB = _oz(z, 25, e, s, gg);
            _(f1MB, c2MB);
            _(oZMB, f1MB);
            var h3MB = _n('t');
            _(oZMB, h3MB);
            _(oJMB, oZMB);
            xKMB.wxXCkey = 1;
            xKMB.wxXCkey = 3;
            _(eHMB, oJMB);
            var o4MB = _n('an');
            _rz(z, o4MB, 'id', 26, e, s, gg);
            _(eHMB, o4MB);
            _(r, eHMB);
            return r;
        };
        e_[x[3]] = {
            f: m3,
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
                g = '$gwx10_XC_7';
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
    $gwx10_XC_7();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/g/a.wxml'] = [$gwx10_XC_7, './packageCreate/a/g/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/g/a.wxml'] = $gwx10_XC_7('./packageCreate/a/g/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/i/a.wxml'] = [$gwx10_XC_7, './packageCreate/a/i/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/i/a.wxml'] = $gwx10_XC_7('./packageCreate/a/i/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addGifts/a/a.wxml'] = [$gwx10_XC_7, './packageCreate/pages/addGifts/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addGifts/a/a.wxml'] = $gwx10_XC_7('./packageCreate/pages/addGifts/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addGifts/addGifts.wxml'] = [$gwx10_XC_7, './packageCreate/pages/addGifts/addGifts.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addGifts/addGifts.wxml'] = $gwx10_XC_7('./packageCreate/pages/addGifts/addGifts.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/a/g/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'agr{align-items:center;background-color:rgba(0,0,0,.5);bottom:0;color:#fff;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 40],
            ';justify-content:center;left:0;position:absolute;width:100%}\n.',
            [1],
            'agr.',
            [1],
            'dnw{background-color:rgba(255,103,34,.7)}\n.',
            [1],
            'agr .',
            [1],
            'agp{margin:0 ',
            [0, 2],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/a/g/a.wxss'
        }
    );
    __wxAppCode__['packageCreate/a/i/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'r5{display:flex}\n.',
            [1],
            'r5 .',
            [1],
            'sk{border-radius:',
            [0, 8],
            ';flex-shrink:0;margin-right:',
            [0, 16],
            ';overflow:hidden;position:relative}\n.',
            [1],
            'r5 .',
            [1],
            'sk,.',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'un{height:',
            [0, 184],
            ';width:',
            [0, 184],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'un{display:block}\n.',
            [1],
            'r5 .',
            [1],
            'age{flex-grow:1;min-height:',
            [0, 184],
            ';padding-bottom:',
            [0, 66],
            ';position:relative;width:',
            [0, 200],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            '_a{font-size:',
            [0, 30],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            '_a,.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            '_i{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            '_i{color:#9c9c9c;font-size:',
            [0, 26],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'aha{align-items:center;bottom:0;display:flex;justify-content:space-between;left:0;position:absolute;right:0}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'ep{color:#ff6722;flex-shrink:0;font-size:',
            [0, 32],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            '_v{color:#9c9c9c;flex:1;font-size:',
            [0, 24],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 20],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'dn8{align-items:center;border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:#07c160;display:flex;flex-shrink:0;font-size:',
            [0, 28],
            ';height:',
            [0, 52],
            ';justify-content:center;margin-left:',
            [0, 24],
            ';width:',
            [0, 164],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'dn8::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c328.png.slim.png");background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 24],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 24],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/a/i/a.wxss'
        }
    );
    __wxAppCode__['packageCreate/pages/addGifts/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'z2{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            '}\n.',
            [1],
            'z2 .',
            [1],
            'b9d{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;line-height:1;padding:',
            [0, 24],
            '}\n.',
            [1],
            'z2 .',
            [1],
            'b9d .',
            [1],
            't{color:#151516;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'z2 .',
            [1],
            'b9d .',
            [1],
            'z{align-items:center;display:flex}\n.',
            [1],
            'z2 .',
            [1],
            'b9d .',
            [1],
            'bm1{border:1px solid hsla(0,0%,61%,.5);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 28],
            ';margin-left:',
            [0, 24],
            ';padding:',
            [0, 6],
            ' ',
            [0, 10],
            '}\n.',
            [1],
            'r5{display:flex;padding:',
            [0, 24],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'sk{border-radius:',
            [0, 6],
            ';flex-shrink:0;margin-right:',
            [0, 16],
            ';overflow:hidden;position:relative}\n.',
            [1],
            'r5 .',
            [1],
            'sk,.',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'un{height:',
            [0, 112],
            ';width:',
            [0, 112],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'sk .',
            [1],
            'un{display:block}\n.',
            [1],
            'r5 .',
            [1],
            'age{flex-grow:1;height:',
            [0, 112],
            ';line-height:',
            [0, 44],
            ';transform:translateY(',
            [0, -8],
            ')}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            '_a{color:#151516;font-size:',
            [0, 28],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'agp{color:#58595b;font-size:',
            [0, 24],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'agp .',
            [1],
            'dtb{margin-right:',
            [0, 16],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'ep{align-items:flex-end;color:#ff6722;display:flex;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            'e9z{margin-left:',
            [0, 2],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            '_z{color:#9c9c9c;display:flex;font-size:',
            [0, 24],
            ';line-height:',
            [0, 40],
            ';margin-left:',
            [0, 8],
            ';position:relative}\n.',
            [1],
            'r5 .',
            [1],
            'age .',
            [1],
            '_0{background:hsla(0,0%,61%,.9);height:1px;left:0;position:absolute;top:50%;transform:translateY(-50%);width:100%}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/addGifts/a/a.wxss'
        }
    );
    __wxAppCode__['packageCreate/pages/addGifts/addGifts.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'dr1{padding-bottom:',
            [0, 138],
            '}\n.',
            [1],
            'abe{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 32],
            '}\n.',
            [1],
            'dr2{margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'ha{background:#fff;bottom:0;box-shadow:0 -1px 0 0 rgba(0,0,0,.03);left:0;padding:',
            [0, 24],
            ';position:fixed;right:0}\n.',
            [1],
            'ha .',
            [1],
            'b4o{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/addGifts/addGifts.wxss'
        }
    );
}
