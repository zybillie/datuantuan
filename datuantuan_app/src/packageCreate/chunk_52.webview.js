$gwx10_XC_48 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_48 || [];
        function gz$gwx10_XC_48_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团管理员设置']);
                Z([3, 'be5']);
                Z([3, 'sticky-area']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx']]);
                Z([3, 't7']);
                Z([3, 'handleSearch']);
                Z([3, 'ar4']);
                Z([3, '搜索微信昵称/备注']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchText']]);
                Z([[6], [[7], [3, 'userList']], [3, 'length']]);
                Z([3, 'loadUserList']);
                Z([3, 'ts']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([3, 'list-container']);
                Z([[7], [3, 'userList']]);
                Z([3, 'index']);
                Z([3, 'ack']);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [[7], [3, 'firstNormalUserIndex']]
                ]);
                Z([3, 'd7w']);
                Z([3, 'd7x']);
                Z([3, 'd7n']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'isGroupOwner']]);
                Z([3, 'abm d7o']);
                Z([3, '团长']);
                Z([[6], [[7], [3, 'item']], [3, 'isAdmin']]);
                Z([3, 'abm d7p']);
                Z([3, '管理员']);
                Z([[6], [[7], [3, 'item']], [3, 'isGroupAdmin']]);
                Z([3, 'abm d7q']);
                Z([3, '团管理员']);
                Z([3, 'd7r']);
                Z([3, 'j2 rt']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([[6], [[7], [3, 'item']], [3, 'recentVisitStr']]);
                Z([3, 'd7s rt']);
                Z([
                    a,
                    [3, ' '],
                    [[6], [[7], [3, 'item']], [3, 'recentVisitStr']],
                    [3, '前'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'activeText']],
                        [1, '查看']
                    ],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'recentVisitActivityName']],
                        [1, '']
                    ],
                    [3, ' ']
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'isGroupOwner']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'isAdmin']]
                    ]
                ]);
                Z([3, 'd7y']);
                Z(z[34]);
                Z([3, 'toggleUserGroupAdmin']);
                Z([3, 'u6 btn']);
                Z([[7], [3, 'index']]);
                Z([3, '取消团管理员']);
                Z(z[46]);
                Z([3, 'agb btn']);
                Z(z[48]);
                Z([3, '设为团管理员']);
                Z([
                    [2, '!'],
                    [[7], [3, 'loading']]
                ]);
                Z([3, 'tt']);
                Z([3, 'wx/ed1f.png']);
                Z([3, 'bl4']);
                Z([3, 'lq']);
                Z([3, '暂无数据']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_48 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_48 = true;
        var x = ['./packageCreate/pages/groupAdminSetting/groupAdminSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_48_1();
            var oDVF = _n('r');
            _rz(z, oDVF, 'style', 0, e, s, gg);
            var xEVF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oDVF, xEVF);
            var oFVF = _n('v');
            _rz(z, oFVF, 'class', 2, e, s, gg);
            var cHVF = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
            var hIVF = _n('v');
            _rz(z, hIVF, 'class', 5, e, s, gg);
            var oJVF = _mz(z, 'eg', ['bind:onSearch', 6, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(hIVF, oJVF);
            _(cHVF, hIVF);
            _(oFVF, cHVF);
            var fGVF = _v();
            _(oFVF, fGVF);
            if (_oz(z, 11, e, s, gg)) {
                fGVF.wxVkey = 1;
                var cKVF = _mz(z, 's', ['bind:loadMore', 12, 'exClsNoMoreClass', 1, 'hasMore', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var oLVF = _n('v');
                _rz(z, oLVF, 'class', 18, e, s, gg);
                var lMVF = _v();
                _(oLVF, lMVF);
                var aNVF = function (ePVF, tOVF, bQVF, gg) {
                    var xSVF = _n('v');
                    _rz(z, xSVF, 'class', 21, ePVF, tOVF, gg);
                    var oTVF = _v();
                    _(xSVF, oTVF);
                    if (_oz(z, 22, ePVF, tOVF, gg)) {
                        oTVF.wxVkey = 1;
                        var fUVF = _n('v');
                        _rz(z, fUVF, 'class', 23, ePVF, tOVF, gg);
                        _(oTVF, fUVF);
                    }
                    var cVVF = _n('v');
                    _rz(z, cVVF, 'class', 24, ePVF, tOVF, gg);
                    var oXVF = _n('v');
                    _rz(z, oXVF, 'class', 25, ePVF, tOVF, gg);
                    var oZVF = _mz(z, 'j', ['externalClass', 26, 'src', 1], [], ePVF, tOVF, gg);
                    _(oXVF, oZVF);
                    var cYVF = _v();
                    _(oXVF, cYVF);
                    if (_oz(z, 28, ePVF, tOVF, gg)) {
                        cYVF.wxVkey = 1;
                        var l1VF = _n('v');
                        _rz(z, l1VF, 'class', 29, ePVF, tOVF, gg);
                        var a2VF = _oz(z, 30, ePVF, tOVF, gg);
                        _(l1VF, a2VF);
                        _(cYVF, l1VF);
                    } else if (_oz(z, 31, ePVF, tOVF, gg)) {
                        cYVF.wxVkey = 2;
                        var t3VF = _n('v');
                        _rz(z, t3VF, 'class', 32, ePVF, tOVF, gg);
                        var e4VF = _oz(z, 33, ePVF, tOVF, gg);
                        _(t3VF, e4VF);
                        _(cYVF, t3VF);
                    } else if (_oz(z, 34, ePVF, tOVF, gg)) {
                        cYVF.wxVkey = 3;
                        var b5VF = _n('v');
                        _rz(z, b5VF, 'class', 35, ePVF, tOVF, gg);
                        var o6VF = _oz(z, 36, ePVF, tOVF, gg);
                        _(b5VF, o6VF);
                        _(cYVF, b5VF);
                    }
                    cYVF.wxXCkey = 1;
                    _(cVVF, oXVF);
                    var x7VF = _n('v');
                    _rz(z, x7VF, 'class', 37, ePVF, tOVF, gg);
                    var f9VF = _n('v');
                    _rz(z, f9VF, 'class', 38, ePVF, tOVF, gg);
                    var c0VF = _oz(z, 39, ePVF, tOVF, gg);
                    _(f9VF, c0VF);
                    _(x7VF, f9VF);
                    var o8VF = _v();
                    _(x7VF, o8VF);
                    if (_oz(z, 40, ePVF, tOVF, gg)) {
                        o8VF.wxVkey = 1;
                        var hAWF = _n('v');
                        _rz(z, hAWF, 'class', 41, ePVF, tOVF, gg);
                        var oBWF = _oz(z, 42, ePVF, tOVF, gg);
                        _(hAWF, oBWF);
                        _(o8VF, hAWF);
                    }
                    o8VF.wxXCkey = 1;
                    _(cVVF, x7VF);
                    var hWVF = _v();
                    _(cVVF, hWVF);
                    if (_oz(z, 43, ePVF, tOVF, gg)) {
                        hWVF.wxVkey = 1;
                        var cCWF = _n('v');
                        _rz(z, cCWF, 'class', 44, ePVF, tOVF, gg);
                        var oDWF = _v();
                        _(cCWF, oDWF);
                        if (_oz(z, 45, ePVF, tOVF, gg)) {
                            oDWF.wxVkey = 1;
                            var lEWF = _mz(z, 'v', ['bindtap', 46, 'class', 1, 'data-idx', 2], [], ePVF, tOVF, gg);
                            var aFWF = _oz(z, 49, ePVF, tOVF, gg);
                            _(lEWF, aFWF);
                            _(oDWF, lEWF);
                        } else {
                            oDWF.wxVkey = 2;
                            var tGWF = _mz(z, 'v', ['bindtap', 50, 'class', 1, 'data-idx', 2], [], ePVF, tOVF, gg);
                            var eHWF = _oz(z, 53, ePVF, tOVF, gg);
                            _(tGWF, eHWF);
                            _(oDWF, tGWF);
                        }
                        oDWF.wxXCkey = 1;
                        _(hWVF, cCWF);
                    }
                    hWVF.wxXCkey = 1;
                    _(xSVF, cVVF);
                    oTVF.wxXCkey = 1;
                    _(bQVF, xSVF);
                    return bQVF;
                };
                lMVF.wxXCkey = 4;
                _2z(z, 19, aNVF, e, s, gg, lMVF, 'item', 'index', 'index');
                _(cKVF, oLVF);
                _(fGVF, cKVF);
            } else if (_oz(z, 54, e, s, gg)) {
                fGVF.wxVkey = 2;
                var bIWF = _n('v');
                _rz(z, bIWF, 'class', 55, e, s, gg);
                var oJWF = _mz(z, 'a', ['src', 56, 'vClass', 1], [], e, s, gg);
                _(bIWF, oJWF);
                var xKWF = _n('v');
                _rz(z, xKWF, 'class', 58, e, s, gg);
                var oLWF = _oz(z, 59, e, s, gg);
                _(xKWF, oLWF);
                _(bIWF, xKWF);
                _(fGVF, bIWF);
            }
            fGVF.wxXCkey = 1;
            fGVF.wxXCkey = 3;
            fGVF.wxXCkey = 3;
            _(oDVF, oFVF);
            _(r, oDVF);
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
                g = '$gwx10_XC_48';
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
    $gwx10_XC_48();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/groupAdminSetting/groupAdminSetting.wxml'] = [$gwx10_XC_48, './packageCreate/pages/groupAdminSetting/groupAdminSetting.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/groupAdminSetting/groupAdminSetting.wxml'] = $gwx10_XC_48('./packageCreate/pages/groupAdminSetting/groupAdminSetting.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/groupAdminSetting/groupAdminSetting.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'btn{align-items:center;border-radius:',
            [0, 8],
            ';display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 90],
            ';width:',
            [0, 340],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'list-container{background-color:#fff}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'ack{border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'ack .',
            [1],
            'd7w{background-color:#f0f0f0;height:',
            [0, 24],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x{display:flex;margin:0 ',
            [0, 24],
            ';padding:',
            [0, 24],
            ' 0}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7n{flex-shrink:0;height:',
            [0, 84],
            ';margin-right:',
            [0, 24],
            ';position:relative;width:',
            [0, 84],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7n .',
            [1],
            'h,.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7n wx-image{border-radius:',
            [0, 8],
            ';display:block;height:100%;width:100%}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7n .',
            [1],
            'abm{border-radius:0 0 ',
            [0, 8],
            ' ',
            [0, 8],
            ';bottom:0;color:#fff;font-size:',
            [0, 18],
            ';height:',
            [0, 28],
            ';left:0;line-height:',
            [0, 28],
            ';position:absolute;text-align:center;width:100%}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7n .',
            [1],
            'abm.',
            [1],
            'd7o,.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7n .',
            [1],
            'abm.',
            [1],
            'd7p{background-color:#ff6722}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7n .',
            [1],
            'abm.',
            [1],
            'd7q{background-color:#fa9d3b}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7r{display:flex;flex-flow:1;flex-direction:column;justify-content:center;margin-top:',
            [0, -6],
            ';width:',
            [0, 382],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7r .',
            [1],
            'rt{flex-flow:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7r .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 32],
            ';line-height:',
            [0, 48],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7r .',
            [1],
            'd7s{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 32],
            ';margin-top:',
            [0, 10],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7y{align-items:center;display:flex;flex-shrink:0;height:',
            [0, 84],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7y .',
            [1],
            'btn{border:1px solid transparent;border-radius:',
            [0, 8],
            ';font-size:',
            [0, 26],
            ';height:',
            [0, 56],
            ';line-height:',
            [0, 52],
            ';margin-left:',
            [0, 24],
            ';text-align:center;width:',
            [0, 188],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7y .',
            [1],
            'btn.',
            [1],
            'u6{border-color:rgba(0,0,0,.08);color:#58595b}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'd7x .',
            [1],
            'd7y .',
            [1],
            'btn.',
            [1],
            'agb{border-color:rgba(7,193,96,.28);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'be5 .',
            [1],
            'lq{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 40],
            ';padding:',
            [0, 24],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'ts{padding-top:',
            [0, 48],
            '}\n.',
            [1],
            'sticky-area{background-color:#fff;position:-webkit-sticky;position:sticky;z-index:1}\n.',
            [1],
            'sticky-area .',
            [1],
            't7{border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'sticky-area .',
            [1],
            't7 .',
            [1],
            'ar4{line-height:',
            [0, 80],
            ';padding:',
            [0, 16],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'tt{align-items:center;background-color:#fff;display:flex;flex-direction:column;height:100vh;justify-content:center;left:0;line-height:1;position:fixed;text-align:center;top:0;width:100vw}\n.',
            [1],
            'tt wx-v,.',
            [1],
            'tt wx-view{margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'tt .',
            [1],
            'bl4{display:block;height:',
            [0, 260],
            ';width:',
            [0, 260],
            '}\n.',
            [1],
            'tt .',
            [1],
            'lq{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';width:',
            [0, 494],
            '}\n.',
            [1],
            'tt .',
            [1],
            'agb{background-color:var(--theme-color-green,#07c160);color:#fff}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/groupAdminSetting/groupAdminSetting.wxss:1:2352)',
        {
            path: './packageCreate/pages/groupAdminSetting/groupAdminSetting.wxss'
        }
    );
}
