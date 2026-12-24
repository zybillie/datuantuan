$gwx15_XC_14 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_14 || [];
        function gz$gwx15_XC_14_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hwh']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'chatItem']], [3, 'avatar']]);
                Z([3, 'f6']);
                Z([3, 'j']);
                Z([3, 'a4t']);
                Z([[7], [3, 'keyword']]);
                Z([[6], [[7], [3, 'chatItem']], [3, 'nickname']]);
                Z([[7], [3, 'hasRightArrow']]);
                Z([3, 'ev']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_14 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_14 = true;
        var x = ['./packageOther/pages/chatSearch/a/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_14_1();
            var oXHB = _n('v');
            _rz(z, oXHB, 'class', 0, e, s, gg);
            var fYHB = _mz(z, 'j', ['externalClass', 1, 'src', 1], [], e, s, gg);
            _(oXHB, fYHB);
            var cZHB = _n('v');
            _rz(z, cZHB, 'class', 3, e, s, gg);
            var o2HB = _n('v');
            _rz(z, o2HB, 'class', 4, e, s, gg);
            var c3HB = _mz(z, 'wt', ['exClsHighlight', 5, 'keyword', 1, 'text', 2], [], e, s, gg);
            _(o2HB, c3HB);
            _(cZHB, o2HB);
            var h1HB = _v();
            _(cZHB, h1HB);
            if (_oz(z, 8, e, s, gg)) {
                h1HB.wxVkey = 1;
                var o4HB = _n('v');
                _rz(z, o4HB, 'class', 9, e, s, gg);
                _(h1HB, o4HB);
            }
            h1HB.wxXCkey = 1;
            _(oXHB, cZHB);
            _(r, oXHB);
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
                g = '$gwx15_XC_14';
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
    $gwx15_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatSearch/a/a.wxml'] = [$gwx15_XC_14, './packageOther/pages/chatSearch/a/a.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatSearch/a/a.wxml'] = $gwx15_XC_14('./packageOther/pages/chatSearch/a/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/chatSearch/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'hwh{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 128],
            ';padding-left:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'hwh .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 80],
            ';margin-right:',
            [0, 24],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'a4t{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/68bb.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-right:',
            [0, 34],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'f6{align-items:center;display:flex;flex:1;flex-direction:row;height:100%;justify-content:space-between}\n.',
            [1],
            'j{color:#151516;font-size:',
            [0, 34],
            ';line-height:',
            [0, 36],
            ';max-width:',
            [0, 540],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/chatSearch/a/a.wxss'
        }
    );
}
