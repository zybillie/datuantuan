$gwx7_XC_111 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_111 || [];
        function gz$gwx7_XC_111_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_111_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_111_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_111_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'bsh']);
                Z([[7], [3, 'item']]);
                Z([3, 'es']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'userNo']],
                    [[7], [3, 'curUserNo']]
                ]);
                Z([3, 'geh d7o']);
                Z([3, '团长']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'isAdmin']],
                    [[7], [3, 'isSetAdmin']]
                ]);
                Z([3, 'geh d7p']);
                Z([3, '管理员']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'isHelpSell']],
                    [
                        [2, '!'],
                        [[7], [3, 'isSetAdmin']]
                    ]
                ]);
                Z(z[8]);
                Z([3, '帮卖团长']);
                Z([[6], [[7], [3, 'item']], [3, 'isBlacklist']]);
                Z([3, 'geh cuh']);
                Z([3, 'gei']);
                Z([3, 'n8']);
                Z([3, 'gek']);
                Z([3, 'gel']);
                Z([3, 'gem']);
                Z([3, 'et']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([[6], [[7], [3, 'item']], [3, 'recentVisitStr']]);
                Z([3, 'gep']);
                Z(z[22]);
                Z([3, 'geq']);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'recentVisitStr']], [3, '前查看 ']]);
                Z([3, 'ger']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'recentVisitActivityName']],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'item']], [3, 'userNo']],
                        [[7], [3, 'curUserNo']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'isBlacklist']]
                    ]
                ]);
                Z([3, 'handleItemClick']);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [
                            [2, '&&'],
                            [[7], [3, 'isSetAdmin']],
                            [[6], [[7], [3, 'item']], [3, 'isAdmin']]
                        ],
                        [
                            [2, '&&'],
                            [
                                [2, '!'],
                                [[7], [3, 'isSetAdmin']]
                            ],
                            [[6], [[7], [3, 'item']], [3, 'isHelpSell']]
                        ]
                    ],
                    [1, 'h78'],
                    [1, 'fn']
                ]);
                Z(z[1]);
                Z([
                    a,
                    z[26][1],
                    [
                        [2, '?:'],
                        [[7], [3, 'isSetAdmin']],
                        [
                            [2, '?:'],
                            [[6], [[7], [3, 'item']], [3, 'isAdmin']],
                            [1, '取消管理员'],
                            [1, '设置管理员']
                        ],
                        [
                            [2, '?:'],
                            [[6], [[7], [3, 'item']], [3, 'isHelpSell']],
                            [1, '取消帮卖团长'],
                            [1, '设置帮卖团长']
                        ]
                    ],
                    z[26][1]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_111_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_111_1;
        }
        function gz$gwx7_XC_111_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_111_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_111_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_111_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isSetAdminPage']],
                    [1, '管理员设置'],
                    [1, '帮卖团长设置']
                ]);
                Z([3, 'fqe']);
                Z([a, [3, 'top: '], [[7], [3, 'navBarHeight']], [3, 'px']]);
                Z([[7], [3, 'isSetAdminPage']]);
                Z([3, 'nj']);
                Z([3, 'azl']);
                Z([3, '什么是管理员：']);
                Z([3, 'cz_']);
                Z([3, '管理员可以切换为团长身份，替团长完成开团/发货/核销/售后操作(不可提现)，请谨慎设置。']);
                Z(z[5]);
                Z(z[6]);
                Z([3, '什么是帮卖团长：']);
                Z(z[8]);
                Z([3, '如果团长在开团设置【允许帮卖】，则帮卖团长可发起帮卖团，帮真正的团长卖货，赚取佣金']);
                Z([3, 'gu_']);
                Z([3, 'f8l']);
                Z([3, 'trySearch']);
                Z([3, 'onSearchTextChange']);
                Z([3, 'ar4']);
                Z([3, 'search']);
                Z([3, '搜索微信昵称/备注']);
                Z([3, 'gu-']);
                Z(z[20]);
                Z([[7], [3, 'searchInputText']]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[7], [3, 'searchInputText']]
                    ]
                ]);
                Z([3, 'clearSearch']);
                Z([3, 'u6']);
                Z([3, '取消']);
                Z([3, 'b6p']);
                Z([3, 'gn8']);
                Z([[6], [[7], [3, 'followerList']], [3, 'length']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'followerList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 200]);
                Z([3, 'bsf']);
                Z([[7], [3, 'followerList']]);
                Z([3, 'index']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([3, 'h9']);
                Z([3, 'handleItemClick']);
                Z([[7], [3, 'curUserNo']]);
                Z([[7], [3, 'index']]);
                Z(z[4]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'gn_']);
                Z([3, 'm4']);
                Z([3, 'dl']);
                Z([3, '暂无搜索结果']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_111_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_111_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_111 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_111 = true;
        var x = ['./packageToB/pages/setAdmin/a/a.wxml', './packageToB/pages/setAdmin/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_111_1();
            var eVMI = _mz(z, 'v', ['class', 0, 'data-item', 1], [], e, s, gg);
            var bWMI = _n('v');
            _rz(z, bWMI, 'class', 2, e, s, gg);
            var xYMI = _n('g');
            _rz(z, xYMI, 'src', 3, e, s, gg);
            _(bWMI, xYMI);
            var oXMI = _v();
            _(bWMI, oXMI);
            if (_oz(z, 4, e, s, gg)) {
                oXMI.wxVkey = 1;
                var oZMI = _n('v');
                _rz(z, oZMI, 'class', 5, e, s, gg);
                var f1MI = _oz(z, 6, e, s, gg);
                _(oZMI, f1MI);
                _(oXMI, oZMI);
            } else if (_oz(z, 7, e, s, gg)) {
                oXMI.wxVkey = 2;
                var c2MI = _n('v');
                _rz(z, c2MI, 'class', 8, e, s, gg);
                var h3MI = _oz(z, 9, e, s, gg);
                _(c2MI, h3MI);
                _(oXMI, c2MI);
            } else if (_oz(z, 10, e, s, gg)) {
                oXMI.wxVkey = 3;
                var o4MI = _n('v');
                _rz(z, o4MI, 'class', 11, e, s, gg);
                var c5MI = _oz(z, 12, e, s, gg);
                _(o4MI, c5MI);
                _(oXMI, o4MI);
            } else if (_oz(z, 13, e, s, gg)) {
                oXMI.wxVkey = 4;
                var o6MI = _n('v');
                _rz(z, o6MI, 'class', 14, e, s, gg);
                var l7MI = _n('v');
                _rz(z, l7MI, 'class', 15, e, s, gg);
                _(o6MI, l7MI);
                _(oXMI, o6MI);
            }
            oXMI.wxXCkey = 1;
            _(eVMI, bWMI);
            var a8MI = _n('v');
            _rz(z, a8MI, 'class', 16, e, s, gg);
            var e0MI = _n('v');
            _rz(z, e0MI, 'class', 17, e, s, gg);
            var oBNI = _n('v');
            _rz(z, oBNI, 'class', 18, e, s, gg);
            var xCNI = _n('v');
            _rz(z, xCNI, 'class', 19, e, s, gg);
            var oDNI = _n('v');
            _rz(z, oDNI, 'class', 20, e, s, gg);
            var fENI = _n('text');
            var cFNI = _oz(z, 21, e, s, gg);
            _(fENI, cFNI);
            _(oDNI, fENI);
            _(xCNI, oDNI);
            _(oBNI, xCNI);
            _(e0MI, oBNI);
            var bANI = _v();
            _(e0MI, bANI);
            if (_oz(z, 22, e, s, gg)) {
                bANI.wxVkey = 1;
                var hGNI = _n('v');
                _rz(z, hGNI, 'class', 23, e, s, gg);
                var oHNI = _v();
                _(hGNI, oHNI);
                if (_oz(z, 24, e, s, gg)) {
                    oHNI.wxVkey = 1;
                    var cINI = _n('v');
                    _rz(z, cINI, 'class', 25, e, s, gg);
                    var oJNI = _oz(z, 26, e, s, gg);
                    _(cINI, oJNI);
                    _(oHNI, cINI);
                }
                var lKNI = _n('v');
                _rz(z, lKNI, 'class', 27, e, s, gg);
                var aLNI = _oz(z, 28, e, s, gg);
                _(lKNI, aLNI);
                _(hGNI, lKNI);
                oHNI.wxXCkey = 1;
                _(bANI, hGNI);
            }
            bANI.wxXCkey = 1;
            _(a8MI, e0MI);
            var t9MI = _v();
            _(a8MI, t9MI);
            if (_oz(z, 29, e, s, gg)) {
                t9MI.wxVkey = 1;
                var tMNI = _mz(z, 'v', ['bindtap', 30, 'class', 1, 'data-item', 2], [], e, s, gg);
                var eNNI = _oz(z, 33, e, s, gg);
                _(tMNI, eNNI);
                _(t9MI, tMNI);
            }
            t9MI.wxXCkey = 1;
            _(eVMI, a8MI);
            _(r, eVMI);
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
            var z = gz$gwx7_XC_111_2();
            var oPNI = _n('r');
            _rz(z, oPNI, 'style', 0, e, s, gg);
            var xQNI = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oPNI, xQNI);
            var oRNI = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var fSNI = _v();
            _(oRNI, fSNI);
            if (_oz(z, 4, e, s, gg)) {
                fSNI.wxVkey = 1;
                var cTNI = _n('v');
                _rz(z, cTNI, 'class', 5, e, s, gg);
                var hUNI = _n('v');
                _rz(z, hUNI, 'class', 6, e, s, gg);
                var oVNI = _oz(z, 7, e, s, gg);
                _(hUNI, oVNI);
                _(cTNI, hUNI);
                var cWNI = _n('v');
                _rz(z, cWNI, 'class', 8, e, s, gg);
                var oXNI = _oz(z, 9, e, s, gg);
                _(cWNI, oXNI);
                _(cTNI, cWNI);
                _(fSNI, cTNI);
            } else {
                fSNI.wxVkey = 2;
                var lYNI = _n('v');
                _rz(z, lYNI, 'class', 10, e, s, gg);
                var aZNI = _n('v');
                _rz(z, aZNI, 'class', 11, e, s, gg);
                var t1NI = _oz(z, 12, e, s, gg);
                _(aZNI, t1NI);
                _(lYNI, aZNI);
                var e2NI = _n('v');
                _rz(z, e2NI, 'class', 13, e, s, gg);
                var b3NI = _oz(z, 14, e, s, gg);
                _(e2NI, b3NI);
                _(lYNI, e2NI);
                _(fSNI, lYNI);
            }
            var o4NI = _n('v');
            _rz(z, o4NI, 'class', 15, e, s, gg);
            _(oRNI, o4NI);
            var x5NI = _n('v');
            _rz(z, x5NI, 'class', 16, e, s, gg);
            var f7NI = _mz(
                z,
                'input',
                ['bindconfirm', 17, 'bindinput', 1, 'class', 2, 'confirmType', 3, 'placeholder', 4, 'placeholderClass', 5, 'type', 6, 'value', 7],
                [],
                e,
                s,
                gg
            );
            _(x5NI, f7NI);
            var o6NI = _v();
            _(x5NI, o6NI);
            if (_oz(z, 25, e, s, gg)) {
                o6NI.wxVkey = 1;
                var c8NI = _mz(z, 'v', ['bindtap', 26, 'class', 1], [], e, s, gg);
                var h9NI = _oz(z, 28, e, s, gg);
                _(c8NI, h9NI);
                _(o6NI, c8NI);
            }
            o6NI.wxXCkey = 1;
            _(oRNI, x5NI);
            fSNI.wxXCkey = 1;
            _(oPNI, oRNI);
            var o0NI = _n('v');
            _rz(z, o0NI, 'class', 29, e, s, gg);
            var cAOI = _n('v');
            _rz(z, cAOI, 'class', 30, e, s, gg);
            var oBOI = _v();
            _(cAOI, oBOI);
            if (_oz(z, 31, e, s, gg)) {
                oBOI.wxVkey = 1;
                var lCOI = _mz(z, 's', ['bind:loadMore', 32, 'hasMore', 1, 'noMoreText', 2, 'rootMargin', 3], [], e, s, gg);
                var aDOI = _n('v');
                _rz(z, aDOI, 'class', 36, e, s, gg);
                var tEOI = _v();
                _(aDOI, tEOI);
                var eFOI = function (oHOI, bGOI, xIOI, gg) {
                    var fKOI = _v();
                    _(xIOI, fKOI);
                    if (_oz(z, 39, oHOI, bGOI, gg)) {
                        fKOI.wxVkey = 1;
                        var cLOI = _n('v');
                        _rz(z, cLOI, 'class', 40, oHOI, bGOI, gg);
                        _(fKOI, cLOI);
                    }
                    var hMOI = _mz(z, 'mt', ['bind:handleItemClick', 41, 'curUserNo', 1, 'index', 2, 'isSetAdmin', 3, 'item', 4], [], oHOI, bGOI, gg);
                    _(xIOI, hMOI);
                    fKOI.wxXCkey = 1;
                    return xIOI;
                };
                tEOI.wxXCkey = 4;
                _2z(z, 37, eFOI, e, s, gg, tEOI, 'item', 'index', 'index');
                _(lCOI, aDOI);
                _(oBOI, lCOI);
            } else if (_oz(z, 46, e, s, gg)) {
                oBOI.wxVkey = 2;
                var oNOI = _n('v');
                _rz(z, oNOI, 'class', 47, e, s, gg);
                var cOOI = _n('v');
                _rz(z, cOOI, 'class', 48, e, s, gg);
                _(oNOI, cOOI);
                var oPOI = _n('v');
                _rz(z, oPOI, 'class', 49, e, s, gg);
                var lQOI = _oz(z, 50, e, s, gg);
                _(oPOI, lQOI);
                _(oNOI, oPOI);
                _(oBOI, oNOI);
            }
            oBOI.wxXCkey = 1;
            oBOI.wxXCkey = 3;
            _(o0NI, cAOI);
            _(oPNI, o0NI);
            var aROI = _n('an');
            _rz(z, aROI, 'id', 51, e, s, gg);
            _(oPNI, aROI);
            _(r, oPNI);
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
                g = '$gwx7_XC_111';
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
    $gwx7_XC_111();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/setAdmin/a/a.wxml'] = [$gwx7_XC_111, './packageToB/pages/setAdmin/a/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/setAdmin/a/a.wxml'] = $gwx7_XC_111('./packageToB/pages/setAdmin/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/setAdmin/index.wxml'] = [$gwx7_XC_111, './packageToB/pages/setAdmin/index.wxml'];
} else {
    __wxAppCode__['packageToB/pages/setAdmin/index.wxml'] = $gwx7_XC_111('./packageToB/pages/setAdmin/index.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/setAdmin/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bsh{background:#fff;box-sizing:border-box;display:flex;height:',
            [0, 158],
            ';justify-content:space-between;padding:',
            [0, 30],
            ' ',
            [0, 24],
            ' ',
            [0, 32],
            ';position:relative;width:100%}\n.',
            [1],
            'bsh:last-child:after{content:none}\n.',
            [1],
            'bsh:after{background-color:#f4f4f4;bottom:0;content:"";height:1px;left:50%;position:absolute;transform:translateX(-50%) scaleY(.5);width:',
            [0, 670],
            '}\n.',
            [1],
            'bsh .',
            [1],
            'es{border-radius:',
            [0, 8],
            ';height:',
            [0, 96],
            ';margin-right:',
            [0, 16],
            ';overflow:hidden;position:relative;width:',
            [0, 96],
            '}\n.',
            [1],
            'bsh .',
            [1],
            'es .',
            [1],
            'geh{align-items:center;background-color:rgba(0,0,0,.5);bottom:0;color:#fff;display:flex;font-size:',
            [0, 20],
            ';height:',
            [0, 28],
            ';justify-content:center;left:0;position:absolute;width:100%}\n.',
            [1],
            'bsh .',
            [1],
            'es .',
            [1],
            'geh.',
            [1],
            'd7o,.',
            [1],
            'bsh .',
            [1],
            'es .',
            [1],
            'geh.',
            [1],
            'd7p{background-color:#ff6722}\n.',
            [1],
            'bsh .',
            [1],
            'es .',
            [1],
            'geh.',
            [1],
            'cuh .',
            [1],
            'gei{border:',
            [0, 2],
            ' solid #fff;border-radius:50%;height:',
            [0, 20],
            ';overflow:hidden;position:relative;transform:rotateZ(45deg);width:',
            [0, 20],
            '}\n.',
            [1],
            'bsh .',
            [1],
            'es .',
            [1],
            'geh.',
            [1],
            'cuh .',
            [1],
            'gei::after{background-color:#fff;content:"";height:',
            [0, 2],
            ';left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.',
            [1],
            'bsh .',
            [1],
            'es > wx-image{display:block;height:100%;width:100%}\n.',
            [1],
            'bsh .',
            [1],
            'n8{align-items:center;display:flex;flex:1;flex-direction:row;justify-content:space-between}\n.',
            [1],
            'bsh .',
            [1],
            'n8 .',
            [1],
            'fn{border:1px solid var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'bsh .',
            [1],
            'n8 .',
            [1],
            'fn,.',
            [1],
            'bsh .',
            [1],
            'n8 .',
            [1],
            'h78{align-items:center;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;padding:',
            [0, 16],
            ' ',
            [0, 12],
            '}\n.',
            [1],
            'bsh .',
            [1],
            'n8 .',
            [1],
            'h78{border:1px solid #9c9c9c;border-radius:',
            [0, 8],
            ';color:#9c9c9c}\n.',
            [1],
            'bsh .',
            [1],
            'n8 .',
            [1],
            'gek{width:',
            [0, 380],
            '}\n.',
            [1],
            'bsh .',
            [1],
            'n8 .',
            [1],
            'gek .',
            [1],
            'gel{justify-content:space-between;margin-bottom:',
            [0, 4],
            ';width:100%}\n.',
            [1],
            'bsh .',
            [1],
            'n8 .',
            [1],
            'gek .',
            [1],
            'gel,.',
            [1],
            'bsh .',
            [1],
            'n8 .',
            [1],
            'gek .',
            [1],
            'gel .',
            [1],
            'gem{align-items:center;display:flex}\n.',
            [1],
            'bsh .',
            [1],
            'n8 .',
            [1],
            'gek .',
            [1],
            'gel .',
            [1],
            'et{color:#151516;font-size:',
            [0, 28],
            ';line-height:',
            [0, 48],
            ';max-width:',
            [0, 178],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'bsh .',
            [1],
            'n8 .',
            [1],
            'gek .',
            [1],
            'gep{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 44],
            ';line-height:',
            [0, 44],
            ';width:100%}\n.',
            [1],
            'bsh .',
            [1],
            'n8 .',
            [1],
            'gek .',
            [1],
            'gep .',
            [1],
            'geq{flex-shrink:0;margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'bsh .',
            [1],
            'n8 .',
            [1],
            'gek .',
            [1],
            'gep .',
            [1],
            'ger{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/setAdmin/a/a.wxss:1:1000)',
        {
            path: './packageToB/pages/setAdmin/a/a.wxss'
        }
    );
    __wxAppCode__['packageToB/pages/setAdmin/index.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'fqe{background-color:#fff;position:-webkit-sticky;position:sticky;top:0;z-index:1}\n.',
            [1],
            'fqe .',
            [1],
            'gu_{background:#f4f4f3;height:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'fqe .',
            [1],
            'nj{padding:',
            [0, 40],
            ' ',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'fqe .',
            [1],
            'nj .',
            [1],
            'azl{color:#000;font-size:',
            [0, 28],
            ';margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'fqe .',
            [1],
            'nj .',
            [1],
            'cz_{color:#58595b;font-size:',
            [0, 26],
            '}\n.',
            [1],
            'fqe .',
            [1],
            'f8l{align-items:center;background-color:#fff;display:flex;padding:',
            [0, 24],
            ' ',
            [0, 24],
            ' ',
            [0, 10],
            '}\n.',
            [1],
            'fqe .',
            [1],
            'f8l .',
            [1],
            'ar4{background-color:#f0f0f0;border-radius:',
            [0, 16],
            ';box-sizing:border-box;color:#151516;display:block;flex-grow:1;font-size:',
            [0, 32],
            ';height:',
            [0, 76],
            ';padding:0 ',
            [0, 34],
            ' 0 ',
            [0, 80],
            ';position:relative}\n.',
            [1],
            'fqe .',
            [1],
            'f8l .',
            [1],
            'ar4:after{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/658c.png.slim.png");background-size:contain;content:"";height:',
            [0, 30],
            ';left:',
            [0, 34],
            ';position:absolute;top:50%;transform:translateY(-50%);width:',
            [0, 30],
            '}\n.',
            [1],
            'fqe .',
            [1],
            'f8l .',
            [1],
            'gu-,.',
            [1],
            'fqe .',
            [1],
            'f8l .',
            [1],
            'u6{color:#9c9c9c;font-size:',
            [0, 32],
            '}\n.',
            [1],
            'fqe .',
            [1],
            'f8l .',
            [1],
            'u6{align-items:center;box-sizing:border-box;display:flex;height:',
            [0, 76],
            ';justify-content:center;margin-right:',
            [0, -24],
            ';width:',
            [0, 120],
            '}\n.',
            [1],
            'b6p{padding-bottom:calc(',
            [0, 40],
            ' + env(safe-area-inset-bottom))}\n.',
            [1],
            'b6p .',
            [1],
            'gn8 .',
            [1],
            'bsf{background-color:#fff;padding-bottom:',
            [0, 8],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'gn8 .',
            [1],
            'bsf .',
            [1],
            'h9{background:#f4f4f4;height:',
            [0, 2],
            ';margin-left:',
            [0, 32],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'gn8 .',
            [1],
            'gn_{padding-top:',
            [0, 156],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'gn8 .',
            [1],
            'gn_ .',
            [1],
            'm4{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/652b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;display:block;height:',
            [0, 160],
            ';margin:0 auto ',
            [0, 60],
            ';width:',
            [0, 160],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'gn8 .',
            [1],
            'gn_ .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 28],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './packageToB/pages/setAdmin/index.wxss'
        }
    );
}
