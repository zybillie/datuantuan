$gwx14_XC_17 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_17 || [];
        function gz$gwx14_XC_17_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_17_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_17_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_17_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'goToLocalLivingActivity']);
                Z([3, 'item']);
                Z([
                    [2, '?:'],
                    [[6], [[7], [3, 'item']], [3, 'isSoldOut']],
                    [1, 'opacity: 0.6'],
                    [1, '']
                ]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'imageList']], [1, 0]]);
                Z([3, 's7']);
                Z([[6], [[7], [3, 'item']], [3, 'storeName']]);
                Z([3, 'gy9']);
                Z([3, 'wx/7749']);
                Z([3, 'gp']);
                Z([3, 'axz']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'storeName']]]);
                Z([[6], [[7], [3, 'item']], [3, 'isSoldOut']]);
                Z([3, 'e90']);
                Z([3, '已售罄']);
                Z([3, 's-']);
                Z([3, 'gy_']);
                Z([
                    a,
                    [3, 't '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isSoldOut']],
                        [1, 'gy-'],
                        [1, '']
                    ]
                ]);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'goodsName']], [3, ' ']]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'serviceTagList']], [3, 'length']]);
                Z([3, 'coz']);
                Z([3, 'tagName']);
                Z([[6], [[7], [3, 'item']], [3, 'serviceTagList']]);
                Z([
                    [2, '>'],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([3, 'gza']);
                Z([3, 'abm']);
                Z([a, [[7], [3, 'tagName']]]);
                Z([3, 'gzb']);
                Z([a, [3, 'fxy '], z[16][2]]);
                Z([3, '赚']);
                Z([3, 'bfo']);
                Z([3, '￥']);
                Z([3, 'g5']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'fmtEarnPrice']]]);
                Z([3, 'ddz']);
                Z([a, [3, 'bla '], z[16][2]]);
                Z([3, ' 售']);
                Z(z[29]);
                Z(z[30]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'fmtSalePrice']], z[17][1]]);
                Z([3, 'gzc']);
                Z(z[29]);
                Z(z[30]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'fmtMarketPrice']], z[17][1]]);
                Z([[6], [[7], [3, 'item']], [3, 'fmtDiscount']]);
                Z([a, [3, 'an2 '], z[16][2]]);
                Z([a, z[17][1], [[6], [[7], [3, 'item']], [3, 'fmtDiscount']], [3, '折 ']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_17_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_17_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_17 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_17 = true;
        var x = ['./packageToC/b/f/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_17_1();
            var t3RC = _mz(z, 'v', ['bind:tap', 0, 'class', 1], [], e, s, gg);
            var e4RC = _n('j');
            var x7RC = _mz(z, 'a', ['lazyLoad', -1, 'externalStyle', 2, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(e4RC, x7RC);
            var b5RC = _v();
            _(e4RC, b5RC);
            if (_oz(z, 5, e, s, gg)) {
                b5RC.wxVkey = 1;
                var o8RC = _n('v');
                _rz(z, o8RC, 'class', 6, e, s, gg);
                var f9RC = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
                _(o8RC, f9RC);
                var c0RC = _n('v');
                _rz(z, c0RC, 'class', 9, e, s, gg);
                var hASC = _oz(z, 10, e, s, gg);
                _(c0RC, hASC);
                _(o8RC, c0RC);
                _(b5RC, o8RC);
            }
            var o6RC = _v();
            _(e4RC, o6RC);
            if (_oz(z, 11, e, s, gg)) {
                o6RC.wxVkey = 1;
                var oBSC = _n('v');
                _rz(z, oBSC, 'class', 12, e, s, gg);
                var cCSC = _oz(z, 13, e, s, gg);
                _(oBSC, cCSC);
                _(o6RC, oBSC);
            }
            b5RC.wxXCkey = 1;
            b5RC.wxXCkey = 3;
            o6RC.wxXCkey = 1;
            _(t3RC, e4RC);
            var oDSC = _n('v');
            _rz(z, oDSC, 'class', 14, e, s, gg);
            var lESC = _n('v');
            _rz(z, lESC, 'class', 15, e, s, gg);
            var tGSC = _n('v');
            _rz(z, tGSC, 'class', 16, e, s, gg);
            var eHSC = _oz(z, 17, e, s, gg);
            _(tGSC, eHSC);
            _(lESC, tGSC);
            var aFSC = _v();
            _(lESC, aFSC);
            if (_oz(z, 18, e, s, gg)) {
                aFSC.wxVkey = 1;
                var bISC = _n('v');
                _rz(z, bISC, 'class', 19, e, s, gg);
                var oJSC = _v();
                _(bISC, oJSC);
                var xKSC = function (fMSC, oLSC, cNSC, gg) {
                    var oPSC = _v();
                    _(cNSC, oPSC);
                    if (_oz(z, 22, fMSC, oLSC, gg)) {
                        oPSC.wxVkey = 1;
                        var cQSC = _n('v');
                        _rz(z, cQSC, 'class', 23, fMSC, oLSC, gg);
                        _(oPSC, cQSC);
                    }
                    var oRSC = _n('v');
                    _rz(z, oRSC, 'class', 24, fMSC, oLSC, gg);
                    var lSSC = _oz(z, 25, fMSC, oLSC, gg);
                    _(oRSC, lSSC);
                    _(cNSC, oRSC);
                    oPSC.wxXCkey = 1;
                    return cNSC;
                };
                oJSC.wxXCkey = 2;
                _2z(z, 21, xKSC, e, s, gg, oJSC, 'tagName', 'index', '');
                _(aFSC, bISC);
            }
            aFSC.wxXCkey = 1;
            _(oDSC, lESC);
            var aTSC = _n('v');
            _rz(z, aTSC, 'class', 26, e, s, gg);
            var tUSC = _n('v');
            _rz(z, tUSC, 'class', 27, e, s, gg);
            var eVSC = _n('text');
            var bWSC = _oz(z, 28, e, s, gg);
            _(eVSC, bWSC);
            _(tUSC, eVSC);
            var oXSC = _n('text');
            _rz(z, oXSC, 'class', 29, e, s, gg);
            var xYSC = _oz(z, 30, e, s, gg);
            _(oXSC, xYSC);
            _(tUSC, oXSC);
            var oZSC = _n('text');
            _rz(z, oZSC, 'class', 31, e, s, gg);
            var f1SC = _oz(z, 32, e, s, gg);
            _(oZSC, f1SC);
            _(tUSC, oZSC);
            _(aTSC, tUSC);
            var c2SC = _n('v');
            _rz(z, c2SC, 'class', 33, e, s, gg);
            var o4SC = _n('v');
            _rz(z, o4SC, 'class', 34, e, s, gg);
            var c5SC = _oz(z, 35, e, s, gg);
            _(o4SC, c5SC);
            var o6SC = _n('text');
            _rz(z, o6SC, 'class', 36, e, s, gg);
            var l7SC = _oz(z, 37, e, s, gg);
            _(o6SC, l7SC);
            _(o4SC, o6SC);
            var a8SC = _oz(z, 38, e, s, gg);
            _(o4SC, a8SC);
            _(c2SC, o4SC);
            var t9SC = _n('v');
            _rz(z, t9SC, 'class', 39, e, s, gg);
            var e0SC = _n('text');
            _rz(z, e0SC, 'class', 40, e, s, gg);
            var bATC = _oz(z, 41, e, s, gg);
            _(e0SC, bATC);
            _(t9SC, e0SC);
            var oBTC = _oz(z, 42, e, s, gg);
            _(t9SC, oBTC);
            _(c2SC, t9SC);
            var h3SC = _v();
            _(c2SC, h3SC);
            if (_oz(z, 43, e, s, gg)) {
                h3SC.wxVkey = 1;
                var xCTC = _n('v');
                _rz(z, xCTC, 'class', 44, e, s, gg);
                var oDTC = _oz(z, 45, e, s, gg);
                _(xCTC, oDTC);
                _(h3SC, xCTC);
            }
            h3SC.wxXCkey = 1;
            _(aTSC, c2SC);
            _(oDSC, aTSC);
            _(t3RC, oDSC);
            _(r, t3RC);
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
                g = '$gwx14_XC_17';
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
    $gwx14_XC_17();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/b/f/a.wxml'] = [$gwx14_XC_17, './packageToC/b/f/a.wxml'];
} else {
    __wxAppCode__['packageToC/b/f/a.wxml'] = $gwx14_XC_17('./packageToC/b/f/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/b/f/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'item{background-color:#fff;border-radius:6px;display:flex;flex-direction:column;margin-bottom:',
            [0, 16],
            ';overflow:hidden}\n.',
            [1],
            'item .',
            [1],
            's7{height:',
            [0, 342],
            ';width:',
            [0, 342],
            '}\n.',
            [1],
            'item .',
            [1],
            'e90{background:rgba(0,0,0,.6);border-radius:50%;font-size:',
            [0, 26],
            ';height:',
            [0, 122],
            ';justify-content:center;left:50%;top:50%;transform:translate(-50%,-50%);width:',
            [0, 122],
            '}\n.',
            [1],
            'item .',
            [1],
            'e90,.',
            [1],
            'item .',
            [1],
            'gy9{align-items:center;color:#fff;display:flex;position:absolute}\n.',
            [1],
            'item .',
            [1],
            'gy9{background-color:rgba(0,0,0,.4);bottom:0;font-size:',
            [0, 22],
            ';height:',
            [0, 46],
            ';left:0;padding:',
            [0, 10],
            ' ',
            [0, 8],
            ';width:',
            [0, 342],
            '}\n.',
            [1],
            'item .',
            [1],
            'gy9 .',
            [1],
            'gp{flex-shrink:0;height:',
            [0, 26],
            ';width:',
            [0, 26],
            '}\n.',
            [1],
            'item .',
            [1],
            'gy9 .',
            [1],
            'axz{margin-left:',
            [0, 6],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'item .',
            [1],
            's-{display:flex;flex-direction:column;justify-content:space-between;padding:',
            [0, 20],
            ' ',
            [0, 16],
            ' ',
            [0, 26],
            '}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gy_{width:',
            [0, 312],
            '}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gy_ .',
            [1],
            't{-webkit-box-orient:vertical;-webkit-line-clamp:2;color:#181818;display:-webkit-box;font-size:',
            [0, 28],
            ';font-weight:500;line-height:',
            [0, 36],
            ';max-height:',
            [0, 68],
            ';overflow:hidden;text-overflow:ellipsis;width:100%}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gy_ .',
            [1],
            't.',
            [1],
            'gy-{color:#58595b}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gy_ .',
            [1],
            'coz{align-items:center;color:#9c9c9c;display:flex;flex-wrap:wrap;margin-top:',
            [0, 16],
            ';width:100%}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gy_ .',
            [1],
            'coz .',
            [1],
            'abm{font-size:',
            [0, 22],
            ';line-height:',
            [0, 22],
            '}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gy_ .',
            [1],
            'coz .',
            [1],
            'gza{border-left:1px solid #e0e0e0;height:',
            [0, 18],
            ';margin:0 ',
            [0, 12],
            '}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gzb{margin-top:',
            [0, 16],
            ';width:',
            [0, 312],
            '}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gzb .',
            [1],
            'fxy{align-items:flex-end;color:#ff6722;display:flex;font-family:PingFangSC-Regular;font-size:',
            [0, 24],
            ';line-height:',
            [0, 26],
            '}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gzb .',
            [1],
            'fxy.',
            [1],
            'gy-{color:#9c9c9c}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gzb .',
            [1],
            'fxy .',
            [1],
            'bfo{font-family:PingFangSC-Medium;font-size:',
            [0, 26],
            ';font-weight:500}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gzb .',
            [1],
            'fxy .',
            [1],
            'g5{font-family:ktt-number;font-size:',
            [0, 32],
            ';line-height:',
            [0, 32],
            ';transform:translateY(',
            [0, 2],
            ')}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gzb .',
            [1],
            'ddz{align-items:center;display:flex;flex-wrap:wrap;font-family:PingFangSC-Regular;font-size:',
            [0, 22],
            ';line-height:',
            [0, 24],
            ';margin-top:',
            [0, 18],
            ';width:100%}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gzb .',
            [1],
            'ddz .',
            [1],
            'bfo{display:inline-block;margin:0 ',
            [0, -4],
            ';transform:translateY(',
            [0, 1],
            ')}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gzb .',
            [1],
            'ddz .',
            [1],
            'bla{color:#58595b}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gzb .',
            [1],
            'ddz .',
            [1],
            'bla.',
            [1],
            'gy-{color:#9c9c9c}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gzb .',
            [1],
            'ddz .',
            [1],
            'gzc{color:#9c9c9c;margin-left:',
            [0, 8],
            ';text-decoration:line-through}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gzb .',
            [1],
            'ddz .',
            [1],
            'an2{align-items:center;border:1px solid rgba(255,103,34,.4);border-radius:',
            [0, 4],
            ';color:#ff6722;display:flex;flex-wrap:nowrap;font-size:',
            [0, 20],
            ';height:',
            [0, 28],
            ';margin-left:',
            [0, 8],
            ';padding:0 ',
            [0, 6],
            '}\n.',
            [1],
            'item .',
            [1],
            's- .',
            [1],
            'gzb .',
            [1],
            'ddz .',
            [1],
            'an2.',
            [1],
            'gy-{border:1px solid rgba(0,0,0,.239);color:#9c9c9c}\n'
        ],
        undefined,
        {
            path: './packageToC/b/f/a.wxss'
        }
    );
}
