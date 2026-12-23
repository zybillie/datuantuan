$gwx14_XC_43 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_43 || [];
        function gz$gwx14_XC_43_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([a, [3, '共'], [[7], [3, 'followingCount']], [3, '个社群']]);
                Z([3, 'g5n']);
                Z([3, 'g5r']);
                Z([a, [3, 'top: '], [[7], [3, 'navBarHeight']], [3, 'px']]);
                Z([3, ' 订阅后，团长发布活动时将第一时间通知您 ']);
                Z([3, 'g5s']);
                Z([3, 'group-list-container']);
                Z([3, 't7']);
                Z([3, 'handleSearch']);
                Z([3, 'g5t']);
                Z([3, 'search-input']);
                Z([3, '输入社群名']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([[6], [[7], [3, 'groupList']], [3, 'length']]);
                Z([3, 'loadMoreGroup']);
                Z([3, 'f1a']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'groupList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 300]);
                Z([3, 'p6']);
                Z([[7], [3, 'groupList']]);
                Z([3, 'index']);
                Z([3, 'handleItemClick']);
                Z([
                    a,
                    [3, 'g3g '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isTop']],
                        [1, 'c51'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'item']]);
                Z([
                    a,
                    [3, 'a48 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isLiveShowNow']],
                        [1, 'g3h'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'isLiveShowNow']]);
                Z([3, 'position: absolute;']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'a49']);
                Z([3, 'g3i']);
                Z([3, 'g3j']);
                Z([3, 'amt']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'nickName']],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'isEnterpriseTagUser']]);
                Z([3, 'wx/297a']);
                Z([3, 'adj']);
                Z([[6], [[7], [3, 'item']], [3, 'vipTagBg']]);
                Z([3, 'heightFix']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [[6], [[7], [3, 'item']], [3, 'vipTagBg']]]]);
                Z([3, 'ado']);
                Z([3, 'g5u']);
                Z(z[28]);
                Z([
                    [2, '>='],
                    [[6], [[7], [3, 'item']], [3, 'followerCount']],
                    [1, 0]
                ]);
                Z([3, 'g3k']);
                Z([
                    a,
                    [3, ' 成员数'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'followerCountStr']],
                        [1, '']
                    ],
                    [3, ' ']
                ]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'item']], [3, 'self']]
                ]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'isSub']],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']],
                        [
                            [2, '==='],
                            [[7], [3, 'lockSubStatusVal']],
                            [[6], [[7], [3, 'SUBSCRIBE_STATUS']], [3, 'ACCEPT']]
                        ],
                        [1, true]
                    ]
                ]);
                Z([3, 'Z5']);
                Z([3, 'g5o g5p']);
                Z([[7], [3, 'index']]);
                Z([3, ' 已订阅 ']);
                Z(z[52]);
                Z([3, 'g5o']);
                Z(z[54]);
                Z([3, ' 订阅 ']);
                Z(z[50]);
                Z([3, 'Jo']);
                Z([3, 'g3l']);
                Z(z[54]);
                Z([3, 'g5q']);
                Z(z[64]);
                Z(z[64]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'groupList']], [3, 'length']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z([3, 'Z3']);
                Z([3, 'onChooseChange']);
                Z([[7], [3, 'operateList']]);
                Z([[7], [3, 'chooseMaskVisible']]);
                Z([3, '_wxModal']);
                Z([3, 'onSubscribeChange']);
                Z([3, 'follow']);
                Z([[6], [[7], [3, '$gray']], [3, 'locationSubscribeMessage']]);
                Z([3, '0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_43 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_43 = true;
        var x = ['./packageToC/pages/myJoinGroup/myJoinGroup.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_43_1();
            var oHYE = _n('r');
            _rz(z, oHYE, 'style', 0, e, s, gg);
            var oJYE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oHYE, oJYE);
            var lKYE = _n('v');
            var aLYE = _n('v');
            _rz(z, aLYE, 'class', 2, e, s, gg);
            var tMYE = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
            var eNYE = _oz(z, 5, e, s, gg);
            _(tMYE, eNYE);
            _(aLYE, tMYE);
            var bOYE = _n('v');
            _rz(z, bOYE, 'class', 6, e, s, gg);
            _(aLYE, bOYE);
            var oPYE = _n('v');
            _rz(z, oPYE, 'class', 7, e, s, gg);
            var oRYE = _n('v');
            _rz(z, oRYE, 'class', 8, e, s, gg);
            var fSYE = _mz(z, 'eg', ['bind:onSearch', 9, 'exClsSearchClass', 1, 'inputClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
            _(oRYE, fSYE);
            _(oPYE, oRYE);
            var xQYE = _v();
            _(oPYE, xQYE);
            if (_oz(z, 15, e, s, gg)) {
                xQYE.wxVkey = 1;
                var cTYE = _mz(
                    z,
                    's',
                    ['bind:loadMore', 16, 'exClsNoMoreClass', 1, 'hasMore', 2, 'loading', 3, 'noMoreBgColor', 4, 'noMoreText', 5, 'rootMargin', 6],
                    [],
                    e,
                    s,
                    gg
                );
                var hUYE = _n('v');
                _rz(z, hUYE, 'class', 23, e, s, gg);
                var oVYE = _v();
                _(hUYE, oVYE);
                var cWYE = function (lYYE, oXYE, aZYE, gg) {
                    var e2YE = _mz(z, 'v', ['bindtap', 26, 'class', 1, 'data-item', 2], [], lYYE, oXYE, gg);
                    var x5YE = _n('v');
                    _rz(z, x5YE, 'class', 29, lYYE, oXYE, gg);
                    var o6YE = _v();
                    _(x5YE, o6YE);
                    if (_oz(z, 30, lYYE, oXYE, gg)) {
                        o6YE.wxVkey = 1;
                        var f7YE = _n('bs');
                        _rz(z, f7YE, 'style', 31, lYYE, oXYE, gg);
                        _(o6YE, f7YE);
                    }
                    var c8YE = _mz(z, 'a', ['src', 32, 'vClass', 1], [], lYYE, oXYE, gg);
                    _(x5YE, c8YE);
                    o6YE.wxXCkey = 1;
                    o6YE.wxXCkey = 3;
                    _(e2YE, x5YE);
                    var h9YE = _n('v');
                    _rz(z, h9YE, 'class', 34, lYYE, oXYE, gg);
                    var cAZE = _n('v');
                    _rz(z, cAZE, 'class', 35, lYYE, oXYE, gg);
                    var aDZE = _n('v');
                    _rz(z, aDZE, 'class', 36, lYYE, oXYE, gg);
                    var tEZE = _oz(z, 37, lYYE, oXYE, gg);
                    _(aDZE, tEZE);
                    _(cAZE, aDZE);
                    var oBZE = _v();
                    _(cAZE, oBZE);
                    if (_oz(z, 38, lYYE, oXYE, gg)) {
                        oBZE.wxVkey = 1;
                        var eFZE = _mz(z, 'a', ['src', 39, 'vClass', 1], [], lYYE, oXYE, gg);
                        _(oBZE, eFZE);
                    }
                    var lCZE = _v();
                    _(cAZE, lCZE);
                    if (_oz(z, 41, lYYE, oXYE, gg)) {
                        lCZE.wxVkey = 1;
                        var bGZE = _mz(z, 'a', ['mode', 42, 'src', 1, 'vClass', 2], [], lYYE, oXYE, gg);
                        _(lCZE, bGZE);
                    }
                    var oHZE = _mz(z, 'cp', ['externalClass', 45, 'organizer', 1], [], lYYE, oXYE, gg);
                    _(cAZE, oHZE);
                    oBZE.wxXCkey = 1;
                    oBZE.wxXCkey = 3;
                    lCZE.wxXCkey = 1;
                    lCZE.wxXCkey = 3;
                    _(h9YE, cAZE);
                    var o0YE = _v();
                    _(h9YE, o0YE);
                    if (_oz(z, 47, lYYE, oXYE, gg)) {
                        o0YE.wxVkey = 1;
                        var xIZE = _n('v');
                        _rz(z, xIZE, 'class', 48, lYYE, oXYE, gg);
                        var oJZE = _oz(z, 49, lYYE, oXYE, gg);
                        _(xIZE, oJZE);
                        _(o0YE, xIZE);
                    }
                    o0YE.wxXCkey = 1;
                    _(e2YE, h9YE);
                    var b3YE = _v();
                    _(e2YE, b3YE);
                    if (_oz(z, 50, lYYE, oXYE, gg)) {
                        b3YE.wxVkey = 1;
                        var fKZE = _v();
                        _(b3YE, fKZE);
                        if (_oz(z, 51, lYYE, oXYE, gg)) {
                            fKZE.wxVkey = 1;
                            var cLZE = _mz(z, 'v', ['catchtap', 52, 'class', 1, 'data-index', 2], [], lYYE, oXYE, gg);
                            var hMZE = _oz(z, 55, lYYE, oXYE, gg);
                            _(cLZE, hMZE);
                            _(fKZE, cLZE);
                        } else {
                            fKZE.wxVkey = 2;
                            var oNZE = _mz(z, 'v', ['catchtap', 56, 'class', 1, 'data-index', 2], [], lYYE, oXYE, gg);
                            var cOZE = _oz(z, 59, lYYE, oXYE, gg);
                            _(oNZE, cOZE);
                            _(fKZE, oNZE);
                        }
                        fKZE.wxXCkey = 1;
                    }
                    var o4YE = _v();
                    _(e2YE, o4YE);
                    if (_oz(z, 60, lYYE, oXYE, gg)) {
                        o4YE.wxVkey = 1;
                        var oPZE = _mz(z, 'v', ['bubbles', -1, 'catchtap', 61, 'class', 1, 'data-index', 2], [], lYYE, oXYE, gg);
                        var lQZE = _n('v');
                        _rz(z, lQZE, 'class', 64, lYYE, oXYE, gg);
                        _(oPZE, lQZE);
                        var aRZE = _n('v');
                        _rz(z, aRZE, 'class', 65, lYYE, oXYE, gg);
                        _(oPZE, aRZE);
                        var tSZE = _n('v');
                        _rz(z, tSZE, 'class', 66, lYYE, oXYE, gg);
                        _(oPZE, tSZE);
                        _(o4YE, oPZE);
                    }
                    b3YE.wxXCkey = 1;
                    o4YE.wxXCkey = 1;
                    _(aZYE, e2YE);
                    return aZYE;
                };
                oVYE.wxXCkey = 4;
                _2z(z, 24, cWYE, e, s, gg, oVYE, 'item', 'index', 'index');
                _(cTYE, hUYE);
                _(xQYE, cTYE);
            }
            xQYE.wxXCkey = 1;
            xQYE.wxXCkey = 3;
            _(aLYE, oPYE);
            _(lKYE, aLYE);
            _(oHYE, lKYE);
            var cIYE = _v();
            _(oHYE, cIYE);
            if (_oz(z, 67, e, s, gg)) {
                cIYE.wxVkey = 1;
                var eTZE = _n('v');
                _rz(z, eTZE, 'class', 68, e, s, gg);
                var bUZE = _mz(z, 'bw', ['hintText', 69, 'type', 1], [], e, s, gg);
                _(eTZE, bUZE);
                _(cIYE, eTZE);
            }
            var oVZE = _n('t');
            _(oHYE, oVZE);
            var xWZE = _mz(z, 'd2', ['bind:cancel', 71, 'bind:chooseChange', 1, 'options', 2, 'show', 3], [], e, s, gg);
            _(oHYE, xWZE);
            var oXZE = _n('an');
            _rz(z, oXZE, 'id', 75, e, s, gg);
            _(oHYE, oXZE);
            var fYZE = _mz(z, 'bp', ['bind:onSubscribeChange', 76, 'id', 1, 'locationSubscribeMessage', 2, 'useExternal', 3], [], e, s, gg);
            _(oHYE, fYZE);
            cIYE.wxXCkey = 1;
            cIYE.wxXCkey = 3;
            _(r, oHYE);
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
                g = '$gwx14_XC_43';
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
    $gwx14_XC_43();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/myJoinGroup/myJoinGroup.wxml'] = [$gwx14_XC_43, './packageToC/pages/myJoinGroup/myJoinGroup.wxml'];
} else {
    __wxAppCode__['packageToC/pages/myJoinGroup/myJoinGroup.wxml'] = $gwx14_XC_43('./packageToC/pages/myJoinGroup/myJoinGroup.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/pages/myJoinGroup/myJoinGroup.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'g5n,body{background-color:#fff}\n.',
            [1],
            'g5n .',
            [1],
            'f1a{color:#9c9c9c;height:',
            [0, 108],
            '!important;padding-top:',
            [0, 24],
            '!important}\n.',
            [1],
            'g5n .',
            [1],
            'p6{background:#fff;position:relative}\n.',
            [1],
            'g5n .',
            [1],
            'g3g{align-items:center;display:flex;padding:',
            [0, 20],
            ' ',
            [0, 10],
            ' ',
            [0, 20],
            ' ',
            [0, 32],
            ';position:relative;width:100%}\n.',
            [1],
            'g5n .',
            [1],
            'g3g.',
            [1],
            'c51{background:rgba(7,193,96,.04)}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'a48{border-radius:',
            [0, 8],
            ';box-sizing:initial;flex-shrink:0;height:',
            [0, 72],
            ';margin-right:',
            [0, 16],
            ';overflow:hidden;position:relative;width:',
            [0, 72],
            '}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'a48.',
            [1],
            'g3h{overflow:inherit}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'a49{border-radius:',
            [0, 8],
            ';height:100%;width:100%}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'g3i{display:flex;flex:1;flex-direction:column;height:',
            [0, 72],
            ';justify-content:space-between}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'g5o{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;flex-shrink:0;font-size:',
            [0, 28],
            ';height:',
            [0, 48],
            ';justify-content:center;margin-right:',
            [0, 10],
            ';width:',
            [0, 104],
            '}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'g5o.',
            [1],
            'g5p{opacity:.29}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'adj{flex-shrink:0;height:',
            [0, 32],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'g3j{align-items:center;display:flex;max-width:',
            [0, 390],
            '}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'g3j .',
            [1],
            'amt{color:#151516;font-size:',
            [0, 26],
            ';line-height:',
            [0, 32],
            ';max-width:',
            [0, 280],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'g3j .',
            [1],
            'ado{display:block;flex-shrink:0;height:',
            [0, 28],
            ';margin-left:',
            [0, 6],
            ';width:',
            [0, 50],
            '}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'g3k{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'g3l{align-items:center;display:flex;flex-shrink:0;height:100%;justify-content:space-between;padding:',
            [0, 20],
            ' ',
            [0, 22],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'g5n .',
            [1],
            'g3g .',
            [1],
            'g3l .',
            [1],
            'g5q{background:#d8d8d8;border-radius:50%;height:',
            [0, 8],
            ';width:',
            [0, 8],
            '}\n.',
            [1],
            'g5r{align-items:center;background:#fff9e4;color:#ff7300;display:flex;font-size:',
            [0, 26],
            ';justify-content:center;left:0;position:fixed;right:0;text-align:center;width:100%;z-index:1}\n.',
            [1],
            'g5r,.',
            [1],
            'g5s{height:',
            [0, 70],
            '}\n.',
            [1],
            'g5t{padding:',
            [0, 24],
            ' ',
            [0, 32],
            ' ',
            [0, 12],
            '!important}\n.',
            [1],
            'g5u{margin-left:',
            [0, 6],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToC/pages/myJoinGroup/myJoinGroup.wxss:1:126)',
        {
            path: './packageToC/pages/myJoinGroup/myJoinGroup.wxss'
        }
    );
}
