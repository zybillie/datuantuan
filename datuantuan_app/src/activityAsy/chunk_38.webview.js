$gwx4_XC_32 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_32 || [];
        function gz$gwx4_XC_32_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_32_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_32_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_32_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'iw external-class']);
                Z([
                    [2, '!'],
                    [[7], [3, 'url']]
                ]);
                Z([3, 'aspectFit']);
                Z([
                    [2, '||'],
                    [[7], [3, 'cover']],
                    [[7], [3, 'defaultVideoCover']]
                ]);
                Z([3, 'ix']);
                Z([3, 'aspectFill']);
                Z(z[3]);
                Z([3, 'iy']);
                Z([3, 'wx/794d']);
                Z([3, 'iz']);
                Z([[7], [3, 'playing']]);
                Z([3, 'lw']);
                Z([3, 'lz']);
                Z([1, 0]);
                Z([3, '_video']);
                Z([3, 'contain']);
                Z([[7], [3, 'url']]);
                Z([3, 'lx']);
                Z(z[2]);
                Z(z[3]);
                Z(z[4]);
                Z([3, 'wx/6cf8']);
                Z([3, 'ea']);
                Z(z[5]);
                Z(z[3]);
                Z(z[7]);
                Z(z[8]);
                Z(z[9]);
                Z([[7], [3, 'aigcVideo']]);
                Z([3, 'i0']);
                Z([3, '疑似使用了AI生成技术']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_32_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_32_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_32 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_32 = true;
        var x = ['./activityAsy/a/z.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_32_1();
            var hA9 = _n('v');
            _rz(z, hA9, 'class', 0, e, s, gg);
            var oB9 = _v();
            _(hA9, oB9);
            if (_oz(z, 1, e, s, gg)) {
                oB9.wxVkey = 1;
                var cC9 = _mz(z, 'a', ['mode', 2, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(oB9, cC9);
                var oD9 = _mz(z, 'a', ['mode', 5, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(oB9, oD9);
                var lE9 = _mz(z, 'a', ['src', 8, 'vClass', 1], [], e, s, gg);
                _(oB9, lE9);
            } else if (_oz(z, 10, e, s, gg)) {
                oB9.wxVkey = 2;
                var aF9 = _mz(
                    z,
                    'video',
                    ['autoplay', -1, 'showFullscreenBtn', -1, 'showMuteBtn', -1, 'bindended', 11, 'bindtimeupdate', 1, 'direction', 2, 'id', 3, 'objectFit', 4, 'src', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(oB9, aF9);
            } else {
                oB9.wxVkey = 3;
                var tG9 = _n('v');
                _rz(z, tG9, 'catchtap', 17, e, s, gg);
                var eH9 = _mz(z, 'a', ['mode', 18, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(tG9, eH9);
                var bI9 = _mz(z, 'a', ['src', 21, 'vClass', 1], [], e, s, gg);
                _(tG9, bI9);
                var oJ9 = _mz(z, 'a', ['mode', 23, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(tG9, oJ9);
                var xK9 = _mz(z, 'a', ['src', 26, 'vClass', 1], [], e, s, gg);
                _(tG9, xK9);
                _(oB9, tG9);
            }
            oB9.wxXCkey = 1;
            oB9.wxXCkey = 3;
            oB9.wxXCkey = 3;
            _(r, hA9);
            var c08 = _v();
            _(r, c08);
            if (_oz(z, 28, e, s, gg)) {
                c08.wxVkey = 1;
                var oL9 = _n('v');
                _rz(z, oL9, 'class', 29, e, s, gg);
                var fM9 = _oz(z, 30, e, s, gg);
                _(oL9, fM9);
                _(c08, oL9);
            }
            c08.wxXCkey = 1;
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
                g = '$gwx4_XC_32';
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
    $gwx4_XC_32();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/z.wxml'] = [$gwx4_XC_32, './activityAsy/a/z.wxml'];
} else {
    __wxAppCode__['activityAsy/a/z.wxml'] = $gwx4_XC_32('./activityAsy/a/z.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/z.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'iw{border-radius:',
            [0, 8],
            ';overflow:hidden;position:relative}\n.',
            [1],
            'iw,.',
            [1],
            'iw wx-video{height:100%;width:100%}\n.',
            [1],
            'iw .',
            [1],
            'ea{height:',
            [0, 76],
            ';left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:',
            [0, 76],
            ';z-index:10}\n.',
            [1],
            'iw .',
            [1],
            'ix{z-index:7}\n.',
            [1],
            'iw .',
            [1],
            'ix,.',
            [1],
            'iw .',
            [1],
            'iy{bottom:0;height:100%;left:0;position:absolute;right:0;top:0;width:100%}\n.',
            [1],
            'iw .',
            [1],
            'iy{-webkit-filter:blur(',
            [0, 10],
            ');filter:blur(',
            [0, 10],
            ');z-index:2}\n.',
            [1],
            'iw .',
            [1],
            'iz{bottom:0;height:100%;left:0;opacity:.79;position:absolute;right:0;top:0;width:100%;z-index:5}\n.',
            [1],
            'i0{align-items:center;color:#ccc;display:flex;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'i0::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9b1cf5.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 28],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 28],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./activityAsy/a/z.wxss:1:66)',
        {
            path: './activityAsy/a/z.wxss'
        }
    );
}
