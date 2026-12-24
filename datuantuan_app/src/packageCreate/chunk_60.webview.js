$gwx10_XC_57 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_57 || [];
        function gz$gwx10_XC_57_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'useMallTemplate']],
                        [1, '店铺'],
                        [1, '']
                    ],
                    [3, '物流方式']
                ]);
                Z([3, 'd9v']);
                Z([
                    [2, '>'],
                    [[7], [3, 'nonDyRegionCnt']],
                    [1, 0]
                ]);
                Z([3, 'goToSetNoShipping']);
                Z([3, 'd9w']);
                Z([3, 'd9x']);
                Z([a, [3, '您已设置'], [[7], [3, 'nonDyRegionCnt']], [3, '个不配送地区']]);
                Z([3, 'd9y']);
                Z([3, '查看']);
                Z([[7], [3, 'isNearbyGroup']]);
                Z([3, 'd97']);
                Z([3, 'd9z']);
                Z([3, 'd90']);
                Z([3, 't']);
                Z([3, '请选择物流方式']);
                Z(z[12]);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
                Z([[7], [3, 'canSelectMultiLogistics']]);
                Z([3, 'd93']);
                Z([3, '可同时选择快递/同城配送/顾客自提']);
                Z([[7], [3, 'showLogisticsIntr']]);
                Z([3, 'forwardTeach']);
                Z([3, '8677669']);
                Z(z[25]);
                Z([3, 'd91']);
                Z([3, ' 了解物流方式 ']);
                Z([[7], [3, 'showFirstSetToast']]);
                Z([3, 'd92']);
                Z([3, '点击了解选择更适配您生意的物流方式']);
                Z([3, 'd94']);
                Z([3, 'c8j']);
                Z([3, 'handleSubmit']);
                Z([3, 'lm']);
                Z([3, '确定']);
                Z([[7], [3, 'showGuidancePopup']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'inner']);
                Z([3, 'showGuidancePopup']);
                Z([3, 'd98']);
                Z(z[14]);
                Z([3, '温馨提示']);
                Z([3, 'd95']);
                Z([3, '快递订单']);
                Z([3, 'd99']);
                Z([3, '发货后请上传物流单号']);
                Z(z[44]);
                Z([3, '同城配送订单']);
                Z(z[46]);
                Z([3, '团长配送时请引导团员扫码核销或确认收货']);
                Z(z[44]);
                Z([3, '顾客自提订单']);
                Z(z[46]);
                Z([3, '团员取货时请引导团员扫码核销或确认收货']);
                Z(z[44]);
                Z([3, '无需物流订单']);
                Z(z[46]);
                Z([3, '交易完成后请引导团员确认收货']);
                Z([3, 'handleGoNext']);
                Z([3, 'uo']);
                Z([3, '8688517']);
                Z([3, '我知道了']);
                Z([3, 'handleNoAgain']);
                Z([3, 'd9_']);
                Z([3, '8690805']);
                Z([3, '不再提醒']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_57 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_57 = true;
        var x = ['./packageCreate/pages/logisticsMethod/logisticsMethod.wxml', 'b/c.wxml', 'b/a.wxml', 'b/b.wxml', 'b/d.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_57_1();
            var lCCG = _n('r');
            _rz(z, lCCG, 'style', 0, e, s, gg);
            var tECG = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lCCG, tECG);
            var eFCG = _n('v');
            _rz(z, eFCG, 'class', 2, e, s, gg);
            var bGCG = _v();
            _(eFCG, bGCG);
            if (_oz(z, 3, e, s, gg)) {
                bGCG.wxVkey = 1;
                var xICG = _mz(z, 'v', ['bindtap', 4, 'class', 1], [], e, s, gg);
                var oJCG = _n('v');
                _rz(z, oJCG, 'class', 6, e, s, gg);
                var fKCG = _oz(z, 7, e, s, gg);
                _(oJCG, fKCG);
                _(xICG, oJCG);
                var cLCG = _n('v');
                _rz(z, cLCG, 'class', 8, e, s, gg);
                var hMCG = _oz(z, 9, e, s, gg);
                _(cLCG, hMCG);
                _(xICG, cLCG);
                _(bGCG, xICG);
            }
            var oHCG = _v();
            _(eFCG, oHCG);
            if (_oz(z, 10, e, s, gg)) {
                oHCG.wxVkey = 1;
                var oNCG = _n('v');
                _rz(z, oNCG, 'class', 11, e, s, gg);
                var cOCG = _n('v');
                _rz(z, cOCG, 'class', 12, e, s, gg);
                var oPCG = _n('v');
                _rz(z, oPCG, 'class', 13, e, s, gg);
                var lQCG = _n('v');
                _rz(z, lQCG, 'class', 14, e, s, gg);
                var aRCG = _oz(z, 15, e, s, gg);
                _(lQCG, aRCG);
                _(oPCG, lQCG);
                _(cOCG, oPCG);
                _(oNCG, cOCG);
                var tSCG = _n('v');
                var eTCG = e_[x[0]].j;
                _ic(x[1], e_, x[0], e, s, tSCG, gg);
                _ic(x[2], e_, x[0], e, s, tSCG, gg);
                eTCG.pop();
                eTCG.pop();
                _(oNCG, tSCG);
                _(oHCG, oNCG);
            } else {
                oHCG.wxVkey = 2;
                var bUCG = _n('v');
                _rz(z, bUCG, 'class', 16, e, s, gg);
                var oVCG = _n('v');
                _rz(z, oVCG, 'class', 17, e, s, gg);
                var oXCG = _n('v');
                var cZCG = _n('v');
                _rz(z, cZCG, 'class', 18, e, s, gg);
                var h1CG = _oz(z, 19, e, s, gg);
                _(cZCG, h1CG);
                _(oXCG, cZCG);
                var fYCG = _v();
                _(oXCG, fYCG);
                if (_oz(z, 20, e, s, gg)) {
                    fYCG.wxVkey = 1;
                    var o2CG = _n('v');
                    _rz(z, o2CG, 'class', 21, e, s, gg);
                    var c3CG = _oz(z, 22, e, s, gg);
                    _(o2CG, c3CG);
                    _(fYCG, o2CG);
                }
                fYCG.wxXCkey = 1;
                _(oVCG, oXCG);
                var xWCG = _v();
                _(oVCG, xWCG);
                if (_oz(z, 23, e, s, gg)) {
                    xWCG.wxVkey = 1;
                    var o4CG = _mz(z, 'e', ['useNew', -1, 'bindtap', 24, 'data-log', 1, 'log', 2, 'observerClass', 3], [], e, s, gg);
                    var a6CG = _oz(z, 28, e, s, gg);
                    _(o4CG, a6CG);
                    var l5CG = _v();
                    _(o4CG, l5CG);
                    if (_oz(z, 29, e, s, gg)) {
                        l5CG.wxVkey = 1;
                        var t7CG = _n('v');
                        _rz(z, t7CG, 'class', 30, e, s, gg);
                        var e8CG = _oz(z, 31, e, s, gg);
                        _(t7CG, e8CG);
                        _(l5CG, t7CG);
                    }
                    l5CG.wxXCkey = 1;
                    _(xWCG, o4CG);
                }
                xWCG.wxXCkey = 1;
                xWCG.wxXCkey = 3;
                _(bUCG, oVCG);
                _(oHCG, bUCG);
                var b9CG = _n('v');
                _rz(z, b9CG, 'class', 32, e, s, gg);
                var o0CG = e_[x[0]].j;
                _ic(x[2], e_, x[0], e, s, b9CG, gg);
                _ic(x[3], e_, x[0], e, s, b9CG, gg);
                _ic(x[1], e_, x[0], e, s, b9CG, gg);
                _ic(x[4], e_, x[0], e, s, b9CG, gg);
                o0CG.pop();
                o0CG.pop();
                o0CG.pop();
                o0CG.pop();
                _(oHCG, b9CG);
            }
            bGCG.wxXCkey = 1;
            oHCG.wxXCkey = 1;
            oHCG.wxXCkey = 3;
            _(lCCG, eFCG);
            var xADG = _n('v');
            _rz(z, xADG, 'class', 33, e, s, gg);
            var oBDG = _mz(z, 'button', ['bindtap', 34, 'class', 1], [], e, s, gg);
            var fCDG = _oz(z, 36, e, s, gg);
            _(oBDG, fCDG);
            _(xADG, oBDG);
            _(lCCG, xADG);
            var aDCG = _v();
            _(lCCG, aDCG);
            if (_oz(z, 37, e, s, gg)) {
                aDCG.wxVkey = 1;
                var cDDG = _mz(z, 'c', ['bind:close', 38, 'closeType', 1, 'data-path', 2], [], e, s, gg);
                var hEDG = _n('v');
                _rz(z, hEDG, 'class', 41, e, s, gg);
                var oFDG = _n('v');
                _rz(z, oFDG, 'class', 42, e, s, gg);
                var cGDG = _oz(z, 43, e, s, gg);
                _(oFDG, cGDG);
                _(hEDG, oFDG);
                var oHDG = _n('v');
                _rz(z, oHDG, 'class', 44, e, s, gg);
                var lIDG = _oz(z, 45, e, s, gg);
                _(oHDG, lIDG);
                _(hEDG, oHDG);
                var aJDG = _n('v');
                _rz(z, aJDG, 'class', 46, e, s, gg);
                var tKDG = _oz(z, 47, e, s, gg);
                _(aJDG, tKDG);
                _(hEDG, aJDG);
                var eLDG = _n('v');
                _rz(z, eLDG, 'class', 48, e, s, gg);
                var bMDG = _oz(z, 49, e, s, gg);
                _(eLDG, bMDG);
                _(hEDG, eLDG);
                var oNDG = _n('v');
                _rz(z, oNDG, 'class', 50, e, s, gg);
                var xODG = _oz(z, 51, e, s, gg);
                _(oNDG, xODG);
                _(hEDG, oNDG);
                var oPDG = _n('v');
                _rz(z, oPDG, 'class', 52, e, s, gg);
                var fQDG = _oz(z, 53, e, s, gg);
                _(oPDG, fQDG);
                _(hEDG, oPDG);
                var cRDG = _n('v');
                _rz(z, cRDG, 'class', 54, e, s, gg);
                var hSDG = _oz(z, 55, e, s, gg);
                _(cRDG, hSDG);
                _(hEDG, cRDG);
                var oTDG = _n('v');
                _rz(z, oTDG, 'class', 56, e, s, gg);
                var cUDG = _oz(z, 57, e, s, gg);
                _(oTDG, cUDG);
                _(hEDG, oTDG);
                var oVDG = _n('v');
                _rz(z, oVDG, 'class', 58, e, s, gg);
                var lWDG = _oz(z, 59, e, s, gg);
                _(oVDG, lWDG);
                _(hEDG, oVDG);
                var aXDG = _mz(z, 'v', ['bindtap', 60, 'class', 1, 'data-path', 2], [], e, s, gg);
                var tYDG = _oz(z, 63, e, s, gg);
                _(aXDG, tYDG);
                _(hEDG, aXDG);
                var eZDG = _mz(z, 'v', ['bindtap', 64, 'class', 1, 'data-log', 2], [], e, s, gg);
                var b1DG = _oz(z, 67, e, s, gg);
                _(eZDG, b1DG);
                _(hEDG, eZDG);
                _(cDDG, hEDG);
                _(aDCG, cDDG);
            }
            aDCG.wxXCkey = 1;
            aDCG.wxXCkey = 3;
            _(r, lCCG);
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
                g = '$gwx10_XC_57';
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
    $gwx10_XC_57();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/logisticsMethod/logisticsMethod.wxml'] = [$gwx10_XC_57, './packageCreate/pages/logisticsMethod/logisticsMethod.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/logisticsMethod/logisticsMethod.wxml'] = $gwx10_XC_57('./packageCreate/pages/logisticsMethod/logisticsMethod.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/logisticsMethod/logisticsMethod.wxss'] = setCssToHead(
        [
            '@keyframes rotate-animation{0%{transform:rotate(0)}\n100%{transform:rotate(1turn)}\n}wx-button,wx-button::after{border:none;border-radius:0}\n.',
            [1],
            'o5{align-items:center;display:flex}\n.',
            [1],
            'd9u{border:1px solid rgba(255,103,34,.4);border-radius:',
            [0, 4],
            ';color:#ff6722;font-size:',
            [0, 24],
            ';line-height:1;margin-left:',
            [0, 8],
            ';padding:',
            [0, 4],
            ' ',
            [0, 8],
            '}\n.',
            [1],
            'd9v{overflow:hidden;padding-bottom:calc(',
            [0, 162],
            ' + env(safe-area-inset-bottom))}\n.',
            [1],
            'd9v .',
            [1],
            'd9w{align-items:center;background-color:#fff9e4;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 70],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'd9v .',
            [1],
            'd9w .',
            [1],
            'd9x{color:#ff6722}\n.',
            [1],
            'd9v .',
            [1],
            'd9w .',
            [1],
            'd9y{color:#9c9c9c}\n.',
            [1],
            'd9v .',
            [1],
            'd9z{background-color:#fff;line-height:1;padding:',
            [0, 28],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'd9v .',
            [1],
            'd9z .',
            [1],
            'd90{align-items:center;display:flex;justify-content:space-between}\n.',
            [1],
            'd9v .',
            [1],
            'd9z .',
            [1],
            'd90 .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'd9v .',
            [1],
            'd9z .',
            [1],
            'd90 .',
            [1],
            'd91{align-items:center;border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';padding:0 ',
            [0, 16],
            ';position:relative}\n.',
            [1],
            'd9v .',
            [1],
            'd9z .',
            [1],
            'd90 .',
            [1],
            'd91 .',
            [1],
            'd92{background:rgba(0,0,0,.8);border-radius:',
            [0, 8],
            ';bottom:',
            [0, -14],
            ';color:#fff;font-size:',
            [0, 24],
            ';height:',
            [0, 80],
            ';line-height:',
            [0, 32],
            ';padding:',
            [0, 8],
            ';position:absolute;right:0;text-align:center;transform:translateY(100%);width:',
            [0, 232],
            '}\n.',
            [1],
            'd9v .',
            [1],
            'd9z .',
            [1],
            'd90 .',
            [1],
            'd91 .',
            [1],
            'd92::before{border-color:transparent transparent rgba(0,0,0,.8);border-style:solid;border-width:0 ',
            [0, 8],
            ' ',
            [0, 6],
            ';content:"";height:0;left:',
            [0, 136],
            ';position:absolute;top:',
            [0, -6],
            ';width:0}\n.',
            [1],
            'd9v .',
            [1],
            'd9z .',
            [1],
            'd93{color:#9c9c9c;font-size:',
            [0, 26],
            ';margin-top:',
            [0, 14],
            '}\n.',
            [1],
            'd9v .',
            [1],
            'd94{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'd9v .',
            [1],
            'd94,.',
            [1],
            'd9v .',
            [1],
            'd95{background-color:#fff}\n.',
            [1],
            'd9v .',
            [1],
            'd95{overflow:hidden}\n.',
            [1],
            'd9v .',
            [1],
            'd95.',
            [1],
            'lz .',
            [1],
            'apx .',
            [1],
            'r8{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9f99.png.slim.png")}\n.',
            [1],
            'd9v .',
            [1],
            'd95:not(:last-child){border-bottom:',
            [0, 2],
            ' solid rgba(0,0,0,.03)}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'apx{align-items:center;display:flex;padding:',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'apx .',
            [1],
            'a8x{display:flex;min-height:',
            [0, 36],
            '}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'apx .',
            [1],
            'a8x .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 36],
            '}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'apx .',
            [1],
            'a8x .',
            [1],
            'abm{background-color:rgba(7,193,96,.12);border-radius:',
            [0, 4],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 24],
            ';height:',
            [0, 36],
            ';line-height:',
            [0, 36],
            ';margin-left:',
            [0, 8],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'apx .',
            [1],
            'r8{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/aa37.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 36],
            ' ',
            [0, 36],
            ';height:',
            [0, 72],
            ';position:absolute;right:',
            [0, 32],
            ';top:50%;transform:translate(',
            [0, 18],
            ',-50%);width:',
            [0, 72],
            '}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'gr{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 26],
            ';line-height:1;margin:',
            [0, -28],
            ' ',
            [0, 100],
            ' ',
            [0, 8],
            ' ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'gr .',
            [1],
            'cvy{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6d79.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 32],
            ' ',
            [0, 32],
            ';height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'd7j{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';margin:0 ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'd7j .',
            [1],
            'a6o{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 96],
            ';justify-content:space-between;padding-left:',
            [0, 24],
            ';padding-right:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'd7j .',
            [1],
            'a6o:not(:last-child){border-bottom:',
            [0, 2],
            ' solid rgba(0,0,0,.03)}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'd7j .',
            [1],
            'a6o .',
            [1],
            't{align-items:center;color:#151516;display:flex}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'd7j .',
            [1],
            'a6o .',
            [1],
            'h5{margin-right:',
            [0, 32],
            '}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'd7j .',
            [1],
            'a6o .',
            [1],
            'h5 .',
            [1],
            'dd{margin-right:0}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'd7j .',
            [1],
            'a6o .',
            [1],
            'dd{margin-right:',
            [0, 32],
            ';max-width:',
            [0, 324],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'd7j .',
            [1],
            'a6o .',
            [1],
            'dd.',
            [1],
            'bm-{color:#9c9c9c}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'd7j .',
            [1],
            'a6o .',
            [1],
            'dd.',
            [1],
            'd96{color:#ff6722}\n.',
            [1],
            'd9v .',
            [1],
            'd95 .',
            [1],
            'd7j .',
            [1],
            'a6o .',
            [1],
            'd{position:absolute;right:',
            [0, 24],
            ';top:50%;transform:translateY(-50%)}\n.',
            [1],
            'c8j{background-color:#fff;bottom:0;padding-bottom:calc(',
            [0, 24],
            ' + env(safe-area-inset-bottom));padding-top:',
            [0, 24],
            ';position:fixed;right:0;width:100%}\n.',
            [1],
            'c8j .',
            [1],
            'lm{align-items:center;background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 702],
            '}\n.',
            [1],
            'd97 .',
            [1],
            'd9z{border-bottom:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'd97 .',
            [1],
            'd95{margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'd98{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 40],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'd98 .',
            [1],
            't{font-size:',
            [0, 34],
            ';line-height:',
            [0, 46],
            ';text-align:center}\n.',
            [1],
            'd98 .',
            [1],
            'd95,.',
            [1],
            'd98 .',
            [1],
            't{color:#151516;font-weight:500}\n.',
            [1],
            'd98 .',
            [1],
            'd95{font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'd98 .',
            [1],
            'd99{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'd98 .',
            [1],
            'd99::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/a747.png.slim.png");background-repeat:no-repeat;background-size:contain;content:"";display:inline-block;height:',
            [0, 32],
            ';margin-right:',
            [0, 8],
            ';position:relative;top:',
            [0, 4],
            ';vertical-align:top;width:',
            [0, 32],
            '}\n.',
            [1],
            'd98 .',
            [1],
            'uo{background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin-top:',
            [0, 40],
            ';text-align:center}\n.',
            [1],
            'd98 .',
            [1],
            'd9_{color:#07c160;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin-top:',
            [0, 32],
            ';text-align:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/logisticsMethod/logisticsMethod.wxss:1:82)',
        {
            path: './packageCreate/pages/logisticsMethod/logisticsMethod.wxss'
        }
    );
}
