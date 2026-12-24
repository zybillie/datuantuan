$gwx15_XC_48 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_48 || [];
        function gz$gwx15_XC_48_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_48_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_48_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_48_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '售后电话设置']);
                Z([3, 'fhy']);
                Z([a, [3, 'height: calc(100vh - '], [[7], [3, 'navBarHeight']], [3, 'px);']]);
                Z([3, 'wx/f4ea.png']);
                Z([3, 'cob']);
                Z([[7], [3, 'isEdit']]);
                Z([3, 'bq3']);
                Z([3, 'lj']);
                Z([3, '手机号码']);
                Z([3, 'onMobileChange']);
                Z([3, 'fh3']);
                Z([3, 'number']);
                Z([3, '11']);
                Z([3, '请输入11位手机号码']);
                Z([3, 'v4']);
                Z(z[12]);
                Z([[7], [3, 'mobile']]);
                Z(z[17]);
                Z([3, 'PA']);
                Z([3, 'ar_']);
                Z(z[7]);
                Z(z[8]);
                Z([3, '验证码']);
                Z([3, 'PC']);
                Z(z[11]);
                Z(z[12]);
                Z([3, '6']);
                Z([3, '请输入验证码']);
                Z(z[15]);
                Z(z[12]);
                Z([[7], [3, 'code']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'countDown']]
                ]);
                Z([3, 'PD']);
                Z([
                    a,
                    [3, 'bal '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isMobileValid']],
                        [1, 'fh4'],
                        [1, '']
                    ]
                ]);
                Z([3, ' 获取验证码 ']);
                Z([3, 'bal']);
                Z([a, [3, '重新获取('], [[7], [3, 'countDown']], [3, 's)']]);
                Z([3, 'ha']);
                Z([3, 'ak4']);
                Z([[6], [[7], [3, 'PAGE_EL_SN']], [3, 'submit']]);
                Z([3, 'submit']);
                Z([
                    a,
                    [3, 'a4p '],
                    [
                        [2, '?:'],
                        [
                            [2, '&&'],
                            [[7], [3, 'isMobileValid']],
                            [[7], [3, 'isCodeValid']]
                        ],
                        [1, ''],
                        [1, 'b']
                    ]
                ]);
                Z([3, '确定添加']);
                Z([3, 'fhz']);
                Z(z[8]);
                Z([3, 'wx/3648.png']);
                Z([3, 'gp']);
                Z([3, 'd4']);
                Z([3, '售后电话']);
                Z([3, 'fh2']);
                Z([a, [[7], [3, 'displayMobile']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'mobileAuthStatus']]
                ]);
                Z([3, 'goToPhoneNumberAuthentication']);
                Z([3, 'fh0']);
                Z([3, 'wx/0f79']);
                Z([3, 'fh1']);
                Z([3, 'bqt']);
                Z([3, '去实名报备']);
                Z([3, 'wx/0c2c']);
                Z([3, 'ev']);
                Z(z[38]);
                Z(z[39]);
                Z([[6], [[7], [3, 'PAGE_EL_SN']], [3, 'modify']]);
                Z([3, 'Pz']);
                Z([3, 'a4p']);
                Z([3, '修改售后电话']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_48_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_48_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_48 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_48 = true;
        var x = ['./packageOther/pages/afterSalesTel/afterSalesTel.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_48_1();
            var xYKD = _n('r');
            _rz(z, xYKD, 'style', 0, e, s, gg);
            var oZKD = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xYKD, oZKD);
            var f1KD = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var h3KD = _mz(z, 'a', ['src', 4, 'vClass', 1], [], e, s, gg);
            _(f1KD, h3KD);
            var c2KD = _v();
            _(f1KD, c2KD);
            if (_oz(z, 6, e, s, gg)) {
                c2KD.wxVkey = 1;
                var o4KD = _n('v');
                var c5KD = _n('v');
                _rz(z, c5KD, 'class', 7, e, s, gg);
                var l7KD = _n('text');
                _rz(z, l7KD, 'class', 8, e, s, gg);
                var a8KD = _oz(z, 9, e, s, gg);
                _(l7KD, a8KD);
                _(c5KD, l7KD);
                var t9KD = _mz(
                    z,
                    'input',
                    ['bindinput', 10, 'class', 1, 'data-field', 2, 'maxlength', 3, 'placeholder', 4, 'placeholderClass', 5, 'type', 6, 'value', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(c5KD, t9KD);
                var o6KD = _v();
                _(c5KD, o6KD);
                if (_oz(z, 18, e, s, gg)) {
                    o6KD.wxVkey = 1;
                    var e0KD = _mz(z, 'v', ['bind:tap', 19, 'class', 1], [], e, s, gg);
                    _(o6KD, e0KD);
                }
                o6KD.wxXCkey = 1;
                _(o4KD, c5KD);
                var bALD = _n('v');
                _rz(z, bALD, 'class', 21, e, s, gg);
                var xCLD = _n('text');
                _rz(z, xCLD, 'class', 22, e, s, gg);
                var oDLD = _oz(z, 23, e, s, gg);
                _(xCLD, oDLD);
                _(bALD, xCLD);
                var fELD = _mz(
                    z,
                    'input',
                    ['bindinput', 24, 'class', 1, 'data-field', 2, 'maxlength', 3, 'placeholder', 4, 'placeholderClass', 5, 'type', 6, 'value', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(bALD, fELD);
                var oBLD = _v();
                _(bALD, oBLD);
                if (_oz(z, 32, e, s, gg)) {
                    oBLD.wxVkey = 1;
                    var cFLD = _mz(z, 'v', ['bindtap', 33, 'class', 1], [], e, s, gg);
                    var hGLD = _oz(z, 35, e, s, gg);
                    _(cFLD, hGLD);
                    _(oBLD, cFLD);
                } else {
                    oBLD.wxVkey = 2;
                    var oHLD = _n('v');
                    _rz(z, oHLD, 'class', 36, e, s, gg);
                    var cILD = _oz(z, 37, e, s, gg);
                    _(oHLD, cILD);
                    _(oBLD, oHLD);
                }
                oBLD.wxXCkey = 1;
                _(o4KD, bALD);
                var oJLD = _n('v');
                _rz(z, oJLD, 'class', 38, e, s, gg);
                var lKLD = _n('v');
                _rz(z, lKLD, 'class', 39, e, s, gg);
                var aLLD = _mz(z, 'e', ['useNew', -1, 'log', 40], [], e, s, gg);
                var tMLD = _mz(z, 'v', ['bindtap', 41, 'class', 1], [], e, s, gg);
                var eNLD = _oz(z, 43, e, s, gg);
                _(tMLD, eNLD);
                _(aLLD, tMLD);
                _(lKLD, aLLD);
                _(oJLD, lKLD);
                var bOLD = _n('t');
                _(oJLD, bOLD);
                _(o4KD, oJLD);
                _(c2KD, o4KD);
            } else {
                c2KD.wxVkey = 2;
                var oPLD = _n('v');
                _rz(z, oPLD, 'class', 44, e, s, gg);
                var oRLD = _n('v');
                _rz(z, oRLD, 'class', 45, e, s, gg);
                var fSLD = _mz(z, 'a', ['src', 46, 'vClass', 1], [], e, s, gg);
                _(oRLD, fSLD);
                var cTLD = _n('v');
                _rz(z, cTLD, 'class', 48, e, s, gg);
                var hULD = _oz(z, 49, e, s, gg);
                _(cTLD, hULD);
                _(oRLD, cTLD);
                _(oPLD, oRLD);
                var oVLD = _n('v');
                _rz(z, oVLD, 'class', 50, e, s, gg);
                var cWLD = _oz(z, 51, e, s, gg);
                _(oVLD, cWLD);
                _(oPLD, oVLD);
                var xQLD = _v();
                _(oPLD, xQLD);
                if (_oz(z, 52, e, s, gg)) {
                    xQLD.wxVkey = 1;
                    var oXLD = _mz(z, 'v', ['bind:tap', 53, 'class', 1], [], e, s, gg);
                    var lYLD = _mz(z, 'a', ['src', 55, 'vClass', 1], [], e, s, gg);
                    _(oXLD, lYLD);
                    var aZLD = _n('v');
                    _rz(z, aZLD, 'class', 57, e, s, gg);
                    var t1LD = _oz(z, 58, e, s, gg);
                    _(aZLD, t1LD);
                    _(oXLD, aZLD);
                    var e2LD = _mz(z, 'a', ['src', 59, 'vClass', 1], [], e, s, gg);
                    _(oXLD, e2LD);
                    _(xQLD, oXLD);
                }
                var b3LD = _n('v');
                _rz(z, b3LD, 'class', 61, e, s, gg);
                var o4LD = _n('v');
                _rz(z, o4LD, 'class', 62, e, s, gg);
                var x5LD = _mz(z, 'e', ['useNew', -1, 'log', 63], [], e, s, gg);
                var o6LD = _mz(z, 'v', ['bindtap', 64, 'class', 1], [], e, s, gg);
                var f7LD = _oz(z, 66, e, s, gg);
                _(o6LD, f7LD);
                _(x5LD, o6LD);
                _(o4LD, x5LD);
                _(b3LD, o4LD);
                var c8LD = _n('t');
                _(b3LD, c8LD);
                _(oPLD, b3LD);
                xQLD.wxXCkey = 1;
                xQLD.wxXCkey = 3;
                _(c2KD, oPLD);
            }
            c2KD.wxXCkey = 1;
            c2KD.wxXCkey = 3;
            c2KD.wxXCkey = 3;
            _(xYKD, f1KD);
            _(r, xYKD);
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
                g = '$gwx15_XC_48';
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
    $gwx15_XC_48();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/afterSalesTel/afterSalesTel.wxml'] = [$gwx15_XC_48, './packageOther/pages/afterSalesTel/afterSalesTel.wxml'];
} else {
    __wxAppCode__['packageOther/pages/afterSalesTel/afterSalesTel.wxml'] = $gwx15_XC_48('./packageOther/pages/afterSalesTel/afterSalesTel.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/afterSalesTel/afterSalesTel.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'fhy{background-color:#fff;width:100%}\n.',
            [1],
            'fhy .',
            [1],
            'cob{display:block;height:',
            [0, 352],
            ';width:100%}\n.',
            [1],
            'fhy .',
            [1],
            'fhz{padding-top:',
            [0, 60],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'fhz .',
            [1],
            'fh0{align-items:center;display:flex;justify-content:center;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'fhz .',
            [1],
            'fh0 .',
            [1],
            'fh1{height:',
            [0, 34],
            ';width:',
            [0, 34],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'fhz .',
            [1],
            'fh0 .',
            [1],
            'bqt{color:#ff6722;font-family:PingFangSC-Regular;font-size:',
            [0, 30],
            ';font-weight:400;line-height:',
            [0, 30],
            ';margin:0 ',
            [0, 4],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'fhz .',
            [1],
            'fh0 .',
            [1],
            'ev{height:',
            [0, 48],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'fhz .',
            [1],
            'lj{align-items:center;display:flex;justify-content:center}\n.',
            [1],
            'fhy .',
            [1],
            'fhz .',
            [1],
            'lj .',
            [1],
            'gp{height:',
            [0, 44],
            ';width:',
            [0, 44],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'fhz .',
            [1],
            'lj .',
            [1],
            'd4{color:#151516;font-family:PingFangSC-Regular;font-size:',
            [0, 40],
            ';line-height:',
            [0, 40],
            ';margin-left:',
            [0, 12],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'fhz .',
            [1],
            'fh2{color:#151516;font-family:ktt-number;font-size:',
            [0, 56],
            ';margin-top:',
            [0, 48],
            ';text-align:center}\n.',
            [1],
            'fhy .',
            [1],
            'bq3{align-items:center;border-bottom:',
            [0, 2],
            ' solid rgba(0,0,0,.03);display:flex;flex-wrap:nowrap;height:',
            [0, 96],
            ';padding:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'fhy .',
            [1],
            'bq3 .',
            [1],
            'lj{flex-grow:0;line-height:',
            [0, 30],
            ';width:',
            [0, 160],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'bq3 .',
            [1],
            'fh3,.',
            [1],
            'fhy .',
            [1],
            'bq3 .',
            [1],
            'lj{color:#151516;font-family:PingFangSC-Regular;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'bq3 .',
            [1],
            'fh3{flex:1;line-height:',
            [0, 42],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'bq3 .',
            [1],
            'fh3 .',
            [1],
            'v4{color:#9c9c9c}\n.',
            [1],
            'fhy .',
            [1],
            'bq3 .',
            [1],
            'ar_{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/efb9.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:',
            [0, 40],
            ' ',
            [0, 40],
            ';color:#fff;flex-grow:0;height:',
            [0, 96],
            ';padding:',
            [0, 28],
            ' ',
            [0, 24],
            ';width:',
            [0, 84],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'bq3 .',
            [1],
            'bal{color:#9c9c9c;flex-grow:0;font-family:PingFangSC-Regular;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'bq3 .',
            [1],
            'bal.',
            [1],
            'fh4{color:#07c160}\n.',
            [1],
            'fhy .',
            [1],
            'ha{background:#fff;bottom:0;box-shadow:',
            [0, 0],
            ' ',
            [0, -2],
            ' ',
            [0, 0],
            ' ',
            [0, 0],
            ' #f4f4f4;left:0;position:fixed}\n.',
            [1],
            'fhy .',
            [1],
            'ha .',
            [1],
            'ak4{padding:',
            [0, 24],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'ha .',
            [1],
            'ak4 .',
            [1],
            'a4p{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-family:PingFangSC-Regular;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 34],
            ';width:',
            [0, 702],
            '}\n.',
            [1],
            'fhy .',
            [1],
            'ha .',
            [1],
            'ak4 .',
            [1],
            'a4p.',
            [1],
            'b{opacity:.3}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/afterSalesTel/afterSalesTel.wxss'
        }
    );
}
