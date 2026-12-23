$gwx19_XC_28 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_28 || [];
        function gz$gwx19_XC_28_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_28_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_28_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_28_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '帮卖团长审核']);
                Z([3, 'be5']);
                Z([3, 'epu']);
                Z([3, 'aga ep6']);
                Z([3, 'epv epw']);
                Z([3, 'ep0']);
                Z([3, '成为帮卖团长需要通过团长审核']);
                Z([3, 'bz0']);
                Z([3, '开启会增加成为您帮卖团长的难度，请谨慎开启']);
                Z([3, 'handleAuditSwitchChange']);
                Z([[7], [3, 'auditSwitch']]);
                Z([3, 'epx epz ep1']);
                Z([3, '#07C160']);
                Z([[7], [3, 'auditSwitchLocking']]);
                Z([3, 'scale: 0.88']);
                Z(z[11]);
                Z(z[3]);
                Z([3, 'goToSetAutoCheckPreview']);
                Z([3, 'aga']);
                Z([3, 'epx epy ep0']);
                Z([3, '自动审核']);
                Z([3, 'epv']);
                Z([[7], [3, 'autoAuditEnable']]);
                Z([3, 'ep3']);
                Z([3, '已开启']);
                Z(z[24]);
                Z([3, '去设置']);
                Z([3, 'd']);
                Z(z[3]);
                Z(z[19]);
                Z([3, 'ep4']);
                Z([3, '允许团长主动申请帮卖']);
                Z([3, 'handleHelpSellExplationModal']);
                Z([3, 'ep5']);
                Z([3, 'modifyHelpSellSet']);
                Z([[7], [3, 'allowApplyHelpSellEnable']]);
                Z(z[13]);
                Z(z[15]);
                Z(z[36]);
                Z(z[3]);
                Z(z[19]);
                Z(z[31]);
                Z([3, '申请帮卖时展示我的帮卖门槛']);
                Z([3, 'changeHelpSellSill']);
                Z([[7], [3, 'helpSellSill']]);
                Z(z[13]);
                Z(z[15]);
                Z(z[45]);
                Z([3, 'dyl']);
                Z(z[23]);
                Z([3, 'c6v']);
                Z([a, [[7], [3, 'passRuleText']], [3, '：']]);
                Z([[7], [3, 'fansCntMin']]);
                Z([a, [3, '1.团成员人数需大于'], [[7], [3, 'fansCntMin']], [3, '人']]);
                Z([[7], [3, 'orderCntMin']]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'fansCntMin']],
                        [1, '2'],
                        [1, '1']
                    ],
                    [3, '.跟团次数需大于'],
                    [[7], [3, 'orderCntMin']],
                    [3, '次']
                ]);
                Z([3, 'ash']);
                Z([3, 'onInput']);
                Z(z[58]);
                Z([3, 'dei']);
                Z([3, '40']);
                Z([3, '输入帮卖门槛条件,如:帮卖金额超过100元']);
                Z([[7], [3, 'description']]);
                Z([3, 'dqv']);
                Z([a, [[6], [[7], [3, 'description']], [3, 'length']]]);
                Z([3, '/40']);
                Z([3, 'handleConfirm']);
                Z([3, 'aa']);
                Z([3, '确定']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_28_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_28_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_28 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_28 = true;
        var x = ['./packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxml', '../../g/b/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_28_1();
            var oLBC = _n('r');
            _rz(z, oLBC, 'style', 0, e, s, gg);
            var cMBC = e_[x[0]].j;
            var oNBC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oLBC, oNBC);
            var lOBC = _n('v');
            _rz(z, lOBC, 'class', 2, e, s, gg);
            var eRBC = _n('v');
            _rz(z, eRBC, 'class', 3, e, s, gg);
            var bSBC = _n('v');
            _rz(z, bSBC, 'class', 4, e, s, gg);
            var oTBC = _n('v');
            _rz(z, oTBC, 'class', 5, e, s, gg);
            var xUBC = _n('v');
            _rz(z, xUBC, 'class', 6, e, s, gg);
            var oVBC = _oz(z, 7, e, s, gg);
            _(xUBC, oVBC);
            _(oTBC, xUBC);
            var fWBC = _n('v');
            _rz(z, fWBC, 'class', 8, e, s, gg);
            var cXBC = _oz(z, 9, e, s, gg);
            _(fWBC, cXBC);
            _(oTBC, fWBC);
            _(bSBC, oTBC);
            var hYBC = _mz(z, 'switch', ['bindchange', 10, 'checked', 1, 'class', 2, 'color', 3, 'disabled', 4, 'style', 5], [], e, s, gg);
            _(bSBC, hYBC);
            _(eRBC, bSBC);
            _(lOBC, eRBC);
            var aPBC = _v();
            _(lOBC, aPBC);
            if (_oz(z, 16, e, s, gg)) {
                aPBC.wxVkey = 1;
                var oZBC = _n('v');
                _rz(z, oZBC, 'class', 17, e, s, gg);
                var c1BC = _mz(z, 'v', ['bind:tap', 18, 'class', 1], [], e, s, gg);
                var o2BC = _n('v');
                _rz(z, o2BC, 'class', 20, e, s, gg);
                var l3BC = _oz(z, 21, e, s, gg);
                _(o2BC, l3BC);
                _(c1BC, o2BC);
                var a4BC = _n('v');
                _rz(z, a4BC, 'class', 22, e, s, gg);
                var t5BC = _v();
                _(a4BC, t5BC);
                if (_oz(z, 23, e, s, gg)) {
                    t5BC.wxVkey = 1;
                    var e6BC = _n('text');
                    _rz(z, e6BC, 'class', 24, e, s, gg);
                    var b7BC = _oz(z, 25, e, s, gg);
                    _(e6BC, b7BC);
                    _(t5BC, e6BC);
                } else {
                    t5BC.wxVkey = 2;
                    var o8BC = _n('text');
                    _rz(z, o8BC, 'class', 26, e, s, gg);
                    var x9BC = _oz(z, 27, e, s, gg);
                    _(o8BC, x9BC);
                    _(t5BC, o8BC);
                }
                var o0BC = _n('v');
                _rz(z, o0BC, 'class', 28, e, s, gg);
                _(a4BC, o0BC);
                t5BC.wxXCkey = 1;
                _(c1BC, a4BC);
                _(oZBC, c1BC);
                _(aPBC, oZBC);
            }
            var fACC = _n('v');
            _rz(z, fACC, 'class', 29, e, s, gg);
            var cBCC = _n('v');
            _rz(z, cBCC, 'class', 30, e, s, gg);
            var hCCC = _n('v');
            _rz(z, hCCC, 'class', 31, e, s, gg);
            var oDCC = _n('v');
            var cECC = _oz(z, 32, e, s, gg);
            _(oDCC, cECC);
            _(hCCC, oDCC);
            var oFCC = _mz(z, 'v', ['catchtap', 33, 'class', 1], [], e, s, gg);
            _(hCCC, oFCC);
            _(cBCC, hCCC);
            var lGCC = _mz(z, 'switch', ['disabled', -1, 'bindtap', 35, 'checked', 1, 'color', 2, 'style', 3], [], e, s, gg);
            _(cBCC, lGCC);
            _(fACC, cBCC);
            _(lOBC, fACC);
            var tQBC = _v();
            _(lOBC, tQBC);
            if (_oz(z, 39, e, s, gg)) {
                tQBC.wxVkey = 1;
                var aHCC = _n('v');
                _rz(z, aHCC, 'class', 40, e, s, gg);
                var eJCC = _n('v');
                _rz(z, eJCC, 'class', 41, e, s, gg);
                var bKCC = _n('v');
                _rz(z, bKCC, 'class', 42, e, s, gg);
                var oLCC = _oz(z, 43, e, s, gg);
                _(bKCC, oLCC);
                _(eJCC, bKCC);
                var xMCC = _mz(z, 'switch', ['disabled', -1, 'bindtap', 44, 'checked', 1, 'color', 2, 'style', 3], [], e, s, gg);
                _(eJCC, xMCC);
                _(aHCC, eJCC);
                var tICC = _v();
                _(aHCC, tICC);
                if (_oz(z, 48, e, s, gg)) {
                    tICC.wxVkey = 1;
                    var oNCC = _n('v');
                    _rz(z, oNCC, 'class', 49, e, s, gg);
                    var fOCC = _v();
                    _(oNCC, fOCC);
                    if (_oz(z, 50, e, s, gg)) {
                        fOCC.wxVkey = 1;
                        var cPCC = _n('v');
                        _rz(z, cPCC, 'class', 51, e, s, gg);
                        var cSCC = _n('v');
                        var oTCC = _oz(z, 52, e, s, gg);
                        _(cSCC, oTCC);
                        _(cPCC, cSCC);
                        var hQCC = _v();
                        _(cPCC, hQCC);
                        if (_oz(z, 53, e, s, gg)) {
                            hQCC.wxVkey = 1;
                            var lUCC = _n('v');
                            var aVCC = _oz(z, 54, e, s, gg);
                            _(lUCC, aVCC);
                            _(hQCC, lUCC);
                        }
                        var oRCC = _v();
                        _(cPCC, oRCC);
                        if (_oz(z, 55, e, s, gg)) {
                            oRCC.wxVkey = 1;
                            var tWCC = _n('v');
                            var eXCC = _oz(z, 56, e, s, gg);
                            _(tWCC, eXCC);
                            _(oRCC, tWCC);
                        }
                        hQCC.wxXCkey = 1;
                        oRCC.wxXCkey = 1;
                        _(fOCC, cPCC);
                    } else {
                        fOCC.wxVkey = 2;
                        var bYCC = _n('v');
                        _rz(z, bYCC, 'class', 57, e, s, gg);
                        var oZCC = _mz(z, 'textarea', ['autoHeight', -1, 'bindblur', 58, 'bindinput', 1, 'class', 2, 'maxlength', 3, 'placeholder', 4, 'value', 5], [], e, s, gg);
                        _(bYCC, oZCC);
                        var x1CC = _n('v');
                        _rz(z, x1CC, 'class', 64, e, s, gg);
                        var o2CC = _n('text');
                        var f3CC = _oz(z, 65, e, s, gg);
                        _(o2CC, f3CC);
                        _(x1CC, o2CC);
                        var c4CC = _oz(z, 66, e, s, gg);
                        _(x1CC, c4CC);
                        _(bYCC, x1CC);
                        _(fOCC, bYCC);
                        var h5CC = _mz(z, 'v', ['bindtap', 67, 'class', 1], [], e, s, gg);
                        var o6CC = _oz(z, 69, e, s, gg);
                        _(h5CC, o6CC);
                        _(fOCC, h5CC);
                    }
                    fOCC.wxXCkey = 1;
                    _(tICC, oNCC);
                }
                tICC.wxXCkey = 1;
                _(tQBC, aHCC);
            }
            aPBC.wxXCkey = 1;
            tQBC.wxXCkey = 1;
            _(oLBC, lOBC);
            _ic(x[1], e_, x[0], e, s, oLBC, gg);
            var c7CC = _n('an');
            _rz(z, c7CC, 'id', 70, e, s, gg);
            _(oLBC, c7CC);
            cMBC.pop();
            _(r, oLBC);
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
                g = '$gwx19_XC_28';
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
    $gwx19_XC_28();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxml'] = [$gwx19_XC_28, './packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxml'] = $gwx19_XC_28('./packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'em0{align-items:center;background:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;padding:',
            [0, 48],
            ' 0;width:',
            [0, 580],
            '}\n.',
            [1],
            'em0 .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 34],
            '}\n.',
            [1],
            'em0 .',
            [1],
            'dd{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'em0 .',
            [1],
            'dd,.',
            [1],
            'em0 .',
            [1],
            'fp{text-align:center;width:',
            [0, 516],
            '}\n.',
            [1],
            'em0 .',
            [1],
            'fp{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin-top:',
            [0, 48],
            '}\n.',
            [1],
            'epu{background-color:#fff;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'epu:first-child{margin-top:0}\n.',
            [1],
            'dyl{padding-bottom:',
            [0, 32],
            '}\n.',
            [1],
            'ash{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';margin:0 auto;padding:',
            [0, 20],
            ' ',
            [0, 24],
            ' ',
            [0, 24],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'ash .',
            [1],
            'dei{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 50],
            ';white-space:pre-wrap;width:100%;word-break:break-all}\n.',
            [1],
            'ash .',
            [1],
            'dqv{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;margin-top:',
            [0, 20],
            ';text-align:right}\n.',
            [1],
            'ash .',
            [1],
            'dqv wx-text{color:#58595b}\n.',
            [1],
            'aa{align-items:center;border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';justify-content:center;margin:',
            [0, 24],
            ' 0 0 ',
            [0, 616],
            ';width:',
            [0, 100],
            '}\n.',
            [1],
            'c6v{color:#9c9c9c;line-height:',
            [0, 40],
            ';width:',
            [0, 560],
            ';word-break:break-all}\n.',
            [1],
            'aga,.',
            [1],
            'c6v{font-size:',
            [0, 30],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'aga{justify-content:space-between;line-height:',
            [0, 42],
            ';min-height:',
            [0, 96],
            '}\n.',
            [1],
            'aga,.',
            [1],
            'aga .',
            [1],
            'epv{align-items:center;display:flex}\n.',
            [1],
            'aga .',
            [1],
            'epv{flex-grow:1;justify-content:flex-end}\n.',
            [1],
            'aga .',
            [1],
            'epv.',
            [1],
            'epw{display:block}\n.',
            [1],
            'aga .',
            [1],
            'epx{flex-shrink:0}\n.',
            [1],
            'aga .',
            [1],
            'epx.',
            [1],
            'epy{margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'aga .',
            [1],
            'epx.',
            [1],
            'epz{margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'aga .',
            [1],
            'ep0{color:#151516}\n.',
            [1],
            'aga .',
            [1],
            'bz0{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 36],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'aga .',
            [1],
            'ep1{margin-right:',
            [0, -12],
            '}\n.',
            [1],
            'aga .',
            [1],
            'ep3{color:#9c9c9c}\n.',
            [1],
            'aga .',
            [1],
            'd{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/b6d3.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'aga .',
            [1],
            'ep4{align-items:center;display:flex}\n.',
            [1],
            'aga .',
            [1],
            'ep4 .',
            [1],
            'ep5{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/09ba.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 28],
            ';height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'ep6{padding:',
            [0, 28],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxss:1:880)',
        {
            path: './packageHelpSell/pages/helpSellAutoCheck/helpSellAutoCheck.wxss'
        }
    );
}
