$gwx10_XC_49 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_49 || [];
        function gz$gwx10_XC_49_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '拼团商品设置']);
                Z([3, 'd5t']);
                Z([3, 'b2s']);
                Z([3, '设置拼团商品实现裂变，带来更多销量']);
                Z([3, 'dzm']);
                Z([3, 'handleGotoGuide']);
                Z([3, 'd73']);
                Z([3, '查看案例']);
                Z([3, 'b9e']);
                Z([3, 'bt-']);
                Z([3, '拼团商品设置']);
                Z([3, 'bua']);
                Z([3, '团员以拼团价购买商品，在24小时内拉够人一同拼团即拼团成功，未拉够人则拼团失败。']);
                Z(z[9]);
                Z(z[10]);
                Z([3, '100%免拼']);
                Z([3, 'de3']);
                Z(z[12]);
                Z([3, '开启后，拼团团员将自动拼成，无需退款']);
                Z(z[12]);
                Z([3, '关闭后，拼团失败将自动退款']);
                Z([3, 'handleSwitchChange']);
                Z([[7], [3, 'defaultSuccess']]);
                Z([3, '#07C160']);
                Z([3, 'scale: 0.88']);
                Z([3, 'idx']);
                Z([[7], [3, 'selectedGoodsList']]);
                Z([3, 'a61']);
                Z([[7], [3, 'idx']]);
                Z([3, 'd7z']);
                Z([[6], [[7], [3, 'item']], [3, 'goods']]);
                Z([3, 'd70']);
                Z([3, 't']);
                Z([3, '拼团人数(人)']);
                Z([3, 'handleGroupPurchase']);
                Z(z[35]);
                Z([3, 'handleCheckModify']);
                Z([3, 'y4']);
                Z(z[29]);
                Z([3, '设置拼团人数']);
                Z([3, 'aam']);
                Z([3, 'number']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'groupBuyObj']], [3, 'num']]);
                Z(z[32]);
                Z(z[33]);
                Z([3, '拼团价格(¥)']);
                Z([3, 'handleGroupPrice']);
                Z(z[47]);
                Z(z[37]);
                Z(z[38]);
                Z(z[29]);
                Z([3, 'price']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'goods']], [3, 'needGoToMulSku']]);
                Z([3, '设置拼团价格']);
                Z(z[41]);
                Z([3, 'digit']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'groupBuyObj']], [3, 'price']]);
                Z([3, 'right']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'groupBuyObj']], [3, 'discount']]);
                Z([3, 'an2']);
                Z([a, [3, '优惠¥'], [[6], [[6], [[7], [3, 'item']], [3, 'groupBuyObj']], [3, 'discount']]]);
                Z(z[53]);
                Z([3, 'd']);
                Z([3, 'onDelete']);
                Z([3, 'b34']);
                Z(z[29]);
                Z([3, 'handleAddGoods']);
                Z([3, 'd71']);
                Z([3, 'aar']);
                Z([3, 'd72']);
                Z([3, '添加商品']);
                Z([3, 'a4-']);
                Z([3, 's-']);
                Z([3, 'onConfirm']);
                Z([3, 'zw']);
                Z([
                    a,
                    [3, '确定'],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[6], [[7], [3, 'selectedGoodsList']], [3, 'length']],
                            [1, 0]
                        ],
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [1, '('],
                                [[6], [[7], [3, 'selectedGoodsList']], [3, 'length']]
                            ],
                            [1, ')']
                        ],
                        [1, '']
                    ]
                ]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_49 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_49 = true;
        var x = ['./packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_49_1();
            var cNWF = _n('r');
            _rz(z, cNWF, 'style', 0, e, s, gg);
            var hOWF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cNWF, hOWF);
            var oPWF = _n('v');
            _rz(z, oPWF, 'class', 2, e, s, gg);
            var cQWF = _n('v');
            _rz(z, cQWF, 'class', 3, e, s, gg);
            var oRWF = _oz(z, 4, e, s, gg);
            _(cQWF, oRWF);
            _(oPWF, cQWF);
            var lSWF = _n('v');
            _rz(z, lSWF, 'class', 5, e, s, gg);
            _(oPWF, lSWF);
            var aTWF = _mz(z, 'v', ['bindtap', 6, 'class', 1], [], e, s, gg);
            var tUWF = _oz(z, 8, e, s, gg);
            _(aTWF, tUWF);
            _(oPWF, aTWF);
            _(cNWF, oPWF);
            var eVWF = _n('v');
            _rz(z, eVWF, 'class', 9, e, s, gg);
            var bWWF = _n('v');
            _rz(z, bWWF, 'class', 10, e, s, gg);
            var oXWF = _oz(z, 11, e, s, gg);
            _(bWWF, oXWF);
            _(eVWF, bWWF);
            var xYWF = _n('v');
            _rz(z, xYWF, 'class', 12, e, s, gg);
            var oZWF = _oz(z, 13, e, s, gg);
            _(xYWF, oZWF);
            _(eVWF, xYWF);
            _(cNWF, eVWF);
            var f1WF = _n('v');
            _rz(z, f1WF, 'class', 14, e, s, gg);
            var c2WF = _n('v');
            _rz(z, c2WF, 'class', 15, e, s, gg);
            var h3WF = _oz(z, 16, e, s, gg);
            _(c2WF, h3WF);
            _(f1WF, c2WF);
            var o4WF = _n('v');
            _rz(z, o4WF, 'class', 17, e, s, gg);
            var c5WF = _n('v');
            var o6WF = _n('v');
            _rz(z, o6WF, 'class', 18, e, s, gg);
            var l7WF = _oz(z, 19, e, s, gg);
            _(o6WF, l7WF);
            _(c5WF, o6WF);
            var a8WF = _n('v');
            _rz(z, a8WF, 'class', 20, e, s, gg);
            var t9WF = _oz(z, 21, e, s, gg);
            _(a8WF, t9WF);
            _(c5WF, a8WF);
            _(o4WF, c5WF);
            var e0WF = _mz(z, 'switch', ['bindchange', 22, 'checked', 1, 'color', 2, 'style', 3], [], e, s, gg);
            _(o4WF, e0WF);
            _(f1WF, o4WF);
            _(cNWF, f1WF);
            var bAXF = _v();
            _(cNWF, bAXF);
            var oBXF = function (oDXF, xCXF, fEXF, gg) {
                var hGXF = _mz(z, 'v', ['class', 28, 'data-idx', 1], [], oDXF, xCXF, gg);
                var oHXF = _mz(z, 'dp', ['class', 30, 'goodsInfo', 1], [], oDXF, xCXF, gg);
                _(hGXF, oHXF);
                var cIXF = _n('v');
                _rz(z, cIXF, 'class', 32, oDXF, xCXF, gg);
                var oJXF = _n('v');
                _rz(z, oJXF, 'class', 33, oDXF, xCXF, gg);
                var lKXF = _oz(z, 34, oDXF, xCXF, gg);
                _(oJXF, lKXF);
                _(cIXF, oJXF);
                var aLXF = _mz(
                    z,
                    'input',
                    ['bindblur', 35, 'bindinput', 1, 'bindtap', 2, 'class', 3, 'data-idx', 4, 'placeholder', 5, 'placeholderClass', 6, 'type', 7, 'value', 8],
                    [],
                    oDXF,
                    xCXF,
                    gg
                );
                _(cIXF, aLXF);
                _(hGXF, cIXF);
                var tMXF = _n('v');
                _rz(z, tMXF, 'class', 44, oDXF, xCXF, gg);
                var eNXF = _n('v');
                _rz(z, eNXF, 'class', 45, oDXF, xCXF, gg);
                var bOXF = _oz(z, 46, oDXF, xCXF, gg);
                _(eNXF, bOXF);
                _(tMXF, eNXF);
                var oPXF = _mz(
                    z,
                    'input',
                    [
                        'bindblur',
                        47,
                        'bindinput',
                        1,
                        'bindtap',
                        2,
                        'class',
                        3,
                        'data-idx',
                        4,
                        'data-type',
                        5,
                        'disabled',
                        6,
                        'placeholder',
                        7,
                        'placeholderClass',
                        8,
                        'type',
                        9,
                        'value',
                        10
                    ],
                    [],
                    oDXF,
                    xCXF,
                    gg
                );
                _(tMXF, oPXF);
                var xQXF = _n('v');
                _rz(z, xQXF, 'class', 58, oDXF, xCXF, gg);
                var oRXF = _v();
                _(xQXF, oRXF);
                if (_oz(z, 59, oDXF, xCXF, gg)) {
                    oRXF.wxVkey = 1;
                    var cTXF = _n('v');
                    _rz(z, cTXF, 'class', 60, oDXF, xCXF, gg);
                    var hUXF = _oz(z, 61, oDXF, xCXF, gg);
                    _(cTXF, hUXF);
                    _(oRXF, cTXF);
                }
                var fSXF = _v();
                _(xQXF, fSXF);
                if (_oz(z, 62, oDXF, xCXF, gg)) {
                    fSXF.wxVkey = 1;
                    var oVXF = _n('v');
                    _rz(z, oVXF, 'class', 63, oDXF, xCXF, gg);
                    _(fSXF, oVXF);
                }
                oRXF.wxXCkey = 1;
                fSXF.wxXCkey = 1;
                _(tMXF, xQXF);
                _(hGXF, tMXF);
                var cWXF = _mz(z, 'v', ['bindtap', 64, 'class', 1, 'data-idx', 2], [], oDXF, xCXF, gg);
                _(hGXF, cWXF);
                _(fEXF, hGXF);
                return fEXF;
            };
            bAXF.wxXCkey = 4;
            _2z(z, 27, oBXF, e, s, gg, bAXF, 'item', 'idx', '');
            var oXXF = _mz(z, 'v', ['bindtap', 67, 'class', 1], [], e, s, gg);
            var lYXF = _n('v');
            _rz(z, lYXF, 'class', 69, e, s, gg);
            _(oXXF, lYXF);
            var aZXF = _n('text');
            _rz(z, aZXF, 'class', 70, e, s, gg);
            var t1XF = _oz(z, 71, e, s, gg);
            _(aZXF, t1XF);
            _(oXXF, aZXF);
            _(cNWF, oXXF);
            var e2XF = _n('v');
            _rz(z, e2XF, 'class', 72, e, s, gg);
            _(cNWF, e2XF);
            var b3XF = _n('v');
            _rz(z, b3XF, 'class', 73, e, s, gg);
            var o4XF = _mz(z, 'v', ['bindtap', 74, 'class', 1], [], e, s, gg);
            var x5XF = _oz(z, 76, e, s, gg);
            _(o4XF, x5XF);
            _(b3XF, o4XF);
            _(cNWF, b3XF);
            var o6XF = _n('an');
            _rz(z, o6XF, 'id', 77, e, s, gg);
            _(cNWF, o6XF);
            _(r, cNWF);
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
                g = '$gwx10_XC_49';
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
    $gwx10_XC_49();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.wxml'] = [$gwx10_XC_49, './packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.wxml'] = $gwx10_XC_49('./packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'b9e{background-color:#fff;padding:',
            [0, 32],
            '}\n.',
            [1],
            'b9e:not(:last-child){border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'b9e .',
            [1],
            'bt-{color:#151516;font-size:',
            [0, 30],
            ';font-weight:500;line-height:',
            [0, 40],
            ';margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'b9e .',
            [1],
            'bua{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'b9e .',
            [1],
            'de3{align-items:center;display:flex;justify-content:space-between}\n.',
            [1],
            'a61{background:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;margin:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0;overflow:hidden;position:relative}\n.',
            [1],
            'a61 .',
            [1],
            'd7z{margin:',
            [0, 32],
            ' ',
            [0, 24],
            ' ',
            [0, 36],
            '}\n.',
            [1],
            'a61 .',
            [1],
            'b34{background-color:#d6d6d6;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/07ab.png.slim.png");background-position:',
            [0, 14],
            ' ',
            [0, 34],
            ';background-repeat:no-repeat;background-size:',
            [0, 16],
            ' ',
            [0, 16],
            ';border-radius:100%;height:',
            [0, 64],
            ';position:absolute;right:',
            [0, -24],
            ';top:',
            [0, -24],
            ';width:',
            [0, 64],
            '}\n.',
            [1],
            'a61 .',
            [1],
            'd70{align-items:center;box-shadow:0 -1px 0 0 rgba(0,0,0,.03);color:#151516;display:flex;height:',
            [0, 92],
            ';padding-left:',
            [0, 24],
            ';padding-right:',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'a61 .',
            [1],
            'd70 .',
            [1],
            't{flex-shrink:0;width:',
            [0, 202],
            '}\n.',
            [1],
            'a61 .',
            [1],
            'd70 .',
            [1],
            't,.',
            [1],
            'a61 .',
            [1],
            'd70 .',
            [1],
            'y4{font-size:',
            [0, 30],
            ';line-height:',
            [0, 92],
            '}\n.',
            [1],
            'a61 .',
            [1],
            'd70 .',
            [1],
            'y4{color:#58595b;flex-grow:1}\n.',
            [1],
            'a61 .',
            [1],
            'd70 .',
            [1],
            'aam{color:#9c9c9c}\n.',
            [1],
            'a61 .',
            [1],
            'd70 .',
            [1],
            'right{align-items:center;display:flex;position:absolute;right:',
            [0, 32],
            '}\n.',
            [1],
            'a61 .',
            [1],
            'd70 .',
            [1],
            'an2{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin-right:',
            [0, 6],
            '}\n.',
            [1],
            'a61 .',
            [1],
            'd70 .',
            [1],
            'd{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/44ef.png.slim.png");background-position:100%;background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 48],
            '}\n.',
            [1],
            'd71{align-items:center;background:#fff;border:',
            [0, 2],
            ' solid var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';display:flex;height:',
            [0, 90],
            ';justify-content:center;margin:',
            [0, 24],
            '}\n.',
            [1],
            'd71 .',
            [1],
            'aar{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/8cb8.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 26],
            ';margin:0 ',
            [0, 12],
            ' 0 ',
            [0, 16],
            ';width:',
            [0, 26],
            '}\n.',
            [1],
            'd71 .',
            [1],
            'd72{color:var(--theme-color-green,#07c160);font-size:',
            [0, 30],
            ';font-weight:400;height:',
            [0, 34],
            ';line-height:',
            [0, 34],
            ';margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'a4-{height:',
            [0, 138],
            ';height:calc(',
            [0, 138],
            ' + constant(safe-area-inset-bottom));height:calc(',
            [0, 138],
            ' + env(safe-area-inset-bottom))}\n.',
            [1],
            's-{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;position:fixed;width:100%;z-index:10}\n.',
            [1],
            'zw{background-color:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';line-height:',
            [0, 90],
            ';margin:',
            [0, 24],
            ' ',
            [0, 24],
            ' calc(',
            [0, 24],
            ' + env(safe-area-inset-bottom));text-align:center}\n.',
            [1],
            'd5t{background-color:#fff9e4;display:flex;padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'd5t .',
            [1],
            'b2s{color:#ff6722;font-size:',
            [0, 24],
            ';line-height:',
            [0, 58],
            '}\n.',
            [1],
            'd5t .',
            [1],
            'dzm{flex-grow:1}\n.',
            [1],
            'd5t .',
            [1],
            'd73{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 58],
            ';text-decoration:underline}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/groupBuyGoodsSetting/groupBuyGoodsSetting.wxss'
        }
    );
}
