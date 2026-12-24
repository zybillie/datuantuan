$gwx10_XC_46 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_46 || [];
        function gz$gwx10_XC_46_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'goodsPickType']],
                    [[6], [[7], [3, 'GOODS_PICK_TYPE']], [3, 'GROUP_BUY_GOODS_SETTING']]
                ]);
                Z([3, 'b9e']);
                Z([3, 'bt-']);
                Z([3, '选择要设置成拼团的商品']);
                Z([3, 'bua']);
                Z([3, '已设置秒杀等活动的商品不在以下列表中']);
                Z([
                    [2, '==='],
                    [[7], [3, 'goodsPickType']],
                    [[6], [[7], [3, 'GOODS_PICK_TYPE']], [3, 'IGNORE_VIP_DISCOUNT']]
                ]);
                Z(z[3]);
                Z(z[4]);
                Z([3, '选择不参与会员折扣的商品']);
                Z([3, 'a4-']);
                Z([3, 's-']);
                Z([3, 'onBtnConfirm']);
                Z([3, 'zw']);
                Z([
                    a,
                    [3, '确定'],
                    [
                        [2, '?:'],
                        [
                            [2, '>'],
                            [[7], [3, 'selectedCnt']],
                            [1, 0]
                        ],
                        [
                            [2, '+'],
                            [
                                [2, '+'],
                                [1, '('],
                                [[7], [3, 'selectedCnt']]
                            ],
                            [1, ')']
                        ],
                        [1, '']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_46 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_46 = true;
        var x = ['./packageCreate/pages/goodsPicker/goodsPicker.wxml', '../../e/e/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_46_1();
            var lWSF = _n('r');
            _rz(z, lWSF, 'style', 0, e, s, gg);
            var aXSF = e_[x[0]].j;
            var eZSF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lWSF, eZSF);
            var tYSF = _v();
            _(lWSF, tYSF);
            if (_oz(z, 2, e, s, gg)) {
                tYSF.wxVkey = 1;
                var b1SF = _n('v');
                _rz(z, b1SF, 'class', 3, e, s, gg);
                var o2SF = _n('v');
                _rz(z, o2SF, 'class', 4, e, s, gg);
                var x3SF = _oz(z, 5, e, s, gg);
                _(o2SF, x3SF);
                _(b1SF, o2SF);
                var o4SF = _n('v');
                _rz(z, o4SF, 'class', 6, e, s, gg);
                var f5SF = _oz(z, 7, e, s, gg);
                _(o4SF, f5SF);
                _(b1SF, o4SF);
                _(tYSF, b1SF);
            } else if (_oz(z, 8, e, s, gg)) {
                tYSF.wxVkey = 2;
                var c6SF = _n('v');
                _rz(z, c6SF, 'class', 9, e, s, gg);
                var h7SF = _n('v');
                _rz(z, h7SF, 'class', 10, e, s, gg);
                var o8SF = _oz(z, 11, e, s, gg);
                _(h7SF, o8SF);
                _(c6SF, h7SF);
                _(tYSF, c6SF);
            }
            _ic(x[1], e_, x[0], e, s, lWSF, gg);
            var c9SF = _n('v');
            _rz(z, c9SF, 'class', 12, e, s, gg);
            _(lWSF, c9SF);
            var o0SF = _n('t');
            _(lWSF, o0SF);
            var lATF = _n('v');
            _rz(z, lATF, 'class', 13, e, s, gg);
            var aBTF = _mz(z, 'v', ['bindtap', 14, 'class', 1], [], e, s, gg);
            var tCTF = _oz(z, 16, e, s, gg);
            _(aBTF, tCTF);
            _(lATF, aBTF);
            var eDTF = _n('t');
            _(lATF, eDTF);
            _(lWSF, lATF);
            tYSF.wxXCkey = 1;
            aXSF.pop();
            _(r, lWSF);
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
                g = '$gwx10_XC_46';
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
    $gwx10_XC_46();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/goodsPicker/goodsPicker.wxml'] = [$gwx10_XC_46, './packageCreate/pages/goodsPicker/goodsPicker.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/goodsPicker/goodsPicker.wxml'] = $gwx10_XC_46('./packageCreate/pages/goodsPicker/goodsPicker.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/goodsPicker/goodsPicker.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'b9e{background-color:#fff;padding:',
            [0, 32],
            '}\n.',
            [1],
            'bt-{color:#151516;font-size:',
            [0, 30],
            ';font-weight:500}\n.',
            [1],
            'bt-,.',
            [1],
            'bua{line-height:',
            [0, 40],
            '}\n.',
            [1],
            'bua{color:#58595b;font-size:',
            [0, 28],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'a61{background:#fff;box-shadow:0 -1px 0 0 rgba(0,0,0,.03);display:flex;padding:',
            [0, 32],
            ' ',
            [0, 36],
            ' ',
            [0, 36],
            ' ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'a61 .',
            [1],
            'left{margin-top:',
            [0, 74],
            '}\n.',
            [1],
            'a61 .',
            [1],
            'right{margin-left:',
            [0, 24],
            ';width:',
            [0, 622],
            '}\n.',
            [1],
            'a61 .',
            [1],
            'dpi{background-color:var(--theme-color-green,#07c160);border-bottom-right-radius:',
            [0, 4],
            ';border-top-left-radius:',
            [0, 4],
            ';color:#fff;font-size:',
            [0, 24],
            ';height:',
            [0, 32],
            ';left:',
            [0, 92],
            ';line-height:',
            [0, 32],
            ';padding:0 ',
            [0, 4],
            ';position:absolute;text-align:center;top:',
            [0, 32],
            '}\n.',
            [1],
            'dpj{color:#9c9c9c!important;font-size:',
            [0, 26],
            '!important;height:',
            [0, 36],
            '!important;line-height:',
            [0, 36],
            '!important;margin:',
            [0, 24],
            ' 0 ',
            [0, 28],
            ';padding:0!important}\n.',
            [1],
            'a4-{height:',
            [0, 138],
            '}\n.',
            [1],
            's-{background:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;position:fixed;width:100%}\n.',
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
            path: './packageCreate/pages/goodsPicker/goodsPicker.wxss'
        }
    );
}
