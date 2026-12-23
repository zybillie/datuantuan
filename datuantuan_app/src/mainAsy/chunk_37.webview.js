$gwx3_XC_33 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_33 || [];
        function gz$gwx3_XC_33_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([3, 'act']);
                Z([3, 'a43']);
                Z([3, 'wx/3f45']);
                Z([3, 'apx']);
                Z([3, 'aw2']);
                Z([[6], [[7], [3, 'list']], [3, 'length']]);
                Z([3, 't']);
                Z([
                    [2, '<'],
                    [[7], [3, 'prizeCnt']],
                    [1, 4]
                ]);
                Z([3, 'ka']);
                Z([a, [[7], [3, 'prizeCnt']]]);
                Z([3, 'd4']);
                Z([
                    [2, '>='],
                    [[7], [3, 'prizeCnt']],
                    [1, 4]
                ]);
                Z([3, '多']);
                Z([3, '个新的团长标签\n                ']);
                Z([a, [3, 'dd __'], [[7], [3, 'contentClass']]]);
                Z([[7], [3, 'prizeInfoList']]);
                Z([3, 'index']);
                Z([3, 'a77']);
                Z([3, 'wx/a261']);
                Z([3, 'left']);
                Z([3, 'a78']);
                Z([[6], [[7], [3, 'item']], [3, 'icon']]);
                Z([3, 'a79']);
                Z([3, 'a7_']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'title']]]);
                Z([3, 'wx/ca20']);
                Z(z[20]);
                Z([3, 'handleConfirm']);
                Z([3, 'wx/b841']);
                Z([3, 'btn']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_33 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_33 = true;
        var x = ['./mainAsy/a/br.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_33_1();
            var eJZ = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var bKZ = _n('v');
            _rz(z, bKZ, 'class', 2, e, s, gg);
            var oLZ = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(bKZ, oLZ);
            var xMZ = _mz(z, 'v', ['class', 5, 'style', 1], [], e, s, gg);
            var oNZ = _n('text');
            _rz(z, oNZ, 'class', 7, e, s, gg);
            var fOZ = _v();
            _(oNZ, fOZ);
            if (_oz(z, 8, e, s, gg)) {
                fOZ.wxVkey = 1;
                var cPZ = _n('text');
                _rz(z, cPZ, 'class', 9, e, s, gg);
                var hQZ = _oz(z, 10, e, s, gg);
                _(cPZ, hQZ);
                _(fOZ, cPZ);
            }
            var oRZ = _n('text');
            _rz(z, oRZ, 'class', 11, e, s, gg);
            var cSZ = _v();
            _(oRZ, cSZ);
            if (_oz(z, 12, e, s, gg)) {
                cSZ.wxVkey = 1;
                var oTZ = _oz(z, 13, e, s, gg);
                _(cSZ, oTZ);
            }
            var lUZ = _oz(z, 14, e, s, gg);
            _(oRZ, lUZ);
            cSZ.wxXCkey = 1;
            _(oNZ, oRZ);
            fOZ.wxXCkey = 1;
            _(xMZ, oNZ);
            var aVZ = _n('v');
            _rz(z, aVZ, 'class', 15, e, s, gg);
            var tWZ = _v();
            _(aVZ, tWZ);
            var eXZ = function (oZZ, bYZ, x1Z, gg) {
                var f3Z = _n('v');
                _rz(z, f3Z, 'class', 18, oZZ, bYZ, gg);
                var c4Z = _mz(z, 'a', ['src', 19, 'vClass', 1], [], oZZ, bYZ, gg);
                _(f3Z, c4Z);
                var h5Z = _n('v');
                _rz(z, h5Z, 'class', 21, oZZ, bYZ, gg);
                var o6Z = _mz(z, 'a', ['src', 22, 'vClass', 1], [], oZZ, bYZ, gg);
                _(h5Z, o6Z);
                var c7Z = _n('text');
                _rz(z, c7Z, 'class', 24, oZZ, bYZ, gg);
                var o8Z = _oz(z, 25, oZZ, bYZ, gg);
                _(c7Z, o8Z);
                _(h5Z, c7Z);
                _(f3Z, h5Z);
                var l9Z = _mz(z, 'a', ['src', 26, 'vClass', 1], [], oZZ, bYZ, gg);
                _(f3Z, l9Z);
                _(x1Z, f3Z);
                return x1Z;
            };
            tWZ.wxXCkey = 4;
            _2z(z, 16, eXZ, e, s, gg, tWZ, 'item', 'index', 'index');
            _(xMZ, aVZ);
            var a0Z = _mz(z, 'a', ['bindtap', 28, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(xMZ, a0Z);
            _(bKZ, xMZ);
            _(eJZ, bKZ);
            _(r, eJZ);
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
                g = '$gwx3_XC_33';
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
    $gwx3_XC_33();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/br.wxml'] = [$gwx3_XC_33, './mainAsy/a/br.wxml'];
} else {
    __wxAppCode__['mainAsy/a/br.wxml'] = $gwx3_XC_33('./mainAsy/a/br.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/br.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a43{display:flex;flex-direction:column;justify-content:center;width:',
            [0, 580],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'apx{height:',
            [0, 140],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'aw2{background:linear-gradient(#fff4d1,#fff);background-image:linear-gradient(180deg,#fff4d1,#fff 21%);border-radius:',
            [0, 48],
            ';flex-direction:column;width:',
            [0, 580],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'aw2,.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            't{align-items:center;display:flex}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            't{margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            't .',
            [1],
            'd4{color:#151516;font-size:',
            [0, 44],
            ';font-weight:600}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            't .',
            [1],
            'ka{color:#ff6722;display:inline-block;font-size:',
            [0, 52],
            ';font-weight:600;transform:translateY(',
            [0, 2],
            ')}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            'dd{align-items:center;background-size:cover;display:flex;flex-direction:column;justify-content:center;margin-top:',
            [0, 40],
            ';width:',
            [0, 502],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            'dd.',
            [1],
            '__contentClass1{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6c1c.png.slim.png");height:',
            [0, 136],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            'dd.',
            [1],
            '__contentClass2{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6deb.png.slim.png");height:',
            [0, 210],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            'dd.',
            [1],
            '__contentClass3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c248.png.slim.png");height:',
            [0, 280],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            'dd .',
            [1],
            'a77{align-items:center;display:flex}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            'dd .',
            [1],
            'a77:not(:last-of-type){margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            'dd .',
            [1],
            'a77 .',
            [1],
            'left,.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            'dd .',
            [1],
            'a77 .',
            [1],
            'right{height:',
            [0, 48],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            'dd .',
            [1],
            'a77 .',
            [1],
            'a78{align-items:center;display:flex;height:',
            [0, 48.9],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            'dd .',
            [1],
            'a77 .',
            [1],
            'a78 .',
            [1],
            'a79{height:',
            [0, 48.9],
            ';width:',
            [0, 48.9],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            'dd .',
            [1],
            'a77 .',
            [1],
            'a78 .',
            [1],
            'a7_{border:',
            [0, 3],
            ' solid #ff9c2f;border-left:none;border-radius:0 ',
            [0, 6],
            ' ',
            [0, 6],
            ' 0;color:#ef9200;font-size:',
            [0, 36],
            ';height:',
            [0, 48.9],
            ';line-height:',
            [0, 48.9],
            ';margin-left:',
            [0, -4],
            ';padding-left:',
            [0, 8],
            ';padding-right:',
            [0, 4],
            '}\n.',
            [1],
            'a43 .',
            [1],
            'aw2 .',
            [1],
            'btn{height:',
            [0, 98],
            ';margin-bottom:',
            [0, 40],
            ';margin-top:',
            [0, 40],
            ';width:',
            [0, 518],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/br.wxss'
        }
    );
}
