$gwx14_XC_14 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_14 || [];
        function gz$gwx14_XC_14_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'changeSelect']);
                Z([3, 'gyb']);
                Z([[6], [[7], [3, 'data']], [3, 'siteNo']]);
                Z([[6], [[7], [3, 'selectAddress']], [[6], [[7], [3, 'data']], [3, 'siteNo']]]);
                Z([3, 'dd']);
                Z([3, 'previewMentionCover']);
                Z([1, 0]);
                Z([[6], [[7], [3, 'data']], [3, 'imageList']]);
                Z([3, 'aspectFill']);
                Z([
                    [2, '||'],
                    [[6], [[6], [[7], [3, 'data']], [3, 'imageList']], [1, 0]],
                    [1, 'https://promotion.pddpic.com/promo/ktt/wx/e188.png.slim.png']
                ]);
                Z([3, 'gyc']);
                Z([3, 'gio']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'data']], [3, 'siteName']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hideAddressDetail']]
                ]);
                Z([3, 'ah-']);
                Z([
                    a,
                    [[6], [[7], [3, 'data']], [3, 'provinceName']],
                    [[6], [[7], [3, 'data']], [3, 'cityName']],
                    [[6], [[7], [3, 'data']], [3, 'districtName']],
                    [[6], [[7], [3, 'data']], [3, 'shippingAddress']]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'data']], [3, 'receiveName']],
                    [[6], [[7], [3, 'data']], [3, 'mobile']]
                ]);
                Z([3, 'euw']);
                Z([a, [3, '联系人: '], [[6], [[7], [3, 'data']], [3, 'receiveName']], [3, ' '], [[6], [[7], [3, 'data']], [3, 'mobile']]]);
                Z([3, 'frt']);
                Z([3, 'a01']);
                Z([[7], [3, 'showNearestTag']]);
                Z([3, 'gyd']);
                Z([3, '距离最近']);
                Z([[7], [3, 'showLastTag']]);
                Z([3, 'ffz']);
                Z([3, '上次选择']);
                Z([[6], [[7], [3, 'data']], [3, 'distanceStr']]);
                Z([3, 'bo4']);
                Z([a, [[6], [[7], [3, 'data']], [3, 'distanceStr']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1;
        }
        function gz$gwx14_XC_14_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_14_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'onLoadData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([3, 'addressInfoVo']);
                Z([[7], [3, 'nearbyList']]);
                Z([3, 'siteNo']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([3, 'h9']);
                Z([3, 'a_5']);
                Z([3, 'handleSelectChange']);
                Z([[7], [3, 'addressInfoVo']]);
                Z([[7], [3, 'hideAddressDetail']]);
                Z([[7], [3, 'selectAddress']]);
                Z([[6], [[7], [3, 'addressInfoVo']], [3, 'isLastTimeUsed']]);
                Z([[6], [[7], [3, 'addressInfoVo']], [3, 'isClosestSite']]);
                Z([[6], [[7], [3, 'farAwayList']], [3, 'length']]);
                Z([3, 'gye']);
                Z([3, '以下自提点距你超过100km']);
                Z(z[5]);
                Z([[7], [3, 'farAwayList']]);
                Z(z[7]);
                Z(z[9]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_14_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_2;
        }
        function gz$gwx14_XC_14_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_14_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_3 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [3, '选择'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isCommunityActivity']],
                        [1, '服务小区'],
                        [1, '自提点']
                    ]
                ]);
                Z([3, 'a68']);
                Z([3, 'aea']);
                Z([3, 'handleSearch']);
                Z([a, [3, '搜索'], z[1][2], [3, '名称']]);
                Z([3, 'color: #9C9C9C']);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasLocation']]
                ]);
                Z([3, 'wD']);
                Z([3, 'g5j']);
                Z([a, [3, 'top: '], [[7], [3, 'navBarHeight']], [3, 'px']]);
                Z([3, ' 距离推荐需要您授权位置信息 ']);
                Z([3, 'g5k']);
                Z([3, ' 去授权 ']);
                Z([[6], [[7], [3, 'addresses']], [3, 'length']]);
                Z([3, 'a_3']);
                Z([3, 'ZZ']);
                Z([3, 'changeSelect']);
                Z([1, false]);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isCommunityActivity']]);
                Z([[7], [3, 'addresses']]);
                Z([[7], [3, 'selectAddress']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchKey']],
                    [[4], [[5]]],
                    [[7], [3, 'topList']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'loading']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'addresses']], [3, 'length']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_14_3);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_14 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_14 = true;
        var x = ['./packageToC/b/a/a.wxml', './packageToC/b/b/a.wxml', './packageToC/pages/mentionAdress/mentionAdress.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_14_1();
            var aDNC = _mz(z, 'v', ['bindtap', 0, 'class', 1, 'data-selected', 1], [], e, s, gg);
            var tENC = _n('m');
            _rz(z, tENC, 'select', 3, e, s, gg);
            _(aDNC, tENC);
            var eFNC = _n('v');
            _rz(z, eFNC, 'class', 4, e, s, gg);
            var bGNC = _mz(z, 'a', ['catchtap', 5, 'data-url-index', 1, 'data-url-list', 2, 'mode', 3, 'src', 4, 'vClass', 5], [], e, s, gg);
            _(eFNC, bGNC);
            var oHNC = _n('v');
            _rz(z, oHNC, 'class', 11, e, s, gg);
            var fKNC = _n('v');
            _rz(z, fKNC, 'class', 12, e, s, gg);
            var cLNC = _oz(z, 13, e, s, gg);
            _(fKNC, cLNC);
            _(oHNC, fKNC);
            var xINC = _v();
            _(oHNC, xINC);
            if (_oz(z, 14, e, s, gg)) {
                xINC.wxVkey = 1;
                var hMNC = _n('v');
                _rz(z, hMNC, 'class', 15, e, s, gg);
                var oNNC = _oz(z, 16, e, s, gg);
                _(hMNC, oNNC);
                _(xINC, hMNC);
            }
            var oJNC = _v();
            _(oHNC, oJNC);
            if (_oz(z, 17, e, s, gg)) {
                oJNC.wxVkey = 1;
                var cONC = _n('v');
                _rz(z, cONC, 'class', 18, e, s, gg);
                var oPNC = _oz(z, 19, e, s, gg);
                _(cONC, oPNC);
                _(oJNC, cONC);
            }
            var lQNC = _n('v');
            _rz(z, lQNC, 'class', 20, e, s, gg);
            var tSNC = _n('v');
            _rz(z, tSNC, 'class', 21, e, s, gg);
            var eTNC = _v();
            _(tSNC, eTNC);
            if (_oz(z, 22, e, s, gg)) {
                eTNC.wxVkey = 1;
                var oVNC = _n('v');
                _rz(z, oVNC, 'class', 23, e, s, gg);
                var xWNC = _oz(z, 24, e, s, gg);
                _(oVNC, xWNC);
                _(eTNC, oVNC);
            }
            var bUNC = _v();
            _(tSNC, bUNC);
            if (_oz(z, 25, e, s, gg)) {
                bUNC.wxVkey = 1;
                var oXNC = _n('v');
                _rz(z, oXNC, 'class', 26, e, s, gg);
                var fYNC = _oz(z, 27, e, s, gg);
                _(oXNC, fYNC);
                _(bUNC, oXNC);
            }
            eTNC.wxXCkey = 1;
            bUNC.wxXCkey = 1;
            _(lQNC, tSNC);
            var aRNC = _v();
            _(lQNC, aRNC);
            if (_oz(z, 28, e, s, gg)) {
                aRNC.wxVkey = 1;
                var cZNC = _n('v');
                _rz(z, cZNC, 'class', 29, e, s, gg);
                var h1NC = _oz(z, 30, e, s, gg);
                _(cZNC, h1NC);
                _(aRNC, cZNC);
            }
            aRNC.wxXCkey = 1;
            _(oHNC, lQNC);
            xINC.wxXCkey = 1;
            oJNC.wxXCkey = 1;
            _(eFNC, oHNC);
            _(aDNC, eFNC);
            _(r, aDNC);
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
            var z = gz$gwx14_XC_14_2();
            var c3NC = _mz(z, 's', ['bind:loadMore', 0, 'hasMore', 1, 'loading', 1, 'noMoreText', 2, 'rootMargin', 3], [], e, s, gg);
            var l5NC = _v();
            _(c3NC, l5NC);
            var a6NC = function (e8NC, t7NC, b9NC, gg) {
                var xAOC = _v();
                _(b9NC, xAOC);
                if (_oz(z, 8, e8NC, t7NC, gg)) {
                    xAOC.wxVkey = 1;
                    var oBOC = _n('v');
                    _rz(z, oBOC, 'class', 9, e8NC, t7NC, gg);
                    _(xAOC, oBOC);
                }
                var fCOC = _n('v');
                _rz(z, fCOC, 'class', 10, e8NC, t7NC, gg);
                var cDOC = _mz(
                    z,
                    'vd',
                    ['bind:onSelectChange', 11, 'data', 1, 'hideAddressDetail', 2, 'selectAddress', 3, 'showLastTag', 4, 'showNearestTag', 5],
                    [],
                    e8NC,
                    t7NC,
                    gg
                );
                _(fCOC, cDOC);
                _(b9NC, fCOC);
                xAOC.wxXCkey = 1;
                return b9NC;
            };
            l5NC.wxXCkey = 4;
            _2z(z, 6, a6NC, e, s, gg, l5NC, 'addressInfoVo', 'index', 'siteNo');
            var o4NC = _v();
            _(c3NC, o4NC);
            if (_oz(z, 17, e, s, gg)) {
                o4NC.wxVkey = 1;
                var hEOC = _n('v');
                _rz(z, hEOC, 'class', 18, e, s, gg);
                var oFOC = _oz(z, 19, e, s, gg);
                _(hEOC, oFOC);
                _(o4NC, hEOC);
            }
            var cGOC = _v();
            _(c3NC, cGOC);
            var oHOC = function (aJOC, lIOC, tKOC, gg) {
                var bMOC = _n('v');
                _rz(z, bMOC, 'class', 23, aJOC, lIOC, gg);
                _(tKOC, bMOC);
                var oNOC = _mz(z, 'vd', ['bind:onSelectChange', 24, 'data', 1, 'hideAddressDetail', 2, 'selectAddress', 3, 'showLastTag', 4], [], aJOC, lIOC, gg);
                _(tKOC, oNOC);
                return tKOC;
            };
            cGOC.wxXCkey = 4;
            _2z(z, 21, oHOC, e, s, gg, cGOC, 'addressInfoVo', 'index', 'siteNo');
            o4NC.wxXCkey = 1;
            _(r, c3NC);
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
            var z = gz$gwx14_XC_14_3();
            var oPOC = _n('r');
            _rz(z, oPOC, 'style', 0, e, s, gg);
            var cROC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oPOC, cROC);
            var hSOC = _n('v');
            _rz(z, hSOC, 'class', 2, e, s, gg);
            var oVOC = _n('v');
            _rz(z, oVOC, 'class', 3, e, s, gg);
            var lWOC = _mz(z, 'eg', ['bind:onSearch', 4, 'placeholder', 1, 'placeholderStyle', 2], [], e, s, gg);
            _(oVOC, lWOC);
            _(hSOC, oVOC);
            var oTOC = _v();
            _(hSOC, oTOC);
            if (_oz(z, 7, e, s, gg)) {
                oTOC.wxVkey = 1;
                var aXOC = _mz(z, 'v', ['bindtap', 8, 'class', 1, 'style', 2], [], e, s, gg);
                var tYOC = _oz(z, 11, e, s, gg);
                _(aXOC, tYOC);
                var eZOC = _n('v');
                _rz(z, eZOC, 'class', 12, e, s, gg);
                var b1OC = _oz(z, 13, e, s, gg);
                _(eZOC, b1OC);
                _(aXOC, eZOC);
                _(oTOC, aXOC);
            }
            var cUOC = _v();
            _(hSOC, cUOC);
            if (_oz(z, 14, e, s, gg)) {
                cUOC.wxVkey = 1;
                var o2OC = _n('v');
                _rz(z, o2OC, 'class', 15, e, s, gg);
                var x3OC = _mz(
                    z,
                    'vj',
                    ['bind:onLoadData', 16, 'bind:onSelectChange', 1, 'canEdit', 2, 'hasMore', 3, 'hideAddressDetail', 4, 'list', 5, 'selectAddress', 6, 'topList', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(o2OC, x3OC);
                _(cUOC, o2OC);
            }
            oTOC.wxXCkey = 1;
            cUOC.wxXCkey = 1;
            cUOC.wxXCkey = 3;
            _(oPOC, hSOC);
            var fQOC = _v();
            _(oPOC, fQOC);
            if (_oz(z, 24, e, s, gg)) {
                fQOC.wxVkey = 1;
                var o4OC = _n('v');
                _rz(z, o4OC, 'class', 25, e, s, gg);
                var f5OC = _mz(z, 'bw', ['hintText', 26, 'type', 1], [], e, s, gg);
                _(o4OC, f5OC);
                _(fQOC, o4OC);
            }
            var c6OC = _n('t');
            _(oPOC, c6OC);
            var h7OC = _n('an');
            _rz(z, h7OC, 'id', 28, e, s, gg);
            _(oPOC, h7OC);
            fQOC.wxXCkey = 1;
            fQOC.wxXCkey = 3;
            _(r, oPOC);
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
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx14_XC_14';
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
    $gwx14_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/b/a/a.wxml'] = [$gwx14_XC_14, './packageToC/b/a/a.wxml'];
} else {
    __wxAppCode__['packageToC/b/a/a.wxml'] = $gwx14_XC_14('./packageToC/b/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/b/b/a.wxml'] = [$gwx14_XC_14, './packageToC/b/b/a.wxml'];
} else {
    __wxAppCode__['packageToC/b/b/a.wxml'] = $gwx14_XC_14('./packageToC/b/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/mentionAdress/mentionAdress.wxml'] = [$gwx14_XC_14, './packageToC/pages/mentionAdress/mentionAdress.wxml'];
} else {
    __wxAppCode__['packageToC/pages/mentionAdress/mentionAdress.wxml'] = $gwx14_XC_14('./packageToC/pages/mentionAdress/mentionAdress.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/b/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gyb{align-items:center;background-color:#fff;display:flex;padding:',
            [0, 32],
            ';position:relative;width:100%}\n.',
            [1],
            'gyb .',
            [1],
            'dd{display:flex;flex:1;margin-left:',
            [0, 24],
            ';overflow:hidden}\n.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'gyc{border-radius:',
            [0, 4],
            ';flex-shrink:0;height:',
            [0, 168],
            ';margin-right:',
            [0, 16],
            ';overflow:hidden;width:',
            [0, 168],
            '}\n.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'gio{flex:1;width:',
            [0, 100],
            '}\n.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 44],
            ';margin-top:',
            [0, -6],
            ';white-space:nowrap}\n.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'ah-,.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'j2{overflow:hidden;text-overflow:ellipsis}\n.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'ah-{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#9c9c9c;display:-webkit-box;font-size:',
            [0, 26],
            ';height:',
            [0, 76],
            ';line-height:',
            [0, 38],
            ';margin-top:',
            [0, 10],
            ';white-space:normal;word-break:break-all}\n.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'euw{color:#58505b;font-size:',
            [0, 28],
            ';height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            ';margin-top:',
            [0, 14],
            ';overflow:hidden}\n.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'frt{align-items:center;display:flex;justify-content:space-between;line-height:1;margin-top:',
            [0, 14],
            '}\n.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'frt .',
            [1],
            'a01{display:inline-flex}\n.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'frt .',
            [1],
            'bo4{color:#151516;font-size:',
            [0, 26],
            '}\n.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'frt .',
            [1],
            'ffz,.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'frt .',
            [1],
            'gyd{border:',
            [0, 2],
            ' solid rgba(255,103,34,.4);border-radius:',
            [0, 4],
            ';color:#ff6722;display:inline-block;font-size:',
            [0, 24],
            ';margin-right:',
            [0, 16],
            ';padding:',
            [0, 3],
            ' 0;text-align:center;vertical-align:initial;width:',
            [0, 112],
            '}\n.',
            [1],
            'gyb .',
            [1],
            'dd .',
            [1],
            'frt .',
            [1],
            'ffz{border:',
            [0, 2],
            ' solid rgba(7,193,96,.4);color:#07c160}\n'
        ],
        undefined,
        {
            path: './packageToC/b/a/a.wxss'
        }
    );
    __wxAppCode__['packageToC/b/b/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'h9{background-color:#f5f5f5;height:1px;margin:auto}\n.',
            [1],
            'gye{background:#fff;color:#ff6722;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'a_5 + .',
            [1],
            'gye{margin-top:',
            [0, 20],
            '}\n'
        ],
        undefined,
        {
            path: './packageToC/b/b/a.wxss'
        }
    );
    __wxAppCode__['packageToC/pages/mentionAdress/mentionAdress.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\nbody{background:#f5f5f5}\n.',
            [1],
            'aea + .',
            [1],
            'a_3{border-top:1px solid #f5f5f5}\n.',
            [1],
            'a68{position:relative}\n.',
            [1],
            'a68 .',
            [1],
            'g5j{align-items:center;background-color:#fff9e4;color:#ff6722;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 70],
            ';justify-content:space-between;left:0;padding:0 ',
            [0, 24],
            ';position:-webkit-sticky;position:sticky;top:0;width:100%;z-index:99}\n.',
            [1],
            'a68 .',
            [1],
            'g5j .',
            [1],
            'g5k{color:#9c9c9c}\n.',
            [1],
            'a68 .',
            [1],
            'a_3{overflow:hidden}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToC/pages/mentionAdress/mentionAdress.wxss:1:121)',
        {
            path: './packageToC/pages/mentionAdress/mentionAdress.wxss'
        }
    );
}
