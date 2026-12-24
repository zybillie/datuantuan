$gwx16_XC_11 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_11 || [];
        function gz$gwx16_XC_11_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '店铺公告']);
                Z([3, 'ffw']);
                Z([3, 'wx/c768']);
                Z([3, 'ffx']);
                Z([3, 'dd']);
                Z([[7], [3, 'list']]);
                Z([3, 'index']);
                Z([3, 'ty']);
                Z([3, 'd1']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'onlineDate']]]);
                Z([3, 'ffy']);
                Z([3, 'left']);
                Z([3, 't']);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([3, 'ffz']);
                Z([3, '上新']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'title']]]);
                Z([3, 'dl']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'description']]]);
                Z([3, 'handleClick']);
                Z([3, 'a4p']);
                Z([[7], [3, 'index']]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'btnText']],
                        [1, '去看看']
                    ]
                ]);
                Z([3, 'ly']);
                Z([3, 'h9']);
                Z([3, 'closeDialog']);
                Z([3, 'O4']);
                Z([[7], [3, 'customShareDialogConfigObj']]);
                Z([3, 'showCustomShareDialog']);
                Z([[7], [3, 'showCustomShareDialog']]);
                Z([3, 'O5']);
                Z(z[26]);
                Z([3, 'O6']);
                Z([[7], [3, 'mallEntranceDialogConfigObj']]);
                Z([3, 'showMallEntranceDialog']);
                Z([[7], [3, 'showMallEntranceDialog']]);
                Z([[7], [3, 'showCanvas']]);
                Z([3, 'generatePoster']);
                Z([3, 'generatePosterFail']);
                Z([[7], [3, 'imageData']]);
                Z([3, 'saveImage']);
                Z([[7], [3, 'shareImage']]);
                Z([[7], [3, 'showShareImage']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_11 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_11 = true;
        var x = ['./packageMallToB/pages/mallLanding/mallLanding.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_11_1();
            var eVU = _n('r');
            _rz(z, eVU, 'style', 0, e, s, gg);
            var oXU = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eVU, oXU);
            var xYU = _n('v');
            _rz(z, xYU, 'class', 2, e, s, gg);
            var oZU = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(xYU, oZU);
            var f1U = _n('v');
            _rz(z, f1U, 'class', 5, e, s, gg);
            var c2U = _v();
            _(f1U, c2U);
            var h3U = function (c5U, o4U, o6U, gg) {
                var a8U = _n('v');
                _rz(z, a8U, 'class', 8, c5U, o4U, gg);
                var t9U = _n('v');
                _rz(z, t9U, 'class', 9, c5U, o4U, gg);
                var e0U = _oz(z, 10, c5U, o4U, gg);
                _(t9U, e0U);
                _(a8U, t9U);
                var bAV = _n('v');
                _rz(z, bAV, 'class', 11, c5U, o4U, gg);
                var oBV = _n('v');
                _rz(z, oBV, 'class', 12, c5U, o4U, gg);
                var xCV = _n('v');
                _rz(z, xCV, 'class', 13, c5U, o4U, gg);
                var oDV = _v();
                _(xCV, oDV);
                if (_oz(z, 14, c5U, o4U, gg)) {
                    oDV.wxVkey = 1;
                    var fEV = _n('v');
                    _rz(z, fEV, 'class', 15, c5U, o4U, gg);
                    var cFV = _oz(z, 16, c5U, o4U, gg);
                    _(fEV, cFV);
                    _(oDV, fEV);
                }
                var hGV = _n('text');
                var oHV = _oz(z, 17, c5U, o4U, gg);
                _(hGV, oHV);
                _(xCV, hGV);
                oDV.wxXCkey = 1;
                _(oBV, xCV);
                var cIV = _n('v');
                _rz(z, cIV, 'class', 18, c5U, o4U, gg);
                var oJV = _oz(z, 19, c5U, o4U, gg);
                _(cIV, oJV);
                _(oBV, cIV);
                _(bAV, oBV);
                var lKV = _mz(z, 'v', ['bindtap', 20, 'class', 1, 'data-idx', 2], [], c5U, o4U, gg);
                var aLV = _oz(z, 23, c5U, o4U, gg);
                _(lKV, aLV);
                _(bAV, lKV);
                _(a8U, bAV);
                var tMV = _n('v');
                _rz(z, tMV, 'class', 24, c5U, o4U, gg);
                _(a8U, tMV);
                var eNV = _n('v');
                _rz(z, eNV, 'class', 25, c5U, o4U, gg);
                _(a8U, eNV);
                _(o6U, a8U);
                return o6U;
            };
            c2U.wxXCkey = 2;
            _2z(z, 6, h3U, e, s, gg, c2U, 'item', 'index', 'index');
            _(xYU, f1U);
            _(eVU, xYU);
            var bOV = _mz(z, 'px', ['bindclose', 26, 'bindconfirm', 1, 'config', 2, 'data-key', 3, 'show', 4], [], e, s, gg);
            _(eVU, bOV);
            var oPV = _mz(z, 'px', ['bindcancel', 31, 'bindclose', 1, 'bindconfirm', 2, 'config', 3, 'data-key', 4, 'show', 5], [], e, s, gg);
            _(eVU, oPV);
            var bWU = _v();
            _(eVU, bWU);
            if (_oz(z, 37, e, s, gg)) {
                bWU.wxVkey = 1;
                var xQV = _mz(z, 'dg', ['bind:generatePoster', 38, 'bind:generatePosterFail', 1, 'imageData', 2], [], e, s, gg);
                _(bWU, xQV);
            }
            var oRV = _mz(z, 'h', ['bind:save', 41, 'shareImage', 1, 'show', 2], [], e, s, gg);
            _(eVU, oRV);
            bWU.wxXCkey = 1;
            bWU.wxXCkey = 3;
            _(r, eVU);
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
                g = '$gwx16_XC_11';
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
    $gwx16_XC_11();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallLanding/mallLanding.wxml'] = [$gwx16_XC_11, './packageMallToB/pages/mallLanding/mallLanding.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallLanding/mallLanding.wxml'] = $gwx16_XC_11('./packageMallToB/pages/mallLanding/mallLanding.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageMallToB/pages/mallLanding/mallLanding.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ffw{background-color:var(--theme-color-green,#07c160);background-repeat:no-repeat;background-size:contain;padding-bottom:',
            [0, 74],
            ';padding-top:',
            [0, 182],
            ';position:relative}\n.',
            [1],
            'ffw .',
            [1],
            'ffx{height:',
            [0, 490],
            ';left:',
            [0, -90],
            ';position:absolute;top:',
            [0, -74],
            ';width:',
            [0, 848],
            '}\n.',
            [1],
            'dd{background-color:#fff;border-radius:',
            [0, 16],
            ';margin:0 auto;padding:',
            [0, 48],
            ' 0 ',
            [0, 28],
            ';width:',
            [0, 702],
            '}\n.',
            [1],
            'dd,.',
            [1],
            'ty{position:relative}\n.',
            [1],
            'ty{display:flex;flex-direction:column;line-height:1;width:100%}\n.',
            [1],
            'ty .',
            [1],
            'd1{color:#58595b;font-size:',
            [0, 28],
            ';margin:0 ',
            [0, 24],
            ' 0 ',
            [0, 50],
            '}\n.',
            [1],
            'ty .',
            [1],
            'ffy{align-items:center;display:flex;margin:',
            [0, 36],
            ' ',
            [0, 24],
            ' ',
            [0, 60],
            ' ',
            [0, 50],
            '}\n.',
            [1],
            'ty .',
            [1],
            'ffy .',
            [1],
            'left{flex-grow:1;margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'ty .',
            [1],
            'ffy .',
            [1],
            'left .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'ty .',
            [1],
            'ffy .',
            [1],
            'left .',
            [1],
            't .',
            [1],
            'ffz{align-items:center;border:1px solid #ff722c;border-radius:2px;box-sizing:border-box;color:#ff722c;display:flex;float:left;font-size:',
            [0, 24],
            ';height:',
            [0, 40],
            ';line-height:1;margin-right:',
            [0, 8],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'ty .',
            [1],
            'ffy .',
            [1],
            'left .',
            [1],
            'dl{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 36],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'ty .',
            [1],
            'ffy .',
            [1],
            'a4p{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;flex-shrink:0;font-size:',
            [0, 28],
            ';padding:',
            [0, 16],
            ' ',
            [0, 30],
            '}\n.',
            [1],
            'ty .',
            [1],
            'ly{background-color:#9c9c9c;border-radius:50%;height:5px;left:',
            [0, 24],
            ';top:',
            [0, 9],
            ';width:5px}\n.',
            [1],
            'ty .',
            [1],
            'h9,.',
            [1],
            'ty .',
            [1],
            'ly{position:absolute}\n.',
            [1],
            'ty .',
            [1],
            'h9{background-color:rgba(0,0,0,.16);height:100%;left:',
            [0, 28],
            ';top:',
            [0, 19],
            ';width:1px}\n.',
            [1],
            'ty:last-of-type .',
            [1],
            'h9{display:none}\n'
        ],
        undefined,
        {
            path: './packageMallToB/pages/mallLanding/mallLanding.wxss'
        }
    );
}
