$gwx4_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_4 || [];
        function gz$gwx4_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hide']);
                Z([[7], [3, 'show']]);
                Z([3, 'bk6']);
                Z([3, 'body']);
                Z(z[0]);
                Z([3, 'fp']);
                Z([3, 't']);
                Z([3, '添加标签']);
                Z([3, 'afs h7']);
                Z([3, 'bk-']);
                Z([3, 'dl']);
                Z([3, '已选标签(']);
                Z([3, 'bla']);
                Z([a, [[6], [[7], [3, 'currentList']], [3, 'length']]]);
                Z([a, [3, '/'], [[7], [3, 'ADD_LIMIT']], [3, ')']]);
                Z([3, 'ees']);
                Z([[7], [3, 'currentList']]);
                Z([3, 'index']);
                Z([3, 'f9']);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'labelName']], [3, ' ']]);
                Z([3, 'onRemoveLabel']);
                Z([3, 'aft']);
                Z([[7], [3, 'index']]);
                Z([3, 'afs c8o']);
                Z([3, 'ble']);
                Z([[6], [[7], [3, 'baseLabelList']], [3, 'length']]);
                Z([3, 'gb']);
                Z([3, 'blb']);
                Z(z[10]);
                Z([3, '推荐标签']);
                Z([[7], [3, 'baseLabelList']]);
                Z(z[17]);
                Z([3, 'onAddLabel']);
                Z([
                    a,
                    [3, 'f9 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'using']],
                        [1, ''],
                        [1, 'blc']
                    ]
                ]);
                Z(z[22]);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([a, z[19][1], z[19][2], z[19][1]]);
                Z([3, 'g2']);
                Z([[6], [[7], [3, 'userLabelList']], [3, 'length']]);
                Z(z[27]);
                Z(z[10]);
                Z([3, '自定义标签']);
                Z([
                    [2, '!'],
                    [[7], [3, 'readOnly']]
                ]);
                Z([3, 'toggleEditMode']);
                Z([3, 'bkq']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'editMode']],
                        [1, '完成'],
                        [1, '管理']
                    ]
                ]);
                Z(z[42]);
                Z([3, 'showCreateDialog']);
                Z([
                    a,
                    [3, 'f9 dr '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'userLabelList']], [3, 'length']],
                        [1, ''],
                        [1, 'bld']
                    ]
                ]);
                Z([3, '添加新标签']);
                Z([[7], [3, 'userLabelList']]);
                Z(z[17]);
                Z(z[32]);
                Z([a, z[33][1], z[33][2]]);
                Z(z[22]);
                Z([a, z[19][1], z[19][2], z[19][1]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'LIST_TYPE']], [3, 'USER']]
                    ],
                    [[7], [3, 'editMode']]
                ]);
                Z([3, 'onDelLabel']);
                Z(z[21]);
                Z([[6], [[7], [3, 'item']], [3, 'labelName']]);
                Z([3, 'lf']);
                Z([3, 'submitLabel']);
                Z([3, 'btn']);
                Z([3, '保存']);
                Z([[7], [3, 'isShowCreateDialog']]);
                Z([3, 'hideCreateDialog']);
                Z([3, 'inner']);
                Z([3, 'v2 create-label-dialog-container']);
                Z([3, 'cj']);
                Z(z[49]);
                Z([3, 'blf d27']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'L']);
                Z([3, 'mz']);
                Z([3, '130']);
                Z([[7], [3, 'textLength']]);
                Z([3, 'content']);
                Z([3, '请输入标签名称']);
                Z([3, 'c']);
                Z([3, 'text']);
                Z([[7], [3, 'content']]);
                Z([3, 'ka']);
                Z([a, [[6], [[7], [3, 'content']], [3, 'length']], z[14][1], [[7], [3, 'textLength']]]);
                Z([3, 'blg']);
                Z([3, 'submit']);
                Z([3, 'uo']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_4 = true;
        var x = ['./activityAsy/a/b/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_4_1();
            var fAE = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1], [], e, s, gg);
            var cBE = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var hCE = _mz(z, 'v', ['bindtap', 4, 'class', 1], [], e, s, gg);
            _(cBE, hCE);
            var oDE = _n('v');
            _rz(z, oDE, 'class', 6, e, s, gg);
            var cEE = _oz(z, 7, e, s, gg);
            _(oDE, cEE);
            _(cBE, oDE);
            var oFE = _n('v');
            _rz(z, oFE, 'class', 8, e, s, gg);
            var lGE = _n('v');
            _rz(z, lGE, 'class', 9, e, s, gg);
            var aHE = _n('v');
            _rz(z, aHE, 'class', 10, e, s, gg);
            var tIE = _oz(z, 11, e, s, gg);
            _(aHE, tIE);
            var eJE = _n('text');
            _rz(z, eJE, 'class', 12, e, s, gg);
            var bKE = _oz(z, 13, e, s, gg);
            _(eJE, bKE);
            _(aHE, eJE);
            var oLE = _oz(z, 14, e, s, gg);
            _(aHE, oLE);
            _(lGE, aHE);
            _(oFE, lGE);
            var xME = _n('v');
            _rz(z, xME, 'class', 15, e, s, gg);
            var oNE = _v();
            _(xME, oNE);
            var fOE = function (hQE, cPE, oRE, gg) {
                var oTE = _n('v');
                _rz(z, oTE, 'class', 18, hQE, cPE, gg);
                var lUE = _oz(z, 19, hQE, cPE, gg);
                _(oTE, lUE);
                var aVE = _mz(z, 'v', ['catchtap', 20, 'class', 1, 'data-index', 2], [], hQE, cPE, gg);
                _(oTE, aVE);
                _(oRE, oTE);
                return oRE;
            };
            oNE.wxXCkey = 2;
            _2z(z, 16, fOE, e, s, gg, oNE, 'item', 'index', 'index');
            _(oFE, xME);
            _(cBE, oFE);
            var tWE = _n('v');
            _rz(z, tWE, 'class', 23, e, s, gg);
            var eXE = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 24], [], e, s, gg);
            var bYE = _v();
            _(eXE, bYE);
            if (_oz(z, 25, e, s, gg)) {
                bYE.wxVkey = 1;
                var oZE = _n('v');
                _rz(z, oZE, 'class', 26, e, s, gg);
                var x1E = _n('v');
                _rz(z, x1E, 'class', 27, e, s, gg);
                var o2E = _n('v');
                _rz(z, o2E, 'class', 28, e, s, gg);
                var f3E = _oz(z, 29, e, s, gg);
                _(o2E, f3E);
                _(x1E, o2E);
                _(oZE, x1E);
                var c4E = _v();
                _(oZE, c4E);
                var h5E = function (c7E, o6E, o8E, gg) {
                    var a0E = _mz(z, 'v', ['bindtap', 32, 'class', 1, 'data-index', 2, 'data-type', 3], [], c7E, o6E, gg);
                    var tAF = _oz(z, 36, c7E, o6E, gg);
                    _(a0E, tAF);
                    _(o8E, a0E);
                    return o8E;
                };
                c4E.wxXCkey = 2;
                _2z(z, 30, h5E, e, s, gg, c4E, 'item', 'index', 'index');
                _(bYE, oZE);
            }
            var eBF = _n('v');
            _rz(z, eBF, 'class', 37, e, s, gg);
            var bCF = _v();
            _(eBF, bCF);
            if (_oz(z, 38, e, s, gg)) {
                bCF.wxVkey = 1;
                var xEF = _n('v');
                _rz(z, xEF, 'class', 39, e, s, gg);
                var fGF = _n('v');
                _rz(z, fGF, 'class', 40, e, s, gg);
                var cHF = _oz(z, 41, e, s, gg);
                _(fGF, cHF);
                _(xEF, fGF);
                var oFF = _v();
                _(xEF, oFF);
                if (_oz(z, 42, e, s, gg)) {
                    oFF.wxVkey = 1;
                    var hIF = _mz(z, 'v', ['bindtap', 43, 'class', 1], [], e, s, gg);
                    var oJF = _oz(z, 45, e, s, gg);
                    _(hIF, oJF);
                    _(oFF, hIF);
                }
                oFF.wxXCkey = 1;
                _(bCF, xEF);
            }
            var oDF = _v();
            _(eBF, oDF);
            if (_oz(z, 46, e, s, gg)) {
                oDF.wxVkey = 1;
                var cKF = _mz(z, 'v', ['bindtap', 47, 'class', 1], [], e, s, gg);
                var oLF = _oz(z, 49, e, s, gg);
                _(cKF, oLF);
                _(oDF, cKF);
            }
            var lMF = _v();
            _(eBF, lMF);
            var aNF = function (ePF, tOF, bQF, gg) {
                var xSF = _mz(z, 'v', ['bindtap', 52, 'class', 1, 'data-index', 2], [], ePF, tOF, gg);
                var fUF = _oz(z, 55, ePF, tOF, gg);
                _(xSF, fUF);
                var oTF = _v();
                _(xSF, oTF);
                if (_oz(z, 56, ePF, tOF, gg)) {
                    oTF.wxVkey = 1;
                    var cVF = _mz(z, 'v', ['catchtap', 57, 'class', 1, 'data-label-name', 2], [], ePF, tOF, gg);
                    _(oTF, cVF);
                }
                oTF.wxXCkey = 1;
                _(bQF, xSF);
                return bQF;
            };
            lMF.wxXCkey = 2;
            _2z(z, 50, aNF, e, s, gg, lMF, 'item', 'index', 'index');
            bCF.wxXCkey = 1;
            oDF.wxXCkey = 1;
            _(eXE, eBF);
            bYE.wxXCkey = 1;
            _(tWE, eXE);
            _(cBE, tWE);
            var hWF = _n('v');
            _rz(z, hWF, 'class', 60, e, s, gg);
            var oXF = _mz(z, 'v', ['bindtap', 61, 'class', 1], [], e, s, gg);
            var cYF = _oz(z, 63, e, s, gg);
            _(oXF, cYF);
            _(hWF, oXF);
            _(cBE, hWF);
            var oZF = _n('t');
            _(cBE, oZF);
            _(fAE, cBE);
            _(r, fAE);
            var o0D = _v();
            _(r, o0D);
            if (_oz(z, 64, e, s, gg)) {
                o0D.wxVkey = 1;
                var l1F = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 65, 'closeType', 1], [], e, s, gg);
                var a2F = _n('v');
                _rz(z, a2F, 'class', 67, e, s, gg);
                var t3F = _n('v');
                _rz(z, t3F, 'class', 68, e, s, gg);
                var e4F = _oz(z, 69, e, s, gg);
                _(t3F, e4F);
                _(a2F, t3F);
                var b5F = _n('v');
                _rz(z, b5F, 'class', 70, e, s, gg);
                var o6F = _mz(
                    z,
                    'input',
                    [
                        'data-force-render',
                        -1,
                        'focus',
                        -1,
                        'bindblur',
                        71,
                        'bindinput',
                        1,
                        'class',
                        2,
                        'cursorSpacing',
                        3,
                        'data-maxlength',
                        4,
                        'data-path',
                        5,
                        'placeholder',
                        6,
                        'placeholderClass',
                        7,
                        'type',
                        8,
                        'value',
                        9
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(b5F, o6F);
                var x7F = _n('v');
                _rz(z, x7F, 'class', 81, e, s, gg);
                var o8F = _oz(z, 82, e, s, gg);
                _(x7F, o8F);
                _(b5F, x7F);
                _(a2F, b5F);
                var f9F = _n('v');
                _rz(z, f9F, 'class', 83, e, s, gg);
                var c0F = _mz(z, 'v', ['bindtap', 84, 'class', 1], [], e, s, gg);
                var hAG = _oz(z, 86, e, s, gg);
                _(c0F, hAG);
                _(f9F, c0F);
                _(a2F, f9F);
                _(l1F, a2F);
                _(o0D, l1F);
            }
            o0D.wxXCkey = 1;
            o0D.wxXCkey = 3;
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
                g = '$gwx4_XC_4';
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
    $gwx4_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/b/a.wxml'] = [$gwx4_XC_4, './activityAsy/a/b/a.wxml'];
} else {
    __wxAppCode__['activityAsy/a/b/a.wxml'] = $gwx4_XC_4('./activityAsy/a/b/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/b/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bk6{background-color:#fff;position:relative}\n.',
            [1],
            'bk6 .',
            [1],
            'fp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 108],
            ';position:absolute;right:',
            [0, 16],
            ';top:0;width:',
            [0, 48],
            '}\n.',
            [1],
            'bk6 .',
            [1],
            't{color:#151516;display:inline-block;font-size:',
            [0, 36],
            ';font-weight:700;height:',
            [0, 108],
            ';line-height:',
            [0, 108],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'bk6 .',
            [1],
            'afs{border-top:1px solid rgba(0,0,0,.05)}\n.',
            [1],
            'bk6 .',
            [1],
            'afs.',
            [1],
            'h7{padding:',
            [0, 32],
            '}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'bk-{color:#151516;font-size:',
            [0, 32],
            ';line-height:1}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'bk- .',
            [1],
            'bla{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'blb{color:#151516;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'f9{background-color:rgba(7,193,96,.12);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:inline-block;font-size:',
            [0, 24],
            ';height:',
            [0, 56],
            ';line-height:',
            [0, 56],
            ';margin:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0 0;padding:0 ',
            [0, 24],
            ';position:relative;text-align:center;width:auto}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'f9.',
            [1],
            'blc{background-color:rgba(0,0,0,.03);color:#58595b}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'f9.',
            [1],
            'dr{background-color:initial;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9d45.png.slim.png");background-position:',
            [0, 12],
            ';background-repeat:no-repeat;background-size:',
            [0, 22],
            ' ',
            [0, 22],
            ';border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);padding:0 ',
            [0, 12],
            ' 0 ',
            [0, 42],
            '}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'f9.',
            [1],
            'bld{margin-top:0}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'f9 .',
            [1],
            'aft{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/07f3.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 32],
            ';height:',
            [0, 64],
            ';position:absolute;right:0;top:0;transform:translate(50%,-50%);width:',
            [0, 64],
            '}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'gb{border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 32],
            ' 0}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'g2{padding:',
            [0, 32],
            ' 0 ',
            [0, 50],
            '}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'blb{color:#9c9c9c;display:flex;font-size:',
            [0, 28],
            ';justify-content:space-between;justify-items:center;line-height:1}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'blb .',
            [1],
            'bkq{color:var(--theme-color-green,#07c160);text-align:right;width:',
            [0, 144],
            '}\n.',
            [1],
            'bk6 .',
            [1],
            'afs .',
            [1],
            'ble{height:',
            [0, 602],
            ';overflow:scroll;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'bk6 .',
            [1],
            'lf{border-top:1px solid rgba(0,0,0,.05);padding-bottom:',
            [0, 24],
            ';padding-top:',
            [0, 24],
            '}\n.',
            [1],
            'bk6 .',
            [1],
            'lf .',
            [1],
            'btn{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin:auto;text-align:center;width:',
            [0, 702],
            '}\n.',
            [1],
            'v2{padding:',
            [0, 48],
            ' 0}\n.',
            [1],
            'v2 .',
            [1],
            'cj{color:#151516;font-size:',
            [0, 34],
            ';text-align:center}\n.',
            [1],
            'v2 .',
            [1],
            'blf{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';display:flex;height:',
            [0, 90],
            ';justify-content:space-between;margin:',
            [0, 48],
            ' auto 0;padding:0 ',
            [0, 24],
            ';width:',
            [0, 516],
            '}\n.',
            [1],
            'v2 .',
            [1],
            'blf .',
            [1],
            'mz{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 90],
            ';width:',
            [0, 400],
            '}\n.',
            [1],
            'v2 .',
            [1],
            'blf .',
            [1],
            'c{color:#9c9c9c;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'v2 .',
            [1],
            'blf .',
            [1],
            'ka{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 90],
            '}\n.',
            [1],
            'v2 .',
            [1],
            'blg{margin:',
            [0, 48],
            ' auto 0}\n.',
            [1],
            'v2 .',
            [1],
            'blg .',
            [1],
            'uo{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin:auto;text-align:center;width:',
            [0, 516],
            '}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/b/a.wxss'
        }
    );
}
