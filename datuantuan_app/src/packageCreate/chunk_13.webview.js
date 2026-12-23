$gwx10_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_5 || [];
        function gz$gwx10_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '更换分类']);
                Z([3, 'dnl']);
                Z([3, 'body']);
                Z([[7], [3, 'isPromotion']]);
                Z([3, 'dnr']);
                Z([3, '当前商品分类为「活动」，更换分类后活动自动失效']);
                Z([3, 'dnm']);
                Z([3, 'agL']);
                Z([3, 'dnn dno']);
                Z([3, 'ax3']);
                Z([3, '添加分类']);
                Z([[7], [3, 'categoryList']]);
                Z([3, 'index']);
                Z([3, 'changeType']);
                Z([
                    a,
                    [3, 'dnn '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectCategoryName']],
                            [[6], [[7], [3, 'item']], [3, 'categoryName']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'categoryName']], [3, ' ']]);
                Z([3, 'lf']);
                Z([[7], [3, 'showBatchBtn']]);
                Z([[6], [[7], [3, 'trackingData']], [3, 'batchBtn']]);
                Z([3, 'IT']);
                Z([3, 'btn dnp']);
                Z([3, '批量分类']);
                Z([3, 'submit']);
                Z([
                    a,
                    [3, 'btn '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showBatchBtn']],
                        [1, ''],
                        [1, 'dnq']
                    ]
                ]);
                Z([3, '确认']);
                Z([3, 'promotionCatChangeModal']);
                Z([a, [3, '本商品为'], [[7], [3, 'catChangePromotionName']], [3, '商品，更换普通商品分类后'], [[7], [3, 'catChangePromotionName']]]);
                Z([3, '自动失效']);
                Z([[7], [3, 'showAddCategory']]);
                Z([3, 'handleCreateNewCate']);
                Z(z[9]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_5 = true;
        var x = ['./packageCreate/a/e/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_5_1();
            var aXIB = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var tYIB = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var eZIB = _v();
            _(tYIB, eZIB);
            if (_oz(z, 5, e, s, gg)) {
                eZIB.wxVkey = 1;
                var b1IB = _n('v');
                _rz(z, b1IB, 'class', 6, e, s, gg);
                var o2IB = _oz(z, 7, e, s, gg);
                _(b1IB, o2IB);
                _(eZIB, b1IB);
            }
            var x3IB = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 8], [], e, s, gg);
            var o4IB = _mz(z, 'v', ['bindtap', 9, 'class', 1], [], e, s, gg);
            var f5IB = _n('v');
            _rz(z, f5IB, 'class', 11, e, s, gg);
            _(o4IB, f5IB);
            var c6IB = _n('v');
            var h7IB = _oz(z, 12, e, s, gg);
            _(c6IB, h7IB);
            _(o4IB, c6IB);
            _(x3IB, o4IB);
            var o8IB = _v();
            _(x3IB, o8IB);
            var c9IB = function (lAJB, o0IB, aBJB, gg) {
                var eDJB = _mz(z, 'v', ['bindtap', 15, 'class', 1, 'data-index', 2], [], lAJB, o0IB, gg);
                var bEJB = _oz(z, 18, lAJB, o0IB, gg);
                _(eDJB, bEJB);
                _(aBJB, eDJB);
                return aBJB;
            };
            o8IB.wxXCkey = 2;
            _2z(z, 13, c9IB, e, s, gg, o8IB, 'item', 'index', 'index');
            _(tYIB, x3IB);
            var oFJB = _n('v');
            _rz(z, oFJB, 'class', 19, e, s, gg);
            var xGJB = _v();
            _(oFJB, xGJB);
            if (_oz(z, 20, e, s, gg)) {
                xGJB.wxVkey = 1;
                var oHJB = _mz(z, 'e', ['useNew', -1, 'log', 21], [], e, s, gg);
                var fIJB = _mz(z, 'v', ['bindtap', 22, 'class', 1], [], e, s, gg);
                var cJJB = _oz(z, 24, e, s, gg);
                _(fIJB, cJJB);
                _(oHJB, fIJB);
                _(xGJB, oHJB);
            }
            var hKJB = _mz(z, 'v', ['bind:tap', 25, 'class', 1], [], e, s, gg);
            var oLJB = _oz(z, 27, e, s, gg);
            _(hKJB, oLJB);
            _(oFJB, hKJB);
            xGJB.wxXCkey = 1;
            xGJB.wxXCkey = 3;
            _(tYIB, oFJB);
            var cMJB = _n('t');
            _(tYIB, cMJB);
            eZIB.wxXCkey = 1;
            _(aXIB, tYIB);
            _(r, aXIB);
            var oNJB = _mz(z, 'i', ['overDialog', -1, 'wxModal', -1, 'id', 28], [], e, s, gg);
            var lOJB = _n('v');
            var aPJB = _oz(z, 29, e, s, gg);
            _(lOJB, aPJB);
            var tQJB = _n('text');
            var eRJB = _oz(z, 30, e, s, gg);
            _(tQJB, eRJB);
            _(lOJB, tQJB);
            _(oNJB, lOJB);
            _(r, oNJB);
            var lWIB = _v();
            _(r, lWIB);
            if (_oz(z, 31, e, s, gg)) {
                lWIB.wxVkey = 1;
                var bSJB = _mz(z, 'la', ['bind:add', 32, 'bind:close', 1], [], e, s, gg);
                _(lWIB, bSJB);
            }
            lWIB.wxXCkey = 1;
            lWIB.wxXCkey = 3;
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
                g = '$gwx10_XC_5';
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
    $gwx10_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/e/a.wxml'] = [$gwx10_XC_5, './packageCreate/a/e/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/e/a.wxml'] = $gwx10_XC_5('./packageCreate/a/e/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/a/e/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'dnl{background:#fff;width:100%}\n.',
            [1],
            'dnl .',
            [1],
            'dnm{border-bottom:1px solid rgba(0,0,0,.03);max-height:60vh;min-height:30vh;padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'dnl .',
            [1],
            'dnm .',
            [1],
            'dnn{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;display:inline-flex;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;margin:0 ',
            [0, 24],
            ' ',
            [0, 24],
            ' 0;width:',
            [0, 330],
            '}\n.',
            [1],
            'dnl .',
            [1],
            'dnm .',
            [1],
            'dnn:first-child{margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'dnl .',
            [1],
            'dnm .',
            [1],
            'dnn.',
            [1],
            'dno{background:#fff;border:',
            [0, 2],
            ' dashed var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160);margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'dnl .',
            [1],
            'dnm .',
            [1],
            'dnn.',
            [1],
            'dno .',
            [1],
            'ax3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/8b09.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 22],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'dnl .',
            [1],
            'dnm .',
            [1],
            'dnn.',
            [1],
            'h7{background:rgba(7,193,96,.12);color:var(--theme-color-green,#07c160);font-weight:700}\n.',
            [1],
            'dnl .',
            [1],
            'lf{justify-content:space-between;padding:',
            [0, 24],
            '}\n.',
            [1],
            'dnl .',
            [1],
            'lf,.',
            [1],
            'dnl .',
            [1],
            'lf .',
            [1],
            'btn{align-items:center;display:flex}\n.',
            [1],
            'dnl .',
            [1],
            'lf .',
            [1],
            'btn{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 34],
            ';width:',
            [0, 340],
            '}\n.',
            [1],
            'dnl .',
            [1],
            'lf .',
            [1],
            'btn.',
            [1],
            'dnp{background:#fff;border:',
            [0, 2],
            ' solid var(--theme-color-green,#07c160);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'dnl .',
            [1],
            'lf .',
            [1],
            'btn.',
            [1],
            'dnq{width:',
            [0, 702],
            '}\n.',
            [1],
            'dnl .',
            [1],
            'dnr{background:#fff9e4;color:#ff6722;font-size:',
            [0, 26],
            ';height:',
            [0, 70],
            ';line-height:',
            [0, 70],
            ';padding-left:',
            [0, 32],
            '}\n'
        ],
        undefined,
        {
            path: './packageCreate/a/e/a.wxss'
        }
    );
}
