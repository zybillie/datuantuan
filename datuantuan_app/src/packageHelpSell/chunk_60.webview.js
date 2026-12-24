$gwx19_XC_57 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_57 || [];
        function gz$gwx19_XC_57_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_57_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_57_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_57_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'crowdName']]);
                Z([3, 'b69']);
                Z([3, 'apx']);
                Z([3, 't']);
                Z([a, [[7], [3, 'crowdName']]]);
                Z([a, [3, '(共'], [[7], [3, 'crowdCnt']], [3, '人)']]);
                Z([3, 'dl']);
                Z([a, [[7], [3, 'crowdDesc']]]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadMoreList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'listData']]);
                Z([3, 'index']);
                Z([3, 'navToDetail']);
                Z([3, 'ctl']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'gn']);
                Z([3, 'ahj']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([[6], [[7], [3, 'item']], [3, 'isSubscribed']]);
                Z([3, 'abm']);
                Z([3, '订']);
                Z([3, 'bbm']);
                Z([a, [3, '帮卖订单数 '], [[6], [[7], [3, 'item']], [3, 'helpSellOrderCnt']]]);
                Z([a, [3, '成员 '], [[6], [[7], [3, 'item']], [3, 'memberCnt']]]);
                Z([a, [3, '佣金 ¥'], [[6], [[7], [3, 'item']], [3, 'commissionIn']]]);
                Z(z[29]);
                Z([a, [3, '帮卖金额 ¥'], [[6], [[7], [3, 'item']], [3, 'helpSellOrderAmt']]]);
                Z([a, [3, '帮卖退款金额 ¥'], [[6], [[7], [3, 'item']], [3, 'helpSellRefundAmt']]]);
                Z([3, 'goToChat']);
                Z(z[19]);
                Z([3, 'wx/8a51']);
                Z([3, 'a13']);
                Z([1, false]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'listData']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无数据']);
                Z([3, 'handleToCreate']);
                Z([3, '创建运营计划']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_57_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_57_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_57 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_57 = true;
        var x = ['./packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_57_1();
            var bS0D = _n('r');
            _rz(z, bS0D, 'style', 0, e, s, gg);
            var xU0D = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bS0D, xU0D);
            var oV0D = _n('v');
            _rz(z, oV0D, 'class', 2, e, s, gg);
            var cX0D = _n('v');
            _rz(z, cX0D, 'class', 3, e, s, gg);
            var hY0D = _n('v');
            _rz(z, hY0D, 'class', 4, e, s, gg);
            var oZ0D = _n('text');
            var c10D = _oz(z, 5, e, s, gg);
            _(oZ0D, c10D);
            _(hY0D, oZ0D);
            var o20D = _oz(z, 6, e, s, gg);
            _(hY0D, o20D);
            _(cX0D, hY0D);
            var l30D = _n('v');
            _rz(z, l30D, 'class', 7, e, s, gg);
            var a40D = _oz(z, 8, e, s, gg);
            _(l30D, a40D);
            _(cX0D, l30D);
            _(oV0D, cX0D);
            var fW0D = _v();
            _(oV0D, fW0D);
            if (_oz(z, 9, e, s, gg)) {
                fW0D.wxVkey = 1;
                var t50D = _mz(z, 's', ['bind:loadMore', 10, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var e60D = _v();
                _(t50D, e60D);
                var b70D = function (x90D, o80D, o00D, gg) {
                    var cBAE = _mz(z, 'v', ['catchtap', 17, 'class', 1, 'data-user-no', 2], [], x90D, o80D, gg);
                    var hCAE = _mz(z, 'j', ['externalClass', 20, 'src', 1], [], x90D, o80D, gg);
                    _(cBAE, hCAE);
                    var oDAE = _n('v');
                    _rz(z, oDAE, 'class', 22, x90D, o80D, gg);
                    var cEAE = _n('v');
                    _rz(z, cEAE, 'class', 23, x90D, o80D, gg);
                    var lGAE = _n('v');
                    _rz(z, lGAE, 'class', 24, x90D, o80D, gg);
                    var aHAE = _oz(z, 25, x90D, o80D, gg);
                    _(lGAE, aHAE);
                    _(cEAE, lGAE);
                    var oFAE = _v();
                    _(cEAE, oFAE);
                    if (_oz(z, 26, x90D, o80D, gg)) {
                        oFAE.wxVkey = 1;
                        var tIAE = _n('v');
                        _rz(z, tIAE, 'class', 27, x90D, o80D, gg);
                        var eJAE = _oz(z, 28, x90D, o80D, gg);
                        _(tIAE, eJAE);
                        _(oFAE, tIAE);
                    }
                    oFAE.wxXCkey = 1;
                    _(oDAE, cEAE);
                    var bKAE = _n('v');
                    _rz(z, bKAE, 'class', 29, x90D, o80D, gg);
                    var oLAE = _n('v');
                    var xMAE = _oz(z, 30, x90D, o80D, gg);
                    _(oLAE, xMAE);
                    _(bKAE, oLAE);
                    var oNAE = _n('v');
                    var fOAE = _oz(z, 31, x90D, o80D, gg);
                    _(oNAE, fOAE);
                    _(bKAE, oNAE);
                    var cPAE = _n('v');
                    var hQAE = _oz(z, 32, x90D, o80D, gg);
                    _(cPAE, hQAE);
                    _(bKAE, cPAE);
                    _(oDAE, bKAE);
                    var oRAE = _n('v');
                    _rz(z, oRAE, 'class', 33, x90D, o80D, gg);
                    var cSAE = _n('v');
                    var oTAE = _oz(z, 34, x90D, o80D, gg);
                    _(cSAE, oTAE);
                    _(oRAE, cSAE);
                    var lUAE = _n('v');
                    var aVAE = _oz(z, 35, x90D, o80D, gg);
                    _(lUAE, aVAE);
                    _(oRAE, lUAE);
                    _(oDAE, oRAE);
                    _(cBAE, oDAE);
                    var tWAE = _mz(z, 'a', ['catchtap', 36, 'data-user-no', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], x90D, o80D, gg);
                    _(cBAE, tWAE);
                    _(o00D, cBAE);
                    return o00D;
                };
                e60D.wxXCkey = 4;
                _2z(z, 15, b70D, e, s, gg, e60D, 'item', 'index', 'index');
                _(fW0D, t50D);
            }
            fW0D.wxXCkey = 1;
            fW0D.wxXCkey = 3;
            _(bS0D, oV0D);
            var oT0D = _v();
            _(bS0D, oT0D);
            if (_oz(z, 41, e, s, gg)) {
                oT0D.wxVkey = 1;
                var eXAE = _n('v');
                _rz(z, eXAE, 'class', 42, e, s, gg);
                var bYAE = _n('bw');
                _rz(z, bYAE, 'hintText', 43, e, s, gg);
                _(eXAE, bYAE);
                _(oT0D, eXAE);
            }
            var oZAE = _mz(z, 'hw', ['bind:confirm', 44, 'okText', 1], [], e, s, gg);
            _(bS0D, oZAE);
            oT0D.wxXCkey = 1;
            oT0D.wxXCkey = 3;
            _(r, bS0D);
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
                g = '$gwx19_XC_57';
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
    $gwx19_XC_57();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxml'] = [
        $gwx19_XC_57,
        './packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxml'] = $gwx19_XC_57(
        './packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'b69{background:#fff}\n.',
            [1],
            'b69 .',
            [1],
            'apx{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;padding:',
            [0, 32],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'apx .',
            [1],
            't{margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'apx .',
            [1],
            't wx-text{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'b69 .',
            [1],
            'ctl{align-items:flex-start;border-top:1px solid rgba(0,0,0,.03);display:flex;padding:',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'b69 .',
            [1],
            'ctl .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 80],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'ctl .',
            [1],
            'gn{margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'ctl .',
            [1],
            'gn .',
            [1],
            'ahj{align-items:center;display:flex}\n.',
            [1],
            'b69 .',
            [1],
            'ctl .',
            [1],
            'gn .',
            [1],
            'ahj .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 40],
            ';max-width:',
            [0, 430],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'b69 .',
            [1],
            'ctl .',
            [1],
            'gn .',
            [1],
            'ahj .',
            [1],
            'abm{background:rgba(7,193,96,.16);border-radius:',
            [0, 4],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 20],
            ';height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-left:',
            [0, 8],
            ';padding:0 ',
            [0, 4],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'ctl .',
            [1],
            'gn .',
            [1],
            'bbm{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'ctl .',
            [1],
            'gn .',
            [1],
            'bbm wx-v,.',
            [1],
            'b69 .',
            [1],
            'ctl .',
            [1],
            'gn .',
            [1],
            'bbm wx-view{margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'b69 .',
            [1],
            'ctl .',
            [1],
            'gn .',
            [1],
            'bbm wx-v:first-child,.',
            [1],
            'b69 .',
            [1],
            'ctl .',
            [1],
            'gn .',
            [1],
            'bbm wx-view:first-child{margin-left:0}\n.',
            [1],
            'b69 .',
            [1],
            'ctl .',
            [1],
            'a13{height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 32],
            ';top:',
            [0, 28],
            ';width:',
            [0, 48],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxss:1:1093)',
        {
            path: './packageHelpSell/pages/helpSellerOperationGrouper/helpSellerOperationGrouper.wxss'
        }
    );
}
