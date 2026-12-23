$gwx11_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_5 || [];
        function gz$gwx11_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '详情']);
                Z([[7], [3, 'momentsResourceList']]);
                Z([[7], [3, 'isSelf']]);
                Z([3, 'handleNavToXc']);
                Z([3, '前往买买相册小程序编辑']);
                Z([3, 'cancel']);
                Z([3, 'handleCancel']);
                Z([3, 'handleConfirm']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hasTrans']],
                    [1, 'b'],
                    [1, '']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'hasTrans']],
                    [1, '已经转存'],
                    [1, '转存相册']
                ]);
                Z([3, '保存图文']);
                Z([3, 'cancel-confirm']);
                Z([[7], [3, 'showMediaPreviewer']]);
                Z([3, 'handleClosePreviewer']);
                Z([[7], [3, 'previewIndex']]);
                Z([[7], [3, 'momentsImgaes']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_5 = true;
        var x = ['./packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxml', 'a.wxml', '../../b/a/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_5_1();
            var tUG = _n('r');
            _rz(z, tUG, 'style', 0, e, s, gg);
            var eVG = e_[x[0]].j;
            var xYG = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tUG, xYG);
            var bWG = _v();
            _(tUG, bWG);
            if (_oz(z, 2, e, s, gg)) {
                bWG.wxVkey = 1;
                var oZG = _v();
                _(bWG, oZG);
                if (_oz(z, 3, e, s, gg)) {
                    oZG.wxVkey = 1;
                    var f1G = _mz(z, 'hw', ['bind:cancel', 4, 'cancelText', 1, 'type', 2], [], e, s, gg);
                    var c2G = e_[x[0]].j;
                    _ic(x[1], e_, x[0], e, s, f1G, gg);
                    c2G.pop();
                    _(oZG, f1G);
                } else {
                    oZG.wxVkey = 2;
                    var h3G = _mz(z, 'hw', ['bind:cancel', 7, 'bind:confirm', 1, 'cancelClass', 2, 'cancelText', 3, 'okText', 4, 'type', 5], [], e, s, gg);
                    var o4G = e_[x[0]].j;
                    _ic(x[1], e_, x[0], e, s, h3G, gg);
                    o4G.pop();
                    _(oZG, h3G);
                }
                oZG.wxXCkey = 1;
                oZG.wxXCkey = 3;
                oZG.wxXCkey = 3;
            }
            var oXG = _v();
            _(tUG, oXG);
            if (_oz(z, 13, e, s, gg)) {
                oXG.wxVkey = 1;
                var c5G = _mz(z, 'm8', ['enableWXPreview', -1, 'bindclose', 14, 'current', 1, 'sources', 2], [], e, s, gg);
                _(oXG, c5G);
            }
            _ic(x[2], e_, x[0], e, s, tUG, gg);
            bWG.wxXCkey = 1;
            bWG.wxXCkey = 3;
            oXG.wxXCkey = 1;
            oXG.wxXCkey = 3;
            eVG.pop();
            _(r, tUG);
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
                g = '$gwx11_XC_5';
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
    $gwx11_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxml'] = [$gwx11_XC_5, './packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxml'];
} else {
    __wxAppCode__['packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxml'] = $gwx11_XC_5('./packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ed_{background-color:#fff;border-radius:',
            [0, 16],
            ';color:#151516;padding:',
            [0, 48],
            ' ',
            [0, 32],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'ed_ .',
            [1],
            't{font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            ';margin-bottom:',
            [0, 49],
            ';text-align:center}\n.',
            [1],
            'ed_ .',
            [1],
            'ed-{background-color:rgba(21,21,22,.03);border-radius:',
            [0, 16],
            ';font-size:',
            [0, 30],
            ';padding:',
            [0, 40],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'ed_ .',
            [1],
            'ed- .',
            [1],
            'dh3{line-height:',
            [0, 42],
            ';margin-bottom:',
            [0, 40],
            ';text-align:center}\n.',
            [1],
            'ed_ .',
            [1],
            'ed- .',
            [1],
            'cr-{align-items:flex-start;color:#58595b;display:flex;line-height:',
            [0, 46],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'ed_ .',
            [1],
            'ed- .',
            [1],
            'hu{flex-shrink:0;height:',
            [0, 40],
            ';margin-right:',
            [0, 22],
            ';margin-top:',
            [0, 2],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'ed_ .',
            [1],
            'a37{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin-top:',
            [0, 49],
            ';text-align:center}\nbody{background:#fff}\n.',
            [1],
            'b{opacity:.5}\n.',
            [1],
            'ef6{padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'ef7{align-items:flex-start;display:flex;justify-content:space-between;padding:',
            [0, 32],
            ' 0 ',
            [0, 170],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'ef7 .',
            [1],
            'ef8{border-radius:',
            [0, 8],
            ';height:',
            [0, 84],
            ';width:',
            [0, 84],
            '}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            't{color:#576b95;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 44],
            ';width:',
            [0, 586],
            '}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            'dh{align-items:center;display:flex;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            'dh .',
            [1],
            'g5{color:#ff6722;font-size:',
            [0, 32],
            ';line-height:1}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            'dh .',
            [1],
            'abm{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/eb47.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;color:#ff6722;font-size:',
            [0, 22],
            ';height:',
            [0, 32],
            ';line-height:',
            [0, 32],
            ';margin-left:',
            [0, 4],
            ';padding-left:',
            [0, 12],
            ';width:',
            [0, 86],
            '}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            'dl{color:#151516;font-size:',
            [0, 32],
            ';line-height:',
            [0, 44],
            ';margin-top:',
            [0, 18],
            ';width:',
            [0, 586],
            ';word-break:break-all}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            'e9{align-items:center;display:flex;flex-wrap:wrap;margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            'e9 .',
            [1],
            'fj{margin-left:',
            [0, 12],
            ';position:relative}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            'e9 .',
            [1],
            'fj,.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            'e9 .',
            [1],
            'fj .',
            [1],
            'd8-{height:',
            [0, 188],
            ';width:',
            [0, 188],
            '}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            'e9 .',
            [1],
            'fj:nth-child(3n+1){margin-left:0}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            'e9 .',
            [1],
            'fj:nth-child(n+4){margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            'e9 .',
            [1],
            'fj .',
            [1],
            'ea{height:',
            [0, 62],
            ';left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:',
            [0, 62],
            '}\n.',
            [1],
            'ef7 .',
            [1],
            'ef9 .',
            [1],
            'd1{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;margin-top:',
            [0, 32],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxss:1:724)',
        {
            path: './packageCreateSub/pages/xcMaterialDetail/xcMaterialDetail.wxss'
        }
    );
}
