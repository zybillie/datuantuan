$gwx7_XC_14 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_14 || [];
        function gz$gwx7_XC_14_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '明星团发货即将超时']);
                Z([
                    [2, '||'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'orderList']], [3, 'length']],
                        [1, 0]
                    ],
                    [[7], [3, 'starOrdertotal']]
                ]);
                Z([3, 'be5']);
                Z([3, 'bj3']);
                Z([3, 't']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/dc4c.png.slim.png']);
                Z([3, '订单数：']);
                Z([a, [[7], [3, 'starOrdertotal']]]);
                Z([3, 'lq']);
                Z([3, '即将超过72小时发货，请尽快处理，']);
                Z([3, '避免逾期扣款']);
                Z([3, 'aj6']);
                Z([3, 'ub']);
                Z([3, 'loadMoreOrderList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isFetching']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '>'],
                        [[6], [[7], [3, 'orderList']], [3, 'length']],
                        [1, 0]
                    ],
                    [1, '没有更多了'],
                    [1, '']
                ]);
                Z([1, 1000]);
                Z([[7], [3, 'orderList']]);
                Z([3, 'parentOrderSn']);
                Z([3, 'updateListItem']);
                Z([3, 'updateListItemWithData']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([3, 'item-wrap']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isFetching']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '当前暂无发货即将超时订单']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_14 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_14 = true;
        var x = ['./packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_14_1();
            var l1EB = _n('r');
            _rz(z, l1EB, 'style', 0, e, s, gg);
            var t3EB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(l1EB, t3EB);
            var a2EB = _v();
            _(l1EB, a2EB);
            if (_oz(z, 2, e, s, gg)) {
                a2EB.wxVkey = 1;
                var e4EB = _n('v');
                _rz(z, e4EB, 'class', 3, e, s, gg);
                var b5EB = _n('v');
                _rz(z, b5EB, 'class', 4, e, s, gg);
                var o6EB = _n('v');
                _rz(z, o6EB, 'class', 5, e, s, gg);
                var x7EB = _n('g');
                _rz(z, x7EB, 'src', 6, e, s, gg);
                _(o6EB, x7EB);
                var o8EB = _oz(z, 7, e, s, gg);
                _(o6EB, o8EB);
                var f9EB = _n('text');
                var c0EB = _oz(z, 8, e, s, gg);
                _(f9EB, c0EB);
                _(o6EB, f9EB);
                _(b5EB, o6EB);
                var hAFB = _n('v');
                _rz(z, hAFB, 'class', 9, e, s, gg);
                var oBFB = _oz(z, 10, e, s, gg);
                _(hAFB, oBFB);
                var cCFB = _n('text');
                var oDFB = _oz(z, 11, e, s, gg);
                _(cCFB, oDFB);
                _(hAFB, cCFB);
                _(b5EB, hAFB);
                _(e4EB, b5EB);
                var lEFB = _n('v');
                _rz(z, lEFB, 'class', 12, e, s, gg);
                var aFFB = _n('v');
                _rz(z, aFFB, 'class', 13, e, s, gg);
                var tGFB = _mz(z, 's', ['bind:loadMore', 14, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var eHFB = _v();
                _(tGFB, eHFB);
                var bIFB = function (xKFB, oJFB, oLFB, gg) {
                    var cNFB = _mz(z, 'b2', ['bind:updateListItem', 21, 'bind:updateListItemWithData', 1, 'index', 2, 'item', 3, 'itemWrapClass', 4], [], xKFB, oJFB, gg);
                    _(oLFB, cNFB);
                    return oLFB;
                };
                eHFB.wxXCkey = 4;
                _2z(z, 19, bIFB, e, s, gg, eHFB, 'item', 'index', 'parentOrderSn');
                _(aFFB, tGFB);
                _(lEFB, aFFB);
                _(e4EB, lEFB);
                _(a2EB, e4EB);
            } else if (_oz(z, 26, e, s, gg)) {
                a2EB.wxVkey = 2;
                var hOFB = _n('v');
                _rz(z, hOFB, 'class', 27, e, s, gg);
                var oPFB = _n('bw');
                _rz(z, oPFB, 'hintText', 28, e, s, gg);
                _(hOFB, oPFB);
                _(a2EB, hOFB);
            }
            var cQFB = _n('an');
            _rz(z, cQFB, 'id', 29, e, s, gg);
            _(l1EB, cQFB);
            a2EB.wxXCkey = 1;
            a2EB.wxXCkey = 3;
            a2EB.wxXCkey = 3;
            _(r, l1EB);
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
                g = '$gwx7_XC_14';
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
    $gwx7_XC_14();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxml'] = [$gwx7_XC_14, './packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxml'];
} else {
    __wxAppCode__['packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxml'] = $gwx7_XC_14('./packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'bj3{background:#fff;padding:',
            [0, 32],
            '}\n.',
            [1],
            'bj3 .',
            [1],
            't{align-items:center;color:#151516;display:flex;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'bj3 .',
            [1],
            't wx-image{height:',
            [0, 32],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 30],
            '}\n.',
            [1],
            'bj3 .',
            [1],
            't wx-text{color:rgba(0,0,0,.7);font-family:ktt-number;font-size:',
            [0, 36],
            ';font-weight:400;line-height:1}\n.',
            [1],
            'bj3 .',
            [1],
            'lq{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'bj3 .',
            [1],
            'lq wx-text{color:#ff6722}\n.',
            [1],
            'aj6 .',
            [1],
            'ub .',
            [1],
            'item-wrap{border-radius:',
            [0, 16],
            ';margin:',
            [0, 24],
            ';overflow:hidden;width:calc(100vw - 2 * ',
            [0, 24],
            ')}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxss:1:496)',
        {
            path: './packageToB/pages/unAppointmentOrderList/unAppointmentOrderList.wxss'
        }
    );
}
