$gwx10_XC_26 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_26 || [];
        function gz$gwx10_XC_26_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isEdit']],
                        [1, '修改'],
                        [1, '新增']
                    ],
                    [3, '门店']
                ]);
                Z([3, 'rt']);
                Z([3, 'lj']);
                Z([3, '门店名称']);
                Z([3, 'b48']);
                Z([3, '*']);
                Z([3, 'changeValue']);
                Z([3, 'right']);
                Z([3, 'storeName']);
                Z([3, '请输入门店名称']);
                Z([3, 'v4']);
                Z([[7], [3, 'storeName']]);
                Z(z[2]);
                Z(z[3]);
                Z([3, '联系电话']);
                Z(z[5]);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z([3, 'phoneNo']);
                Z([3, '请输入联系电话']);
                Z(z[11]);
                Z([3, 'number']);
                Z([[7], [3, 'phoneNo']]);
                Z([3, 'getNearAddress']);
                Z(z[2]);
                Z(z[3]);
                Z([3, '位置']);
                Z(z[5]);
                Z(z[6]);
                Z([3, 'dub right']);
                Z([[7], [3, 'provinceName']]);
                Z([3, 'cx1']);
                Z([a, [[7], [3, 'provinceName']], [[7], [3, 'cityName']], [[7], [3, 'districtName']]]);
                Z(z[11]);
                Z([3, '请输入门店位置']);
                Z([3, 'duc']);
                Z(z[2]);
                Z(z[3]);
                Z([3, '详细地址']);
                Z(z[5]);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z([3, 'shippingAddress']);
                Z([3, '请输入详细地址']);
                Z(z[11]);
                Z([[7], [3, 'shippingAddress']]);
                Z([3, 'handleConfirm']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_26 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_26 = true;
        var x = ['./packageCreate/pages/addStore/addStore.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_26_1();
            var o8IE = _n('r');
            _rz(z, o8IE, 'style', 0, e, s, gg);
            var f9IE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o8IE, f9IE);
            var c0IE = _n('v');
            _rz(z, c0IE, 'class', 2, e, s, gg);
            var hAJE = _n('v');
            _rz(z, hAJE, 'class', 3, e, s, gg);
            var oBJE = _oz(z, 4, e, s, gg);
            _(hAJE, oBJE);
            var cCJE = _n('text');
            _rz(z, cCJE, 'class', 5, e, s, gg);
            var oDJE = _oz(z, 6, e, s, gg);
            _(cCJE, oDJE);
            _(hAJE, cCJE);
            _(c0IE, hAJE);
            var lEJE = _mz(z, 'input', ['bindinput', 7, 'class', 1, 'data-type', 2, 'placeholder', 3, 'placeholderClass', 4, 'value', 5], [], e, s, gg);
            _(c0IE, lEJE);
            _(o8IE, c0IE);
            var aFJE = _n('v');
            _rz(z, aFJE, 'class', 13, e, s, gg);
            var tGJE = _n('v');
            _rz(z, tGJE, 'class', 14, e, s, gg);
            var eHJE = _oz(z, 15, e, s, gg);
            _(tGJE, eHJE);
            var bIJE = _n('text');
            _rz(z, bIJE, 'class', 16, e, s, gg);
            var oJJE = _oz(z, 17, e, s, gg);
            _(bIJE, oJJE);
            _(tGJE, bIJE);
            _(aFJE, tGJE);
            var xKJE = _mz(z, 'input', ['bindinput', 18, 'class', 1, 'data-type', 2, 'placeholder', 3, 'placeholderClass', 4, 'type', 5, 'value', 6], [], e, s, gg);
            _(aFJE, xKJE);
            _(o8IE, aFJE);
            var oLJE = _mz(z, 'v', ['bind:tap', 25, 'class', 1], [], e, s, gg);
            var fMJE = _n('v');
            _rz(z, fMJE, 'class', 27, e, s, gg);
            var cNJE = _oz(z, 28, e, s, gg);
            _(fMJE, cNJE);
            var hOJE = _n('text');
            _rz(z, hOJE, 'class', 29, e, s, gg);
            var oPJE = _oz(z, 30, e, s, gg);
            _(hOJE, oPJE);
            _(fMJE, hOJE);
            _(oLJE, fMJE);
            var cQJE = _n('v');
            _rz(z, cQJE, 'class', 31, e, s, gg);
            var oRJE = _v();
            _(cQJE, oRJE);
            if (_oz(z, 32, e, s, gg)) {
                oRJE.wxVkey = 1;
                var lSJE = _n('v');
                _rz(z, lSJE, 'class', 33, e, s, gg);
                var aTJE = _oz(z, 34, e, s, gg);
                _(lSJE, aTJE);
                _(oRJE, lSJE);
            } else {
                oRJE.wxVkey = 2;
                var tUJE = _n('v');
                _rz(z, tUJE, 'class', 35, e, s, gg);
                var eVJE = _oz(z, 36, e, s, gg);
                _(tUJE, eVJE);
                _(oRJE, tUJE);
            }
            oRJE.wxXCkey = 1;
            _(oLJE, cQJE);
            var bWJE = _n('v');
            _rz(z, bWJE, 'class', 37, e, s, gg);
            _(oLJE, bWJE);
            _(o8IE, oLJE);
            var oXJE = _n('v');
            _rz(z, oXJE, 'class', 38, e, s, gg);
            var xYJE = _n('v');
            _rz(z, xYJE, 'class', 39, e, s, gg);
            var oZJE = _oz(z, 40, e, s, gg);
            _(xYJE, oZJE);
            var f1JE = _n('text');
            _rz(z, f1JE, 'class', 41, e, s, gg);
            var c2JE = _oz(z, 42, e, s, gg);
            _(f1JE, c2JE);
            _(xYJE, f1JE);
            _(oXJE, xYJE);
            var h3JE = _mz(z, 'input', ['bindinput', 43, 'class', 1, 'data-type', 2, 'placeholder', 3, 'placeholderClass', 4, 'value', 5], [], e, s, gg);
            _(oXJE, h3JE);
            _(o8IE, oXJE);
            var o4JE = _mz(z, 'hw', ['bind:confirm', 49, 'okText', 1], [], e, s, gg);
            _(o8IE, o4JE);
            _(r, o8IE);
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
                g = '$gwx10_XC_26';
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
    $gwx10_XC_26();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addStore/addStore.wxml'] = [$gwx10_XC_26, './packageCreate/pages/addStore/addStore.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addStore/addStore.wxml'] = $gwx10_XC_26('./packageCreate/pages/addStore/addStore.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/addStore/addStore.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'rt{align-items:center;background-color:#fff;box-shadow:',
            [0, 0],
            ' ',
            [0, -2],
            ' ',
            [0, 0],
            ' ',
            [0, 0],
            ' rgba(0,0,0,.04);color:#151516;display:flex;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'lj{min-width:',
            [0, 170],
            '}\n.',
            [1],
            'b48{color:#ff6722;margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'right{flex:1;height:',
            [0, 30],
            '}\n.',
            [1],
            'v4{color:#9c9c9c}\n.',
            [1],
            'dub{pointer-events:none;position:relative}\n.',
            [1],
            'duc{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/eb4c.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 32],
            ';width:',
            [0, 48],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/addStore/addStore.wxss'
        }
    );
}
