$gwx15_XC_22 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_22 || [];
        function gz$gwx15_XC_22_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'codeNo']],
                        [1, '修改'],
                        [1, '新建']
                    ],
                    [3, '渠道订阅码']
                ]);
                Z([3, 'fk6']);
                Z([3, 'eqj']);
                Z([3, 'lj']);
                Z([3, '渠道名称']);
                Z([3, 'handleChanngeInput']);
                Z([3, 'fk7']);
                Z([3, '40']);
                Z([3, '请输入渠道名称，如1号门店、公众号']);
                Z([3, 'fk8']);
                Z([[7], [3, 'channelName']]);
                Z(z[3]);
                Z(z[4]);
                Z([3, '投放页面']);
                Z([3, 'right']);
                Z([3, 'handleCodeType']);
                Z([3, 'fk9']);
                Z([[6], [[7], [3, 'CODE_TYPE']], [3, 'CAPTAIN']]);
                Z([[7], [3, 'isModify']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'codeType']],
                    [[6], [[7], [3, 'CODE_TYPE']], [3, 'CAPTAIN']]
                ]);
                Z([3, '个人主页']);
                Z(z[16]);
                Z(z[17]);
                Z([[6], [[7], [3, 'CODE_TYPE']], [3, 'TOPIC']]);
                Z(z[19]);
                Z([
                    [2, '==='],
                    [[7], [3, 'codeType']],
                    [[6], [[7], [3, 'CODE_TYPE']], [3, 'TOPIC']]
                ]);
                Z([3, '专题']);
                Z(z[26]);
                Z(z[3]);
                Z(z[4]);
                Z([3, '投放的专题']);
                Z([3, 'handleNavToTopic']);
                Z(z[15]);
                Z([[7], [3, 'activityTopicTitle']]);
                Z([a, [[7], [3, 'activityTopicTitle']]]);
                Z([3, 'gu']);
                Z([3, '请选择']);
                Z([3, 'ev']);
                Z([3, 'fk_']);
                Z([3, 'fk-']);
                Z([3, 't']);
                Z([3, '效果预览']);
                Z([3, 'd8v']);
                Z([3, 'wx/30f7']);
                Z([3, 'att']);
                Z([3, 'b50']);
                Z([[6], [[7], [3, 'userInfo']], [3, 'avatar']]);
                Z([3, 'h']);
                Z(z[15]);
                Z([3, 'g4']);
                Z([a, [[7], [3, 'fmtNickName']]]);
                Z([3, 'e0h']);
                Z([a, [[7], [3, 'channelName']]]);
                Z([3, 'wx/6aba.png']);
                Z([3, 'fla']);
                Z([3, '138']);
                Z([3, 'ha']);
                Z([3, 'handleConfirm']);
                Z([3, 'btn']);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_22 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_22 = true;
        var x = ['./packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_22_1();
            var tGTB = _n('r');
            _rz(z, tGTB, 'style', 0, e, s, gg);
            var eHTB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tGTB, eHTB);
            var bITB = _n('v');
            _rz(z, bITB, 'class', 2, e, s, gg);
            var xKTB = _n('v');
            _rz(z, xKTB, 'class', 3, e, s, gg);
            var oLTB = _n('v');
            _rz(z, oLTB, 'class', 4, e, s, gg);
            var fMTB = _oz(z, 5, e, s, gg);
            _(oLTB, fMTB);
            _(xKTB, oLTB);
            var cNTB = _mz(z, 'input', ['bindinput', 6, 'class', 1, 'maxlength', 2, 'placeholder', 3, 'placeholderClass', 4, 'value', 5], [], e, s, gg);
            _(xKTB, cNTB);
            _(bITB, xKTB);
            var hOTB = _n('v');
            _rz(z, hOTB, 'class', 12, e, s, gg);
            var oPTB = _n('v');
            _rz(z, oPTB, 'class', 13, e, s, gg);
            var cQTB = _oz(z, 14, e, s, gg);
            _(oPTB, cQTB);
            _(hOTB, oPTB);
            var oRTB = _n('v');
            _rz(z, oRTB, 'class', 15, e, s, gg);
            var lSTB = _mz(z, 'v', ['bindtap', 16, 'class', 1, 'data-type', 2], [], e, s, gg);
            var aTTB = _mz(z, 'm', ['disabled', 19, 'select', 1], [], e, s, gg);
            _(lSTB, aTTB);
            var tUTB = _n('text');
            var eVTB = _oz(z, 21, e, s, gg);
            _(tUTB, eVTB);
            _(lSTB, tUTB);
            _(oRTB, lSTB);
            var bWTB = _mz(z, 'v', ['bindtap', 22, 'class', 1, 'data-type', 2], [], e, s, gg);
            var oXTB = _mz(z, 'm', ['disabled', 25, 'select', 1], [], e, s, gg);
            _(bWTB, oXTB);
            var xYTB = _n('text');
            var oZTB = _oz(z, 27, e, s, gg);
            _(xYTB, oZTB);
            _(bWTB, xYTB);
            _(oRTB, bWTB);
            _(hOTB, oRTB);
            _(bITB, hOTB);
            var oJTB = _v();
            _(bITB, oJTB);
            if (_oz(z, 28, e, s, gg)) {
                oJTB.wxVkey = 1;
                var f1TB = _n('v');
                _rz(z, f1TB, 'class', 29, e, s, gg);
                var c2TB = _n('v');
                _rz(z, c2TB, 'class', 30, e, s, gg);
                var h3TB = _oz(z, 31, e, s, gg);
                _(c2TB, h3TB);
                _(f1TB, c2TB);
                var o4TB = _mz(z, 'v', ['bindtap', 32, 'class', 1], [], e, s, gg);
                var c5TB = _v();
                _(o4TB, c5TB);
                if (_oz(z, 34, e, s, gg)) {
                    c5TB.wxVkey = 1;
                    var o6TB = _oz(z, 35, e, s, gg);
                    _(c5TB, o6TB);
                } else {
                    c5TB.wxVkey = 2;
                    var l7TB = _n('text');
                    _rz(z, l7TB, 'class', 36, e, s, gg);
                    var a8TB = _oz(z, 37, e, s, gg);
                    _(l7TB, a8TB);
                    _(c5TB, l7TB);
                }
                var t9TB = _n('v');
                _rz(z, t9TB, 'class', 38, e, s, gg);
                _(o4TB, t9TB);
                c5TB.wxXCkey = 1;
                _(f1TB, o4TB);
                _(oJTB, f1TB);
            }
            oJTB.wxXCkey = 1;
            _(tGTB, bITB);
            var e0TB = _n('v');
            _rz(z, e0TB, 'class', 39, e, s, gg);
            _(tGTB, e0TB);
            var bAUB = _n('v');
            _rz(z, bAUB, 'class', 40, e, s, gg);
            var oBUB = _n('v');
            _rz(z, oBUB, 'class', 41, e, s, gg);
            var xCUB = _oz(z, 42, e, s, gg);
            _(oBUB, xCUB);
            _(bAUB, oBUB);
            var oDUB = _n('v');
            _rz(z, oDUB, 'class', 43, e, s, gg);
            var fEUB = _mz(z, 'a', ['src', 44, 'vClass', 1], [], e, s, gg);
            _(oDUB, fEUB);
            var cFUB = _n('v');
            _rz(z, cFUB, 'class', 46, e, s, gg);
            var hGUB = _mz(z, 'a', ['src', 47, 'vClass', 1], [], e, s, gg);
            _(cFUB, hGUB);
            var oHUB = _n('v');
            _rz(z, oHUB, 'class', 49, e, s, gg);
            var cIUB = _n('v');
            _rz(z, cIUB, 'class', 50, e, s, gg);
            var oJUB = _oz(z, 51, e, s, gg);
            _(cIUB, oJUB);
            _(oHUB, cIUB);
            var lKUB = _n('v');
            _rz(z, lKUB, 'class', 52, e, s, gg);
            var aLUB = _oz(z, 53, e, s, gg);
            _(lKUB, aLUB);
            _(oHUB, lKUB);
            _(cFUB, oHUB);
            _(oDUB, cFUB);
            var tMUB = _mz(z, 'a', ['src', 54, 'vClass', 1], [], e, s, gg);
            _(oDUB, tMUB);
            _(bAUB, oDUB);
            _(tGTB, bAUB);
            var eNUB = _n('t');
            _rz(z, eNUB, 'deltaHeight', 56, e, s, gg);
            _(tGTB, eNUB);
            var bOUB = _n('v');
            _rz(z, bOUB, 'class', 57, e, s, gg);
            var oPUB = _mz(z, 'v', ['bind:tap', 58, 'class', 1], [], e, s, gg);
            var xQUB = _oz(z, 60, e, s, gg);
            _(oPUB, xQUB);
            _(bOUB, oPUB);
            var oRUB = _n('t');
            _(bOUB, oRUB);
            _(tGTB, bOUB);
            _(r, tGTB);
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
                g = '$gwx15_XC_22';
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
    $gwx15_XC_22();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxml'] = [
        $gwx15_XC_22,
        './packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxml'
    ];
} else {
    __wxAppCode__['packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxml'] = $gwx15_XC_22(
        './packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'eqj,.',
            [1],
            'fk6,body{background:#fff}\n.',
            [1],
            'eqj{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 96],
            ';justify-content:space-between;padding:',
            [0, 32],
            '}\n.',
            [1],
            'eqj:last-child{border-bottom:none}\n.',
            [1],
            'eqj .',
            [1],
            'lj{color:#151516;font-size:',
            [0, 30],
            ';height:',
            [0, 44],
            '}\n.',
            [1],
            'eqj .',
            [1],
            'fk7{color:#58595b;font-size:',
            [0, 30],
            ';text-align:right;width:',
            [0, 560],
            '}\n.',
            [1],
            'eqj .',
            [1],
            'fk8{color:#9c9c9c}\n.',
            [1],
            'eqj .',
            [1],
            'fk9,.',
            [1],
            'eqj .',
            [1],
            'right{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'eqj .',
            [1],
            'fk9{margin-left:',
            [0, 64],
            '}\n.',
            [1],
            'eqj .',
            [1],
            'fk9 wx-text{margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'eqj .',
            [1],
            'gu{color:#9c9c9c}\n.',
            [1],
            'eqj .',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';margin-left:',
            [0, 6],
            ';width:',
            [0, 20],
            '}\n.',
            [1],
            'fk_{background-color:#f5f5f5;height:',
            [0, 24],
            ';width:100%}\n.',
            [1],
            'fk-{align-items:center;background-color:#fff;display:flex;flex-direction:column;padding:',
            [0, 48],
            ' 0}\n.',
            [1],
            'fk- .',
            [1],
            't{margin-bottom:',
            [0, 32],
            ';text-align:center}\n.',
            [1],
            'fk- .',
            [1],
            'd8v{position:relative}\n.',
            [1],
            'fk- .',
            [1],
            'd8v .',
            [1],
            'att{height:',
            [0, 804],
            ';width:',
            [0, 520],
            '}\n.',
            [1],
            'fk- .',
            [1],
            'd8v .',
            [1],
            'b50{display:flex;left:',
            [0, 60],
            ';position:absolute;top:',
            [0, 58],
            '}\n.',
            [1],
            'fk- .',
            [1],
            'd8v .',
            [1],
            'b50 .',
            [1],
            'h{height:',
            [0, 80],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'fk- .',
            [1],
            'd8v .',
            [1],
            'b50 .',
            [1],
            'right{line-height:1;margin-left:',
            [0, 20],
            ';padding-top:',
            [0, 8],
            '}\n.',
            [1],
            'fk- .',
            [1],
            'd8v .',
            [1],
            'b50 .',
            [1],
            'right .',
            [1],
            'g4{color:rgba(21,21,22,.91);font-size:',
            [0, 26],
            ';font-weight:500;margin-bottom:',
            [0, 10],
            '}\n.',
            [1],
            'fk- .',
            [1],
            'd8v .',
            [1],
            'b50 .',
            [1],
            'right .',
            [1],
            'e0h{color:rgba(21,21,22,.91);font-size:',
            [0, 20],
            '}\n.',
            [1],
            'fk- .',
            [1],
            'd8v .',
            [1],
            'fla{height:',
            [0, 146],
            ';left:',
            [0, 188],
            ';position:absolute;top:',
            [0, 530],
            ';width:',
            [0, 146],
            '}\n.',
            [1],
            'ha{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;right:0}\n.',
            [1],
            'ha .',
            [1],
            'btn{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxss:1:483)',
        {
            path: './packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxss'
        }
    );
}
