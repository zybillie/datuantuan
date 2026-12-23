$gwx3_XC_50 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_50 || [];
        function gz$gwx3_XC_50_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '复制订单信息']);
                Z([3, 'a-z']);
                Z([3, 'body']);
                Z([3, 'a-0']);
                Z([[7], [3, 'optionsList']]);
                Z([3, 'index']);
                Z([3, 'vb']);
                Z([3, 'a6o']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'selectOptionsMap']], [[6], [[7], [3, 'item']], [3, 'type']]]);
                Z([3, 'a-1']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([3, 'a-2']);
                Z([3, '过滤已取消商品']);
                Z([3, 'vc']);
                Z([[6], [[7], [3, 'selectOptionsMap']], [[6], [[7], [3, 'OPTION_TYPES']], [3, 'FILTER_CANCEL']]]);
                Z([3, 'deu']);
                Z([3, '#07C160']);
                Z([[6], [[7], [3, 'OPTION_TYPES']], [3, 'FILTER_CANCEL']]);
                Z([3, 'or']);
                Z([3, 'lm']);
                Z([3, '确认并复制']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_50 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_50 = true;
        var x = ['./mainAsy/a/cb.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_50_1();
            var oBBB = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var fCBB = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var cDBB = _n('v');
            _rz(z, cDBB, 'class', 5, e, s, gg);
            var hEBB = _v();
            _(cDBB, hEBB);
            var oFBB = function (oHBB, cGBB, lIBB, gg) {
                var tKBB = _mz(z, 'v', ['catch:tap', 8, 'class', 1, 'data-index', 2, 'data-option', 3], [], oHBB, cGBB, gg);
                var eLBB = _n('m');
                _rz(z, eLBB, 'select', 12, oHBB, cGBB, gg);
                _(tKBB, eLBB);
                var bMBB = _n('v');
                _rz(z, bMBB, 'class', 13, oHBB, cGBB, gg);
                var oNBB = _oz(z, 14, oHBB, cGBB, gg);
                _(bMBB, oNBB);
                _(tKBB, bMBB);
                _(lIBB, tKBB);
                return lIBB;
            };
            hEBB.wxXCkey = 4;
            _2z(z, 6, oFBB, e, s, gg, hEBB, 'item', 'index', 'index');
            _(fCBB, cDBB);
            var xOBB = _n('v');
            _rz(z, xOBB, 'class', 15, e, s, gg);
            var oPBB = _n('text');
            var fQBB = _oz(z, 16, e, s, gg);
            _(oPBB, fQBB);
            _(xOBB, oPBB);
            var cRBB = _mz(z, 'switch', ['bind:change', 17, 'checked', 1, 'class', 2, 'color', 3, 'data-type', 4], [], e, s, gg);
            _(xOBB, cRBB);
            _(fCBB, xOBB);
            var hSBB = _mz(z, 'v', ['catch:tap', 22, 'class', 1], [], e, s, gg);
            var oTBB = _oz(z, 24, e, s, gg);
            _(hSBB, oTBB);
            _(fCBB, hSBB);
            var cUBB = _n('t');
            _(fCBB, cUBB);
            _(oBBB, fCBB);
            _(r, oBBB);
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
                g = '$gwx3_XC_50';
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
    $gwx3_XC_50();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cb.wxml'] = [$gwx3_XC_50, './mainAsy/a/cb.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cb.wxml'] = $gwx3_XC_50('./mainAsy/a/cb.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/cb.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a-z{background:#fff;color:#58595b;font-size:',
            [0, 28],
            ';overflow:hidden;width:100%}\n.',
            [1],
            'a-z .',
            [1],
            'a-0{border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 16],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'a-z .',
            [1],
            'a-0 .',
            [1],
            'a6o{align-items:center;display:flex;padding:',
            [0, 16],
            ' 0}\n.',
            [1],
            'a-z .',
            [1],
            'a-0 .',
            [1],
            'a6o .',
            [1],
            'a-1{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'a-z .',
            [1],
            'a-2{border-bottom:1px solid rgba(0,0,0,.03);font-size:',
            [0, 32],
            ';height:',
            [0, 110],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'a-z .',
            [1],
            'a-2,.',
            [1],
            'a-z .',
            [1],
            'lm{align-items:center;display:flex}\n.',
            [1],
            'a-z .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/cb.wxss'
        }
    );
}
