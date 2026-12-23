$gwx10_XC_47 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_47 || [];
        function gz$gwx10_XC_47_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团管理员']);
                Z([[6], [[7], [3, 'groupAdminListTemp']], [3, 'length']]);
                Z([3, 'be5']);
                Z([3, 'sticky-area']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx']]);
                Z([3, 't7']);
                Z([3, 'handleSearch']);
                Z([3, 'ar4']);
                Z([3, '搜索微信昵称/备注']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchText']]);
                Z([[6], [[7], [3, 'groupAdminList']], [3, 'length']]);
                Z([3, 'list-container']);
                Z([[7], [3, 'groupAdminList']]);
                Z([3, 'index']);
                Z([3, 'ack']);
                Z([3, 'd7n']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'isCaptain']]);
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
                Z([3, 'lq']);
                Z([3, '团管理员可以帮助您管理本团，有且只有本团的管理权限']);
                Z([3, 'tt']);
                Z([3, 'wx/ed1f.png']);
                Z([3, 'bl4']);
                Z(z[35]);
                Z([3, '暂无数据']);
                Z([1, 162]);
                Z([
                    [2, '!'],
                    [[7], [3, '$isGroupAdmin']]
                ]);
                Z([3, 'dt1']);
                Z([3, 'handleBtnsImpr']);
                Z([3, 'ha']);
                Z([3, 'gotoGroupAdminSetting']);
                Z([3, 'agb btn']);
                Z([3, '设置团管理员']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isEdit']],
                    [
                        [2, '!'],
                        [[7], [3, 'noTicket']]
                    ]
                ]);
                Z([3, 'gx btn']);
                Z([3, 'share']);
                Z([3, ' 邀请团管理员 ']);
                Z([3, 'handleInviteWithoutAuth']);
                Z([3, 'gx btn b']);
                Z([3, '邀请团管理员']);
                Z([3, 'd7t']);
                Z(z[37]);
                Z([3, '']);
                Z([3, 'search']);
                Z([3, 't']);
                Z([3, '暂未设置团管理员']);
                Z(z[35]);
                Z([3, '团管理员可帮助您管理本团，有且只有本团的管理权限']);
                Z(z[43]);
                Z(z[45]);
                Z(z[47]);
                Z(z[48]);
                Z(z[49]);
                Z(z[50]);
                Z(z[51]);
                Z(z[52]);
                Z(z[56]);
                Z(z[54]);
                Z(z[55]);
                Z(z[56]);
                Z([[7], [3, 'showInviteToast']]);
                Z([3, 'd7u']);
                Z([3, 'wx/231a.png']);
                Z([3, 'd7v']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_47 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_47 = true;
        var x = ['./packageCreate/pages/groupAdminList/groupAdminList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_47_1();
            var oFTF = _n('r');
            _rz(z, oFTF, 'style', 0, e, s, gg);
            var fITF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oFTF, fITF);
            var xGTF = _v();
            _(oFTF, xGTF);
            if (_oz(z, 2, e, s, gg)) {
                xGTF.wxVkey = 1;
                var hKTF = _n('v');
                _rz(z, hKTF, 'class', 3, e, s, gg);
                var cMTF = _mz(z, 'v', ['class', 4, 'style', 1], [], e, s, gg);
                var oNTF = _n('v');
                _rz(z, oNTF, 'class', 6, e, s, gg);
                var lOTF = _mz(z, 'eg', ['bind:onSearch', 7, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
                _(oNTF, lOTF);
                _(cMTF, oNTF);
                _(hKTF, cMTF);
                var oLTF = _v();
                _(hKTF, oLTF);
                if (_oz(z, 12, e, s, gg)) {
                    oLTF.wxVkey = 1;
                    var aPTF = _n('v');
                    _rz(z, aPTF, 'class', 13, e, s, gg);
                    var tQTF = _v();
                    _(aPTF, tQTF);
                    var eRTF = function (oTTF, bSTF, xUTF, gg) {
                        var fWTF = _n('v');
                        _rz(z, fWTF, 'class', 16, oTTF, bSTF, gg);
                        var cXTF = _n('v');
                        _rz(z, cXTF, 'class', 17, oTTF, bSTF, gg);
                        var oZTF = _mz(z, 'j', ['externalClass', 18, 'src', 1], [], oTTF, bSTF, gg);
                        _(cXTF, oZTF);
                        var hYTF = _v();
                        _(cXTF, hYTF);
                        if (_oz(z, 20, oTTF, bSTF, gg)) {
                            hYTF.wxVkey = 1;
                            var c1TF = _n('v');
                            _rz(z, c1TF, 'class', 21, oTTF, bSTF, gg);
                            var o2TF = _oz(z, 22, oTTF, bSTF, gg);
                            _(c1TF, o2TF);
                            _(hYTF, c1TF);
                        } else if (_oz(z, 23, oTTF, bSTF, gg)) {
                            hYTF.wxVkey = 2;
                            var l3TF = _n('v');
                            _rz(z, l3TF, 'class', 24, oTTF, bSTF, gg);
                            var a4TF = _oz(z, 25, oTTF, bSTF, gg);
                            _(l3TF, a4TF);
                            _(hYTF, l3TF);
                        } else if (_oz(z, 26, oTTF, bSTF, gg)) {
                            hYTF.wxVkey = 3;
                            var t5TF = _n('v');
                            _rz(z, t5TF, 'class', 27, oTTF, bSTF, gg);
                            var e6TF = _oz(z, 28, oTTF, bSTF, gg);
                            _(t5TF, e6TF);
                            _(hYTF, t5TF);
                        }
                        hYTF.wxXCkey = 1;
                        _(fWTF, cXTF);
                        var b7TF = _n('v');
                        _rz(z, b7TF, 'class', 29, oTTF, bSTF, gg);
                        var x9TF = _n('v');
                        _rz(z, x9TF, 'class', 30, oTTF, bSTF, gg);
                        var o0TF = _oz(z, 31, oTTF, bSTF, gg);
                        _(x9TF, o0TF);
                        _(b7TF, x9TF);
                        var o8TF = _v();
                        _(b7TF, o8TF);
                        if (_oz(z, 32, oTTF, bSTF, gg)) {
                            o8TF.wxVkey = 1;
                            var fAUF = _n('v');
                            _rz(z, fAUF, 'class', 33, oTTF, bSTF, gg);
                            var cBUF = _oz(z, 34, oTTF, bSTF, gg);
                            _(fAUF, cBUF);
                            _(o8TF, fAUF);
                        }
                        o8TF.wxXCkey = 1;
                        _(fWTF, b7TF);
                        _(xUTF, fWTF);
                        return xUTF;
                    };
                    tQTF.wxXCkey = 4;
                    _2z(z, 14, eRTF, e, s, gg, tQTF, 'item', 'index', 'index');
                    _(oLTF, aPTF);
                    var hCUF = _n('v');
                    _rz(z, hCUF, 'class', 35, e, s, gg);
                    var oDUF = _oz(z, 36, e, s, gg);
                    _(hCUF, oDUF);
                    _(oLTF, hCUF);
                } else {
                    oLTF.wxVkey = 2;
                    var cEUF = _n('v');
                    _rz(z, cEUF, 'class', 37, e, s, gg);
                    var oFUF = _mz(z, 'a', ['src', 38, 'vClass', 1], [], e, s, gg);
                    _(cEUF, oFUF);
                    var lGUF = _n('v');
                    _rz(z, lGUF, 'class', 40, e, s, gg);
                    var aHUF = _oz(z, 41, e, s, gg);
                    _(lGUF, aHUF);
                    _(cEUF, lGUF);
                    _(oLTF, cEUF);
                }
                oLTF.wxXCkey = 1;
                oLTF.wxXCkey = 3;
                oLTF.wxXCkey = 3;
                _(xGTF, hKTF);
                var tIUF = _n('t');
                _rz(z, tIUF, 'deltaHeight', 42, e, s, gg);
                _(xGTF, tIUF);
                var cJTF = _v();
                _(xGTF, cJTF);
                if (_oz(z, 43, e, s, gg)) {
                    cJTF.wxVkey = 1;
                    var eJUF = _n('v');
                    _rz(z, eJUF, 'class', 44, e, s, gg);
                    var bKUF = _n('e');
                    _rz(z, bKUF, 'bind:onImpr', 45, e, s, gg);
                    var oLUF = _n('v');
                    _rz(z, oLUF, 'class', 46, e, s, gg);
                    var oNUF = _mz(z, 'v', ['bindtap', 47, 'class', 1], [], e, s, gg);
                    var fOUF = _oz(z, 49, e, s, gg);
                    _(oNUF, fOUF);
                    _(oLUF, oNUF);
                    var xMUF = _v();
                    _(oLUF, xMUF);
                    if (_oz(z, 50, e, s, gg)) {
                        xMUF.wxVkey = 1;
                        var cPUF = _mz(z, 'button', ['plain', -1, 'class', 51, 'openType', 1], [], e, s, gg);
                        var hQUF = _oz(z, 53, e, s, gg);
                        _(cPUF, hQUF);
                        _(xMUF, cPUF);
                    } else {
                        xMUF.wxVkey = 2;
                        var oRUF = _mz(z, 'v', ['bindtap', 54, 'class', 1], [], e, s, gg);
                        var cSUF = _oz(z, 56, e, s, gg);
                        _(oRUF, cSUF);
                        _(xMUF, oRUF);
                    }
                    xMUF.wxXCkey = 1;
                    _(bKUF, oLUF);
                    _(eJUF, bKUF);
                    var oTUF = _n('t');
                    _(eJUF, oTUF);
                    _(cJTF, eJUF);
                }
                cJTF.wxXCkey = 1;
                cJTF.wxXCkey = 3;
            } else {
                xGTF.wxVkey = 2;
                var lUUF = _n('v');
                _rz(z, lUUF, 'class', 57, e, s, gg);
                var aVUF = _n('v');
                _rz(z, aVUF, 'class', 58, e, s, gg);
                var tWUF = _mz(z, 'bw', ['hintText', 59, 'type', 1], [], e, s, gg);
                var bYUF = _n('v');
                _rz(z, bYUF, 'class', 61, e, s, gg);
                var oZUF = _oz(z, 62, e, s, gg);
                _(bYUF, oZUF);
                _(tWUF, bYUF);
                var x1UF = _n('v');
                _rz(z, x1UF, 'class', 63, e, s, gg);
                var o2UF = _oz(z, 64, e, s, gg);
                _(x1UF, o2UF);
                _(tWUF, x1UF);
                var eXUF = _v();
                _(tWUF, eXUF);
                if (_oz(z, 65, e, s, gg)) {
                    eXUF.wxVkey = 1;
                    var f3UF = _n('e');
                    _rz(z, f3UF, 'bind:onImpr', 66, e, s, gg);
                    var h5UF = _mz(z, 'v', ['bindtap', 67, 'class', 1], [], e, s, gg);
                    var o6UF = _oz(z, 69, e, s, gg);
                    _(h5UF, o6UF);
                    _(f3UF, h5UF);
                    var c4UF = _v();
                    _(f3UF, c4UF);
                    if (_oz(z, 70, e, s, gg)) {
                        c4UF.wxVkey = 1;
                        var c7UF = _mz(z, 'button', ['plain', -1, 'class', 71, 'openType', 1], [], e, s, gg);
                        var o8UF = _oz(z, 73, e, s, gg);
                        _(c7UF, o8UF);
                        _(c4UF, c7UF);
                    } else {
                        c4UF.wxVkey = 2;
                        var l9UF = _mz(z, 'v', ['bindtap', 74, 'class', 1], [], e, s, gg);
                        var a0UF = _oz(z, 76, e, s, gg);
                        _(l9UF, a0UF);
                        _(c4UF, l9UF);
                    }
                    c4UF.wxXCkey = 1;
                    _(eXUF, f3UF);
                }
                eXUF.wxXCkey = 1;
                eXUF.wxXCkey = 3;
                _(aVUF, tWUF);
                _(lUUF, aVUF);
                _(xGTF, lUUF);
            }
            var oHTF = _v();
            _(oFTF, oHTF);
            if (_oz(z, 77, e, s, gg)) {
                oHTF.wxVkey = 1;
                var tAVF = _n('v');
                _rz(z, tAVF, 'class', 78, e, s, gg);
                var eBVF = _mz(z, 'a', ['src', 79, 'vClass', 1], [], e, s, gg);
                _(tAVF, eBVF);
                _(oHTF, tAVF);
            }
            xGTF.wxXCkey = 1;
            xGTF.wxXCkey = 3;
            xGTF.wxXCkey = 3;
            oHTF.wxXCkey = 1;
            oHTF.wxXCkey = 3;
            _(r, oFTF);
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
                g = '$gwx10_XC_47';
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
    $gwx10_XC_47();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/groupAdminList/groupAdminList.wxml'] = [$gwx10_XC_47, './packageCreate/pages/groupAdminList/groupAdminList.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/groupAdminList/groupAdminList.wxml'] = $gwx10_XC_47('./packageCreate/pages/groupAdminList/groupAdminList.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/groupAdminList/groupAdminList.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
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
            'btn.',
            [1],
            'b{opacity:.5}\n.',
            [1],
            'be5 .',
            [1],
            'list-container{background-color:#fff}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'ack{border-bottom:1px solid rgba(0,0,0,.03);display:flex;margin:0 ',
            [0, 24],
            ';padding:',
            [0, 24],
            ' 0}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'ack .',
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
            'ack .',
            [1],
            'd7n .',
            [1],
            'h,.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'ack .',
            [1],
            'd7n wx-image{border-radius:',
            [0, 8],
            ';display:block;height:100%;width:100%}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'ack .',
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
            'ack .',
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
            'ack .',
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
            'ack .',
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
            'ack .',
            [1],
            'd7r{display:flex;flex-flow:1;flex-direction:column;justify-content:center;margin-top:',
            [0, -6],
            '}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'ack .',
            [1],
            'd7r .',
            [1],
            'rt{max-width:',
            [0, 594],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'be5 .',
            [1],
            'list-container .',
            [1],
            'ack .',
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
            'ack .',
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
            'lq{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 40],
            ';padding:',
            [0, 24],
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
            'dt1{background-color:#fff;bottom:0;left:0;position:fixed;width:100%}\n.',
            [1],
            'dt1 .',
            [1],
            'ha{display:flex;justify-content:space-between;padding:',
            [0, 24],
            '}\n.',
            [1],
            'dt1 .',
            [1],
            'ha .',
            [1],
            'agb{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'dt1 .',
            [1],
            'ha .',
            [1],
            'agb,.',
            [1],
            'dt1 .',
            [1],
            'ha .',
            [1],
            'gx{border:1px solid var(--theme-color-green,#07c160)}\n.',
            [1],
            'dt1 .',
            [1],
            'ha .',
            [1],
            'gx{background-color:var(--theme-color-green,#07c160);color:#fff}\n.',
            [1],
            'd7t{background-color:#fff;display:flex;flex-direction:column;height:100vh;left:0;line-height:1;position:fixed;text-align:center;top:0;width:100vw}\n.',
            [1],
            'd7t wx-button,.',
            [1],
            'd7t wx-v,.',
            [1],
            'd7t wx-view{margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'd7t .',
            [1],
            'bl4{display:block;height:',
            [0, 260],
            ';width:',
            [0, 260],
            '}\n.',
            [1],
            'd7t .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'd7t .',
            [1],
            'lq{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';width:',
            [0, 494],
            '}\n.',
            [1],
            'd7t .',
            [1],
            'agb{background-color:var(--theme-color-green,#07c160);color:#fff}\n.',
            [1],
            'd7t .',
            [1],
            'gx{border:1px solid var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'd7u{left:50%;position:fixed;top:50%;transform:translate(-50%,-50%)}\n.',
            [1],
            'd7u .',
            [1],
            'd7v{display:block;height:',
            [0, 88],
            ';width:',
            [0, 456],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/groupAdminList/groupAdminList.wxss:1:2196)',
        {
            path: './packageCreate/pages/groupAdminList/groupAdminList.wxss'
        }
    );
}
