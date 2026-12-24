$gwx10_XC_30 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_30 || [];
        function gz$gwx10_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择小区']);
                Z([3, 'showDistrictSelector']);
                Z([3, 'dwy']);
                Z([3, 'dwz']);
                Z([3, 'showCitySelector']);
                Z([3, 'df3']);
                Z([a, [[7], [3, 'cityName']]]);
                Z([
                    a,
                    [3, 'ev '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showSelectCity']],
                        [1, ''],
                        [1, 'ae2']
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'currentDistrict']], [3, 'region_name']]]);
                Z([[6], [[7], [3, 'currentDistrict']], [3, 'region_name']]);
                Z([3, 'ev']);
                Z([3, 'handleCloseAdd']);
                Z([3, 'handleShowAdd']);
                Z([3, 'showAdd']);
                Z([3, '0.1']);
                Z([3, 't7']);
                Z([3, 'handKeyWordSearch']);
                Z([3, 'dw0']);
                Z([3, '搜索小区名称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'keyWord']]);
                Z([[7], [3, 'showAdd']]);
                Z([3, 'dwx']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx;']]);
                Z([3, 'handleAddCommunity']);
                Z([3, 've dww']);
                Z([3, '没有我的小区？点击手动添加小区']);
                Z([3, 'dw1']);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'list']]);
                Z([3, 'handleSelect']);
                Z([3, 'dw2']);
                Z([[7], [3, 'index']]);
                Z([3, 'b9a']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'communityName']]]);
                Z([3, 'ah-']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'shippingAddress']]]);
                Z(z[11]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'loading']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'list']], [3, 'length']]
                ]);
                Z(z[25]);
                Z([3, 'dw4 dww']);
                Z(z[27]);
                Z([
                    [2, '!'],
                    [[7], [3, 'showAdd']]
                ]);
                Z(z[25]);
                Z([3, 'dw3 dww']);
                Z(z[27]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_30 = true;
        var x = ['./packageCreate/pages/communityList/communityList.wxml', '../../$/s.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_30_1();
            var cASE = _n('r');
            _rz(z, cASE, 'style', 0, e, s, gg);
            var oBSE = e_[x[0]].j;
            var tESE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cASE, tESE);
            var eFSE = _mz(z, 'v', ['bindtap', 2, 'class', 1], [], e, s, gg);
            var bGSE = _n('v');
            _rz(z, bGSE, 'class', 4, e, s, gg);
            var xISE = _mz(z, 'v', ['catch:tap', 5, 'class', 1], [], e, s, gg);
            var oJSE = _oz(z, 7, e, s, gg);
            _(xISE, oJSE);
            _(bGSE, xISE);
            var fKSE = _n('v');
            _rz(z, fKSE, 'class', 8, e, s, gg);
            _(bGSE, fKSE);
            var cLSE = _n('v');
            var hMSE = _oz(z, 9, e, s, gg);
            _(cLSE, hMSE);
            _(bGSE, cLSE);
            var oHSE = _v();
            _(bGSE, oHSE);
            if (_oz(z, 10, e, s, gg)) {
                oHSE.wxVkey = 1;
                var oNSE = _n('v');
                _rz(z, oNSE, 'class', 11, e, s, gg);
                _(oHSE, oNSE);
            }
            oHSE.wxXCkey = 1;
            _(eFSE, bGSE);
            _(cASE, eFSE);
            var cOSE = _mz(z, 'e', ['longObserver', -1, 'useNew', -1, 'bind:onEnter', 12, 'bind:onLeave', 1, 'data-path', 2, 'intersectionRatio', 3], [], e, s, gg);
            var oPSE = _n('v');
            _rz(z, oPSE, 'class', 16, e, s, gg);
            var lQSE = _mz(z, 'eg', ['bind:onSearch', 17, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(oPSE, lQSE);
            _(cOSE, oPSE);
            _(cASE, cOSE);
            var lCSE = _v();
            _(cASE, lCSE);
            if (_oz(z, 22, e, s, gg)) {
                lCSE.wxVkey = 1;
                var aRSE = _mz(z, 'v', ['class', 23, 'style', 1], [], e, s, gg);
                var tSSE = _mz(z, 'v', ['bindtap', 25, 'class', 1], [], e, s, gg);
                var eTSE = _oz(z, 27, e, s, gg);
                _(tSSE, eTSE);
                _(aRSE, tSSE);
                _(lCSE, aRSE);
            }
            var bUSE = _n('v');
            _rz(z, bUSE, 'class', 28, e, s, gg);
            var oVSE = _mz(z, 's', ['bind:loadMore', 29, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
            var xWSE = _v();
            _(oVSE, xWSE);
            var oXSE = function (cZSE, fYSE, h1SE, gg) {
                var c3SE = _mz(z, 'v', ['bindtap', 35, 'class', 1, 'data-idx', 2], [], cZSE, fYSE, gg);
                var o4SE = _n('v');
                _rz(z, o4SE, 'class', 38, cZSE, fYSE, gg);
                var l5SE = _n('v');
                _rz(z, l5SE, 'class', 39, cZSE, fYSE, gg);
                var a6SE = _oz(z, 40, cZSE, fYSE, gg);
                _(l5SE, a6SE);
                _(o4SE, l5SE);
                var t7SE = _n('v');
                _rz(z, t7SE, 'class', 41, cZSE, fYSE, gg);
                var e8SE = _oz(z, 42, cZSE, fYSE, gg);
                _(t7SE, e8SE);
                _(o4SE, t7SE);
                _(c3SE, o4SE);
                var b9SE = _n('v');
                _rz(z, b9SE, 'class', 43, cZSE, fYSE, gg);
                _(c3SE, b9SE);
                _(h1SE, c3SE);
                return h1SE;
            };
            xWSE.wxXCkey = 2;
            _2z(z, 34, oXSE, e, s, gg, xWSE, 'item', 'index', '');
            _(bUSE, oVSE);
            _(cASE, bUSE);
            var aDSE = _v();
            _(cASE, aDSE);
            if (_oz(z, 44, e, s, gg)) {
                aDSE.wxVkey = 1;
                var o0SE = _v();
                _(aDSE, o0SE);
                if (_oz(z, 45, e, s, gg)) {
                    o0SE.wxVkey = 1;
                    var xATE = _mz(z, 'v', ['bindtap', 46, 'class', 1], [], e, s, gg);
                    var oBTE = _oz(z, 48, e, s, gg);
                    _(xATE, oBTE);
                    _(o0SE, xATE);
                } else if (_oz(z, 49, e, s, gg)) {
                    o0SE.wxVkey = 2;
                    var fCTE = _mz(z, 'v', ['bindtap', 50, 'class', 1], [], e, s, gg);
                    var cDTE = _oz(z, 52, e, s, gg);
                    _(fCTE, cDTE);
                    _(o0SE, fCTE);
                }
                o0SE.wxXCkey = 1;
            }
            _ic(x[1], e_, x[0], e, s, cASE, gg);
            var hETE = _n('an');
            _rz(z, hETE, 'id', 53, e, s, gg);
            _(cASE, hETE);
            lCSE.wxXCkey = 1;
            aDSE.wxXCkey = 1;
            oBSE.pop();
            _(r, cASE);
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
                g = '$gwx10_XC_30';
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
    $gwx10_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/communityList/communityList.wxml'] = [$gwx10_XC_30, './packageCreate/pages/communityList/communityList.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/communityList/communityList.wxml'] = $gwx10_XC_30('./packageCreate/pages/communityList/communityList.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/communityList/communityList.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-repeat:no-repeat;background-size:100% 100%;flex-shrink:0;height:',
            [0, 24],
            ';margin:0 ',
            [0, 6],
            ' 0 ',
            [0, 2],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'ev.',
            [1],
            'ae2{opacity:0}\n.',
            [1],
            'dww{color:var(--theme-color-green,#07c160);font-size:',
            [0, 26],
            ';text-align:center}\n.',
            [1],
            'dwx{height:0;position:-webkit-sticky;position:sticky}\n.',
            [1],
            'dwx .',
            [1],
            've{box-shadow:0 ',
            [0, 2],
            ' ',
            [0, 16],
            ' 0 rgba(0,0,0,.12);height:',
            [0, 96],
            ';line-height:',
            [0, 96],
            '}\n.',
            [1],
            'dwx .',
            [1],
            've,.',
            [1],
            'dwy{background-color:#fff}\n.',
            [1],
            'dwy{padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'dwy .',
            [1],
            'dwz{align-items:center;color:#58595b;display:flex;height:',
            [0, 76],
            '}\n.',
            [1],
            'dwy .',
            [1],
            'df3{color:#151516;font-weight:700}\n.',
            [1],
            '__district-select-container{height:',
            [0, 800],
            ';overflow:auto}\n.',
            [1],
            't7{background-color:#fff}\n.',
            [1],
            't7 .',
            [1],
            'dw0{padding:',
            [0, 2],
            ' ',
            [0, 32],
            ' ',
            [0, 8],
            '}\n.',
            [1],
            'dw1{background-color:#fff}\n.',
            [1],
            'dw2{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;font-size:',
            [0, 30],
            ';justify-content:space-between;line-height:1;padding:',
            [0, 32],
            '}\n.',
            [1],
            'dw2:first-child{border:none}\n.',
            [1],
            'dw2 .',
            [1],
            'b9a{flex:1;width:',
            [0, 100],
            '}\n.',
            [1],
            'dw2 .',
            [1],
            'ah-{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 16],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'dw3{margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'dw4{margin-top:',
            [0, 416],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/communityList/communityList.wxss'
        }
    );
}
