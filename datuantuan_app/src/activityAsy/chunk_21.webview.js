$gwx4_XC_14 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_14 || [];
        function gz$gwx4_XC_14_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'showLiveWindow']]);
                Z([3, 'ao']);
                Z([
                    a,
                    [3, 'top: '],
                    [[7], [3, 'navBarHeight']],
                    [3, 'px; height: calc(100vh - '],
                    [[7], [3, 'navBarHeight']],
                    [3, 'px - 316rpx - constant(safe-area-inset-bottom)); height: calc(100vh - '],
                    [[7], [3, 'navBarHeight']],
                    [3, 'px - 316rpx - env(safe-area-inset-bottom));']
                ]);
                Z([1, false]);
                Z([3, 'kO']);
                Z([3, 'kQ']);
                Z([3, 'kP']);
                Z([3, 'kR']);
                Z([3, 'aq']);
                Z([3, 'all']);
                Z([[7], [3, 'movableX']]);
                Z([[7], [3, 'movableY']]);
                Z([[7], [3, 'showCover']]);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'liveInfo']], [3, 'liveCover']]);
                Z([3, 'ap']);
                Z([[6], [[6], [[7], [3, 'liveInfo']], [3, 'playUrlList']], [3, 'length']]);
                Z([3, 'kL']);
                Z([3, 'close']);
                Z([3, 'kN']);
                Z([3, 'at']);
                Z([[6], [[7], [3, 'liveInfo']], [3, 'playUrlList']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hideStatus']]
                ]);
                Z(z[18]);
                Z([3, 'ar']);
                Z([3, 'as']);
                Z([3, 'au']);
                Z([3, 'widthFix']);
                Z([3, 'wx/3707.gif']);
                Z([3, 'av']);
                Z([3, 'aw']);
                Z([3, '直播中']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_14 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_14 = true;
        var x = ['./activityAsy/a/h.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_14_1();
            var oNK = _v();
            _(r, oNK);
            if (_oz(z, 0, e, s, gg)) {
                oNK.wxVkey = 1;
                var lOK = _mz(z, 'movable-area', ['class', 1, 'style', 1], [], e, s, gg);
                var aPK = _mz(
                    z,
                    'movable-view',
                    ['animation', 3, 'bind:tap', 1, 'bind:touchstart', 2, 'bindchange', 3, 'bindtouchend', 4, 'class', 5, 'direction', 6, 'x', 7, 'y', 8],
                    [],
                    e,
                    s,
                    gg
                );
                var tQK = _v();
                _(aPK, tQK);
                if (_oz(z, 12, e, s, gg)) {
                    tQK.wxVkey = 1;
                    var oTK = _mz(z, 'a', ['mode', 13, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(tQK, oTK);
                }
                var eRK = _v();
                _(aPK, eRK);
                if (_oz(z, 16, e, s, gg)) {
                    eRK.wxVkey = 1;
                    var xUK = _mz(z, 'f', ['bind:onPlay', 17, 'bind:onPlayend', 1, 'bind:onvideoDecodeFail', 2, 'class', 3, 'playUrlList', 4], [], e, s, gg);
                    _(eRK, xUK);
                }
                var bSK = _v();
                _(aPK, bSK);
                if (_oz(z, 22, e, s, gg)) {
                    bSK.wxVkey = 1;
                    var oVK = _mz(z, 'v', ['catchtap', 23, 'class', 1], [], e, s, gg);
                    var fWK = _n('v');
                    _rz(z, fWK, 'class', 25, e, s, gg);
                    _(oVK, fWK);
                    _(bSK, oVK);
                    var cXK = _n('v');
                    _rz(z, cXK, 'class', 26, e, s, gg);
                    var hYK = _mz(z, 'a', ['mode', 27, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(cXK, hYK);
                    var oZK = _n('v');
                    _rz(z, oZK, 'class', 30, e, s, gg);
                    var c1K = _oz(z, 31, e, s, gg);
                    _(oZK, c1K);
                    _(cXK, oZK);
                    _(bSK, cXK);
                }
                tQK.wxXCkey = 1;
                tQK.wxXCkey = 3;
                eRK.wxXCkey = 1;
                eRK.wxXCkey = 3;
                bSK.wxXCkey = 1;
                bSK.wxXCkey = 3;
                _(lOK, aPK);
                _(oNK, lOK);
            }
            oNK.wxXCkey = 1;
            oNK.wxXCkey = 3;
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
                g = '$gwx4_XC_14';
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
    $gwx4_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/h.wxml'] = [$gwx4_XC_14, './activityAsy/a/h.wxml'];
} else {
    __wxAppCode__['activityAsy/a/h.wxml'] = $gwx4_XC_14('./activityAsy/a/h.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/h.wxss'] = setCssToHead(
        [
            '@charset "UTF-8";\n.',
            [1],
            'ao{background:transparent;bottom:0;left:0;margin:0 auto;pointer-events:none;position:fixed;right:0;top:none;width:',
            [0, 702],
            ';z-index:200}\n.',
            [1],
            'ap,.',
            [1],
            'aq{height:',
            [0, 228],
            ';width:',
            [0, 128],
            '}\n.',
            [1],
            'aq{background:#f7f7f7;border-radius:',
            [0, 4],
            ';box-shadow:0 ',
            [0, 6],
            ' ',
            [0, 16],
            ' 0 rgba(0,0,0,.2);overflow:hidden;pointer-events:auto;position:relative}\n.',
            [1],
            'ar{height:',
            [0, 60],
            ';justify-content:flex-end;position:absolute;right:0;top:0;width:',
            [0, 60],
            '}\n.',
            [1],
            'ar,.',
            [1],
            'as{display:flex}\n.',
            [1],
            'as{align-items:center;background-color:rgba(0,0,0,.34);border-radius:',
            [0, 4],
            ';height:',
            [0, 30],
            ';justify-content:center;width:',
            [0, 30],
            '}\n.',
            [1],
            'as:before{color:#fff;content:"\xD7";font-size:',
            [0, 30],
            ';line-height:1;position:relative;top:',
            [0, -3],
            '}\n.',
            [1],
            'at{height:',
            [0, 228],
            '}\n.',
            [1],
            'at,.',
            [1],
            'au{width:',
            [0, 128],
            '}\n.',
            [1],
            'au{align-items:center;background-color:rgba(255,103,34,.8);bottom:0;display:flex;height:',
            [0, 30],
            ';justify-content:center;left:0;position:absolute;right:0}\n.',
            [1],
            'au .',
            [1],
            'av{height:',
            [0, 20],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'au .',
            [1],
            'aw{color:#fff;font-size:',
            [0, 20],
            ';line-height:1}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/h.wxss'
        }
    );
}
