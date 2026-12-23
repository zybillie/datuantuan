$gwx3_XC_52 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_52 || [];
        function gz$gwx3_XC_52_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_52_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_52_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_52_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'onClose']);
                Z([1, false]);
                Z([3, 'a-8']);
                Z(z[0]);
                Z([3, 'bq']);
                Z([3, 'a-9']);
                Z([3, '分享群聊时，']);
                Z([3, 'a-_']);
                Z([3, '打开群待办']);
                Z([3, 'a--']);
                Z([3, '只有群主和管理员才有此功能']);
                Z([3, 'vg']);
                Z([3, 'baa']);
                Z([3, 'bab']);
                Z([3, '了解更多']);
                Z([3, 'bac']);
                Z([3, 'bad']);
                Z([3, 'onConfirm']);
                Z([3, 'a4p']);
                Z([[7], [3, 'groupGuideShareInfo']]);
                Z([[7], [3, 'type']]);
                Z([3, 'share']);
                Z([3, ' 知道了 ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_52_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_52_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_52 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_52 = true;
        var x = ['./mainAsy/a/cd.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_52_1();
            var cMCB = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var oNCB = _n('v');
            _rz(z, oNCB, 'class', 2, e, s, gg);
            var lOCB = _mz(z, 'v', ['bindtap', 3, 'class', 1], [], e, s, gg);
            _(oNCB, lOCB);
            var aPCB = _n('v');
            _rz(z, aPCB, 'class', 5, e, s, gg);
            var tQCB = _oz(z, 6, e, s, gg);
            _(aPCB, tQCB);
            var eRCB = _n('text');
            _rz(z, eRCB, 'class', 7, e, s, gg);
            var bSCB = _oz(z, 8, e, s, gg);
            _(eRCB, bSCB);
            _(aPCB, eRCB);
            _(oNCB, aPCB);
            var oTCB = _n('v');
            _rz(z, oTCB, 'class', 9, e, s, gg);
            var xUCB = _n('v');
            var oVCB = _oz(z, 10, e, s, gg);
            _(xUCB, oVCB);
            _(oTCB, xUCB);
            var fWCB = _mz(z, 'v', ['bindtap', 11, 'class', 1], [], e, s, gg);
            var cXCB = _n('v');
            _rz(z, cXCB, 'class', 13, e, s, gg);
            var hYCB = _oz(z, 14, e, s, gg);
            _(cXCB, hYCB);
            _(fWCB, cXCB);
            var oZCB = _n('v');
            _rz(z, oZCB, 'class', 15, e, s, gg);
            _(fWCB, oZCB);
            _(oTCB, fWCB);
            _(oNCB, oTCB);
            var c1CB = _n('v');
            _rz(z, c1CB, 'class', 16, e, s, gg);
            _(oNCB, c1CB);
            var o2CB = _mz(z, 'button', ['catchtap', 17, 'class', 1, 'data-info', 2, 'data-type', 3, 'openType', 4], [], e, s, gg);
            var l3CB = _oz(z, 22, e, s, gg);
            _(o2CB, l3CB);
            _(oNCB, o2CB);
            _(cMCB, oNCB);
            _(r, cMCB);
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
                g = '$gwx3_XC_52';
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
    $gwx3_XC_52();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cd.wxml'] = [$gwx3_XC_52, './mainAsy/a/cd.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cd.wxml'] = $gwx3_XC_52('./mainAsy/a/cd.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/cd.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a-8{align-items:center;background:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;height:',
            [0, 826],
            ';justify-content:center;padding:',
            [0, 48],
            ' ',
            [0, 32],
            ';position:relative;width:',
            [0, 590],
            '}\n.',
            [1],
            'a-8 .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7d42.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';position:absolute;right:',
            [0, 24],
            ';top:',
            [0, 24],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'a-8 .',
            [1],
            'a-9{font-size:',
            [0, 34],
            ';font-weight:500}\n.',
            [1],
            'a-8 .',
            [1],
            'a-9 .',
            [1],
            'a-_{color:#ff793d}\n.',
            [1],
            'a-8 .',
            [1],
            'a--{color:#151516;display:flex;font-size:',
            [0, 26],
            ';justify-content:space-between;margin-top:',
            [0, 24],
            ';width:',
            [0, 494],
            '}\n.',
            [1],
            'a-8 .',
            [1],
            'a-- .',
            [1],
            'baa{align-items:center;display:flex}\n.',
            [1],
            'a-8 .',
            [1],
            'a-- .',
            [1],
            'baa .',
            [1],
            'bab{color:#9c9c9c}\n.',
            [1],
            'a-8 .',
            [1],
            'a-- .',
            [1],
            'baa .',
            [1],
            'bac{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2f6f.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 22],
            ';width:',
            [0, 22],
            '}\n.',
            [1],
            'a-8 .',
            [1],
            'bad{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2bdb.png.slim.png");background-repeat:no-repeat;background-size:',
            [0, 494],
            ' ',
            [0, 500],
            ';height:',
            [0, 500],
            ';margin-top:',
            [0, 20],
            ';width:',
            [0, 494],
            '}\n.',
            [1],
            'a-8 .',
            [1],
            'a4p{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';margin-top:',
            [0, 36],
            ';width:100%}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/cd.wxss'
        }
    );
}
