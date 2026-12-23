$gwx4_XC_7 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_7 || [];
        function gz$gwx4_XC_7_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
                Z([3, 'N3']);
                Z([1, false]);
                Z([3, 'gm']);
                Z([a, [3, 'top: -'], [[7], [3, 'relativeTop']], [3, 'rpx']]);
                Z([3, 'close']);
                Z([3, 'wx/e358']);
                Z([3, 'bq']);
                Z([3, 't']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'replyCommentNo']],
                        [1, '回复留言'],
                        [1, '发表留言']
                    ]
                ]);
                Z([3, 'k4']);
                Z([3, 'handleBlur']);
                Z([3, 'handleFocus']);
                Z([3, 'handleInput']);
                Z([3, 'k5']);
                Z([3, '140']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'replyCommentNo']],
                    [1, '请输入回复内容！'],
                    [1, '快来说说你的感想吧！']
                ]);
                Z([3, 'k6']);
                Z([[7], [3, 'textValue']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'replyCommentNo']]
                ]);
                Z([3, 'k7']);
                Z([[7], [3, 'photoList']]);
                Z([3, 'url']);
                Z([3, 'k9 k8']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'url']]);
                Z([3, 'k_']);
                Z([3, 'aeG']);
                Z([[7], [3, 'index']]);
                Z([3, 'wx/a56b']);
                Z([3, 'k-']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'replyCommentNo']]
                    ],
                    [
                        [2, '<'],
                        [[6], [[7], [3, 'photoList']], [3, 'length']],
                        [[7], [3, 'maxPhotoCount']]
                    ]
                ]);
                Z([3, 'chooseImg']);
                Z([3, 'la k8']);
                Z([3, 'wx/bdeb']);
                Z([3, 'lb']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isB']]
                ]);
                Z([3, 'aeH']);
                Z([3, 'lc']);
                Z([
                    a,
                    [3, 'ld '],
                    [
                        [2, '&&'],
                        [[7], [3, 'isPrivate']],
                        [1, 'le']
                    ]
                ]);
                Z([3, ' 留言内容仅团长可见 ']);
                Z([3, 'submit']);
                Z([3, 'lf']);
                Z([3, '发送']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_7 = true;
        var x = ['./activityAsy/a/bc.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_7_1();
            var c5G = _v();
            _(r, c5G);
            if (_oz(z, 0, e, s, gg)) {
                c5G.wxVkey = 1;
                var o6G = _mz(z, 'c', ['bind:close', 1, 'showClose', 1], [], e, s, gg);
                var l7G = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                var t9G = _mz(z, 'a', ['bind:tap', 5, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(l7G, t9G);
                var e0G = _n('v');
                _rz(z, e0G, 'class', 8, e, s, gg);
                var bAH = _oz(z, 9, e, s, gg);
                _(e0G, bAH);
                _(l7G, e0G);
                var oBH = _n('v');
                _rz(z, oBH, 'class', 10, e, s, gg);
                var oDH = _mz(
                    z,
                    'textarea',
                    [
                        'autoFocus',
                        -1,
                        'disableDefaultPadding',
                        -1,
                        'fixed',
                        -1,
                        'bindblur',
                        11,
                        'bindfocus',
                        1,
                        'bindinput',
                        2,
                        'class',
                        3,
                        'maxlength',
                        4,
                        'placeholder',
                        5,
                        'placeholderClass',
                        6,
                        'value',
                        7
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(oBH, oDH);
                var xCH = _v();
                _(oBH, xCH);
                if (_oz(z, 19, e, s, gg)) {
                    xCH.wxVkey = 1;
                    var fEH = _n('v');
                    _rz(z, fEH, 'class', 20, e, s, gg);
                    var hGH = _v();
                    _(fEH, hGH);
                    var oHH = function (oJH, cIH, lKH, gg) {
                        var tMH = _n('v');
                        _rz(z, tMH, 'class', 23, oJH, cIH, gg);
                        var eNH = _mz(z, 'a', ['mode', 24, 'src', 1, 'vClass', 2], [], oJH, cIH, gg);
                        _(tMH, eNH);
                        var bOH = _mz(z, 'a', ['bind:tap', 27, 'data-index', 1, 'src', 2, 'vClass', 3], [], oJH, cIH, gg);
                        _(tMH, bOH);
                        _(lKH, tMH);
                        return lKH;
                    };
                    hGH.wxXCkey = 4;
                    _2z(z, 21, oHH, e, s, gg, hGH, 'item', 'index', 'url');
                    var cFH = _v();
                    _(fEH, cFH);
                    if (_oz(z, 31, e, s, gg)) {
                        cFH.wxVkey = 1;
                        var oPH = _mz(z, 'v', ['bind:tap', 32, 'class', 1], [], e, s, gg);
                        var xQH = _mz(z, 'a', ['src', 34, 'vClass', 1], [], e, s, gg);
                        _(oPH, xQH);
                        _(cFH, oPH);
                    }
                    cFH.wxXCkey = 1;
                    cFH.wxXCkey = 3;
                    _(xCH, fEH);
                }
                xCH.wxXCkey = 1;
                xCH.wxXCkey = 3;
                _(l7G, oBH);
                var a8G = _v();
                _(l7G, a8G);
                if (_oz(z, 36, e, s, gg)) {
                    a8G.wxVkey = 1;
                    var oRH = _mz(z, 'v', ['bind:tap', 37, 'class', 1], [], e, s, gg);
                    var fSH = _n('a');
                    _rz(z, fSH, 'vClass', 39, e, s, gg);
                    _(oRH, fSH);
                    var cTH = _oz(z, 40, e, s, gg);
                    _(oRH, cTH);
                    _(a8G, oRH);
                }
                var hUH = _mz(z, 'v', ['bind:tap', 41, 'class', 1], [], e, s, gg);
                var oVH = _oz(z, 43, e, s, gg);
                _(hUH, oVH);
                _(l7G, hUH);
                a8G.wxXCkey = 1;
                a8G.wxXCkey = 3;
                _(o6G, l7G);
                _(c5G, o6G);
            }
            c5G.wxXCkey = 1;
            c5G.wxXCkey = 3;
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
                g = '$gwx4_XC_7';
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
    $gwx4_XC_7();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/bc.wxml'] = [$gwx4_XC_7, './activityAsy/a/bc.wxml'];
} else {
    __wxAppCode__['activityAsy/a/bc.wxml'] = $gwx4_XC_7('./activityAsy/a/bc.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/bc.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gm{align-items:center;background-color:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;padding:',
            [0, 48],
            ' ',
            [0, 32],
            ';position:relative;transition:all .4s ease-in-out;width:',
            [0, 580],
            '}\n.',
            [1],
            'gm .',
            [1],
            'bq{box-sizing:initial;height:',
            [0, 48],
            ';padding:',
            [0, 24],
            ';position:absolute;right:',
            [0, 0],
            ';top:',
            [0, 0],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'gm .',
            [1],
            't{color:#151516;font-size:',
            [0, 34],
            ';font-weight:500;line-height:',
            [0, 34],
            '}\n.',
            [1],
            'gm .',
            [1],
            'k4{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';margin-top:',
            [0, 38],
            ';padding:',
            [0, 28],
            ' ',
            [0, 24],
            ' ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'gm .',
            [1],
            'k4 .',
            [1],
            'k5{color:#58595b;font-size:',
            [0, 30],
            ';height:',
            [0, 176],
            ';line-height:',
            [0, 40],
            ';line-height:',
            [0, 44],
            ';line-height:1;overflow-y:scroll;width:100%}\n.',
            [1],
            'gm .',
            [1],
            'k4 .',
            [1],
            'k6{color:#9c9c9c;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'gm .',
            [1],
            'k4 .',
            [1],
            'k7{align-items:center;display:flex;margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'gm .',
            [1],
            'k4 .',
            [1],
            'k7 .',
            [1],
            'k8{display:inline-block;height:',
            [0, 118],
            ';margin-right:',
            [0, 24],
            ';width:',
            [0, 118],
            '}\n.',
            [1],
            'gm .',
            [1],
            'k4 .',
            [1],
            'k7 .',
            [1],
            'k9{position:relative}\n.',
            [1],
            'gm .',
            [1],
            'k4 .',
            [1],
            'k7 .',
            [1],
            'k9 .',
            [1],
            'k_{border-radius:',
            [0, 4],
            ';height:100%;width:100%}\n.',
            [1],
            'gm .',
            [1],
            'k4 .',
            [1],
            'k7 .',
            [1],
            'k9 .',
            [1],
            'k-{height:',
            [0, 32],
            ';position:absolute;right:',
            [0, -16],
            ';top:',
            [0, -16],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'gm .',
            [1],
            'k4 .',
            [1],
            'k7 .',
            [1],
            'la .',
            [1],
            'lb{height:100%;width:100%}\n.',
            [1],
            'gm .',
            [1],
            'lc{align-items:center;align-self:flex-start;color:#9c9c9c;display:flex;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'gm .',
            [1],
            'lc .',
            [1],
            'ld{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5c36.png.slim.png");background-size:cover;height:',
            [0, 32],
            ';margin-right:',
            [0, 12],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'gm .',
            [1],
            'lc .',
            [1],
            'ld.',
            [1],
            'le{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0548.png.slim.png")}\n.',
            [1],
            'gm .',
            [1],
            'lf{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';line-height:',
            [0, 34],
            ';margin-top:',
            [0, 40],
            ';padding:',
            [0, 28],
            ' 0;text-align:center;width:100%}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/bc.wxss'
        }
    );
}
