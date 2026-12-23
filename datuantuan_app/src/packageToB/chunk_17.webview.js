$gwx7_XC_23 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_23 || [];
        function gz$gwx7_XC_23_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_23_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_23_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_23_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hd8']);
                Z([
                    a,
                    [3, 'hd9 '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'frontBillStatus']],
                                [[6], [[7], [3, 'FrontBillStatus']], [3, 'match']]
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'frontBillStatus']],
                                [[6], [[7], [3, 'FrontBillStatus']], [3, 'needBill']]
                            ]
                        ],
                        [1, ''],
                        [1, 'g6z']
                    ]
                ]);
                Z([[7], [3, 'isB']]);
                Z([
                    a,
                    [3, '对账'],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '==='],
                                [[7], [3, 'frontBillStatus']],
                                [[6], [[7], [3, 'FrontBillStatus']], [3, 'needCertificate']]
                            ],
                            [
                                [2, '==='],
                                [[7], [3, 'frontBillStatus']],
                                [[6], [[7], [3, 'FrontBillStatus']], [3, 'needBill']]
                            ]
                        ],
                        [1, '建议'],
                        [1, '结果']
                    ],
                    [3, '：']
                ]);
                Z([3, 'lq']);
                Z([
                    [2, '==='],
                    [[7], [3, 'frontBillStatus']],
                    [[6], [[7], [3, 'FrontBillStatus']], [3, 'match']]
                ]);
                Z([3, '已对账，账单流水已匹配']);
                Z([
                    [2, '==='],
                    [[7], [3, 'frontBillStatus']],
                    [[6], [[7], [3, 'FrontBillStatus']], [3, 'priceNotMatch']]
                ]);
                Z([3, '凭证总金额与订单金额不符']);
                Z([
                    [2, '==='],
                    [[7], [3, 'frontBillStatus']],
                    [[6], [[7], [3, 'FrontBillStatus']], [3, 'notMatch']]
                ]);
                Z([3, '账单流水未匹配，请仔细核对！']);
                Z([
                    [2, '==='],
                    [[7], [3, 'frontBillStatus']],
                    [[6], [[7], [3, 'FrontBillStatus']], [3, 'needCertificate']]
                ]);
                Z([3, '凭证异常']);
                Z([
                    [2, '==='],
                    [[7], [3, 'frontBillStatus']],
                    [[6], [[7], [3, 'FrontBillStatus']], [3, 'needBill']]
                ]);
                Z([3, '凭证已识别']);
                Z(z[2]);
                Z([3, '，请上传账单对账']);
                Z([[7], [3, 'list']]);
                Z([3, 'key']);
                Z([3, 'ack']);
                Z([3, 'previewImage']);
                Z([[7], [3, 'index']]);
                Z([3, 'g3']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'url']]);
                Z([3, 'ah-']);
                Z([3, 't']);
                Z([
                    a,
                    [3, '凭证'],
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'dl']);
                Z([
                    a,
                    [3, '支付方式：'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'IdentifiedPayTypeMap']], [[6], [[7], [3, 'item']], [3, 'identifiedPayType']]],
                        [1, '--']
                    ]
                ]);
                Z(z[28]);
                Z([a, [3, '付款金额：'], [[6], [[7], [3, 'item']], [3, 'identifiedAmountYuan']]]);
                Z(z[28]);
                Z([
                    a,
                    [3, '付款时间：'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'identifiedPayTimeStr']],
                        [1, '--']
                    ]
                ]);
                Z(z[28]);
                Z([
                    a,
                    [3, '识别流水号：'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'identifiedTransactionId']],
                        [1, '--']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'identifiedResult']],
                    [[6], [[7], [3, 'IdentifiedResultType']], [3, 'NORMA']]
                ]);
                Z([3, 'dl hd_']);
                Z(z[14]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'identifiedResult']],
                    [[6], [[7], [3, 'IdentifiedResultType']], [3, 'USED']]
                ]);
                Z([3, ' dl g6z']);
                Z([3, '凭证流水号重复，团员已上传过该凭证']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'identifiedResult']],
                    [[6], [[7], [3, 'IdentifiedResultType']], [3, 'PRICE_NOT_MATCH']]
                ]);
                Z([3, 'dl g6z']);
                Z(z[8]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'identifiedResult']],
                    [[6], [[7], [3, 'IdentifiedResultType']], [3, 'TIME_ERROR']]
                ]);
                Z(z[43]);
                Z([3, '凭证付款时间在下单之前']);
                Z([[7], [3, 'canModify']]);
                Z([3, 'handleDelete']);
                Z([3, 'dyo']);
                Z(z[21]);
                Z([3, '删除']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_23_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_23_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_23 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_23 = true;
        var x = ['./packageToB/$/nk.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_23_1();
            var bQRC = _n('v');
            _rz(z, bQRC, 'class', 0, e, s, gg);
            var oRRC = _n('v');
            _rz(z, oRRC, 'class', 1, e, s, gg);
            var xSRC = _v();
            _(oRRC, xSRC);
            if (_oz(z, 2, e, s, gg)) {
                xSRC.wxVkey = 1;
                var oTRC = _oz(z, 3, e, s, gg);
                _(xSRC, oTRC);
            }
            var fURC = _n('v');
            _rz(z, fURC, 'class', 4, e, s, gg);
            var cVRC = _v();
            _(fURC, cVRC);
            if (_oz(z, 5, e, s, gg)) {
                cVRC.wxVkey = 1;
                var hWRC = _oz(z, 6, e, s, gg);
                _(cVRC, hWRC);
            } else if (_oz(z, 7, e, s, gg)) {
                cVRC.wxVkey = 2;
                var oXRC = _oz(z, 8, e, s, gg);
                _(cVRC, oXRC);
            } else if (_oz(z, 9, e, s, gg)) {
                cVRC.wxVkey = 3;
                var cYRC = _oz(z, 10, e, s, gg);
                _(cVRC, cYRC);
            } else if (_oz(z, 11, e, s, gg)) {
                cVRC.wxVkey = 4;
                var oZRC = _oz(z, 12, e, s, gg);
                _(cVRC, oZRC);
            } else if (_oz(z, 13, e, s, gg)) {
                cVRC.wxVkey = 5;
                var a2RC = _oz(z, 14, e, s, gg);
                _(cVRC, a2RC);
                var l1RC = _v();
                _(cVRC, l1RC);
                if (_oz(z, 15, e, s, gg)) {
                    l1RC.wxVkey = 1;
                    var t3RC = _oz(z, 16, e, s, gg);
                    _(l1RC, t3RC);
                }
                l1RC.wxXCkey = 1;
            }
            cVRC.wxXCkey = 1;
            _(oRRC, fURC);
            xSRC.wxXCkey = 1;
            _(bQRC, oRRC);
            var e4RC = _v();
            _(bQRC, e4RC);
            var b5RC = function (x7RC, o6RC, o8RC, gg) {
                var c0RC = _n('v');
                _rz(z, c0RC, 'class', 19, x7RC, o6RC, gg);
                var oBSC = _mz(z, 'g', ['bindtap', 20, 'data-index', 1, 'externalClass', 2, 'mode', 3, 'src', 4], [], x7RC, o6RC, gg);
                _(c0RC, oBSC);
                var cCSC = _n('v');
                _rz(z, cCSC, 'class', 25, x7RC, o6RC, gg);
                var lESC = _n('v');
                _rz(z, lESC, 'class', 26, x7RC, o6RC, gg);
                var aFSC = _oz(z, 27, x7RC, o6RC, gg);
                _(lESC, aFSC);
                _(cCSC, lESC);
                var tGSC = _n('v');
                _rz(z, tGSC, 'class', 28, x7RC, o6RC, gg);
                var eHSC = _oz(z, 29, x7RC, o6RC, gg);
                _(tGSC, eHSC);
                _(cCSC, tGSC);
                var bISC = _n('v');
                _rz(z, bISC, 'class', 30, x7RC, o6RC, gg);
                var oJSC = _oz(z, 31, x7RC, o6RC, gg);
                _(bISC, oJSC);
                _(cCSC, bISC);
                var xKSC = _n('v');
                _rz(z, xKSC, 'class', 32, x7RC, o6RC, gg);
                var oLSC = _oz(z, 33, x7RC, o6RC, gg);
                _(xKSC, oLSC);
                _(cCSC, xKSC);
                var fMSC = _n('v');
                _rz(z, fMSC, 'class', 34, x7RC, o6RC, gg);
                var cNSC = _oz(z, 35, x7RC, o6RC, gg);
                _(fMSC, cNSC);
                _(cCSC, fMSC);
                var oDSC = _v();
                _(cCSC, oDSC);
                if (_oz(z, 36, x7RC, o6RC, gg)) {
                    oDSC.wxVkey = 1;
                    var hOSC = _n('v');
                    _rz(z, hOSC, 'class', 37, x7RC, o6RC, gg);
                    var oPSC = _oz(z, 38, x7RC, o6RC, gg);
                    _(hOSC, oPSC);
                    _(oDSC, hOSC);
                } else if (_oz(z, 39, x7RC, o6RC, gg)) {
                    oDSC.wxVkey = 2;
                    var cQSC = _n('v');
                    _rz(z, cQSC, 'class', 40, x7RC, o6RC, gg);
                    var oRSC = _oz(z, 41, x7RC, o6RC, gg);
                    _(cQSC, oRSC);
                    _(oDSC, cQSC);
                } else if (_oz(z, 42, x7RC, o6RC, gg)) {
                    oDSC.wxVkey = 3;
                    var lSSC = _n('v');
                    _rz(z, lSSC, 'class', 43, x7RC, o6RC, gg);
                    var aTSC = _oz(z, 44, x7RC, o6RC, gg);
                    _(lSSC, aTSC);
                    _(oDSC, lSSC);
                } else if (_oz(z, 45, x7RC, o6RC, gg)) {
                    oDSC.wxVkey = 4;
                    var tUSC = _n('v');
                    _rz(z, tUSC, 'class', 46, x7RC, o6RC, gg);
                    var eVSC = _oz(z, 47, x7RC, o6RC, gg);
                    _(tUSC, eVSC);
                    _(oDSC, tUSC);
                }
                oDSC.wxXCkey = 1;
                _(c0RC, cCSC);
                var hASC = _v();
                _(c0RC, hASC);
                if (_oz(z, 48, x7RC, o6RC, gg)) {
                    hASC.wxVkey = 1;
                    var bWSC = _mz(z, 'v', ['bindtap', 49, 'class', 1, 'data-index', 2], [], x7RC, o6RC, gg);
                    var oXSC = _oz(z, 52, x7RC, o6RC, gg);
                    _(bWSC, oXSC);
                    _(hASC, bWSC);
                }
                hASC.wxXCkey = 1;
                _(o8RC, c0RC);
                return o8RC;
            };
            e4RC.wxXCkey = 4;
            _2z(z, 17, b5RC, e, s, gg, e4RC, 'item', 'index', 'key');
            _(r, bQRC);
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
                g = '$gwx7_XC_23';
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
    $gwx7_XC_23();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/$/nk.wxml'] = [$gwx7_XC_23, './packageToB/$/nk.wxml'];
} else {
    __wxAppCode__['packageToB/$/nk.wxml'] = $gwx7_XC_23('./packageToB/$/nk.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/$/nk.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'hd8{padding:',
            [0, 24],
            '}\n.',
            [1],
            'hd8 .',
            [1],
            'hd9{align-items:center;background-color:rgba(7,193,96,.08);border-radius:',
            [0, 8],
            ';color:#151519;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 72],
            ';line-height:1;padding:0 ',
            [0, 24],
            '}\n.',
            [1],
            'hd8 .',
            [1],
            'hd9 .',
            [1],
            'lq{color:var(--theme-color-green,#07c160);font-size:',
            [0, 28],
            ';font-weight:700}\n.',
            [1],
            'hd8 .',
            [1],
            'hd9.',
            [1],
            'g6z{background-color:rgba(250,81,81,.08)}\n.',
            [1],
            'hd8 .',
            [1],
            'hd9.',
            [1],
            'g6z .',
            [1],
            'lq{color:#fa5151}\n.',
            [1],
            'hd8 .',
            [1],
            'ack{display:flex;line-height:',
            [0, 34],
            ';margin-top:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'hd8 .',
            [1],
            'ack .',
            [1],
            'g3{border:',
            [0, 2],
            ' solid rgba(0,0,0,.08);border-radius:',
            [0, 8],
            ';flex-shrink:0;height:',
            [0, 264],
            ';width:',
            [0, 180],
            '}\n.',
            [1],
            'hd8 .',
            [1],
            'ack .',
            [1],
            'ah-{flex:1;margin-left:',
            [0, 24],
            ';width:',
            [0, 200],
            '}\n.',
            [1],
            'hd8 .',
            [1],
            'ack .',
            [1],
            't{color:#151516;font-size:',
            [0, 26],
            ';font-weight:500;margin-bottom:',
            [0, 8],
            '}\n.',
            [1],
            'hd8 .',
            [1],
            'ack .',
            [1],
            'dl{color:#58595b;font-size:',
            [0, 26],
            ';margin:',
            [0, 4],
            ' 0}\n.',
            [1],
            'hd8 .',
            [1],
            'ack .',
            [1],
            'hd_{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'hd8 .',
            [1],
            'ack .',
            [1],
            'g6z{color:#fa5151;display:flex}\n.',
            [1],
            'hd8 .',
            [1],
            'ack .',
            [1],
            'g6z::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6fa2.png.slim.png");background-repeat:no-repeat;background-size:contain;content:"";flex-shrink:0;height:',
            [0, 34],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 34],
            '}\n.',
            [1],
            'hd8 .',
            [1],
            'ack .',
            [1],
            'dyo{color:#9c9c9c;font-size:',
            [0, 24],
            ';position:absolute;right:0;top:0}\n'
        ],
        undefined,
        {
            path: './packageToB/$/nk.wxss'
        }
    );
}
