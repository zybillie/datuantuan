$gwx7_XC_44 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_44 || [];
        function gz$gwx7_XC_44_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '退货地址']);
                Z([3, 'gil']);
                Z([3, 'gim']);
                Z([3, 't']);
                Z([3, '团员需将退货商品寄到以下地址']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'returnAddress']],
                    [[6], [[7], [3, 'returnAddress']], [3, 'addressId']]
                ]);
                Z([3, 'chooseAddress']);
                Z([3, 'bml']);
                Z([3, 'left']);
                Z([3, 'gin']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'returnAddress']], [3, 'name']]]);
                Z([3, 'f4k']);
                Z([a, [[6], [[7], [3, 'returnAddress']], [3, 'mobile']]]);
                Z([3, 'gio']);
                Z([a, [[6], [[7], [3, 'returnAddress']], [3, 'addressDetail']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activityLastUsedAddrId']],
                    [[6], [[7], [3, 'returnAddress']], [3, 'addressId']]
                ]);
                Z([3, 'gip']);
                Z([3, '此团购上次使用']);
                Z([3, 'right']);
                Z([3, 'ev']);
                Z([3, 'giq']);
                Z(z[9]);
                Z([3, '退货地址']);
                Z(z[7]);
                Z(z[20]);
                Z([3, 'gir']);
                Z([3, '去选择']);
                Z([3, 'ev lz']);
                Z([3, 'ggs']);
                Z([3, 'azl']);
                Z([3, 'd4']);
                Z([3, '退款留言']);
                Z([3, 'gis']);
                Z([a, [[6], [[7], [3, 'refundDesc']], [3, 'length']], [3, '/100']]);
                Z([3, 'git']);
                Z([
                    [2, '!'],
                    [[7], [3, 'pagePopupVisible']]
                ]);
                Z([3, 'handleTextareaInput']);
                Z([3, 'giv']);
                Z([1, 100]);
                Z([3, '请填写退货留言，团员可见']);
                Z([[7], [3, 'refundDesc']]);
                Z([3, 's-']);
                Z([3, 'd_w']);
                Z([3, 'handleSubmit']);
                Z([3, 'aa']);
                Z([3, ' 确认 ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_44 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_44 = true;
        var x = ['./packageToB/pages/agreeReturnGoods/agreeReturnGoods.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_44_1();
            var oLGE = _n('r');
            _rz(z, oLGE, 'style', 0, e, s, gg);
            var cMGE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oLGE, cMGE);
            var oNGE = _n('v');
            _rz(z, oNGE, 'class', 2, e, s, gg);
            var lOGE = _n('v');
            _rz(z, lOGE, 'class', 3, e, s, gg);
            var tQGE = _n('v');
            _rz(z, tQGE, 'class', 4, e, s, gg);
            var eRGE = _oz(z, 5, e, s, gg);
            _(tQGE, eRGE);
            _(lOGE, tQGE);
            var aPGE = _v();
            _(lOGE, aPGE);
            if (_oz(z, 6, e, s, gg)) {
                aPGE.wxVkey = 1;
                var bSGE = _mz(z, 'v', ['catch:tap', 7, 'class', 1], [], e, s, gg);
                var oTGE = _n('v');
                _rz(z, oTGE, 'class', 9, e, s, gg);
                var oVGE = _n('v');
                _rz(z, oVGE, 'class', 10, e, s, gg);
                var fWGE = _n('text');
                _rz(z, fWGE, 'class', 11, e, s, gg);
                var cXGE = _oz(z, 12, e, s, gg);
                _(fWGE, cXGE);
                _(oVGE, fWGE);
                var hYGE = _n('text');
                _rz(z, hYGE, 'class', 13, e, s, gg);
                var oZGE = _oz(z, 14, e, s, gg);
                _(hYGE, oZGE);
                _(oVGE, hYGE);
                _(oTGE, oVGE);
                var c1GE = _n('v');
                _rz(z, c1GE, 'class', 15, e, s, gg);
                var o2GE = _oz(z, 16, e, s, gg);
                _(c1GE, o2GE);
                _(oTGE, c1GE);
                var xUGE = _v();
                _(oTGE, xUGE);
                if (_oz(z, 17, e, s, gg)) {
                    xUGE.wxVkey = 1;
                    var l3GE = _n('v');
                    _rz(z, l3GE, 'class', 18, e, s, gg);
                    var a4GE = _oz(z, 19, e, s, gg);
                    _(l3GE, a4GE);
                    _(xUGE, l3GE);
                }
                xUGE.wxXCkey = 1;
                _(bSGE, oTGE);
                var t5GE = _n('v');
                _rz(z, t5GE, 'class', 20, e, s, gg);
                var e6GE = _n('v');
                _rz(z, e6GE, 'class', 21, e, s, gg);
                _(t5GE, e6GE);
                _(bSGE, t5GE);
                _(aPGE, bSGE);
            } else {
                aPGE.wxVkey = 2;
                var b7GE = _n('v');
                _rz(z, b7GE, 'class', 22, e, s, gg);
                var o8GE = _n('v');
                _rz(z, o8GE, 'class', 23, e, s, gg);
                var x9GE = _oz(z, 24, e, s, gg);
                _(o8GE, x9GE);
                _(b7GE, o8GE);
                var o0GE = _mz(z, 'v', ['catch:tap', 25, 'class', 1], [], e, s, gg);
                var fAHE = _n('v');
                _rz(z, fAHE, 'class', 27, e, s, gg);
                var cBHE = _oz(z, 28, e, s, gg);
                _(fAHE, cBHE);
                _(o0GE, fAHE);
                var hCHE = _n('v');
                _rz(z, hCHE, 'class', 29, e, s, gg);
                _(o0GE, hCHE);
                _(b7GE, o0GE);
                _(aPGE, b7GE);
            }
            aPGE.wxXCkey = 1;
            _(oNGE, lOGE);
            var oDHE = _n('v');
            _rz(z, oDHE, 'class', 30, e, s, gg);
            var cEHE = _n('v');
            _rz(z, cEHE, 'class', 31, e, s, gg);
            var oFHE = _n('v');
            _rz(z, oFHE, 'class', 32, e, s, gg);
            var lGHE = _oz(z, 33, e, s, gg);
            _(oFHE, lGHE);
            _(cEHE, oFHE);
            var aHHE = _n('v');
            _rz(z, aHHE, 'class', 34, e, s, gg);
            var tIHE = _oz(z, 35, e, s, gg);
            _(aHHE, tIHE);
            _(cEHE, aHHE);
            _(oDHE, cEHE);
            var eJHE = _n('v');
            _rz(z, eJHE, 'class', 36, e, s, gg);
            var bKHE = _v();
            _(eJHE, bKHE);
            if (_oz(z, 37, e, s, gg)) {
                bKHE.wxVkey = 1;
                var oLHE = _mz(
                    z,
                    'textarea',
                    ['autoHeight', -1, 'disableDefaultPadding', -1, 'bindinput', 38, 'class', 1, 'maxlength', 2, 'placeholder', 3, 'value', 4],
                    [],
                    e,
                    s,
                    gg
                );
                _(bKHE, oLHE);
            }
            bKHE.wxXCkey = 1;
            _(oDHE, eJHE);
            _(oNGE, oDHE);
            var xMHE = _n('v');
            _rz(z, xMHE, 'class', 43, e, s, gg);
            var oNHE = _n('v');
            _rz(z, oNHE, 'class', 44, e, s, gg);
            var fOHE = _mz(z, 'v', ['bind:tap', 45, 'class', 1], [], e, s, gg);
            var cPHE = _oz(z, 47, e, s, gg);
            _(fOHE, cPHE);
            _(oNHE, fOHE);
            _(xMHE, oNHE);
            var hQHE = _n('t');
            _(xMHE, hQHE);
            _(oNGE, xMHE);
            _(oLGE, oNGE);
            _(r, oLGE);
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
                g = '$gwx7_XC_44';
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
    $gwx7_XC_44();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/agreeReturnGoods/agreeReturnGoods.wxml'] = [$gwx7_XC_44, './packageToB/pages/agreeReturnGoods/agreeReturnGoods.wxml'];
} else {
    __wxAppCode__['packageToB/pages/agreeReturnGoods/agreeReturnGoods.wxml'] = $gwx7_XC_44('./packageToB/pages/agreeReturnGoods/agreeReturnGoods.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/agreeReturnGoods/agreeReturnGoods.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gil{line-height:1}\n.',
            [1],
            'gil .',
            [1],
            'gim{background-color:#fff;margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            't{border-bottom:1px solid rgba(0,0,0,.03);font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'bml,.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            't{align-items:center;color:#151516;display:flex}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'bml{font-size:',
            [0, 30],
            ';justify-content:space-between;padding:',
            [0, 32],
            '}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'bml .',
            [1],
            'left .',
            [1],
            'gin .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700;line-height:1;margin-right:',
            [0, 12],
            '}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'bml .',
            [1],
            'left .',
            [1],
            'gin .',
            [1],
            'f4k{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:1}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'bml .',
            [1],
            'left .',
            [1],
            'gio{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 36],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'bml .',
            [1],
            'left .',
            [1],
            'gip{align-items:center;border:1px solid rgba(7,193,96,.4);border-radius:',
            [0, 4],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 32],
            ';justify-content:center;line-height:1;margin-top:',
            [0, 12],
            ';width:',
            [0, 182],
            '}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'bml .',
            [1],
            'right{flex-shrink:0}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'bml .',
            [1],
            'right .',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 66],
            ';margin-left:',
            [0, 34],
            ';width:',
            [0, 33],
            '}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'giq{align-items:center;display:flex;font-size:',
            [0, 30],
            ';justify-content:space-between;padding:',
            [0, 40],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'giq .',
            [1],
            'left{color:#58595b}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'giq .',
            [1],
            'right{align-items:center;display:flex}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'giq .',
            [1],
            'right .',
            [1],
            'gir{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'gil .',
            [1],
            'gim .',
            [1],
            'giq .',
            [1],
            'right .',
            [1],
            'ev{margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'gil .',
            [1],
            'ggs{background-color:#fff;margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'gil .',
            [1],
            'ggs .',
            [1],
            'azl{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 104],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'gil .',
            [1],
            'ggs .',
            [1],
            'azl .',
            [1],
            'gis{color:#9c9c9c;font-size:',
            [0, 26],
            ';font-weight:400;margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'gil .',
            [1],
            'ggs .',
            [1],
            'git{border-radius:',
            [0, 12],
            ';min-height:',
            [0, 156],
            ';padding:',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'gil .',
            [1],
            'ggs .',
            [1],
            'giv{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';min-height:',
            [0, 200],
            ';width:100%}\n.',
            [1],
            'gil .',
            [1],
            's-{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;height:auto;left:0;position:fixed;right:0;text-align:center}\n.',
            [1],
            'gil .',
            [1],
            's- .',
            [1],
            'd_w{display:flex}\n.',
            [1],
            'gil .',
            [1],
            's- .',
            [1],
            'aa{background-color:var(--theme-color-green,#07c160);color:#fff;flex:1;font-size:',
            [0, 34],
            ';height:',
            [0, 108],
            ';line-height:',
            [0, 108],
            '}\n.',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-repeat:no-repeat;background-size:100% 100%;height:',
            [0, 26],
            ';width:',
            [0, 26],
            '}\n.',
            [1],
            'ev.',
            [1],
            'lz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/c6d4.png.slim.png");height:',
            [0, 24],
            ';width:',
            [0, 16],
            '}\n'
        ],
        undefined,
        {
            path: './packageToB/pages/agreeReturnGoods/agreeReturnGoods.wxss'
        }
    );
}
