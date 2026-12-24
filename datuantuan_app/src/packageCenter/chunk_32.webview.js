$gwx8_XC_36 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_36 || [];
        function gz$gwx8_XC_36_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_36_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_36_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_36_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, '审核记录']);
                Z([3, 'b7-']);
                Z([3, 'body']);
                Z([3, 'hjy']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'recordList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'agF']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'recordList']]);
                Z([3, 'index']);
                Z([3, 'cq2']);
                Z([3, 'kx']);
                Z([3, '审核结果： ']);
                Z([[6], [[7], [3, 'item']], [3, 'updateStatus']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'updateStatus']],
                    [[6], [[7], [3, 'UPDATE_STATUS']], [3, 'waiting']]
                ]);
                Z([3, '资质更新待提交']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'updateStatus']],
                    [[6], [[7], [3, 'UPDATE_STATUS']], [3, 'auditing']]
                ]);
                Z([3, 'cxj']);
                Z([3, '资质更新审核中']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'updateStatus']],
                    [[6], [[7], [3, 'UPDATE_STATUS']], [3, 'passed']]
                ]);
                Z([3, 'hjz']);
                Z([3, '资质更新审核通过']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'updateStatus']],
                    [[6], [[7], [3, 'UPDATE_STATUS']], [3, 'rejected']]
                ]);
                Z([3, 'f51']);
                Z([3, '资质更新审核驳回']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'certifiedStatus']],
                    [[6], [[7], [3, 'CERTIFIED_STATUS']], [3, 'auditing']]
                ]);
                Z(z[20]);
                Z([3, '审核中']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'certifiedStatus']],
                    [[6], [[7], [3, 'CERTIFIED_STATUS']], [3, 'passed']]
                ]);
                Z(z[23]);
                Z([3, '审核通过']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'certifiedStatus']],
                    [[6], [[7], [3, 'CERTIFIED_STATUS']], [3, 'rejected']]
                ]);
                Z(z[26]);
                Z([3, '审核驳回']);
                Z(z[14]);
                Z([a, [3, '提交时间：'], [[6], [[7], [3, 'item']], [3, 'submitAtStr']]]);
                Z(z[14]);
                Z([a, [3, '审核时间：'], [[6], [[7], [3, 'item']], [3, 'certifiedAtStr']]]);
                Z(z[14]);
                Z([3, '审核意见：']);
                Z([3, 'dl']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'certifiedDetail']],
                        [1, '无']
                    ]
                ]);
                Z([3, '32']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_36_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_36_1;
        }
        function gz$gwx8_XC_36_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_36_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_36_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_36_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团长经营许可证']);
                Z([3, 'cxc']);
                Z([3, 'gr']);
                Z([3, '售卖食品、图书等依法应取得经营许可或备案的类目，请务必先上传对应合法有效的经营许可资质']);
                Z([3, 'ux']);
                Z([3, 'tab-wrap']);
                Z([[7], [3, 'tabList']]);
                Z([3, 'index']);
                Z([3, 'changeTab']);
                Z([
                    a,
                    [3, 'tab-item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeId']],
                            [[6], [[7], [3, 'item']], [3, 'id']]
                        ],
                        [1, 'a0l'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'id']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([3, 'cxd']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadMoreListData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z(z[8]);
                Z([3, 'cxe']);
                Z([3, 'bww']);
                Z([3, 'cxf']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'brandName']]]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [
                                [2, '||'],
                                [
                                    [2, '==='],
                                    [[6], [[7], [3, 'item']], [3, 'brandType']],
                                    [[6], [[7], [3, 'BRAND_TYPE']], [3, 'publish']]
                                ],
                                [
                                    [2, '==='],
                                    [[6], [[7], [3, 'item']], [3, 'brandType']],
                                    [[6], [[7], [3, 'BRAND_TYPE']], [3, 'foodBusiness']]
                                ]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'brandType']],
                                [[6], [[7], [3, 'BRAND_TYPE']], [3, 'foodSales']]
                            ]
                        ],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'brandType']],
                            [[6], [[7], [3, 'BRAND_TYPE']], [3, 'foodProduction']]
                        ]
                    ],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'brandType']],
                        [[6], [[7], [3, 'BRAND_TYPE']], [3, 'smallWordShop']]
                    ]
                ]);
                Z([3, 'cxg']);
                Z([3, 'cxh']);
                Z([3, '许可证编号：']);
                Z([3, 'cxi']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'brandSn']],
                        [1, '无']
                    ]
                ]);
                Z(z[27]);
                Z(z[28]);
                Z([3, '证照名称：']);
                Z([a, z[25][1]]);
                Z(z[27]);
                Z(z[28]);
                Z([3, '有效截止日期：']);
                Z(z[30]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'expireAtStr']]]);
                Z([[6], [[7], [3, 'item']], [3, 'isExpired']]);
                Z([3, 'aka']);
                Z([3, '已过期']);
                Z([[6], [[7], [3, 'item']], [3, 'willExpired']]);
                Z(z[42]);
                Z([3, '即将过期']);
                Z(z[27]);
                Z(z[28]);
                Z([3, '审核结果：']);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeId']],
                    [[6], [[7], [3, 'CERTIFIED_STATUS']], [3, 'expiresSoon']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'updateStatus']],
                    [[6], [[7], [3, 'UPDATE_STATUS']], [3, 'waiting']]
                ]);
                Z([3, '资质更新待提交']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'updateStatus']],
                    [[6], [[7], [3, 'UPDATE_STATUS']], [3, 'auditing']]
                ]);
                Z([3, 'cxj']);
                Z([3, '资质更新审核中']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'updateStatus']],
                    [[6], [[7], [3, 'UPDATE_STATUS']], [3, 'passed']]
                ]);
                Z([3, 'cxl']);
                Z([3, '资质更新审核通过']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'updateStatus']],
                    [[6], [[7], [3, 'UPDATE_STATUS']], [3, 'rejected']]
                ]);
                Z([3, 'cxk']);
                Z([3, '资质更新审核驳回']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'certifiedStatus']],
                    [[6], [[7], [3, 'CERTIFIED_STATUS']], [3, 'auditing']]
                ]);
                Z(z[54]);
                Z([3, '审核中']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'certifiedStatus']],
                    [[6], [[7], [3, 'CERTIFIED_STATUS']], [3, 'passed']]
                ]);
                Z(z[57]);
                Z([3, '审核通过']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'certifiedStatus']],
                    [[6], [[7], [3, 'CERTIFIED_STATUS']], [3, 'rejected']]
                ]);
                Z(z[60]);
                Z([3, '审核驳回']);
                Z([[6], [[7], [3, 'item']], [3, 'changeAuditing']]);
                Z(z[54]);
                Z([3, '（修改审核中）']);
                Z(z[27]);
                Z(z[28]);
                Z([3, '提交时间：']);
                Z(z[30]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'submitAtStr']]]);
                Z([3, 'cxm']);
                Z(z[68]);
                Z([3, 'BI']);
                Z([
                    a,
                    [3, 'by1 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'changeAuditing']],
                        [1, 'cxo'],
                        [1, 'cxn']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([3, '修改申请']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'certifiedStatus']],
                        [[6], [[7], [3, 'CERTIFIED_STATUS']], [3, 'passed']]
                    ],
                    [
                        [2, '!=='],
                        [[7], [3, 'activeId']],
                        [[6], [[7], [3, 'CERTIFIED_STATUS']], [3, 'expiresSoon']]
                    ]
                ]);
                Z(z[81]);
                Z([
                    a,
                    z[82][1],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'changeAuditing']],
                        [1, 'cxo'],
                        [1, '']
                    ]
                ]);
                Z(z[83]);
                Z([3, '修改']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeId']],
                            [[6], [[7], [3, 'CERTIFIED_STATUS']], [3, 'expiresSoon']]
                        ],
                        [
                            [2, '||'],
                            [
                                [2, '!'],
                                [[6], [[7], [3, 'item']], [3, 'updateStatus']]
                            ],
                            [
                                [2, '==='],
                                [[6], [[7], [3, 'item']], [3, 'updateStatus']],
                                [[6], [[7], [3, 'UPDATE_STATUS']], [3, 'rejected']]
                            ]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'changeAuditing']]
                    ]
                ]);
                Z(z[81]);
                Z([3, 'by1']);
                Z(z[83]);
                Z([3, '更新']);
                Z([3, 'handleDelete']);
                Z([
                    a,
                    z[82][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'certifiedStatus']],
                            [[6], [[7], [3, 'CERTIFIED_STATUS']], [3, 'passed']]
                        ],
                        [1, 'cxo'],
                        [1, '']
                    ]
                ]);
                Z(z[83]);
                Z([3, '删除']);
                Z([3, 'AJ']);
                Z(z[92]);
                Z(z[83]);
                Z([3, '审核记录']);
                Z([3, 'aya']);
                Z([3, 'awb']);
                Z([3, 'BJ']);
                Z([3, 'cxp']);
                Z([3, 'wx/7dca']);
                Z([3, 'cq9']);
                Z([3, '操作指南']);
                Z([3, 'handleAdd']);
                Z([3, 'a1a']);
                Z([3, '新增经营许可证']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'listData']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'isLoading']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无经营许可证']);
                Z([3, '138']);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showAuditRecordPanel']]);
                Z([3, 'BH']);
                Z([[6], [[7], [3, 'curLicenseinfo']], [3, 'brandUid']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_36_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_36_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_36 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_36 = true;
        var x = ['./packageCenter/pages/authBusinessLicenseList/a/a.wxml', './packageCenter/pages/authBusinessLicenseList/authBusinessLicenseList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_36_1();
            var aBFF = _mz(z, 'p', ['show', -1, 'slow', -1, 'bind:close', 0, 'title', 1], [], e, s, gg);
            var tCFF = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var eDFF = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 4], [], e, s, gg);
            var bEFF = _v();
            _(eDFF, bEFF);
            if (_oz(z, 5, e, s, gg)) {
                bEFF.wxVkey = 1;
                var oFFF = _mz(z, 's', ['bind:loadMore', 6, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var xGFF = _v();
                _(oFFF, xGFF);
                var oHFF = function (cJFF, fIFF, hKFF, gg) {
                    var cMFF = _n('v');
                    _rz(z, cMFF, 'class', 13, cJFF, fIFF, gg);
                    var oNFF = _n('v');
                    _rz(z, oNFF, 'class', 14, cJFF, fIFF, gg);
                    var aPFF = _oz(z, 15, cJFF, fIFF, gg);
                    _(oNFF, aPFF);
                    var lOFF = _v();
                    _(oNFF, lOFF);
                    if (_oz(z, 16, cJFF, fIFF, gg)) {
                        lOFF.wxVkey = 1;
                        var tQFF = _v();
                        _(lOFF, tQFF);
                        if (_oz(z, 17, cJFF, fIFF, gg)) {
                            tQFF.wxVkey = 1;
                            var eRFF = _n('text');
                            var bSFF = _oz(z, 18, cJFF, fIFF, gg);
                            _(eRFF, bSFF);
                            _(tQFF, eRFF);
                        } else if (_oz(z, 19, cJFF, fIFF, gg)) {
                            tQFF.wxVkey = 2;
                            var oTFF = _n('text');
                            _rz(z, oTFF, 'class', 20, cJFF, fIFF, gg);
                            var xUFF = _oz(z, 21, cJFF, fIFF, gg);
                            _(oTFF, xUFF);
                            _(tQFF, oTFF);
                        } else if (_oz(z, 22, cJFF, fIFF, gg)) {
                            tQFF.wxVkey = 3;
                            var oVFF = _n('text');
                            _rz(z, oVFF, 'class', 23, cJFF, fIFF, gg);
                            var fWFF = _oz(z, 24, cJFF, fIFF, gg);
                            _(oVFF, fWFF);
                            _(tQFF, oVFF);
                        } else if (_oz(z, 25, cJFF, fIFF, gg)) {
                            tQFF.wxVkey = 4;
                            var cXFF = _n('text');
                            _rz(z, cXFF, 'class', 26, cJFF, fIFF, gg);
                            var hYFF = _oz(z, 27, cJFF, fIFF, gg);
                            _(cXFF, hYFF);
                            _(tQFF, cXFF);
                        }
                        tQFF.wxXCkey = 1;
                    } else {
                        lOFF.wxVkey = 2;
                        var oZFF = _v();
                        _(lOFF, oZFF);
                        if (_oz(z, 28, cJFF, fIFF, gg)) {
                            oZFF.wxVkey = 1;
                            var c1FF = _n('text');
                            _rz(z, c1FF, 'class', 29, cJFF, fIFF, gg);
                            var o2FF = _oz(z, 30, cJFF, fIFF, gg);
                            _(c1FF, o2FF);
                            _(oZFF, c1FF);
                        } else if (_oz(z, 31, cJFF, fIFF, gg)) {
                            oZFF.wxVkey = 2;
                            var l3FF = _n('text');
                            _rz(z, l3FF, 'class', 32, cJFF, fIFF, gg);
                            var a4FF = _oz(z, 33, cJFF, fIFF, gg);
                            _(l3FF, a4FF);
                            _(oZFF, l3FF);
                        } else if (_oz(z, 34, cJFF, fIFF, gg)) {
                            oZFF.wxVkey = 3;
                            var t5FF = _n('text');
                            _rz(z, t5FF, 'class', 35, cJFF, fIFF, gg);
                            var e6FF = _oz(z, 36, cJFF, fIFF, gg);
                            _(t5FF, e6FF);
                            _(oZFF, t5FF);
                        }
                        oZFF.wxXCkey = 1;
                    }
                    lOFF.wxXCkey = 1;
                    _(cMFF, oNFF);
                    var b7FF = _n('v');
                    _rz(z, b7FF, 'class', 37, cJFF, fIFF, gg);
                    var o8FF = _oz(z, 38, cJFF, fIFF, gg);
                    _(b7FF, o8FF);
                    _(cMFF, b7FF);
                    var x9FF = _n('v');
                    _rz(z, x9FF, 'class', 39, cJFF, fIFF, gg);
                    var o0FF = _oz(z, 40, cJFF, fIFF, gg);
                    _(x9FF, o0FF);
                    _(cMFF, x9FF);
                    var fAGF = _n('v');
                    _rz(z, fAGF, 'class', 41, cJFF, fIFF, gg);
                    var cBGF = _oz(z, 42, cJFF, fIFF, gg);
                    _(fAGF, cBGF);
                    var hCGF = _n('text');
                    _rz(z, hCGF, 'class', 43, cJFF, fIFF, gg);
                    var oDGF = _oz(z, 44, cJFF, fIFF, gg);
                    _(hCGF, oDGF);
                    _(fAGF, hCGF);
                    _(cMFF, fAGF);
                    _(hKFF, cMFF);
                    return hKFF;
                };
                xGFF.wxXCkey = 2;
                _2z(z, 11, oHFF, e, s, gg, xGFF, 'item', 'index', 'index');
                _(bEFF, oFFF);
            }
            var cEGF = _n('t');
            _rz(z, cEGF, 'deltaHeight', 45, e, s, gg);
            _(eDFF, cEGF);
            bEFF.wxXCkey = 1;
            bEFF.wxXCkey = 3;
            _(tCFF, eDFF);
            _(aBFF, tCFF);
            _(r, aBFF);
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
            var z = gz$gwx8_XC_36_2();
            var lGGF = _n('r');
            _rz(z, lGGF, 'style', 0, e, s, gg);
            var eJGF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lGGF, eJGF);
            var bKGF = _n('v');
            _rz(z, bKGF, 'class', 2, e, s, gg);
            var xMGF = _n('v');
            _rz(z, xMGF, 'class', 3, e, s, gg);
            var oNGF = _oz(z, 4, e, s, gg);
            _(xMGF, oNGF);
            _(bKGF, xMGF);
            var fOGF = _mz(z, 'scroll-view', ['enableFlex', -1, 'scrollX', -1, 'class', 5], [], e, s, gg);
            var cPGF = _n('v');
            _rz(z, cPGF, 'class', 6, e, s, gg);
            var hQGF = _v();
            _(cPGF, hQGF);
            var oRGF = function (oTGF, cSGF, lUGF, gg) {
                var tWGF = _mz(z, 'v', ['bindtap', 9, 'class', 1, 'data-id', 2], [], oTGF, cSGF, gg);
                var eXGF = _oz(z, 12, oTGF, cSGF, gg);
                _(tWGF, eXGF);
                _(lUGF, tWGF);
                return lUGF;
            };
            hQGF.wxXCkey = 2;
            _2z(z, 7, oRGF, e, s, gg, hQGF, 'item', 'index', 'index');
            var bYGF = _n('v');
            _rz(z, bYGF, 'class', 13, e, s, gg);
            _(cPGF, bYGF);
            _(fOGF, cPGF);
            _(bKGF, fOGF);
            var oLGF = _v();
            _(bKGF, oLGF);
            if (_oz(z, 14, e, s, gg)) {
                oLGF.wxVkey = 1;
                var oZGF = _mz(z, 's', ['bind:loadMore', 15, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var x1GF = _v();
                _(oZGF, x1GF);
                var o2GF = function (c4GF, f3GF, h5GF, gg) {
                    var c7GF = _n('v');
                    _rz(z, c7GF, 'class', 22, c4GF, f3GF, gg);
                    var o8GF = _n('v');
                    _rz(z, o8GF, 'class', 23, c4GF, f3GF, gg);
                    var a0GF = _n('v');
                    _rz(z, a0GF, 'class', 24, c4GF, f3GF, gg);
                    var tAHF = _oz(z, 25, c4GF, f3GF, gg);
                    _(a0GF, tAHF);
                    _(o8GF, a0GF);
                    var l9GF = _v();
                    _(o8GF, l9GF);
                    if (_oz(z, 26, c4GF, f3GF, gg)) {
                        l9GF.wxVkey = 1;
                        var eBHF = _n('v');
                        _rz(z, eBHF, 'class', 27, c4GF, f3GF, gg);
                        var bCHF = _n('v');
                        _rz(z, bCHF, 'class', 28, c4GF, f3GF, gg);
                        var oDHF = _oz(z, 29, c4GF, f3GF, gg);
                        _(bCHF, oDHF);
                        _(eBHF, bCHF);
                        var xEHF = _n('v');
                        _rz(z, xEHF, 'class', 30, c4GF, f3GF, gg);
                        var oFHF = _oz(z, 31, c4GF, f3GF, gg);
                        _(xEHF, oFHF);
                        _(eBHF, xEHF);
                        _(l9GF, eBHF);
                    }
                    var fGHF = _n('v');
                    _rz(z, fGHF, 'class', 32, c4GF, f3GF, gg);
                    var cHHF = _n('v');
                    _rz(z, cHHF, 'class', 33, c4GF, f3GF, gg);
                    var hIHF = _oz(z, 34, c4GF, f3GF, gg);
                    _(cHHF, hIHF);
                    _(fGHF, cHHF);
                    var oJHF = _n('v');
                    var cKHF = _oz(z, 35, c4GF, f3GF, gg);
                    _(oJHF, cKHF);
                    _(fGHF, oJHF);
                    _(o8GF, fGHF);
                    var oLHF = _n('v');
                    _rz(z, oLHF, 'class', 36, c4GF, f3GF, gg);
                    var aNHF = _n('v');
                    _rz(z, aNHF, 'class', 37, c4GF, f3GF, gg);
                    var tOHF = _oz(z, 38, c4GF, f3GF, gg);
                    _(aNHF, tOHF);
                    _(oLHF, aNHF);
                    var ePHF = _n('v');
                    _rz(z, ePHF, 'class', 39, c4GF, f3GF, gg);
                    var bQHF = _oz(z, 40, c4GF, f3GF, gg);
                    _(ePHF, bQHF);
                    _(oLHF, ePHF);
                    var lMHF = _v();
                    _(oLHF, lMHF);
                    if (_oz(z, 41, c4GF, f3GF, gg)) {
                        lMHF.wxVkey = 1;
                        var oRHF = _n('v');
                        _rz(z, oRHF, 'class', 42, c4GF, f3GF, gg);
                        var xSHF = _oz(z, 43, c4GF, f3GF, gg);
                        _(oRHF, xSHF);
                        _(lMHF, oRHF);
                    } else if (_oz(z, 44, c4GF, f3GF, gg)) {
                        lMHF.wxVkey = 2;
                        var oTHF = _n('v');
                        _rz(z, oTHF, 'class', 45, c4GF, f3GF, gg);
                        var fUHF = _oz(z, 46, c4GF, f3GF, gg);
                        _(oTHF, fUHF);
                        _(lMHF, oTHF);
                    }
                    lMHF.wxXCkey = 1;
                    _(o8GF, oLHF);
                    var cVHF = _n('v');
                    _rz(z, cVHF, 'class', 47, c4GF, f3GF, gg);
                    var cYHF = _n('v');
                    _rz(z, cYHF, 'class', 48, c4GF, f3GF, gg);
                    var oZHF = _oz(z, 49, c4GF, f3GF, gg);
                    _(cYHF, oZHF);
                    _(cVHF, cYHF);
                    var hWHF = _v();
                    _(cVHF, hWHF);
                    if (_oz(z, 50, c4GF, f3GF, gg)) {
                        hWHF.wxVkey = 1;
                        var l1HF = _v();
                        _(hWHF, l1HF);
                        if (_oz(z, 51, c4GF, f3GF, gg)) {
                            l1HF.wxVkey = 1;
                            var t3HF = _n('text');
                            var e4HF = _oz(z, 52, c4GF, f3GF, gg);
                            _(t3HF, e4HF);
                            _(l1HF, t3HF);
                        }
                        var a2HF = _v();
                        _(hWHF, a2HF);
                        if (_oz(z, 53, c4GF, f3GF, gg)) {
                            a2HF.wxVkey = 1;
                            var b5HF = _n('text');
                            _rz(z, b5HF, 'class', 54, c4GF, f3GF, gg);
                            var o6HF = _oz(z, 55, c4GF, f3GF, gg);
                            _(b5HF, o6HF);
                            _(a2HF, b5HF);
                        } else if (_oz(z, 56, c4GF, f3GF, gg)) {
                            a2HF.wxVkey = 2;
                            var x7HF = _n('text');
                            _rz(z, x7HF, 'class', 57, c4GF, f3GF, gg);
                            var o8HF = _oz(z, 58, c4GF, f3GF, gg);
                            _(x7HF, o8HF);
                            _(a2HF, x7HF);
                        } else if (_oz(z, 59, c4GF, f3GF, gg)) {
                            a2HF.wxVkey = 3;
                            var f9HF = _n('text');
                            _rz(z, f9HF, 'class', 60, c4GF, f3GF, gg);
                            var c0HF = _oz(z, 61, c4GF, f3GF, gg);
                            _(f9HF, c0HF);
                            _(a2HF, f9HF);
                        }
                        l1HF.wxXCkey = 1;
                        a2HF.wxXCkey = 1;
                    } else {
                        hWHF.wxVkey = 2;
                        var hAIF = _v();
                        _(hWHF, hAIF);
                        if (_oz(z, 62, c4GF, f3GF, gg)) {
                            hAIF.wxVkey = 1;
                            var oBIF = _n('text');
                            _rz(z, oBIF, 'class', 63, c4GF, f3GF, gg);
                            var cCIF = _oz(z, 64, c4GF, f3GF, gg);
                            _(oBIF, cCIF);
                            _(hAIF, oBIF);
                        } else if (_oz(z, 65, c4GF, f3GF, gg)) {
                            hAIF.wxVkey = 2;
                            var oDIF = _n('text');
                            _rz(z, oDIF, 'class', 66, c4GF, f3GF, gg);
                            var lEIF = _oz(z, 67, c4GF, f3GF, gg);
                            _(oDIF, lEIF);
                            _(hAIF, oDIF);
                        } else if (_oz(z, 68, c4GF, f3GF, gg)) {
                            hAIF.wxVkey = 3;
                            var aFIF = _n('text');
                            _rz(z, aFIF, 'class', 69, c4GF, f3GF, gg);
                            var tGIF = _oz(z, 70, c4GF, f3GF, gg);
                            _(aFIF, tGIF);
                            _(hAIF, aFIF);
                        }
                        hAIF.wxXCkey = 1;
                    }
                    var oXHF = _v();
                    _(cVHF, oXHF);
                    if (_oz(z, 71, c4GF, f3GF, gg)) {
                        oXHF.wxVkey = 1;
                        var eHIF = _n('text');
                        _rz(z, eHIF, 'class', 72, c4GF, f3GF, gg);
                        var bIIF = _oz(z, 73, c4GF, f3GF, gg);
                        _(eHIF, bIIF);
                        _(oXHF, eHIF);
                    }
                    hWHF.wxXCkey = 1;
                    oXHF.wxXCkey = 1;
                    _(o8GF, cVHF);
                    var oJIF = _n('v');
                    _rz(z, oJIF, 'class', 74, c4GF, f3GF, gg);
                    var xKIF = _n('v');
                    _rz(z, xKIF, 'class', 75, c4GF, f3GF, gg);
                    var oLIF = _oz(z, 76, c4GF, f3GF, gg);
                    _(xKIF, oLIF);
                    _(oJIF, xKIF);
                    var fMIF = _n('v');
                    _rz(z, fMIF, 'class', 77, c4GF, f3GF, gg);
                    var cNIF = _oz(z, 78, c4GF, f3GF, gg);
                    _(fMIF, cNIF);
                    _(oJIF, fMIF);
                    _(o8GF, oJIF);
                    l9GF.wxXCkey = 1;
                    _(c7GF, o8GF);
                    var hOIF = _n('v');
                    _rz(z, hOIF, 'class', 79, c4GF, f3GF, gg);
                    var oPIF = _v();
                    _(hOIF, oPIF);
                    if (_oz(z, 80, c4GF, f3GF, gg)) {
                        oPIF.wxVkey = 1;
                        var cQIF = _mz(z, 'v', ['bindtap', 81, 'class', 1, 'data-index', 2], [], c4GF, f3GF, gg);
                        var oRIF = _oz(z, 84, c4GF, f3GF, gg);
                        _(cQIF, oRIF);
                        _(oPIF, cQIF);
                    } else if (_oz(z, 85, c4GF, f3GF, gg)) {
                        oPIF.wxVkey = 2;
                        var lSIF = _mz(z, 'v', ['bindtap', 86, 'class', 1, 'data-index', 2], [], c4GF, f3GF, gg);
                        var aTIF = _oz(z, 89, c4GF, f3GF, gg);
                        _(lSIF, aTIF);
                        _(oPIF, lSIF);
                    } else if (_oz(z, 90, c4GF, f3GF, gg)) {
                        oPIF.wxVkey = 3;
                        var tUIF = _mz(z, 'v', ['bindtap', 91, 'class', 1, 'data-index', 2], [], c4GF, f3GF, gg);
                        var eVIF = _oz(z, 94, c4GF, f3GF, gg);
                        _(tUIF, eVIF);
                        _(oPIF, tUIF);
                    }
                    var bWIF = _mz(z, 'v', ['bindtap', 95, 'class', 1, 'data-index', 2], [], c4GF, f3GF, gg);
                    var oXIF = _oz(z, 98, c4GF, f3GF, gg);
                    _(bWIF, oXIF);
                    _(hOIF, bWIF);
                    var xYIF = _mz(z, 'v', ['bindtap', 99, 'class', 1, 'data-index', 2], [], c4GF, f3GF, gg);
                    var oZIF = _oz(z, 102, c4GF, f3GF, gg);
                    _(xYIF, oZIF);
                    _(hOIF, xYIF);
                    oPIF.wxXCkey = 1;
                    _(c7GF, hOIF);
                    _(h5GF, c7GF);
                    return h5GF;
                };
                x1GF.wxXCkey = 2;
                _2z(z, 20, o2GF, e, s, gg, x1GF, 'item', 'index', 'index');
                _(oLGF, oZGF);
            }
            var f1IF = _n('v');
            _rz(z, f1IF, 'class', 103, e, s, gg);
            var c2IF = _n('v');
            _rz(z, c2IF, 'class', 104, e, s, gg);
            var h3IF = _mz(z, 'v', ['bindtap', 105, 'class', 1], [], e, s, gg);
            var o4IF = _mz(z, 'a', ['src', 107, 'vClass', 1], [], e, s, gg);
            _(h3IF, o4IF);
            var c5IF = _n('v');
            var o6IF = _oz(z, 109, e, s, gg);
            _(c5IF, o6IF);
            _(h3IF, c5IF);
            _(c2IF, h3IF);
            var l7IF = _mz(z, 'v', ['bindtap', 110, 'class', 1], [], e, s, gg);
            var a8IF = _oz(z, 112, e, s, gg);
            _(l7IF, a8IF);
            _(c2IF, l7IF);
            _(f1IF, c2IF);
            var t9IF = _n('t');
            _(f1IF, t9IF);
            _(bKGF, f1IF);
            oLGF.wxXCkey = 1;
            oLGF.wxXCkey = 3;
            _(lGGF, bKGF);
            var aHGF = _v();
            _(lGGF, aHGF);
            if (_oz(z, 113, e, s, gg)) {
                aHGF.wxVkey = 1;
                var e0IF = _n('v');
                _rz(z, e0IF, 'class', 114, e, s, gg);
                var bAJF = _n('bw');
                _rz(z, bAJF, 'hintText', 115, e, s, gg);
                _(e0IF, bAJF);
                _(aHGF, e0IF);
            }
            var oBJF = _n('t');
            _rz(z, oBJF, 'deltaHeight', 116, e, s, gg);
            _(lGGF, oBJF);
            var xCJF = _n('an');
            _rz(z, xCJF, 'id', 117, e, s, gg);
            _(lGGF, xCJF);
            var tIGF = _v();
            _(lGGF, tIGF);
            if (_oz(z, 118, e, s, gg)) {
                tIGF.wxVkey = 1;
                var oDJF = _mz(z, 'ji', ['bind:close', 119, 'brandUid', 1], [], e, s, gg);
                _(tIGF, oDJF);
            }
            aHGF.wxXCkey = 1;
            aHGF.wxXCkey = 3;
            tIGF.wxXCkey = 1;
            tIGF.wxXCkey = 3;
            _(r, lGGF);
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
                g = '$gwx8_XC_36';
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
    $gwx8_XC_36();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/authBusinessLicenseList/a/a.wxml'] = [$gwx8_XC_36, './packageCenter/pages/authBusinessLicenseList/a/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/authBusinessLicenseList/a/a.wxml'] = $gwx8_XC_36('./packageCenter/pages/authBusinessLicenseList/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/authBusinessLicenseList/authBusinessLicenseList.wxml'] = [
        $gwx8_XC_36,
        './packageCenter/pages/authBusinessLicenseList/authBusinessLicenseList.wxml'
    ];
} else {
    __wxAppCode__['packageCenter/pages/authBusinessLicenseList/authBusinessLicenseList.wxml'] = $gwx8_XC_36(
        './packageCenter/pages/authBusinessLicenseList/authBusinessLicenseList.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/authBusinessLicenseList/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'b7-{background:#fff}\n.',
            [1],
            'b7- .',
            [1],
            'hjy{height:72vh;width:100%}\n.',
            [1],
            'b7- .',
            [1],
            'cq2{background:rgba(0,0,0,.03);border-radius:',
            [0, 16],
            ';margin:',
            [0, 16],
            ' auto 0;padding:',
            [0, 24],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'b7- .',
            [1],
            'cq2:first-child{margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'b7- .',
            [1],
            'cq2 .',
            [1],
            'kx{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 36],
            '}\n.',
            [1],
            'b7- .',
            [1],
            'cq2 .',
            [1],
            'kx:not(:first-child){margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'b7- .',
            [1],
            'cq2 .',
            [1],
            'kx .',
            [1],
            'dl{color:rgba(0,0,0,.8)}\n.',
            [1],
            'b7- .',
            [1],
            'cq2 .',
            [1],
            'kx .',
            [1],
            'f51{color:#fa5151}\n.',
            [1],
            'b7- .',
            [1],
            'cq2 .',
            [1],
            'kx .',
            [1],
            'hjz{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'b7- .',
            [1],
            'cq2 .',
            [1],
            'kx .',
            [1],
            'cxj{color:#ff9e1f}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/authBusinessLicenseList/a/a.wxss'
        }
    );
    __wxAppCode__['packageCenter/pages/authBusinessLicenseList/authBusinessLicenseList.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'cxc .',
            [1],
            'gr{background:#fff9e4;color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';padding:',
            [0, 18],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'cxc .',
            [1],
            'ux{background:#fff;border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'cxc .',
            [1],
            'ux .',
            [1],
            'tab-wrap{align-items:center;display:flex;padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'cxc .',
            [1],
            'ux .',
            [1],
            'cxd{flex-shrink:0;height:',
            [0, 32],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'cxc .',
            [1],
            'ux .',
            [1],
            'tab-item{align-items:center;color:#58595b;display:flex;flex-shrink:0;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            ';line-height:1;margin-left:',
            [0, 48],
            ';position:relative}\n.',
            [1],
            'cxc .',
            [1],
            'ux .',
            [1],
            'tab-item:first-child{margin-left:0}\n.',
            [1],
            'cxc .',
            [1],
            'ux .',
            [1],
            'tab-item.',
            [1],
            'a0l{color:var(--theme-color-green,#07c160);font-weight:700}\n.',
            [1],
            'cxc .',
            [1],
            'ux .',
            [1],
            'tab-item.',
            [1],
            'a0l::after{background:var(--theme-color-green,#07c160);bottom:0;content:"";height:',
            [0, 4],
            ';left:0;position:absolute;width:100%}\n.',
            [1],
            'cxe{background:#fff;margin-bottom:',
            [0, 16],
            ';width:100%}\n.',
            [1],
            'cxe .',
            [1],
            'bww{border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'cxe .',
            [1],
            'bww .',
            [1],
            'cxf{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'cxe .',
            [1],
            'bww .',
            [1],
            'cxg{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 28],
            ';line-height:1;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'cxe .',
            [1],
            'bww .',
            [1],
            'cxg .',
            [1],
            'cxh{flex-shrink:0}\n.',
            [1],
            'cxe .',
            [1],
            'bww .',
            [1],
            'cxg .',
            [1],
            'cxi{color:rgba(0,0,0,.8)}\n.',
            [1],
            'cxe .',
            [1],
            'bww .',
            [1],
            'cxg .',
            [1],
            'aka{align-items:center;background:rgba(250,81,81,.12);border-radius:',
            [0, 4],
            ';color:#fa5151;display:flex;font-size:',
            [0, 24],
            ';font-weight:700;height:',
            [0, 32],
            ';line-height:1;margin-left:',
            [0, 8],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'cxe .',
            [1],
            'bww .',
            [1],
            'cxg .',
            [1],
            'cxj{color:#fa9d3b}\n.',
            [1],
            'cxe .',
            [1],
            'bww .',
            [1],
            'cxg .',
            [1],
            'cxk{color:#fa5151}\n.',
            [1],
            'cxe .',
            [1],
            'bww .',
            [1],
            'cxg .',
            [1],
            'cxl{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'cxe .',
            [1],
            'cxm{height:',
            [0, 108],
            ';justify-content:flex-end;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'cxe .',
            [1],
            'cxm,.',
            [1],
            'cxe .',
            [1],
            'cxm .',
            [1],
            'by1{align-items:center;display:flex}\n.',
            [1],
            'cxe .',
            [1],
            'cxm .',
            [1],
            'by1{border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 8],
            ';color:#151516;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;line-height:1;margin-left:',
            [0, 16],
            ';width:',
            [0, 144],
            '}\n.',
            [1],
            'cxe .',
            [1],
            'cxm .',
            [1],
            'by1.',
            [1],
            'cxn{background:var(--theme-color-green,#07c160);border:none;color:#fff}\n.',
            [1],
            'cxe .',
            [1],
            'cxm .',
            [1],
            'by1.',
            [1],
            'cxo{border:1px solid rgba(0,0,0,.16);color:rgba(0,0,0,.16)}\n.',
            [1],
            'aya{background:#fff;bottom:0;left:0;position:fixed;width:100%;z-index:99}\n.',
            [1],
            'aya .',
            [1],
            'awb{justify-content:space-between;padding:',
            [0, 24],
            '}\n.',
            [1],
            'aya .',
            [1],
            'awb,.',
            [1],
            'aya .',
            [1],
            'awb .',
            [1],
            'cxp{align-items:center;display:flex}\n.',
            [1],
            'aya .',
            [1],
            'awb .',
            [1],
            'cxp{color:#9c9c9c;flex-direction:column;font-size:',
            [0, 22],
            ';line-height:1;width:',
            [0, 140],
            '}\n.',
            [1],
            'aya .',
            [1],
            'awb .',
            [1],
            'cxp .',
            [1],
            'cq9{height:',
            [0, 48],
            ';margin-bottom:',
            [0, 8],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'aya .',
            [1],
            'awb .',
            [1],
            'a1a{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:1;width:',
            [0, 538],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/authBusinessLicenseList/authBusinessLicenseList.wxss:1:1)',
        {
            path: './packageCenter/pages/authBusinessLicenseList/authBusinessLicenseList.wxss'
        }
    );
}
