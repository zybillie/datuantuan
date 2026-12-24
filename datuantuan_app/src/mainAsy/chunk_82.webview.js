$gwx3_XC_83 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_83 || [];
        function gz$gwx3_XC_83_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_83_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_83_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_83_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '团购分类']);
                Z([3, 'a3_']);
                Z([3, 'body']);
                Z([3, 'acj']);
                Z([[7], [3, 'categoryList']]);
                Z([3, 'categoryId']);
                Z([3, 'handleChangeGroupCategory']);
                Z([
                    a,
                    [3, 'item '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'categoryId']],
                            [[7], [3, 'activityCategory']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'isAddBtn']]);
                Z([3, 'ax3']);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'categoryName']], [3, ' ']]);
                Z([3, 'm2']);
                Z([3, '更多操作(排序、修改、删除等)，请前往']);
                Z([3, 'handleJump2CategoryManage']);
                Z([3, 'a3-']);
                Z([3, '分类管理']);
                Z([3, 'asx']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_83_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_83_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_83 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_83 = true;
        var x = ['./mainAsy/a/e.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_83_1();
            var xY1B = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var oZ1B = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var f11B = _n('v');
            _rz(z, f11B, 'class', 5, e, s, gg);
            var c21B = _v();
            _(f11B, c21B);
            var h31B = function (c51B, o41B, o61B, gg) {
                var a81B = _mz(z, 'v', ['bindtap', 8, 'class', 1, 'data-index', 2], [], c51B, o41B, gg);
                var t91B = _v();
                _(a81B, t91B);
                if (_oz(z, 11, c51B, o41B, gg)) {
                    t91B.wxVkey = 1;
                    var e01B = _n('v');
                    _rz(z, e01B, 'class', 12, c51B, o41B, gg);
                    _(t91B, e01B);
                }
                var bA2B = _oz(z, 13, c51B, o41B, gg);
                _(a81B, bA2B);
                t91B.wxXCkey = 1;
                _(o61B, a81B);
                return o61B;
            };
            c21B.wxXCkey = 2;
            _2z(z, 6, h31B, e, s, gg, c21B, 'item', 'index', 'categoryId');
            _(oZ1B, f11B);
            var oB2B = _n('v');
            _rz(z, oB2B, 'class', 14, e, s, gg);
            var xC2B = _n('v');
            var oD2B = _oz(z, 15, e, s, gg);
            _(xC2B, oD2B);
            _(oB2B, xC2B);
            var fE2B = _mz(z, 'v', ['bindtap', 16, 'class', 1], [], e, s, gg);
            var cF2B = _oz(z, 18, e, s, gg);
            _(fE2B, cF2B);
            _(oB2B, fE2B);
            var hG2B = _n('v');
            _rz(z, hG2B, 'class', 19, e, s, gg);
            _(oB2B, hG2B);
            _(oZ1B, oB2B);
            var oH2B = _n('t');
            _(oZ1B, oH2B);
            _(xY1B, oZ1B);
            _(r, xY1B);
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
                g = '$gwx3_XC_83';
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
    $gwx3_XC_83();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/e.wxml'] = [$gwx3_XC_83, './mainAsy/a/e.wxml'];
} else {
    __wxAppCode__['mainAsy/a/e.wxml'] = $gwx3_XC_83('./mainAsy/a/e.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/e.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a3_{background-color:#fff;padding:',
            [0, 32],
            ' 0 ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'a3_ .',
            [1],
            'acj{align-items:center;display:flex;flex-wrap:wrap}\n.',
            [1],
            'a3_ .',
            [1],
            'acj .',
            [1],
            'item{background-color:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;font-size:',
            [0, 28],
            ';height:',
            [0, 68],
            ';line-height:',
            [0, 68],
            ';margin-bottom:',
            [0, 24],
            ';margin-right:',
            [0, 24],
            ';text-align:center;vertical-align:middle;width:',
            [0, 212],
            '}\n.',
            [1],
            'a3_ .',
            [1],
            'acj .',
            [1],
            'item.',
            [1],
            'h7{background-color:rgba(7,193,96,.08);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'a3_ .',
            [1],
            'm2{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';justify-content:center;line-height:1;margin:',
            [0, 8],
            ' 0;text-align:center}\n.',
            [1],
            'a3_ .',
            [1],
            'm2 .',
            [1],
            'a3-{color:#07c160}\n.',
            [1],
            'a3_ .',
            [1],
            'm2 .',
            [1],
            'a3-,.',
            [1],
            'a3_ .',
            [1],
            'm2 .',
            [1],
            'asx{display:inline-block;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'a3_ .',
            [1],
            'm2 .',
            [1],
            'asx{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/44ef.png.slim.png");background-position:100%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';position:relative;width:',
            [0, 24],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/e.wxss'
        }
    );
}
