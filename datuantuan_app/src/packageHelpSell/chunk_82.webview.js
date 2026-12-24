$gwx19_XC_81 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_81 || [];
        function gz$gwx19_XC_81_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_81_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_81_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_81_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'Ib']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isSearchStatus']],
                    [1, '搜索团长'],
                    [1, '团长设置']
                ]);
                Z([[7], [3, 'isSearchStatus']]);
                Z([3, 'byr']);
                Z([3, 'handleSearch']);
                Z([3, 'bys']);
                Z([1, false]);
                Z([3, '搜索团长昵称添加星标/隐藏']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'b91']);
                Z([3, 'rr']);
                Z([3, '添加星标团长/隐藏团长']);
                Z([3, 'e1u']);
                Z([3, 'wx/c426']);
                Z([3, 'dij']);
                Z(z[7]);
                Z([3, 'b9t']);
                Z([3, '搜索符合标准可推荐的团长来添加星标或隐藏']);
                Z(z[18]);
                Z([3, '添加/取消星标、隐藏/展示团长后，操作将在']);
                Z([3, '次日生效']);
                Z([3, 'handleFocus']);
                Z([3, 'ar7']);
                Z([3, 'wx/d6cf']);
                Z([3, 'epk']);
                Z(z[7]);
                Z([3, '搜索团长昵称添加星标/隐藏 ']);
                Z([3, 'e1v']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isSearchStatus']]
                ]);
                Z([3, 'ewv']);
                Z([3, 'do0']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx']]);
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
                            [[7], [3, 'tabKey']],
                            [[6], [[7], [3, 'item']], [3, 'key']]
                        ],
                        [1, 'a0l'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'key']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([3, 'gr']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'tabKey']],
                            [[6], [[7], [3, 'SET_STATUS']], [3, 'MARK']]
                        ],
                        [1, '星标团长默认展示在可推荐供货团长中，最多添加100个星标'],
                        [1, '团长隐藏后将不展示在可推荐供货团长中，且星标团长隐藏后自动取消星标']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'listData']], [3, 'length']],
                        [[7], [3, 'hasMore']]
                    ],
                    [[7], [3, 'showData']]
                ]);
                Z([3, 'KE']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'listData']]);
                Z(z[36]);
                Z([3, 'a30']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'btm']);
                Z([3, 'ahj']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickName']]]);
                Z([[6], [[7], [3, 'item']], [3, 'nextEffect']]);
                Z([3, 'abm']);
                Z(z[22]);
                Z([3, 'dl1']);
                Z([[6], [[7], [3, 'item']], [3, 'recCommissionRate']]);
                Z([3, 'wx/5aa9']);
                Z([3, 'gp']);
                Z(z[7]);
                Z([3, 'bbm']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'recCommissionRate']], [3, '%']]);
                Z([3, 'wx/78d5']);
                Z(z[64]);
                Z(z[7]);
                Z(z[66]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'totalCommission']],
                        [1, 0]
                    ],
                    [3, '元']
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'orderCnt']]);
                Z([3, 'wx/4c1b']);
                Z(z[64]);
                Z(z[7]);
                Z(z[66]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'orderCnt']], [3, '次']]);
                Z([
                    [2, '||'],
                    [
                        [2, '&&'],
                        [[7], [3, 'isSearchStatus']],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'item']], [3, 'isHide']]
                        ]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'tabKey']],
                        [[6], [[7], [3, 'SET_STATUS']], [3, 'MARK']]
                    ]
                ]);
                Z([3, 'KF']);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'item']], [3, 'isMarkStar']],
                    [1, 'wx/bc43'],
                    [1, 'wx/9c0a']
                ]);
                Z([3, 'b0t ety']);
                Z(z[7]);
                Z([
                    [2, '||'],
                    [[7], [3, 'isSearchStatus']],
                    [
                        [2, '==='],
                        [[7], [3, 'tabKey']],
                        [[6], [[7], [3, 'SET_STATUS']], [3, 'HIDE']]
                    ]
                ]);
                Z(z[80]);
                Z(z[81]);
                Z([3, 'hide']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'item']], [3, 'isHide']],
                    [1, 'wx/98b7'],
                    [1, 'wx/f11e']
                ]);
                Z([3, 'b0t']);
                Z(z[7]);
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
                Z(z[10]);
                Z([3, 'tt']);
                Z([3, '暂无满足条件的可推荐供货团长']);
                Z([3, 'search']);
                Z(z[30]);
                Z([3, 'tt e1w']);
                Z([3, '暂无团长']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_81_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_81_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_81 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_81 = true;
        var x = ['./packageHelpSell/pages/setStarMark/setStarMark.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_81_1();
            var cQWF = _n('r');
            _rz(z, cQWF, 'style', 0, e, s, gg);
            var aTWF = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(cQWF, aTWF);
            var oRWF = _v();
            _(cQWF, oRWF);
            if (_oz(z, 3, e, s, gg)) {
                oRWF.wxVkey = 1;
                var tUWF = _n('v');
                _rz(z, tUWF, 'class', 4, e, s, gg);
                var eVWF = _mz(
                    z,
                    'eg',
                    ['focus', -1, 'bind:onSearch', 5, 'exClsSearchClass', 1, 'onBlurSearch', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(tUWF, eVWF);
                _(oRWF, tUWF);
            } else {
                oRWF.wxVkey = 2;
                var bWWF = _n('v');
                _rz(z, bWWF, 'class', 11, e, s, gg);
                var oXWF = _n('v');
                _rz(z, oXWF, 'class', 12, e, s, gg);
                var xYWF = _oz(z, 13, e, s, gg);
                _(oXWF, xYWF);
                _(bWWF, oXWF);
                var oZWF = _n('v');
                _rz(z, oZWF, 'class', 14, e, s, gg);
                var f1WF = _mz(z, 'a', ['src', 15, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(oZWF, f1WF);
                var c2WF = _n('v');
                var h3WF = _n('v');
                _rz(z, h3WF, 'class', 18, e, s, gg);
                var o4WF = _oz(z, 19, e, s, gg);
                _(h3WF, o4WF);
                _(c2WF, h3WF);
                var c5WF = _n('v');
                _rz(z, c5WF, 'class', 20, e, s, gg);
                var o6WF = _oz(z, 21, e, s, gg);
                _(c5WF, o6WF);
                var l7WF = _n('text');
                var a8WF = _oz(z, 22, e, s, gg);
                _(l7WF, a8WF);
                _(c5WF, l7WF);
                _(c2WF, c5WF);
                _(oZWF, c2WF);
                _(bWWF, oZWF);
                var t9WF = _mz(z, 'v', ['bindtap', 23, 'class', 1], [], e, s, gg);
                var e0WF = _mz(z, 'a', ['src', 25, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(t9WF, e0WF);
                var bAXF = _oz(z, 28, e, s, gg);
                _(t9WF, bAXF);
                _(bWWF, t9WF);
                _(oRWF, bWWF);
            }
            var oBXF = _n('v');
            _rz(z, oBXF, 'class', 29, e, s, gg);
            var xCXF = _v();
            _(oBXF, xCXF);
            if (_oz(z, 30, e, s, gg)) {
                xCXF.wxVkey = 1;
                var fEXF = _n('v');
                _rz(z, fEXF, 'class', 31, e, s, gg);
                _(xCXF, fEXF);
                var cFXF = _mz(z, 'v', ['class', 32, 'style', 1], [], e, s, gg);
                var hGXF = _n('v');
                _rz(z, hGXF, 'class', 34, e, s, gg);
                var oHXF = _v();
                _(hGXF, oHXF);
                var cIXF = function (lKXF, oJXF, aLXF, gg) {
                    var eNXF = _mz(z, 'v', ['bindtap', 37, 'class', 1, 'data-key', 2], [], lKXF, oJXF, gg);
                    var bOXF = _oz(z, 40, lKXF, oJXF, gg);
                    _(eNXF, bOXF);
                    _(aLXF, eNXF);
                    return aLXF;
                };
                oHXF.wxXCkey = 2;
                _2z(z, 35, cIXF, e, s, gg, oHXF, 'item', 'index', 'index');
                _(cFXF, hGXF);
                var oPXF = _n('v');
                _rz(z, oPXF, 'class', 41, e, s, gg);
                var xQXF = _oz(z, 42, e, s, gg);
                _(oPXF, xQXF);
                _(cFXF, oPXF);
                _(xCXF, cFXF);
            }
            var oDXF = _v();
            _(oBXF, oDXF);
            if (_oz(z, 43, e, s, gg)) {
                oDXF.wxVkey = 1;
                var oRXF = _mz(z, 's', ['bind:loadMore', 44, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var fSXF = _v();
                _(oRXF, fSXF);
                var cTXF = function (oVXF, hUXF, cWXF, gg) {
                    var lYXF = _n('v');
                    _rz(z, lYXF, 'class', 51, oVXF, hUXF, gg);
                    var e2XF = _mz(z, 'j', ['externalClass', 52, 'src', 1], [], oVXF, hUXF, gg);
                    _(lYXF, e2XF);
                    var b3XF = _n('v');
                    _rz(z, b3XF, 'class', 54, oVXF, hUXF, gg);
                    var o4XF = _n('v');
                    _rz(z, o4XF, 'class', 55, oVXF, hUXF, gg);
                    var o6XF = _n('v');
                    _rz(z, o6XF, 'class', 56, oVXF, hUXF, gg);
                    var f7XF = _oz(z, 57, oVXF, hUXF, gg);
                    _(o6XF, f7XF);
                    _(o4XF, o6XF);
                    var x5XF = _v();
                    _(o4XF, x5XF);
                    if (_oz(z, 58, oVXF, hUXF, gg)) {
                        x5XF.wxVkey = 1;
                        var c8XF = _n('v');
                        _rz(z, c8XF, 'class', 59, oVXF, hUXF, gg);
                        var h9XF = _oz(z, 60, oVXF, hUXF, gg);
                        _(c8XF, h9XF);
                        _(x5XF, c8XF);
                    }
                    x5XF.wxXCkey = 1;
                    _(b3XF, o4XF);
                    var o0XF = _n('v');
                    _rz(z, o0XF, 'class', 61, oVXF, hUXF, gg);
                    var cAYF = _v();
                    _(o0XF, cAYF);
                    if (_oz(z, 62, oVXF, hUXF, gg)) {
                        cAYF.wxVkey = 1;
                        var lCYF = _mz(z, 'a', ['src', 63, 'vClass', 1, 'webp', 2], [], oVXF, hUXF, gg);
                        _(cAYF, lCYF);
                        var aDYF = _n('v');
                        _rz(z, aDYF, 'class', 66, oVXF, hUXF, gg);
                        var tEYF = _oz(z, 67, oVXF, hUXF, gg);
                        _(aDYF, tEYF);
                        _(cAYF, aDYF);
                    }
                    var eFYF = _mz(z, 'a', ['src', 68, 'vClass', 1, 'webp', 2], [], oVXF, hUXF, gg);
                    _(o0XF, eFYF);
                    var bGYF = _n('v');
                    _rz(z, bGYF, 'class', 71, oVXF, hUXF, gg);
                    var oHYF = _oz(z, 72, oVXF, hUXF, gg);
                    _(bGYF, oHYF);
                    _(o0XF, bGYF);
                    var oBYF = _v();
                    _(o0XF, oBYF);
                    if (_oz(z, 73, oVXF, hUXF, gg)) {
                        oBYF.wxVkey = 1;
                        var xIYF = _mz(z, 'a', ['src', 74, 'vClass', 1, 'webp', 2], [], oVXF, hUXF, gg);
                        _(oBYF, xIYF);
                        var oJYF = _n('v');
                        _rz(z, oJYF, 'class', 77, oVXF, hUXF, gg);
                        var fKYF = _oz(z, 78, oVXF, hUXF, gg);
                        _(oJYF, fKYF);
                        _(oBYF, oJYF);
                    }
                    cAYF.wxXCkey = 1;
                    cAYF.wxXCkey = 3;
                    oBYF.wxXCkey = 1;
                    oBYF.wxXCkey = 3;
                    _(b3XF, o0XF);
                    _(lYXF, b3XF);
                    var aZXF = _v();
                    _(lYXF, aZXF);
                    if (_oz(z, 79, oVXF, hUXF, gg)) {
                        aZXF.wxVkey = 1;
                        var cLYF = _mz(z, 'a', ['catchtap', 80, 'data-index', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], oVXF, hUXF, gg);
                        _(aZXF, cLYF);
                    }
                    var t1XF = _v();
                    _(lYXF, t1XF);
                    if (_oz(z, 85, oVXF, hUXF, gg)) {
                        t1XF.wxVkey = 1;
                        var hMYF = _mz(z, 'a', ['catchtap', 86, 'data-index', 1, 'data-set-hide', 2, 'src', 3, 'vClass', 4, 'webp', 5], [], oVXF, hUXF, gg);
                        _(t1XF, hMYF);
                    }
                    aZXF.wxXCkey = 1;
                    aZXF.wxXCkey = 3;
                    t1XF.wxXCkey = 1;
                    t1XF.wxXCkey = 3;
                    _(cWXF, lYXF);
                    return cWXF;
                };
                fSXF.wxXCkey = 4;
                _2z(z, 49, cTXF, e, s, gg, fSXF, 'item', 'index', 'index');
                _(oDXF, oRXF);
                var oNYF = _n('t');
                _(oDXF, oNYF);
            }
            xCXF.wxXCkey = 1;
            oDXF.wxXCkey = 1;
            oDXF.wxXCkey = 3;
            _(cQWF, oBXF);
            var lSWF = _v();
            _(cQWF, lSWF);
            if (_oz(z, 92, e, s, gg)) {
                lSWF.wxVkey = 1;
                var cOYF = _v();
                _(lSWF, cOYF);
                if (_oz(z, 93, e, s, gg)) {
                    cOYF.wxVkey = 1;
                    var oPYF = _n('v');
                    _rz(z, oPYF, 'class', 94, e, s, gg);
                    var lQYF = _mz(z, 'bw', ['hintText', 95, 'type', 1], [], e, s, gg);
                    _(oPYF, lQYF);
                    _(cOYF, oPYF);
                } else if (_oz(z, 97, e, s, gg)) {
                    cOYF.wxVkey = 2;
                    var aRYF = _n('v');
                    _rz(z, aRYF, 'class', 98, e, s, gg);
                    var tSYF = _n('bw');
                    _rz(z, tSYF, 'hintText', 99, e, s, gg);
                    _(aRYF, tSYF);
                    _(cOYF, aRYF);
                }
                cOYF.wxXCkey = 1;
                cOYF.wxXCkey = 3;
                cOYF.wxXCkey = 3;
            }
            oRWF.wxXCkey = 1;
            oRWF.wxXCkey = 3;
            oRWF.wxXCkey = 3;
            lSWF.wxXCkey = 1;
            lSWF.wxXCkey = 3;
            _(r, cQWF);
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
                g = '$gwx19_XC_81';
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
    $gwx19_XC_81();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/setStarMark/setStarMark.wxml'] = [$gwx19_XC_81, './packageHelpSell/pages/setStarMark/setStarMark.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/setStarMark/setStarMark.wxml'] = $gwx19_XC_81('./packageHelpSell/pages/setStarMark/setStarMark.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/setStarMark/setStarMark.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\nbody{background:#fff}\n.',
            [1],
            'byr{border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'byr .',
            [1],
            'bys{padding:',
            [0, 16],
            ' ',
            [0, 24],
            '!important}\n.',
            [1],
            'b91{background:#fff;padding:',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'b91 .',
            [1],
            'rr{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1;margin-bottom:',
            [0, 20],
            '}\n.',
            [1],
            'b91 .',
            [1],
            'e1u{align-items:center;display:flex}\n.',
            [1],
            'b91 .',
            [1],
            'e1u .',
            [1],
            'dij{height:',
            [0, 84],
            ';margin-right:',
            [0, 12],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'b91 .',
            [1],
            'e1u .',
            [1],
            'b9t{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'b91 .',
            [1],
            'e1u .',
            [1],
            'b9t:first-child{margin-bottom:',
            [0, 26],
            '}\n.',
            [1],
            'b91 .',
            [1],
            'e1u .',
            [1],
            'b9t wx-text{color:#ff6722}\n.',
            [1],
            'b91 .',
            [1],
            'ar7{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 16],
            ';color:#9c9c9c;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 80],
            ';justify-content:center;margin-top:',
            [0, 24],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'b91 .',
            [1],
            'ar7 .',
            [1],
            'epk{height:',
            [0, 48],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'e1v .',
            [1],
            'ewv{background:#f5f5f5;height:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'e1v .',
            [1],
            'do0{position:-webkit-sticky;position:sticky;z-index:11}\n.',
            [1],
            'e1v .',
            [1],
            'tab-wrap{align-items:center;background:#fff;display:flex;justify-content:space-between;padding:0 ',
            [0, 106],
            ' 0 ',
            [0, 76],
            '}\n.',
            [1],
            'e1v .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            '}\n.',
            [1],
            'e1v .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'a0l{color:var(--theme-color-green,#07c160);font-weight:700;position:relative}\n.',
            [1],
            'e1v .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item.',
            [1],
            'a0l::after{background:var(--theme-color-green,#07c160);bottom:0;content:"";height:',
            [0, 4],
            ';left:0;position:absolute;width:100%}\n.',
            [1],
            'e1v .',
            [1],
            'gr{background:#fff9e4;color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';padding:',
            [0, 18],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'e1v .',
            [1],
            'a30{align-items:center;background:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 32],
            '}\n.',
            [1],
            'e1v .',
            [1],
            'a30 .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 76],
            ';width:',
            [0, 76],
            '}\n.',
            [1],
            'e1v .',
            [1],
            'a30 .',
            [1],
            'btm{flex-grow:1;margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'e1v .',
            [1],
            'a30 .',
            [1],
            'btm .',
            [1],
            'ahj,.',
            [1],
            'e1v .',
            [1],
            'a30 .',
            [1],
            'btm .',
            [1],
            'dl1{align-items:center;display:flex}\n.',
            [1],
            'e1v .',
            [1],
            'a30 .',
            [1],
            'btm .',
            [1],
            'dl1{margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'e1v .',
            [1],
            'a30 .',
            [1],
            'btm .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 40],
            ';max-width:',
            [0, 320],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'e1v .',
            [1],
            'a30 .',
            [1],
            'btm .',
            [1],
            'abm{align-items:center;border:',
            [0, 2],
            ' solid rgba(0,0,0,.24);border-radius:',
            [0, 4],
            ';color:#58595b;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 32],
            ';margin-left:',
            [0, 8],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'e1v .',
            [1],
            'a30 .',
            [1],
            'btm .',
            [1],
            'gp{height:',
            [0, 28],
            ';margin-left:',
            [0, 24],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'e1v .',
            [1],
            'a30 .',
            [1],
            'btm .',
            [1],
            'gp:first-child{margin-left:0}\n.',
            [1],
            'e1v .',
            [1],
            'a30 .',
            [1],
            'btm .',
            [1],
            'bbm{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;margin-left:',
            [0, 6],
            '}\n.',
            [1],
            'e1v .',
            [1],
            'a30 .',
            [1],
            'b0t{height:',
            [0, 44],
            ';margin-left:',
            [0, 40],
            ';width:',
            [0, 44],
            '}\n.',
            [1],
            'e1v .',
            [1],
            'a30 .',
            [1],
            'b0t.',
            [1],
            'ety{margin-left:0}\n.',
            [1],
            'e1w{background:#fff}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/setStarMark/setStarMark.wxss:1:591)',
        {
            path: './packageHelpSell/pages/setStarMark/setStarMark.wxss'
        }
    );
}
