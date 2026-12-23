$gwx8_XC_50 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_50 || [];
        function gz$gwx8_XC_50_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'hld']);
                Z([[6], [[7], [3, 'captainData']], [3, 'avatar']]);
                Z([3, 'j']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [[6], [[7], [3, 'captainData']], [3, 'nickName']],
                            [[6], [[7], [3, 'captainData']], [3, 'userName']]
                        ],
                        [1, '']
                    ]
                ]);
                Z([3, 'gn']);
                Z([3, '邀请你成为【']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[7], [3, 'displaySitName']],
                        [1, '']
                    ]
                ]);
                Z([3, '】自提点管理员']);
                Z([[6], [[7], [3, 'info']], [3, 'needSignProtocol']]);
                Z([3, 'hle']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'info']], [3, 'needAuth']],
                    [
                        [2, '!'],
                        [[7], [3, 'phoneNumberAuthed']]
                    ]
                ]);
                Z([3, 'xR']);
                Z([3, 'ali']);
                Z([3, 'display: contents;']);
                Z([[7], [3, 'protocolSelected']]);
                Z([3, 'Db']);
                Z(z[14]);
                Z(z[16]);
                Z([3, 'cl3']);
                Z(z[12]);
                Z(z[13]);
                Z([3, 'hlf']);
                Z(z[15]);
                Z([3, '我已阅读并同意']);
                Z(z[17]);
                Z(z[23]);
                Z(z[25]);
                Z([3, 'rB']);
                Z([3, 'cnt']);
                Z([a, [[6], [[7], [3, 'PROTOCOL_NAME']], [[6], [[7], [3, 'PROTOCOL_TYPE']], [3, 'ktt_helpsell']]]]);
                Z([[7], [3, 'showProtocolTip']]);
                Z([3, 'lq']);
                Z([3, 'confirm']);
                Z([3, 'lm']);
                Z([3, '接受邀请']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_50 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_50 = true;
        var x = ['./packageCenter/pages/captain/n/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_50_1();
            var l7WF = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var a8WF = _n('v');
            _rz(z, a8WF, 'class', 2, e, s, gg);
            var e0WF = _n('a');
            _rz(z, e0WF, 'src', 3, e, s, gg);
            _(a8WF, e0WF);
            var bAXF = _n('v');
            _rz(z, bAXF, 'class', 4, e, s, gg);
            var oBXF = _oz(z, 5, e, s, gg);
            _(bAXF, oBXF);
            _(a8WF, bAXF);
            var xCXF = _n('v');
            _rz(z, xCXF, 'class', 6, e, s, gg);
            var oDXF = _oz(z, 7, e, s, gg);
            _(xCXF, oDXF);
            var fEXF = _n('text');
            var cFXF = _oz(z, 8, e, s, gg);
            _(fEXF, cFXF);
            _(xCXF, fEXF);
            var hGXF = _oz(z, 9, e, s, gg);
            _(xCXF, hGXF);
            _(a8WF, xCXF);
            var t9WF = _v();
            _(a8WF, t9WF);
            if (_oz(z, 10, e, s, gg)) {
                t9WF.wxVkey = 1;
                var oHXF = _n('v');
                _rz(z, oHXF, 'class', 11, e, s, gg);
                var cIXF = _v();
                _(oHXF, cIXF);
                if (_oz(z, 12, e, s, gg)) {
                    cIXF.wxVkey = 1;
                    var lKXF = _mz(z, 'b8', ['inModal', -1, 'bind:getPhoneNumber', 13, 'externalClass', 1, 'style', 2], [], e, s, gg);
                    var aLXF = _n('m');
                    _rz(z, aLXF, 'select', 16, e, s, gg);
                    _(lKXF, aLXF);
                    _(cIXF, lKXF);
                } else {
                    cIXF.wxVkey = 2;
                    var tMXF = _mz(z, 'v', ['bindtap', 17, 'class', 1], [], e, s, gg);
                    var eNXF = _n('m');
                    _rz(z, eNXF, 'select', 19, e, s, gg);
                    _(tMXF, eNXF);
                    _(cIXF, tMXF);
                }
                var bOXF = _n('v');
                _rz(z, bOXF, 'class', 20, e, s, gg);
                var oPXF = _v();
                _(bOXF, oPXF);
                if (_oz(z, 21, e, s, gg)) {
                    oPXF.wxVkey = 1;
                    var xQXF = _mz(z, 'b8', ['inModal', -1, 'bind:getPhoneNumber', 22, 'externalClass', 1, 'style', 2], [], e, s, gg);
                    var oRXF = _oz(z, 25, e, s, gg);
                    _(xQXF, oRXF);
                    _(oPXF, xQXF);
                } else {
                    oPXF.wxVkey = 2;
                    var fSXF = _mz(z, 'text', ['bindtap', 26, 'class', 1], [], e, s, gg);
                    var cTXF = _oz(z, 28, e, s, gg);
                    _(fSXF, cTXF);
                    _(oPXF, fSXF);
                }
                var hUXF = _mz(z, 'text', ['catchtap', 29, 'class', 1], [], e, s, gg);
                var oVXF = _oz(z, 31, e, s, gg);
                _(hUXF, oVXF);
                _(bOXF, hUXF);
                oPXF.wxXCkey = 1;
                oPXF.wxXCkey = 3;
                _(oHXF, bOXF);
                var oJXF = _v();
                _(oHXF, oJXF);
                if (_oz(z, 32, e, s, gg)) {
                    oJXF.wxVkey = 1;
                    var cWXF = _n('v');
                    _rz(z, cWXF, 'class', 33, e, s, gg);
                    _(oJXF, cWXF);
                }
                cIXF.wxXCkey = 1;
                cIXF.wxXCkey = 3;
                cIXF.wxXCkey = 3;
                oJXF.wxXCkey = 1;
                _(t9WF, oHXF);
            }
            var oXXF = _mz(z, 'v', ['bindtap', 34, 'class', 1], [], e, s, gg);
            var lYXF = _oz(z, 36, e, s, gg);
            _(oXXF, lYXF);
            _(a8WF, oXXF);
            t9WF.wxXCkey = 1;
            t9WF.wxXCkey = 3;
            _(l7WF, a8WF);
            _(r, l7WF);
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
                g = '$gwx8_XC_50';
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
    $gwx8_XC_50();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/captain/n/a.wxml'] = [$gwx8_XC_50, './packageCenter/pages/captain/n/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/captain/n/a.wxml'] = $gwx8_XC_50('./packageCenter/pages/captain/n/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/captain/n/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'hld{align-items:center;display:flex;flex-direction:column;padding:',
            [0, 48],
            ' ',
            [0, 40],
            ' ',
            [0, 40],
            '}\n.',
            [1],
            'hld wx-image{border-radius:',
            [0, 8],
            ';height:',
            [0, 80],
            ';width:',
            [0, 80],
            '}\n.',
            [1],
            'hld .',
            [1],
            'j{color:#58595b;font-size:',
            [0, 26],
            ';margin-top:',
            [0, 14],
            ';max-width:100%;overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'hld .',
            [1],
            'gn,.',
            [1],
            'hld .',
            [1],
            'j{line-height:',
            [0, 46],
            '}\n.',
            [1],
            'hld .',
            [1],
            'gn{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;margin-top:',
            [0, 22],
            '}\n.',
            [1],
            'hld .',
            [1],
            'hle{display:flex;margin-top:',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'hld .',
            [1],
            'hle .',
            [1],
            'ali{background-color:initial;border:none;flex-shrink:0;padding:',
            [0, 2],
            ' 0}\n.',
            [1],
            'hld .',
            [1],
            'hle .',
            [1],
            'ali::after{border:none}\n.',
            [1],
            'hld .',
            [1],
            'hle .',
            [1],
            'cl3{margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'hld .',
            [1],
            'hle .',
            [1],
            'cl3,.',
            [1],
            'hld .',
            [1],
            'hle .',
            [1],
            'cl3 .',
            [1],
            'hlf{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'hld .',
            [1],
            'hle .',
            [1],
            'cl3 .',
            [1],
            'hlf{background-color:initial;border:none;display:inline;padding:0}\n.',
            [1],
            'hld .',
            [1],
            'hle .',
            [1],
            'cl3 .',
            [1],
            'hlf::after{border:none}\n.',
            [1],
            'hld .',
            [1],
            'hle .',
            [1],
            'cl3 .',
            [1],
            'cnt{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'hld .',
            [1],
            'hle .',
            [1],
            'lq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/54b5.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 46],
            ';left:0;position:absolute;top:',
            [0, -4],
            ';transform:translateY(-100%);width:',
            [0, 232],
            '}\n.',
            [1],
            'hld .',
            [1],
            'lm{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';font-weight:400;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin-top:',
            [0, 40],
            ';text-align:center;width:100%}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/captain/n/a.wxss:1:91)',
        {
            path: './packageCenter/pages/captain/n/a.wxss'
        }
    );
}
