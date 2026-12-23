$gwx8_XC_89 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_89 || [];
        function gz$gwx8_XC_89_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_89_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_89_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_89_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '物流轨迹']);
                Z([3, 'c-m']);
                Z([3, 'left']);
                Z([3, 't']);
                Z([3, '物流轨迹展示']);
                Z([3, 'dl']);
                Z([3, '订单列表支持显示最新的一条物流轨迹']);
                Z([3, 'handleChangeShowType']);
                Z([
                    [2, '=='],
                    [[7], [3, 'showType']],
                    [[6], [[7], [3, 'ORDER_LOGISTICS_SHOW_TYPE']], [3, 'SHOW']]
                ]);
                Z([3, '#07C160']);
                Z([3, 'scale: 0.88']);
                Z([[7], [3, 'ATTENTION_INFO']]);
                Z([3, 'index']);
                Z([3, 'c-n']);
                Z([a, [[7], [3, 'item']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_89_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_89_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_89 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_89 = true;
        var x = ['./packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_89_1();
            var eLXH = _n('r');
            _rz(z, eLXH, 'style', 0, e, s, gg);
            var bMXH = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eLXH, bMXH);
            var oNXH = _n('v');
            _rz(z, oNXH, 'class', 2, e, s, gg);
            var xOXH = _n('v');
            _rz(z, xOXH, 'class', 3, e, s, gg);
            var oPXH = _n('v');
            _rz(z, oPXH, 'class', 4, e, s, gg);
            var fQXH = _oz(z, 5, e, s, gg);
            _(oPXH, fQXH);
            _(xOXH, oPXH);
            var cRXH = _n('v');
            _rz(z, cRXH, 'class', 6, e, s, gg);
            var hSXH = _oz(z, 7, e, s, gg);
            _(cRXH, hSXH);
            _(xOXH, cRXH);
            _(oNXH, xOXH);
            var oTXH = _mz(z, 'switch', ['bind:tap', 8, 'checked', 1, 'color', 2, 'style', 3], [], e, s, gg);
            _(oNXH, oTXH);
            _(eLXH, oNXH);
            var cUXH = _v();
            _(eLXH, cUXH);
            var oVXH = function (aXXH, lWXH, tYXH, gg) {
                var b1XH = _n('v');
                _rz(z, b1XH, 'class', 14, aXXH, lWXH, gg);
                var o2XH = _oz(z, 15, aXXH, lWXH, gg);
                _(b1XH, o2XH);
                _(tYXH, b1XH);
                return tYXH;
            };
            cUXH.wxXCkey = 2;
            _2z(z, 12, oVXH, e, s, gg, cUXH, 'item', 'index', 'index');
            _(r, eLXH);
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
                g = '$gwx8_XC_89';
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
    $gwx8_XC_89();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.wxml'] = [$gwx8_XC_89, './packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.wxml'] = $gwx8_XC_89('./packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'c-m{align-items:center;background-color:#fff;display:flex;height:',
            [0, 136],
            ';justify-content:space-between;margin-bottom:',
            [0, 24],
            ';padding:0 ',
            [0, 15],
            ' 0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'c-m .',
            [1],
            'left .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'c-m .',
            [1],
            'left .',
            [1],
            'dl{line-height:',
            [0, 26],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'c-m .',
            [1],
            'left .',
            [1],
            'dl,.',
            [1],
            'c-n{color:#9c9c9c;font-size:',
            [0, 26],
            '}\n.',
            [1],
            'c-n{line-height:',
            [0, 36],
            ';padding:0 ',
            [0, 32],
            '}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/orderLogisticsSetting/orderLogisticsSetting.wxss'
        }
    );
}
