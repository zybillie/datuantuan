$gwx12_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx12_XC_4 || [];
        function gz$gwx12_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '交易详情']);
                Z([3, 'fqa']);
                Z([3, 'fqb']);
                Z([3, 'fjl']);
                Z([3, 'fqc']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'recordDetail']], [3, 'avatar']]);
                Z([3, 'fqd']);
                Z([a, [3, ' '], [[6], [[7], [3, 'recordDetail']], [3, 'nickName']], [3, ' ']]);
                Z([3, 'ej5']);
                Z([a, [3, ' +'], [[6], [[7], [3, 'recordDetail']], [3, 'orderAmount']], z[9][1]]);
                Z([3, 'adq']);
                Z([3, 'dd']);
                Z([3, 'alk']);
                Z([3, '付款备注']);
                Z([3, 'all']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'recordDetail']], [3, 'buyerMemo']],
                        [1, '暂无']
                    ]
                ]);
                Z(z[13]);
                Z(z[14]);
                Z([3, '付款方']);
                Z(z[16]);
                Z([a, z[9][2]]);
                Z(z[13]);
                Z(z[14]);
                Z([3, '收款码']);
                Z(z[16]);
                Z([a, [[6], [[7], [3, 'recordDetail']], [3, 'codeName']]]);
                Z(z[13]);
                Z(z[14]);
                Z([3, '收款码编号']);
                Z(z[16]);
                Z([a, [[6], [[7], [3, 'recordDetail']], [3, 'payCode']]]);
                Z(z[13]);
                Z(z[14]);
                Z([3, '支付时间']);
                Z(z[16]);
                Z([a, [[6], [[7], [3, 'recordDetail']], [3, 'payTime']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx12_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx12_XC_4 = true;
        var x = ['./packageScan/pages/payRecordDetail/payRecordDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx12_XC_4_1();
            var b5M = _n('r');
            _rz(z, b5M, 'style', 0, e, s, gg);
            var o6M = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(b5M, o6M);
            var x7M = _n('v');
            _rz(z, x7M, 'class', 2, e, s, gg);
            var o8M = _n('v');
            _rz(z, o8M, 'class', 3, e, s, gg);
            var f9M = _n('v');
            _rz(z, f9M, 'class', 4, e, s, gg);
            var c0M = _n('v');
            _rz(z, c0M, 'class', 5, e, s, gg);
            var hAN = _mz(z, 'j', ['externalClass', 6, 'src', 1], [], e, s, gg);
            _(c0M, hAN);
            _(f9M, c0M);
            var oBN = _n('v');
            _rz(z, oBN, 'class', 8, e, s, gg);
            var cCN = _oz(z, 9, e, s, gg);
            _(oBN, cCN);
            _(f9M, oBN);
            var oDN = _n('v');
            _rz(z, oDN, 'class', 10, e, s, gg);
            var lEN = _oz(z, 11, e, s, gg);
            _(oDN, lEN);
            _(f9M, oDN);
            _(o8M, f9M);
            var aFN = _n('v');
            _rz(z, aFN, 'class', 12, e, s, gg);
            var tGN = _n('v');
            _rz(z, tGN, 'class', 13, e, s, gg);
            var eHN = _n('v');
            _rz(z, eHN, 'class', 14, e, s, gg);
            var bIN = _oz(z, 15, e, s, gg);
            _(eHN, bIN);
            _(tGN, eHN);
            var oJN = _n('v');
            _rz(z, oJN, 'class', 16, e, s, gg);
            var xKN = _oz(z, 17, e, s, gg);
            _(oJN, xKN);
            _(tGN, oJN);
            _(aFN, tGN);
            var oLN = _n('v');
            _rz(z, oLN, 'class', 18, e, s, gg);
            var fMN = _n('v');
            _rz(z, fMN, 'class', 19, e, s, gg);
            var cNN = _oz(z, 20, e, s, gg);
            _(fMN, cNN);
            _(oLN, fMN);
            var hON = _n('v');
            _rz(z, hON, 'class', 21, e, s, gg);
            var oPN = _oz(z, 22, e, s, gg);
            _(hON, oPN);
            _(oLN, hON);
            _(aFN, oLN);
            var cQN = _n('v');
            _rz(z, cQN, 'class', 23, e, s, gg);
            var oRN = _n('v');
            _rz(z, oRN, 'class', 24, e, s, gg);
            var lSN = _oz(z, 25, e, s, gg);
            _(oRN, lSN);
            _(cQN, oRN);
            var aTN = _n('v');
            _rz(z, aTN, 'class', 26, e, s, gg);
            var tUN = _oz(z, 27, e, s, gg);
            _(aTN, tUN);
            _(cQN, aTN);
            _(aFN, cQN);
            var eVN = _n('v');
            _rz(z, eVN, 'class', 28, e, s, gg);
            var bWN = _n('v');
            _rz(z, bWN, 'class', 29, e, s, gg);
            var oXN = _oz(z, 30, e, s, gg);
            _(bWN, oXN);
            _(eVN, bWN);
            var xYN = _n('v');
            _rz(z, xYN, 'class', 31, e, s, gg);
            var oZN = _oz(z, 32, e, s, gg);
            _(xYN, oZN);
            _(eVN, xYN);
            _(aFN, eVN);
            var f1N = _n('v');
            _rz(z, f1N, 'class', 33, e, s, gg);
            var c2N = _n('v');
            _rz(z, c2N, 'class', 34, e, s, gg);
            var h3N = _oz(z, 35, e, s, gg);
            _(c2N, h3N);
            _(f1N, c2N);
            var o4N = _n('v');
            _rz(z, o4N, 'class', 36, e, s, gg);
            var c5N = _oz(z, 37, e, s, gg);
            _(o4N, c5N);
            _(f1N, o4N);
            _(aFN, f1N);
            _(o8M, aFN);
            _(x7M, o8M);
            _(b5M, x7M);
            _(r, b5M);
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
                g = '$gwx12_XC_4';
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
    $gwx12_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/pages/payRecordDetail/payRecordDetail.wxml'] = [$gwx12_XC_4, './packageScan/pages/payRecordDetail/payRecordDetail.wxml'];
} else {
    __wxAppCode__['packageScan/pages/payRecordDetail/payRecordDetail.wxml'] = $gwx12_XC_4('./packageScan/pages/payRecordDetail/payRecordDetail.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageScan/pages/payRecordDetail/payRecordDetail.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'fqa{line-height:1}\n.',
            [1],
            'fqa .',
            [1],
            'fqb{background-color:#fff}\n.',
            [1],
            'fqa .',
            [1],
            'fqb .',
            [1],
            'fjl{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;flex-direction:column;height:',
            [0, 400],
            ';justify-content:center;padding:',
            [0, 80],
            ' 0}\n.',
            [1],
            'fqa .',
            [1],
            'fqb .',
            [1],
            'fjl .',
            [1],
            'fqc{border-radius:',
            [0, 8],
            ';margin-bottom:',
            [0, 20],
            ';overflow:hidden}\n.',
            [1],
            'fqa .',
            [1],
            'fqb .',
            [1],
            'fjl .',
            [1],
            'fqc,.',
            [1],
            'fqa .',
            [1],
            'fqb .',
            [1],
            'fjl .',
            [1],
            'fqc .',
            [1],
            'h{height:',
            [0, 80],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'fqa .',
            [1],
            'fqb .',
            [1],
            'fjl .',
            [1],
            'fqd{color:#151516;font-size:',
            [0, 32],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'fqa .',
            [1],
            'fqb .',
            [1],
            'fjl .',
            [1],
            'ej5{color:#151516;font-size:',
            [0, 64],
            ';margin-top:',
            [0, 36],
            '}\n.',
            [1],
            'fqa .',
            [1],
            'fqb .',
            [1],
            'adq{font-size:',
            [0, 28],
            ';line-height:',
            [0, 36],
            ';padding:',
            [0, 40],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'fqa .',
            [1],
            'fqb .',
            [1],
            'adq .',
            [1],
            'dd{display:flex;margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'fqa .',
            [1],
            'fqb .',
            [1],
            'adq .',
            [1],
            'dd:last-child{margin-bottom:0}\n.',
            [1],
            'fqa .',
            [1],
            'fqb .',
            [1],
            'adq .',
            [1],
            'dd .',
            [1],
            'alk{color:#58595b;flex-shrink:0;margin-right:',
            [0, 20],
            ';width:',
            [0, 160],
            '}\n.',
            [1],
            'fqa .',
            [1],
            'fqb .',
            [1],
            'adq .',
            [1],
            'dd .',
            [1],
            'all{color:#151517}\n'
        ],
        undefined,
        {
            path: './packageScan/pages/payRecordDetail/payRecordDetail.wxss'
        }
    );
}
