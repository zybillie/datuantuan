$gwx7_XC_94 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_94 || [];
        function gz$gwx7_XC_94_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_94_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_94_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_94_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '搜索']);
                Z([3, 'f8l']);
                Z([3, 'ar4']);
                Z([3, 'handleSearch']);
                Z([3, 'epl']);
                Z([3, 'bys']);
                Z([3, '搜索微信昵称/备注']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'realSearchText']]);
                Z([3, 'b6p']);
                Z([[6], [[7], [3, 'followerList']], [3, 'length']]);
                Z([a, [3, 'gn8 __'], [[7], [3, 'newbieMaskTargetClass']]]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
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
                Z([3, 'userNo']);
                Z([3, 'follower-item-container']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([3, 'h9']);
                Z([3, 'goToMemberPortrait']);
                Z([[7], [3, 'curUserNo']]);
                Z([3, '3433078']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'sortType']]);
                Z([1, 138]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'followerList']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'loading']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无数据']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_94_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_94_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_94 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_94 = true;
        var x = ['./packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_94_1();
            var oFZG = _n('r');
            _rz(z, oFZG, 'style', 0, e, s, gg);
            var oHZG = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oFZG, oHZG);
            var fIZG = _n('v');
            _rz(z, fIZG, 'class', 2, e, s, gg);
            var cJZG = _n('v');
            _rz(z, cJZG, 'class', 3, e, s, gg);
            var hKZG = _mz(
                z,
                'eg',
                ['focus', -1, 'onBlurSearch', -1, 'bind:onSearch', 4, 'exClsSearchAreaClass', 1, 'exClsSearchClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5],
                [],
                e,
                s,
                gg
            );
            _(cJZG, hKZG);
            _(fIZG, cJZG);
            _(oFZG, fIZG);
            var oLZG = _n('v');
            _rz(z, oLZG, 'class', 10, e, s, gg);
            var cMZG = _v();
            _(oLZG, cMZG);
            if (_oz(z, 11, e, s, gg)) {
                cMZG.wxVkey = 1;
                var oNZG = _n('v');
                _rz(z, oNZG, 'class', 12, e, s, gg);
                var lOZG = _mz(z, 's', ['bind:loadMore', 13, 'hasMore', 1, 'loadMoreError', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var aPZG = _n('v');
                _rz(z, aPZG, 'class', 18, e, s, gg);
                var tQZG = _v();
                _(aPZG, tQZG);
                var eRZG = function (oTZG, bSZG, xUZG, gg) {
                    var fWZG = _n('v');
                    _rz(z, fWZG, 'class', 21, oTZG, bSZG, gg);
                    var cXZG = _v();
                    _(fWZG, cXZG);
                    if (_oz(z, 22, oTZG, bSZG, gg)) {
                        cXZG.wxVkey = 1;
                        var hYZG = _n('v');
                        _rz(z, hYZG, 'class', 23, oTZG, bSZG, gg);
                        _(cXZG, hYZG);
                    }
                    var oZZG = _mz(z, 'mt', ['bind:handleItemClick', 24, 'curUserNo', 1, 'data-log', 2, 'index', 3, 'item', 4, 'sortType', 5], [], oTZG, bSZG, gg);
                    _(fWZG, oZZG);
                    cXZG.wxXCkey = 1;
                    _(xUZG, fWZG);
                    return xUZG;
                };
                tQZG.wxXCkey = 4;
                _2z(z, 19, eRZG, e, s, gg, tQZG, 'item', 'index', 'userNo');
                _(lOZG, aPZG);
                _(oNZG, lOZG);
                var c1ZG = _n('t');
                _rz(z, c1ZG, 'deltaHeight', 30, e, s, gg);
                _(oNZG, c1ZG);
                _(cMZG, oNZG);
            }
            cMZG.wxXCkey = 1;
            cMZG.wxXCkey = 3;
            _(oFZG, oLZG);
            var xGZG = _v();
            _(oFZG, xGZG);
            if (_oz(z, 31, e, s, gg)) {
                xGZG.wxVkey = 1;
                var o2ZG = _n('v');
                _rz(z, o2ZG, 'class', 32, e, s, gg);
                var l3ZG = _n('bw');
                _rz(z, l3ZG, 'hintText', 33, e, s, gg);
                _(o2ZG, l3ZG);
                _(xGZG, o2ZG);
            }
            var a4ZG = _n('an');
            _rz(z, a4ZG, 'id', 34, e, s, gg);
            _(oFZG, a4ZG);
            xGZG.wxXCkey = 1;
            xGZG.wxXCkey = 3;
            _(r, oFZG);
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
                g = '$gwx7_XC_94';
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
    $gwx7_XC_94();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxml'] = [$gwx7_XC_94, './packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxml'];
} else {
    __wxAppCode__['packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxml'] = $gwx7_XC_94('./packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'f8l{align-items:center;background-color:#fff;border-bottom:',
            [0, 2],
            ' solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:',
            [0, 16],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'f8l .',
            [1],
            'ar4{background:rgba(0,0,0,.03);flex-grow:1}\n.',
            [1],
            'f8l .',
            [1],
            'bys{padding:0}\n.',
            [1],
            'f8l .',
            [1],
            'epl{border-radius:',
            [0, 8],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'gn8 .',
            [1],
            'bsf{background-color:#fff}\n.',
            [1],
            'b6p .',
            [1],
            'gn8 .',
            [1],
            'bsf .',
            [1],
            'h9{background:#f4f4f4;height:',
            [0, 2],
            ';width:100%}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxss:1:1)',
        {
            path: './packageToB/pages/myGroupMemberSearch/myGroupMemberSearch.wxss'
        }
    );
}
