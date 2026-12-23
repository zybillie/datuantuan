$gwx7_XC_5 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_5 || [];
        function gz$gwx7_XC_5_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '奖励有效期']);
                Z([3, 'br4']);
                Z([3, 'body']);
                Z([3, 'type']);
                Z([[7], [3, 'validTimeTypeList']]);
                Z([3, 'index']);
                Z([3, 'onSelect']);
                Z([3, 'fl1']);
                Z([[7], [3, 'type']]);
                Z([a, [3, ' '], [[6], [[7], [3, 'VALID_TIME_TYPE_DESC']], [[7], [3, 'type']]], [3, ' ']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeType']],
                    [[7], [3, 'type']]
                ]);
                Z([3, 'bnh']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1;
        }
        function gz$gwx7_XC_5_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[6], [[7], [3, 'TITLE']], [[7], [3, 'settingType']]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'settingType']],
                    [[6], [[7], [3, 'SETTING_TYPE']], [3, 'AWARDS']]
                ]);
                Z([3, 'gwz']);
                Z([3, 'gw0']);
                Z([3, 'b11']);
                Z([3, '晒单奖励']);
                Z([3, 'h1']);
                Z([3, '奖励由您决定是否发放，请放心设置']);
                Z([3, 'gw1']);
                Z([3, 'handleSwitchShareOrderPrizeConfig']);
                Z([3, 'gw2 b9j']);
                Z([[6], [[7], [3, 'SHARE_ORDER_PRIZE_TYPE']], [3, 'NO_PRIZE']]);
                Z([3, 'gw3']);
                Z([3, 'gw5']);
                Z([
                    a,
                    [3, 'gw6 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'shareOrderPrizeType']],
                            [[6], [[7], [3, 'SHARE_ORDER_PRIZE_TYPE']], [3, 'NO_PRIZE']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([3, 'gw7']);
                Z([3, '暂不设置奖励']);
                Z([3, 'gw2']);
                Z(z[10]);
                Z([3, 'gw3 gw4']);
                Z([[6], [[7], [3, 'SHARE_ORDER_PRIZE_TYPE']], [3, 'HAS_PRIZE']]);
                Z(z[14]);
                Z([
                    a,
                    z[15][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'shareOrderPrizeType']],
                            [[6], [[7], [3, 'SHARE_ORDER_PRIZE_TYPE']], [3, 'HAS_PRIZE']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z(z[16]);
                Z([3, '奖励无门槛优惠券']);
                Z([3, 'gw8']);
                Z([3, 'handleSubmitConfigs']);
                Z([3, 'handleInputShareOrderPrize']);
                Z([3, 'gw9']);
                Z([3, '请输入']);
                Z([3, 'xb']);
                Z([3, 'digit']);
                Z([[7], [3, 'shareOrderPrizeYuan']]);
                Z([3, 'gw_']);
                Z([3, '元']);
                Z([3, 'toggleValidTimeSettingPanel']);
                Z([3, 'gw-']);
                Z([3, 'gxa']);
                Z([3, '奖励有效期']);
                Z([3, 'ddo']);
                Z([a, [[6], [[7], [3, 'VALID_TIME_TYPE_DESC']], [[7], [3, 'validTimeType']]], [3, ' ']]);
                Z([3, 'c9o']);
                Z([
                    [2, '==='],
                    [[7], [3, 'settingType']],
                    [[6], [[7], [3, 'SETTING_TYPE']], [3, 'LIMIT']]
                ]);
                Z([3, 'gwt']);
                Z([3, 'gwu']);
                Z([3, 'gwv']);
                Z([3, '评价文字']);
                Z([3, 'gww']);
                Z([3, 'handleChangeCommentsLimit']);
                Z([[7], [3, 'COMMENTS_LIMIT_OPTIONS']]);
                Z([3, 'text']);
                Z([[7], [3, 'commentsLimitIndex']]);
                Z([3, 'gwx']);
                Z([a, [[6], [[6], [[7], [3, 'COMMENTS_LIMIT_OPTIONS']], [[7], [3, 'commentsLimitIndex']]], [3, 'text']]]);
                Z([3, 'gwy']);
                Z(z[45]);
                Z(z[46]);
                Z([3, '评价图片']);
                Z(z[48]);
                Z([3, 'handleChangePicLimit']);
                Z([[7], [3, 'PIC_LIMIT_OPTIONS']]);
                Z(z[51]);
                Z([[7], [3, 'picLimitIndex']]);
                Z(z[53]);
                Z([a, [[6], [[6], [[7], [3, 'PIC_LIMIT_OPTIONS']], [[7], [3, 'picLimitIndex']]], [3, 'text']]]);
                Z(z[55]);
                Z([1, 164]);
                Z([3, 'cy5']);
                Z(z[27]);
                Z([3, 'lm']);
                Z([3, '保存设置']);
                Z([[7], [3, 'validTimeType']]);
                Z([3, 'handleValidTimeTypeChange']);
                Z(z[36]);
                Z([[7], [3, 'showValidTimeSettingPanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_5 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_5 = true;
        var x = ['./packageToB/pages/shareOrderSettings/c/a.wxml', './packageToB/pages/shareOrderSettings/shareOrderSettings.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_5_1();
            var l36 = _mz(z, 'p', ['slow', -1, 'bindclose', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var a46 = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var t56 = _v();
            _(a46, t56);
            var e66 = function (o86, b76, x96, gg) {
                var fA7 = _mz(z, 'v', ['bindtap', 8, 'class', 1, 'data-type', 2], [], o86, b76, gg);
                var hC7 = _oz(z, 11, o86, b76, gg);
                _(fA7, hC7);
                var cB7 = _v();
                _(fA7, cB7);
                if (_oz(z, 12, o86, b76, gg)) {
                    cB7.wxVkey = 1;
                    var oD7 = _n('v');
                    _rz(z, oD7, 'class', 13, o86, b76, gg);
                    _(cB7, oD7);
                }
                cB7.wxXCkey = 1;
                _(x96, fA7);
                return x96;
            };
            t56.wxXCkey = 2;
            _2z(z, 6, e66, e, s, gg, t56, 'type', 'index', 'index');
            _(l36, a46);
            _(r, l36);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_5_2();
            var oF7 = _n('r');
            _rz(z, oF7, 'style', 0, e, s, gg);
            var tI7 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oF7, tI7);
            var lG7 = _v();
            _(oF7, lG7);
            if (_oz(z, 2, e, s, gg)) {
                lG7.wxVkey = 1;
                var eJ7 = _n('u_');
                _(lG7, eJ7);
                var bK7 = _n('v');
                _rz(z, bK7, 'class', 3, e, s, gg);
                var oL7 = _n('v');
                _rz(z, oL7, 'class', 4, e, s, gg);
                var xM7 = _n('v');
                _rz(z, xM7, 'class', 5, e, s, gg);
                var oN7 = _oz(z, 6, e, s, gg);
                _(xM7, oN7);
                _(oL7, xM7);
                var fO7 = _n('v');
                _rz(z, fO7, 'class', 7, e, s, gg);
                var cP7 = _oz(z, 8, e, s, gg);
                _(fO7, cP7);
                _(oL7, fO7);
                _(bK7, oL7);
                var hQ7 = _n('v');
                _rz(z, hQ7, 'class', 9, e, s, gg);
                var oR7 = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-type', 2], [], e, s, gg);
                var cS7 = _n('v');
                _rz(z, cS7, 'class', 13, e, s, gg);
                var oT7 = _n('v');
                _rz(z, oT7, 'class', 14, e, s, gg);
                var lU7 = _n('v');
                _rz(z, lU7, 'class', 15, e, s, gg);
                _(oT7, lU7);
                var aV7 = _n('v');
                _rz(z, aV7, 'class', 16, e, s, gg);
                var tW7 = _oz(z, 17, e, s, gg);
                _(aV7, tW7);
                _(oT7, aV7);
                _(cS7, oT7);
                _(oR7, cS7);
                _(hQ7, oR7);
                var eX7 = _n('v');
                _rz(z, eX7, 'class', 18, e, s, gg);
                var bY7 = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-type', 2], [], e, s, gg);
                var oZ7 = _n('v');
                _rz(z, oZ7, 'class', 22, e, s, gg);
                var x17 = _n('v');
                _rz(z, x17, 'class', 23, e, s, gg);
                _(oZ7, x17);
                var o27 = _n('v');
                _rz(z, o27, 'class', 24, e, s, gg);
                var f37 = _oz(z, 25, e, s, gg);
                _(o27, f37);
                _(oZ7, o27);
                _(bY7, oZ7);
                var c47 = _n('v');
                _rz(z, c47, 'class', 26, e, s, gg);
                var h57 = _mz(z, 'input', ['bindconfirm', 27, 'bindinput', 1, 'class', 2, 'placeholder', 3, 'placeholderClass', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(c47, h57);
                var o67 = _n('v');
                _rz(z, o67, 'class', 34, e, s, gg);
                var c77 = _oz(z, 35, e, s, gg);
                _(o67, c77);
                _(c47, o67);
                _(bY7, c47);
                _(eX7, bY7);
                var o87 = _mz(z, 'v', ['bindtap', 36, 'class', 1], [], e, s, gg);
                var l97 = _n('v');
                _rz(z, l97, 'class', 38, e, s, gg);
                var a07 = _oz(z, 39, e, s, gg);
                _(l97, a07);
                _(o87, l97);
                var tA8 = _n('v');
                _rz(z, tA8, 'class', 40, e, s, gg);
                var eB8 = _oz(z, 41, e, s, gg);
                _(tA8, eB8);
                var bC8 = _n('v');
                _rz(z, bC8, 'class', 42, e, s, gg);
                _(tA8, bC8);
                _(o87, tA8);
                _(eX7, o87);
                _(hQ7, eX7);
                _(bK7, hQ7);
                _(lG7, bK7);
            }
            var aH7 = _v();
            _(oF7, aH7);
            if (_oz(z, 43, e, s, gg)) {
                aH7.wxVkey = 1;
                var oD8 = _n('v');
                _rz(z, oD8, 'class', 44, e, s, gg);
                var xE8 = _n('v');
                _rz(z, xE8, 'class', 45, e, s, gg);
                var oF8 = _n('v');
                _rz(z, oF8, 'class', 46, e, s, gg);
                var fG8 = _oz(z, 47, e, s, gg);
                _(oF8, fG8);
                _(xE8, oF8);
                var cH8 = _n('v');
                _rz(z, cH8, 'class', 48, e, s, gg);
                var hI8 = _mz(z, 'picker', ['bindchange', 49, 'range', 1, 'rangeKey', 2, 'value', 3], [], e, s, gg);
                var oJ8 = _n('v');
                _rz(z, oJ8, 'class', 53, e, s, gg);
                var cK8 = _oz(z, 54, e, s, gg);
                _(oJ8, cK8);
                _(hI8, oJ8);
                _(cH8, hI8);
                var oL8 = _n('v');
                _rz(z, oL8, 'class', 55, e, s, gg);
                _(cH8, oL8);
                _(xE8, cH8);
                _(oD8, xE8);
                var lM8 = _n('v');
                _rz(z, lM8, 'class', 56, e, s, gg);
                var aN8 = _n('v');
                _rz(z, aN8, 'class', 57, e, s, gg);
                var tO8 = _oz(z, 58, e, s, gg);
                _(aN8, tO8);
                _(lM8, aN8);
                var eP8 = _n('v');
                _rz(z, eP8, 'class', 59, e, s, gg);
                var bQ8 = _mz(z, 'picker', ['bindchange', 60, 'range', 1, 'rangeKey', 2, 'value', 3], [], e, s, gg);
                var oR8 = _n('v');
                _rz(z, oR8, 'class', 64, e, s, gg);
                var xS8 = _oz(z, 65, e, s, gg);
                _(oR8, xS8);
                _(bQ8, oR8);
                _(eP8, bQ8);
                var oT8 = _n('v');
                _rz(z, oT8, 'class', 66, e, s, gg);
                _(eP8, oT8);
                _(lM8, eP8);
                _(oD8, lM8);
                _(aH7, oD8);
            }
            var fU8 = _n('t');
            _rz(z, fU8, 'deltaHeight', 67, e, s, gg);
            _(oF7, fU8);
            var cV8 = _n('v');
            _rz(z, cV8, 'class', 68, e, s, gg);
            var hW8 = _mz(z, 'v', ['bindtap', 69, 'class', 1], [], e, s, gg);
            var oX8 = _oz(z, 71, e, s, gg);
            _(hW8, oX8);
            _(cV8, hW8);
            var cY8 = _n('t');
            _(cV8, cY8);
            _(oF7, cV8);
            var oZ8 = _mz(z, 'va', ['activeType', 72, 'bindchange', 1, 'bindclose', 2, 'show', 3], [], e, s, gg);
            _(oF7, oZ8);
            lG7.wxXCkey = 1;
            lG7.wxXCkey = 3;
            aH7.wxXCkey = 1;
            _(r, oF7);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx7_XC_5';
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
    $gwx7_XC_5();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/shareOrderSettings/c/a.wxml'] = [$gwx7_XC_5, './packageToB/pages/shareOrderSettings/c/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/shareOrderSettings/c/a.wxml'] = $gwx7_XC_5('./packageToB/pages/shareOrderSettings/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/shareOrderSettings/shareOrderSettings.wxml'] = [$gwx7_XC_5, './packageToB/pages/shareOrderSettings/shareOrderSettings.wxml'];
} else {
    __wxAppCode__['packageToB/pages/shareOrderSettings/shareOrderSettings.wxml'] = $gwx7_XC_5('./packageToB/pages/shareOrderSettings/shareOrderSettings.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/shareOrderSettings/c/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'br4{background-color:#fff;height:30vh;width:100%}\n.',
            [1],
            'br4 .',
            [1],
            'fl1{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 112],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'br4 .',
            [1],
            'fl1 .',
            [1],
            'bnh{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 44],
            ';width:',
            [0, 44],
            '}\n'
        ],
        undefined,
        {
            path: './packageToB/pages/shareOrderSettings/c/a.wxss'
        }
    );
    __wxAppCode__['packageToB/pages/shareOrderSettings/shareOrderSettings.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gwt{background-color:#fff}\n.',
            [1],
            'gwt .',
            [1],
            'gwu{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:',
            [0, 32],
            '}\n.',
            [1],
            'gwt .',
            [1],
            'gwu:first-child{border:none}\n.',
            [1],
            'gwt .',
            [1],
            'gwv{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'gwt .',
            [1],
            'gww{align-items:center;display:flex}\n.',
            [1],
            'gwt .',
            [1],
            'gwx{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';position:relative}\n.',
            [1],
            'gwt .',
            [1],
            'gwx::after{box-sizing:initial;content:"";display:block;height:100%;left:50%;left:auto;padding:',
            [0, 20],
            ' 0 ',
            [0, 20],
            ' ',
            [0, 400],
            ';position:absolute;right:0;top:50%;transform:translate(-50%,-50%);transform:translate(0,-50%);width:100%}\n.',
            [1],
            'gwt .',
            [1],
            'gwy{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9049.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 26],
            ';margin-left:',
            [0, 12],
            ';width:',
            [0, 16],
            '}\n.',
            [1],
            'gwz{background-color:#fff;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'gwz .',
            [1],
            'gw0{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1.1;padding:',
            [0, 32],
            '}\n.',
            [1],
            'gwz .',
            [1],
            'gw0 .',
            [1],
            'h1{color:#9c9c9c;font-size:',
            [0, 26],
            ';font-weight:400;line-height:',
            [0, 26],
            ';margin-top:',
            [0, 14],
            '}\n.',
            [1],
            'gwz .',
            [1],
            'gw1{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'gwz .',
            [1],
            'gw2{min-height:',
            [0, 99],
            ';position:relative}\n.',
            [1],
            'gwz .',
            [1],
            'gw2:not(:first-child):after{background-color:rgba(0,0,0,.03);content:"";height:1px;left:',
            [0, 32],
            ';position:absolute;right:0;top:0}\n.',
            [1],
            'gwz .',
            [1],
            'gw2.',
            [1],
            'b9j,.',
            [1],
            'gwz .',
            [1],
            'gw3{align-items:center;display:flex}\n.',
            [1],
            'gwz .',
            [1],
            'gw3{justify-content:space-between;padding:',
            [0, 15],
            ' ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'gwz .',
            [1],
            'gw3.',
            [1],
            'gw4{padding-top:',
            [0, 32],
            '}\n.',
            [1],
            'gwz .',
            [1],
            'gw5{align-items:center;display:flex}\n.',
            [1],
            'gwz .',
            [1],
            'gw6{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5a6a.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';margin-right:',
            [0, 12],
            ';position:relative;width:',
            [0, 36],
            '}\n.',
            [1],
            'gwz .',
            [1],
            'gw6::after{box-sizing:initial;content:"";display:block;height:100%;left:50%;padding:',
            [0, 20],
            ';position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.',
            [1],
            'gwz .',
            [1],
            'gw6.',
            [1],
            'lz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/cdeb.png.slim.png")}\n.',
            [1],
            'gwz .',
            [1],
            'gw7{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'gwz .',
            [1],
            'gw8{align-items:center;border:1px solid rgba(0,0,0,.16);border-radius:',
            [0, 8],
            ';display:flex;height:',
            [0, 66],
            ';padding:',
            [0, 18],
            ' ',
            [0, 16],
            ';width:',
            [0, 264],
            '}\n.',
            [1],
            'gwz .',
            [1],
            'gw9{color:#ff6722;flex:auto;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'gwz .',
            [1],
            'xb{color:#9c9c9c}\n.',
            [1],
            'gwz .',
            [1],
            'gw_{color:#58595b;flex:none;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';padding-left:',
            [0, 16],
            '}\n.',
            [1],
            'gwz .',
            [1],
            'gw-{align-items:center;display:flex;justify-content:space-between;padding:',
            [0, 17],
            ' ',
            [0, 27],
            ' ',
            [0, 30],
            ' ',
            [0, 78],
            '}\n.',
            [1],
            'gwz .',
            [1],
            'gw- .',
            [1],
            'gxa{color:#151516}\n.',
            [1],
            'gwz .',
            [1],
            'gw- .',
            [1],
            'ddo,.',
            [1],
            'gwz .',
            [1],
            'gw- .',
            [1],
            'gxa{font-size:',
            [0, 26],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'gwz .',
            [1],
            'gw- .',
            [1],
            'ddo{align-items:center;color:#58595b;display:flex}\n.',
            [1],
            'gwz .',
            [1],
            'gw- .',
            [1],
            'ddo .',
            [1],
            'c9o{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';margin-left:',
            [0, 5],
            ';transform:rotate(90deg);width:',
            [0, 24],
            '}\n.',
            [1],
            'cy5{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;right:0;z-index:10}\n.',
            [1],
            'cy5 .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './packageToB/pages/shareOrderSettings/shareOrderSettings.wxss'
        }
    );
}
