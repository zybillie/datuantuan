$gwx19_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_16 || [];
        function gz$gwx19_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_16_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '?:'],
                    [[7], [3, 'useListStyle']],
                    [1, 'emy'],
                    [1, 'common-style']
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '!=='],
                            [[6], [[7], [3, 'levelMap']], [3, 'total']],
                            [[6], [[7], [3, 'levelMap']], [3, 'quality']]
                        ],
                        [
                            [2, '!=='],
                            [[6], [[7], [3, 'levelMap']], [3, 'total']],
                            [[6], [[7], [3, 'levelMap']], [3, 'speed']]
                        ]
                    ],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'levelMap']], [3, 'total']],
                        [[6], [[7], [3, 'levelMap']], [3, 'afterSale']]
                    ]
                ]);
                Z([3, 'emw']);
                Z([3, 'emx']);
                Z([3, '商品质量']);
                Z([3, 'ahc']);
                Z([3, 'quality']);
                Z([[7], [3, 'onlyLook']]);
                Z([[6], [[7], [3, 'levelMap']], [3, 'quality']]);
                Z(z[2]);
                Z(z[3]);
                Z([3, '发货速度']);
                Z(z[5]);
                Z([3, 'speed']);
                Z(z[7]);
                Z([[6], [[7], [3, 'levelMap']], [3, 'speed']]);
                Z(z[2]);
                Z(z[3]);
                Z([3, '售后效率']);
                Z(z[5]);
                Z([3, 'afterSale']);
                Z(z[7]);
                Z([[6], [[7], [3, 'levelMap']], [3, 'afterSale']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'onlyLook']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'useListStyle']]
                    ]
                ]);
                Z([3, 'a9f']);
                Z([3, 'lj']);
                Z([3, '猜你想说']);
                Z([
                    a,
                    [3, 'a9g '],
                    [
                        [2, '?:'],
                        [[7], [3, 'fromCard']],
                        [1, 'a30'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'COMMENT_PHRASES']]);
                Z([3, 'index']);
                Z([3, 'ahe']);
                Z([3, 'a9i']);
                Z([[6], [[7], [3, 'trackingData']], [3, 'phraseEle']]);
                Z([[7], [3, 'item']]);
                Z([a, [[7], [3, 'item']]]);
                Z([3, 'a9h']);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'onlyLook']]
                    ],
                    [[7], [3, 'inputText']]
                ]);
                Z([3, 'ah4']);
                Z([3, 'handleFocus']);
                Z(z[30]);
                Z([3, 'ahd']);
                Z([3, 'aq7']);
                Z(z[7]);
                Z([3, '交易过程中您遇到任何问题都可以写在这里']);
                Z([3, 'b4a']);
                Z([[7], [3, 'inputText']]);
                Z([
                    [2, '||'],
                    [
                        [2, '!'],
                        [[7], [3, 'onlyLook']]
                    ],
                    [[6], [[7], [3, 'imageList']], [3, 'length']]
                ]);
                Z([3, 'amw']);
                Z([3, '添加材料']);
                Z([3, 'handleAddImage']);
                Z([3, 'handleDeleteImage']);
                Z([3, 'handleImageChange']);
                Z([
                    [2, '!'],
                    [[7], [3, 'onlyLook']]
                ]);
                Z([3, 'bq']);
                Z([1, 3]);
                Z([
                    [2, '||'],
                    [[7], [3, 'imageList']],
                    [[4], [[5]]]
                ]);
                Z([1, 24]);
                Z([3, 'doe']);
                Z([3, 'dtf']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'useListStyle']],
                    [1, 118],
                    [1, 176]
                ]);
                Z(z[59]);
                Z([[7], [3, 'MAX_IMG_NUM']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [[7], [3, 'showAddDetailTip']],
                        [
                            [2, '<='],
                            [[6], [[7], [3, 'levelMap']], [3, 'total']],
                            [1, 2]
                        ]
                    ],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'levelMap']], [3, 'total']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'gt']);
                Z([3, '建议补充相关凭证，便于团长改善服务']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_16 = true;
        var x = ['./packageHelpSell/c/p/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_16_1();
            var hG0 = _n('v');
            _rz(z, hG0, 'class', 0, e, s, gg);
            var oH0 = _v();
            _(hG0, oH0);
            if (_oz(z, 1, e, s, gg)) {
                oH0.wxVkey = 1;
                var aL0 = _n('v');
                _rz(z, aL0, 'class', 2, e, s, gg);
                var tM0 = _n('v');
                _rz(z, tM0, 'class', 3, e, s, gg);
                var eN0 = _oz(z, 4, e, s, gg);
                _(tM0, eN0);
                _(aL0, tM0);
                var bO0 = _mz(z, 'ef', ['bind:onValueChange', 5, 'data-key', 1, 'onlyLook', 2, 'value', 3], [], e, s, gg);
                _(aL0, bO0);
                _(oH0, aL0);
                var oP0 = _n('v');
                _rz(z, oP0, 'class', 9, e, s, gg);
                var xQ0 = _n('v');
                _rz(z, xQ0, 'class', 10, e, s, gg);
                var oR0 = _oz(z, 11, e, s, gg);
                _(xQ0, oR0);
                _(oP0, xQ0);
                var fS0 = _mz(z, 'ef', ['bind:onValueChange', 12, 'data-key', 1, 'onlyLook', 2, 'value', 3], [], e, s, gg);
                _(oP0, fS0);
                _(oH0, oP0);
                var cT0 = _n('v');
                _rz(z, cT0, 'class', 16, e, s, gg);
                var hU0 = _n('v');
                _rz(z, hU0, 'class', 17, e, s, gg);
                var oV0 = _oz(z, 18, e, s, gg);
                _(hU0, oV0);
                _(cT0, hU0);
                var cW0 = _mz(z, 'ef', ['bind:onValueChange', 19, 'data-key', 1, 'onlyLook', 2, 'value', 3], [], e, s, gg);
                _(cT0, cW0);
                _(oH0, cT0);
            }
            var cI0 = _v();
            _(hG0, cI0);
            if (_oz(z, 23, e, s, gg)) {
                cI0.wxVkey = 1;
                var oX0 = _n('v');
                _rz(z, oX0, 'class', 24, e, s, gg);
                var lY0 = _n('v');
                _rz(z, lY0, 'class', 25, e, s, gg);
                var aZ0 = _oz(z, 26, e, s, gg);
                _(lY0, aZ0);
                _(oX0, lY0);
                var t10 = _mz(z, 'scroll-view', ['enableFlex', -1, 'scrollX', -1, 'class', 27], [], e, s, gg);
                var e20 = _v();
                _(t10, e20);
                var b30 = function (x50, o40, o60, gg) {
                    var c80 = _mz(z, 'v', ['data-append', -1, 'bind:tap', 30, 'class', 1, 'data-log', 2, 'data-value', 3], [], x50, o40, gg);
                    var h90 = _oz(z, 34, x50, o40, gg);
                    _(c80, h90);
                    _(o60, c80);
                    return o60;
                };
                e20.wxXCkey = 2;
                _2z(z, 28, b30, e, s, gg, e20, 'item', 'index', 'index');
                var o00 = _n('v');
                _rz(z, o00, 'class', 35, e, s, gg);
                _(t10, o00);
                _(oX0, t10);
                _(cI0, oX0);
            }
            var oJ0 = _v();
            _(hG0, oJ0);
            if (_oz(z, 36, e, s, gg)) {
                oJ0.wxVkey = 1;
                var cAAB = _n('v');
                _rz(z, cAAB, 'class', 37, e, s, gg);
                var oBAB = _mz(
                    z,
                    'textarea',
                    ['bindfocus', 38, 'bindinput', 1, 'bindtap', 2, 'class', 3, 'disabled', 4, 'placeholder', 5, 'placeholderClass', 6, 'value', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(cAAB, oBAB);
                _(oJ0, cAAB);
            }
            var lK0 = _v();
            _(hG0, lK0);
            if (_oz(z, 46, e, s, gg)) {
                lK0.wxVkey = 1;
                var lCAB = _n('v');
                _rz(z, lCAB, 'class', 47, e, s, gg);
                var tEAB = _mz(
                    z,
                    'ee',
                    [
                        'addTitle',
                        48,
                        'bind:addImage',
                        1,
                        'bind:deleteGallery',
                        2,
                        'bind:onGalleryUrlChange',
                        3,
                        'canEdit',
                        4,
                        'closeClass',
                        5,
                        'countOneLine',
                        6,
                        'galleryUrl',
                        7,
                        'grap',
                        8,
                        'imgClass',
                        9,
                        'itemClass',
                        10,
                        'itemHeight',
                        11,
                        'itemWidth',
                        12,
                        'length',
                        13
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(lCAB, tEAB);
                var aDAB = _v();
                _(lCAB, aDAB);
                if (_oz(z, 62, e, s, gg)) {
                    aDAB.wxVkey = 1;
                    var eFAB = _n('v');
                    _rz(z, eFAB, 'class', 63, e, s, gg);
                    var bGAB = _oz(z, 64, e, s, gg);
                    _(eFAB, bGAB);
                    _(aDAB, eFAB);
                }
                aDAB.wxXCkey = 1;
                _(lK0, lCAB);
            }
            oH0.wxXCkey = 1;
            oH0.wxXCkey = 3;
            cI0.wxXCkey = 1;
            oJ0.wxXCkey = 1;
            lK0.wxXCkey = 1;
            lK0.wxXCkey = 3;
            _(r, hG0);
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
                g = '$gwx19_XC_16';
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
    $gwx19_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/p/a.wxml'] = [$gwx19_XC_16, './packageHelpSell/c/p/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/p/a.wxml'] = $gwx19_XC_16('./packageHelpSell/c/p/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/c/p/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'emw{align-items:center;display:flex;height:',
            [0, 88],
            '}\n.',
            [1],
            'emw .',
            [1],
            'emx{color:#58595b;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1;margin-right:',
            [0, 32],
            '}\n.',
            [1],
            'a9f{align-items:center;color:#58595b;display:flex;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'a9f .',
            [1],
            'lj{flex-shrink:0;font-size:',
            [0, 30],
            ';font-weight:700;margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'a9f .',
            [1],
            'a9g{display:flex;height:',
            [0, 64],
            ';width:',
            [0, 574],
            '}\n.',
            [1],
            'a9f .',
            [1],
            'a9g.',
            [1],
            'a30{width:',
            [0, 520],
            '}\n.',
            [1],
            'a9f .',
            [1],
            'a9g .',
            [1],
            'a9h{flex-shrink:0;width:',
            [0, 1],
            '}\n.',
            [1],
            'a9f .',
            [1],
            'a9i{background-color:rgba(0,0,0,.03);border-radius:',
            [0, 32],
            ';flex-shrink:0;font-size:',
            [0, 28],
            ';height:',
            [0, 64],
            ';line-height:',
            [0, 64],
            ';margin-right:',
            [0, 16],
            ';padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'ah4{border-radius:',
            [0, 8],
            ';height:',
            [0, 200],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'ah4 .',
            [1],
            'aq7{color:#151516;font-size:',
            [0, 30],
            ';height:100%;line-height:',
            [0, 40],
            ';width:100%}\n.',
            [1],
            'ah4 .',
            [1],
            'b4a{color:#9c9c9c}\n.',
            [1],
            'amw{margin-top:',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'amw .',
            [1],
            'gt{background:rgba(0,0,0,.8);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 24],
            ';left:0;line-height:1;padding:',
            [0, 8],
            ';position:absolute;top:',
            [0, -16],
            ';transform:translateY(-100%)}\n.',
            [1],
            'amw .',
            [1],
            'gt::before{border-color:rgba(0,0,0,.8) transparent transparent;border-style:solid;border-width:',
            [0, 8],
            ' ',
            [0, 12],
            ' 0;bottom:',
            [0, -8],
            ';content:"";height:0;left:',
            [0, 16],
            ';position:absolute;width:0}\n.',
            [1],
            'amw .',
            [1],
            'gt{border-radius:',
            [0, 4],
            '}\n.',
            [1],
            'emy .',
            [1],
            'emx{font-size:',
            [0, 28],
            ';font-weight:400;margin-right:',
            [0, 28],
            '}\n.',
            [1],
            'emy .',
            [1],
            'amw{margin-top:',
            [0, 24],
            '}\n'
        ],
        undefined,
        {
            path: './packageHelpSell/c/p/a.wxss'
        }
    );
}
