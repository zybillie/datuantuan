$gwx19_XC_9 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_9 || [];
        function gz$gwx19_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_9_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_9_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_9_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'eks']);
                Z([
                    [2, '!'],
                    [[7], [3, 'noHeader']]
                ]);
                Z([3, 'ekt']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'feedsItem']], [3, 'avatar']]);
                Z([3, 'g4']);
                Z([a, [3, ' '], [[6], [[7], [3, 'feedsItem']], [3, 'nickName']], [3, ' ']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'dx']);
                Z([3, 'isAnonymous']);
                Z([[7], [3, 'isAnonymous']]);
                Z([3, 'lj']);
                Z([3, '匿名评价']);
                Z([3, 'dd']);
                Z([3, 'handleActivityClick']);
                Z([3, 'dzy']);
                Z([3, 'left']);
                Z([[6], [[6], [[6], [[6], [[7], [3, 'feedsItem']], [3, 'activity']], [3, 'goodsPicList']], [1, 0]], [3, 'picUrl']]);
                Z([3, 'right']);
                Z([3, 'ek']);
                Z([a, z[6][1], [[6], [[6], [[7], [3, 'feedsItem']], [3, 'activity']], [3, 'activityTitle']], z[6][1]]);
                Z([3, 'em']);
                Z([a, [3, ' 跟团'], [[6], [[6], [[7], [3, 'feedsItem']], [3, 'activity']], [3, 'participateCount']], [3, '人 ']]);
                Z([3, '_w']);
                Z([a, [3, ' 帮卖金额¥'], [[6], [[6], [[7], [3, 'feedsItem']], [3, 'activity']], [3, 'actualIncome']], z[6][1]]);
                Z([3, 'g5']);
                Z([a, [3, ' ¥'], [[6], [[6], [[7], [3, 'feedsItem']], [3, 'activity']], [3, 'fmtPrice']], z[6][1]]);
                Z([3, 'eku']);
                Z([3, 'ekw']);
                Z([3, 'ekv']);
                Z([3, '服务评价']);
                Z([3, 'handleTapTotalStar']);
                Z([3, 'total']);
                Z([[6], [[7], [3, 'levelMap']], [3, 'total']]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'levelMap']], [3, 'total']],
                    [1, 0]
                ]);
                Z([3, 'br1']);
                Z([3, 'handleAddImage']);
                Z([3, 'handleDeleteImage']);
                Z([3, 'handleFocus']);
                Z([3, 'handleImageChange']);
                Z([3, 'handleDetailLevelChange']);
                Z([3, 'handleTextChange']);
                Z([[7], [3, 'imageList']]);
                Z([[7], [3, 'inputText']]);
                Z([[7], [3, 'levelMap']]);
                Z([[7], [3, 'trackingData']]);
                Z([1, false]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_9_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_9 = true;
        var x = ['./packageHelpSell/c/c/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_9_1();
            var tGU = _n('v');
            _rz(z, tGU, 'class', 0, e, s, gg);
            var eHU = _v();
            _(tGU, eHU);
            if (_oz(z, 1, e, s, gg)) {
                eHU.wxVkey = 1;
                var bIU = _n('v');
                _rz(z, bIU, 'class', 2, e, s, gg);
                var oJU = _mz(z, 'j', ['externalClass', 3, 'src', 1], [], e, s, gg);
                _(bIU, oJU);
                var xKU = _n('v');
                _rz(z, xKU, 'class', 5, e, s, gg);
                var oLU = _oz(z, 6, e, s, gg);
                _(xKU, oLU);
                _(bIU, xKU);
                var fMU = _mz(z, 'v', ['bind:tap', 7, 'class', 1, 'data-path', 2], [], e, s, gg);
                var cNU = _n('m');
                _rz(z, cNU, 'select', 10, e, s, gg);
                _(fMU, cNU);
                var hOU = _n('v');
                _rz(z, hOU, 'class', 11, e, s, gg);
                var oPU = _oz(z, 12, e, s, gg);
                _(hOU, oPU);
                _(fMU, hOU);
                _(bIU, fMU);
                _(eHU, bIU);
            }
            var cQU = _n('v');
            _rz(z, cQU, 'class', 13, e, s, gg);
            var lSU = _mz(z, 'v', ['bindtap', 14, 'class', 1], [], e, s, gg);
            var aTU = _mz(z, 'j', ['externalClass', 16, 'src', 1], [], e, s, gg);
            _(lSU, aTU);
            var tUU = _n('v');
            _rz(z, tUU, 'class', 18, e, s, gg);
            var eVU = _n('v');
            _rz(z, eVU, 'class', 19, e, s, gg);
            var bWU = _oz(z, 20, e, s, gg);
            _(eVU, bWU);
            _(tUU, eVU);
            var oXU = _n('v');
            _rz(z, oXU, 'class', 21, e, s, gg);
            var xYU = _oz(z, 22, e, s, gg);
            _(oXU, xYU);
            var oZU = _n('v');
            _rz(z, oZU, 'class', 23, e, s, gg);
            _(oXU, oZU);
            var f1U = _oz(z, 24, e, s, gg);
            _(oXU, f1U);
            _(tUU, oXU);
            var c2U = _n('v');
            _rz(z, c2U, 'class', 25, e, s, gg);
            var h3U = _oz(z, 26, e, s, gg);
            _(c2U, h3U);
            _(tUU, c2U);
            _(lSU, tUU);
            _(cQU, lSU);
            var o4U = _n('v');
            _rz(z, o4U, 'class', 27, e, s, gg);
            var c5U = _n('v');
            _rz(z, c5U, 'class', 28, e, s, gg);
            var o6U = _n('v');
            _rz(z, o6U, 'class', 29, e, s, gg);
            var l7U = _oz(z, 30, e, s, gg);
            _(o6U, l7U);
            _(c5U, o6U);
            var a8U = _mz(z, 'ef', ['bind:onValueChange', 31, 'data-key', 1, 'value', 2], [], e, s, gg);
            _(c5U, a8U);
            _(o4U, c5U);
            _(cQU, o4U);
            var oRU = _v();
            _(cQU, oRU);
            if (_oz(z, 34, e, s, gg)) {
                oRU.wxVkey = 1;
                var t9U = _n('v');
                _rz(z, t9U, 'class', 35, e, s, gg);
                var e0U = _mz(
                    z,
                    'ns',
                    [
                        'fromCard',
                        -1,
                        'bind:onAddImage',
                        36,
                        'bind:onDeleteImage',
                        1,
                        'bind:onFocusContent',
                        2,
                        'bind:onImageChange',
                        3,
                        'bind:onLevelChange',
                        4,
                        'bind:onTextChange',
                        5,
                        'imageList',
                        6,
                        'inputText',
                        7,
                        'levelMap',
                        8,
                        'trackingData',
                        9,
                        'useListStyle',
                        10
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(t9U, e0U);
                _(oRU, t9U);
            }
            oRU.wxXCkey = 1;
            oRU.wxXCkey = 3;
            _(tGU, cQU);
            eHU.wxXCkey = 1;
            eHU.wxXCkey = 3;
            _(r, tGU);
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
                g = '$gwx19_XC_9';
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
    $gwx19_XC_9();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/c/a.wxml'] = [$gwx19_XC_9, './packageHelpSell/c/c/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/c/a.wxml'] = $gwx19_XC_9('./packageHelpSell/c/c/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/c/c/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'eks{background-color:#fff;border-radius:',
            [0, 16],
            ';margin:',
            [0, 24],
            ' auto;width:',
            [0, 702],
            '}\n.',
            [1],
            'eks .',
            [1],
            'ekt{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 32],
            ';font-weight:700;padding:',
            [0, 24],
            '}\n.',
            [1],
            'eks .',
            [1],
            'ekt .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';flex-shrink:0;height:',
            [0, 64],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 64],
            '}\n.',
            [1],
            'eks .',
            [1],
            'ekt .',
            [1],
            'g4{flex-grow:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'eks .',
            [1],
            'ekt .',
            [1],
            'dx{align-items:center;display:flex;flex-shrink:0;font-size:',
            [0, 26],
            ';font-weight:400;margin-left:',
            [0, 32],
            '}\n.',
            [1],
            'eks .',
            [1],
            'ekt .',
            [1],
            'dx .',
            [1],
            'lj{margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'eks .',
            [1],
            'dd .',
            [1],
            'dzy{border-bottom:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 24],
            '}\n.',
            [1],
            'eks .',
            [1],
            'dd .',
            [1],
            'dzy .',
            [1],
            'left{border-radius:',
            [0, 8],
            ';height:',
            [0, 160],
            ';width:',
            [0, 160],
            '}\n.',
            [1],
            'eks .',
            [1],
            'dd .',
            [1],
            'dzy .',
            [1],
            'right{align-items:flex-start;display:flex;flex-direction:column;justify-content:space-between;margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'eks .',
            [1],
            'dd .',
            [1],
            'dzy .',
            [1],
            'right .',
            [1],
            'ek{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#151516;display:-webkit-box;font-size:',
            [0, 28],
            ';line-height:',
            [0, 38],
            ';overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.',
            [1],
            'eks .',
            [1],
            'dd .',
            [1],
            'dzy .',
            [1],
            'right .',
            [1],
            'em{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'eks .',
            [1],
            'dd .',
            [1],
            'dzy .',
            [1],
            'right .',
            [1],
            'em .',
            [1],
            '_w{background-color:rgba(0,0,0,.08);height:',
            [0, 16],
            ';margin:0 ',
            [0, 16],
            ';width:1px}\n.',
            [1],
            'eks .',
            [1],
            'dd .',
            [1],
            'dzy .',
            [1],
            'right .',
            [1],
            'g5{color:#151516;font-size:',
            [0, 28],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'eks .',
            [1],
            'dd .',
            [1],
            'eku{padding:',
            [0, 32],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'eks .',
            [1],
            'dd .',
            [1],
            'eku .',
            [1],
            'ekv{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700;line-height:',
            [0, 36],
            ';margin-right:',
            [0, 32],
            '}\n.',
            [1],
            'eks .',
            [1],
            'dd .',
            [1],
            'eku .',
            [1],
            'ekw{align-items:center;display:flex}\n.',
            [1],
            'eks .',
            [1],
            'dd .',
            [1],
            'br1{margin-top:',
            [0, -24],
            ';padding:0 ',
            [0, 24],
            ' ',
            [0, 24],
            '}\n'
        ],
        undefined,
        {
            path: './packageHelpSell/c/c/a.wxss'
        }
    );
}
