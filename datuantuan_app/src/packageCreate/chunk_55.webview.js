$gwx10_XC_51 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_51 || [];
        function gz$gwx10_XC_51_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '会员折扣范围设置']);
                Z([3, 'd8s']);
                Z([3, 'handleChangeType']);
                Z([3, 'h9']);
                Z([[6], [[7], [3, 'VIP_DISCOUNT_GOODS_RANGE_TYPE']], [3, 'ALL']]);
                Z([3, 't']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isLotteryChain']],
                        [1, '抽奖商品参与会员折扣'],
                        [1, '全部商品参与会员折扣']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'vipDiscountGoodsRangeType']],
                    [[6], [[7], [3, 'VIP_DISCOUNT_GOODS_RANGE_TYPE']], [3, 'ALL']]
                ]);
                Z([3, 'vr']);
                Z(z[3]);
                Z(z[4]);
                Z([[6], [[7], [3, 'VIP_DISCOUNT_GOODS_RANGE_TYPE']], [3, 'NO']]);
                Z(z[6]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isLotteryChain']],
                        [1, '抽奖商品不参与会员折扣'],
                        [1, '全部商品均不参与会员折扣']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'vipDiscountGoodsRangeType']],
                    [[6], [[7], [3, 'VIP_DISCOUNT_GOODS_RANGE_TYPE']], [3, 'NO']]
                ]);
                Z(z[9]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLotteryChain']]
                ]);
                Z([3, 'handleAddGoods']);
                Z(z[4]);
                Z([3, 'left']);
                Z(z[6]);
                Z([3, '部分商品不参与会员折扣']);
                Z([3, 'd8t']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'selectedGoodsList']], [3, 'length']],
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [1, '已选'],
                                [[6], [[7], [3, 'selectedGoodsList']], [3, 'length']]
                            ],
                            [1, '件商品']
                        ],
                        [1, '去选择商品']
                    ]
                ]);
                Z([3, 'd']);
                Z([
                    [2, '==='],
                    [[7], [3, 'vipDiscountGoodsRangeType']],
                    [[6], [[7], [3, 'VIP_DISCOUNT_GOODS_RANGE_TYPE']], [3, 'PART']]
                ]);
                Z(z[9]);
                Z([3, 's-']);
                Z([3, 'onConfirm']);
                Z([3, 'zw']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_51 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_51 = true;
        var x = ['./packageCreate/pages/ignoreVipSetting/ignoreVipSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_51_1();
            var o62F = _n('r');
            _rz(z, o62F, 'style', 0, e, s, gg);
            var c72F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o62F, c72F);
            var o82F = _n('v');
            _rz(z, o82F, 'class', 2, e, s, gg);
            var a02F = _mz(z, 'v', ['bindtap', 3, 'class', 1, 'data-type', 2], [], e, s, gg);
            var eB3F = _n('v');
            _rz(z, eB3F, 'class', 6, e, s, gg);
            var bC3F = _oz(z, 7, e, s, gg);
            _(eB3F, bC3F);
            _(a02F, eB3F);
            var tA3F = _v();
            _(a02F, tA3F);
            if (_oz(z, 8, e, s, gg)) {
                tA3F.wxVkey = 1;
                var oD3F = _n('v');
                _rz(z, oD3F, 'class', 9, e, s, gg);
                _(tA3F, oD3F);
            }
            tA3F.wxXCkey = 1;
            _(o82F, a02F);
            var xE3F = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-type', 2], [], e, s, gg);
            var fG3F = _n('v');
            _rz(z, fG3F, 'class', 13, e, s, gg);
            var cH3F = _oz(z, 14, e, s, gg);
            _(fG3F, cH3F);
            _(xE3F, fG3F);
            var oF3F = _v();
            _(xE3F, oF3F);
            if (_oz(z, 15, e, s, gg)) {
                oF3F.wxVkey = 1;
                var hI3F = _n('v');
                _rz(z, hI3F, 'class', 16, e, s, gg);
                _(oF3F, hI3F);
            }
            oF3F.wxXCkey = 1;
            _(o82F, xE3F);
            var l92F = _v();
            _(o82F, l92F);
            if (_oz(z, 17, e, s, gg)) {
                l92F.wxVkey = 1;
                var oJ3F = _mz(z, 'v', ['bindtap', 18, 'class', 1], [], e, s, gg);
                var oL3F = _n('v');
                _rz(z, oL3F, 'class', 20, e, s, gg);
                var lM3F = _n('v');
                _rz(z, lM3F, 'class', 21, e, s, gg);
                var aN3F = _oz(z, 22, e, s, gg);
                _(lM3F, aN3F);
                _(oL3F, lM3F);
                var tO3F = _n('v');
                _rz(z, tO3F, 'class', 23, e, s, gg);
                var eP3F = _n('text');
                var bQ3F = _oz(z, 24, e, s, gg);
                _(eP3F, bQ3F);
                _(tO3F, eP3F);
                var oR3F = _n('text');
                _rz(z, oR3F, 'class', 25, e, s, gg);
                _(tO3F, oR3F);
                _(oL3F, tO3F);
                _(oJ3F, oL3F);
                var cK3F = _v();
                _(oJ3F, cK3F);
                if (_oz(z, 26, e, s, gg)) {
                    cK3F.wxVkey = 1;
                    var xS3F = _n('v');
                    _rz(z, xS3F, 'class', 27, e, s, gg);
                    _(cK3F, xS3F);
                }
                cK3F.wxXCkey = 1;
                _(l92F, oJ3F);
            }
            var oT3F = _n('t');
            _(o82F, oT3F);
            var fU3F = _n('v');
            _rz(z, fU3F, 'class', 28, e, s, gg);
            var cV3F = _mz(z, 'v', ['bindtap', 29, 'class', 1], [], e, s, gg);
            var hW3F = _oz(z, 31, e, s, gg);
            _(cV3F, hW3F);
            _(fU3F, cV3F);
            var oX3F = _n('t');
            _(fU3F, oX3F);
            _(o82F, fU3F);
            l92F.wxXCkey = 1;
            _(o62F, o82F);
            _(r, o62F);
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
                g = '$gwx10_XC_51';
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
    $gwx10_XC_51();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/ignoreVipSetting/ignoreVipSetting.wxml'] = [$gwx10_XC_51, './packageCreate/pages/ignoreVipSetting/ignoreVipSetting.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/ignoreVipSetting/ignoreVipSetting.wxml'] = $gwx10_XC_51('./packageCreate/pages/ignoreVipSetting/ignoreVipSetting.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/ignoreVipSetting/ignoreVipSetting.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'd8s{padding-bottom:',
            [0, 138],
            '}\n.',
            [1],
            'h9{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 30],
            ';justify-content:space-between;line-height:1;min-height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'h9:last-child{border-bottom:none}\n.',
            [1],
            'h9 .',
            [1],
            'd8t{align-items:center;color:#58595b;display:flex;padding-bottom:',
            [0, 32],
            '}\n.',
            [1],
            'h9 .',
            [1],
            'vr{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/bb41.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 44],
            ';width:',
            [0, 44],
            '}\n.',
            [1],
            'h9 .',
            [1],
            't{padding:',
            [0, 32],
            ' 0}\n.',
            [1],
            's-{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;position:fixed;width:100%;z-index:10}\n.',
            [1],
            'zw{background-color:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';line-height:',
            [0, 90],
            ';margin:',
            [0, 24],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './packageCreate/pages/ignoreVipSetting/ignoreVipSetting.wxss'
        }
    );
}
