$gwx15_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_15 || [];
        function gz$gwx15_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([3, 'byr']);
                Z([3, 'handleSearch']);
                Z([3, 'bys']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isB']],
                    [1, '搜索快团团昵称/微信昵称/聊天记录'],
                    [1, '搜索快团团昵称/微信昵称']
                ]);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'isB']],
                        [[6], [[7], [3, 'conversations']], [3, 'length']]
                    ],
                    [[6], [[7], [3, 'messageConversations']], [3, 'length']]
                ]);
                Z([3, 'fks']);
                Z([3, 'selectedPanel']);
                Z([3, 'b2c']);
                Z([[6], [[7], [3, 'SEARCH_TAB_TYPE']], [3, 'member']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '=='],
                        [[7], [3, 'selected']],
                        [[6], [[7], [3, 'SEARCH_TAB_TYPE']], [3, 'member']]
                    ],
                    [1, 'lz'],
                    [1, '']
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isB']],
                        [1, '团员'],
                        [1, '团长']
                    ]
                ]);
                Z(z[10]);
                Z([3, 'cl_']);
                Z([[6], [[7], [3, 'SEARCH_TAB_TYPE']], [3, 'messageHistory']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '=='],
                        [[7], [3, 'selected']],
                        [[6], [[7], [3, 'SEARCH_TAB_TYPE']], [3, 'messageHistory']]
                    ],
                    [1, 'lz'],
                    [1, '']
                ]);
                Z([3, '聊天记录']);
                Z([
                    [2, '&&'],
                    [
                        [2, '=='],
                        [[7], [3, 'selected']],
                        [[6], [[7], [3, 'SEARCH_TAB_TYPE']], [3, 'member']]
                    ],
                    [[6], [[7], [3, 'conversations']], [3, 'length']]
                ]);
                Z([3, 'search-list']);
                Z([3, 'searchMoreList']);
                Z([[7], [3, 'hasMoreLeaderGroup']]);
                Z([[7], [3, 'isLoading']]);
                Z([1, '#f0f0f0']);
                Z([3, '没有更多了']);
                Z([1, 400]);
                Z([[7], [3, 'conversations']]);
                Z([3, 'tapChatItem']);
                Z([[7], [3, 'item']]);
                Z(z[30]);
                Z(z[7]);
                Z([
                    [2, '&&'],
                    [
                        [2, '=='],
                        [[7], [3, 'selected']],
                        [[6], [[7], [3, 'SEARCH_TAB_TYPE']], [3, 'messageHistory']]
                    ],
                    [[6], [[7], [3, 'messageConversations']], [3, 'length']]
                ]);
                Z(z[21]);
                Z(z[22]);
                Z([[7], [3, 'hasMoreMessage']]);
                Z(z[24]);
                Z(z[25]);
                Z(z[26]);
                Z(z[27]);
                Z([[7], [3, 'messageConversations']]);
                Z(z[29]);
                Z(z[30]);
                Z(z[30]);
                Z(z[7]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_15 = true;
        var x = ['./packageOther/pages/chatSearch/chatSearch.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_15_1();
            var a6HB = _n('r');
            _rz(z, a6HB, 'style', 0, e, s, gg);
            var o0HB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(a6HB, o0HB);
            var xAIB = _n('v');
            _rz(z, xAIB, 'class', 2, e, s, gg);
            var oBIB = _mz(z, 'eg', ['focus', -1, 'bindonSearch', 3, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(xAIB, oBIB);
            _(a6HB, xAIB);
            var t7HB = _v();
            _(a6HB, t7HB);
            if (_oz(z, 8, e, s, gg)) {
                t7HB.wxVkey = 1;
                var fCIB = _n('v');
                _rz(z, fCIB, 'class', 9, e, s, gg);
                var cDIB = _mz(z, 'v', ['bind:tap', 10, 'class', 1, 'data-type', 2], [], e, s, gg);
                var hEIB = _n('text');
                _rz(z, hEIB, 'class', 13, e, s, gg);
                var oFIB = _oz(z, 14, e, s, gg);
                _(hEIB, oFIB);
                _(cDIB, hEIB);
                _(fCIB, cDIB);
                var cGIB = _mz(z, 'v', ['bind:tap', 15, 'class', 1, 'data-type', 2], [], e, s, gg);
                var oHIB = _n('text');
                _rz(z, oHIB, 'class', 18, e, s, gg);
                var lIIB = _oz(z, 19, e, s, gg);
                _(oHIB, lIIB);
                _(cGIB, oHIB);
                _(fCIB, cGIB);
                _(t7HB, fCIB);
            }
            var e8HB = _v();
            _(a6HB, e8HB);
            if (_oz(z, 20, e, s, gg)) {
                e8HB.wxVkey = 1;
                var aJIB = _n('v');
                _rz(z, aJIB, 'class', 21, e, s, gg);
                var tKIB = _mz(z, 's', ['bind:loadMore', 22, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var eLIB = _v();
                _(tKIB, eLIB);
                var bMIB = function (xOIB, oNIB, oPIB, gg) {
                    var cRIB = _mz(z, 'qi', ['bind:tap', 29, 'chatItem', 1, 'data-item', 2, 'keyword', 3], [], xOIB, oNIB, gg);
                    _(oPIB, cRIB);
                    return oPIB;
                };
                eLIB.wxXCkey = 4;
                _2z(z, 28, bMIB, e, s, gg, eLIB, 'item', 'index', '');
                _(aJIB, tKIB);
                _(e8HB, aJIB);
            }
            var b9HB = _v();
            _(a6HB, b9HB);
            if (_oz(z, 33, e, s, gg)) {
                b9HB.wxVkey = 1;
                var hSIB = _n('v');
                _rz(z, hSIB, 'class', 34, e, s, gg);
                var oTIB = _mz(z, 's', ['bind:loadMore', 35, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var cUIB = _v();
                _(oTIB, cUIB);
                var oVIB = function (aXIB, lWIB, tYIB, gg) {
                    var b1IB = _mz(z, 'qi', ['bind:tap', 42, 'chatItem', 1, 'data-item', 2, 'keyword', 3], [], aXIB, lWIB, gg);
                    _(tYIB, b1IB);
                    return tYIB;
                };
                cUIB.wxXCkey = 4;
                _2z(z, 41, oVIB, e, s, gg, cUIB, 'item', 'index', '');
                _(hSIB, oTIB);
                _(b9HB, hSIB);
            }
            var o2IB = _n('t');
            _(a6HB, o2IB);
            t7HB.wxXCkey = 1;
            e8HB.wxXCkey = 1;
            e8HB.wxXCkey = 3;
            b9HB.wxXCkey = 1;
            b9HB.wxXCkey = 3;
            _(r, a6HB);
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
                g = '$gwx15_XC_15';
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
    $gwx15_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatSearch/chatSearch.wxml'] = [$gwx15_XC_15, './packageOther/pages/chatSearch/chatSearch.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatSearch/chatSearch.wxml'] = $gwx15_XC_15('./packageOther/pages/chatSearch/chatSearch.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/chatSearch/chatSearch.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'byr{background-color:#fff;width:100%}\n.',
            [1],
            'fks{background-color:#fff;border-bottom:1px solid #f7f7f7;height:',
            [0, 96],
            ';width:100%}\n.',
            [1],
            'fks,.',
            [1],
            'fks wx-v,.',
            [1],
            'fks wx-view{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'fks wx-v,.',
            [1],
            'fks wx-view{flex:1;height:100%}\n.',
            [1],
            'fks wx-v wx-text,.',
            [1],
            'fks wx-view wx-text{color:#151516;display:inline-block;font-size:',
            [0, 34],
            ';height:100%;line-height:',
            [0, 96],
            '}\n.',
            [1],
            'fks wx-v .',
            [1],
            'lz,.',
            [1],
            'fks wx-view .',
            [1],
            'lz{border-bottom:',
            [0, 4],
            ' solid var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160)}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageOther/pages/chatSearch/chatSearch.wxss:1:348)',
        {
            path: './packageOther/pages/chatSearch/chatSearch.wxss'
        }
    );
}
