$gwx3_XC_22 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_22 || [];
        function gz$gwx3_XC_22_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'act']);
                Z([3, 'a6p']);
                Z([3, 'gl']);
                Z([3, 'a6q']);
                Z([3, 'a5l']);
                Z([[7], [3, 'list']]);
                Z([3, 'age']);
                Z([3, 'e_']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsPicUrl']]);
                Z([3, 'gn']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'activityTitle']]]);
                Z([3, 'ep']);
                Z([a, [3, '￥'], [[6], [[7], [3, 'item']], [3, 'priceYuan']]]);
                Z([3, 'confirm']);
                Z([3, 'btn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_22 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_22 = true;
        var x = ['./mainAsy/a/bg.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_22_1();
            var tYQ = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var eZQ = _n('v');
            _rz(z, eZQ, 'class', 2, e, s, gg);
            var b1Q = _n('v');
            _rz(z, b1Q, 'class', 3, e, s, gg);
            _(eZQ, b1Q);
            var o2Q = _n('v');
            _rz(z, o2Q, 'class', 4, e, s, gg);
            var x3Q = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 5], [], e, s, gg);
            var o4Q = _v();
            _(x3Q, o4Q);
            var f5Q = function (h7Q, c6Q, o8Q, gg) {
                var o0Q = _n('v');
                _rz(z, o0Q, 'class', 7, h7Q, c6Q, gg);
                var lAR = _mz(z, 'j', ['class', 8, 'src', 1], [], h7Q, c6Q, gg);
                _(o0Q, lAR);
                var aBR = _n('v');
                _rz(z, aBR, 'class', 10, h7Q, c6Q, gg);
                var tCR = _n('v');
                _rz(z, tCR, 'class', 11, h7Q, c6Q, gg);
                var eDR = _oz(z, 12, h7Q, c6Q, gg);
                _(tCR, eDR);
                _(aBR, tCR);
                var bER = _n('v');
                _rz(z, bER, 'class', 13, h7Q, c6Q, gg);
                var oFR = _oz(z, 14, h7Q, c6Q, gg);
                _(bER, oFR);
                _(aBR, bER);
                _(o0Q, aBR);
                _(o8Q, o0Q);
                return o8Q;
            };
            o4Q.wxXCkey = 4;
            _2z(z, 6, f5Q, e, s, gg, o4Q, 'item', 'index', '');
            _(o2Q, x3Q);
            _(eZQ, o2Q);
            var xGR = _mz(z, 'v', ['catchtap', 15, 'class', 1], [], e, s, gg);
            _(eZQ, xGR);
            _(tYQ, eZQ);
            _(r, tYQ);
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
                g = '$gwx3_XC_22';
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
    $gwx3_XC_22();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bg.wxml'] = [$gwx3_XC_22, './mainAsy/a/bg.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bg.wxml'] = $gwx3_XC_22('./mainAsy/a/bg.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/bg.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a6p{background:linear-gradient(180deg,#41d68f 1%,#0dbd5f);border-radius:',
            [0, 32],
            ';padding:0;width:',
            [0, 580],
            '}\n.',
            [1],
            'a6p .',
            [1],
            'gl{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/a172.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 168],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'a6p .',
            [1],
            'a6q{background:linear-gradient(83deg,rgba(255,249,159,.41) 4%,rgba(255,204,251,.34) 49%,rgba(174,255,102,.37));border:',
            [0, 2],
            ' solid rgba(255,233,181,.7);border-radius:',
            [0, 16],
            ';margin:0 auto;padding:',
            [0, 16],
            ';width:',
            [0, 536],
            '}\n.',
            [1],
            'a6p .',
            [1],
            'a5l{max-height:',
            [0, 420],
            '}\n.',
            [1],
            'a6p .',
            [1],
            'a5l .',
            [1],
            'age{align-items:center;background:#fff;border-top:',
            [0, 2],
            ' solid #e8e8e8;display:flex;padding:',
            [0, 16],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'a6p .',
            [1],
            'a5l .',
            [1],
            'age:first-child{border-radius:',
            [0, 8],
            ' ',
            [0, 8],
            ' 0 0;border-top:none}\n.',
            [1],
            'a6p .',
            [1],
            'a5l .',
            [1],
            'age:last-child{border-radius:0 0 ',
            [0, 8],
            ' ',
            [0, 8],
            '}\n.',
            [1],
            'a6p .',
            [1],
            'a5l .',
            [1],
            'age .',
            [1],
            'e_{height:',
            [0, 80],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'a6p .',
            [1],
            'a5l .',
            [1],
            'age .',
            [1],
            'gn{font-size:',
            [0, 24],
            ';line-height:',
            [0, 36],
            ';padding-left:',
            [0, 12],
            '}\n.',
            [1],
            'a6p .',
            [1],
            'a5l .',
            [1],
            'age .',
            [1],
            'gn .',
            [1],
            'j2{color:#000;font-weight:700;max-width:',
            [0, 376],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'a6p .',
            [1],
            'a5l .',
            [1],
            'age .',
            [1],
            'gn .',
            [1],
            'ep{color:#ff6722;margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'a6p .',
            [1],
            'btn{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/111c.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 156],
            ';width:',
            [0, 580],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/bg.wxss'
        }
    );
}
