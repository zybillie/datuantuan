$gwx4_XC_39 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_39 || [];
        function gz$gwx4_XC_39_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_39_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_39_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_39_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, 'bl0']);
                Z([3, 'body']);
                Z([3, 'm7']);
                Z([3, 'h-']);
                Z([3, 'fo']);
                Z([3, 't']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'couponType']],
                            [[6], [[7], [3, 'PROMOTION_TYPE']], [3, 'NEW_COMMER']]
                        ],
                        [1, '本团首单优惠领取详情'],
                        [1, '惊喜红包领取详情']
                    ]
                ]);
                Z(z[0]);
                Z([3, 'g0']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/b2e5']]]);
                Z([3, 'bl1']);
                Z([a, [3, ' 共'], [[7], [3, 'totalNum']], [3, '个，已领']]);
                Z([a, [[7], [3, 'sendNum']]]);
                Z([3, '个 ']);
                Z([[7], [3, 'isReady']]);
                Z([3, 'l6']);
                Z([[6], [[7], [3, 'receiveList']], [3, 'length']]);
                Z([3, 'lF']);
                Z([[7], [3, 'hasMore']]);
                Z([3, 'transparent']);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'receiveList']]);
                Z([3, 'index']);
                Z([3, 'bl2']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'k3']);
                Z([3, 'bl3']);
                Z([3, 'gn']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickName']]]);
                Z([3, 'd1']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'receiveTime']]]);
                Z([3, 'g5']);
                Z([a, [3, '¥'], [[6], [[7], [3, 'item']], [3, 'couponAmountDesc']]]);
                Z([3, 'tt']);
                Z([3, 'bl4']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/b2f2']]]);
                Z([3, 'acs']);
                Z([3, '暂时无人领取']);
                Z([3, 'lI']);
                Z([3, 'b-']);
                Z([3, '邀请团员领取']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_39_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_39_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_39 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_39 = true;
        var x = ['./activityAsy/a/7/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_39_1();
            var eJKB = _mz(z, 'p', ['bind:close', 0, 'show', 1], [], e, s, gg);
            var bKKB = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var xMKB = _n('v');
            _rz(z, xMKB, 'class', 4, e, s, gg);
            var oNKB = _n('v');
            _rz(z, oNKB, 'class', 5, e, s, gg);
            var fOKB = _n('v');
            _rz(z, fOKB, 'class', 6, e, s, gg);
            var cPKB = _n('text');
            _rz(z, cPKB, 'class', 7, e, s, gg);
            var hQKB = _oz(z, 8, e, s, gg);
            _(cPKB, hQKB);
            _(fOKB, cPKB);
            _(oNKB, fOKB);
            var oRKB = _mz(z, 'v', ['catchtap', 9, 'class', 1], [], e, s, gg);
            var cSKB = _n('g');
            _rz(z, cSKB, 'src', 11, e, s, gg);
            _(oRKB, cSKB);
            _(oNKB, oRKB);
            _(xMKB, oNKB);
            var oTKB = _n('v');
            _rz(z, oTKB, 'class', 12, e, s, gg);
            var lUKB = _oz(z, 13, e, s, gg);
            _(oTKB, lUKB);
            var aVKB = _n('text');
            var tWKB = _oz(z, 14, e, s, gg);
            _(aVKB, tWKB);
            _(oTKB, aVKB);
            var eXKB = _oz(z, 15, e, s, gg);
            _(oTKB, eXKB);
            _(xMKB, oTKB);
            _(bKKB, xMKB);
            var oLKB = _v();
            _(bKKB, oLKB);
            if (_oz(z, 16, e, s, gg)) {
                oLKB.wxVkey = 1;
                var bYKB = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 17], [], e, s, gg);
                var oZKB = _v();
                _(bYKB, oZKB);
                if (_oz(z, 18, e, s, gg)) {
                    oZKB.wxVkey = 1;
                    var x1KB = _mz(z, 's', ['bind:loadMore', 19, 'hasMore', 1, 'noMoreBgColor', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var o2KB = _v();
                    _(x1KB, o2KB);
                    var f3KB = function (h5KB, c4KB, o6KB, gg) {
                        var o8KB = _n('v');
                        _rz(z, o8KB, 'class', 26, h5KB, c4KB, gg);
                        var l9KB = _n('v');
                        _rz(z, l9KB, 'class', 27, h5KB, c4KB, gg);
                        var a0KB = _n('g');
                        _rz(z, a0KB, 'src', 28, h5KB, c4KB, gg);
                        _(l9KB, a0KB);
                        var tALB = _n('v');
                        _rz(z, tALB, 'class', 29, h5KB, c4KB, gg);
                        _(l9KB, tALB);
                        _(o8KB, l9KB);
                        var eBLB = _n('v');
                        _rz(z, eBLB, 'class', 30, h5KB, c4KB, gg);
                        var bCLB = _n('v');
                        _rz(z, bCLB, 'class', 31, h5KB, c4KB, gg);
                        var oDLB = _n('v');
                        _rz(z, oDLB, 'class', 32, h5KB, c4KB, gg);
                        var xELB = _oz(z, 33, h5KB, c4KB, gg);
                        _(oDLB, xELB);
                        _(bCLB, oDLB);
                        var oFLB = _n('v');
                        _rz(z, oFLB, 'class', 34, h5KB, c4KB, gg);
                        var fGLB = _oz(z, 35, h5KB, c4KB, gg);
                        _(oFLB, fGLB);
                        _(bCLB, oFLB);
                        _(eBLB, bCLB);
                        var cHLB = _n('v');
                        _rz(z, cHLB, 'class', 36, h5KB, c4KB, gg);
                        var hILB = _oz(z, 37, h5KB, c4KB, gg);
                        _(cHLB, hILB);
                        _(eBLB, cHLB);
                        _(o8KB, eBLB);
                        _(o6KB, o8KB);
                        return o6KB;
                    };
                    o2KB.wxXCkey = 4;
                    _2z(z, 24, f3KB, e, s, gg, o2KB, 'item', 'index', 'index');
                    _(oZKB, x1KB);
                } else {
                    oZKB.wxVkey = 2;
                    var oJLB = _n('v');
                    _rz(z, oJLB, 'class', 38, e, s, gg);
                    var cKLB = _mz(z, 'g', ['externalClass', 39, 'src', 1], [], e, s, gg);
                    _(oJLB, cKLB);
                    var oLLB = _n('v');
                    _rz(z, oLLB, 'class', 41, e, s, gg);
                    var lMLB = _oz(z, 42, e, s, gg);
                    _(oLLB, lMLB);
                    _(oJLB, oLLB);
                    var aNLB = _mz(z, 'v', ['bind:tap', 43, 'class', 1], [], e, s, gg);
                    var tOLB = _oz(z, 45, e, s, gg);
                    _(aNLB, tOLB);
                    _(oJLB, aNLB);
                    _(oZKB, oJLB);
                }
                oZKB.wxXCkey = 1;
                oZKB.wxXCkey = 3;
                oZKB.wxXCkey = 3;
                _(oLKB, bYKB);
            }
            oLKB.wxXCkey = 1;
            oLKB.wxXCkey = 3;
            _(eJKB, bKKB);
            _(r, eJKB);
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
                g = '$gwx4_XC_39';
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
    $gwx4_XC_39();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/7/a.wxml'] = [$gwx4_XC_39, './activityAsy/a/7/a.wxml'];
} else {
    __wxAppCode__['activityAsy/a/7/a.wxml'] = $gwx4_XC_39('./activityAsy/a/7/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/7/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bl0{background-color:#fff;border-radius:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0 0;padding-bottom:env(safe-area-inset-bottom);width:100%}\n.',
            [1],
            'bl0 .',
            [1],
            'm7{border-bottom:1px solid rgba(0,0,0,.03);height:',
            [0, 144],
            ';padding:',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'bl0 .',
            [1],
            'm7 .',
            [1],
            'g0{border:',
            [0, 26],
            ' solid transparent;position:absolute;right:0;top:0}\n.',
            [1],
            'bl0 .',
            [1],
            'm7 .',
            [1],
            'g0 wx-image{height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'h-{justify-content:space-between}\n.',
            [1],
            'bl0 .',
            [1],
            'h-,.',
            [1],
            'bl0 .',
            [1],
            'h- .',
            [1],
            'fo{align-items:center;display:flex}\n.',
            [1],
            'bl0 .',
            [1],
            'h- .',
            [1],
            'fo .',
            [1],
            't{color:#151516;font-size:',
            [0, 36],
            ';font-weight:bolder;letter-spacing:0;line-height:1;margin-right:',
            [0, 12],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'bl1{color:#9c9c9c;font-size:',
            [0, 28],
            ';margin-top:',
            [0, 10],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'bl1 wx-text{color:#ff6722}\n.',
            [1],
            'bl0 .',
            [1],
            'l6{max-height:72vh;min-height:',
            [0, 652],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'l6 .',
            [1],
            'bl2{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 128],
            ';padding:',
            [0, 24],
            ' 0}\n.',
            [1],
            'bl0 .',
            [1],
            'l6 .',
            [1],
            'bl2 .',
            [1],
            'h{border-radius:',
            [0, 4],
            ';border-radius:',
            [0, 8],
            ';height:',
            [0, 80],
            ';overflow:hidden;position:relative;width:',
            [0, 80],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'l6 .',
            [1],
            'bl2 .',
            [1],
            'h wx-image{height:100%;width:100%}\n.',
            [1],
            'bl0 .',
            [1],
            'l6 .',
            [1],
            'bl2 .',
            [1],
            'h .',
            [1],
            'k3{background-color:rgba(0,0,0,.03);bottom:0;left:0;position:absolute;right:0;top:0}\n.',
            [1],
            'bl0 .',
            [1],
            'l6 .',
            [1],
            'bl2 .',
            [1],
            'bl3{align-items:center;flex:1;margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'l6 .',
            [1],
            'bl2 .',
            [1],
            'bl3,.',
            [1],
            'bl0 .',
            [1],
            'l6 .',
            [1],
            'bl2 .',
            [1],
            'bl3 .',
            [1],
            'gn{display:flex;justify-content:space-between}\n.',
            [1],
            'bl0 .',
            [1],
            'l6 .',
            [1],
            'bl2 .',
            [1],
            'bl3 .',
            [1],
            'gn{flex-direction:column;height:',
            [0, 80],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'l6 .',
            [1],
            'bl2 .',
            [1],
            'bl3 .',
            [1],
            'gn .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 32],
            ';line-height:',
            [0, 32],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'l6 .',
            [1],
            'bl2 .',
            [1],
            'bl3 .',
            [1],
            'gn .',
            [1],
            'd1{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'l6 .',
            [1],
            'bl2 .',
            [1],
            'bl3 .',
            [1],
            'g5{color:#ff6722;font-size:',
            [0, 36],
            ';font-weight:bolder;line-height:',
            [0, 36],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'tt{align-items:center;display:flex;flex-direction:column;justify-content:center;margin-top:',
            [0, 96],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'tt .',
            [1],
            'bl4{height:',
            [0, 260],
            ';width:',
            [0, 260],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'tt .',
            [1],
            'acs{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            '}\n.',
            [1],
            'bl0 .',
            [1],
            'tt .',
            [1],
            'b-{align-items:center;background-color:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;line-height:1;margin-top:',
            [0, 48],
            ';width:',
            [0, 232],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./activityAsy/a/7/a.wxss:1:949)',
        {
            path: './activityAsy/a/7/a.wxss'
        }
    );
}
