$gwx10_XC_10 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_10 || [];
        function gz$gwx10_XC_10_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'goodsPropTemplateList']]);
                Z([3, 'index']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'displayType']],
                    [[6], [[7], [3, 'GOODS_PROP_TYPE']], [3, 'INPUT']]
                ]);
                Z([3, 'handleEditItemClick']);
                Z([3, 'xe']);
                Z([[12], [[6], [[7], [3, 'goodsPropRequire']], [3, 'checkGoodsPropRequire']], [[5], [[5], [[7], [3, 'item']]], [[7], [3, 'goodsPropDataMp']]]]);
                Z([[6], [[7], [3, 'item']], [3, 'unit']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'displayType']],
                    [[6], [[7], [3, 'GOODS_PROP_TYPE']], [3, 'IMAGE']]
                ]);
                Z(z[3]);
                Z([3, 'xe doc']);
                Z([3, 'dog']);
                Z([3, 'doi']);
                Z([[6], [[7], [3, 'item']], [3, 'isRequired']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'name']],
                    [1, 'pesticide_label_images']
                ]);
                Z([3, 'Fp']);
                Z([3, 'cqr']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/b1cb44.png.slim.png']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'exampleImageList']], [3, 'length']]);
                Z([3, 'Fr']);
                Z([
                    [2, '!'],
                    [[7], [3, 'disabled']]
                ]);
                Z([1, 5]);
                Z([a, [3, 'goodsPropDataMp.'], [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([[6], [[7], [3, 'goodsPropDataMp']], [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([1, 24]);
                Z([3, 'doe']);
                Z([1, false]);
                Z([3, 'dod']);
                Z([1, 6]);
                Z([1, 118]);
                Z(z[28]);
                Z([1, 10]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'displayType']],
                    [[6], [[7], [3, 'GOODS_PROP_TYPE']], [3, 'SELECT']]
                ]);
                Z([3, 'Fu']);
                Z(z[4]);
                Z([[7], [3, 'index']]);
                Z(z[12]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'displayType']],
                    [[6], [[7], [3, 'GOODS_PROP_TYPE']], [3, 'DATE']]
                ]);
                Z([3, 'Fs']);
                Z(z[4]);
                Z(z[5]);
                Z([3, 'handleDateChange']);
                Z([3, 'dob']);
                Z([[7], [3, 'DATE_PICKER_COLUMNS']]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'goodsPropDataMp']], [[6], [[7], [3, 'item']], [3, 'name']]],
                    [1, '#58595b'],
                    [1, '#9c9c9c']
                ]);
                Z(z[21][2]);
                Z([[7], [3, 'disabled']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'goodsPropDataMp']], [[6], [[7], [3, 'item']], [3, 'name']]],
                    [
                        [2, '+'],
                        [1, '请选择'],
                        [[6], [[7], [3, 'item']], [3, 'desc']]
                    ]
                ]);
                Z(z[22]);
                Z([[7], [3, 'showOperatePanel']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'gt']);
                Z([3, 'showOperatePanel']);
                Z([[6], [[7], [3, 'operateSelectInfo']], [3, 'optionList']]);
                Z(z[25]);
                Z([[6], [[7], [3, 'operateSelectInfo']], [3, 'desc']]);
                Z([[6], [[7], [3, 'goodsPropDataMp']], [[6], [[7], [3, 'operateSelectInfo']], [3, 'name']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1;
        }
        function gz$gwx10_XC_10_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_10_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'qualificationMsg']],
                    [
                        [2, '!'],
                        [[7], [3, 'canPassQualification']]
                    ]
                ]);
                Z([3, 'cqp']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/324ddf.png.slim.png']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_10_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_2;
        }
        function gz$gwx10_XC_10_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_10_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '选择商品品类']);
                Z([3, 'v8']);
                Z([3, 'body']);
                Z([3, 'handleSearch']);
                Z([3, '请输入关键词搜索']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'do0']);
                Z(z[8]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'serachCateList']], [3, 'length']]
                ]);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z([[6], [[7], [3, 'commonCateList']], [3, 'length']]);
                Z([[7], [3, 'commonCateList']]);
                Z([3, 'index']);
                Z([3, 'FG']);
                Z([3, 'dpa']);
                Z([[7], [3, 'index']]);
                Z([3, 'catIndex']);
                Z([3, 'catName']);
                Z([[6], [[7], [3, 'item']], [3, 'catNameList']]);
                Z([3, '*this']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'catIndex']],
                    [1, 0]
                ]);
                Z([3, 'do1']);
                Z([[7], [3, 'selectedList']]);
                Z(z[16]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'item']], [3, 'leaf']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'selectedList']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [
                            [6],
                            [
                                [6],
                                [[7], [3, 'selectedList']],
                                [
                                    [2, '-'],
                                    [[6], [[7], [3, 'selectedList']], [3, 'length']],
                                    [1, 1]
                                ]
                            ],
                            [3, 'leaf']
                        ]
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'curLayer']],
                    [1, 1]
                ]);
                Z([3, 'idx']);
                Z([3, 'cateName']);
                Z([[7], [3, 'mainCateList']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'cateName']],
                    [[7], [3, 'mainActiveCate']]
                ]);
                Z([[7], [3, 'layerCateList']]);
                Z([3, 'selectCategory']);
                Z([
                    a,
                    [3, 'a-7 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'catId']],
                            [[7], [3, 'activeCatId']]
                        ],
                        [1, 'do6'],
                        [1, '']
                    ]
                ]);
                Z(z[19]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'catId']],
                        [[7], [3, 'activeCatId']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'leaf']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_10_3);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_10 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_10 = true;
        var x = ['./packageCreate/a/m/b.wxml', './packageCreate/a/q/a.wxml', './packageCreate/a/r/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_10_1();
            var oLU = _v();
            _(r, oLU);
            var fMU = function (hOU, cNU, oPU, gg) {
                var oRU = _v();
                _(oPU, oRU);
                if (_oz(z, 2, hOU, cNU, gg)) {
                    oRU.wxVkey = 1;
                    var lSU = _mz(z, 'v', ['catchtap', 3, 'class', 1], [], hOU, cNU, gg);
                    var aTU = _v();
                    _(lSU, aTU);
                    if (_oz(z, 5, hOU, cNU, gg)) {
                        aTU.wxVkey = 1;
                    }
                    var tUU = _v();
                    _(lSU, tUU);
                    if (_oz(z, 6, hOU, cNU, gg)) {
                        tUU.wxVkey = 1;
                    }
                    aTU.wxXCkey = 1;
                    tUU.wxXCkey = 1;
                    _(oRU, lSU);
                } else if (_oz(z, 7, hOU, cNU, gg)) {
                    oRU.wxVkey = 2;
                    var eVU = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], hOU, cNU, gg);
                    var bWU = _n('v');
                    _rz(z, bWU, 'class', 10, hOU, cNU, gg);
                    var xYU = _n('v');
                    _rz(z, xYU, 'class', 11, hOU, cNU, gg);
                    var oZU = _v();
                    _(xYU, oZU);
                    if (_oz(z, 12, hOU, cNU, gg)) {
                        oZU.wxVkey = 1;
                    }
                    var f1U = _v();
                    _(xYU, f1U);
                    if (_oz(z, 13, hOU, cNU, gg)) {
                        f1U.wxVkey = 1;
                        var c2U = _mz(z, 'g', ['bindtap', 14, 'externalClass', 1, 'src', 2], [], hOU, cNU, gg);
                        _(f1U, c2U);
                    }
                    oZU.wxXCkey = 1;
                    f1U.wxXCkey = 1;
                    f1U.wxXCkey = 3;
                    _(bWU, xYU);
                    var oXU = _v();
                    _(bWU, oXU);
                    if (_oz(z, 17, hOU, cNU, gg)) {
                        oXU.wxVkey = 1;
                    }
                    oXU.wxXCkey = 1;
                    _(eVU, bWU);
                    var h3U = _mz(
                        z,
                        'ee',
                        [
                            'useDefaultUpload',
                            -1,
                            'useOriginal',
                            -1,
                            'bind:onGalleryUrlChange',
                            18,
                            'canEdit',
                            1,
                            'countOneLine',
                            2,
                            'data-path',
                            3,
                            'galleryUrl',
                            4,
                            'grap',
                            5,
                            'imgClass',
                            6,
                            'isRect',
                            7,
                            'itemClass',
                            8,
                            'itemBorderRadius',
                            9,
                            'itemHeight',
                            10,
                            'itemWidth',
                            11,
                            'length',
                            12
                        ],
                        [],
                        hOU,
                        cNU,
                        gg
                    );
                    _(eVU, h3U);
                    _(oRU, eVU);
                } else if (_oz(z, 31, hOU, cNU, gg)) {
                    oRU.wxVkey = 3;
                    var o4U = _mz(z, 'v', ['catchtap', 32, 'class', 1, 'data-index', 2], [], hOU, cNU, gg);
                    var c5U = _v();
                    _(o4U, c5U);
                    if (_oz(z, 35, hOU, cNU, gg)) {
                        c5U.wxVkey = 1;
                    }
                    c5U.wxXCkey = 1;
                    _(oRU, o4U);
                } else if (_oz(z, 36, hOU, cNU, gg)) {
                    oRU.wxVkey = 4;
                    var o6U = _mz(z, 'v', ['bindtap', 37, 'class', 1], [], hOU, cNU, gg);
                    var l7U = _v();
                    _(o6U, l7U);
                    if (_oz(z, 39, hOU, cNU, gg)) {
                        l7U.wxVkey = 1;
                    }
                    var a8U = _mz(
                        z,
                        'g3',
                        ['bind:change', 40, 'class', 1, 'columnIndex', 2, 'customTextColor', 3, 'data-name', 4, 'disabled', 5, 'showText', 6, 'value', 7],
                        [],
                        hOU,
                        cNU,
                        gg
                    );
                    _(o6U, a8U);
                    l7U.wxXCkey = 1;
                    _(oRU, o6U);
                }
                oRU.wxXCkey = 1;
                oRU.wxXCkey = 3;
                oRU.wxXCkey = 3;
                return oPU;
            };
            oLU.wxXCkey = 4;
            _2z(z, 0, fMU, e, s, gg, oLU, 'item', 'index', 'index');
            var xKU = _v();
            _(r, xKU);
            if (_oz(z, 48, e, s, gg)) {
                xKU.wxVkey = 1;
                var t9U = _mz(
                    z,
                    'd2',
                    [
                        'show',
                        -1,
                        'showGrayBottomLine',
                        -1,
                        'showSelectIcon',
                        -1,
                        'bind:cancel',
                        49,
                        'bind:onValueChange',
                        1,
                        'data-path',
                        2,
                        'options',
                        3,
                        'showCancel',
                        4,
                        'title',
                        5,
                        'value',
                        6
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(xKU, t9U);
            }
            xKU.wxXCkey = 1;
            xKU.wxXCkey = 3;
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
            var z = gz$gwx10_XC_10_2();
            var bAV = _v();
            _(r, bAV);
            if (_oz(z, 0, e, s, gg)) {
                bAV.wxVkey = 1;
                var oBV = _mz(z, 'g', ['externalClass', 1, 'src', 1], [], e, s, gg);
                _(bAV, oBV);
            }
            bAV.wxXCkey = 1;
            bAV.wxXCkey = 3;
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
            var z = gz$gwx10_XC_10_3();
            var oDV = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var fEV = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var cFV = _mz(z, 'eg', ['doesLiveSearch', -1, 'bind:onSearch', 5, 'placeholder', 1, 'placeholderStyle', 2, 'searchValue', 3], [], e, s, gg);
            _(fEV, cFV);
            var hGV = _n('v');
            _rz(z, hGV, 'class', 9, e, s, gg);
            var oHV = _v();
            _(hGV, oHV);
            if (_oz(z, 10, e, s, gg)) {
                oHV.wxVkey = 1;
                var cIV = _v();
                _(oHV, cIV);
                if (_oz(z, 11, e, s, gg)) {
                    cIV.wxVkey = 1;
                    var oJV = _mz(z, 'bw', ['hintText', 12, 'type', 1], [], e, s, gg);
                    _(cIV, oJV);
                }
                cIV.wxXCkey = 1;
                cIV.wxXCkey = 3;
            } else {
                oHV.wxVkey = 2;
                var lKV = _v();
                _(oHV, lKV);
                if (_oz(z, 14, e, s, gg)) {
                    lKV.wxVkey = 1;
                    var tMV = _v();
                    _(lKV, tMV);
                    var eNV = function (oPV, bOV, xQV, gg) {
                        var fSV = _mz(z, 'v', ['bind:tap', 17, 'class', 1, 'data-index', 2], [], oPV, bOV, gg);
                        var cTV = _v();
                        _(fSV, cTV);
                        var hUV = function (cWV, oVV, oXV, gg) {
                            var aZV = _v();
                            _(oXV, aZV);
                            if (_oz(z, 24, cWV, oVV, gg)) {
                                aZV.wxVkey = 1;
                            }
                            aZV.wxXCkey = 1;
                            return oXV;
                        };
                        cTV.wxXCkey = 2;
                        _2z(z, 22, hUV, oPV, bOV, gg, cTV, 'catName', 'catIndex', '*this');
                        _(xQV, fSV);
                        return xQV;
                    };
                    tMV.wxXCkey = 2;
                    _2z(z, 15, eNV, e, s, gg, tMV, 'item', 'index', 'index');
                }
                var t1V = _n('v');
                _rz(z, t1V, 'class', 25, e, s, gg);
                var b3V = _v();
                _(t1V, b3V);
                var o4V = function (o6V, x5V, f7V, gg) {
                    var h9V = _v();
                    _(f7V, h9V);
                    if (_oz(z, 28, o6V, x5V, gg)) {
                        h9V.wxVkey = 1;
                    }
                    h9V.wxXCkey = 1;
                    return f7V;
                };
                b3V.wxXCkey = 2;
                _2z(z, 26, o4V, e, s, gg, b3V, 'item', 'index', 'index');
                var e2V = _v();
                _(t1V, e2V);
                if (_oz(z, 29, e, s, gg)) {
                    e2V.wxVkey = 1;
                }
                e2V.wxXCkey = 1;
                _(oHV, t1V);
                var aLV = _v();
                _(oHV, aLV);
                if (_oz(z, 30, e, s, gg)) {
                    aLV.wxVkey = 1;
                    var o0V = _v();
                    _(aLV, o0V);
                    var cAW = function (lCW, oBW, aDW, gg) {
                        var eFW = _v();
                        _(aDW, eFW);
                        if (_oz(z, 34, lCW, oBW, gg)) {
                            eFW.wxVkey = 1;
                        }
                        eFW.wxXCkey = 1;
                        return aDW;
                    };
                    o0V.wxXCkey = 2;
                    _2z(z, 33, cAW, e, s, gg, o0V, 'cateName', 'idx', '');
                } else {
                    aLV.wxVkey = 2;
                    var bGW = _v();
                    _(aLV, bGW);
                    var oHW = function (oJW, xIW, fKW, gg) {
                        var hMW = _mz(z, 'v', ['bindtap', 36, 'class', 1, 'data-index', 2], [], oJW, xIW, gg);
                        var oNW = _v();
                        _(hMW, oNW);
                        if (_oz(z, 39, oJW, xIW, gg)) {
                            oNW.wxVkey = 1;
                        }
                        oNW.wxXCkey = 1;
                        _(fKW, hMW);
                        return fKW;
                    };
                    bGW.wxXCkey = 2;
                    _2z(z, 35, oHW, e, s, gg, bGW, 'item', 'index', '');
                }
                lKV.wxXCkey = 1;
                aLV.wxXCkey = 1;
            }
            oHV.wxXCkey = 1;
            oHV.wxXCkey = 3;
            _(fEV, hGV);
            var cOW = _n('t');
            _(fEV, cOW);
            _(oDV, fEV);
            _(r, oDV);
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
                g = '$gwx10_XC_10';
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
    $gwx10_XC_10();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/m/b.wxml'] = [$gwx10_XC_10, './packageCreate/a/m/b.wxml'];
} else {
    __wxAppCode__['packageCreate/a/m/b.wxml'] = $gwx10_XC_10('./packageCreate/a/m/b.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/q/a.wxml'] = [$gwx10_XC_10, './packageCreate/a/q/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/q/a.wxml'] = $gwx10_XC_10('./packageCreate/a/q/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/r/a.wxml'] = [$gwx10_XC_10, './packageCreate/a/r/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/r/a.wxml'] = $gwx10_XC_10('./packageCreate/a/r/a.wxml');
}
__wxRoute = 'packageCreate/a/m/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/a/m/b.js';
define(
    'packageCreate/a/m/b.js',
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

        var e = require('../../../@babel/runtime/a');
        var t = require('../../../c');
        var a = require('../../c');
        (0, t.p)({
            b: [t.s, t.a],
            prefillState: null,
            p: {
                goodsPropTemplateList: [
                    4,
                    [],
                    function () {
                        var e = this.getPrefillState();
                        e.seq += 1;
                        e.lastKey = '';
                        if (this.prefillLoading) {
                            this.s({
                                prefillLoading: false
                            });
                        }
                    }
                ],
                goodsPropDataMp: [3, {}],
                categoryInfo: [3, {}],
                disableEditGoodsMsg: [0, ''],
                disabled: [2, false]
            },
            d: {
                GOODS_PROP_TYPE: a.G,
                DATE_PICKER_COLUMNS: [0, 1, 2],
                operateSelectInfo: {},
                prefillLoading: false
            },
            m: {
                handleEditItemClick() {
                    var { disableEditGoodsMsg: e, disabled: t } = this;
                    return (
                        !t ||
                        (this.$showToast({
                            title: e || '商品信息不可修改～'
                        }),
                        false)
                    );
                },
                Fp() {
                    this.$showModal({
                        content:
                            '请上传完整且清晰的标签图片。图中应包含农药的名称、剂型、有效成分及其含量、毒性及其标识、使用范围、使用方法和剂量、使用技术要求和注意事项等。标签信息不完整的可同时提供说明书。',
                        showCancel: false,
                        confirmText: '我知道了'
                    });
                },
                Fq(e) {
                    var { list: a } = (0, t.g)(e);
                    uni.previewImage({
                        current: a[0],
                        urls: a
                    });
                },
                Fr(a) {
                    var { galleryUrl: i, path: r } = (0, t.g)(a);
                    this.s(e({}, r, i));
                },
                handleDateChange(a) {
                    var { value: i, name: r } = (0, t.g)(a);
                    if (r) {
                        this.s(e({}, 'goodsPropDataMp.' + r, (i || '').split(' ')[0]));
                        this.resetSelectProp();
                    }
                },
                Fs() {
                    if (this.disabled) {
                        this.handleEditItemClick();
                    }
                },
                Ft(e) {
                    var { conditionsOptionList: t, optionList: a } = e || {};
                    var { goodsPropDataMp: i } = this;
                    var r = [];
                    if (t) {
                        var { dependOn: s, valueOptionMap: o, defaultOptions: l } = t;
                        var d = i[s];
                        r = d && o[d] ? o[d] : l;
                    } else {
                        r = a;
                    }
                    return r;
                },
                Fu(e) {
                    var { index: a } = (0, t.g)(e);
                    var { goodsPropTemplateList: i } = this;
                    if (this.handleEditItemClick()) {
                        var { desc: r, name: s } = i[a] || {};
                        var o = {
                            name: s,
                            desc: r,
                            optionList: []
                        };
                        var l = this.Ft(i[a]);
                        o.optionList = (l || []).map((e) => ({
                            title: e,
                            key: e,
                            justifyContent: 'space-between',
                            paddingLeft: 32
                        }));
                        this.s({
                            showOperatePanel: true,
                            operateSelectInfo: o
                        });
                    }
                },
                gt(i) {
                    var { value: r } = (0, t.g)(i);
                    var { operateSelectInfo: s } = this;
                    if (s.name === a.c.foodScPackagingType) {
                        this.t('changeGoodsPropSelect', {
                            name: s.name,
                            value: r
                        });
                    }
                    this.s(e(e({}, 'goodsPropDataMp.' + s.name, r), 'showOperatePanel', false));
                    this.resetSelectProp();
                    this.Fx(s.name);
                },
                resetSelectProp() {
                    var { goodsPropTemplateList: e, goodsPropDataMp: t } = this;
                    var i = new Set();
                    (e || []).forEach((e) => {
                        var { name: r, displayType: s } = e;
                        if (s === a.G.SELECT) {
                            var o = t[r];
                            var l = this.Ft(e);
                            if (o && -1 === l.indexOf(o)) {
                                t[r] = '';
                                i.add(r);
                            }
                        }
                    });
                    this.s({
                        goodsPropDataMp: t
                    });
                    return i;
                },
                Fv(e) {
                    var { goodsPropTemplateList: t } = this;
                    return (t || []).find((t) => (null == t ? void 0 : t.name) === e);
                },
                Fw(e) {
                    this.handleStandardBlur(e);
                    var { propName: a } = (0, t.g)(e);
                    this.Fx(a);
                },
                getPrefillState() {
                    this.prefillState ||
                        (this.prefillState = {
                            seq: 0,
                            lastKey: ''
                        });
                    return this.prefillState;
                },
                Fx(e) {
                    var { disabled: t, goodsPropDataMp: i } = this;
                    var r = this.Fv(e);
                    if (!t && (null == r ? void 0 : r.prefillTrigger)) {
                        var s = null == i ? void 0 : i[e];
                        if (!(0, a.i)(s)) {
                            var o = e + '|' + s;
                            var l = this.getPrefillState();
                            if (o !== l.lastKey) {
                                l.lastKey = o;
                                this.Fy(r, s, o);
                            }
                        }
                    }
                },
                Fy: (0, t._)(function (e, i, r) {
                    var s;
                    var that = this;
                    var { name: l } = e;
                    var d = that.getPrefillState();
                    var n = (d.seq += 1);
                    that.s({
                        prefillLoading: true
                    });
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/group_query/category/query_category_property_prefill',
                                $c: true,
                                $e: true,
                                data: {
                                    cat_id: (0, a.d)(that.categoryInfo) || void 0,
                                    property: {
                                        name: l,
                                        values: (0, a.e)(e, i)
                                    }
                                }
                            })
                            .catch(t.e),
                        function (e) {
                            if (n === d.seq) {
                                that.s({
                                    prefillLoading: false
                                });
                                (e && that.Fz(null === (s = null == e ? void 0 : e.result) || void 0 === s ? void 0 : s.prefillPropertyList)) ||
                                    d.lastKey !== r ||
                                    (d.lastKey = '');
                            }
                        }
                    );
                }),
                Fz(e) {
                    if (!(null == e ? void 0 : e.length)) {
                        return false;
                    }
                    var { goodsPropDataMp: t } = this;
                    var i = 0;
                    var r = '';
                    e.forEach((e) => {
                        var { name: s, values: o } = e;
                        var l = this.Fv(s);
                        if (l && (0, a.i)(t[s])) {
                            var d = (0, a.f)(l, o);
                            (0, a.i)(d) || ((t[s] = d), (i += 1), s === a.c.foodScPackagingType && (r = d));
                        }
                    });
                    if (!i) {
                        return false;
                    }
                    this.s({
                        goodsPropDataMp: t
                    });
                    var s = this.resetSelectProp();
                    if (r && !s.has(a.c.foodScPackagingType)) {
                        this.t('changeGoodsPropSelect', {
                            name: a.c.foodScPackagingType,
                            value: r
                        });
                    }
                    return true;
                },
                isPrefilling() {
                    return !!this.prefillLoading;
                },
                getPropertyData() {
                    return this.goodsPropDataMp || {};
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/a/m/b.js'
    }
);
require('./packageCreate/a/m/b.js');
__wxRoute = 'packageCreate/a/q/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/a/q/a.js';
define(
    'packageCreate/a/q/a.js',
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

        (0, require('../../../c').p)({
            p: {
                showCategoryName: [0, ''],
                qualificationMsg: [0, ''],
                canPassQualification: [2, false],
                checkType: [1, 0],
                missingQualificationAuditing: [2, false]
            },
            d: {},
            m: {
                handleCheck() {
                    this.t('handleCheck');
                },
                selectCategory() {
                    this.t('select');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/a/q/a.js'
    }
);
require('./packageCreate/a/q/a.js');
__wxRoute = 'packageCreate/a/r/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/a/r/a.js';
define(
    'packageCreate/a/r/a.js',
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
        function a(e) {
            var { catId1: a, catId2: r, catId3: i, catId4: c, catName1: s, catName2: n, catName3: o, catName4: u, stapleName: d } = e || {};
            var l = c || i || r || a || '';
            var y = [
                {
                    catId: a,
                    catName: s
                },
                {
                    catId: r,
                    catName: n
                },
                {
                    catId: i,
                    catName: o
                },
                {
                    catName: u,
                    catId: c
                }
            ]
                .filter((t) => t.catId)
                .map((a) =>
                    t(
                        t(t({}, e), a),
                        {},
                        {
                            leaf: l === a.catId,
                            stapleName: d
                        }
                    )
                );
            return {
                activeCatId: l,
                selectedList: y
            };
        }
        (0, e.p)({
            p: {
                show: [
                    2,
                    false,
                    (0, e._)(function (t) {
                        var r;
                        var i;
                        var that = this;
                        return (0, e.D)(function () {
                            if (t) {
                                that.FC();
                                var { categoryInfo: s } = that;
                                var { activeCatId: n, selectedList: o } = a(s);
                                return (0, e.d)(
                                    function () {
                                        if (n && n !== that.activeCatId) {
                                            var t = null === (r = o[o.length - 2]) || void 0 === r ? void 0 : r.catId;
                                            return (0, e.d)(
                                                function () {
                                                    if (t && !(null === (i = that.otherCateMap[t]) || void 0 === i ? void 0 : i.length)) {
                                                        return (0, e.a8)(that.queryGoodsSubCategoryByParentId(t));
                                                    }
                                                },
                                                function () {
                                                    that.s({
                                                        activeCatId: n,
                                                        searchValue: '',
                                                        curLayer: o.length,
                                                        selectedList: o,
                                                        layerCateList: that.otherCateMap[t] || []
                                                    });
                                                }
                                            );
                                        }
                                    },
                                    function () {
                                        that.FB();
                                    }
                                );
                            }
                        });
                    })
                ],
                categoryInfo: [3, {}],
                subActivityType: [1, 0],
                categoryScene: [1, 1]
            },
            mainCateMap: {},
            otherCateMap: {},
            d: {
                mainCateList: [],
                mainActiveCate: '',
                layerCateList: [],
                curLayer: 1,
                selectedList: [],
                activeCatId: '',
                LAYER_TEXT_MAP: {
                    1: '一',
                    2: '二',
                    3: '三',
                    4: '四'
                },
                searchValue: '',
                commonCateList: []
            },
            lifetimes: {
                attached() {
                    this.mainCateMap = {};
                    this.otherCateMap = {};
                }
            },
            m: {
                FB: (0, e._)(function () {
                    var that = this;
                    var { subActivityType: r, categoryScene: i } = that;
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/group_query/category/query_recent_goods_category',
                                $c: true,
                                data: {
                                    sub_activity_type: r,
                                    scene: i
                                }
                            })
                            .catch(e.e),
                        function (e) {
                            if (null == e ? void 0 : e.result) {
                                var { categoryList: r } = e.result;
                                that.s({
                                    commonCateList: (r || []).map((e) => {
                                        var { catName1: a, catName2: r, catName3: i, catName4: c } = e;
                                        return t(
                                            t({}, e),
                                            {},
                                            {
                                                catNameList: [a, r, i, c].filter((t) => !!t)
                                            }
                                        );
                                    })
                                });
                            }
                        }
                    );
                }),
                FC: (0, e._)(function () {
                    var that = this;
                    if (!that.mainCateList.length) {
                        var { subActivityType: r, categoryScene: i } = that;
                        return (0, e.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_group/group_query/category/query_goods_first_level_category_list',
                                    $c: true,
                                    data: {
                                        sub_activity_type: r,
                                        scene: i
                                    }
                                })
                                .catch(e.e),
                            function (e) {
                                if (null == e ? void 0 : e.result) {
                                    var { categoryList: r } = e.result;
                                    var i = [];
                                    var c = {};
                                    (r || []).forEach((e) => {
                                        var { mainCategoryName: a } = e;
                                        var r = t(
                                            t({}, e),
                                            {},
                                            {
                                                stapleName: a
                                            }
                                        );
                                        c[a] ? c[a].push(r) : (i.push(a), (c[a] = [r]));
                                    });
                                    that.mainCateMap = c;
                                    that.s({
                                        mainCateList: i
                                    });
                                }
                            }
                        );
                    }
                }),
                FD(t) {
                    var { name: a } = (0, e.g)(t);
                    var { mainActiveCate: r } = this;
                    a !== r
                        ? this.s({
                              mainActiveCate: a,
                              layerCateList: this.mainCateMap[a] || []
                          })
                        : this.s({
                              mainActiveCate: '',
                              layerCateList: []
                          });
                },
                selectCategory: (0, e.bM)(
                    (0, e._)(function (t) {
                        var r;
                        var that = this;
                        var { index: c } = (0, e.g)(t);
                        var { layerCateList: s, selectedList: n, curLayer: o } = that;
                        var u = s[c] || {};
                        var { catId: d, leaf: l } = u;
                        if (l) {
                            var { activeCatId: y, selectedList: v } = a(u);
                            that.s({
                                selectedList: v,
                                activeCatId: y
                            });
                            return void that.t('select', {
                                selectedCategory: v[v.length - 1]
                            });
                        }
                        return (0, e.d)(
                            function () {
                                if (!(null === (r = that.otherCateMap[d]) || void 0 === r ? void 0 : r.length)) {
                                    return (0, e.a8)(that.queryGoodsSubCategoryByParentId(d));
                                }
                            },
                            function () {
                                that.s({
                                    curLayer: o + 1,
                                    layerCateList: that.otherCateMap[d] || [],
                                    selectedList: n.concat(u),
                                    activeCatId: d
                                });
                            }
                        );
                    })
                ),
                queryGoodsSubCategoryByParentId: (0, e._)(function (t) {
                    var that = this;
                    var { subActivityType: r, categoryScene: i } = that;
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/group_query/category/query_goods_sub_category_by_parent_id',
                                $c: true,
                                data: {
                                    parent_id: t,
                                    sub_activity_type: r,
                                    scene: i
                                }
                            })
                            .catch(e.e),
                        function (e) {
                            if (null == e ? void 0 : e.result) {
                                var { categoryList: r } = e.result;
                                that.otherCateMap[t] = r;
                                return r;
                            }
                        }
                    );
                }),
                handleSearch: (0, e._)(function (a) {
                    var that = this;
                    var { value: i } = (0, e.g)(a);
                    that.s({
                        searchValue: i
                    });
                    if (i) {
                        var { subActivityType: c, categoryScene: s } = that;
                        that.$showLoading();
                        return (0, e.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_group/group_query/category/query_goods_category_search',
                                    $c: true,
                                    data: {
                                        keyword: i,
                                        sub_activity_type: c,
                                        scene: s
                                    }
                                })
                                .catch(e.e),
                            function (e) {
                                that.$hideLoading();
                                if (null == e ? void 0 : e.result) {
                                    var { catInfoV2Lists: a } = e.result;
                                    var i = [];
                                    var c = {};
                                    (a || []).slice(0, 3).forEach((e) => {
                                        var { stapleName: a, catName1: r, catName2: s, catName3: n, catName4: o } = e;
                                        var u = [r, s, n, o].filter((t) => t).join('>');
                                        c[a]
                                            ? c[a].push(
                                                  t(
                                                      t({}, e),
                                                      {},
                                                      {
                                                          catNameStr: u
                                                      }
                                                  )
                                              )
                                            : (i.push(a),
                                              (c[a] = [
                                                  t(
                                                      t({}, e),
                                                      {},
                                                      {
                                                          catNameStr: u
                                                      }
                                                  )
                                              ]));
                                    });
                                    that.s({
                                        serachCateList: i,
                                        serachCateMap: c
                                    });
                                }
                            }
                        );
                    }
                }),
                FE(a) {
                    var { item: r } = (0, e.g)(a);
                    this.t('select', {
                        selectedCategory: t(
                            t({}, r),
                            {},
                            {
                                leaf: true
                            }
                        )
                    });
                },
                FF: (0, e._)(function (t) {
                    var a;
                    var that = this;
                    var { index: i } = (0, e.g)(t);
                    var { selectedList: c } = that;
                    var { stapleName: s } = c[i] || {};
                    return (0, e.D)(function () {
                        if (0 !== i) {
                            var { catId: t } = c[i - 1] || {};
                            return (0, e.d)(
                                function () {
                                    if (!(null === (a = that.otherCateMap[t]) || void 0 === a ? void 0 : a.length)) {
                                        return (0, e.a8)(that.queryGoodsSubCategoryByParentId(t));
                                    }
                                },
                                function () {
                                    that.s({
                                        curLayer: i + 1,
                                        layerCateList: that.otherCateMap[t] || [],
                                        selectedList: c.slice(0, i),
                                        activeCatId: t
                                    });
                                }
                            );
                        }
                        that.s({
                            mainActiveCate: s,
                            layerCateList: that.mainCateMap[s] || [],
                            curLayer: 1,
                            activeCatId: '',
                            selectedList: []
                        });
                    });
                }),
                close() {
                    this.t('close');
                },
                FG(t) {
                    var { index: a } = (0, e.g)(t);
                    var { commonCateList: r } = this;
                    var i = r[a];
                    this.t('select', {
                        selectedCategory: i
                    });
                },
                FH: (0, e._)(function () {
                    var that = this;
                    return (0, e.f)(
                        that.$showModal({
                            isInPage: true,
                            content: '确认清空最近使用分类吗？',
                            cancelText: '暂不清空',
                            confirmText: '确认清空'
                        }),
                        function (a) {
                            if (null == a ? void 0 : a.confirm) {
                                return (0, e.f)(
                                    that
                                        .$baseRequest({
                                            url: '/api/ktt_group/group_query/category/clear_recent_goods_category',
                                            $c: true
                                        })
                                        .catch(e.e),
                                    function (e) {
                                        if (null == e ? void 0 : e.result) {
                                            that.$showToast({
                                                title: '已清空'
                                            });
                                            that.s({
                                                commonCateList: []
                                            });
                                        }
                                    }
                                );
                            }
                        }
                    );
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/a/r/a.js'
    }
);
require('./packageCreate/a/r/a.js');
