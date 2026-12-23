$gwx15_XC_32 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_32 || [];
        function gz$gwx15_XC_32_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_32_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_32_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_32_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isMallForbid']],
                    [1, '店铺封禁通知'],
                    [1, '团购封禁通知']
                ]);
                Z([3, 'fmq']);
                Z([3, 'fmr']);
                Z([3, 'alw']);
                Z([a, [[6], [[7], [3, 'userInfo']], [3, 'nickName']], [3, '团长：']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'btlType']],
                    [[6], [[7], [3, 'BTL_TYPE']], [3, 'EXPIRED']]
                ]);
                Z([3, 'ah-']);
                Z([3, '以下团内容含过期商品信息，请更新保质期图片或者团详内容后重新开团。']);
                Z([
                    [2, '==='],
                    [[7], [3, 'btlType']],
                    [[6], [[7], [3, 'BTL_TYPE']], [3, 'NO_LICENSE']]
                ]);
                Z(z[7]);
                Z([
                    3,
                    '您好，以下团购已被封禁。请根据通知前往违规信息页面处理。请将团内商品发布至正确品类，若实际售卖预包装食品、散装食品等请及时上传食品相关资质。若售卖非食品，请对您团购商品的描述及商品品类进行自查。'
                ]);
                Z([3, 'handleToViolationList']);
                Z([3, 'fms']);
                Z([3, '点击此处可立即跳转违规信息页']);
                Z(z[7]);
                Z([3, ' 你好，因']);
                Z([3, 'handleViewBanRule']);
                Z(z[13]);
                Z([3, '《快团团禁发商品和信息管理规范》']);
                Z([
                    a,
                    [3, '，'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isMallForbid']],
                        [1, '您的店铺已被封禁，'],
                        [1, '以下团购已被封禁，']
                    ],
                    [3, '您可以在小程序或快团团电脑端处理退款。']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isMallForbid']],
                    [1, ''],
                    [1, 'fmt']
                ]);
                Z([3, '后续请确保发布合规团品，否则您的账号将被永久封禁']);
                Z([3, '。 ']);
                Z([3, 'bah']);
                Z([[6], [[7], [3, 'activityList']], [3, 'length']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'activityList']]);
                Z([3, 'activityNo']);
                Z([3, 'handle2ChainDetail']);
                Z([3, 'tr']);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'firstGoodsImg']]);
                Z([3, 's7']);
                Z([3, 'bd3']);
                Z([3, 'ek']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'activityTitle']]]);
                Z([3, 'fm']);
                Z([3, 'azy']);
                Z([3, '¥']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'showPrice']]]);
                Z([3, 'fmu']);
                Z([3, '138']);
                Z([3, 'ha']);
                Z([3, 'forwardToArticle']);
                Z([3, 'btn']);
                Z([
                    a,
                    [3, '被封禁的'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isMallForbid']],
                        [1, '店铺'],
                        [1, '团']
                    ],
                    [3, '如何处理']
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_32_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_32_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_32 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_32 = true;
        var x = ['./packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_32_1();
            var x9IC = _n('r');
            _rz(z, x9IC, 'style', 0, e, s, gg);
            var o0IC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(x9IC, o0IC);
            var fAJC = _n('v');
            _rz(z, fAJC, 'class', 2, e, s, gg);
            var cBJC = _n('v');
            _rz(z, cBJC, 'class', 3, e, s, gg);
            var oDJC = _n('v');
            _rz(z, oDJC, 'class', 4, e, s, gg);
            var cEJC = _oz(z, 5, e, s, gg);
            _(oDJC, cEJC);
            _(cBJC, oDJC);
            var hCJC = _v();
            _(cBJC, hCJC);
            if (_oz(z, 6, e, s, gg)) {
                hCJC.wxVkey = 1;
                var oFJC = _n('v');
                _rz(z, oFJC, 'class', 7, e, s, gg);
                var lGJC = _oz(z, 8, e, s, gg);
                _(oFJC, lGJC);
                _(hCJC, oFJC);
            } else if (_oz(z, 9, e, s, gg)) {
                hCJC.wxVkey = 2;
                var aHJC = _n('v');
                _rz(z, aHJC, 'class', 10, e, s, gg);
                var tIJC = _oz(z, 11, e, s, gg);
                _(aHJC, tIJC);
                var eJJC = _mz(z, 'text', ['bind:tap', 12, 'class', 1], [], e, s, gg);
                var bKJC = _oz(z, 14, e, s, gg);
                _(eJJC, bKJC);
                _(aHJC, eJJC);
                _(hCJC, aHJC);
            } else {
                hCJC.wxVkey = 3;
                var oLJC = _n('v');
                _rz(z, oLJC, 'class', 15, e, s, gg);
                var xMJC = _oz(z, 16, e, s, gg);
                _(oLJC, xMJC);
                var oNJC = _mz(z, 'text', ['bind:tap', 17, 'class', 1], [], e, s, gg);
                var fOJC = _oz(z, 19, e, s, gg);
                _(oNJC, fOJC);
                _(oLJC, oNJC);
                var cPJC = _oz(z, 20, e, s, gg);
                _(oLJC, cPJC);
                var hQJC = _n('text');
                _rz(z, hQJC, 'class', 21, e, s, gg);
                var oRJC = _oz(z, 22, e, s, gg);
                _(hQJC, oRJC);
                _(oLJC, hQJC);
                var cSJC = _oz(z, 23, e, s, gg);
                _(oLJC, cSJC);
                _(hCJC, oLJC);
            }
            hCJC.wxXCkey = 1;
            _(fAJC, cBJC);
            var oTJC = _n('v');
            _rz(z, oTJC, 'class', 24, e, s, gg);
            var lUJC = _v();
            _(oTJC, lUJC);
            if (_oz(z, 25, e, s, gg)) {
                lUJC.wxVkey = 1;
                var aVJC = _mz(z, 's', ['bind:loadMore', 26, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var tWJC = _v();
                _(aVJC, tWJC);
                var eXJC = function (oZJC, bYJC, x1JC, gg) {
                    var f3JC = _mz(z, 'v', ['bind:tap', 33, 'class', 1, 'data-idx', 2], [], oZJC, bYJC, gg);
                    var c4JC = _mz(z, 'a', ['src', 36, 'vClass', 1], [], oZJC, bYJC, gg);
                    _(f3JC, c4JC);
                    var h5JC = _n('v');
                    _rz(z, h5JC, 'class', 38, oZJC, bYJC, gg);
                    var o6JC = _n('v');
                    _rz(z, o6JC, 'class', 39, oZJC, bYJC, gg);
                    var c7JC = _oz(z, 40, oZJC, bYJC, gg);
                    _(o6JC, c7JC);
                    _(h5JC, o6JC);
                    var o8JC = _n('v');
                    _rz(z, o8JC, 'class', 41, oZJC, bYJC, gg);
                    var l9JC = _n('text');
                    _rz(z, l9JC, 'class', 42, oZJC, bYJC, gg);
                    var a0JC = _oz(z, 43, oZJC, bYJC, gg);
                    _(l9JC, a0JC);
                    _(o8JC, l9JC);
                    var tAKC = _oz(z, 44, oZJC, bYJC, gg);
                    _(o8JC, tAKC);
                    _(h5JC, o8JC);
                    _(f3JC, h5JC);
                    var eBKC = _n('v');
                    _rz(z, eBKC, 'class', 45, oZJC, bYJC, gg);
                    _(f3JC, eBKC);
                    _(x1JC, f3JC);
                    return x1JC;
                };
                tWJC.wxXCkey = 4;
                _2z(z, 31, eXJC, e, s, gg, tWJC, 'item', 'index', 'activityNo');
                _(lUJC, aVJC);
            }
            lUJC.wxXCkey = 1;
            lUJC.wxXCkey = 3;
            _(fAJC, oTJC);
            _(x9IC, fAJC);
            var bCKC = _n('t');
            _rz(z, bCKC, 'deltaHeight', 46, e, s, gg);
            _(x9IC, bCKC);
            var oDKC = _n('v');
            _rz(z, oDKC, 'class', 47, e, s, gg);
            var xEKC = _mz(z, 'v', ['bind:tap', 48, 'class', 1], [], e, s, gg);
            var oFKC = _oz(z, 50, e, s, gg);
            _(xEKC, oFKC);
            _(oDKC, xEKC);
            var fGKC = _n('t');
            _(oDKC, fGKC);
            _(x9IC, oDKC);
            _(r, x9IC);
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
                g = '$gwx15_XC_32';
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
    $gwx15_XC_32();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.wxml'] = [
        $gwx15_XC_32,
        './packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.wxml'
    ];
} else {
    __wxAppCode__['packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.wxml'] = $gwx15_XC_32(
        './packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'fmq{background-color:#fff}\n.',
            [1],
            'fmq .',
            [1],
            'fmr{border-bottom:1px solid rgba(0,0,0,.03);color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'fmq .',
            [1],
            'fmr .',
            [1],
            'alw{font-weight:700;margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'fmq .',
            [1],
            'fmr .',
            [1],
            'fms{color:#07c160}\n.',
            [1],
            'fmq .',
            [1],
            'fmr .',
            [1],
            'fmt{color:#ff6722}\n.',
            [1],
            'fmq .',
            [1],
            'tr{align-items:center;display:flex;justify-content:flex-start;padding:',
            [0, 32],
            ' 0 ',
            [0, 32],
            ' ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'fmq .',
            [1],
            'tr:not(:last-child)::after{background-color:rgba(0,0,0,.03);bottom:0;content:"";height:1px;left:',
            [0, 32],
            ';position:absolute;right:0}\n.',
            [1],
            'fmq .',
            [1],
            'tr .',
            [1],
            's7{border-radius:',
            [0, 8],
            ';display:block;flex-shrink:0;height:',
            [0, 168],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 168],
            '}\n.',
            [1],
            'fmq .',
            [1],
            'tr .',
            [1],
            'bd3{display:flex;flex-direction:column;height:',
            [0, 168],
            ';justify-content:space-between;width:',
            [0, 454],
            '}\n.',
            [1],
            'fmq .',
            [1],
            'tr .',
            [1],
            'bd3 .',
            [1],
            'ek{-webkit-box-orient:vertical;-webkit-line-clamp:2;color:#58595b;display:-webkit-box;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.',
            [1],
            'fmq .',
            [1],
            'tr .',
            [1],
            'bd3 .',
            [1],
            'azy{font-size:',
            [0, 28],
            ';font-weight:700;line-height:',
            [0, 40],
            '}\n.',
            [1],
            'fmq .',
            [1],
            'tr .',
            [1],
            'bd3 .',
            [1],
            'fm{color:#ff6722;font-size:',
            [0, 36],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'fmq .',
            [1],
            'tr .',
            [1],
            'fmu{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/7e8c.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 18],
            '}\n.',
            [1],
            'ha{background-color:#fff;bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;right:0}\n.',
            [1],
            'ha .',
            [1],
            'btn{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/forbidenActivityNoteList/forbidenActivityNoteList.wxss'
        }
    );
}
