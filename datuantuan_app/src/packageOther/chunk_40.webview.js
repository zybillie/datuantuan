$gwx15_XC_35 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_35 || [];
        function gz$gwx15_XC_35_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_35_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_35_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_35_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '消息接收人']);
                Z([[7], [3, 'isLoaded']]);
                Z([[6], [[7], [3, 'onlineDivideList']], [3, 'length']]);
                Z([3, 'fm_ fnb']);
                Z([3, 'forwardChatMemberSetting']);
                Z([3, 'fm-']);
                Z([[6], [[7], [3, 'ROLE_TYPE']], [3, 'ONLINE_DIVIDE']]);
                Z([3, 'left']);
                Z([3, 't']);
                Z([3, '消息接收人']);
                Z([3, 'dl']);
                Z([3, '当您设置的接收人在线时，将接收到团员消息']);
                Z([3, 'right']);
                Z([a, [3, ' 共'], [[6], [[7], [3, 'onlineDivideList']], [3, 'length']], [3, '人 ']]);
                Z([3, 'wx/e78a.png']);
                Z([3, 'e_']);
                Z([3, 'fna']);
                Z([[7], [3, 'onlineDivideList']]);
                Z([3, 'userNo']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'offlineList']], [3, 'length']]);
                Z([3, 'fm_']);
                Z(z[5]);
                Z(z[6]);
                Z([[6], [[7], [3, 'ROLE_TYPE']], [3, 'OFFLINE']]);
                Z(z[8]);
                Z(z[9]);
                Z([3, '离线消息接收人']);
                Z(z[11]);
                Z([3, '团长和管理员均不在小程序及pc端聊天环境时时，消息将分配给您设置的人']);
                Z(z[13]);
                Z([a, z[14][1], [[6], [[7], [3, 'offlineList']], [3, 'length']], z[14][3]]);
                Z(z[15]);
                Z(z[16]);
                Z(z[17]);
                Z([[7], [3, 'offlineList']]);
                Z(z[19]);
                Z(z[20]);
                Z(z[21]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_35_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_35_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_35 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_35 = true;
        var x = ['./packageOther/pages/messageReceiveOverview/messageReceiveOverview.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_35_1();
            var a2RC = _n('r');
            _rz(z, a2RC, 'style', 0, e, s, gg);
            var e4RC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(a2RC, e4RC);
            var t3RC = _v();
            _(a2RC, t3RC);
            if (_oz(z, 2, e, s, gg)) {
                t3RC.wxVkey = 1;
                var b5RC = _v();
                _(t3RC, b5RC);
                if (_oz(z, 3, e, s, gg)) {
                    b5RC.wxVkey = 1;
                    var x7RC = _n('v');
                    _rz(z, x7RC, 'class', 4, e, s, gg);
                    var o8RC = _mz(z, 'v', ['bind:tap', 5, 'class', 1, 'data-type', 2], [], e, s, gg);
                    var f9RC = _n('v');
                    _rz(z, f9RC, 'class', 8, e, s, gg);
                    var c0RC = _n('v');
                    _rz(z, c0RC, 'class', 9, e, s, gg);
                    var hASC = _oz(z, 10, e, s, gg);
                    _(c0RC, hASC);
                    _(f9RC, c0RC);
                    var oBSC = _n('v');
                    _rz(z, oBSC, 'class', 11, e, s, gg);
                    var cCSC = _oz(z, 12, e, s, gg);
                    _(oBSC, cCSC);
                    _(f9RC, oBSC);
                    _(o8RC, f9RC);
                    var oDSC = _n('v');
                    _rz(z, oDSC, 'class', 13, e, s, gg);
                    var lESC = _oz(z, 14, e, s, gg);
                    _(oDSC, lESC);
                    var aFSC = _mz(z, 'a', ['src', 15, 'vClass', 1], [], e, s, gg);
                    _(oDSC, aFSC);
                    _(o8RC, oDSC);
                    _(x7RC, o8RC);
                    var tGSC = _n('v');
                    _rz(z, tGSC, 'class', 17, e, s, gg);
                    var eHSC = _v();
                    _(tGSC, eHSC);
                    var bISC = function (xKSC, oJSC, oLSC, gg) {
                        var cNSC = _mz(z, 'a', ['src', 20, 'vClass', 1], [], xKSC, oJSC, gg);
                        _(oLSC, cNSC);
                        return oLSC;
                    };
                    eHSC.wxXCkey = 4;
                    _2z(z, 18, bISC, e, s, gg, eHSC, 'item', 'index', 'userNo');
                    _(x7RC, tGSC);
                    _(b5RC, x7RC);
                }
                var o6RC = _v();
                _(t3RC, o6RC);
                if (_oz(z, 22, e, s, gg)) {
                    o6RC.wxVkey = 1;
                    var hOSC = _n('v');
                    _rz(z, hOSC, 'class', 23, e, s, gg);
                    var oPSC = _mz(z, 'v', ['bind:tap', 24, 'class', 1, 'data-type', 2], [], e, s, gg);
                    var cQSC = _n('v');
                    _rz(z, cQSC, 'class', 27, e, s, gg);
                    var oRSC = _n('v');
                    _rz(z, oRSC, 'class', 28, e, s, gg);
                    var lSSC = _oz(z, 29, e, s, gg);
                    _(oRSC, lSSC);
                    _(cQSC, oRSC);
                    var aTSC = _n('v');
                    _rz(z, aTSC, 'class', 30, e, s, gg);
                    var tUSC = _oz(z, 31, e, s, gg);
                    _(aTSC, tUSC);
                    _(cQSC, aTSC);
                    _(oPSC, cQSC);
                    var eVSC = _n('v');
                    _rz(z, eVSC, 'class', 32, e, s, gg);
                    var bWSC = _oz(z, 33, e, s, gg);
                    _(eVSC, bWSC);
                    var oXSC = _mz(z, 'a', ['src', 34, 'vClass', 1], [], e, s, gg);
                    _(eVSC, oXSC);
                    _(oPSC, eVSC);
                    _(hOSC, oPSC);
                    var xYSC = _n('v');
                    _rz(z, xYSC, 'class', 36, e, s, gg);
                    var oZSC = _v();
                    _(xYSC, oZSC);
                    var f1SC = function (h3SC, c2SC, o4SC, gg) {
                        var o6SC = _mz(z, 'a', ['src', 39, 'vClass', 1], [], h3SC, c2SC, gg);
                        _(o4SC, o6SC);
                        return o4SC;
                    };
                    oZSC.wxXCkey = 4;
                    _2z(z, 37, f1SC, e, s, gg, oZSC, 'item', 'index', 'userNo');
                    _(hOSC, xYSC);
                    _(o6RC, hOSC);
                }
                b5RC.wxXCkey = 1;
                b5RC.wxXCkey = 3;
                o6RC.wxXCkey = 1;
                o6RC.wxXCkey = 3;
            }
            t3RC.wxXCkey = 1;
            t3RC.wxXCkey = 3;
            _(r, a2RC);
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
                g = '$gwx15_XC_35';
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
    $gwx15_XC_35();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/messageReceiveOverview/messageReceiveOverview.wxml'] = [
        $gwx15_XC_35,
        './packageOther/pages/messageReceiveOverview/messageReceiveOverview.wxml'
    ];
} else {
    __wxAppCode__['packageOther/pages/messageReceiveOverview/messageReceiveOverview.wxml'] = $gwx15_XC_35(
        './packageOther/pages/messageReceiveOverview/messageReceiveOverview.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/messageReceiveOverview/messageReceiveOverview.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'fm_{background-color:#fff;padding:',
            [0, 32],
            '}\n.',
            [1],
            'fm_ .',
            [1],
            'fm-{align-items:center;display:flex;justify-content:space-between;width:100%}\n.',
            [1],
            'fm_ .',
            [1],
            'fm- .',
            [1],
            'left .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'fm_ .',
            [1],
            'fm- .',
            [1],
            'left .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 32],
            ';margin-top:',
            [0, 16],
            ';max-width:',
            [0, 508],
            '}\n.',
            [1],
            'fm_ .',
            [1],
            'fm- .',
            [1],
            'right{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'fm_ .',
            [1],
            'fm- .',
            [1],
            'right .',
            [1],
            'e_{height:',
            [0, 48],
            ';margin-left:',
            [0, 10],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'fm_ .',
            [1],
            'fna{background-color:rgba(0,0,0,.04);flex-wrap:wrap;margin-top:',
            [0, 32],
            ';min-height:',
            [0, 128],
            ';padding:0 ',
            [0, 24],
            ' ',
            [0, 24],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'fm_ .',
            [1],
            'fna,.',
            [1],
            'fm_ .',
            [1],
            'fna .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';display:flex}\n.',
            [1],
            'fm_ .',
            [1],
            'fna .',
            [1],
            'h{height:',
            [0, 80],
            ';margin-right:',
            [0, 24],
            ';margin-top:',
            [0, 24],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'fnb{margin-bottom:',
            [0, 28],
            '}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/messageReceiveOverview/messageReceiveOverview.wxss'
        }
    );
}
