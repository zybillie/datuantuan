$gwx3_XC_66 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_66 || [];
        function gz$gwx3_XC_66_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_66_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_66_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_66_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'bxl']);
                Z([3, 'fo']);
                Z([3, 't']);
                Z([a, [3, '邀请到'], [[6], [[7], [3, 'pullNewDataDialog']], [3, 'pullNewNum']], [3, '位好友 获得']]);
                Z([a, [[6], [[7], [3, 'pullNewDataDialog']], [3, 'totalSubsidyAmountDesc']]]);
                Z([3, '红包 ']);
                Z(z[0]);
                Z([3, 'g0']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/751a']]]);
                Z([3, 'bxm']);
                Z([[6], [[7], [3, 'pullNewDataDialog']], [3, 'detailList']]);
                Z([3, 'index']);
                Z([3, 'aiy']);
                Z([3, 'left']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'a9k']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickName']]]);
                Z([3, 'right']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'subsidyAmountDesc']]]);
                Z([3, 'vD']);
                Z([3, 'btn']);
                Z([3, '去查看']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_66_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_66_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_66 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_66 = true;
        var x = ['./mainAsy/a/cq/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_66_1();
            var oDMB = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var lEMB = _n('v');
            _rz(z, lEMB, 'class', 2, e, s, gg);
            var aFMB = _n('v');
            _rz(z, aFMB, 'class', 3, e, s, gg);
            var tGMB = _n('v');
            _rz(z, tGMB, 'class', 4, e, s, gg);
            var eHMB = _oz(z, 5, e, s, gg);
            _(tGMB, eHMB);
            var bIMB = _n('text');
            var oJMB = _oz(z, 6, e, s, gg);
            _(bIMB, oJMB);
            _(tGMB, bIMB);
            var xKMB = _oz(z, 7, e, s, gg);
            _(tGMB, xKMB);
            _(aFMB, tGMB);
            var oLMB = _mz(z, 'v', ['catchtap', 8, 'class', 1], [], e, s, gg);
            var fMMB = _n('a');
            _rz(z, fMMB, 'src', 10, e, s, gg);
            _(oLMB, fMMB);
            _(aFMB, oLMB);
            _(lEMB, aFMB);
            var cNMB = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 11], [], e, s, gg);
            var hOMB = _v();
            _(cNMB, hOMB);
            var oPMB = function (oRMB, cQMB, lSMB, gg) {
                var tUMB = _n('v');
                _rz(z, tUMB, 'class', 14, oRMB, cQMB, gg);
                var eVMB = _n('v');
                _rz(z, eVMB, 'class', 15, oRMB, cQMB, gg);
                var bWMB = _mz(z, 'a', ['src', 16, 'vClass', 1], [], oRMB, cQMB, gg);
                _(eVMB, bWMB);
                var oXMB = _n('v');
                _rz(z, oXMB, 'class', 18, oRMB, cQMB, gg);
                var xYMB = _oz(z, 19, oRMB, cQMB, gg);
                _(oXMB, xYMB);
                _(eVMB, oXMB);
                _(tUMB, eVMB);
                var oZMB = _n('v');
                _rz(z, oZMB, 'class', 20, oRMB, cQMB, gg);
                var f1MB = _oz(z, 21, oRMB, cQMB, gg);
                _(oZMB, f1MB);
                _(tUMB, oZMB);
                _(lSMB, tUMB);
                return lSMB;
            };
            hOMB.wxXCkey = 4;
            _2z(z, 12, oPMB, e, s, gg, hOMB, 'item', 'index', 'index');
            _(lEMB, cNMB);
            var c2MB = _mz(z, 'v', ['catchtap', 22, 'class', 1], [], e, s, gg);
            var h3MB = _oz(z, 24, e, s, gg);
            _(c2MB, h3MB);
            _(lEMB, c2MB);
            _(oDMB, lEMB);
            _(r, oDMB);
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
                g = '$gwx3_XC_66';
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
    $gwx3_XC_66();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cq/a.wxml'] = [$gwx3_XC_66, './mainAsy/a/cq/a.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cq/a.wxml'] = $gwx3_XC_66('./mainAsy/a/cq/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/cq/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bxl{background:#fff;border-radius:',
            [0, 16],
            ';overflow:hidden;padding-bottom:',
            [0, 40],
            ';width:',
            [0, 590],
            '}\n.',
            [1],
            'bxl .',
            [1],
            'fo{border-bottom:',
            [0, 2],
            ' solid #f4f4f4;height:',
            [0, 130],
            ';padding-top:',
            [0, 64],
            ';position:relative}\n.',
            [1],
            'bxl .',
            [1],
            'fo .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:400;height:',
            [0, 34],
            ';line-height:',
            [0, 34],
            ';text-align:center}\n.',
            [1],
            'bxl .',
            [1],
            'fo .',
            [1],
            't wx-text{color:#ff6722}\n.',
            [1],
            'bxl .',
            [1],
            'fo .',
            [1],
            'g0{padding:',
            [0, 30],
            ' ',
            [0, 20],
            ' 0;position:absolute;right:0;top:0}\n.',
            [1],
            'bxl .',
            [1],
            'fo .',
            [1],
            'g0 wx-image{height:',
            [0, 24],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'bxl .',
            [1],
            'bxm{max-height:',
            [0, 352],
            ';padding:',
            [0, 8],
            ' 0 ',
            [0, 40],
            '}\n.',
            [1],
            'bxl .',
            [1],
            'bxm .',
            [1],
            'aiy{justify-content:space-between;margin-top:',
            [0, 24],
            ';padding:0 ',
            [0, 44],
            '}\n.',
            [1],
            'bxl .',
            [1],
            'bxm .',
            [1],
            'aiy,.',
            [1],
            'bxl .',
            [1],
            'bxm .',
            [1],
            'aiy .',
            [1],
            'left{align-items:center;display:flex}\n.',
            [1],
            'bxl .',
            [1],
            'bxm .',
            [1],
            'aiy .',
            [1],
            'left .',
            [1],
            'a9k{border-radius:',
            [0, 4],
            ';height:',
            [0, 52],
            ';width:',
            [0, 52],
            '}\n.',
            [1],
            'bxl .',
            [1],
            'bxm .',
            [1],
            'aiy .',
            [1],
            'left .',
            [1],
            'j2{color:#58595b;margin-left:',
            [0, 12],
            ';max-width:',
            [0, 300],
            ';overflow:hidden;white-space:nowrap}\n.',
            [1],
            'bxl .',
            [1],
            'bxm .',
            [1],
            'aiy .',
            [1],
            'left .',
            [1],
            'j2,.',
            [1],
            'bxl .',
            [1],
            'bxm .',
            [1],
            'aiy .',
            [1],
            'right{font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'bxl .',
            [1],
            'bxm .',
            [1],
            'aiy .',
            [1],
            'right{color:#ff6722}\n.',
            [1],
            'bxl .',
            [1],
            'btn{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';font-weight:400;height:',
            [0, 90],
            ';justify-content:center;margin:',
            [0, 16],
            ' auto 0;width:',
            [0, 502],
            '}\n::-webkit-scrollbar{color:transparent;height:0;width:0}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./mainAsy/a/cq/a.wxss:1:1145)',
        {
            path: './mainAsy/a/cq/a.wxss'
        }
    );
}
