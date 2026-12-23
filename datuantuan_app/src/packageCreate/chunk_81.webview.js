$gwx10_XC_80 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_80 || [];
        function gz$gwx10_XC_80_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '分类管理']);
                Z([3, 'edr']);
                Z([
                    a,
                    [3, 'bun '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '!=='],
                                [[7], [3, 'opStatus']],
                                [[6], [[7], [3, 'OP_STATUS']], [3, 'INIT']]
                            ],
                            [
                                [2, '!=='],
                                [[7], [3, 'opStatus']],
                                [[6], [[7], [3, 'OP_STATUS']], [3, 'BATCH']]
                            ]
                        ],
                        [1, 'c48'],
                        [1, '']
                    ]
                ]);
                Z([a, [3, 'top: '], [[7], [3, 'navBarHeight']], [3, 'px']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'opStatus']],
                    [[6], [[7], [3, 'OP_STATUS']], [3, 'INIT']]
                ]);
                Z([3, 't']);
                Z([3, '商品分类']);
                Z([3, 'handleBatchClass']);
                Z([3, 'by1']);
                Z([3, '批量分类']);
                Z([3, 'handleSortOrder']);
                Z(z[9]);
                Z([3, '调整顺序']);
                Z([
                    [2, '==='],
                    [[7], [3, 'opStatus']],
                    [[6], [[7], [3, 'OP_STATUS']], [3, 'BATCH']]
                ]);
                Z(z[6]);
                Z(z[10]);
                Z([[7], [3, 'showQuitBtn']]);
                Z([3, 'handleQuitBatch']);
                Z(z[9]);
                Z([3, '退出操作']);
                Z(z[6]);
                Z([3, '调整顺序 ']);
                Z([3, 'c49']);
                Z([3, '长按拖拽可移动顺序']);
                Z([3, 'handleSubmitSort']);
                Z(z[9]);
                Z([3, '完成']);
                Z([
                    [2, '==='],
                    [[7], [3, 'opStatus']],
                    [[6], [[7], [3, 'OP_STATUS']], [3, 'SORT']]
                ]);
                Z([3, 'handleTouchEnd']);
                Z([3, 'tab-container']);
                Z([
                    a,
                    [3, 'height: '],
                    [
                        [2, '*'],
                        [[6], [[7], [3, 'sortTabs']], [3, 'length']],
                        [[7], [3, 'itemHeight']]
                    ],
                    [3, 'px;']
                ]);
                Z([[7], [3, 'sortTabs']]);
                Z([3, 'tabId']);
                Z([3, 'handleChange']);
                Z([
                    a,
                    [3, 'tab-item eds '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [
                                [2, '==='],
                                [[7], [3, 'targetId']],
                                [[6], [[7], [3, 'item']], [3, 'tabId']]
                            ],
                            [[7], [3, 'dragging']]
                        ],
                        [1, 'p0'],
                        [1, '']
                    ]
                ]);
                Z([1, 40]);
                Z([3, 'vertical']);
                Z([
                    [2, '!'],
                    [[7], [3, 'dragging']]
                ]);
                Z([a, z[31][1], [[7], [3, 'itemHeight']], z[31][3]]);
                Z([[6], [[7], [3, 'item']], [3, 'y']]);
                Z([3, 'ahj']);
                Z([3, 'a0o']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'tabName']]]);
                Z([a, [3, '('], [[6], [[7], [3, 'item']], [3, 'doingSize']], [3, ') ']]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'item']], [3, 'disable']]
                ]);
                Z([3, 'handleDragStart']);
                Z([3, 'dlh']);
                Z([[6], [[7], [3, 'item']], [3, 'tabId']]);
                Z([[7], [3, 'index']]);
                Z([3, 'cpe']);
                Z([3, 'tabKey']);
                Z([[7], [3, 'tabs']]);
                Z([3, 'index']);
                Z([3, 'tab-wrap']);
                Z([3, 'tab-item']);
                Z([3, 'handleChangeExpand']);
                Z(z[41]);
                Z([[7], [3, 'tabKey']]);
                Z(z[42]);
                Z([a, [[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'tabKey']]], [3, 'tabName']]]);
                Z([a, z[44][1], [[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'tabKey']]], [3, 'doingSize']], z[44][3]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'opStatus']],
                        [[6], [[7], [3, 'OP_STATUS']], [3, 'INIT']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'tabKey']]], [3, 'disable']]
                    ]
                ]);
                Z([3, 'handleShowModifyModal']);
                Z([3, 'bhw']);
                Z(z[58]);
                Z([3, '修改']);
                Z([3, 'h9']);
                Z(z[56]);
                Z([3, 'c0b']);
                Z(z[58]);
                Z([
                    a,
                    [3, 'bn- '],
                    [
                        [2, '?:'],
                        [[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'tabKey']]], [3, 'isExpand']],
                        [1, ''],
                        [1, 'edt']
                    ]
                ]);
                Z([[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'tabKey']]], [3, 'isExpand']]);
                Z([3, 'a61']);
                Z([3, 'unique']);
                Z([[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'tabKey']]], [3, 'doingList']]);
                Z(z[53]);
                Z([3, 'handleSelectGoods']);
                Z([3, 'adc']);
                Z([[7], [3, 'unique']]);
                Z(z[14]);
                Z([3, 'bix']);
                Z([[6], [[7], [3, 'selectedMap']], [[7], [3, 'unique']]]);
                Z([
                    a,
                    [3, 'abe '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'opStatus']],
                            [[6], [[7], [3, 'OP_STATUS']], [3, 'BATCH']]
                        ],
                        [1, 'edu'],
                        [1, '']
                    ]
                ]);
                Z([3, 'fj']);
                Z([[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'unique']]], [3, 'goodsCover']]);
                Z([3, 'adg']);
                Z([3, 'd0']);
                Z([a, [[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'unique']]], [3, 'goodsName']]]);
                Z([3, 'ep']);
                Z([a, [3, '¥'], [[6], [[6], [[7], [3, 'goodsMap']], [[7], [3, 'unique']]], [3, 'fmtPrice']]]);
                Z(z[14]);
                Z([3, 'handleConfirm']);
                Z([3, '更换分类为']);
                Z([[7], [3, 'showChangeCategory']]);
                Z([3, 'handleChangeCategoryModal']);
                Z([3, 'changeCategory']);
                Z([3, 'queryCategory']);
                Z([[7], [3, 'categoryList']]);
                Z([[7], [3, 'showAddCategory']]);
                Z([3, 'handleCloseModifyModal']);
                Z([3, 'handleModifyName']);
                Z([[7], [3, 'modifyTabKey']]);
                Z([[6], [[6], [[7], [3, 'tabsMap']], [[7], [3, 'modifyTabKey']]], [3, 'tabName']]);
                Z([3, 'promotionChangeModal']);
                Z([3, '所选商品包含活动商品（秒杀/拼团/助力/阶梯价），更换普通商品分类后活动']);
                Z([3, '自动失效']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_80 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_80 = true;
        var x = ['./packageCreate/pages/tabsManage/tabsManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_80_1();
            var fIYH = _n('r');
            _rz(z, fIYH, 'style', 0, e, s, gg);
            var oLYH = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fIYH, oLYH);
            var cMYH = _n('v');
            _rz(z, cMYH, 'class', 2, e, s, gg);
            var aPYH = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
            var tQYH = _v();
            _(aPYH, tQYH);
            if (_oz(z, 5, e, s, gg)) {
                tQYH.wxVkey = 1;
                var eRYH = _n('v');
                _rz(z, eRYH, 'class', 6, e, s, gg);
                var bSYH = _oz(z, 7, e, s, gg);
                _(eRYH, bSYH);
                _(tQYH, eRYH);
                var oTYH = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], e, s, gg);
                var xUYH = _oz(z, 10, e, s, gg);
                _(oTYH, xUYH);
                _(tQYH, oTYH);
                var oVYH = _mz(z, 'v', ['bindtap', 11, 'class', 1], [], e, s, gg);
                var fWYH = _oz(z, 13, e, s, gg);
                _(oVYH, fWYH);
                _(tQYH, oVYH);
            } else if (_oz(z, 14, e, s, gg)) {
                tQYH.wxVkey = 2;
                var hYYH = _n('v');
                _rz(z, hYYH, 'class', 15, e, s, gg);
                var oZYH = _oz(z, 16, e, s, gg);
                _(hYYH, oZYH);
                _(tQYH, hYYH);
                var cXYH = _v();
                _(tQYH, cXYH);
                if (_oz(z, 17, e, s, gg)) {
                    cXYH.wxVkey = 1;
                    var c1YH = _mz(z, 'v', ['bindtap', 18, 'class', 1], [], e, s, gg);
                    var o2YH = _oz(z, 20, e, s, gg);
                    _(c1YH, o2YH);
                    _(cXYH, c1YH);
                }
                cXYH.wxXCkey = 1;
            } else {
                tQYH.wxVkey = 3;
                var l3YH = _n('v');
                _rz(z, l3YH, 'class', 21, e, s, gg);
                var a4YH = _oz(z, 22, e, s, gg);
                _(l3YH, a4YH);
                var t5YH = _n('v');
                _rz(z, t5YH, 'class', 23, e, s, gg);
                var e6YH = _oz(z, 24, e, s, gg);
                _(t5YH, e6YH);
                _(l3YH, t5YH);
                _(tQYH, l3YH);
                var b7YH = _mz(z, 'v', ['bindtap', 25, 'class', 1], [], e, s, gg);
                var o8YH = _oz(z, 27, e, s, gg);
                _(b7YH, o8YH);
                _(tQYH, b7YH);
            }
            tQYH.wxXCkey = 1;
            _(cMYH, aPYH);
            var oNYH = _v();
            _(cMYH, oNYH);
            if (_oz(z, 28, e, s, gg)) {
                oNYH.wxVkey = 1;
                var x9YH = _mz(z, 'movable-area', ['bindtouchend', 29, 'class', 1, 'style', 2], [], e, s, gg);
                var o0YH = _v();
                _(x9YH, o0YH);
                var fAZH = function (hCZH, cBZH, oDZH, gg) {
                    var oFZH = _mz(z, 'movable-view', ['bindchange', 34, 'class', 1, 'damping', 2, 'direction', 3, 'disabled', 4, 'style', 5, 'y', 6], [], hCZH, cBZH, gg);
                    var aHZH = _n('v');
                    _rz(z, aHZH, 'class', 41, hCZH, cBZH, gg);
                    var tIZH = _n('v');
                    _rz(z, tIZH, 'class', 42, hCZH, cBZH, gg);
                    var eJZH = _oz(z, 43, hCZH, cBZH, gg);
                    _(tIZH, eJZH);
                    _(aHZH, tIZH);
                    var bKZH = _oz(z, 44, hCZH, cBZH, gg);
                    _(aHZH, bKZH);
                    _(oFZH, aHZH);
                    var lGZH = _v();
                    _(oFZH, lGZH);
                    if (_oz(z, 45, hCZH, cBZH, gg)) {
                        lGZH.wxVkey = 1;
                        var oLZH = _mz(z, 'v', ['bindtouchstart', 46, 'class', 1, 'data-id', 2, 'data-index', 3], [], hCZH, cBZH, gg);
                        var xMZH = _n('v');
                        _rz(z, xMZH, 'class', 50, hCZH, cBZH, gg);
                        _(oLZH, xMZH);
                        _(lGZH, oLZH);
                    }
                    lGZH.wxXCkey = 1;
                    _(oDZH, oFZH);
                    return oDZH;
                };
                o0YH.wxXCkey = 2;
                _2z(z, 32, fAZH, e, s, gg, o0YH, 'item', 'index', 'tabId');
                _(oNYH, x9YH);
            } else {
                oNYH.wxVkey = 2;
                var oNZH = _v();
                _(oNYH, oNZH);
                var fOZH = function (hQZH, cPZH, oRZH, gg) {
                    var oTZH = _n('v');
                    _rz(z, oTZH, 'class', 54, hQZH, cPZH, gg);
                    var aVZH = _n('v');
                    _rz(z, aVZH, 'class', 55, hQZH, cPZH, gg);
                    var eXZH = _mz(z, 'v', ['bindtap', 56, 'class', 1, 'data-tab-key', 2], [], hQZH, cPZH, gg);
                    var bYZH = _n('v');
                    _rz(z, bYZH, 'class', 59, hQZH, cPZH, gg);
                    var oZZH = _oz(z, 60, hQZH, cPZH, gg);
                    _(bYZH, oZZH);
                    _(eXZH, bYZH);
                    var x1ZH = _oz(z, 61, hQZH, cPZH, gg);
                    _(eXZH, x1ZH);
                    _(aVZH, eXZH);
                    var tWZH = _v();
                    _(aVZH, tWZH);
                    if (_oz(z, 62, hQZH, cPZH, gg)) {
                        tWZH.wxVkey = 1;
                        var o2ZH = _mz(z, 'v', ['bindtap', 63, 'class', 1, 'data-tab-key', 2], [], hQZH, cPZH, gg);
                        var f3ZH = _oz(z, 66, hQZH, cPZH, gg);
                        _(o2ZH, f3ZH);
                        _(tWZH, o2ZH);
                        var c4ZH = _n('v');
                        _rz(z, c4ZH, 'class', 67, hQZH, cPZH, gg);
                        _(tWZH, c4ZH);
                    }
                    var h5ZH = _mz(z, 'v', ['bindtap', 68, 'class', 1, 'data-tab-key', 2], [], hQZH, cPZH, gg);
                    var o6ZH = _n('v');
                    _rz(z, o6ZH, 'class', 71, hQZH, cPZH, gg);
                    _(h5ZH, o6ZH);
                    _(aVZH, h5ZH);
                    tWZH.wxXCkey = 1;
                    _(oTZH, aVZH);
                    var lUZH = _v();
                    _(oTZH, lUZH);
                    if (_oz(z, 72, hQZH, cPZH, gg)) {
                        lUZH.wxVkey = 1;
                        var c7ZH = _n('v');
                        _rz(z, c7ZH, 'class', 73, hQZH, cPZH, gg);
                        var o8ZH = _v();
                        _(c7ZH, o8ZH);
                        var l9ZH = function (tA1H, a0ZH, eB1H, gg) {
                            var oD1H = _mz(z, 'v', ['bindtap', 77, 'class', 1, 'data-unique', 2], [], tA1H, a0ZH, gg);
                            var xE1H = _v();
                            _(oD1H, xE1H);
                            if (_oz(z, 80, tA1H, a0ZH, gg)) {
                                xE1H.wxVkey = 1;
                                var oF1H = _mz(z, 'm', ['class', 81, 'select', 1], [], tA1H, a0ZH, gg);
                                _(xE1H, oF1H);
                            }
                            var fG1H = _n('v');
                            _rz(z, fG1H, 'class', 83, tA1H, a0ZH, gg);
                            var cH1H = _mz(z, 'j', ['externalClass', 84, 'src', 1], [], tA1H, a0ZH, gg);
                            _(fG1H, cH1H);
                            var hI1H = _n('v');
                            _rz(z, hI1H, 'class', 86, tA1H, a0ZH, gg);
                            var oJ1H = _n('v');
                            _rz(z, oJ1H, 'class', 87, tA1H, a0ZH, gg);
                            var cK1H = _oz(z, 88, tA1H, a0ZH, gg);
                            _(oJ1H, cK1H);
                            _(hI1H, oJ1H);
                            var oL1H = _n('v');
                            _rz(z, oL1H, 'class', 89, tA1H, a0ZH, gg);
                            var lM1H = _oz(z, 90, tA1H, a0ZH, gg);
                            _(oL1H, lM1H);
                            _(hI1H, oL1H);
                            _(fG1H, hI1H);
                            _(oD1H, fG1H);
                            xE1H.wxXCkey = 1;
                            xE1H.wxXCkey = 3;
                            _(eB1H, oD1H);
                            return eB1H;
                        };
                        o8ZH.wxXCkey = 4;
                        _2z(z, 75, l9ZH, hQZH, cPZH, gg, o8ZH, 'unique', 'index', 'index');
                        _(lUZH, c7ZH);
                    }
                    lUZH.wxXCkey = 1;
                    lUZH.wxXCkey = 3;
                    _(oRZH, oTZH);
                    return oRZH;
                };
                oNZH.wxXCkey = 4;
                _2z(z, 52, fOZH, e, s, gg, oNZH, 'tabKey', 'index', 'index');
            }
            var lOYH = _v();
            _(cMYH, lOYH);
            if (_oz(z, 91, e, s, gg)) {
                lOYH.wxVkey = 1;
                var aN1H = _mz(z, 'hw', ['bindconfirm', 92, 'okText', 1], [], e, s, gg);
                _(lOYH, aN1H);
            } else {
                lOYH.wxVkey = 2;
                var tO1H = _n('t');
                _(lOYH, tO1H);
            }
            oNYH.wxXCkey = 1;
            oNYH.wxXCkey = 3;
            lOYH.wxXCkey = 1;
            lOYH.wxXCkey = 3;
            lOYH.wxXCkey = 3;
            _(fIYH, cMYH);
            var cJYH = _v();
            _(fIYH, cJYH);
            if (_oz(z, 94, e, s, gg)) {
                cJYH.wxVkey = 1;
                var eP1H = _mz(z, 'ld', ['showChangeCategory', -1, 'bind:close', 95, 'bind:submit', 1, 'bind:update', 2, 'categoryList', 3], [], e, s, gg);
                _(cJYH, eP1H);
            }
            var hKYH = _v();
            _(fIYH, hKYH);
            if (_oz(z, 99, e, s, gg)) {
                hKYH.wxVkey = 1;
                var bQ1H = _mz(z, 'la', ['bind:close', 100, 'bind:edit', 1, 'categoryId', 2, 'categoryName', 3], [], e, s, gg);
                _(hKYH, bQ1H);
            }
            var oR1H = _mz(z, 'i', ['overDialog', -1, 'wxModal', -1, 'id', 104], [], e, s, gg);
            var xS1H = _n('v');
            var oT1H = _oz(z, 105, e, s, gg);
            _(xS1H, oT1H);
            var fU1H = _n('text');
            var cV1H = _oz(z, 106, e, s, gg);
            _(fU1H, cV1H);
            _(xS1H, fU1H);
            _(oR1H, xS1H);
            _(fIYH, oR1H);
            cJYH.wxXCkey = 1;
            cJYH.wxXCkey = 3;
            hKYH.wxXCkey = 1;
            hKYH.wxXCkey = 3;
            _(r, fIYH);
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
                g = '$gwx10_XC_80';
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
    $gwx10_XC_80();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/tabsManage/tabsManage.wxml'] = [$gwx10_XC_80, './packageCreate/pages/tabsManage/tabsManage.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/tabsManage/tabsManage.wxml'] = $gwx10_XC_80('./packageCreate/pages/tabsManage/tabsManage.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/tabsManage/tabsManage.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'edr{min-height:100vh}\n.',
            [1],
            'edr,.',
            [1],
            'edr .',
            [1],
            'bun{background:#fff}\n.',
            [1],
            'edr .',
            [1],
            'bun{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            ';position:-webkit-sticky;position:sticky;width:100%;z-index:11}\n.',
            [1],
            'edr .',
            [1],
            'bun .',
            [1],
            't{color:#151516;flex-grow:1;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'edr .',
            [1],
            'bun .',
            [1],
            'by1{border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';line-height:',
            [0, 50],
            ';margin-left:',
            [0, 16],
            ';min-width:',
            [0, 100],
            ';padding:0 ',
            [0, 12],
            ';text-align:center}\n.',
            [1],
            'edr .',
            [1],
            'c48{height:',
            [0, 140],
            '!important}\n.',
            [1],
            'edr .',
            [1],
            'c49{color:#9c9c9c;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-top:',
            [0, 16],
            ';text-align:justify}\n.',
            [1],
            'edr .',
            [1],
            'tab-container{width:100%}\n.',
            [1],
            'edr .',
            [1],
            'tab-wrap{border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'edr .',
            [1],
            'tab-item{align-items:center;display:flex;height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'edr .',
            [1],
            'tab-item.',
            [1],
            'eds{border-bottom:1px solid rgba(0,0,0,.03);justify-content:space-between;margin-left:',
            [0, 32],
            ';padding:0;width:',
            [0, 718],
            '}\n.',
            [1],
            'edr .',
            [1],
            'tab-item.',
            [1],
            'p0{box-shadow:0 ',
            [0, 4],
            ' ',
            [0, 12],
            ' 0 #f4f4f4;z-index:2}\n.',
            [1],
            'edr .',
            [1],
            'tab-item .',
            [1],
            'ahj{align-items:center;color:#151516;display:flex;flex-grow:1;font-size:',
            [0, 32],
            ';line-height:1.2}\n.',
            [1],
            'edr .',
            [1],
            'tab-item .',
            [1],
            'ahj .',
            [1],
            'a0o{max-width:',
            [0, 480],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'edr .',
            [1],
            'tab-item .',
            [1],
            'dlh{align-items:center;display:flex;height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            ' 0 ',
            [0, 64],
            '}\n.',
            [1],
            'edr .',
            [1],
            'tab-item .',
            [1],
            'cpe{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/13db.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'edr .',
            [1],
            'tab-item .',
            [1],
            'bhw{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 96],
            ';padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'edr .',
            [1],
            'tab-item .',
            [1],
            'h9{background:rgba(0,0,0,.12);height:',
            [0, 28],
            ';width:',
            [0, 2],
            '}\n.',
            [1],
            'edr .',
            [1],
            'tab-item .',
            [1],
            'c0b{align-items:center;display:flex;height:',
            [0, 96],
            ';padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'edr .',
            [1],
            'tab-item .',
            [1],
            'bn-{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e3f7.png.slim.png")}\n.',
            [1],
            'edr .',
            [1],
            'tab-item .',
            [1],
            'bn-,.',
            [1],
            'edr .',
            [1],
            'tab-item .',
            [1],
            'bn-.',
            [1],
            'edt{background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'edr .',
            [1],
            'tab-item .',
            [1],
            'bn-.',
            [1],
            'edt{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9e04.png.slim.png")}\n.',
            [1],
            'edr .',
            [1],
            'a61{padding:0 ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'edr .',
            [1],
            'adc{align-items:center;display:flex;margin-top:',
            [0, 8],
            ';width:100%}\n.',
            [1],
            'edr .',
            [1],
            'adc:first-child{margin-top:0}\n.',
            [1],
            'edr .',
            [1],
            'adc .',
            [1],
            'bix{height:',
            [0, 36],
            ';margin-right:',
            [0, 24],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'edr .',
            [1],
            'abe{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';display:flex;flex-grow:1;justify-content:space-between;padding:',
            [0, 16],
            '}\n.',
            [1],
            'edr .',
            [1],
            'abe.',
            [1],
            'edu{width:',
            [0, 626],
            '}\n.',
            [1],
            'edr .',
            [1],
            'abe .',
            [1],
            'fj{border-radius:',
            [0, 8],
            ';height:',
            [0, 72],
            ';width:',
            [0, 72],
            '}\n.',
            [1],
            'edr .',
            [1],
            'abe .',
            [1],
            'adg{flex-grow:1;margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'edr .',
            [1],
            'abe .',
            [1],
            'adg .',
            [1],
            'd0{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 560],
            '}\n.',
            [1],
            'edr .',
            [1],
            'abe .',
            [1],
            'adg .',
            [1],
            'ep{color:#ff6722;font-family:ktt-number;font-size:',
            [0, 26],
            ';line-height:',
            [0, 28],
            ';margin-top:',
            [0, 6],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/tabsManage/tabsManage.wxss'
        }
    );
}
