$gwx4_XC_0 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_0 || [];
        function gz$gwx4_XC_0_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '==='],
                    [[7], [3, 'bubbleType']],
                    [[6], [[7], [3, 'BUBBLE_TYPE']], [3, 'SCROLL_UP']]
                ]);
                Z([
                    a,
                    [3, 'vh '],
                    [
                        [2, '?:'],
                        [[7], [3, 'show']],
                        [1, 'h4'],
                        [1, '']
                    ],
                    [3, ' bubble-class']
                ]);
                Z([a, [3, 'q '], z[1][2], z[1][3]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1;
        }
        function gz$gwx4_XC_0_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleBubbleChange']);
                Z([3, 'f']);
                Z([[7], [3, 'bubbleList']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '<='],
                        [[6], [[7], [3, 'bubbleList']], [3, 'length']],
                        [1, 5]
                    ],
                    [1, 1000],
                    [1, 0]
                ]);
                Z([
                    a,
                    [3, 'g '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isSkuEternity']],
                        [1, 'n'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'curBubble']], [3, 'avatar']]
                    ]
                ]);
                Z([[6], [[7], [3, 'curBubble']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([3, 'i']);
                Z([[6], [[6], [[7], [3, 'curBubble']], [3, 'userInfo']], [3, 'isSameGroup']]);
                Z([3, 'k']);
                Z([
                    a,
                    [3, '本群好友'],
                    [[6], [[6], [[7], [3, 'curBubble']], [3, 'userInfo']], [3, 'nickname']],
                    [[6], [[7], [3, 'curBubble']], [3, 'timeStr']],
                    [3, '前'],
                    [[6], [[7], [3, 'typeText']], [[6], [[7], [3, 'curBubble']], [3, 'actionType']]]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'curBubble']], [3, 'actionType']],
                    [[6], [[7], [3, 'BUBBLE_ACTION_TYPE']], [3, 'POSTER_ORDER']]
                ]);
                Z([3, 'k l']);
                Z([a, [[6], [[7], [3, 'curBubble']], [3, 'bizText']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'curBubble']], [3, 'actionType']],
                    [[6], [[7], [3, 'BUBBLE_ACTION_TYPE']], [3, 'SUBSCRIBE']]
                ]);
                Z(z[10]);
                Z([a, z[14][1]]);
                Z([
                    [2, '!'],
                    [[6], [[6], [[7], [3, 'curBubble']], [3, 'userInfo']], [3, 'isSameGroup']]
                ]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'curBubble']], [3, 'cutNickName']],
                    [[6], [[7], [3, 'curBubble']], [3, 'nickname']]
                ]);
                Z([3, 'j']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'curBubble']], [3, 'cutNickName']],
                        [[6], [[7], [3, 'curBubble']], [3, 'nickname']]
                    ]
                ]);
                Z([3, 'm']);
                Z([a, z[11][3], z[11][4], [[6], [[7], [3, 'curBubble']], [3, 'actionStr']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_2);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_0 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_0 = true;
        var x = ['./activityAsy/$/ce.wxml', './activityAsy/a/c.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_0_1();
            var oB = _v();
            _(r, oB);
            if (_oz(z, 0, e, s, gg)) {
                oB.wxVkey = 1;
                var xC = _n('v');
                _rz(z, xC, 'class', 1, e, s, gg);
                var oD = _n('slot');
                _(xC, oD);
                _(oB, xC);
            } else {
                oB.wxVkey = 2;
                var fE = _n('v');
                _rz(z, fE, 'class', 2, e, s, gg);
                var cF = _n('slot');
                _(fE, cF);
                _(oB, fE);
            }
            oB.wxXCkey = 1;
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
            var z = gz$gwx4_XC_0_2();
            var oH = _mz(z, 'b', ['bindbubbleChange', 0, 'bubbleClass', 1, 'bubbleList', 1, 'turnIntervalTime', 2], [], e, s, gg);
            var cI = _n('v');
            _rz(z, cI, 'class', 4, e, s, gg);
            var oJ = _v();
            _(cI, oJ);
            if (_oz(z, 5, e, s, gg)) {
                oJ.wxVkey = 1;
                var lK = _mz(z, 'a', ['src', 6, 'vClass', 1], [], e, s, gg);
                _(oJ, lK);
            }
            var aL = _n('v');
            _rz(z, aL, 'class', 8, e, s, gg);
            var tM = _v();
            _(aL, tM);
            if (_oz(z, 9, e, s, gg)) {
                tM.wxVkey = 1;
                var eN = _n('v');
                _rz(z, eN, 'class', 10, e, s, gg);
                var bO = _oz(z, 11, e, s, gg);
                _(eN, bO);
                _(tM, eN);
            } else if (_oz(z, 12, e, s, gg)) {
                tM.wxVkey = 2;
                var oP = _n('v');
                _rz(z, oP, 'class', 13, e, s, gg);
                var xQ = _oz(z, 14, e, s, gg);
                _(oP, xQ);
                _(tM, oP);
            } else if (_oz(z, 15, e, s, gg)) {
                tM.wxVkey = 3;
                var oR = _n('v');
                _rz(z, oR, 'class', 16, e, s, gg);
                var fS = _oz(z, 17, e, s, gg);
                _(oR, fS);
                _(tM, oR);
            } else if (_oz(z, 18, e, s, gg)) {
                tM.wxVkey = 4;
                var cT = _v();
                _(tM, cT);
                if (_oz(z, 19, e, s, gg)) {
                    cT.wxVkey = 1;
                    var hU = _n('v');
                    _rz(z, hU, 'class', 20, e, s, gg);
                    var oV = _oz(z, 21, e, s, gg);
                    _(hU, oV);
                    _(cT, hU);
                }
                var cW = _n('v');
                _rz(z, cW, 'class', 22, e, s, gg);
                var oX = _oz(z, 23, e, s, gg);
                _(cW, oX);
                _(tM, cW);
                cT.wxXCkey = 1;
            }
            tM.wxXCkey = 1;
            _(cI, aL);
            oJ.wxXCkey = 1;
            oJ.wxXCkey = 3;
            _(oH, cI);
            _(r, oH);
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
                g = '$gwx4_XC_0';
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
    $gwx4_XC_0();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/$/ce.wxml'] = [$gwx4_XC_0, './activityAsy/$/ce.wxml'];
} else {
    __wxAppCode__['activityAsy/$/ce.wxml'] = $gwx4_XC_0('./activityAsy/$/ce.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/c.wxml'] = [$gwx4_XC_0, './activityAsy/a/c.wxml'];
} else {
    __wxAppCode__['activityAsy/a/c.wxml'] = $gwx4_XC_0('./activityAsy/a/c.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/$/ce.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'q{opacity:0;position:relative;transition:opacity .4s}\n.',
            [1],
            'q.',
            [1],
            'h4{opacity:1}\n.',
            [1],
            'vh{overflow:hidden;position:relative;transform:translateY(100%)}\n.',
            [1],
            'vh.',
            [1],
            'h4{animation:scrollUp 3s}\n@keyframes scrollUp{0%{transform:translateY(100%)}\n20%{transform:translateY(0)}\n80%{transform:translateY(0)}\n100%{transform:translateY(-100%)}\n}'
        ],
        undefined,
        {
            path: './activityAsy/$/ce.wxss'
        }
    );
    __wxAppCode__['activityAsy/a/c.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'f{margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'g{align-items:center;background-color:rgba(0,0,0,.4);border-radius:calc(',
            [0, 32],
            ' * var(--ktt-font-scale, 1));display:inline-flex;height:calc(',
            [0, 64],
            ' * var(--ktt-font-scale, 1));max-width:calc(',
            [0, 452],
            ' * var(--ktt-font-scale, 1));padding:0 ',
            [0, 16],
            ' 0 ',
            [0, 8],
            ';position:relative}\n.',
            [1],
            'g .',
            [1],
            'h{border-radius:50%;display:block;flex-shrink:0;height:calc(',
            [0, 48],
            ' * var(--ktt-font-scale, 1));width:calc(',
            [0, 48],
            ' * var(--ktt-font-scale, 1))}\n.',
            [1],
            'g .',
            [1],
            'i{align-items:center;color:#fff;display:flex;font-size:calc(',
            [0, 24],
            ' * var(--ktt-font-scale, 1));margin-left:',
            [0, 8],
            ';overflow:hidden;width:100%}\n.',
            [1],
            'g .',
            [1],
            'i .',
            [1],
            'j,.',
            [1],
            'g .',
            [1],
            'i .',
            [1],
            'k{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'g .',
            [1],
            'i .',
            [1],
            'l{padding:0 ',
            [0, 8],
            ' 0 ',
            [0, 16],
            '}\n.',
            [1],
            'g .',
            [1],
            'i .',
            [1],
            'm{flex-shrink:0}\n.',
            [1],
            'g.',
            [1],
            'n{background-color:initial;border-radius:',
            [0, 0],
            '}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/c.wxss'
        }
    );
}
