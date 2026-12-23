$gwx19_XC_61 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_61 || [];
        function gz$gwx19_XC_61_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_61_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_61_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_61_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '帮卖团长分析']);
                Z([[6], [[7], [3, 'helpSellerList']], [3, 'length']]);
                Z([3, 'exs']);
                Z([3, 'c24']);
                Z([3, 'ext']);
                Z([3, '排名/团长']);
                Z(z[5]);
                Z([3, '支付金额/退款']);
                Z(z[5]);
                Z([3, '帮卖佣金']);
                Z([3, 'getRankStat']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '没有更多了～']);
                Z([1, 200]);
                Z([[7], [3, 'helpSellerList']]);
                Z([3, 'index']);
                Z([3, 'nvToHelpSellerCommissionDetail']);
                Z([3, 'ack']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([3, 'exu']);
                Z([
                    [2, '<'],
                    [[7], [3, 'index']],
                    [1, 3]
                ]);
                Z([
                    a,
                    [3, 'exv __'],
                    [
                        [2, '+'],
                        [1, 'rank-'],
                        [[6], [[7], [3, 'item']], [3, 'rankNo']]
                    ]
                ]);
                Z([3, 'exv']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'rankNo']]]);
                Z([3, 'left']);
                Z([3, 'gotoCaptainPage']);
                Z(z[21]);
                Z([3, 'exw']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'right']);
                Z([3, 'exx']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([[6], [[7], [3, 'item']], [3, 'remark']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'remark']]]);
                Z([3, 'exy']);
                Z([3, 'elu']);
                Z([a, [3, '¥'], [[6], [[7], [3, 'item']], [3, 'sellAmountYuan']]]);
                Z([3, 'ry']);
                Z([a, [3, '退¥'], [[6], [[7], [3, 'item']], [3, 'refundAmountYuan']]]);
                Z([3, 'exz']);
                Z([a, z[39][1], [[6], [[7], [3, 'item']], [3, 'commissionYuan']], [3, ' ']]);
                Z([3, 'asx']);
                Z([3, 'ex0']);
                Z([3, '暂无数据']);
                Z([3, 'default']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_61_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_61_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_61 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_61 = true;
        var x = ['./packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_61_1();
            var oVEE = _n('r');
            _rz(z, oVEE, 'style', 0, e, s, gg);
            var oXEE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oVEE, oXEE);
            var xWEE = _v();
            _(oVEE, xWEE);
            if (_oz(z, 2, e, s, gg)) {
                xWEE.wxVkey = 1;
                var fYEE = _n('v');
                _rz(z, fYEE, 'class', 3, e, s, gg);
                var cZEE = _n('v');
                _rz(z, cZEE, 'class', 4, e, s, gg);
                var h1EE = _n('text');
                _rz(z, h1EE, 'class', 5, e, s, gg);
                var o2EE = _oz(z, 6, e, s, gg);
                _(h1EE, o2EE);
                _(cZEE, h1EE);
                var c3EE = _n('text');
                _rz(z, c3EE, 'class', 7, e, s, gg);
                var o4EE = _oz(z, 8, e, s, gg);
                _(c3EE, o4EE);
                _(cZEE, c3EE);
                var l5EE = _n('text');
                _rz(z, l5EE, 'class', 9, e, s, gg);
                var a6EE = _oz(z, 10, e, s, gg);
                _(l5EE, a6EE);
                _(cZEE, l5EE);
                _(fYEE, cZEE);
                var t7EE = _mz(z, 's', ['bind:loadMore', 11, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var e8EE = _v();
                _(t7EE, e8EE);
                var b9EE = function (xAFE, o0EE, oBFE, gg) {
                    var cDFE = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-user-no', 2], [], xAFE, o0EE, gg);
                    var hEFE = _n('v');
                    _rz(z, hEFE, 'class', 22, xAFE, o0EE, gg);
                    var oFFE = _v();
                    _(hEFE, oFFE);
                    if (_oz(z, 23, xAFE, o0EE, gg)) {
                        oFFE.wxVkey = 1;
                        var cGFE = _n('v');
                        _rz(z, cGFE, 'class', 24, xAFE, o0EE, gg);
                        _(oFFE, cGFE);
                    } else {
                        oFFE.wxVkey = 2;
                        var oHFE = _n('v');
                        _rz(z, oHFE, 'class', 25, xAFE, o0EE, gg);
                        var lIFE = _oz(z, 26, xAFE, o0EE, gg);
                        _(oHFE, lIFE);
                        _(oFFE, oHFE);
                    }
                    var aJFE = _n('v');
                    _rz(z, aJFE, 'class', 27, xAFE, o0EE, gg);
                    var tKFE = _mz(z, 'j', ['catchtap', 28, 'data-user-no', 1, 'externalClass', 2, 'src', 3], [], xAFE, o0EE, gg);
                    _(aJFE, tKFE);
                    _(hEFE, aJFE);
                    var eLFE = _n('v');
                    _rz(z, eLFE, 'class', 32, xAFE, o0EE, gg);
                    var bMFE = _n('v');
                    _rz(z, bMFE, 'class', 33, xAFE, o0EE, gg);
                    var xOFE = _oz(z, 34, xAFE, o0EE, gg);
                    _(bMFE, xOFE);
                    var oNFE = _v();
                    _(bMFE, oNFE);
                    if (_oz(z, 35, xAFE, o0EE, gg)) {
                        oNFE.wxVkey = 1;
                        var oPFE = _n('text');
                        var fQFE = _oz(z, 36, xAFE, o0EE, gg);
                        _(oPFE, fQFE);
                        _(oNFE, oPFE);
                    }
                    oNFE.wxXCkey = 1;
                    _(eLFE, bMFE);
                    _(hEFE, eLFE);
                    oFFE.wxXCkey = 1;
                    _(cDFE, hEFE);
                    var cRFE = _n('v');
                    _rz(z, cRFE, 'class', 37, xAFE, o0EE, gg);
                    var hSFE = _n('v');
                    _rz(z, hSFE, 'class', 38, xAFE, o0EE, gg);
                    var oTFE = _oz(z, 39, xAFE, o0EE, gg);
                    _(hSFE, oTFE);
                    _(cRFE, hSFE);
                    var cUFE = _n('v');
                    _rz(z, cUFE, 'class', 40, xAFE, o0EE, gg);
                    var oVFE = _oz(z, 41, xAFE, o0EE, gg);
                    _(cUFE, oVFE);
                    _(cRFE, cUFE);
                    _(cDFE, cRFE);
                    var lWFE = _n('v');
                    _rz(z, lWFE, 'class', 42, xAFE, o0EE, gg);
                    var aXFE = _oz(z, 43, xAFE, o0EE, gg);
                    _(lWFE, aXFE);
                    var tYFE = _n('v');
                    _rz(z, tYFE, 'class', 44, xAFE, o0EE, gg);
                    _(lWFE, tYFE);
                    _(cDFE, lWFE);
                    _(oBFE, cDFE);
                    return oBFE;
                };
                e8EE.wxXCkey = 4;
                _2z(z, 17, b9EE, e, s, gg, e8EE, 'item', 'index', 'index');
                _(fYEE, t7EE);
                _(xWEE, fYEE);
            } else {
                xWEE.wxVkey = 2;
                var eZFE = _mz(z, 'bw', ['exClsExternalClass', 45, 'hintText', 1, 'type', 2], [], e, s, gg);
                _(xWEE, eZFE);
            }
            xWEE.wxXCkey = 1;
            xWEE.wxXCkey = 3;
            xWEE.wxXCkey = 3;
            _(r, oVEE);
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
                g = '$gwx19_XC_61';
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
    $gwx19_XC_61();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxml'] = [$gwx19_XC_61, './packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxml'] = $gwx19_XC_61('./packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'exs .',
            [1],
            'c24{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 32],
            ';height:',
            [0, 80],
            ';justify-content:flex-start;width:100%}\n.',
            [1],
            'exs .',
            [1],
            'c24 .',
            [1],
            'ext{color:#9c9c9c;flex:1;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';text-align:center}\n.',
            [1],
            'exs .',
            [1],
            'ack{align-items:center;background-color:#fff;color:#151516;display:flex;font-size:',
            [0, 28],
            ';justify-content:flex-start;line-height:',
            [0, 92],
            ';overflow:hidden;padding:',
            [0, 22],
            ' 0;position:relative;width:100%}\n.',
            [1],
            'exs .',
            [1],
            'ack:not(:first-child)::after{background-color:rgba(0,0,0,.03);content:"";display:block;height:1px;left:',
            [0, 72],
            ';position:absolute;top:0;width:100%}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exu{align-items:center;display:flex;flex:1;position:relative;width:33.3333%}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exu .',
            [1],
            'exv{color:#58595b;font-size:',
            [0, 32],
            ';height:',
            [0, 48],
            ';left:',
            [0, 12],
            ';line-height:',
            [0, 48],
            ';position:absolute;text-align:center;top:50%;transform:translate(0,-50%);width:',
            [0, 48],
            '}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exu .',
            [1],
            'exv.',
            [1],
            '__rank-1{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/2444.png.slim.png")}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exu .',
            [1],
            'exv.',
            [1],
            '__rank-1,.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exu .',
            [1],
            'exv.',
            [1],
            '__rank-2{background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exu .',
            [1],
            'exv.',
            [1],
            '__rank-2{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/e04e.png.slim.png")}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exu .',
            [1],
            'exv.',
            [1],
            '__rank-3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/971b.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exu .',
            [1],
            'left{border-radius:',
            [0, 4],
            ';flex:none;height:',
            [0, 48],
            ';margin-left:',
            [0, 72],
            ';overflow:hidden;width:',
            [0, 48],
            '}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exu .',
            [1],
            'left .',
            [1],
            'exw{height:100%;width:100%}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exu .',
            [1],
            'left .',
            [1],
            'exw wx-image{display:block}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exu .',
            [1],
            'right{line-height:1;padding-left:',
            [0, 16],
            '}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exu .',
            [1],
            'right .',
            [1],
            'exx{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 112],
            '}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exy{flex:1;text-align:center;width:33.3333%}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exy .',
            [1],
            'elu{color:#151516;font-size:',
            [0, 32],
            ';line-height:',
            [0, 32],
            '}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exy .',
            [1],
            'ry{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 28],
            ';padding-top:',
            [0, 8],
            '}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exz{color:#151516;flex:1;font-size:',
            [0, 32],
            ';line-height:1;line-height:',
            [0, 32],
            ';position:relative;text-align:center;width:33.3333%}\n.',
            [1],
            'exs .',
            [1],
            'ack .',
            [1],
            'exz .',
            [1],
            'asx{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d76f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 22],
            ';position:absolute;right:',
            [0, 28],
            ';top:50%;transform:translate(0,-50%);width:',
            [0, 12],
            '}\n.',
            [1],
            'ex0{background-color:#fff;position:fixed!important}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxss:1:1670)',
        {
            path: './packageHelpSell/pages/helpSellerRankList/helpSellerRankList.wxss'
        }
    );
}
