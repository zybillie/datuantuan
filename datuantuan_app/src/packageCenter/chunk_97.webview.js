$gwx8_XC_107 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_107 || [];
        function gz$gwx8_XC_107_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_107_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_107_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_107_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'set-water-mark-container']);
                Z([3, 'back']);
                Z([3, '批量水印设置']);
                Z([
                    a,
                    [3, 'de0 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'waterMarkEnable']],
                        [1, 'de1'],
                        [1, 'de2']
                    ]
                ]);
                Z([3, 'title-label']);
                Z([3, ' 为所有团图片添加水印 ']);
                Z([
                    [2, '!'],
                    [[7], [3, 'waterMarkEnable']]
                ]);
                Z([3, 'abi']);
                Z([3, '一键设置专属水印，保护您的图片版权']);
                Z([3, 'de3']);
                Z([3, 'onActiveChange']);
                Z([[7], [3, 'waterMarkEnable']]);
                Z([3, 'dzj']);
                Z([3, '#07C160']);
                Z(z[7]);
                Z([3, 'de4']);
                Z([3, 'ah4']);
                Z([3, 'de5']);
                Z([3, 'blb']);
                Z([3, '水印内容']);
                Z([3, 'handleBlur']);
                Z([3, 'handleFocus']);
                Z([3, 'handleInput']);
                Z([[7], [3, 'focus']]);
                Z([3, '12']);
                Z([3, '请输入你想设置的水印内容']);
                Z([3, 'color: #9c9c9c']);
                Z([[7], [3, 'waterMarkText']]);
                Z([3, 'dfe']);
                Z(z[28]);
                Z([3, 'handleDelete']);
                Z([3, 'bq']);
                Z([3, 'de6']);
                Z([3, 'lj']);
                Z([3, '水印样式']);
                Z([3, 'de7']);
                Z([3, 'handleSelect']);
                Z([3, 'de8']);
                Z([[6], [[7], [3, 'WATER_MARK_TYPE_MAP']], [3, 'CENTER']]);
                Z([3, 'de9']);
                Z([[7], [3, 'centerWaterMark']]);
                Z([3, 'de_']);
                Z([
                    a,
                    [3, 'de- '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'waterMarkType']],
                            [[6], [[7], [3, 'WATER_MARK_TYPE_MAP']], [3, 'CENTER']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z(z[37]);
                Z(z[38]);
                Z([[6], [[7], [3, 'WATER_MARK_TYPE_MAP']], [3, 'BATCH_RATATE']]);
                Z(z[40]);
                Z([[7], [3, 'batchWaterMark']]);
                Z(z[42]);
                Z([
                    a,
                    z[43][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'waterMarkType']],
                            [[6], [[7], [3, 'WATER_MARK_TYPE_MAP']], [3, 'BATCH_RATATE']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([3, 'dfa']);
                Z([3, 'dfb']);
                Z([3, '注意事项']);
                Z([3, 'dfc']);
                Z([3, 'c33']);
                Z(z[34]);
                Z([3, '1.']);
                Z([3, 'dd']);
                Z([3, '您设置水印后，团内所有图片均带有您的专属水印；']);
                Z(z[55]);
                Z(z[34]);
                Z([3, '2.']);
                Z(z[58]);
                Z([3, '其中复制帮卖团不会带有水印，分享帮卖团会带有供货团长水印；']);
                Z(z[55]);
                Z(z[34]);
                Z([3, '3.']);
                Z(z[58]);
                Z([3, ' 若您设置了「允许用户复制团购」，其他用户复制该团购时，也不会带有您的专属水印。 ']);
                Z([3, 'dfd']);
                Z([3, 'submitWaterMarkConfig']);
                Z([3, 'lf']);
                Z([3, 'btn']);
                Z([3, '确定']);
                Z([3, 'dff']);
                Z([3, 'loadWaterMarkFromCache']);
                Z(z[76]);
                Z(z[40]);
                Z([[7], [3, 'preloadCenterMarkImg']]);
                Z([3, 'center']);
                Z(z[79]);
                Z(z[76]);
                Z(z[76]);
                Z(z[40]);
                Z([[7], [3, 'preloadBatchWaterMarkImg']]);
                Z([3, 'batch']);
                Z(z[85]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_107_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_107_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_107 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_107 = true;
        var x = ['./packageCenter/pages/setWaterMark/setWaterMark.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_107_1();
            var xC2I = _n('r');
            _rz(z, xC2I, 'style', 0, e, s, gg);
            var oD2I = _n('v');
            _rz(z, oD2I, 'class', 1, e, s, gg);
            var fE2I = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 2, 'title', 1], [], e, s, gg);
            _(oD2I, fE2I);
            var cF2I = _n('v');
            _rz(z, cF2I, 'class', 4, e, s, gg);
            var hG2I = _n('v');
            _rz(z, hG2I, 'class', 5, e, s, gg);
            var cI2I = _oz(z, 6, e, s, gg);
            _(hG2I, cI2I);
            var oH2I = _v();
            _(hG2I, oH2I);
            if (_oz(z, 7, e, s, gg)) {
                oH2I.wxVkey = 1;
                var oJ2I = _n('v');
                _rz(z, oJ2I, 'class', 8, e, s, gg);
                var lK2I = _oz(z, 9, e, s, gg);
                _(oJ2I, lK2I);
                _(oH2I, oJ2I);
            }
            oH2I.wxXCkey = 1;
            _(cF2I, hG2I);
            var aL2I = _n('v');
            _rz(z, aL2I, 'class', 10, e, s, gg);
            var tM2I = _mz(z, 'switch', ['bind:change', 11, 'checked', 1, 'class', 2, 'color', 3], [], e, s, gg);
            _(aL2I, tM2I);
            _(cF2I, aL2I);
            _(oD2I, cF2I);
            var eN2I = _n('view');
            _rz(z, eN2I, 'hidden', 15, e, s, gg);
            var bO2I = _n('v');
            _rz(z, bO2I, 'class', 16, e, s, gg);
            var oP2I = _n('v');
            _rz(z, oP2I, 'class', 17, e, s, gg);
            var xQ2I = _n('v');
            _rz(z, xQ2I, 'class', 18, e, s, gg);
            var oR2I = _n('v');
            _rz(z, oR2I, 'class', 19, e, s, gg);
            var fS2I = _oz(z, 20, e, s, gg);
            _(oR2I, fS2I);
            _(xQ2I, oR2I);
            var cT2I = _mz(
                z,
                'input',
                ['bindblur', 21, 'bindfocus', 1, 'bindinput', 2, 'focus', 3, 'maxlength', 4, 'placeholder', 5, 'placeholderStyle', 6, 'value', 7],
                [],
                e,
                s,
                gg
            );
            _(xQ2I, cT2I);
            _(oP2I, xQ2I);
            var hU2I = _n('v');
            _rz(z, hU2I, 'class', 29, e, s, gg);
            var oV2I = _v();
            _(hU2I, oV2I);
            if (_oz(z, 30, e, s, gg)) {
                oV2I.wxVkey = 1;
                var cW2I = _mz(z, 'v', ['bindtap', 31, 'class', 1], [], e, s, gg);
                _(oV2I, cW2I);
            }
            oV2I.wxXCkey = 1;
            _(oP2I, hU2I);
            _(bO2I, oP2I);
            var oX2I = _n('v');
            _rz(z, oX2I, 'class', 33, e, s, gg);
            var lY2I = _n('v');
            _rz(z, lY2I, 'class', 34, e, s, gg);
            var aZ2I = _oz(z, 35, e, s, gg);
            _(lY2I, aZ2I);
            _(oX2I, lY2I);
            var t12I = _n('v');
            _rz(z, t12I, 'class', 36, e, s, gg);
            var e22I = _mz(z, 'v', ['bind:tap', 37, 'class', 1, 'data-value', 2], [], e, s, gg);
            var b32I = _mz(z, 'image', ['class', 40, 'src', 1], [], e, s, gg);
            _(e22I, b32I);
            var o42I = _n('v');
            _rz(z, o42I, 'class', 42, e, s, gg);
            var x52I = _n('v');
            _rz(z, x52I, 'class', 43, e, s, gg);
            _(o42I, x52I);
            _(e22I, o42I);
            _(t12I, e22I);
            var o62I = _mz(z, 'v', ['bind:tap', 44, 'class', 1, 'data-value', 2], [], e, s, gg);
            var f72I = _mz(z, 'image', ['class', 47, 'src', 1], [], e, s, gg);
            _(o62I, f72I);
            var c82I = _n('v');
            _rz(z, c82I, 'class', 49, e, s, gg);
            var h92I = _n('v');
            _rz(z, h92I, 'class', 50, e, s, gg);
            _(c82I, h92I);
            _(o62I, c82I);
            _(t12I, o62I);
            _(oX2I, t12I);
            _(bO2I, oX2I);
            _(eN2I, bO2I);
            var o02I = _n('v');
            _rz(z, o02I, 'class', 51, e, s, gg);
            var cA3I = _n('v');
            _rz(z, cA3I, 'class', 52, e, s, gg);
            var oB3I = _oz(z, 53, e, s, gg);
            _(cA3I, oB3I);
            _(o02I, cA3I);
            var lC3I = _n('v');
            _rz(z, lC3I, 'class', 54, e, s, gg);
            var aD3I = _n('v');
            _rz(z, aD3I, 'class', 55, e, s, gg);
            var tE3I = _n('v');
            _rz(z, tE3I, 'class', 56, e, s, gg);
            var eF3I = _oz(z, 57, e, s, gg);
            _(tE3I, eF3I);
            _(aD3I, tE3I);
            var bG3I = _n('v');
            _rz(z, bG3I, 'class', 58, e, s, gg);
            var oH3I = _oz(z, 59, e, s, gg);
            _(bG3I, oH3I);
            _(aD3I, bG3I);
            _(lC3I, aD3I);
            var xI3I = _n('v');
            _rz(z, xI3I, 'class', 60, e, s, gg);
            var oJ3I = _n('v');
            _rz(z, oJ3I, 'class', 61, e, s, gg);
            var fK3I = _oz(z, 62, e, s, gg);
            _(oJ3I, fK3I);
            _(xI3I, oJ3I);
            var cL3I = _n('v');
            _rz(z, cL3I, 'class', 63, e, s, gg);
            var hM3I = _oz(z, 64, e, s, gg);
            _(cL3I, hM3I);
            _(xI3I, cL3I);
            _(lC3I, xI3I);
            var oN3I = _n('v');
            _rz(z, oN3I, 'class', 65, e, s, gg);
            var cO3I = _n('v');
            _rz(z, cO3I, 'class', 66, e, s, gg);
            var oP3I = _oz(z, 67, e, s, gg);
            _(cO3I, oP3I);
            _(oN3I, cO3I);
            var lQ3I = _n('v');
            _rz(z, lQ3I, 'class', 68, e, s, gg);
            var aR3I = _oz(z, 69, e, s, gg);
            _(lQ3I, aR3I);
            _(oN3I, lQ3I);
            _(lC3I, oN3I);
            _(o02I, lC3I);
            _(eN2I, o02I);
            var tS3I = _n('v');
            _rz(z, tS3I, 'class', 70, e, s, gg);
            _(eN2I, tS3I);
            var eT3I = _n('t');
            _(eN2I, eT3I);
            var bU3I = _mz(z, 'v', ['bind:tap', 71, 'class', 1], [], e, s, gg);
            var oV3I = _n('v');
            _rz(z, oV3I, 'class', 73, e, s, gg);
            var xW3I = _oz(z, 74, e, s, gg);
            _(oV3I, xW3I);
            _(bU3I, oV3I);
            var oX3I = _n('t');
            _(bU3I, oX3I);
            _(eN2I, bU3I);
            _(oD2I, eN2I);
            var fY3I = _n('v');
            _rz(z, fY3I, 'class', 75, e, s, gg);
            var cZ3I = _mz(z, 'image', ['binderror', 76, 'bindload', 1, 'class', 2, 'data-src', 3, 'data-type', 4, 'src', 5], [], e, s, gg);
            _(fY3I, cZ3I);
            var h13I = _mz(z, 'image', ['binderror', 82, 'bindload', 1, 'class', 2, 'data-src', 3, 'data-type', 4, 'src', 5], [], e, s, gg);
            _(fY3I, h13I);
            _(oD2I, fY3I);
            _(xC2I, oD2I);
            _(r, xC2I);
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
                g = '$gwx8_XC_107';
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
    $gwx8_XC_107();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/setWaterMark/setWaterMark.wxml'] = [$gwx8_XC_107, './packageCenter/pages/setWaterMark/setWaterMark.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/setWaterMark/setWaterMark.wxml'] = $gwx8_XC_107('./packageCenter/pages/setWaterMark/setWaterMark.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/setWaterMark/setWaterMark.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'de0{align-items:center;background-color:#fff;color:#151516;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 136],
            ';justify-content:space-between;line-height:',
            [0, 30],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'de0.',
            [1],
            'de1{height:',
            [0, 96],
            '}\n.',
            [1],
            'de0 .',
            [1],
            'abi{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 30],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'de0 .',
            [1],
            'de3{margin-right:',
            [0, -16],
            '}\n.',
            [1],
            'de4{background-color:#fff;color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'de4 .',
            [1],
            'ah4{border-bottom:1px solid #f4f4f4;justify-content:space-between}\n.',
            [1],
            'de4 .',
            [1],
            'ah4,.',
            [1],
            'de4 .',
            [1],
            'de5{align-items:center;display:flex}\n.',
            [1],
            'de4 .',
            [1],
            'de5{flex-grow:1;padding:',
            [0, 34],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'de4 .',
            [1],
            'de5 wx-input{flex-grow:1;margin-left:',
            [0, 32],
            '}\n.',
            [1],
            'de4 .',
            [1],
            'de6{padding:',
            [0, 32],
            '}\n.',
            [1],
            'de4 .',
            [1],
            'de6 .',
            [1],
            'de7{align-items:center;display:flex;justify-content:space-between;margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'de4 .',
            [1],
            'de6 .',
            [1],
            'de7 .',
            [1],
            'de8{border-radius:',
            [0, 8],
            ';height:',
            [0, 328],
            ';overflow:hidden;position:relative;width:',
            [0, 328],
            '}\n.',
            [1],
            'de4 .',
            [1],
            'de6 .',
            [1],
            'de7 .',
            [1],
            'de9{height:100%;width:100%}\n.',
            [1],
            'de4 .',
            [1],
            'de6 .',
            [1],
            'de7 .',
            [1],
            'de_{padding:',
            [0, 16],
            ';position:absolute;right:0;top:0}\n.',
            [1],
            'de4 .',
            [1],
            'de6 .',
            [1],
            'de7 .',
            [1],
            'de-{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/52ea.png.slim.png");background-repeat:no-repeat;background-size:cover;height:',
            [0, 44],
            ';width:',
            [0, 44],
            '}\n.',
            [1],
            'de4 .',
            [1],
            'de6 .',
            [1],
            'de7 .',
            [1],
            'de-.',
            [1],
            'lz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7d28.png.slim.png")}\n.',
            [1],
            'dfa{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'dfa .',
            [1],
            'dfb{border-bottom:1px solid #f4f4f4;color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'dfa .',
            [1],
            'dfb,.',
            [1],
            'dfa .',
            [1],
            'dfc{background-color:#fff;padding:',
            [0, 32],
            '}\n.',
            [1],
            'dfa .',
            [1],
            'dfc{font-size:',
            [0, 28],
            ';line-height:',
            [0, 36],
            '}\n.',
            [1],
            'dfa .',
            [1],
            'dfc .',
            [1],
            'c33{display:flex;margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'dfa .',
            [1],
            'dfc .',
            [1],
            'c33 .',
            [1],
            'lj{margin-right:',
            [0, 4],
            ';text-align:center;width:',
            [0, 28],
            '}\n.',
            [1],
            'dfa .',
            [1],
            'dfc .',
            [1],
            'c33:last-child{margin-bottom:0}\n.',
            [1],
            'dfd{background-color:initial;height:',
            [0, 138],
            ';width:100%}\n.',
            [1],
            'dfe{margin-left:',
            [0, 16],
            ';padding:',
            [0, 32],
            ';width:',
            [0, 96],
            '}\n.',
            [1],
            'dfe .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/549a.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'dff{height:0;overflow:hidden;width:0}\n.',
            [1],
            'lf{background-color:#fff;bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;right:0}\n.',
            [1],
            'lf .',
            [1],
            'btn{align-items:center;background-color:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 34],
            ';width:100%}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/setWaterMark/setWaterMark.wxss:1:563)',
        {
            path: './packageCenter/pages/setWaterMark/setWaterMark.wxss'
        }
    );
}
