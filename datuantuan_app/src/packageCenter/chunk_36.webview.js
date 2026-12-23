$gwx8_XC_40 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_40 || [];
        function gz$gwx8_XC_40_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'back']);
                Z([[6], [[7], [3, 'titleList']], [[7], [3, 'step']]]);
                Z([[7], [3, 'showAuthPage']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'step']],
                    [1, 0]
                ]);
                Z([3, 'cyd']);
                Z([3, '为保证顺利提现，请务必使用和微信相同的实名信息']);
                Z([3, 'gk']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'step']],
                        [1, 1]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'faceResult']],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'step']],
                    [1, 3]
                ]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'hideAuthSignProtocol']);
                Z([3, 'X']);
                Z([[7], [3, 'needCheckItems']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_40 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_40 = true;
        var x = ['./packageCenter/pages/authenticate/submit.wxml', 'b/b.wxml', '../../a/a/a.wxml', 'b/c.wxml', 'b/a.wxml', '../../a/a/b.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_40_1();
            var cENF = _n('r');
            _rz(z, cENF, 'style', 0, e, s, gg);
            var aHNF = _mz(z, 'el', ['back', -1, 'customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'title', 1], [], e, s, gg);
            _(cENF, aHNF);
            var oFNF = _v();
            _(cENF, oFNF);
            if (_oz(z, 3, e, s, gg)) {
                oFNF.wxVkey = 1;
                var tINF = _n('v');
                var eJNF = _v();
                _(tINF, eJNF);
                if (_oz(z, 4, e, s, gg)) {
                    eJNF.wxVkey = 1;
                    var bKNF = _n('v');
                    _rz(z, bKNF, 'class', 5, e, s, gg);
                    var oLNF = _oz(z, 6, e, s, gg);
                    _(bKNF, oLNF);
                    _(eJNF, bKNF);
                }
                var xMNF = _n('v');
                _rz(z, xMNF, 'class', 7, e, s, gg);
                var oNNF = e_[x[0]].j;
                _ic(x[1], e_, x[0], e, s, xMNF, gg);
                var fONF = _v();
                _(xMNF, fONF);
                if (_oz(z, 8, e, s, gg)) {
                    fONF.wxVkey = 1;
                    var hQNF = e_[x[0]].j;
                    _ic(x[2], e_, x[0], e, s, fONF, gg);
                    hQNF.pop();
                }
                _ic(x[3], e_, x[0], e, s, xMNF, gg);
                _ic(x[4], e_, x[0], e, s, xMNF, gg);
                var cPNF = _v();
                _(xMNF, cPNF);
                if (_oz(z, 9, e, s, gg)) {
                    cPNF.wxVkey = 1;
                    var oRNF = e_[x[0]].j;
                    _ic(x[5], e_, x[0], e, s, cPNF, gg);
                    oRNF.pop();
                }
                fONF.wxXCkey = 1;
                cPNF.wxXCkey = 1;
                oNNF.pop();
                oNNF.pop();
                oNNF.pop();
                _(tINF, xMNF);
                eJNF.wxXCkey = 1;
                _(oFNF, tINF);
            }
            var cSNF = _n('an');
            _rz(z, cSNF, 'id', 10, e, s, gg);
            _(cENF, cSNF);
            var lGNF = _v();
            _(cENF, lGNF);
            if (_oz(z, 11, e, s, gg)) {
                lGNF.wxVkey = 1;
                var oTNF = _mz(z, 'a1', ['bind:close', 12, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(lGNF, oTNF);
            }
            oFNF.wxXCkey = 1;
            lGNF.wxXCkey = 1;
            lGNF.wxXCkey = 3;
            _(r, cENF);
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
                g = '$gwx8_XC_40';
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
    $gwx8_XC_40();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/authenticate/submit.wxml'] = [$gwx8_XC_40, './packageCenter/pages/authenticate/submit.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/authenticate/submit.wxml'] = $gwx8_XC_40('./packageCenter/pages/authenticate/submit.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/authenticate/submit.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'csg{align-items:center;background:#fff;display:flex;flex-direction:column;padding-bottom:',
            [0, 40],
            ';position:relative;width:100%}\n.',
            [1],
            'csg .',
            [1],
            'csh{color:var(--theme-color-green,#07c160);font-size:',
            [0, 26],
            ';height:',
            [0, 36],
            ';line-height:',
            [0, 36],
            ';position:absolute;right:',
            [0, 44],
            ';top:',
            [0, 24],
            '}\n.',
            [1],
            'csg .',
            [1],
            'csi{height:',
            [0, 324],
            ';width:',
            [0, 702],
            '}\n.',
            [1],
            'csg .',
            [1],
            'csj{font-size:',
            [0, 28],
            ';height:',
            [0, 80],
            ';line-height:',
            [0, 40],
            ';margin:',
            [0, 40],
            ' auto;text-align:center;width:',
            [0, 558],
            '}\n.',
            [1],
            'csg .',
            [1],
            'csk{display:flex;justify-content:center;margin-bottom:',
            [0, 40],
            '}\n.',
            [1],
            'csg .',
            [1],
            'csl{border:1px solid #9c9c9c;border-radius:4px;color:#151516;font-size:',
            [0, 72],
            ';height:',
            [0, 100],
            ';line-height:',
            [0, 100],
            ';margin:0 ',
            [0, 8],
            ';text-align:center;width:',
            [0, 80],
            '}\n.',
            [1],
            'csg wx-button{width:',
            [0, 650],
            '}\n.',
            [1],
            'csm{margin:0 auto;text-align:center;width:',
            [0, 558],
            '}\n.',
            [1],
            'csn{color:#58595b;font-size:',
            [0, 32],
            ';line-height:',
            [0, 36],
            ';margin-bottom:',
            [0, 16],
            ';margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'cso{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'csp{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;margin-top:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'csq{margin:',
            [0, 10],
            ';width:',
            [0, 316],
            '}\n.',
            [1],
            'csp .',
            [1],
            'csr{height:',
            [0, 168],
            ';width:',
            [0, 316],
            '}\n.',
            [1],
            'csp .',
            [1],
            'css{color:#58595b;font-size:',
            [0, 28],
            ';text-align:center}\n.',
            [1],
            'cst .',
            [1],
            'csg{background-color:#f0f0f0!important;height:',
            [0, 324],
            ';margin-bottom:',
            [0, 40],
            ';padding-bottom:0}\n.',
            [1],
            'csu{margin-top:',
            [0, 48],
            ';width:',
            [0, 650],
            '!important}\n.',
            [1],
            'cyd{background:#fff9e4;color:#ff7300;font-size:',
            [0, 28],
            ';padding:',
            [0, 18],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'cye,.',
            [1],
            'cyj,.',
            [1],
            'gk{width:100%}\n.',
            [1],
            'cyj{background:#fff;border-radius:',
            [0, 8],
            ';margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'cyk{height:',
            [0, 96],
            ';line-height:',
            [0, 96],
            ';padding:0 ',
            [0, 30],
            ';position:relative;width:100%}\n.',
            [1],
            'cyk:not(:first-child){border-top:',
            [0, 2],
            ' solid #f4f4f4}\n.',
            [1],
            'cyk .',
            [1],
            'lj{color:#151516;font-size:',
            [0, 32],
            ';line-height:',
            [0, 92],
            ';margin-right:',
            [0, 30],
            ';vertical-align:top;width:',
            [0, 128],
            '}\n.',
            [1],
            'cyk .',
            [1],
            'lj,.',
            [1],
            'cyk wx-input{display:inline-block;height:',
            [0, 96],
            '}\n.',
            [1],
            'cyk wx-input{line-height:',
            [0, 96],
            ';width:',
            [0, 400],
            '}\n.',
            [1],
            'cyk .',
            [1],
            'cyl{color:#151516}\n.',
            [1],
            'cyk .',
            [1],
            'cym{color:var(--theme-color-green,#07c160);display:inline-block;font-size:',
            [0, 28],
            ';height:',
            [0, 96],
            ';line-height:',
            [0, 96],
            ';position:absolute;right:',
            [0, 32],
            ';top:0}\n.',
            [1],
            'cyl{color:#9c9c9c}\n.',
            [1],
            'cs2{background:#fff;bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;width:100%;z-index:999}\n.',
            [1],
            'cs2 .',
            [1],
            'a{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'cyq{background:#fff;margin:',
            [0, 24],
            ' 0 ',
            [0, 40],
            ';padding:',
            [0, 70],
            ' ',
            [0, 12],
            ';text-align:center}\n.',
            [1],
            'cyr{height:',
            [0, 104],
            ';width:',
            [0, 104],
            '}\n.',
            [1],
            'cys{color:#333;font-size:',
            [0, 36],
            ';line-height:',
            [0, 40],
            ';margin:',
            [0, 54],
            ' 0 ',
            [0, 20],
            '}\n.',
            [1],
            'cyt{color:#9c9c9c;line-height:',
            [0, 42],
            '}\n.',
            [1],
            'cyt,.',
            [1],
            'cyv{font-size:',
            [0, 28],
            '}\n.',
            [1],
            'cyv{color:var(--theme-color-green,#07c160);font-weight:400;height:',
            [0, 40],
            ';line-height:',
            [0, 40],
            ';margin-bottom:',
            [0, 24],
            ';margin-top:',
            [0, 40],
            ';text-align:center}\n.',
            [1],
            'dp{border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 32],
            ' 0}\n.',
            [1],
            'dp .',
            [1],
            'crw{align-items:center;display:flex;justify-content:space-between;padding:0 ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'dp .',
            [1],
            'crw.',
            [1],
            'b5g{justify-content:flex-end;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'dp .',
            [1],
            'cry{color:#151516;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'dp .',
            [1],
            'cr1,.',
            [1],
            'dp .',
            [1],
            'cr1 .',
            [1],
            'cr2,.',
            [1],
            'dp .',
            [1],
            'cry{align-items:center;display:flex}\n.',
            [1],
            'dp .',
            [1],
            'cr1 .',
            [1],
            'cr2:first-child{margin-right:',
            [0, 60],
            '}\n.',
            [1],
            'dp .',
            [1],
            'cr1 .',
            [1],
            'cr2 .',
            [1],
            'cr3{color:#151516;font-size:',
            [0, 30],
            ';margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'dp .',
            [1],
            'cyw{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'dp .',
            [1],
            'crj{display:flex;font-size:',
            [0, 30],
            ';justify-content:flex-end;width:',
            [0, 380],
            '}\n.',
            [1],
            'azh{background:#fff;border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 36],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'azh .',
            [1],
            'cr4{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'azh .',
            [1],
            'e9{justify-content:space-between}\n.',
            [1],
            'ac3,.',
            [1],
            'azh .',
            [1],
            'e9{align-items:center;display:flex}\n.',
            [1],
            'ac3{background:#fff;font-size:',
            [0, 30],
            ';height:',
            [0, 96],
            ';line-height:1;padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'ac3 .',
            [1],
            'cyx{color:#151516;flex-grow:1}\n.',
            [1],
            'ac3 .',
            [1],
            'cyy{color:#58595b}\n.',
            [1],
            'ac3 .',
            [1],
            'cx0{color:#9c9c9c}\n.',
            [1],
            'ac3 .',
            [1],
            'cyz{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/fe4d8e.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 4],
            ';width:',
            [0, 24],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/authenticate/submit.wxss:1:1679)',
        {
            path: './packageCenter/pages/authenticate/submit.wxss'
        }
    );
}
