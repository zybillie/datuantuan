$gwx19_XC_71 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_71 || [];
        function gz$gwx19_XC_71_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_71_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_71_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_71_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '新消息']);
                Z([3, 'ezg']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'messageList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'queryReplyMsg']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([[7], [3, 'messageList']]);
                Z([3, 'index']);
                Z([3, 'handleImpr']);
                Z([[6], [[7], [3, 'item']], [3, 'id']]);
                Z([3, 'handleToDetail']);
                Z([3, 'message-item']);
                Z([[6], [[7], [3, 'item']], [3, 'contentNo']]);
                Z([3, 'apx']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'gn']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickName']]]);
                Z([3, 'd1']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'pushTime']]]);
                Z([3, 'gk']);
                Z([3, 'cl_']);
                Z([3, '回复我：']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'message']]]);
                Z([3, 'fj']);
                Z(z[27]);
                Z(z[27]);
                Z([3, 'aspectFill']);
                Z([3, '132']);
                Z([[6], [[7], [3, 'item']], [3, 'activityPicUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'messageList']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '当前暂无新消息']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_71_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_71_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_71 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_71 = true;
        var x = ['./packageHelpSell/pages/newReplyMessage/newReplyMessage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_71_1();
            var eTZE = _n('r');
            _rz(z, eTZE, 'style', 0, e, s, gg);
            var oVZE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eTZE, oVZE);
            var xWZE = _n('v');
            _rz(z, xWZE, 'class', 2, e, s, gg);
            var oXZE = _v();
            _(xWZE, oXZE);
            if (_oz(z, 3, e, s, gg)) {
                oXZE.wxVkey = 1;
                var fYZE = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                var cZZE = _v();
                _(fYZE, cZZE);
                var h1ZE = function (c3ZE, o2ZE, o4ZE, gg) {
                    var a6ZE = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 10, 'data-id', 1], [], c3ZE, o2ZE, gg);
                    var t7ZE = _mz(z, 'v', ['bindtap', 12, 'class', 1, 'data-content-no', 2], [], c3ZE, o2ZE, gg);
                    var e8ZE = _n('v');
                    _rz(z, e8ZE, 'class', 15, c3ZE, o2ZE, gg);
                    var b9ZE = _mz(z, 'j', ['externalClass', 16, 'src', 1], [], c3ZE, o2ZE, gg);
                    _(e8ZE, b9ZE);
                    var o0ZE = _n('v');
                    _rz(z, o0ZE, 'class', 18, c3ZE, o2ZE, gg);
                    var xA1E = _n('v');
                    _rz(z, xA1E, 'class', 19, c3ZE, o2ZE, gg);
                    var oB1E = _oz(z, 20, c3ZE, o2ZE, gg);
                    _(xA1E, oB1E);
                    _(o0ZE, xA1E);
                    var fC1E = _n('v');
                    _rz(z, fC1E, 'class', 21, c3ZE, o2ZE, gg);
                    var cD1E = _oz(z, 22, c3ZE, o2ZE, gg);
                    _(fC1E, cD1E);
                    _(o0ZE, fC1E);
                    _(e8ZE, o0ZE);
                    _(t7ZE, e8ZE);
                    var hE1E = _n('v');
                    _rz(z, hE1E, 'class', 23, c3ZE, o2ZE, gg);
                    var oF1E = _n('v');
                    _rz(z, oF1E, 'class', 24, c3ZE, o2ZE, gg);
                    var cG1E = _oz(z, 25, c3ZE, o2ZE, gg);
                    _(oF1E, cG1E);
                    var oH1E = _n('text');
                    var lI1E = _oz(z, 26, c3ZE, o2ZE, gg);
                    _(oH1E, lI1E);
                    _(oF1E, oH1E);
                    _(hE1E, oF1E);
                    var aJ1E = _n('j');
                    _rz(z, aJ1E, 'externalClass', 27, c3ZE, o2ZE, gg);
                    var tK1E = _mz(z, 'g', ['class', 28, 'externalClass', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], c3ZE, o2ZE, gg);
                    _(aJ1E, tK1E);
                    _(hE1E, aJ1E);
                    _(t7ZE, hE1E);
                    _(a6ZE, t7ZE);
                    _(o4ZE, a6ZE);
                    return o4ZE;
                };
                cZZE.wxXCkey = 4;
                _2z(z, 8, h1ZE, e, s, gg, cZZE, 'item', 'index', 'index');
                _(oXZE, fYZE);
            }
            var eL1E = _n('t');
            _(xWZE, eL1E);
            oXZE.wxXCkey = 1;
            oXZE.wxXCkey = 3;
            _(eTZE, xWZE);
            var bUZE = _v();
            _(eTZE, bUZE);
            if (_oz(z, 33, e, s, gg)) {
                bUZE.wxVkey = 1;
                var bM1E = _n('v');
                _rz(z, bM1E, 'class', 34, e, s, gg);
                var oN1E = _n('bw');
                _rz(z, oN1E, 'hintText', 35, e, s, gg);
                _(bM1E, oN1E);
                _(bUZE, bM1E);
            }
            bUZE.wxXCkey = 1;
            bUZE.wxXCkey = 3;
            _(r, eTZE);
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
                g = '$gwx19_XC_71';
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
    $gwx19_XC_71();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/newReplyMessage/newReplyMessage.wxml'] = [$gwx19_XC_71, './packageHelpSell/pages/newReplyMessage/newReplyMessage.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/newReplyMessage/newReplyMessage.wxml'] = $gwx19_XC_71('./packageHelpSell/pages/newReplyMessage/newReplyMessage.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/newReplyMessage/newReplyMessage.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'ezg,body{background:#fff}\n.',
            [1],
            'message-item{border-bottom:1px solid rgba(0,0,0,.03);padding:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'message-item .',
            [1],
            'apx{align-items:center;display:flex}\n.',
            [1],
            'message-item .',
            [1],
            'apx .',
            [1],
            'h{border-radius:',
            [0, 4],
            ';height:',
            [0, 72],
            ';width:',
            [0, 72],
            '}\n.',
            [1],
            'message-item .',
            [1],
            'apx .',
            [1],
            'gn{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'message-item .',
            [1],
            'apx .',
            [1],
            'gn .',
            [1],
            'j2{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 36],
            ';max-width:',
            [0, 580],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'message-item .',
            [1],
            'apx .',
            [1],
            'gn .',
            [1],
            'd1{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'message-item .',
            [1],
            'gk{align-items:flex-start;display:flex;justify-content:space-between;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'message-item .',
            [1],
            'gk .',
            [1],
            'cl_{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';width:',
            [0, 574],
            ';word-break:break-all}\n.',
            [1],
            'message-item .',
            [1],
            'gk .',
            [1],
            'cl_ wx-text{color:#151516}\n.',
            [1],
            'message-item .',
            [1],
            'gk .',
            [1],
            'fj{border-radius:',
            [0, 8],
            ';height:',
            [0, 88],
            ';width:',
            [0, 88],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/newReplyMessage/newReplyMessage.wxss:1:850)',
        {
            path: './packageHelpSell/pages/newReplyMessage/newReplyMessage.wxss'
        }
    );
}
