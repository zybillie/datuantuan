$gwx12_XC_6 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx12_XC_6 || [];
        function gz$gwx12_XC_6_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '线下收款']);
                Z([3, 'fqw']);
                Z([[7], [3, 'isCreated']]);
                Z([3, 'fqx']);
                Z([3, 'fqy']);
                Z([3, 'apm']);
                Z([3, 'icon-box-img']);
                Z([3, '48']);
                Z([3, 'success']);
                Z([3, 'cvo']);
                Z([3, '开启成功，请领取您的收款码']);
                Z([3, 'fqz']);
                Z([3, 'fq0']);
                Z([3, 'widthFix']);
                Z([[7], [3, 'codeUrl']]);
                Z([3, 'fe']);
                Z([3, 'd_w']);
                Z([3, 'forwardManage']);
                Z([3, 'btn']);
                Z([3, 'handleForwardManageImpr']);
                Z([3, '进入收款管理页']);
                Z([3, 'saveCode']);
                Z([3, 'btn lz']);
                Z([3, 'handleSaveCodeImpr']);
                Z([3, '保存收款码']);
                Z([3, 'zu']);
                Z([3, 'fq1']);
                Z([3, 'fq2']);
                Z([3, 'fq3']);
                Z([3, 'l4']);
                Z([3, '线下收款码']);
                Z([3, 'e57']);
                Z([3, '免费开启打印线下收款码，客户扫码直接支付']);
                Z([3, 'fq4']);
                Z([[7], [3, 'advantageList']]);
                Z([3, 'index']);
                Z([3, 'fq5']);
                Z([3, 'fq6']);
                Z([3, 'fq7']);
                Z([[6], [[7], [3, 'item']], [3, 'icon']]);
                Z([3, 'fq8']);
                Z([3, 'fq9']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'desc']]]);
                Z([3, 'fq_']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'tips']]]);
                Z([3, 'firstOpen']);
                Z([3, 'fq-']);
                Z([3, ' 一键开启 ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx12_XC_6 = z;
        __WXML_GLOBAL__.ops_init.$gwx12_XC_6 = true;
        var x = ['./packageScan/pages/payScanInit/payScanInit.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx12_XC_6_1();
            var b9P = _n('r');
            _rz(z, b9P, 'style', 0, e, s, gg);
            var o0P = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(b9P, o0P);
            var xAQ = _n('v');
            _rz(z, xAQ, 'class', 2, e, s, gg);
            var oBQ = _v();
            _(xAQ, oBQ);
            if (_oz(z, 3, e, s, gg)) {
                oBQ.wxVkey = 1;
                var fCQ = _n('v');
                _rz(z, fCQ, 'class', 4, e, s, gg);
                var cDQ = _n('v');
                _rz(z, cDQ, 'class', 5, e, s, gg);
                var hEQ = _n('v');
                _rz(z, hEQ, 'class', 6, e, s, gg);
                var oFQ = _mz(z, 'icon', ['class', 7, 'size', 1, 'type', 2], [], e, s, gg);
                _(hEQ, oFQ);
                _(cDQ, hEQ);
                var cGQ = _n('v');
                _rz(z, cGQ, 'class', 10, e, s, gg);
                var oHQ = _oz(z, 11, e, s, gg);
                _(cGQ, oHQ);
                _(cDQ, cGQ);
                var lIQ = _n('v');
                _rz(z, lIQ, 'class', 12, e, s, gg);
                var aJQ = _mz(z, 'image', ['class', 13, 'mode', 1, 'src', 2], [], e, s, gg);
                _(lIQ, aJQ);
                _(cDQ, lIQ);
                _(fCQ, cDQ);
                var tKQ = _n('v');
                _rz(z, tKQ, 'class', 16, e, s, gg);
                var eLQ = _n('v');
                _rz(z, eLQ, 'class', 17, e, s, gg);
                var bMQ = _mz(z, 'v', ['bind:tap', 18, 'class', 1], [], e, s, gg);
                var oNQ = _n('e');
                _rz(z, oNQ, 'bind:onImpr', 20, e, s, gg);
                var xOQ = _n('text');
                var oPQ = _oz(z, 21, e, s, gg);
                _(xOQ, oPQ);
                _(oNQ, xOQ);
                _(bMQ, oNQ);
                _(eLQ, bMQ);
                var fQQ = _mz(z, 'v', ['bind:tap', 22, 'class', 1], [], e, s, gg);
                var cRQ = _n('e');
                _rz(z, cRQ, 'bind:onImpr', 24, e, s, gg);
                var hSQ = _n('text');
                var oTQ = _oz(z, 25, e, s, gg);
                _(hSQ, oTQ);
                _(cRQ, hSQ);
                _(fQQ, cRQ);
                _(eLQ, fQQ);
                _(tKQ, eLQ);
                var cUQ = _n('t');
                _(tKQ, cUQ);
                _(fCQ, tKQ);
                var oVQ = _n('v');
                _rz(z, oVQ, 'class', 26, e, s, gg);
                var lWQ = _n('t');
                _(oVQ, lWQ);
                _(fCQ, oVQ);
                _(oBQ, fCQ);
            } else {
                oBQ.wxVkey = 2;
                var aXQ = _n('v');
                _rz(z, aXQ, 'class', 27, e, s, gg);
                var tYQ = _n('v');
                _rz(z, tYQ, 'class', 28, e, s, gg);
                var eZQ = _n('v');
                _rz(z, eZQ, 'class', 29, e, s, gg);
                _(tYQ, eZQ);
                var b1Q = _n('v');
                _rz(z, b1Q, 'class', 30, e, s, gg);
                var o2Q = _oz(z, 31, e, s, gg);
                _(b1Q, o2Q);
                _(tYQ, b1Q);
                var x3Q = _n('v');
                _rz(z, x3Q, 'class', 32, e, s, gg);
                var o4Q = _oz(z, 33, e, s, gg);
                _(x3Q, o4Q);
                _(tYQ, x3Q);
                _(aXQ, tYQ);
                var f5Q = _n('v');
                _rz(z, f5Q, 'class', 34, e, s, gg);
                var c6Q = _v();
                _(f5Q, c6Q);
                var h7Q = function (c9Q, o8Q, o0Q, gg) {
                    var aBR = _n('v');
                    _rz(z, aBR, 'class', 37, c9Q, o8Q, gg);
                    var tCR = _n('v');
                    _rz(z, tCR, 'class', 38, c9Q, o8Q, gg);
                    var eDR = _mz(z, 'image', ['class', 39, 'src', 1], [], c9Q, o8Q, gg);
                    _(tCR, eDR);
                    _(aBR, tCR);
                    var bER = _n('v');
                    _rz(z, bER, 'class', 41, c9Q, o8Q, gg);
                    var oFR = _n('v');
                    _rz(z, oFR, 'class', 42, c9Q, o8Q, gg);
                    var xGR = _oz(z, 43, c9Q, o8Q, gg);
                    _(oFR, xGR);
                    _(bER, oFR);
                    var oHR = _n('v');
                    _rz(z, oHR, 'class', 44, c9Q, o8Q, gg);
                    var fIR = _oz(z, 45, c9Q, o8Q, gg);
                    _(oHR, fIR);
                    _(bER, oHR);
                    _(aBR, bER);
                    _(o0Q, aBR);
                    return o0Q;
                };
                c6Q.wxXCkey = 2;
                _2z(z, 35, h7Q, e, s, gg, c6Q, 'item', 'index', 'index');
                _(aXQ, f5Q);
                var cJR = _mz(z, 'v', ['bind:tap', 46, 'class', 1], [], e, s, gg);
                var hKR = _oz(z, 48, e, s, gg);
                _(cJR, hKR);
                _(aXQ, cJR);
                _(oBQ, aXQ);
            }
            oBQ.wxXCkey = 1;
            oBQ.wxXCkey = 3;
            _(b9P, xAQ);
            _(r, b9P);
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
                g = '$gwx12_XC_6';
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
    $gwx12_XC_6();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/pages/payScanInit/payScanInit.wxml'] = [$gwx12_XC_6, './packageScan/pages/payScanInit/payScanInit.wxml'];
} else {
    __wxAppCode__['packageScan/pages/payScanInit/payScanInit.wxml'] = $gwx12_XC_6('./packageScan/pages/payScanInit/payScanInit.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageScan/pages/payScanInit/payScanInit.wxss'] = setCssToHead(
        [
            'body{background-color:#fff}\n.',
            [1],
            'fqw{line-height:1}\n.',
            [1],
            'fqw .',
            [1],
            'fqx .',
            [1],
            'fqy{align-items:center;display:flex;flex-direction:column;padding-bottom:',
            [0, 68],
            ';padding-top:',
            [0, 48],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fqx .',
            [1],
            'fqy .',
            [1],
            'apm{height:',
            [0, 96],
            ';width:',
            [0, 96],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fqx .',
            [1],
            'fqy .',
            [1],
            'cvo{color:#151516;font-size:',
            [0, 36],
            ';font-weight:700;margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fqx .',
            [1],
            'fqy .',
            [1],
            'fqz{margin-top:',
            [0, 68],
            ';width:',
            [0, 562],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fqx .',
            [1],
            'fqy .',
            [1],
            'fqz .',
            [1],
            'fq0{display:block;width:',
            [0, 562],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fq1{padding:0 ',
            [0, 48],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fq1 .',
            [1],
            'fq2{align-items:center;display:flex;flex-direction:column;padding:',
            [0, 80],
            ' 0 ',
            [0, 96],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fq1 .',
            [1],
            'fq2 .',
            [1],
            'fq3{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/83a9.png");background-repeat:no-repeat;background-size:cover;height:',
            [0, 90],
            ';margin-bottom:',
            [0, 46],
            ';width:',
            [0, 90],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fq1 .',
            [1],
            'fq2 .',
            [1],
            'l4{color:#151516;font-size:',
            [0, 48],
            ';font-weight:700;margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fq1 .',
            [1],
            'fq2 .',
            [1],
            'e57{color:#9c9c9c;font-size:',
            [0, 32],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fq1 .',
            [1],
            'fq4 .',
            [1],
            'fq5{align-items:center;display:flex;height:',
            [0, 160],
            ';margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fq1 .',
            [1],
            'fq4 .',
            [1],
            'fq5 .',
            [1],
            'fq6{margin-left:',
            [0, 4],
            ';margin-right:',
            [0, 38],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fq1 .',
            [1],
            'fq4 .',
            [1],
            'fq5 .',
            [1],
            'fq6,.',
            [1],
            'fqw .',
            [1],
            'fq1 .',
            [1],
            'fq4 .',
            [1],
            'fq5 .',
            [1],
            'fq6 .',
            [1],
            'fq7{height:',
            [0, 120],
            ';width:',
            [0, 120],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fq1 .',
            [1],
            'fq4 .',
            [1],
            'fq5 .',
            [1],
            'fq8 .',
            [1],
            'fq9{color:#151516;font-size:',
            [0, 36],
            ';font-weight:700;margin-bottom:',
            [0, 10],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fq1 .',
            [1],
            'fq4 .',
            [1],
            'fq5 .',
            [1],
            'fq8 .',
            [1],
            'fq_{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fq1 .',
            [1],
            'fq-{align-items:center;background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin-top:',
            [0, 42],
            ';width:100%}\n.',
            [1],
            'fqw .',
            [1],
            'fe{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;position:fixed;right:0}\n.',
            [1],
            'fqw .',
            [1],
            'fe .',
            [1],
            'd_w{display:flex;justify-content:space-between;padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fe .',
            [1],
            'd_w .',
            [1],
            'btn{align-items:center;border:1px solid var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 332],
            '}\n.',
            [1],
            'fqw .',
            [1],
            'fe .',
            [1],
            'd_w .',
            [1],
            'btn.',
            [1],
            'lz{background-color:var(--theme-color-green,#07c160);border:none;color:#fff}\n.',
            [1],
            'fqw .',
            [1],
            'zu{padding-top:',
            [0, 150],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageScan/pages/payScanInit/payScanInit.wxss:1:1)',
        {
            path: './packageScan/pages/payScanInit/payScanInit.wxss'
        }
    );
}
