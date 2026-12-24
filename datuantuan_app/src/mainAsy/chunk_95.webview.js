$gwx3_XC_97 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_97 || [];
        function gz$gwx3_XC_97_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_97_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_97_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_97_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([1, false]);
                Z([3, 'a4c']);
                Z(z[0]);
                Z([3, 'g0']);
                Z([3, 'gr']);
                Z([3, '仅团长可见']);
                Z([3, 'jr']);
                Z([[7], [3, 'canShare']]);
                Z([3, 'afZ']);
                Z([3, 'gx']);
                Z([[6], [[7], [3, 'inviteAction']], [3, 'INVITE']]);
                Z([3, 'share']);
                Z([3, 'at3']);
                Z([3, 'a1v']);
                Z([3, '绑定团长赚钱']);
                Z(z[9]);
                Z(z[10]);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_97_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_97_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_97 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_97 = true;
        var x = ['./mainAsy/a/s.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_97_1();
            var lM7B = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'showClose', 1], [], e, s, gg);
            var aN7B = _n('v');
            _rz(z, aN7B, 'class', 2, e, s, gg);
            _(lM7B, aN7B);
            var tO7B = _mz(z, 'v', ['bind:tap', 3, 'class', 1], [], e, s, gg);
            _(lM7B, tO7B);
            var eP7B = _n('v');
            _rz(z, eP7B, 'class', 5, e, s, gg);
            var bQ7B = _oz(z, 6, e, s, gg);
            _(eP7B, bQ7B);
            _(lM7B, eP7B);
            var oR7B = _n('v');
            _rz(z, oR7B, 'class', 7, e, s, gg);
            var xS7B = _v();
            _(oR7B, xS7B);
            if (_oz(z, 8, e, s, gg)) {
                xS7B.wxVkey = 1;
                var oT7B = _mz(z, 'button', ['bind:tap', 9, 'class', 1, 'data-invite-action', 2, 'openType', 3], [], e, s, gg);
                var fU7B = _n('v');
                _rz(z, fU7B, 'class', 13, e, s, gg);
                _(oT7B, fU7B);
                var cV7B = _n('v');
                _rz(z, cV7B, 'class', 14, e, s, gg);
                var hW7B = _oz(z, 15, e, s, gg);
                _(cV7B, hW7B);
                _(oT7B, cV7B);
                _(xS7B, oT7B);
            } else {
                xS7B.wxVkey = 2;
                var oX7B = _mz(z, 'button', ['bind:tap', 16, 'class', 1], [], e, s, gg);
                var cY7B = _n('v');
                _rz(z, cY7B, 'class', 18, e, s, gg);
                _(oX7B, cY7B);
                var oZ7B = _n('v');
                _rz(z, oZ7B, 'class', 19, e, s, gg);
                var l17B = _oz(z, 20, e, s, gg);
                _(oZ7B, l17B);
                _(oX7B, oZ7B);
                _(xS7B, oX7B);
            }
            xS7B.wxXCkey = 1;
            _(lM7B, oR7B);
            _(r, lM7B);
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
                g = '$gwx3_XC_97';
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
    $gwx3_XC_97();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/s.wxml'] = [$gwx3_XC_97, './mainAsy/a/s.wxml'];
} else {
    __wxAppCode__['mainAsy/a/s.wxml'] = $gwx3_XC_97('./mainAsy/a/s.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/s.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a4c{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/a028.png.slim.png");border-radius:',
            [0, 16],
            ';height:',
            [0, 934],
            ';width:',
            [0, 590],
            '}\n.',
            [1],
            'a4c,.',
            [1],
            'g0{background-size:100% 100%}\n.',
            [1],
            'g0{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d124.png.slim.png");height:',
            [0, 58],
            ';right:',
            [0, -34],
            ';top:',
            [0, -28],
            ';width:',
            [0, 58],
            '}\n.',
            [1],
            'g0,.',
            [1],
            'gr{position:absolute}\n.',
            [1],
            'gr{background-color:#ffd089;border-radius:',
            [0, 16],
            ' 0 ',
            [0, 16],
            ' 0;color:#ff4a00;font-size:',
            [0, 22],
            ';left:0;line-height:1;padding:',
            [0, 6],
            ' ',
            [0, 12],
            ';top:0}\n.',
            [1],
            'jr{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/90d0.png.slim.png");background-size:100% 100%;bottom:',
            [0, 28],
            ';height:',
            [0, 126],
            ';left:50%;position:absolute;transform:translateX(-50%);width:',
            [0, 522],
            '}\n.',
            [1],
            'jr .',
            [1],
            'gx{align-items:flex-start;background-color:initial;border:none;display:flex;height:100%;justify-content:center;width:100%}\n.',
            [1],
            'jr .',
            [1],
            'gx::after{content:none}\n.',
            [1],
            'jr .',
            [1],
            'gx .',
            [1],
            'at3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3535.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 50],
            ';margin-right:',
            [0, 14],
            ';top:',
            [0, 30],
            ';width:',
            [0, 50],
            '}\n.',
            [1],
            'jr .',
            [1],
            'gx .',
            [1],
            'a1v,.',
            [1],
            'jr .',
            [1],
            'gx .',
            [1],
            'at3{display:inline-block;position:relative}\n.',
            [1],
            'jr .',
            [1],
            'gx .',
            [1],
            'a1v{color:#fff;font-size:',
            [0, 34],
            ';font-weight:500;line-height:',
            [0, 34],
            ';top:',
            [0, 40],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/s.wxss'
        }
    );
}
