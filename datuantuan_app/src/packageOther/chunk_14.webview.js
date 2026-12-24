$gwx15_XC_6 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_6 || [];
        function gz$gwx15_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择团购']);
                Z([3, 'fi9']);
                Z([[6], [[7], [3, 'releaseList']], [3, 'length']]);
                Z([3, 'loadRelease']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'releaseList']]);
                Z([3, 'collectionActivityNo']);
                Z([3, 'ef']);
                Z([3, 't']);
                Z([[6], [[7], [3, 'item']], [3, 'activityTitle']]);
                Z([3, 'ek']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'activityTitle']]]);
                Z([3, 'd1']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'timeSpan']]]);
                Z([[6], [[7], [3, 'item']], [3, 'goodsMaxPrice']]);
                Z([3, 'ep']);
                Z([3, '¥']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'fmtPrice']]]);
                Z([3, 'fj']);
                Z([3, 'imageItem']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'imageList']],
                    [[4], [[5]]]
                ]);
                Z([3, '*this']);
                Z([3, 'e9']);
                Z([[6], [[7], [3, 'imageItem']], [3, 'picUrl']]);
                Z([3, 'e_']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'FEEDS_IMG_DISPLAY_TYPE']], [3, 'VIDEO_COVER_NO_ICON']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'picUrl']]
                ]);
                Z([[7], [3, 'playIcon']]);
                Z([3, 'ea']);
                Z([3, 'handleSelect']);
                Z([3, 'gu']);
                Z([[7], [3, 'item']]);
                Z([3, '选择该团']);
                Z([3, 'acb']);
                Z([3, 'bl4']);
                Z([3, 'fi_']);
                Z([3, '暂无可选团购']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_6 = true;
        var x = ['./packageOther/pages/chatAutoReplyActivityList/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_6_1();
            var o49 = _n('r');
            _rz(z, o49, 'style', 0, e, s, gg);
            var c59 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o49, c59);
            var o69 = _n('v');
            _rz(z, o69, 'class', 2, e, s, gg);
            var l79 = _v();
            _(o69, l79);
            if (_oz(z, 3, e, s, gg)) {
                l79.wxVkey = 1;
                var a89 = _n('v');
                var t99 = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'isLoading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var e09 = _v();
                _(t99, e09);
                var bA0 = function (xC0, oB0, oD0, gg) {
                    var cF0 = _n('v');
                    _rz(z, cF0, 'class', 11, xC0, oB0, gg);
                    var oH0 = _n('v');
                    _rz(z, oH0, 'class', 12, xC0, oB0, gg);
                    var cI0 = _v();
                    _(oH0, cI0);
                    if (_oz(z, 13, xC0, oB0, gg)) {
                        cI0.wxVkey = 1;
                        var oJ0 = _n('text');
                        _rz(z, oJ0, 'class', 14, xC0, oB0, gg);
                        var lK0 = _oz(z, 15, xC0, oB0, gg);
                        _(oJ0, lK0);
                        _(cI0, oJ0);
                    }
                    var aL0 = _n('text');
                    _rz(z, aL0, 'class', 16, xC0, oB0, gg);
                    var tM0 = _oz(z, 17, xC0, oB0, gg);
                    _(aL0, tM0);
                    _(oH0, aL0);
                    cI0.wxXCkey = 1;
                    _(cF0, oH0);
                    var hG0 = _v();
                    _(cF0, hG0);
                    if (_oz(z, 18, xC0, oB0, gg)) {
                        hG0.wxVkey = 1;
                        var eN0 = _n('v');
                        _rz(z, eN0, 'class', 19, xC0, oB0, gg);
                        var bO0 = _n('text');
                        var oP0 = _oz(z, 20, xC0, oB0, gg);
                        _(bO0, oP0);
                        _(eN0, bO0);
                        var xQ0 = _oz(z, 21, xC0, oB0, gg);
                        _(eN0, xQ0);
                        _(hG0, eN0);
                    }
                    var oR0 = _n('v');
                    _rz(z, oR0, 'class', 22, xC0, oB0, gg);
                    var fS0 = _v();
                    _(oR0, fS0);
                    var cT0 = function (oV0, hU0, cW0, gg) {
                        var lY0 = _n('v');
                        _rz(z, lY0, 'class', 26, oV0, hU0, gg);
                        var t10 = _mz(z, 'a', ['lazyLoad', -1, 'src', 27, 'vClass', 1], [], oV0, hU0, gg);
                        _(lY0, t10);
                        var aZ0 = _v();
                        _(lY0, aZ0);
                        if (_oz(z, 29, oV0, hU0, gg)) {
                            aZ0.wxVkey = 1;
                            var e20 = _mz(z, 'a', ['src', 30, 'vClass', 1], [], oV0, hU0, gg);
                            _(aZ0, e20);
                        }
                        aZ0.wxXCkey = 1;
                        aZ0.wxXCkey = 3;
                        _(cW0, lY0);
                        return cW0;
                    };
                    fS0.wxXCkey = 4;
                    _2z(z, 24, cT0, xC0, oB0, gg, fS0, 'imageItem', 'index', '*this');
                    _(cF0, oR0);
                    var b30 = _mz(z, 'v', ['bind:tap', 32, 'class', 1, 'data-activity-info', 2], [], xC0, oB0, gg);
                    var o40 = _oz(z, 35, xC0, oB0, gg);
                    _(b30, o40);
                    _(cF0, b30);
                    hG0.wxXCkey = 1;
                    _(oD0, cF0);
                    return oD0;
                };
                e09.wxXCkey = 4;
                _2z(z, 9, bA0, e, s, gg, e09, 'item', 'index', 'collectionActivityNo');
                _(a89, t99);
                _(l79, a89);
            } else {
                l79.wxVkey = 2;
                var x50 = _n('v');
                _rz(z, x50, 'class', 36, e, s, gg);
                var o60 = _n('v');
                _rz(z, o60, 'class', 37, e, s, gg);
                _(x50, o60);
                var f70 = _n('v');
                _rz(z, f70, 'class', 38, e, s, gg);
                var c80 = _oz(z, 39, e, s, gg);
                _(f70, c80);
                _(x50, f70);
                _(l79, x50);
            }
            l79.wxXCkey = 1;
            l79.wxXCkey = 3;
            _(o49, o69);
            _(r, o49);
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
                g = '$gwx15_XC_6';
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
    $gwx15_XC_6();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatAutoReplyActivityList/index.wxml'] = [$gwx15_XC_6, './packageOther/pages/chatAutoReplyActivityList/index.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatAutoReplyActivityList/index.wxml'] = $gwx15_XC_6('./packageOther/pages/chatAutoReplyActivityList/index.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/chatAutoReplyActivityList/index.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'fi9 .',
            [1],
            'ef{background:#fff;margin-bottom:',
            [0, 24],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            't{align-items:center;display:flex;justify-content:space-between}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            't .',
            [1],
            'ek{color:#151516;display:inline-block;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 558],
            '}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            't .',
            [1],
            'd1{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            '}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            'ep{color:#ff6722;font-family:ktt-number;font-size:',
            [0, 44],
            ';line-height:',
            [0, 44],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            'ep wx-text{font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            'fj{align-items:center;display:flex;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            'fj .',
            [1],
            'e9{margin-left:',
            [0, 10],
            ';position:relative}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            'fj .',
            [1],
            'e9,.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            'fj .',
            [1],
            'e9::after{border-radius:',
            [0, 4],
            ';height:',
            [0, 222],
            ';width:',
            [0, 222],
            '}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            'fj .',
            [1],
            'e9::after{background:rgba(0,0,0,.04);content:"";display:block;left:0;position:absolute;top:0}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            'fj .',
            [1],
            'e9:first-child{margin-left:0}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            'fj .',
            [1],
            'e_{border-radius:',
            [0, 4],
            ';height:',
            [0, 222],
            ';width:',
            [0, 222],
            '}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            'fj .',
            [1],
            'ea{height:',
            [0, 62],
            ';left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:',
            [0, 62],
            '}\n.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            'gu{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 34],
            ';margin:',
            [0, 24],
            ' auto 0;width:',
            [0, 686],
            '}\n.',
            [1],
            'fi9 .',
            [1],
            'acb,.',
            [1],
            'fi9 .',
            [1],
            'ef .',
            [1],
            'gu{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'fi9 .',
            [1],
            'acb{flex-direction:column;margin-top:',
            [0, 306],
            '}\n.',
            [1],
            'fi9 .',
            [1],
            'acb .',
            [1],
            'bl4{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/534d.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 260],
            ';width:',
            [0, 260],
            '}\n.',
            [1],
            'fi9 .',
            [1],
            'acb .',
            [1],
            'fi_{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';text-align:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageOther/pages/chatAutoReplyActivityList/index.wxss:1:484)',
        {
            path: './packageOther/pages/chatAutoReplyActivityList/index.wxss'
        }
    );
}
