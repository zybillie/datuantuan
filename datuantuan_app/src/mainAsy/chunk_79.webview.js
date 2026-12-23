$gwx3_XC_79 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_79 || [];
        function gz$gwx3_XC_79_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_79_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_79_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_79_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'vq']);
                Z([[7], [3, 'showProxyListPanel']]);
                Z([3, '切换身份']);
                Z([3, 'bb1']);
                Z([3, 'body']);
                Z([3, 'bb2']);
                Z([[7], [3, 'proxyList']]);
                Z([3, 'index']);
                Z([3, 'set']);
                Z([3, 'bb3']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([3, 'j']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [1, 1]
                ]);
                Z([3, 'bb4']);
                Z([3, '创建者']);
                Z([3, 'abm']);
                Z([3, '管理员']);
                Z([[6], [[7], [3, 'item']], [3, 'isActive']]);
                Z([3, 'r0']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_79_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_79_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_79 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_79 = true;
        var x = ['./mainAsy/a/cy.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_79_1();
            var b7XB = _mz(z, 'p', ['bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var o8XB = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var x9XB = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 5], [], e, s, gg);
            var o0XB = _v();
            _(x9XB, o0XB);
            var fAYB = function (hCYB, cBYB, oDYB, gg) {
                var oFYB = _mz(z, 'v', ['bindtap', 8, 'class', 1, 'data-item', 2], [], hCYB, cBYB, gg);
                var tIYB = _mz(z, 'a', ['src', 11, 'vClass', 1], [], hCYB, cBYB, gg);
                _(oFYB, tIYB);
                var eJYB = _n('v');
                _rz(z, eJYB, 'class', 13, hCYB, cBYB, gg);
                var bKYB = _oz(z, 14, hCYB, cBYB, gg);
                _(eJYB, bKYB);
                _(oFYB, eJYB);
                var lGYB = _v();
                _(oFYB, lGYB);
                if (_oz(z, 15, hCYB, cBYB, gg)) {
                    lGYB.wxVkey = 1;
                    var oLYB = _n('v');
                    _rz(z, oLYB, 'class', 16, hCYB, cBYB, gg);
                    var xMYB = _oz(z, 17, hCYB, cBYB, gg);
                    _(oLYB, xMYB);
                    _(lGYB, oLYB);
                } else {
                    lGYB.wxVkey = 2;
                    var oNYB = _n('v');
                    _rz(z, oNYB, 'class', 18, hCYB, cBYB, gg);
                    var fOYB = _oz(z, 19, hCYB, cBYB, gg);
                    _(oNYB, fOYB);
                    _(lGYB, oNYB);
                }
                var aHYB = _v();
                _(oFYB, aHYB);
                if (_oz(z, 20, hCYB, cBYB, gg)) {
                    aHYB.wxVkey = 1;
                    var cPYB = _n('v');
                    _rz(z, cPYB, 'class', 21, hCYB, cBYB, gg);
                    _(aHYB, cPYB);
                }
                lGYB.wxXCkey = 1;
                aHYB.wxXCkey = 1;
                _(oDYB, oFYB);
                return oDYB;
            };
            o0XB.wxXCkey = 4;
            _2z(z, 6, fAYB, e, s, gg, o0XB, 'item', 'index', 'index');
            _(o8XB, x9XB);
            _(b7XB, o8XB);
            _(r, b7XB);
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
                g = '$gwx3_XC_79';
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
    $gwx3_XC_79();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cy.wxml'] = [$gwx3_XC_79, './mainAsy/a/cy.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cy.wxml'] = $gwx3_XC_79('./mainAsy/a/cy.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/cy.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bb1{background-color:#fff;width:100%}\n.',
            [1],
            'bb1 .',
            [1],
            'bb2{max-height:calc(80vh - ',
            [0, 108],
            ');min-height:',
            [0, 544],
            '}\n.',
            [1],
            'bb1 .',
            [1],
            'bb2 .',
            [1],
            'bb3{align-items:center;border-bottom:',
            [0, 2],
            ' solid #f4f4f4;display:flex;height:',
            [0, 92],
            ';justify-content:flex-start;position:relative;width:100%}\n.',
            [1],
            'bb1 .',
            [1],
            'bb2 .',
            [1],
            'bb3 .',
            [1],
            'h{border-radius:',
            [0, 48],
            ';height:',
            [0, 48],
            ';margin-left:',
            [0, 40],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'bb1 .',
            [1],
            'bb2 .',
            [1],
            'bb3 .',
            [1],
            'j{color:#58595b;font-size:',
            [0, 30],
            ';margin-left:',
            [0, 16],
            ';max-width:',
            [0, 300],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'bb1 .',
            [1],
            'bb2 .',
            [1],
            'bb3 .',
            [1],
            'abm,.',
            [1],
            'bb1 .',
            [1],
            'bb2 .',
            [1],
            'bb3 .',
            [1],
            'bb4{background-color:rgba(7,193,96,.1);border-radius:',
            [0, 4],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 24],
            ';height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            ';margin-left:',
            [0, 12],
            ';padding:0 ',
            [0, 6],
            ';text-align:center}\n.',
            [1],
            'bb1 .',
            [1],
            'bb2 .',
            [1],
            'bb3 .',
            [1],
            'bb4{background-color:rgba(255,103,34,.1);color:#ff6722}\n.',
            [1],
            'bb1 .',
            [1],
            'bb2 .',
            [1],
            'bb3 .',
            [1],
            'r0{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 30],
            ';position:absolute;right:',
            [0, 40],
            ';top:50%;transform:translateY(-50%);width:',
            [0, 30],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/cy.wxss'
        }
    );
}
