$gwx19_XC_24 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_24 || [];
        function gz$gwx19_XC_24_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_24_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_24_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_24_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '帮卖佣金管理']);
                Z([3, 'cmf']);
                Z([3, '帮卖团长佣金到账有10分钟左右延迟，请耐心等待']);
                Z([3, 'eog']);
                Z([3, 'eoh']);
                Z([3, 'o_']);
                Z([3, 'eo']);
                Z([3, '￥']);
                Z([3, 'aa0']);
                Z([a, [[7], [3, 'preCommissionAmount']]]);
                Z([3, 'lj']);
                Z([3, '待发放佣金']);
                Z(z[5]);
                Z(z[6]);
                Z(z[7]);
                Z(z[8]);
                Z(z[9]);
                Z([a, [[7], [3, 'actualCommission']]]);
                Z(z[11]);
                Z([3, '已发放佣金']);
                Z([3, 'navToCommissionToBePay']);
                Z([3, 'eoi eof']);
                Z(z[11]);
                Z([3, '帮卖佣金发放情况']);
                Z([3, 'dd']);
                Z([[7], [3, 'preCommissionAmount']]);
                Z([3, 'a4t']);
                Z([a, z[10][1], [3, '元待发放']]);
                Z([3, 'd7']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_24_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_24_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_24 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_24 = true;
        var x = ['./packageHelpSell/pages/commissionManager/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_24_1();
            var oH3B = _n('r');
            _rz(z, oH3B, 'style', 0, e, s, gg);
            var xI3B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oH3B, xI3B);
            var oJ3B = _n('v');
            _rz(z, oJ3B, 'class', 2, e, s, gg);
            var fK3B = _oz(z, 3, e, s, gg);
            _(oJ3B, fK3B);
            _(oH3B, oJ3B);
            var cL3B = _n('v');
            _rz(z, cL3B, 'class', 4, e, s, gg);
            var hM3B = _n('v');
            _rz(z, hM3B, 'class', 5, e, s, gg);
            var oN3B = _n('v');
            _rz(z, oN3B, 'class', 6, e, s, gg);
            var cO3B = _n('v');
            _rz(z, cO3B, 'class', 7, e, s, gg);
            var oP3B = _oz(z, 8, e, s, gg);
            _(cO3B, oP3B);
            _(oN3B, cO3B);
            var lQ3B = _n('v');
            _rz(z, lQ3B, 'class', 9, e, s, gg);
            var aR3B = _oz(z, 10, e, s, gg);
            _(lQ3B, aR3B);
            _(oN3B, lQ3B);
            _(hM3B, oN3B);
            var tS3B = _n('v');
            _rz(z, tS3B, 'class', 11, e, s, gg);
            var eT3B = _oz(z, 12, e, s, gg);
            _(tS3B, eT3B);
            _(hM3B, tS3B);
            _(cL3B, hM3B);
            var bU3B = _n('v');
            _rz(z, bU3B, 'class', 13, e, s, gg);
            var oV3B = _n('v');
            _rz(z, oV3B, 'class', 14, e, s, gg);
            var xW3B = _n('v');
            _rz(z, xW3B, 'class', 15, e, s, gg);
            var oX3B = _oz(z, 16, e, s, gg);
            _(xW3B, oX3B);
            _(oV3B, xW3B);
            var fY3B = _n('v');
            _rz(z, fY3B, 'class', 17, e, s, gg);
            var cZ3B = _oz(z, 18, e, s, gg);
            _(fY3B, cZ3B);
            _(oV3B, fY3B);
            _(bU3B, oV3B);
            var h13B = _n('v');
            _rz(z, h13B, 'class', 19, e, s, gg);
            var o23B = _oz(z, 20, e, s, gg);
            _(h13B, o23B);
            _(bU3B, h13B);
            _(cL3B, bU3B);
            _(oH3B, cL3B);
            var c33B = _mz(z, 'v', ['bindtap', 21, 'class', 1], [], e, s, gg);
            var o43B = _n('v');
            _rz(z, o43B, 'class', 23, e, s, gg);
            var l53B = _oz(z, 24, e, s, gg);
            _(o43B, l53B);
            _(c33B, o43B);
            var a63B = _n('v');
            _rz(z, a63B, 'class', 25, e, s, gg);
            var t73B = _v();
            _(a63B, t73B);
            if (_oz(z, 26, e, s, gg)) {
                t73B.wxVkey = 1;
                var e83B = _n('v');
                _rz(z, e83B, 'class', 27, e, s, gg);
                var b93B = _oz(z, 28, e, s, gg);
                _(e83B, b93B);
                _(t73B, e83B);
            }
            var o03B = _n('v');
            _rz(z, o03B, 'class', 29, e, s, gg);
            _(a63B, o03B);
            t73B.wxXCkey = 1;
            _(c33B, a63B);
            _(oH3B, c33B);
            _(r, oH3B);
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
                g = '$gwx19_XC_24';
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
    $gwx19_XC_24();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/commissionManager/index.wxml'] = [$gwx19_XC_24, './packageHelpSell/pages/commissionManager/index.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/commissionManager/index.wxml'] = $gwx19_XC_24('./packageHelpSell/pages/commissionManager/index.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/commissionManager/index.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'eof{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'cmf{align-items:center;background:#fff9e4;color:#ff6722;font-size:',
            [0, 26],
            ';padding:',
            [0, 18],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'cmf,.',
            [1],
            'eog{display:flex}\n.',
            [1],
            'eog{background:#fff;height:',
            [0, 144],
            '}\n.',
            [1],
            'eog .',
            [1],
            'eoh{align-items:center;display:flex;flex:1;flex-direction:column;justify-content:center}\n.',
            [1],
            'eog .',
            [1],
            'eoh .',
            [1],
            'o_{color:#151516;display:flex;font-weight:700;line-height:',
            [0, 40],
            '}\n.',
            [1],
            'eog .',
            [1],
            'eoh .',
            [1],
            'o_ .',
            [1],
            'eo{font-family:ktt-number;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'eog .',
            [1],
            'eoh .',
            [1],
            'o_ .',
            [1],
            'aa0{font-size:',
            [0, 36],
            '}\n.',
            [1],
            'eog .',
            [1],
            'eoh .',
            [1],
            'lj{color:#58595b;font-size:',
            [0, 28],
            ';line-height:1;padding-top:',
            [0, 8],
            '}\n.',
            [1],
            'eoi{align-items:center;background-color:#fff;display:flex;height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'eoi .',
            [1],
            'lj{color:#151516;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'eoi .',
            [1],
            'dd{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'eoi .',
            [1],
            'dd .',
            [1],
            'a4t{color:#ff6722}\n.',
            [1],
            'eoi .',
            [1],
            'dd .',
            [1],
            'd7{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ad32.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;content:"";display:block;height:',
            [0, 48],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n'
        ],
        undefined,
        {
            path: './packageHelpSell/pages/commissionManager/index.wxss'
        }
    );
}
