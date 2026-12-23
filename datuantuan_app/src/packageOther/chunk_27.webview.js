$gwx15_XC_20 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_20 || [];
        function gz$gwx15_XC_20_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'ah5']);
                Z([[7], [3, 'title']]);
                Z([[6], [[7], [3, 'detail']], [3, 'parentOrderSn']]);
                Z([3, 'goToOrderDetail']);
                Z([3, 'card']);
                Z([[7], [3, 'extParams']]);
                Z([[7], [3, 'cardElSn']]);
                Z([3, 'dd3']);
                Z([[6], [[7], [3, 'detail']], [3, 'goodsImg']]);
                Z([3, 'm4']);
                Z([3, 'fo']);
                Z([3, 'fk3 t']);
                Z([a, [3, '订单编号：'], [[6], [[7], [3, 'detail']], [3, 'parentOrderSn']]]);
                Z([3, 'ev']);
                Z([3, 'ah-']);
                Z([3, 'dl']);
                Z([3, 'lj']);
                Z([3, '投诉时间：']);
                Z([3, 'dd']);
                Z([a, [[6], [[7], [3, 'detail']], [3, 'fmtComplaintAt']]]);
                Z(z[16]);
                Z(z[17]);
                Z([3, '投诉原因：']);
                Z(z[19]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'COMPLAINT_2ND_TYPE_MAP']], [[6], [[7], [3, 'detail']], [3, 'complaintSecondType']]],
                        [1, '其他']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'role']],
                    [1, 'c']
                ]);
                Z(z[16]);
                Z(z[17]);
                Z([3, '团员诉求：']);
                Z(z[19]);
                Z([3, 'complaint-text']);
                Z([a, [[6], [[7], [3, 'detail']], [3, 'contentText']]]);
                Z([3, 'amw']);
                Z([1, false]);
                Z([[6], [[7], [3, 'detail']], [3, 'fmtContentImg']]);
                Z([1, 16]);
                Z([3, 'att']);
                Z([1, 174]);
                Z(z[38]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'detail']], [3, 'parentOrderSn']],
                    [
                        [2, '!=='],
                        [[6], [[7], [3, 'detail']], [3, 'orderComplaintStatus']],
                        [[6], [[7], [3, 'COMPLAINT_STATUS']], [3, 'COMPLETE']]
                    ]
                ]);
                Z([3, 'ha']);
                Z([3, 'ak4']);
                Z([
                    [2, '==='],
                    [[7], [3, 'role']],
                    [1, 'b']
                ]);
                Z([3, 'P7']);
                Z([3, 'btn as_']);
                Z(z[6]);
                Z([[6], [[7], [3, 'PAGE_EL_SN']], [3, 'detailAppealBtn']]);
                Z([
                    a,
                    [3, ' '],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'APPEAL_STATUS_MAP']], [[6], [[7], [3, 'detail']], [3, 'appealStatus']]],
                        [1, '我要申诉']
                    ],
                    [3, ' ']
                ]);
                Z(z[4]);
                Z([3, 'btn as9']);
                Z([3, 'button']);
                Z(z[6]);
                Z([[6], [[7], [3, 'PAGE_EL_SN']], [3, 'detailHandleBtn']]);
                Z([3, ' 处理售后 ']);
                Z(z[26]);
                Z([3, 'withdraw']);
                Z(z[45]);
                Z(z[6]);
                Z([[6], [[7], [3, 'PAGE_EL_SN']], [3, 'detailWithDrawBtn']]);
                Z([3, ' 投诉撤销 ']);
                Z([[7], [3, 'showAppealFailDialog']]);
                Z([3, 'P_']);
                Z([3, 'inner']);
                Z([3, 'ak3']);
                Z([3, 't']);
                Z([3, '本次申诉失败']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'detail']], [3, 'curAppealCount']],
                    [1, 2]
                ]);
                Z(z[19]);
                Z([3, ' 本单已申诉失败2次，不再支持申诉。 ']);
                Z(z[62]);
                Z([3, 'btn']);
                Z([3, '知道了']);
                Z([3, 'forwardOfficialCustomer']);
                Z([3, 'c6t']);
                Z([3, 'wx/e468']);
                Z([3, ' 联系官方客服 ']);
                Z(z[19]);
                Z([
                    a,
                    z[48][1],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'detail']], [3, 'reply']],
                        [1, '您提交的申诉经审核暂未通过。请认真遵守《快团团用户服务协议》等规定，共同创造良好的社群团购环境。']
                    ],
                    z[48][1]
                ]);
                Z([3, 'P8']);
                Z(z[71]);
                Z([3, '再次申诉']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_20 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_20 = true;
        var x = ['./packageOther/pages/complaintDetail/complaintDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_20_1();
            var cRPB = _n('r');
            _rz(z, cRPB, 'style', 0, e, s, gg);
            var oVPB = _n('v');
            _rz(z, oVPB, 'class', 1, e, s, gg);
            _(cRPB, oVPB);
            var lWPB = _mz(z, 'el', ['usePlace', -1, 'title', 2], [], e, s, gg);
            _(cRPB, lWPB);
            var hSPB = _v();
            _(cRPB, hSPB);
            if (_oz(z, 3, e, s, gg)) {
                hSPB.wxVkey = 1;
                var aXPB = _mz(z, 'e', ['useNew', -1, 'bindtap', 4, 'data-element', 1, 'extParams', 2, 'log', 3, 'observerClass', 4], [], e, s, gg);
                var tYPB = _mz(z, 'a', ['src', 9, 'vClass', 1], [], e, s, gg);
                _(aXPB, tYPB);
                var eZPB = _n('v');
                _rz(z, eZPB, 'class', 11, e, s, gg);
                var b1PB = _n('v');
                _rz(z, b1PB, 'class', 12, e, s, gg);
                var o2PB = _oz(z, 13, e, s, gg);
                _(b1PB, o2PB);
                _(eZPB, b1PB);
                _(aXPB, eZPB);
                var x3PB = _n('v');
                _rz(z, x3PB, 'class', 14, e, s, gg);
                _(aXPB, x3PB);
                _(hSPB, aXPB);
            }
            var o4PB = _n('v');
            _rz(z, o4PB, 'class', 15, e, s, gg);
            var c6PB = _n('v');
            _rz(z, c6PB, 'class', 16, e, s, gg);
            var h7PB = _n('v');
            _rz(z, h7PB, 'class', 17, e, s, gg);
            var o8PB = _oz(z, 18, e, s, gg);
            _(h7PB, o8PB);
            _(c6PB, h7PB);
            var c9PB = _n('v');
            _rz(z, c9PB, 'class', 19, e, s, gg);
            var o0PB = _oz(z, 20, e, s, gg);
            _(c9PB, o0PB);
            _(c6PB, c9PB);
            _(o4PB, c6PB);
            var lAQB = _n('v');
            _rz(z, lAQB, 'class', 21, e, s, gg);
            var aBQB = _n('v');
            _rz(z, aBQB, 'class', 22, e, s, gg);
            var tCQB = _oz(z, 23, e, s, gg);
            _(aBQB, tCQB);
            _(lAQB, aBQB);
            var eDQB = _n('v');
            _rz(z, eDQB, 'class', 24, e, s, gg);
            var bEQB = _oz(z, 25, e, s, gg);
            _(eDQB, bEQB);
            _(lAQB, eDQB);
            _(o4PB, lAQB);
            var f5PB = _v();
            _(o4PB, f5PB);
            if (_oz(z, 26, e, s, gg)) {
                f5PB.wxVkey = 1;
                var oFQB = _n('v');
                _rz(z, oFQB, 'class', 27, e, s, gg);
                var xGQB = _n('v');
                _rz(z, xGQB, 'class', 28, e, s, gg);
                var oHQB = _oz(z, 29, e, s, gg);
                _(xGQB, oHQB);
                _(oFQB, xGQB);
                var fIQB = _n('v');
                _rz(z, fIQB, 'class', 30, e, s, gg);
                var cJQB = _n('v');
                _rz(z, cJQB, 'class', 31, e, s, gg);
                var hKQB = _oz(z, 32, e, s, gg);
                _(cJQB, hKQB);
                _(fIQB, cJQB);
                var oLQB = _n('v');
                _rz(z, oLQB, 'class', 33, e, s, gg);
                var cMQB = _mz(z, 'ee', ['noGrayBg', -1, 'canEdit', 34, 'galleryUrl', 1, 'grap', 2, 'imgClass', 3, 'itemHeight', 4, 'itemWidth', 5], [], e, s, gg);
                _(oLQB, cMQB);
                _(fIQB, oLQB);
                _(oFQB, fIQB);
                _(f5PB, oFQB);
            }
            f5PB.wxXCkey = 1;
            f5PB.wxXCkey = 3;
            _(cRPB, o4PB);
            var oNQB = _n('t');
            _(cRPB, oNQB);
            var oTPB = _v();
            _(cRPB, oTPB);
            if (_oz(z, 40, e, s, gg)) {
                oTPB.wxVkey = 1;
                var lOQB = _n('v');
                _rz(z, lOQB, 'class', 41, e, s, gg);
                var aPQB = _n('v');
                _rz(z, aPQB, 'class', 42, e, s, gg);
                var tQQB = _v();
                _(aPQB, tQQB);
                if (_oz(z, 43, e, s, gg)) {
                    tQQB.wxVkey = 1;
                    var bSQB = _mz(z, 'v', ['bindtap', 44, 'class', 1], [], e, s, gg);
                    var oTQB = _mz(z, 'e', ['useNew', -1, 'extParams', 46, 'log', 1], [], e, s, gg);
                    var xUQB = _oz(z, 48, e, s, gg);
                    _(oTQB, xUQB);
                    _(bSQB, oTQB);
                    _(tQQB, bSQB);
                    var oVQB = _mz(z, 'v', ['bindtap', 49, 'class', 1, 'data-element', 2], [], e, s, gg);
                    var fWQB = _mz(z, 'e', ['useNew', -1, 'extParams', 52, 'log', 1], [], e, s, gg);
                    var cXQB = _oz(z, 54, e, s, gg);
                    _(fWQB, cXQB);
                    _(oVQB, fWQB);
                    _(tQQB, oVQB);
                }
                var eRQB = _v();
                _(aPQB, eRQB);
                if (_oz(z, 55, e, s, gg)) {
                    eRQB.wxVkey = 1;
                    var hYQB = _mz(z, 'v', ['bindtap', 56, 'class', 1], [], e, s, gg);
                    var oZQB = _mz(z, 'e', ['useNew', -1, 'extParams', 58, 'log', 1], [], e, s, gg);
                    var c1QB = _oz(z, 60, e, s, gg);
                    _(oZQB, c1QB);
                    _(hYQB, oZQB);
                    _(eRQB, hYQB);
                }
                tQQB.wxXCkey = 1;
                tQQB.wxXCkey = 3;
                eRQB.wxXCkey = 1;
                eRQB.wxXCkey = 3;
                _(lOQB, aPQB);
                var o2QB = _n('t');
                _(lOQB, o2QB);
                _(oTPB, lOQB);
            }
            var cUPB = _v();
            _(cRPB, cUPB);
            if (_oz(z, 61, e, s, gg)) {
                cUPB.wxVkey = 1;
                var l3QB = _mz(z, 'c', ['bind:close', 62, 'closeType', 1], [], e, s, gg);
                var a4QB = _n('v');
                _rz(z, a4QB, 'class', 64, e, s, gg);
                var e6QB = _n('v');
                _rz(z, e6QB, 'class', 65, e, s, gg);
                var b7QB = _oz(z, 66, e, s, gg);
                _(e6QB, b7QB);
                _(a4QB, e6QB);
                var t5QB = _v();
                _(a4QB, t5QB);
                if (_oz(z, 67, e, s, gg)) {
                    t5QB.wxVkey = 1;
                    var o8QB = _n('v');
                    _rz(z, o8QB, 'class', 68, e, s, gg);
                    var x9QB = _oz(z, 69, e, s, gg);
                    _(o8QB, x9QB);
                    _(t5QB, o8QB);
                    var o0QB = _mz(z, 'v', ['bindtap', 70, 'class', 1], [], e, s, gg);
                    var fARB = _oz(z, 72, e, s, gg);
                    _(o0QB, fARB);
                    _(t5QB, o0QB);
                    var cBRB = _mz(z, 'v', ['bindtap', 73, 'class', 1], [], e, s, gg);
                    var hCRB = _n('a');
                    _rz(z, hCRB, 'src', 75, e, s, gg);
                    _(cBRB, hCRB);
                    var oDRB = _oz(z, 76, e, s, gg);
                    _(cBRB, oDRB);
                    _(t5QB, cBRB);
                } else {
                    t5QB.wxVkey = 2;
                    var cERB = _n('v');
                    _rz(z, cERB, 'class', 77, e, s, gg);
                    var oFRB = _oz(z, 78, e, s, gg);
                    _(cERB, oFRB);
                    _(t5QB, cERB);
                    var lGRB = _mz(z, 'v', ['bindtap', 79, 'class', 1], [], e, s, gg);
                    var aHRB = _oz(z, 81, e, s, gg);
                    _(lGRB, aHRB);
                    _(t5QB, lGRB);
                }
                t5QB.wxXCkey = 1;
                t5QB.wxXCkey = 3;
                _(l3QB, a4QB);
                _(cUPB, l3QB);
            }
            hSPB.wxXCkey = 1;
            hSPB.wxXCkey = 3;
            oTPB.wxXCkey = 1;
            oTPB.wxXCkey = 3;
            cUPB.wxXCkey = 1;
            cUPB.wxXCkey = 3;
            _(r, cRPB);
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
                g = '$gwx15_XC_20';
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
    $gwx15_XC_20();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/complaintDetail/complaintDetail.wxml'] = [$gwx15_XC_20, './packageOther/pages/complaintDetail/complaintDetail.wxml'];
} else {
    __wxAppCode__['packageOther/pages/complaintDetail/complaintDetail.wxml'] = $gwx15_XC_20('./packageOther/pages/complaintDetail/complaintDetail.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/complaintDetail/complaintDetail.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ah5{background-color:#fff;height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:-1}\n.',
            [1],
            'dd3{align-items:center;box-shadow:inset ',
            [0, 0],
            ' ',
            [0, -2],
            ' ',
            [0, 0],
            ' ',
            [0, 0],
            ' rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'dd3 .',
            [1],
            'm4{border-radius:',
            [0, 8],
            ';height:',
            [0, 108],
            ';width:',
            [0, 108],
            '}\n.',
            [1],
            'dd3 .',
            [1],
            'fo{align-items:center;display:flex;flex-grow:1;padding-left:',
            [0, 16],
            ';width:',
            [0, 562],
            '}\n.',
            [1],
            'dd3 .',
            [1],
            'fo .',
            [1],
            'fk3{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.',
            [1],
            'dd3 .',
            [1],
            'fo .',
            [1],
            't{color:#151519;font-family:PingFangSC-Regular;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'dd3 .',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'ah-{padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 108],
            '}\n.',
            [1],
            'ah- .',
            [1],
            'dl{display:flex;font-family:PingFangSC-Regular;font-size:',
            [0, 26],
            ';line-height:',
            [0, 36],
            '}\n.',
            [1],
            'ah- .',
            [1],
            'dl:not(:first-child){margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'ah- .',
            [1],
            'dl .',
            [1],
            'lj{color:#58595b;flex:0;white-space:nowrap}\n.',
            [1],
            'ah- .',
            [1],
            'dl .',
            [1],
            'dd{color:#151516;flex:1}\n.',
            [1],
            'ah- .',
            [1],
            'dl .',
            [1],
            'dd .',
            [1],
            'amw{margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'ah- .',
            [1],
            'dl .',
            [1],
            'dd .',
            [1],
            'amw .',
            [1],
            'att{border-radius:',
            [0, 8],
            '}\n.',
            [1],
            'ha{background-color:#fff;bottom:0;box-shadow:inset ',
            [0, 0],
            ' ',
            [0, 2],
            ' ',
            [0, 0],
            ' ',
            [0, 0],
            ' rgba(0,0,0,.03);left:0;position:fixed;width:100%;z-index:1}\n.',
            [1],
            'ha .',
            [1],
            'ak4{height:',
            [0, 92],
            ';justify-content:flex-end;padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'ha .',
            [1],
            'ak4,.',
            [1],
            'ha .',
            [1],
            'ak4 .',
            [1],
            'btn{align-items:center;display:flex}\n.',
            [1],
            'ha .',
            [1],
            'ak4 .',
            [1],
            'btn{border-radius:',
            [0, 8],
            ';font-family:PingFangSC-Regular;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;line-height:',
            [0, 28],
            ';margin-left:',
            [0, 16],
            ';width:',
            [0, 144],
            '}\n.',
            [1],
            'ha .',
            [1],
            'ak4 .',
            [1],
            'btn.',
            [1],
            'as_{border:',
            [0, 2],
            ' solid rgba(0,0,0,.16);color:#151516}\n.',
            [1],
            'ha .',
            [1],
            'ak4 .',
            [1],
            'btn.',
            [1],
            'as9{background:#07c160;color:#fff}\n.',
            [1],
            'ak3{align-items:center;background-color:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;justify-content:space-between;padding:',
            [0, 40],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'ak3 .',
            [1],
            't{color:#151516;font-family:PingFangSC-Medium;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            ';text-align:center}\n.',
            [1],
            'ak3 .',
            [1],
            'dd{color:#58595b;font-family:PingFangSC-Regular;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'ak3 .',
            [1],
            'btn{background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-family:PingFangSC-Regular;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 46],
            ';margin-top:',
            [0, 40],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'ak3 .',
            [1],
            'btn,.',
            [1],
            'ak3 .',
            [1],
            'c6t{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'ak3 .',
            [1],
            'c6t{color:#07c160;font-size:',
            [0, 28],
            ';font-weight:400;line-height:',
            [0, 28],
            ';margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'ak3 .',
            [1],
            'c6t wx-image{height:',
            [0, 36],
            ';margin-right:',
            [0, 12],
            ';width:',
            [0, 36],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageOther/pages/complaintDetail/complaintDetail.wxss:1:2349)',
        {
            path: './packageOther/pages/complaintDetail/complaintDetail.wxss'
        }
    );
}
