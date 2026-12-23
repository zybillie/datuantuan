$gwx19_XC_38 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_38 || [];
        function gz$gwx19_XC_38_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_38_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_38_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_38_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isIntroduce']],
                    [1, '个人介绍'],
                    [1, '帮卖必看']
                ]);
                Z([3, 'aiy']);
                Z([3, 'b4s']);
                Z([3, 't']);
                Z([
                    a,
                    [3, '设置'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isIntroduce']],
                        [1, '个人介绍'],
                        [1, '帮卖必看']
                    ]
                ]);
                Z([3, 'b4x']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'imageContentList']], [3, 'length']]
                ]);
                Z([3, 'handleFirstContentBlur']);
                Z([3, '40']);
                Z([3, '5000']);
                Z([3, 'textarea']);
                Z([3, 'b4y']);
                Z([3, '-1']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isIntroduce']],
                    [1, '例如：基本背景、选品规则、社群理念等等…'],
                    [1, '例如：基本背景、选品规则、社群理念等等…']
                ]);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'imageContentList']]);
                Z([3, 'unique']);
                Z([
                    a,
                    [3, 'b4t '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ],
                        [1, 'a6a'],
                        [1, '']
                    ]
                ]);
                Z([3, 'dzo']);
                Z([a, [[6], [[7], [3, 'IntroMediaTypeName']], [[6], [[6], [[7], [3, 'imageContentMap']], [[7], [3, 'item']]], [3, 'type']]]]);
                Z([3, 'b4u']);
                Z([3, 'positionMoveUp']);
                Z([
                    a,
                    [3, 'b4v '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [1, 0]
                        ],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([3, 'imageContentList']);
                Z([3, '上移']);
                Z([3, 'positionMoveDown']);
                Z([
                    a,
                    z[23][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'index']],
                            [
                                [2, '-'],
                                [[6], [[7], [3, 'imageContentList']], [3, 'length']],
                                [1, 1]
                            ]
                        ],
                        [1, 'ab'],
                        [1, '']
                    ]
                ]);
                Z(z[24]);
                Z(z[25]);
                Z([3, '下移']);
                Z([3, 'positionSetTop']);
                Z([a, z[23][1], z[23][2]]);
                Z(z[24]);
                Z(z[25]);
                Z([3, '置顶']);
                Z([3, 'handleAddItemContent']);
                Z([3, 'b4v a1a']);
                Z(z[24]);
                Z([3, '添加']);
                Z([3, 'positionDelete']);
                Z([3, 'b4v']);
                Z(z[24]);
                Z(z[25]);
                Z([3, '删除']);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'imageContentMap']], [[7], [3, 'item']]], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'DESCRIBE']]
                ]);
                Z([3, 'L']);
                Z([3, 'handleStandardBlur']);
                Z(z[9]);
                Z(z[10]);
                Z([a, [3, 'imageContentMap.'], [[7], [3, 'item']], [3, '.contentList[0]']]);
                Z([[6], [[6], [[6], [[7], [3, 'imageContentMap']], [[7], [3, 'item']]], [3, 'contentList']], [1, 0]]);
                Z(z[11]);
                Z(z[12]);
                Z(z[13]);
                Z(z[14]);
                Z(z[15]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'imageContentMap']], [[7], [3, 'item']]], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'POSTER']]
                ]);
                Z([3, 'handlePosterClick']);
                Z(z[51][2]);
                Z([3, 'widthFix']);
                Z(z[52]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'imageContentMap']], [[7], [3, 'item']]], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'THUMBNAIL']]
                ]);
                Z([3, 'b4w']);
                Z([3, 'addThumbnailByItem']);
                Z(z[41]);
                Z([3, 'handleThumbnailClick']);
                Z([a, z[51][1], z[51][2], [3, '.contentList']]);
                Z(z[51][2]);
                Z([[6], [[6], [[7], [3, 'imageContentMap']], [[7], [3, 'item']]], [3, 'contentList']]);
                Z([1, 24]);
                Z([1, 196]);
                Z(z[72]);
                Z([1, 100]);
                Z([3, 'wz']);
                Z([3, 'addPoster']);
                Z([3, 'item b4z']);
                Z([3, 'gp']);
                Z([3, 'a-1']);
                Z([3, '大图']);
                Z([3, 'addThumbnails']);
                Z([3, 'item b40']);
                Z(z[78]);
                Z(z[79]);
                Z([3, '小图']);
                Z([3, 'onAddDescClick']);
                Z([3, 'item bvn']);
                Z(z[78]);
                Z(z[79]);
                Z([3, '文字']);
                Z([3, '138']);
                Z([3, 'ha']);
                Z([3, 'handleSubmit']);
                Z([3, 'btn']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_38_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_38_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_38 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_38 = true;
        var x = ['./packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.wxml', '../../$/s.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_38_1();
            var oXZC = _n('r');
            _rz(z, oXZC, 'style', 0, e, s, gg);
            var xYZC = e_[x[0]].j;
            var oZZC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oXZC, oZZC);
            var f1ZC = _n('v');
            _rz(z, f1ZC, 'class', 2, e, s, gg);
            var c2ZC = _n('v');
            _rz(z, c2ZC, 'class', 3, e, s, gg);
            var h3ZC = _n('v');
            _rz(z, h3ZC, 'class', 4, e, s, gg);
            var o4ZC = _oz(z, 5, e, s, gg);
            _(h3ZC, o4ZC);
            _(c2ZC, h3ZC);
            _(f1ZC, c2ZC);
            var c5ZC = _n('v');
            _rz(z, c5ZC, 'class', 6, e, s, gg);
            var o6ZC = _v();
            _(c5ZC, o6ZC);
            if (_oz(z, 7, e, s, gg)) {
                o6ZC.wxVkey = 1;
                var l7ZC = _mz(
                    z,
                    'f3',
                    [
                        'autoHeight',
                        -1,
                        'autoFocus',
                        -1,
                        'bindblur',
                        8,
                        'cursorSpacing',
                        1,
                        'data-maxlength',
                        2,
                        'inputType',
                        3,
                        'inputareaClass',
                        4,
                        'maxlength',
                        5,
                        'placeholder',
                        6,
                        'placeholderStyle',
                        7
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(o6ZC, l7ZC);
            }
            var a8ZC = _v();
            _(c5ZC, a8ZC);
            var t9ZC = function (bA1C, e0ZC, oB1C, gg) {
                var fE1C = _n('v');
                _rz(z, fE1C, 'class', 18, bA1C, e0ZC, gg);
                var cF1C = _n('v');
                _rz(z, cF1C, 'class', 19, bA1C, e0ZC, gg);
                var hG1C = _oz(z, 20, bA1C, e0ZC, gg);
                _(cF1C, hG1C);
                _(fE1C, cF1C);
                var oH1C = _n('v');
                _rz(z, oH1C, 'class', 21, bA1C, e0ZC, gg);
                var cI1C = _mz(z, 'text', ['bindtap', 22, 'class', 1, 'data-index', 2, 'data-path', 3], [], bA1C, e0ZC, gg);
                var oJ1C = _oz(z, 26, bA1C, e0ZC, gg);
                _(cI1C, oJ1C);
                _(oH1C, cI1C);
                var lK1C = _mz(z, 'text', ['bindtap', 27, 'class', 1, 'data-index', 2, 'data-path', 3], [], bA1C, e0ZC, gg);
                var aL1C = _oz(z, 31, bA1C, e0ZC, gg);
                _(lK1C, aL1C);
                _(oH1C, lK1C);
                var tM1C = _mz(z, 'text', ['bindtap', 32, 'class', 1, 'data-index', 2, 'data-path', 3], [], bA1C, e0ZC, gg);
                var eN1C = _oz(z, 36, bA1C, e0ZC, gg);
                _(tM1C, eN1C);
                _(oH1C, tM1C);
                var bO1C = _mz(z, 'text', ['bindtap', 37, 'class', 1, 'data-index', 2], [], bA1C, e0ZC, gg);
                var oP1C = _oz(z, 40, bA1C, e0ZC, gg);
                _(bO1C, oP1C);
                _(oH1C, bO1C);
                var xQ1C = _mz(z, 'text', ['bindtap', 41, 'class', 1, 'data-index', 2, 'data-path', 3], [], bA1C, e0ZC, gg);
                var oR1C = _oz(z, 45, bA1C, e0ZC, gg);
                _(xQ1C, oR1C);
                _(oH1C, xQ1C);
                _(fE1C, oH1C);
                _(oB1C, fE1C);
                var oD1C = _v();
                _(oB1C, oD1C);
                if (_oz(z, 46, bA1C, e0ZC, gg)) {
                    oD1C.wxVkey = 1;
                    var fS1C = _mz(
                        z,
                        'f3',
                        [
                            'autoHeight',
                            -1,
                            'autoFocus',
                            -1,
                            'bindblur',
                            47,
                            'bindinput',
                            1,
                            'cursorSpacing',
                            2,
                            'data-maxlength',
                            3,
                            'data-path',
                            4,
                            'initValue',
                            5,
                            'inputType',
                            6,
                            'inputareaClass',
                            7,
                            'maxlength',
                            8,
                            'placeholder',
                            9,
                            'placeholderStyle',
                            10
                        ],
                        [],
                        bA1C,
                        e0ZC,
                        gg
                    );
                    _(oD1C, fS1C);
                } else if (_oz(z, 58, bA1C, e0ZC, gg)) {
                    oD1C.wxVkey = 2;
                    var cT1C = _mz(z, 'a', ['noProcessUrl', -1, 'bindtap', 59, 'data-unique', 1, 'mode', 2, 'src', 3], [], bA1C, e0ZC, gg);
                    _(oD1C, cT1C);
                } else if (_oz(z, 63, bA1C, e0ZC, gg)) {
                    oD1C.wxVkey = 3;
                    var hU1C = _n('v');
                    _rz(z, hU1C, 'class', 64, bA1C, e0ZC, gg);
                    var oV1C = _mz(
                        z,
                        'ee',
                        [
                            'data-no-confirm',
                            -1,
                            'noPreview',
                            -1,
                            'bind:addImage',
                            65,
                            'bind:deleteGallery',
                            1,
                            'bind:onImgClick',
                            2,
                            'data-path',
                            3,
                            'data-unique',
                            4,
                            'galleryUrl',
                            5,
                            'grap',
                            6,
                            'itemHeight',
                            7,
                            'itemWidth',
                            8,
                            'length',
                            9
                        ],
                        [],
                        bA1C,
                        e0ZC,
                        gg
                    );
                    _(hU1C, oV1C);
                    _(oD1C, hU1C);
                }
                oD1C.wxXCkey = 1;
                oD1C.wxXCkey = 3;
                oD1C.wxXCkey = 3;
                oD1C.wxXCkey = 3;
                return oB1C;
            };
            a8ZC.wxXCkey = 4;
            _2z(z, 16, t9ZC, e, s, gg, a8ZC, 'item', 'index', 'unique');
            o6ZC.wxXCkey = 1;
            o6ZC.wxXCkey = 3;
            _(f1ZC, c5ZC);
            var cW1C = _n('v');
            _rz(z, cW1C, 'class', 75, e, s, gg);
            var oX1C = _mz(z, 'v', ['bindtap', 76, 'class', 1], [], e, s, gg);
            var lY1C = _n('v');
            _rz(z, lY1C, 'class', 78, e, s, gg);
            _(oX1C, lY1C);
            var aZ1C = _n('text');
            _rz(z, aZ1C, 'class', 79, e, s, gg);
            var t11C = _oz(z, 80, e, s, gg);
            _(aZ1C, t11C);
            _(oX1C, aZ1C);
            _(cW1C, oX1C);
            var e21C = _mz(z, 'v', ['bindtap', 81, 'class', 1], [], e, s, gg);
            var b31C = _n('v');
            _rz(z, b31C, 'class', 83, e, s, gg);
            _(e21C, b31C);
            var o41C = _n('text');
            _rz(z, o41C, 'class', 84, e, s, gg);
            var x51C = _oz(z, 85, e, s, gg);
            _(o41C, x51C);
            _(e21C, o41C);
            _(cW1C, e21C);
            var o61C = _mz(z, 'v', ['bindtap', 86, 'class', 1], [], e, s, gg);
            var f71C = _n('v');
            _rz(z, f71C, 'class', 88, e, s, gg);
            _(o61C, f71C);
            var c81C = _n('text');
            _rz(z, c81C, 'class', 89, e, s, gg);
            var h91C = _oz(z, 90, e, s, gg);
            _(c81C, h91C);
            _(o61C, c81C);
            _(cW1C, o61C);
            _(f1ZC, cW1C);
            _(oXZC, f1ZC);
            var o01C = _n('t');
            _rz(z, o01C, 'deltaHeight', 91, e, s, gg);
            _(oXZC, o01C);
            var cA2C = _n('v');
            _rz(z, cA2C, 'class', 92, e, s, gg);
            var oB2C = _mz(z, 'v', ['bindtap', 93, 'class', 1], [], e, s, gg);
            var lC2C = _oz(z, 95, e, s, gg);
            _(oB2C, lC2C);
            _(cA2C, oB2C);
            var aD2C = _n('t');
            _(cA2C, aD2C);
            _(oXZC, cA2C);
            _ic(x[1], e_, x[0], e, s, oXZC, gg);
            xYZC.pop();
            _(r, oXZC);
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
                g = '$gwx19_XC_38';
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
    $gwx19_XC_38();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.wxml'] = [
        $gwx19_XC_38,
        './packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.wxml'] = $gwx19_XC_38(
        './packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'aiy{background-color:#fff;border-radius:',
            [0, 16],
            ';margin:',
            [0, 24],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'b4s{border-bottom:1px solid rgba(0,0,0,.03);font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 44],
            ';padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 36],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'b4s,.',
            [1],
            'aiy .',
            [1],
            'b4t{align-items:center;display:flex;justify-content:space-between}\n.',
            [1],
            'aiy .',
            [1],
            'b4t{font-size:',
            [0, 30],
            ';margin:',
            [0, 64],
            ' 0 ',
            [0, 16],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'b4t:first-child{margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'b4u{flex:1;justify-content:flex-end}\n.',
            [1],
            'aiy .',
            [1],
            'b4u,.',
            [1],
            'aiy .',
            [1],
            'b4v{align-items:center;display:flex}\n.',
            [1],
            'aiy .',
            [1],
            'b4v{border:1px solid rgba(88,80,91,.5);border-radius:',
            [0, 4],
            ';color:#58595b;font-size:',
            [0, 26],
            ';height:',
            [0, 42],
            ';justify-content:center;margin-left:',
            [0, 24],
            ';width:',
            [0, 72],
            '}\n.',
            [1],
            'aiy .',
            [1],
            'b4v.',
            [1],
            'ab{border-color:hsla(0,0%,61%,.5);color:#9c9c9c}\n.',
            [1],
            'aiy .',
            [1],
            'b4w{margin-top:',
            [0, 34],
            '}\n.',
            [1],
            'b4x{padding:',
            [0, 24],
            '}\n.',
            [1],
            'b4x .',
            [1],
            'b4y{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';min-height:',
            [0, 80],
            ';width:100%;word-break:break-all}\n.',
            [1],
            'wz{padding:',
            [0, 24],
            ' ',
            [0, 38],
            ' ',
            [0, 40],
            ';position:relative}\n.',
            [1],
            'wz,.',
            [1],
            'wz .',
            [1],
            'item{align-items:center;display:flex}\n.',
            [1],
            'wz .',
            [1],
            'item{flex-direction:column;margin-right:',
            [0, 84],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'wz .',
            [1],
            'item .',
            [1],
            'gp{background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin:auto;width:',
            [0, 48],
            '}\n.',
            [1],
            'wz .',
            [1],
            'item.',
            [1],
            'b4z .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7d26.png")}\n.',
            [1],
            'wz .',
            [1],
            'item.',
            [1],
            'b40 .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7f76.png.slim.png")}\n.',
            [1],
            'wz .',
            [1],
            'item.',
            [1],
            'bvn .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4bcf.png.slim.png")}\n.',
            [1],
            'wz .',
            [1],
            'item .',
            [1],
            'a-1{color:#58595b;display:block;font-size:',
            [0, 26],
            ';line-height:',
            [0, 28],
            ';margin-top:',
            [0, 4],
            ';white-space:nowrap}\n.',
            [1],
            'ha{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;right:0;z-index:10}\n.',
            [1],
            'ha .',
            [1],
            'btn{background-color:var(--theme-color-green,#07c160);border:1px solid var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 86],
            ';text-align:center;width:',
            [0, 702],
            '}\n'
        ],
        undefined,
        {
            path: './packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.wxss'
        }
    );
}
