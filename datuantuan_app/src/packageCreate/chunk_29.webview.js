$gwx10_XC_22 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_22 || [];
        function gz$gwx10_XC_22_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '添加标签']);
                Z([3, 'be5']);
                Z([3, 'sticky-area']);
                Z([a, [3, 'top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx']]);
                Z([3, 't7']);
                Z([3, 'background-color: rgba(0,0,0,0.03)']);
                Z([3, 'handleSearch']);
                Z([3, 'ar4']);
                Z([3, '搜索标签']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'afs h7']);
                Z([3, 'bk-']);
                Z([3, 'dl']);
                Z([3, '已加标签(']);
                Z([3, 'bla']);
                Z([a, [[6], [[7], [3, 'selectedList']], [3, 'length']]]);
                Z([a, [3, '/'], [[7], [3, 'ADD_LIMIT']], [3, ')']]);
                Z([3, 'ees']);
                Z([[7], [3, 'selectedList']]);
                Z([3, 'index']);
                Z([3, 'f9']);
                Z([a, [3, ' '], [[7], [3, 'item']], [3, ' ']]);
                Z([3, 'handleLabelRemove']);
                Z([3, 'aft']);
                Z([[7], [3, 'index']]);
                Z([3, 'afs c8o']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'baseLabelList']], [3, 'length']],
                    [
                        [2, '!'],
                        [[7], [3, 'searchValue']]
                    ]
                ]);
                Z([3, 'gb']);
                Z([3, 'blb']);
                Z(z[14]);
                Z([3, '推荐标签']);
                Z([[7], [3, 'baseLabelList']]);
                Z(z[21]);
                Z([3, 'handleLabelAdd']);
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
                Z(z[26]);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([a, z[23][1], [[6], [[7], [3, 'item']], [3, 'labelName']], z[23][1]]);
                Z([3, 'g2']);
                Z([[6], [[7], [3, 'userLabelList']], [3, 'length']]);
                Z(z[30]);
                Z(z[14]);
                Z([3, '自定义标签']);
                Z([
                    [2, '!'],
                    [[7], [3, '$isGroupAdmin']]
                ]);
                Z([3, 'toggleLabelManageAuth']);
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
                Z([3, 'loadLabelList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '']);
                Z([3, 'width: 100%']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, '$isGroupAdmin']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'searchValue']]
                    ]
                ]);
                Z([3, 'toggleCreateDialogShow']);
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
                Z(z[21]);
                Z(z[35]);
                Z([a, z[36][1], z[36][2]]);
                Z(z[26]);
                Z(z[38]);
                Z([a, z[23][1], z[39][2], z[23][1]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'LIST_TYPE']], [3, 'USER']]
                    ],
                    [[7], [3, 'editMode']]
                ]);
                Z([3, 'handleLabelDelete']);
                Z(z[25]);
                Z([[6], [[7], [3, 'item']], [3, 'labelName']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'userLabelList']], [3, 'length']]
                    ],
                    [[7], [3, 'searchValue']]
                ]);
                Z([3, 'a9p']);
                Z([3, '没有找到相关标签']);
                Z([3, '138']);
                Z([3, 'ha']);
                Z([3, 'saveLabel']);
                Z([3, 'a71']);
                Z([3, '保存']);
                Z([[7], [3, 'showCreateDialog']]);
                Z(z[56]);
                Z([3, 'inner']);
                Z([3, 'v2']);
                Z([3, 'cj']);
                Z(z[58]);
                Z([3, 'blf d27']);
                Z([3, 'handleLabelInput']);
                Z(z[85]);
                Z([3, 'mz']);
                Z([3, '110']);
                Z([3, '请输入标签名称']);
                Z([3, 'c']);
                Z([3, 'text']);
                Z([[7], [3, 'inputValue']]);
                Z([3, 'ka']);
                Z([a, [[6], [[7], [3, 'inputValue']], [3, 'length']], [3, '/10']]);
                Z([3, 'blg']);
                Z([3, 'handleLabelCreate']);
                Z([3, 'uo']);
                Z([3, '确定添加']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_22 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_22 = true;
        var x = ['./packageCreate/pages/addLabel/addLabel.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_22_1();
            var oPDD = _n('r');
            _rz(z, oPDD, 'style', 0, e, s, gg);
            var oRDD = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oPDD, oRDD);
            var lSDD = _n('v');
            _rz(z, lSDD, 'class', 2, e, s, gg);
            var aTDD = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
            var tUDD = _n('v');
            _rz(z, tUDD, 'class', 5, e, s, gg);
            var eVDD = _mz(z, 'cq', ['backStyle', 6, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
            _(tUDD, eVDD);
            _(aTDD, tUDD);
            var bWDD = _n('v');
            _rz(z, bWDD, 'class', 12, e, s, gg);
            var oXDD = _n('v');
            _rz(z, oXDD, 'class', 13, e, s, gg);
            var xYDD = _n('v');
            _rz(z, xYDD, 'class', 14, e, s, gg);
            var oZDD = _oz(z, 15, e, s, gg);
            _(xYDD, oZDD);
            var f1DD = _n('text');
            _rz(z, f1DD, 'class', 16, e, s, gg);
            var c2DD = _oz(z, 17, e, s, gg);
            _(f1DD, c2DD);
            _(xYDD, f1DD);
            var h3DD = _oz(z, 18, e, s, gg);
            _(xYDD, h3DD);
            _(oXDD, xYDD);
            _(bWDD, oXDD);
            var o4DD = _n('v');
            _rz(z, o4DD, 'class', 19, e, s, gg);
            var c5DD = _v();
            _(o4DD, c5DD);
            var o6DD = function (a8DD, l7DD, t9DD, gg) {
                var bAED = _n('v');
                _rz(z, bAED, 'class', 22, a8DD, l7DD, gg);
                var oBED = _oz(z, 23, a8DD, l7DD, gg);
                _(bAED, oBED);
                var xCED = _mz(z, 'v', ['catchtap', 24, 'class', 1, 'data-index', 2], [], a8DD, l7DD, gg);
                _(bAED, xCED);
                _(t9DD, bAED);
                return t9DD;
            };
            c5DD.wxXCkey = 2;
            _2z(z, 20, o6DD, e, s, gg, c5DD, 'item', 'index', 'index');
            _(bWDD, o4DD);
            _(aTDD, bWDD);
            _(lSDD, aTDD);
            var oDED = _n('v');
            _rz(z, oDED, 'class', 27, e, s, gg);
            var fEED = _v();
            _(oDED, fEED);
            if (_oz(z, 28, e, s, gg)) {
                fEED.wxVkey = 1;
                var cFED = _n('v');
                _rz(z, cFED, 'class', 29, e, s, gg);
                var hGED = _n('v');
                _rz(z, hGED, 'class', 30, e, s, gg);
                var oHED = _n('v');
                _rz(z, oHED, 'class', 31, e, s, gg);
                var cIED = _oz(z, 32, e, s, gg);
                _(oHED, cIED);
                _(hGED, oHED);
                _(cFED, hGED);
                var oJED = _v();
                _(cFED, oJED);
                var lKED = function (tMED, aLED, eNED, gg) {
                    var oPED = _mz(z, 'v', ['bindtap', 35, 'class', 1, 'data-index', 2, 'data-type', 3], [], tMED, aLED, gg);
                    var xQED = _oz(z, 39, tMED, aLED, gg);
                    _(oPED, xQED);
                    _(eNED, oPED);
                    return eNED;
                };
                oJED.wxXCkey = 2;
                _2z(z, 33, lKED, e, s, gg, oJED, 'item', 'index', 'index');
                _(fEED, cFED);
            }
            var oRED = _n('v');
            _rz(z, oRED, 'class', 40, e, s, gg);
            var fSED = _v();
            _(oRED, fSED);
            if (_oz(z, 41, e, s, gg)) {
                fSED.wxVkey = 1;
                var hUED = _n('v');
                _rz(z, hUED, 'class', 42, e, s, gg);
                var cWED = _n('v');
                _rz(z, cWED, 'class', 43, e, s, gg);
                var oXED = _oz(z, 44, e, s, gg);
                _(cWED, oXED);
                _(hUED, cWED);
                var oVED = _v();
                _(hUED, oVED);
                if (_oz(z, 45, e, s, gg)) {
                    oVED.wxVkey = 1;
                    var lYED = _mz(z, 'v', ['bindtap', 46, 'class', 1], [], e, s, gg);
                    var aZED = _oz(z, 48, e, s, gg);
                    _(lYED, aZED);
                    _(oVED, lYED);
                }
                oVED.wxXCkey = 1;
                _(fSED, hUED);
            }
            var t1ED = _mz(z, 's', ['bind:loadMore', 49, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'style', 5], [], e, s, gg);
            var e2ED = _v();
            _(t1ED, e2ED);
            if (_oz(z, 55, e, s, gg)) {
                e2ED.wxVkey = 1;
                var b3ED = _mz(z, 'v', ['bindtap', 56, 'class', 1], [], e, s, gg);
                var o4ED = _oz(z, 58, e, s, gg);
                _(b3ED, o4ED);
                _(e2ED, b3ED);
            }
            var x5ED = _v();
            _(t1ED, x5ED);
            var o6ED = function (c8ED, f7ED, h9ED, gg) {
                var cAFD = _mz(z, 'v', ['bindtap', 61, 'class', 1, 'data-index', 2, 'data-type', 3], [], c8ED, f7ED, gg);
                var lCFD = _oz(z, 65, c8ED, f7ED, gg);
                _(cAFD, lCFD);
                var oBFD = _v();
                _(cAFD, oBFD);
                if (_oz(z, 66, c8ED, f7ED, gg)) {
                    oBFD.wxVkey = 1;
                    var aDFD = _mz(z, 'v', ['catchtap', 67, 'class', 1, 'data-label-name', 2], [], c8ED, f7ED, gg);
                    _(oBFD, aDFD);
                }
                oBFD.wxXCkey = 1;
                _(h9ED, cAFD);
                return h9ED;
            };
            x5ED.wxXCkey = 2;
            _2z(z, 59, o6ED, e, s, gg, x5ED, 'item', 'index', 'index');
            e2ED.wxXCkey = 1;
            _(oRED, t1ED);
            var cTED = _v();
            _(oRED, cTED);
            if (_oz(z, 70, e, s, gg)) {
                cTED.wxVkey = 1;
                var tEFD = _n('v');
                _rz(z, tEFD, 'class', 71, e, s, gg);
                var eFFD = _oz(z, 72, e, s, gg);
                _(tEFD, eFFD);
                _(cTED, tEFD);
            }
            fSED.wxXCkey = 1;
            cTED.wxXCkey = 1;
            _(oDED, oRED);
            fEED.wxXCkey = 1;
            _(lSDD, oDED);
            _(oPDD, lSDD);
            var bGFD = _n('t');
            _rz(z, bGFD, 'deltaHeight', 73, e, s, gg);
            _(oPDD, bGFD);
            var oHFD = _n('v');
            _rz(z, oHFD, 'class', 74, e, s, gg);
            var xIFD = _mz(z, 'v', ['bindtap', 75, 'class', 1], [], e, s, gg);
            var oJFD = _oz(z, 77, e, s, gg);
            _(xIFD, oJFD);
            _(oHFD, xIFD);
            var fKFD = _n('t');
            _(oHFD, fKFD);
            _(oPDD, oHFD);
            var cQDD = _v();
            _(oPDD, cQDD);
            if (_oz(z, 78, e, s, gg)) {
                cQDD.wxVkey = 1;
                var cLFD = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 79, 'closeType', 1], [], e, s, gg);
                var hMFD = _n('v');
                _rz(z, hMFD, 'class', 81, e, s, gg);
                var oNFD = _n('v');
                _rz(z, oNFD, 'class', 82, e, s, gg);
                var cOFD = _oz(z, 83, e, s, gg);
                _(oNFD, cOFD);
                _(hMFD, oNFD);
                var oPFD = _n('v');
                _rz(z, oPFD, 'class', 84, e, s, gg);
                var lQFD = _mz(
                    z,
                    'input',
                    ['focus', -1, 'bindblur', 85, 'bindinput', 1, 'class', 2, 'cursorSpacing', 3, 'placeholder', 4, 'placeholderClass', 5, 'type', 6, 'value', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(oPFD, lQFD);
                var aRFD = _n('v');
                _rz(z, aRFD, 'class', 93, e, s, gg);
                var tSFD = _oz(z, 94, e, s, gg);
                _(aRFD, tSFD);
                _(oPFD, aRFD);
                _(hMFD, oPFD);
                var eTFD = _n('v');
                _rz(z, eTFD, 'class', 95, e, s, gg);
                var bUFD = _mz(z, 'v', ['bindtap', 96, 'class', 1], [], e, s, gg);
                var oVFD = _oz(z, 98, e, s, gg);
                _(bUFD, oVFD);
                _(eTFD, bUFD);
                _(hMFD, eTFD);
                _(cLFD, hMFD);
                _(cQDD, cLFD);
            }
            cQDD.wxXCkey = 1;
            cQDD.wxXCkey = 3;
            _(r, oPDD);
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
                g = '$gwx10_XC_22';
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
    $gwx10_XC_22();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addLabel/addLabel.wxml'] = [$gwx10_XC_22, './packageCreate/pages/addLabel/addLabel.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addLabel/addLabel.wxml'] = $gwx10_XC_22('./packageCreate/pages/addLabel/addLabel.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/addLabel/addLabel.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'sticky-area,body{background-color:#fff}\n.',
            [1],
            'sticky-area{position:-webkit-sticky;position:sticky;z-index:1}\n.',
            [1],
            't7{padding:',
            [0, 16],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            't7 .',
            [1],
            'ar4{margin:0}\n.',
            [1],
            'afs{border-top:1px solid rgba(0,0,0,.05);padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'afs.',
            [1],
            'h7{padding:',
            [0, 32],
            '}\n.',
            [1],
            'afs .',
            [1],
            'bk-{color:#151516;font-size:',
            [0, 32],
            ';line-height:1}\n.',
            [1],
            'afs .',
            [1],
            'bk- .',
            [1],
            'bla{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'afs .',
            [1],
            'blb{color:#151516;font-size:',
            [0, 30],
            '}\n.',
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
            'afs .',
            [1],
            'f9.',
            [1],
            'blc{background:rgba(0,0,0,.03);color:#58595b}\n.',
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
            'afs .',
            [1],
            'f9.',
            [1],
            'bld{margin-top:0}\n.',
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
            'afs .',
            [1],
            'gb{border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 32],
            ' 0}\n.',
            [1],
            'afs .',
            [1],
            'g2{padding:',
            [0, 32],
            ' 0 ',
            [0, 50],
            '}\n.',
            [1],
            'afs .',
            [1],
            'blb{color:#9c9c9c;display:flex;font-size:',
            [0, 28],
            ';justify-content:space-between;justify-items:center;line-height:1}\n.',
            [1],
            'afs .',
            [1],
            'blb .',
            [1],
            'bkq{color:var(--theme-color-green,#07c160);text-align:right;width:',
            [0, 144],
            '}\n.',
            [1],
            'ha{background-color:#fff;bottom:0;box-shadow:0 -1px 0 0 rgba(0,0,0,.03);left:0;padding:',
            [0, 24],
            ';position:fixed;right:0;z-index:1}\n.',
            [1],
            'ha .',
            [1],
            'a71{background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            '}\n.',
            [1],
            'a9p,.',
            [1],
            'ha .',
            [1],
            'a71{text-align:center}\n.',
            [1],
            'a9p{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:1;padding:',
            [0, 66],
            ' 0}\n.',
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
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/addLabel/addLabel.wxss:1:14)',
        {
            path: './packageCreate/pages/addLabel/addLabel.wxss'
        }
    );
}
