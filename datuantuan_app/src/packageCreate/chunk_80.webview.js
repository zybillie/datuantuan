$gwx10_XC_79 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_79 || [];
        function gz$gwx10_XC_79_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '设置适用门店']);
                Z([[7], [3, 'showEmpty']]);
                Z([3, 'tt']);
                Z([3, '没有可用门店']);
                Z([3, 'handleAdd']);
                Z([3, 'edn']);
                Z([3, '新增门店']);
                Z([3, 'bk6']);
                Z([[7], [3, 'storeList']]);
                Z([3, 'axx']);
                Z([3, 'edo']);
                Z([3, 'axz']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'storeName']]]);
                Z([3, 'edp']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'phoneNo']]]);
                Z([3, 'edq']);
                Z([
                    a,
                    [[6], [[7], [3, 'item']], [3, 'provinceName']],
                    [[6], [[7], [3, 'item']], [3, 'cityName']],
                    [[6], [[7], [3, 'item']], [3, 'districtName']],
                    [[6], [[7], [3, 'item']], [3, 'shippingAddress']]
                ]);
                Z([3, 'handleEdit']);
                Z([3, 'zj']);
                Z([[7], [3, 'index']]);
                Z([3, '138']);
                Z([3, 'ha']);
                Z([3, 'z']);
                Z(z[5]);
                Z([3, 'bm1 a76']);
                Z([3, '+继续添加']);
                Z([3, 'handleConfirm']);
                Z([3, 'bm1 uo']);
                Z([a, [3, '确定(共'], [[6], [[7], [3, 'storeList']], [3, 'length']], [3, '家)']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_79 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_79 = true;
        var x = ['./packageCreate/pages/storeListToB/storeListToB.wxml', '../../$/s.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_79_1();
            var eLXH = _n('r');
            _rz(z, eLXH, 'style', 0, e, s, gg);
            var bMXH = e_[x[0]].j;
            var xOXH = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eLXH, xOXH);
            var oNXH = _v();
            _(eLXH, oNXH);
            if (_oz(z, 2, e, s, gg)) {
                oNXH.wxVkey = 1;
                var oPXH = _n('v');
                _rz(z, oPXH, 'class', 3, e, s, gg);
                var fQXH = _n('bw');
                _rz(z, fQXH, 'hintText', 4, e, s, gg);
                var cRXH = _mz(z, 'b9', ['bind:tap', 5, 'exClsButtonClass', 1, 'text', 2], [], e, s, gg);
                _(fQXH, cRXH);
                _(oPXH, fQXH);
                _(oNXH, oPXH);
            } else {
                oNXH.wxVkey = 2;
                var hSXH = _v();
                _(oNXH, hSXH);
                var oTXH = function (oVXH, cUXH, lWXH, gg) {
                    var tYXH = _n('v');
                    _rz(z, tYXH, 'class', 10, oVXH, cUXH, gg);
                    var eZXH = _n('v');
                    var b1XH = _n('v');
                    _rz(z, b1XH, 'class', 11, oVXH, cUXH, gg);
                    var o2XH = _n('v');
                    _rz(z, o2XH, 'class', 12, oVXH, cUXH, gg);
                    var x3XH = _oz(z, 13, oVXH, cUXH, gg);
                    _(o2XH, x3XH);
                    _(b1XH, o2XH);
                    var o4XH = _n('v');
                    _rz(z, o4XH, 'class', 14, oVXH, cUXH, gg);
                    var f5XH = _oz(z, 15, oVXH, cUXH, gg);
                    _(o4XH, f5XH);
                    _(b1XH, o4XH);
                    _(eZXH, b1XH);
                    var c6XH = _n('v');
                    _rz(z, c6XH, 'class', 16, oVXH, cUXH, gg);
                    var h7XH = _oz(z, 17, oVXH, cUXH, gg);
                    _(c6XH, h7XH);
                    _(eZXH, c6XH);
                    _(tYXH, eZXH);
                    var o8XH = _mz(z, 'v', ['bindtap', 18, 'class', 1, 'data-idx', 2], [], oVXH, cUXH, gg);
                    _(tYXH, o8XH);
                    _(lWXH, tYXH);
                    return lWXH;
                };
                hSXH.wxXCkey = 2;
                _2z(z, 9, oTXH, e, s, gg, hSXH, 'item', 'index', '');
                var c9XH = _n('t');
                _rz(z, c9XH, 'deltaHeight', 21, e, s, gg);
                _(oNXH, c9XH);
                var o0XH = _n('v');
                _rz(z, o0XH, 'class', 22, e, s, gg);
                var lAYH = _n('v');
                _rz(z, lAYH, 'class', 23, e, s, gg);
                var aBYH = _mz(z, 'v', ['bindtap', 24, 'class', 1], [], e, s, gg);
                var tCYH = _oz(z, 26, e, s, gg);
                _(aBYH, tCYH);
                _(lAYH, aBYH);
                var eDYH = _mz(z, 'v', ['bindtap', 27, 'class', 1], [], e, s, gg);
                var bEYH = _oz(z, 29, e, s, gg);
                _(eDYH, bEYH);
                _(lAYH, eDYH);
                _(o0XH, lAYH);
                var oFYH = _n('t');
                _(o0XH, oFYH);
                _(oNXH, o0XH);
            }
            _ic(x[1], e_, x[0], e, s, eLXH, gg);
            var xGYH = _n('an');
            _rz(z, xGYH, 'id', 30, e, s, gg);
            _(eLXH, xGYH);
            oNXH.wxXCkey = 1;
            oNXH.wxXCkey = 3;
            oNXH.wxXCkey = 3;
            bMXH.pop();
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
                g = '$gwx10_XC_79';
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
    $gwx10_XC_79();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/storeListToB/storeListToB.wxml'] = [$gwx10_XC_79, './packageCreate/pages/storeListToB/storeListToB.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/storeListToB/storeListToB.wxml'] = $gwx10_XC_79('./packageCreate/pages/storeListToB/storeListToB.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/storeListToB/storeListToB.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\nbody{background-color:#fff}\nbody .',
            [1],
            'edn{font-size:',
            [0, 32],
            ';height:auto;margin-top:',
            [0, 40],
            ';padding:',
            [0, 24],
            ' ',
            [0, 48],
            ';width:auto}\n.',
            [1],
            'axx{background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 30],
            ' ',
            [0, 92],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'axx:last-child{border:none}\n.',
            [1],
            'axx .',
            [1],
            'edo{align-items:flex-end;display:flex}\n.',
            [1],
            'axx .',
            [1],
            'edo .',
            [1],
            'axz{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700;line-height:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'axx .',
            [1],
            'edo .',
            [1],
            'edp{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 30],
            ';margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'axx .',
            [1],
            'edq{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'axx .',
            [1],
            'zj{height:',
            [0, 90],
            ';position:absolute;right:',
            [0, 30],
            ';top:',
            [0, 30],
            ';width:',
            [0, 90],
            '}\n.',
            [1],
            'axx .',
            [1],
            'zj::after{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6208.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 32],
            ';position:absolute;right:0;top:0;width:',
            [0, 32],
            '}\n.',
            [1],
            'ha{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;position:fixed;right:0}\n.',
            [1],
            'ha .',
            [1],
            'z{font-size:',
            [0, 34],
            ';padding:',
            [0, 24],
            ' 0}\n.',
            [1],
            'ha .',
            [1],
            'z,.',
            [1],
            'ha .',
            [1],
            'z .',
            [1],
            'bm1{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'ha .',
            [1],
            'z .',
            [1],
            'bm1{border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';height:',
            [0, 90],
            ';width:',
            [0, 340],
            '}\n.',
            [1],
            'ha .',
            [1],
            'z .',
            [1],
            'a76{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'ha .',
            [1],
            'z .',
            [1],
            'uo{background-color:var(--theme-color-green,#07c160);color:#fff;margin-left:',
            [0, 22],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/storeListToB/storeListToB.wxss:1:148)',
        {
            path: './packageCreate/pages/storeListToB/storeListToB.wxss'
        }
    );
}
