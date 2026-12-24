$gwx3_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_15 || [];
        function gz$gwx3_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[6], [[7], [3, '$appData']], [3, 'isAndroid']],
                        [
                            [2, '?:'],
                            [[7], [3, 'privateRemarkFocus']],
                            [1, 'top: calc(50% - 268rpx)'],
                            [1, '']
                        ],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '=='],
                                [[7], [3, 'keyboardHeight']],
                                [1, 0]
                            ],
                            [
                                [2, '!'],
                                [[7], [3, 'privateRemarkFocus']]
                            ]
                        ],
                        [1, ''],
                        [1, 'top: calc(50% - 268rpx)']
                    ]
                ]);
                Z([3, 'a__']);
                Z([3, 't']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isModify']],
                        [1, '修改'],
                        [1, '添加']
                    ],
                    [3, '团长备注']
                ]);
                Z([3, 'a_-']);
                Z([3, ' 团长备注 ']);
                Z([3, 'am1']);
                Z([3, '(对团员可见)']);
                Z([3, 'a-a']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, '$appData']], [3, 'isAndroid']]
                ]);
                Z([3, 'uZ']);
                Z([3, 'u0']);
                Z([3, 'uY']);
                Z([[7], [3, 'remarkFocus']]);
                Z([[7], [3, 'MAX_INPUT_LENGTH']]);
                Z([3, '请输入团长备注']);
                Z([3, 'a-c']);
                Z([[7], [3, 'remark']]);
                Z([3, 'y5']);
                Z([3, 'a4t']);
                Z([a, [[6], [[7], [3, 'remark']], [3, 'length']]]);
                Z([a, [3, '/'], [[7], [3, 'MAX_INPUT_LENGTH']], [3, ' ']]);
                Z([3, 'vi']);
                Z([[7], [3, 'businessRemarkMediaList']]);
                Z([3, 'url']);
                Z([3, 'e9 a-e']);
                Z([3, 'vj']);
                Z([3, 'aspectFill']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'ELEMENTS_INFO_TYPE']], [3, 'VIDEO']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'coverUrl']],
                    [[6], [[7], [3, 'item']], [3, 'url']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'ELEMENTS_INFO_TYPE']], [3, 'VIDEO']]
                ]);
                Z([3, 'ea']);
                Z([3, 'handleDeleteMedia']);
                Z([3, 'bq']);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '<'],
                    [[6], [[7], [3, 'businessRemarkMediaList']], [3, 'length']],
                    [[7], [3, 'MAX_IMG_NUM']]
                ]);
                Z([3, 'handleTapAddImg']);
                Z([3, 'a-e a-f']);
                Z([[7], [3, 'canEditPrivateRemark']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'showPrivate']]
                ]);
                Z([3, 'u4']);
                Z([3, 'a-d']);
                Z([3, 'ax3']);
                Z([3, ' 添加私密备注 ']);
                Z(z[6]);
                Z([3, ' 私密备注 ']);
                Z(z[8]);
                Z([3, '(仅本团长可见)']);
                Z(z[10]);
                Z(z[11]);
                Z([3, 'u2']);
                Z([3, 'u3']);
                Z([3, 'u1']);
                Z([3, '100']);
                Z([[7], [3, 'privateRemarkFocus']]);
                Z(z[16]);
                Z([3, '请输入私密备注']);
                Z([3, 'a-b']);
                Z([[7], [3, 'privateRemark']]);
                Z(z[20]);
                Z(z[21]);
                Z([a, [[6], [[7], [3, 'privateRemark']], [3, 'length']]]);
                Z([a, z[23][1], z[23][2], z[23][3]]);
                Z([3, 'submit']);
                Z([3, 'lf']);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_15 = true;
        var x = ['./mainAsy/a/b8.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_15_1();
            var oTM = _mz(z, 'c', ['bind:close', 0, 'closeType', 1, 'styles', 1], [], e, s, gg);
            var fUM = _n('v');
            _rz(z, fUM, 'class', 3, e, s, gg);
            var hWM = _n('v');
            _rz(z, hWM, 'class', 4, e, s, gg);
            var oXM = _oz(z, 5, e, s, gg);
            _(hWM, oXM);
            _(fUM, hWM);
            var cYM = _n('v');
            _rz(z, cYM, 'class', 6, e, s, gg);
            var oZM = _oz(z, 7, e, s, gg);
            _(cYM, oZM);
            var l1M = _n('v');
            _rz(z, l1M, 'class', 8, e, s, gg);
            var a2M = _oz(z, 9, e, s, gg);
            _(l1M, a2M);
            _(cYM, l1M);
            _(fUM, cYM);
            var t3M = _n('v');
            _rz(z, t3M, 'class', 10, e, s, gg);
            var e4M = _mz(
                z,
                'textarea',
                ['fixed', -1, 'adjustPosition', 11, 'bindblur', 1, 'bindfocus', 2, 'bindinput', 3, 'focus', 4, 'maxlength', 5, 'placeholder', 6, 'placeholderClass', 7, 'value', 8],
                [],
                e,
                s,
                gg
            );
            _(t3M, e4M);
            var b5M = _n('v');
            _rz(z, b5M, 'class', 20, e, s, gg);
            var o6M = _n('v');
            _rz(z, o6M, 'class', 21, e, s, gg);
            var x7M = _oz(z, 22, e, s, gg);
            _(o6M, x7M);
            _(b5M, o6M);
            var o8M = _oz(z, 23, e, s, gg);
            _(b5M, o8M);
            _(t3M, b5M);
            _(fUM, t3M);
            var f9M = _n('v');
            _rz(z, f9M, 'class', 24, e, s, gg);
            var hAN = _v();
            _(f9M, hAN);
            var oBN = function (oDN, cCN, lEN, gg) {
                var tGN = _n('v');
                _rz(z, tGN, 'class', 27, oDN, cCN, gg);
                var bIN = _mz(z, 'j', ['externalClass', 28, 'mode', 1, 'src', 2], [], oDN, cCN, gg);
                _(tGN, bIN);
                var eHN = _v();
                _(tGN, eHN);
                if (_oz(z, 31, oDN, cCN, gg)) {
                    eHN.wxVkey = 1;
                    var oJN = _n('v');
                    _rz(z, oJN, 'class', 32, oDN, cCN, gg);
                    _(eHN, oJN);
                }
                var xKN = _mz(z, 'v', ['bind:tap', 33, 'class', 1, 'data-index', 2], [], oDN, cCN, gg);
                _(tGN, xKN);
                eHN.wxXCkey = 1;
                _(lEN, tGN);
                return lEN;
            };
            hAN.wxXCkey = 4;
            _2z(z, 25, oBN, e, s, gg, hAN, 'item', 'index', 'url');
            var c0M = _v();
            _(f9M, c0M);
            if (_oz(z, 36, e, s, gg)) {
                c0M.wxVkey = 1;
                var oLN = _mz(z, 'v', ['bind:tap', 37, 'class', 1], [], e, s, gg);
                _(c0M, oLN);
            }
            c0M.wxXCkey = 1;
            _(fUM, f9M);
            var cVM = _v();
            _(fUM, cVM);
            if (_oz(z, 39, e, s, gg)) {
                cVM.wxVkey = 1;
                var fMN = _v();
                _(cVM, fMN);
                if (_oz(z, 40, e, s, gg)) {
                    fMN.wxVkey = 1;
                    var cNN = _mz(z, 'v', ['bind:tap', 41, 'class', 1], [], e, s, gg);
                    var hON = _n('v');
                    _rz(z, hON, 'class', 43, e, s, gg);
                    _(cNN, hON);
                    var oPN = _oz(z, 44, e, s, gg);
                    _(cNN, oPN);
                    _(fMN, cNN);
                } else {
                    fMN.wxVkey = 2;
                    var cQN = _n('v');
                    _rz(z, cQN, 'class', 45, e, s, gg);
                    var oRN = _oz(z, 46, e, s, gg);
                    _(cQN, oRN);
                    var lSN = _n('v');
                    _rz(z, lSN, 'class', 47, e, s, gg);
                    var aTN = _oz(z, 48, e, s, gg);
                    _(lSN, aTN);
                    _(cQN, lSN);
                    _(fMN, cQN);
                    var tUN = _n('v');
                    _rz(z, tUN, 'class', 49, e, s, gg);
                    var eVN = _mz(
                        z,
                        'textarea',
                        [
                            'fixed',
                            -1,
                            'adjustPosition',
                            50,
                            'bindblur',
                            1,
                            'bindfocus',
                            2,
                            'bindinput',
                            3,
                            'cursorSpacing',
                            4,
                            'focus',
                            5,
                            'maxlength',
                            6,
                            'placeholder',
                            7,
                            'placeholderClass',
                            8,
                            'value',
                            9
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(tUN, eVN);
                    var bWN = _n('v');
                    _rz(z, bWN, 'class', 60, e, s, gg);
                    var oXN = _n('v');
                    _rz(z, oXN, 'class', 61, e, s, gg);
                    var xYN = _oz(z, 62, e, s, gg);
                    _(oXN, xYN);
                    _(bWN, oXN);
                    var oZN = _oz(z, 63, e, s, gg);
                    _(bWN, oZN);
                    _(tUN, bWN);
                    _(fMN, tUN);
                }
                fMN.wxXCkey = 1;
            }
            var f1N = _mz(z, 'v', ['bind:tap', 64, 'class', 1], [], e, s, gg);
            var c2N = _oz(z, 66, e, s, gg);
            _(f1N, c2N);
            _(fUM, f1N);
            cVM.wxXCkey = 1;
            _(oTM, fUM);
            _(r, oTM);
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
                g = '$gwx3_XC_15';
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
    $gwx3_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b8.wxml'] = [$gwx3_XC_15, './mainAsy/a/b8.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b8.wxml'] = $gwx3_XC_15('./mainAsy/a/b8.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/b8.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a__{background-color:#fff;border-radius:',
            [0, 16],
            ';color:#151516;padding:',
            [0, 48],
            ' ',
            [0, 32],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'a__ .',
            [1],
            't{font-size:',
            [0, 34],
            ';font-weight:700;line-height:1;padding-bottom:',
            [0, 8],
            ';text-align:center}\n.',
            [1],
            'a__ .',
            [1],
            'a_-{align-items:center;display:flex;font-size:',
            [0, 28],
            ';line-height:1;margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'a__ .',
            [1],
            'a_- .',
            [1],
            'am1{color:#9c9c9c;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'a__ .',
            [1],
            'a-a{background-color:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';margin-top:',
            [0, 20],
            ';padding:',
            [0, 6],
            ' ',
            [0, 24],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'a__ .',
            [1],
            'a-a wx-textarea{color:#58595b;font-size:',
            [0, 30],
            ';height:',
            [0, 168],
            ';line-height:',
            [0, 42],
            ';width:100%}\n.',
            [1],
            'a__ .',
            [1],
            'a-a .',
            [1],
            'a-b,.',
            [1],
            'a__ .',
            [1],
            'a-a .',
            [1],
            'a-c{color:#9c9c9c}\n.',
            [1],
            'a__ .',
            [1],
            'a-a .',
            [1],
            'y5{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';justify-content:flex-end;line-height:1;margin:',
            [0, 4],
            ' 0 0 auto}\n.',
            [1],
            'a__ .',
            [1],
            'a-a .',
            [1],
            'y5 .',
            [1],
            'a4t{color:#58595b}\n.',
            [1],
            'a__ .',
            [1],
            'a-d{align-items:center;color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 30],
            ';line-height:1;margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'a__ .',
            [1],
            'a-d .',
            [1],
            'ax3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6bd5.png.slim.png");background-size:contain;height:',
            [0, 26],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 26],
            '}\n.',
            [1],
            'a__ .',
            [1],
            'lf{background-color:var(--theme-color-green,#07c160);border-radius:',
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
            'vi{background-color:rgba(0,0,0,.03);display:flex;flex-wrap:wrap;padding-bottom:',
            [0, 24],
            ';padding-left:',
            [0, 24],
            '}\n.',
            [1],
            'vi .',
            [1],
            'a-e{height:',
            [0, 116],
            ';margin-right:',
            [0, 24],
            ';width:',
            [0, 116],
            '}\n.',
            [1],
            'vi .',
            [1],
            'a-e:nth-of-type(3n){margin-right:0}\n.',
            [1],
            'vi .',
            [1],
            'a-e:nth-of-type(n + 4){margin-top:',
            [0, 22],
            '}\n.',
            [1],
            'vi .',
            [1],
            'e9{position:relative}\n.',
            [1],
            'vi .',
            [1],
            'e9 .',
            [1],
            'vj{border-radius:',
            [0, 8],
            ';height:100%;width:100%}\n.',
            [1],
            'vi .',
            [1],
            'e9 .',
            [1],
            'bq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/1369.png.slim.png");height:',
            [0, 32],
            ';right:',
            [0, 0],
            ';top:',
            [0, 0],
            ';transform:translate(50%,-50%);width:',
            [0, 32],
            ';z-index:10}\n.',
            [1],
            'vi .',
            [1],
            'e9 .',
            [1],
            'bq,.',
            [1],
            'vi .',
            [1],
            'e9 .',
            [1],
            'ea{background-size:contain;position:absolute}\n.',
            [1],
            'vi .',
            [1],
            'e9 .',
            [1],
            'ea{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/8356.png.slim.png");height:',
            [0, 48],
            ';left:50%;top:50%;transform:translate(-50%,-50%);width:',
            [0, 48],
            '}\n.',
            [1],
            'vi .',
            [1],
            'a-f{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2ce9.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 116],
            ';width:',
            [0, 116],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./mainAsy/a/b8.wxss:1:436)',
        {
            path: './mainAsy/a/b8.wxss'
        }
    );
}
