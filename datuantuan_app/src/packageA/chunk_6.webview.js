$gwx6_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_15 || [];
        function gz$gwx6_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'r5']);
                Z([3, 'handleSelectGoods']);
                Z([3, 'a8x']);
                Z([3, 'byy']);
                Z([[7], [3, 'isSelected']]);
                Z([3, 't byz']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'title']]]);
                Z([[7], [3, 'isPageItem']]);
                Z([3, 'handleDetail']);
                Z([3, 'by0']);
                Z([3, 'im']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isOnlyShow']]
                ]);
                Z(z[3]);
                Z([3, 'handleMove']);
                Z([
                    a,
                    [3, 'by1 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isFirst']],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z([3, 'up']);
                Z([3, '上移']);
                Z(z[13]);
                Z([
                    a,
                    z[14][1],
                    [
                        [2, '?:'],
                        [[7], [3, 'isLast']],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z([3, 'down']);
                Z([3, '下移']);
                Z(z[13]);
                Z([a, z[14][1], z[14][2]]);
                Z([3, 'top']);
                Z([3, '置顶']);
                Z([3, 'handleClick']);
                Z([3, 'adc']);
                Z([3, 'dh']);
                Z([3, 'g5']);
                Z([3, '¥']);
                Z([a, [[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'fmtPrice']]]);
                Z([3, 'by2']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'ActivityStatus']], [3, 'PREVIEW']]
                ]);
                Z([3, 'e2']);
                Z([3, '未发布']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'ActivityStatus']], [3, 'STOPPED']]
                ]);
                Z([3, 'e3']);
                Z([3, '已结束']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'ActivityStatus']], [3, 'DELETE']]
                ]);
                Z(z[36]);
                Z([3, '已删除']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'status']],
                    [[6], [[7], [3, 'ActivityStatus']], [3, 'NOT_STARTED']]
                ]);
                Z([3, 'e4']);
                Z([3, '未开始']);
                Z([3, '正在跟团中']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'redPacketGroup']],
                    [[6], [[7], [3, 'discountInfoList']], [3, 'length']]
                ]);
                Z([3, 'adg']);
                Z([[6], [[7], [3, 'item']], [3, 'redPacketGroup']]);
                Z([3, 'abm gz']);
                Z([3, 'couponItem']);
                Z([[7], [3, 'discountInfoList']]);
                Z([3, 'index']);
                Z([
                    a,
                    [3, 'abm j0 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'couponItem']], [3, 'isFirstRedPacket']],
                        [1, 'by3'],
                        [1, '']
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'couponItem']], [3, 'discountDesc']]]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'displayImageList']],
                    [[6], [[6], [[7], [3, 'item']], [3, 'displayImageList']], [3, 'length']]
                ]);
                Z([3, 'e9']);
                Z([3, 'goodsImg']);
                Z([[6], [[7], [3, 'item']], [3, 'displayImageList']]);
                Z(z[51]);
                Z([3, 'sk']);
                Z([3, 'by4']);
                Z([3, 'aspectFill']);
                Z([3, '318']);
                Z([[6], [[7], [3, 'goodsImg']], [3, 'picUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'goodsImg']], [3, 'type']],
                        [[6], [[7], [3, 'feedsImgDisplayType']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'goodsImg']], [3, 'picUrl']]
                ]);
                Z([3, 'ea']);
                Z([[7], [3, 'playIcon']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1;
        }
        function gz$gwx6_XC_15_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hidePanel']);
                Z([[7], [3, 'showPanel']]);
                Z([a, [3, '已选'], [[6], [[7], [3, 'selectList']], [3, 'length']], [3, '个团购']]);
                Z([3, 'b0k']);
                Z([3, 'scroll-container']);
                Z([3, 'body']);
                Z(z[2][2]);
                Z([[7], [3, 'selectList']]);
                Z([3, 'index']);
                Z([3, 'abe']);
                Z([3, 'handleMove']);
                Z([3, 'handleSelectGoods']);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [
                        [2, '-'],
                        [[6], [[7], [3, 'selectList']], [3, 'length']],
                        [1, 1]
                    ]
                ]);
                Z([[7], [3, 'isOnlyShow']]);
                Z([[6], [[7], [3, 'goodsMap']], [[7], [3, 'item']]]);
                Z([3, 'tt']);
                Z([3, '暂无团购']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_2);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_15 = true;
        var x = ['./packageA/a/b/a.wxml', './packageA/a/f/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_15_1();
            var lI4B = _n('v');
            _rz(z, lI4B, 'class', 0, e, s, gg);
            var aJ4B = _mz(z, 'v', ['bindtap', 1, 'class', 1], [], e, s, gg);
            var eL4B = _n('v');
            _rz(z, eL4B, 'class', 3, e, s, gg);
            var bM4B = _n('m');
            _rz(z, bM4B, 'select', 4, e, s, gg);
            _(eL4B, bM4B);
            var oN4B = _n('v');
            _rz(z, oN4B, 'class', 5, e, s, gg);
            var xO4B = _oz(z, 6, e, s, gg);
            _(oN4B, xO4B);
            _(eL4B, oN4B);
            _(aJ4B, eL4B);
            var tK4B = _v();
            _(aJ4B, tK4B);
            if (_oz(z, 7, e, s, gg)) {
                tK4B.wxVkey = 1;
                var oP4B = _mz(z, 'v', ['catchtap', 8, 'class', 1], [], e, s, gg);
                var fQ4B = _n('v');
                _rz(z, fQ4B, 'class', 10, e, s, gg);
                _(oP4B, fQ4B);
                _(tK4B, oP4B);
            } else if (_oz(z, 11, e, s, gg)) {
                tK4B.wxVkey = 2;
                var cR4B = _n('v');
                _rz(z, cR4B, 'class', 12, e, s, gg);
                var hS4B = _mz(z, 'v', ['catchtap', 13, 'class', 1, 'data-type', 2], [], e, s, gg);
                var oT4B = _oz(z, 16, e, s, gg);
                _(hS4B, oT4B);
                _(cR4B, hS4B);
                var cU4B = _mz(z, 'v', ['catchtap', 17, 'class', 1, 'data-type', 2], [], e, s, gg);
                var oV4B = _oz(z, 20, e, s, gg);
                _(cU4B, oV4B);
                _(cR4B, cU4B);
                var lW4B = _mz(z, 'v', ['catchtap', 21, 'class', 1, 'data-type', 2], [], e, s, gg);
                var aX4B = _oz(z, 24, e, s, gg);
                _(lW4B, aX4B);
                _(cR4B, lW4B);
                _(tK4B, cR4B);
            }
            tK4B.wxXCkey = 1;
            _(lI4B, aJ4B);
            var tY4B = _mz(z, 'v', ['bindtap', 25, 'class', 1], [], e, s, gg);
            var o24B = _n('v');
            _rz(z, o24B, 'class', 27, e, s, gg);
            var x34B = _n('v');
            _rz(z, x34B, 'class', 28, e, s, gg);
            var o44B = _n('text');
            var f54B = _oz(z, 29, e, s, gg);
            _(o44B, f54B);
            _(x34B, o44B);
            var c64B = _oz(z, 30, e, s, gg);
            _(x34B, c64B);
            _(o24B, x34B);
            var h74B = _n('v');
            _rz(z, h74B, 'class', 31, e, s, gg);
            var o84B = _v();
            _(h74B, o84B);
            if (_oz(z, 32, e, s, gg)) {
                o84B.wxVkey = 1;
                var c94B = _n('text');
                _rz(z, c94B, 'class', 33, e, s, gg);
                var o04B = _oz(z, 34, e, s, gg);
                _(c94B, o04B);
                _(o84B, c94B);
            } else if (_oz(z, 35, e, s, gg)) {
                o84B.wxVkey = 2;
                var lA5B = _n('text');
                _rz(z, lA5B, 'class', 36, e, s, gg);
                var aB5B = _oz(z, 37, e, s, gg);
                _(lA5B, aB5B);
                _(o84B, lA5B);
            } else if (_oz(z, 38, e, s, gg)) {
                o84B.wxVkey = 3;
                var tC5B = _n('text');
                _rz(z, tC5B, 'class', 39, e, s, gg);
                var eD5B = _oz(z, 40, e, s, gg);
                _(tC5B, eD5B);
                _(o84B, tC5B);
            } else if (_oz(z, 41, e, s, gg)) {
                o84B.wxVkey = 4;
                var bE5B = _n('text');
                _rz(z, bE5B, 'class', 42, e, s, gg);
                var oF5B = _oz(z, 43, e, s, gg);
                _(bE5B, oF5B);
                _(o84B, bE5B);
            } else {
                o84B.wxVkey = 5;
                var xG5B = _n('text');
                var oH5B = _oz(z, 44, e, s, gg);
                _(xG5B, oH5B);
                _(o84B, xG5B);
            }
            o84B.wxXCkey = 1;
            _(o24B, h74B);
            _(tY4B, o24B);
            var eZ4B = _v();
            _(tY4B, eZ4B);
            if (_oz(z, 45, e, s, gg)) {
                eZ4B.wxVkey = 1;
                var fI5B = _n('v');
                _rz(z, fI5B, 'class', 46, e, s, gg);
                var cJ5B = _v();
                _(fI5B, cJ5B);
                if (_oz(z, 47, e, s, gg)) {
                    cJ5B.wxVkey = 1;
                    var hK5B = _n('v');
                    _rz(z, hK5B, 'class', 48, e, s, gg);
                    _(cJ5B, hK5B);
                }
                var oL5B = _v();
                _(fI5B, oL5B);
                var cM5B = function (lO5B, oN5B, aP5B, gg) {
                    var eR5B = _n('v');
                    _rz(z, eR5B, 'class', 52, lO5B, oN5B, gg);
                    var bS5B = _oz(z, 53, lO5B, oN5B, gg);
                    _(eR5B, bS5B);
                    _(aP5B, eR5B);
                    return aP5B;
                };
                oL5B.wxXCkey = 2;
                _2z(z, 50, cM5B, e, s, gg, oL5B, 'couponItem', 'index', 'index');
                cJ5B.wxXCkey = 1;
                _(eZ4B, fI5B);
            }
            var b14B = _v();
            _(tY4B, b14B);
            if (_oz(z, 54, e, s, gg)) {
                b14B.wxVkey = 1;
                var oT5B = _n('v');
                _rz(z, oT5B, 'class', 55, e, s, gg);
                var xU5B = _v();
                _(oT5B, xU5B);
                var oV5B = function (cX5B, fW5B, hY5B, gg) {
                    var c15B = _n('v');
                    _rz(z, c15B, 'class', 59, cX5B, fW5B, gg);
                    var l35B = _n('j');
                    var a45B = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 60, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], cX5B, fW5B, gg);
                    _(l35B, a45B);
                    _(c15B, l35B);
                    var o25B = _v();
                    _(c15B, o25B);
                    if (_oz(z, 64, cX5B, fW5B, gg)) {
                        o25B.wxVkey = 1;
                        var t55B = _mz(z, 'g', ['externalClass', 65, 'src', 1], [], cX5B, fW5B, gg);
                        _(o25B, t55B);
                    }
                    o25B.wxXCkey = 1;
                    o25B.wxXCkey = 3;
                    _(hY5B, c15B);
                    return hY5B;
                };
                xU5B.wxXCkey = 4;
                _2z(z, 57, oV5B, e, s, gg, xU5B, 'goodsImg', 'index', 'index');
                _(b14B, oT5B);
            }
            eZ4B.wxXCkey = 1;
            b14B.wxXCkey = 1;
            b14B.wxXCkey = 3;
            _(lI4B, tY4B);
            _(r, lI4B);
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
            var z = gz$gwx6_XC_15_2();
            var b75B = _mz(z, 'p', ['bind:close', 0, 'show', 1, 'title', 1, 'titleClass', 2], [], e, s, gg);
            var o85B = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 4, 'slot', 1], [], e, s, gg);
            var x95B = _v();
            _(o85B, x95B);
            if (_oz(z, 6, e, s, gg)) {
                x95B.wxVkey = 1;
                var o05B = _v();
                _(x95B, o05B);
                var fA6B = function (hC6B, cB6B, oD6B, gg) {
                    var oF6B = _n('v');
                    _rz(z, oF6B, 'class', 9, hC6B, cB6B, gg);
                    var lG6B = _mz(
                        z,
                        'gx',
                        ['isSelected', -1, 'bind:handleMove', 10, 'bind:handleSelectGoods', 1, 'index', 2, 'isFirst', 3, 'isLast', 4, 'isOnlyShow', 5, 'item', 6],
                        [],
                        hC6B,
                        cB6B,
                        gg
                    );
                    _(oF6B, lG6B);
                    _(oD6B, oF6B);
                    return oD6B;
                };
                o05B.wxXCkey = 4;
                _2z(z, 7, fA6B, e, s, gg, o05B, 'item', 'index', 'index');
            } else {
                x95B.wxVkey = 2;
                var aH6B = _n('v');
                _rz(z, aH6B, 'class', 17, e, s, gg);
                var tI6B = _n('bw');
                _rz(z, tI6B, 'hintText', 18, e, s, gg);
                _(aH6B, tI6B);
                _(x95B, aH6B);
            }
            var eJ6B = _n('t');
            _(o85B, eJ6B);
            x95B.wxXCkey = 1;
            x95B.wxXCkey = 3;
            x95B.wxXCkey = 3;
            _(b75B, o85B);
            _(r, b75B);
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
                g = '$gwx6_XC_15';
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
    $gwx6_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/a/b/a.wxml'] = [$gwx6_XC_15, './packageA/a/b/a.wxml'];
} else {
    __wxAppCode__['packageA/a/b/a.wxml'] = $gwx6_XC_15('./packageA/a/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/a/f/a.wxml'] = [$gwx6_XC_15, './packageA/a/f/a.wxml'];
} else {
    __wxAppCode__['packageA/a/f/a.wxml'] = $gwx6_XC_15('./packageA/a/f/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageA/a/b/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'r5{background:#fff;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'a8x{height:',
            [0, 76],
            ';justify-content:space-between;padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'a8x,.',
            [1],
            'r5 .',
            [1],
            'a8x .',
            [1],
            'byy{align-items:center;display:flex}\n.',
            [1],
            'r5 .',
            [1],
            'a8x .',
            [1],
            't{color:#151516;flex-grow:1;font-size:',
            [0, 30],
            ';font-weight:700;line-height:1;margin-left:',
            [0, 8],
            ';max-width:',
            [0, 520],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'r5 .',
            [1],
            'a8x .',
            [1],
            't.',
            [1],
            'byz{margin-right:',
            [0, 6],
            ';max-width:',
            [0, 398],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'a8x .',
            [1],
            'by0{align-items:center;display:flex;height:',
            [0, 76],
            ';padding:0 ',
            [0, 24],
            ' 0 ',
            [0, 50],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'a8x .',
            [1],
            'im{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3efb.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'a8x .',
            [1],
            'by1{align-items:center;border:1px solid #9c9c9c;border-radius:',
            [0, 4],
            ';color:#58595b;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 40],
            ';margin-right:',
            [0, 16],
            ';padding:0 ',
            [0, 12],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'a8x .',
            [1],
            'by1.',
            [1],
            'ab{color:#9c9c9c}\n.',
            [1],
            'r5 .',
            [1],
            'adc{border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 16],
            ' ',
            [0, 24],
            ' ',
            [0, 26],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'dh{align-items:center;display:flex;justify-content:space-between}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'dh .',
            [1],
            'g5{color:#ff6722;font-size:',
            [0, 36],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'dh .',
            [1],
            'g5 wx-text{font-size:',
            [0, 24],
            ';line-height:1;margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'dh .',
            [1],
            'by2{color:var(--theme-color-green,#07c160);font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'dh .',
            [1],
            'by2 .',
            [1],
            'e2,.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'dh .',
            [1],
            'by2 .',
            [1],
            'e4{color:#ff6722}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'dh .',
            [1],
            'by2 .',
            [1],
            'e3{color:#9c9c9c}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'adg{align-items:center;display:flex;flex-wrap:wrap}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'adg .',
            [1],
            'abm{margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'adg .',
            [1],
            'gz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/aa4d.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:cover;height:',
            [0, 32],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 134],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'adg .',
            [1],
            'j0{align-items:center;background:#fff;border:',
            [0, 2],
            ' solid rgba(255,103,34,.5);border-radius:',
            [0, 4],
            ';color:#ff6722;display:flex;font-size:',
            [0, 22],
            ';height:',
            [0, 34],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'adg .',
            [1],
            'by3{background:#ff6722;border:none;color:#fff}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'e9{align-items:center;display:flex;margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'e9 .',
            [1],
            'sk{border-radius:',
            [0, 4],
            ';height:',
            [0, 228],
            ';margin-left:',
            [0, 8],
            ';position:relative;width:',
            [0, 228],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'e9 .',
            [1],
            'sk:first-child{margin-left:0}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'e9 .',
            [1],
            'sk .',
            [1],
            'ea{height:',
            [0, 62],
            ';left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:',
            [0, 62],
            '}\n.',
            [1],
            'r5 .',
            [1],
            'adc .',
            [1],
            'e9 .',
            [1],
            'by4{border-radius:',
            [0, 4],
            ';height:',
            [0, 228],
            ';width:',
            [0, 228],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/a/b/a.wxss:1:1112)',
        {
            path: './packageA/a/b/a.wxss'
        }
    );
    __wxAppCode__['packageA/a/f/a.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'b0k{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'scroll-container{background:#fff;max-height:calc(70vh - ',
            [0, 108],
            ');min-height:',
            [0, 450],
            '}\n.',
            [1],
            'abe{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'abe:first-child{border-top:none}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/a/f/a.wxss:1:1)',
        {
            path: './packageA/a/f/a.wxss'
        }
    );
}
