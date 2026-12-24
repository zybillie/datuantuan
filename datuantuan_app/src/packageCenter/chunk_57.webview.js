$gwx8_XC_63 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_63 || [];
        function gz$gwx8_XC_63_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_63_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_63_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_63_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'ERP授权列表']);
                Z([3, 'c22']);
                Z([3, '1. ERP会获取您所有订单和客户信息，为了您的数据安全，请只选择一家ERP进行授权']);
                Z([3, '2. ERP主要用于管理您自营商品的库存、发货等，若您的供货商以发货等名义让您授权，请坚决拒绝，可邀请供货商使用“供货商”功能']);
                Z([3, 'goToGuide']);
                Z([3, 'supplier-intro-entry']);
                Z([3, '点击查看供货商功能']);
                Z([3, 'c24']);
                Z([3, 'j2']);
                Z([3, '名称']);
                Z([3, 'd1']);
                Z([3, '授权时间']);
                Z([3, 'm']);
                Z([3, '操作']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'erpAuthList']], [3, 'length']],
                    [1, 0]
                ]);
                Z([3, 'c23']);
                Z([[7], [3, 'erpAuthList']]);
                Z([3, 'index']);
                Z([3, 'c25']);
                Z(z[9]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'appName']]]);
                Z(z[11]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'authorizedAt']]]);
                Z([3, 'handleCancelAuth']);
                Z(z[13]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([3, '取消授权']);
                Z([3, 'tt']);
                Z([3, '暂无授权ERP']);
                Z([3, 'default']);
                Z([3, 'c26']);
                Z([3, '_authCancel']);
                Z([3, 'c27']);
                Z([3, ' 确定取消']);
                Z([3, 'nbsp']);
                Z([a, [3, ' '], [[6], [[7], [3, 'curItem']], [3, 'appName']], [3, ' ']]);
                Z([3, '的授权？ ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_63_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_63_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_63 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_63 = true;
        var x = ['./packageCenter/pages/erpAuthManage/erpAuthManage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_63_1();
            var oL9F = _n('r');
            _rz(z, oL9F, 'style', 0, e, s, gg);
            var oN9F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oL9F, oN9F);
            var fO9F = _n('v');
            _rz(z, fO9F, 'class', 2, e, s, gg);
            var cP9F = _n('v');
            var hQ9F = _oz(z, 3, e, s, gg);
            _(cP9F, hQ9F);
            _(fO9F, cP9F);
            var oR9F = _n('v');
            var cS9F = _oz(z, 4, e, s, gg);
            _(oR9F, cS9F);
            var oT9F = _mz(z, 'text', ['bindtap', 5, 'class', 1], [], e, s, gg);
            var lU9F = _oz(z, 7, e, s, gg);
            _(oT9F, lU9F);
            _(oR9F, oT9F);
            _(fO9F, oR9F);
            _(oL9F, fO9F);
            var aV9F = _n('v');
            _rz(z, aV9F, 'class', 8, e, s, gg);
            var tW9F = _n('v');
            _rz(z, tW9F, 'class', 9, e, s, gg);
            var eX9F = _oz(z, 10, e, s, gg);
            _(tW9F, eX9F);
            _(aV9F, tW9F);
            var bY9F = _n('v');
            _rz(z, bY9F, 'class', 11, e, s, gg);
            var oZ9F = _oz(z, 12, e, s, gg);
            _(bY9F, oZ9F);
            _(aV9F, bY9F);
            var x19F = _n('v');
            _rz(z, x19F, 'class', 13, e, s, gg);
            var o29F = _oz(z, 14, e, s, gg);
            _(x19F, o29F);
            _(aV9F, x19F);
            _(oL9F, aV9F);
            var xM9F = _v();
            _(oL9F, xM9F);
            if (_oz(z, 15, e, s, gg)) {
                xM9F.wxVkey = 1;
                var f39F = _n('v');
                _rz(z, f39F, 'class', 16, e, s, gg);
                var c49F = _v();
                _(f39F, c49F);
                var h59F = function (c79F, o69F, o89F, gg) {
                    var a09F = _n('v');
                    _rz(z, a09F, 'class', 19, c79F, o69F, gg);
                    var tA0F = _n('v');
                    _rz(z, tA0F, 'class', 20, c79F, o69F, gg);
                    var eB0F = _oz(z, 21, c79F, o69F, gg);
                    _(tA0F, eB0F);
                    _(a09F, tA0F);
                    var bC0F = _n('v');
                    _rz(z, bC0F, 'class', 22, c79F, o69F, gg);
                    var oD0F = _oz(z, 23, c79F, o69F, gg);
                    _(bC0F, oD0F);
                    _(a09F, bC0F);
                    var xE0F = _mz(z, 'v', ['bindtap', 24, 'class', 1, 'data-idx', 2, 'data-item', 3], [], c79F, o69F, gg);
                    var oF0F = _oz(z, 28, c79F, o69F, gg);
                    _(xE0F, oF0F);
                    _(a09F, xE0F);
                    _(o89F, a09F);
                    return o89F;
                };
                c49F.wxXCkey = 2;
                _2z(z, 17, h59F, e, s, gg, c49F, 'item', 'index', 'index');
                _(xM9F, f39F);
                var fG0F = _n('t');
                _(xM9F, fG0F);
            } else {
                xM9F.wxVkey = 2;
                var cH0F = _n('v');
                _rz(z, cH0F, 'class', 29, e, s, gg);
                var hI0F = _mz(z, 'bw', ['hintText', 30, 'type', 1], [], e, s, gg);
                _(cH0F, hI0F);
                _(xM9F, cH0F);
            }
            var oJ0F = _mz(z, 'i', ['wxModal', -1, 'contentClass', 32, 'id', 1], [], e, s, gg);
            var cK0F = _n('v');
            _rz(z, cK0F, 'class', 34, e, s, gg);
            var oL0F = _oz(z, 35, e, s, gg);
            _(cK0F, oL0F);
            var lM0F = _n('text');
            _rz(z, lM0F, 'space', 36, e, s, gg);
            var aN0F = _oz(z, 37, e, s, gg);
            _(lM0F, aN0F);
            _(cK0F, lM0F);
            var tO0F = _oz(z, 38, e, s, gg);
            _(cK0F, tO0F);
            _(oJ0F, cK0F);
            _(oL9F, oJ0F);
            xM9F.wxXCkey = 1;
            xM9F.wxXCkey = 3;
            xM9F.wxXCkey = 3;
            _(r, oL9F);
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
                g = '$gwx8_XC_63';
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
    $gwx8_XC_63();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/erpAuthManage/erpAuthManage.wxml'] = [$gwx8_XC_63, './packageCenter/pages/erpAuthManage/erpAuthManage.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/erpAuthManage/erpAuthManage.wxml'] = $gwx8_XC_63('./packageCenter/pages/erpAuthManage/erpAuthManage.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/erpAuthManage/erpAuthManage.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'c22{background-color:#fff9e4;color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';padding:',
            [0, 18],
            ' ',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'c22 wx-text{color:#9c9c9c;margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'c23,.',
            [1],
            'c24,.',
            [1],
            'c25{background-color:#fff;width:100%}\n.',
            [1],
            'c24,.',
            [1],
            'c25{align-items:center;color:#151516;display:flex;font-size:',
            [0, 30],
            ';line-height:',
            [0, 38],
            ';min-height:',
            [0, 96],
            ';padding:',
            [0, 24],
            ' 0 ',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'c24 .',
            [1],
            'j2,.',
            [1],
            'c25 .',
            [1],
            'j2{width:',
            [0, 192],
            '}\n.',
            [1],
            'c24 .',
            [1],
            'd1,.',
            [1],
            'c24 .',
            [1],
            'j2,.',
            [1],
            'c25 .',
            [1],
            'd1,.',
            [1],
            'c25 .',
            [1],
            'j2{align-items:center;display:flex;flex-shrink:0}\n.',
            [1],
            'c24 .',
            [1],
            'd1,.',
            [1],
            'c25 .',
            [1],
            'd1{margin-left:',
            [0, 64],
            ';width:',
            [0, 326],
            '}\n.',
            [1],
            'c24 .',
            [1],
            'm,.',
            [1],
            'c25 .',
            [1],
            'm{align-items:center;display:flex;flex-grow:1}\n.',
            [1],
            'c25{border-top:1px solid rgba(0,0,0,.03);font-size:',
            [0, 26],
            '}\n.',
            [1],
            'c25 .',
            [1],
            'm{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'c26{align-items:center;display:flex;min-height:',
            [0, 158],
            ';padding:',
            [0, 48],
            ' ',
            [0, 32],
            '!important}\n.',
            [1],
            'c26 .',
            [1],
            'c27{color:#151516;font-size:',
            [0, 34],
            ';font-weight:400;line-height:',
            [0, 46],
            ';text-align:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/erpAuthManage/erpAuthManage.wxss:1:235)',
        {
            path: './packageCenter/pages/erpAuthManage/erpAuthManage.wxss'
        }
    );
}
