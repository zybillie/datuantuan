$gwx6_XC_17 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_17 || [];
        function gz$gwx6_XC_17_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'customIndex']]);
                Z([[7], [3, 'showPacketDetailPanel']]);
                Z([[7], [3, 'panelTitle']]);
                Z([3, 'bzq']);
                Z([3, 'body']);
                Z([
                    a,
                    [3, 'bzr '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'isPreviewLive']],
                            [[6], [[7], [3, 'previewRedPacketInfo']], [3, 'isUsing']]
                        ],
                        [1, 'bzs'],
                        [1, '']
                    ]
                ]);
                Z([3, 'l_']);
                Z([3, 'bzj']);
                Z([3, 'bzt']);
                Z([3, 'bzu']);
                Z([3, '红包类型']);
                Z([[7], [3, 'isNormal']]);
                Z([3, '无门槛券']);
                Z([a, [3, '满'], [[7], [3, 'couponThreshold']], [3, '元可用']]);
                Z(z[9]);
                Z(z[10]);
                Z([3, '单个金额(元)']);
                Z([a, [[7], [3, 'couponAmount']]]);
                Z(z[9]);
                Z(z[10]);
                Z([3, '有效期(天)']);
                Z([a, [[7], [3, 'couponPeriod']]]);
                Z(z[9]);
                Z(z[10]);
                Z([3, '券总数(张)']);
                Z([a, [[7], [3, 'totalNum']], [3, ' (已领取'], [[7], [3, 'sendNum']], [3, ')']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isPreviewLive']]
                ]);
                Z(z[9]);
                Z(z[10]);
                Z([3, '需满足时长']);
                Z([[7], [3, 'viewDuration']]);
                Z([a, [[7], [3, 'viewDuration']], [3, '分钟']]);
                Z([3, '无需满足']);
                Z(z[9]);
                Z(z[10]);
                Z([3, '领取条件']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'needSubscribe']],
                        [1, '需要'],
                        [1, '无需']
                    ],
                    [3, '订阅']
                ]);
                Z(z[9]);
                Z(z[10]);
                Z([3, '适用范围']);
                Z([[7], [3, 'title']]);
                Z([3, 'vx']);
                Z([a, [[7], [3, 'title']]]);
                Z([3, '全部团购']);
                Z([3, 'h9']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadListData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '#fff']);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'beq']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'q4']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'userName']]]);
                Z([3, 'd1']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'sendTime']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无用户领取']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isPreviewLive']],
                    [[6], [[7], [3, 'previewRedPacketInfo']], [3, 'isUsing']]
                ]);
                Z([3, 'jr']);
                Z([3, 'handlePause']);
                Z([3, 'bzv']);
                Z([3, '停止发红包']);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_17 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_17 = true;
        var x = ['./packageA/a/d/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_17_1();
            var aL9B = _mz(z, 'p', ['bind:close', 0, 'customIndex', 1, 'show', 1, 'title', 2], [], e, s, gg);
            var tM9B = _mz(z, 'v', ['class', 4, 'slot', 1], [], e, s, gg);
            var bO9B = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 6], [], e, s, gg);
            var xQ9B = _n('v');
            _rz(z, xQ9B, 'class', 7, e, s, gg);
            _(bO9B, xQ9B);
            var oR9B = _n('v');
            _rz(z, oR9B, 'class', 8, e, s, gg);
            var cT9B = _n('v');
            _rz(z, cT9B, 'class', 9, e, s, gg);
            var oV9B = _n('v');
            _rz(z, oV9B, 'class', 10, e, s, gg);
            var cW9B = _oz(z, 11, e, s, gg);
            _(oV9B, cW9B);
            _(cT9B, oV9B);
            var hU9B = _v();
            _(cT9B, hU9B);
            if (_oz(z, 12, e, s, gg)) {
                hU9B.wxVkey = 1;
                var oX9B = _n('v');
                var lY9B = _oz(z, 13, e, s, gg);
                _(oX9B, lY9B);
                _(hU9B, oX9B);
            } else {
                hU9B.wxVkey = 2;
                var aZ9B = _n('v');
                var t19B = _oz(z, 14, e, s, gg);
                _(aZ9B, t19B);
                _(hU9B, aZ9B);
            }
            hU9B.wxXCkey = 1;
            _(oR9B, cT9B);
            var e29B = _n('v');
            _rz(z, e29B, 'class', 15, e, s, gg);
            var b39B = _n('v');
            _rz(z, b39B, 'class', 16, e, s, gg);
            var o49B = _oz(z, 17, e, s, gg);
            _(b39B, o49B);
            _(e29B, b39B);
            var x59B = _n('v');
            var o69B = _oz(z, 18, e, s, gg);
            _(x59B, o69B);
            _(e29B, x59B);
            _(oR9B, e29B);
            var f79B = _n('v');
            _rz(z, f79B, 'class', 19, e, s, gg);
            var c89B = _n('v');
            _rz(z, c89B, 'class', 20, e, s, gg);
            var h99B = _oz(z, 21, e, s, gg);
            _(c89B, h99B);
            _(f79B, c89B);
            var o09B = _n('v');
            var cA0B = _oz(z, 22, e, s, gg);
            _(o09B, cA0B);
            _(f79B, o09B);
            _(oR9B, f79B);
            var oB0B = _n('v');
            _rz(z, oB0B, 'class', 23, e, s, gg);
            var lC0B = _n('v');
            _rz(z, lC0B, 'class', 24, e, s, gg);
            var aD0B = _oz(z, 25, e, s, gg);
            _(lC0B, aD0B);
            _(oB0B, lC0B);
            var tE0B = _n('v');
            var eF0B = _oz(z, 26, e, s, gg);
            _(tE0B, eF0B);
            _(oB0B, tE0B);
            _(oR9B, oB0B);
            var fS9B = _v();
            _(oR9B, fS9B);
            if (_oz(z, 27, e, s, gg)) {
                fS9B.wxVkey = 1;
                var bG0B = _n('v');
                _rz(z, bG0B, 'class', 28, e, s, gg);
                var xI0B = _n('v');
                _rz(z, xI0B, 'class', 29, e, s, gg);
                var oJ0B = _oz(z, 30, e, s, gg);
                _(xI0B, oJ0B);
                _(bG0B, xI0B);
                var oH0B = _v();
                _(bG0B, oH0B);
                if (_oz(z, 31, e, s, gg)) {
                    oH0B.wxVkey = 1;
                    var fK0B = _n('v');
                    var cL0B = _oz(z, 32, e, s, gg);
                    _(fK0B, cL0B);
                    _(oH0B, fK0B);
                } else {
                    oH0B.wxVkey = 2;
                    var hM0B = _n('v');
                    var oN0B = _oz(z, 33, e, s, gg);
                    _(hM0B, oN0B);
                    _(oH0B, hM0B);
                }
                oH0B.wxXCkey = 1;
                _(fS9B, bG0B);
                var cO0B = _n('v');
                _rz(z, cO0B, 'class', 34, e, s, gg);
                var oP0B = _n('v');
                _rz(z, oP0B, 'class', 35, e, s, gg);
                var lQ0B = _oz(z, 36, e, s, gg);
                _(oP0B, lQ0B);
                _(cO0B, oP0B);
                var aR0B = _n('v');
                var tS0B = _oz(z, 37, e, s, gg);
                _(aR0B, tS0B);
                _(cO0B, aR0B);
                _(fS9B, cO0B);
            }
            var eT0B = _n('v');
            _rz(z, eT0B, 'class', 38, e, s, gg);
            var oV0B = _n('v');
            _rz(z, oV0B, 'class', 39, e, s, gg);
            var xW0B = _oz(z, 40, e, s, gg);
            _(oV0B, xW0B);
            _(eT0B, oV0B);
            var bU0B = _v();
            _(eT0B, bU0B);
            if (_oz(z, 41, e, s, gg)) {
                bU0B.wxVkey = 1;
                var oX0B = _n('v');
                _rz(z, oX0B, 'class', 42, e, s, gg);
                var fY0B = _oz(z, 43, e, s, gg);
                _(oX0B, fY0B);
                _(bU0B, oX0B);
            } else {
                bU0B.wxVkey = 2;
                var cZ0B = _n('v');
                var h10B = _oz(z, 44, e, s, gg);
                _(cZ0B, h10B);
                _(bU0B, cZ0B);
            }
            bU0B.wxXCkey = 1;
            _(oR9B, eT0B);
            fS9B.wxXCkey = 1;
            _(bO9B, oR9B);
            var o20B = _n('v');
            _rz(z, o20B, 'class', 45, e, s, gg);
            _(bO9B, o20B);
            var oP9B = _v();
            _(bO9B, oP9B);
            if (_oz(z, 46, e, s, gg)) {
                oP9B.wxVkey = 1;
                var c30B = _mz(z, 's', ['bind:loadMore', 47, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var o40B = _v();
                _(c30B, o40B);
                var l50B = function (t70B, a60B, e80B, gg) {
                    var o00B = _n('v');
                    _rz(z, o00B, 'class', 55, t70B, a60B, gg);
                    var xAAC = _mz(z, 'j', ['externalClass', 56, 'src', 1], [], t70B, a60B, gg);
                    _(o00B, xAAC);
                    var oBAC = _n('v');
                    _rz(z, oBAC, 'class', 58, t70B, a60B, gg);
                    var fCAC = _n('v');
                    _rz(z, fCAC, 'class', 59, t70B, a60B, gg);
                    var cDAC = _oz(z, 60, t70B, a60B, gg);
                    _(fCAC, cDAC);
                    _(oBAC, fCAC);
                    var hEAC = _n('v');
                    _rz(z, hEAC, 'class', 61, t70B, a60B, gg);
                    var oFAC = _oz(z, 62, t70B, a60B, gg);
                    _(hEAC, oFAC);
                    _(oBAC, hEAC);
                    _(o00B, oBAC);
                    _(e80B, o00B);
                    return e80B;
                };
                o40B.wxXCkey = 4;
                _2z(z, 53, l50B, e, s, gg, o40B, 'item', 'index', 'index');
                _(oP9B, c30B);
            } else if (_oz(z, 63, e, s, gg)) {
                oP9B.wxVkey = 2;
                var cGAC = _n('v');
                _rz(z, cGAC, 'class', 64, e, s, gg);
                var oHAC = _n('bw');
                _rz(z, oHAC, 'hintText', 65, e, s, gg);
                _(cGAC, oHAC);
                _(oP9B, cGAC);
            }
            oP9B.wxXCkey = 1;
            oP9B.wxXCkey = 3;
            oP9B.wxXCkey = 3;
            _(tM9B, bO9B);
            var eN9B = _v();
            _(tM9B, eN9B);
            if (_oz(z, 66, e, s, gg)) {
                eN9B.wxVkey = 1;
                var lIAC = _n('v');
                _rz(z, lIAC, 'class', 67, e, s, gg);
                var aJAC = _mz(z, 'v', ['bindtap', 68, 'class', 1], [], e, s, gg);
                var tKAC = _oz(z, 70, e, s, gg);
                _(aJAC, tKAC);
                _(lIAC, aJAC);
                _(eN9B, lIAC);
            }
            var eLAC = _n('t');
            _(tM9B, eLAC);
            eN9B.wxXCkey = 1;
            _(aL9B, tM9B);
            _(r, aL9B);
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
                g = '$gwx6_XC_17';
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
    $gwx6_XC_17();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/a/d/a.wxml'] = [$gwx6_XC_17, './packageA/a/d/a.wxml'];
} else {
    __wxAppCode__['packageA/a/d/a.wxml'] = $gwx6_XC_17('./packageA/a/d/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageA/a/d/a.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'bzq,.',
            [1],
            'bzr{background:#fff}\n.',
            [1],
            'bzr{height:60vh;width:100%}\n.',
            [1],
            'bzr.',
            [1],
            'bzs{height:calc(60vh - ',
            [0, 138],
            ')}\n.',
            [1],
            'bzr .',
            [1],
            'l_{height:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'bzr .',
            [1],
            'bzj{background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';margin:0 auto;padding:',
            [0, 24],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'bzr .',
            [1],
            'bzj .',
            [1],
            'bzt{align-items:center;color:#151516;display:flex;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'bzr .',
            [1],
            'bzj .',
            [1],
            'bzt:not(:first-child){margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'bzr .',
            [1],
            'bzj .',
            [1],
            'bzt .',
            [1],
            'bzu{color:#58595b;width:',
            [0, 188],
            '}\n.',
            [1],
            'bzr .',
            [1],
            'bzj .',
            [1],
            'bzt .',
            [1],
            'vx{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 442],
            '}\n.',
            [1],
            'bzr .',
            [1],
            'h9{background:#f5f5f5;height:',
            [0, 16],
            ';margin-top:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'bzr .',
            [1],
            'beq{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 132],
            ';margin:0 auto;width:',
            [0, 686],
            '}\n.',
            [1],
            'bzr .',
            [1],
            'beq .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 70],
            ';width:',
            [0, 70],
            '}\n.',
            [1],
            'bzr .',
            [1],
            'beq .',
            [1],
            'q4{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'bzr .',
            [1],
            'beq .',
            [1],
            'q4 .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 36],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 560],
            '}\n.',
            [1],
            'bzr .',
            [1],
            'beq .',
            [1],
            'q4 .',
            [1],
            'd1{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'bzr .',
            [1],
            'tt{height:',
            [0, 540],
            '}\n.',
            [1],
            'jr{background:#fff;border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            '}\n.',
            [1],
            'jr .',
            [1],
            'bzv{align-items:center;border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:1;width:',
            [0, 702],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageA/a/d/a.wxss:1:1)',
        {
            path: './packageA/a/d/a.wxss'
        }
    );
}
