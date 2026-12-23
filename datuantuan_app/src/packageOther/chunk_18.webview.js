$gwx15_XC_10 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_10 || [];
        function gz$gwx15_XC_10_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '自动回复设置']);
                Z([[7], [3, 'SETTING_LIST']]);
                Z([3, 'goToDetail']);
                Z([3, 'ack']);
                Z([[6], [[7], [3, 'item']], [3, 'id']]);
                Z([3, 'apx']);
                Z([3, 't']);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'title']], [3, ' ']]);
                Z([3, 'by2']);
                Z([3, 'd4']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'REPLY_STATUS']], [3, 'ON']],
                            [[6], [[7], [3, 'item']], [3, 'replyStatus']]
                        ],
                        [1, '已启用'],
                        [1, '未启用 ']
                    ]
                ]);
                Z([3, 'd']);
                Z([3, 'dl']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'desc']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_10 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_10 = true;
        var x = ['./packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_10_1();
            var tGFB = _n('r');
            _rz(z, tGFB, 'style', 0, e, s, gg);
            var eHFB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tGFB, eHFB);
            var bIFB = _v();
            _(tGFB, bIFB);
            var oJFB = function (oLFB, xKFB, fMFB, gg) {
                var hOFB = _mz(z, 'v', ['bind:tap', 3, 'class', 1, 'data-id', 2], [], oLFB, xKFB, gg);
                var oPFB = _n('v');
                _rz(z, oPFB, 'class', 6, oLFB, xKFB, gg);
                var cQFB = _n('v');
                _rz(z, cQFB, 'class', 7, oLFB, xKFB, gg);
                var oRFB = _oz(z, 8, oLFB, xKFB, gg);
                _(cQFB, oRFB);
                _(oPFB, cQFB);
                var lSFB = _n('v');
                _rz(z, lSFB, 'class', 9, oLFB, xKFB, gg);
                var aTFB = _n('text');
                _rz(z, aTFB, 'class', 10, oLFB, xKFB, gg);
                var tUFB = _oz(z, 11, oLFB, xKFB, gg);
                _(aTFB, tUFB);
                _(lSFB, aTFB);
                var eVFB = _n('v');
                _rz(z, eVFB, 'class', 12, oLFB, xKFB, gg);
                _(lSFB, eVFB);
                _(oPFB, lSFB);
                _(hOFB, oPFB);
                var bWFB = _n('v');
                _rz(z, bWFB, 'class', 13, oLFB, xKFB, gg);
                var oXFB = _oz(z, 14, oLFB, xKFB, gg);
                _(bWFB, oXFB);
                _(hOFB, bWFB);
                _(fMFB, hOFB);
                return fMFB;
            };
            bIFB.wxXCkey = 2;
            _2z(z, 2, oJFB, e, s, gg, bIFB, 'item', 'index', '');
            _(r, tGFB);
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
                g = '$gwx15_XC_10';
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
    $gwx15_XC_10();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.wxml'] = [
        $gwx15_XC_10,
        './packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.wxml'
    ];
} else {
    __wxAppCode__['packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.wxml'] = $gwx15_XC_10(
        './packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ack{background-color:#fff;margin-bottom:',
            [0, 24],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'ack .',
            [1],
            'apx{display:flex;justify-content:space-between;margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'ack .',
            [1],
            'apx .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            '}\n.',
            [1],
            'ack .',
            [1],
            'apx .',
            [1],
            'by2{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'ack .',
            [1],
            'apx .',
            [1],
            'by2 .',
            [1],
            'd4{margin-right:',
            [0, 8],
            '}\n.',
            [1],
            'ack .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 28],
            '}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/chatAutoReplySettingList/chatAutoReplySettingList.wxss'
        }
    );
}
