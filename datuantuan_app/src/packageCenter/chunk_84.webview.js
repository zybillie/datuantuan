$gwx8_XC_93 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_93 || [];
        function gz$gwx8_XC_93_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_93_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_93_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_93_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '手机号实名报备']);
                Z([3, 'v1']);
                Z([
                    3,
                    ' 根据《中华人民共和国反电信网络诈骗法》相关规定，通讯运营商要求在使用手机号加密通信时，手机号必须先向运营商进行实名报备，否则无法拨通。报备信息长期有效，以后再使用该手机号加密呼出时无需重复报备\n'
                ]);
                Z([[7], [3, 'showContactTelAuthentication']]);
                Z([3, 'crv']);
                Z([3, 'crw']);
                Z([3, 'cry']);
                Z([3, '联系电话']);
                Z([3, 'Es']);
                Z(z[9]);
                Z([3, 'phoneNo']);
                Z([
                    [2, '!'],
                    [[7], [3, 'contactCanEdit']]
                ]);
                Z([[7], [3, 'mobileDes']]);
                Z([3, 'input']);
                Z([3, 'c-8']);
                Z([3, '请输入联系电话']);
                Z([3, 'color: #9c9c9c']);
                Z([3, 'typing']);
                Z([3, 'number']);
                Z([
                    [2, '==='],
                    [[7], [3, 'contactCertInfoLableStatus']],
                    [1, 2]
                ]);
                Z([3, 'c-9']);
                Z([3, '报备成功']);
                Z([
                    [2, '==='],
                    [[7], [3, 'contactCertInfoLableStatus']],
                    [1, 1]
                ]);
                Z([3, 'c-_']);
                Z([3, '报备失败']);
                Z([3, 'c--']);
                Z([3, 'wx/7289']);
                Z([3, 'daa']);
                Z([3, 'dab']);
                Z([3, ' 以下信息需填写办理手机号时的机主信息 ']);
                Z(z[6]);
                Z(z[7]);
                Z([3, '姓名']);
                Z(z[9]);
                Z(z[9]);
                Z([3, 'name']);
                Z([[6], [[7], [3, 'contactCertInfo']], [3, 'name']]);
                Z(z[14]);
                Z([3, 'ash']);
                Z([3, '请填写手机号实名的机主姓名']);
                Z(z[17]);
                Z(z[18]);
                Z(z[6]);
                Z(z[7]);
                Z([3, '身份证号']);
                Z(z[9]);
                Z(z[9]);
                Z([3, 'identifyCardNo']);
                Z([[6], [[7], [3, 'contactCertInfo']], [3, 'identifyCardNo']]);
                Z(z[14]);
                Z(z[39]);
                Z([3, '请填写手机号实名的机主身份证号']);
                Z(z[17]);
                Z(z[18]);
                Z([3, 'idcard']);
                Z([3, 'azh']);
                Z([3, 'cr4']);
                Z([3, '人脸信息']);
                Z([3, '(请上传手机号实名的机主免冠照片)']);
                Z([3, 'e9']);
                Z([3, '添加图片']);
                Z([3, 'handleImgChange']);
                Z([[7], [3, 'contactCertPhoto']]);
                Z([3, 'contactCertPhoto']);
                Z([1, 116]);
                Z(z[65]);
                Z([[7], [3, 'showAfterTelAuthentication']]);
                Z(z[5]);
                Z(z[6]);
                Z(z[7]);
                Z([3, '售后电话']);
                Z([3, 'Et']);
                Z(z[72]);
                Z(z[11]);
                Z([
                    [2, '!'],
                    [[7], [3, 'afterCanEdit']]
                ]);
                Z([[7], [3, 'afterSaleMobileDes']]);
                Z(z[14]);
                Z(z[15]);
                Z([3, '请输入售后电话']);
                Z(z[17]);
                Z(z[18]);
                Z(z[19]);
                Z([
                    [2, '==='],
                    [[7], [3, 'afterCertInfoLableStatus']],
                    [1, 2]
                ]);
                Z(z[21]);
                Z(z[22]);
                Z([
                    [2, '==='],
                    [[7], [3, 'afterCertInfoLableStatus']],
                    [1, 1]
                ]);
                Z(z[24]);
                Z(z[25]);
                Z(z[26]);
                Z(z[27]);
                Z(z[28]);
                Z(z[29]);
                Z(z[30]);
                Z(z[6]);
                Z(z[7]);
                Z(z[33]);
                Z(z[72]);
                Z(z[72]);
                Z(z[36]);
                Z([[6], [[7], [3, 'afterCertInfo']], [3, 'name']]);
                Z(z[14]);
                Z(z[39]);
                Z(z[40]);
                Z(z[17]);
                Z(z[18]);
                Z(z[6]);
                Z(z[7]);
                Z(z[45]);
                Z(z[72]);
                Z(z[72]);
                Z(z[48]);
                Z([[6], [[7], [3, 'afterCertInfo']], [3, 'identifyCardNo']]);
                Z(z[14]);
                Z(z[39]);
                Z(z[52]);
                Z(z[17]);
                Z(z[18]);
                Z(z[55]);
                Z(z[56]);
                Z(z[57]);
                Z(z[58]);
                Z(z[59]);
                Z(z[60]);
                Z(z[61]);
                Z(z[62]);
                Z([[7], [3, 'afterCertPhoto']]);
                Z([3, 'afterCertPhoto']);
                Z(z[65]);
                Z(z[65]);
                Z([3, 'Eu']);
                Z([3, 'a4p']);
                Z([3, '提交']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_93_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_93_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_93 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_93 = true;
        var x = ['./packageCenter/pages/phoneNumberAuthentication/phoneNumberAuthentication.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_93_1();
            var fC5H = _n('r');
            _rz(z, fC5H, 'style', 0, e, s, gg);
            var oF5H = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(fC5H, oF5H);
            var cG5H = _n('v');
            _rz(z, cG5H, 'class', 2, e, s, gg);
            var oH5H = _oz(z, 3, e, s, gg);
            _(cG5H, oH5H);
            _(fC5H, cG5H);
            var cD5H = _v();
            _(fC5H, cD5H);
            if (_oz(z, 4, e, s, gg)) {
                cD5H.wxVkey = 1;
                var lI5H = _n('v');
                _rz(z, lI5H, 'class', 5, e, s, gg);
                var aJ5H = _n('v');
                _rz(z, aJ5H, 'class', 6, e, s, gg);
                var bM5H = _n('v');
                _rz(z, bM5H, 'class', 7, e, s, gg);
                var oN5H = _oz(z, 8, e, s, gg);
                _(bM5H, oN5H);
                _(aJ5H, bM5H);
                var xO5H = _mz(
                    z,
                    'f3',
                    [
                        'focus',
                        -1,
                        'bindblur',
                        9,
                        'bindinput',
                        1,
                        'data-type',
                        2,
                        'disabled',
                        3,
                        'initValue',
                        4,
                        'inputType',
                        5,
                        'inputareaClass',
                        6,
                        'placeholder',
                        7,
                        'placeholderStyle',
                        8,
                        'switchType',
                        9,
                        'type',
                        10
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(aJ5H, xO5H);
                var tK5H = _v();
                _(aJ5H, tK5H);
                if (_oz(z, 20, e, s, gg)) {
                    tK5H.wxVkey = 1;
                    var oP5H = _n('v');
                    _rz(z, oP5H, 'class', 21, e, s, gg);
                    var fQ5H = _oz(z, 22, e, s, gg);
                    _(oP5H, fQ5H);
                    _(tK5H, oP5H);
                }
                var eL5H = _v();
                _(aJ5H, eL5H);
                if (_oz(z, 23, e, s, gg)) {
                    eL5H.wxVkey = 1;
                    var cR5H = _n('v');
                    _rz(z, cR5H, 'class', 24, e, s, gg);
                    var hS5H = _oz(z, 25, e, s, gg);
                    _(cR5H, hS5H);
                    _(eL5H, cR5H);
                }
                tK5H.wxXCkey = 1;
                eL5H.wxXCkey = 1;
                _(lI5H, aJ5H);
                var oT5H = _n('v');
                _rz(z, oT5H, 'class', 26, e, s, gg);
                var cU5H = _mz(z, 'a', ['src', 27, 'vClass', 1], [], e, s, gg);
                _(oT5H, cU5H);
                var oV5H = _n('v');
                _rz(z, oV5H, 'class', 29, e, s, gg);
                var lW5H = _oz(z, 30, e, s, gg);
                _(oV5H, lW5H);
                _(oT5H, oV5H);
                _(lI5H, oT5H);
                var aX5H = _n('v');
                _rz(z, aX5H, 'class', 31, e, s, gg);
                var tY5H = _n('v');
                _rz(z, tY5H, 'class', 32, e, s, gg);
                var eZ5H = _oz(z, 33, e, s, gg);
                _(tY5H, eZ5H);
                _(aX5H, tY5H);
                var b15H = _mz(
                    z,
                    'f3',
                    [
                        'focus',
                        -1,
                        'bindblur',
                        34,
                        'bindinput',
                        1,
                        'data-type',
                        2,
                        'initValue',
                        3,
                        'inputType',
                        4,
                        'inputareaClass',
                        5,
                        'placeholder',
                        6,
                        'placeholderStyle',
                        7,
                        'switchType',
                        8
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(aX5H, b15H);
                _(lI5H, aX5H);
                var o25H = _n('v');
                _rz(z, o25H, 'class', 43, e, s, gg);
                var x35H = _n('v');
                _rz(z, x35H, 'class', 44, e, s, gg);
                var o45H = _oz(z, 45, e, s, gg);
                _(x35H, o45H);
                _(o25H, x35H);
                var f55H = _mz(
                    z,
                    'f3',
                    [
                        'focus',
                        -1,
                        'bindblur',
                        46,
                        'bindinput',
                        1,
                        'data-type',
                        2,
                        'initValue',
                        3,
                        'inputType',
                        4,
                        'inputareaClass',
                        5,
                        'placeholder',
                        6,
                        'placeholderStyle',
                        7,
                        'switchType',
                        8,
                        'type',
                        9
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(o25H, f55H);
                _(lI5H, o25H);
                var c65H = _n('v');
                _rz(z, c65H, 'class', 56, e, s, gg);
                var h75H = _n('v');
                _rz(z, h75H, 'class', 57, e, s, gg);
                var o85H = _oz(z, 58, e, s, gg);
                _(h75H, o85H);
                var c95H = _n('text');
                var o05H = _oz(z, 59, e, s, gg);
                _(c95H, o05H);
                _(h75H, c95H);
                _(c65H, h75H);
                var lA6H = _n('v');
                _rz(z, lA6H, 'class', 60, e, s, gg);
                var aB6H = _mz(z, 'cr', ['noProcessUrl', -1, 'addTitle', 61, 'bind:onImgChange', 1, 'data', 2, 'data-type', 3, 'itemHeight', 4, 'itemWidth', 5], [], e, s, gg);
                _(lA6H, aB6H);
                _(c65H, lA6H);
                _(lI5H, c65H);
                _(cD5H, lI5H);
            }
            var hE5H = _v();
            _(fC5H, hE5H);
            if (_oz(z, 67, e, s, gg)) {
                hE5H.wxVkey = 1;
                var tC6H = _n('v');
                _rz(z, tC6H, 'class', 68, e, s, gg);
                var eD6H = _n('v');
                _rz(z, eD6H, 'class', 69, e, s, gg);
                var xG6H = _n('v');
                _rz(z, xG6H, 'class', 70, e, s, gg);
                var oH6H = _oz(z, 71, e, s, gg);
                _(xG6H, oH6H);
                _(eD6H, xG6H);
                var fI6H = _mz(
                    z,
                    'f3',
                    [
                        'focus',
                        -1,
                        'bindblur',
                        72,
                        'bindinput',
                        1,
                        'data-type',
                        2,
                        'disabled',
                        3,
                        'initValue',
                        4,
                        'inputType',
                        5,
                        'inputareaClass',
                        6,
                        'placeholder',
                        7,
                        'placeholderStyle',
                        8,
                        'switchType',
                        9,
                        'type',
                        10
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(eD6H, fI6H);
                var bE6H = _v();
                _(eD6H, bE6H);
                if (_oz(z, 83, e, s, gg)) {
                    bE6H.wxVkey = 1;
                    var cJ6H = _n('v');
                    _rz(z, cJ6H, 'class', 84, e, s, gg);
                    var hK6H = _oz(z, 85, e, s, gg);
                    _(cJ6H, hK6H);
                    _(bE6H, cJ6H);
                }
                var oF6H = _v();
                _(eD6H, oF6H);
                if (_oz(z, 86, e, s, gg)) {
                    oF6H.wxVkey = 1;
                    var oL6H = _n('v');
                    _rz(z, oL6H, 'class', 87, e, s, gg);
                    var cM6H = _oz(z, 88, e, s, gg);
                    _(oL6H, cM6H);
                    _(oF6H, oL6H);
                }
                bE6H.wxXCkey = 1;
                oF6H.wxXCkey = 1;
                _(tC6H, eD6H);
                var oN6H = _n('v');
                _rz(z, oN6H, 'class', 89, e, s, gg);
                var lO6H = _mz(z, 'a', ['src', 90, 'vClass', 1], [], e, s, gg);
                _(oN6H, lO6H);
                var aP6H = _n('v');
                _rz(z, aP6H, 'class', 92, e, s, gg);
                var tQ6H = _oz(z, 93, e, s, gg);
                _(aP6H, tQ6H);
                _(oN6H, aP6H);
                _(tC6H, oN6H);
                var eR6H = _n('v');
                _rz(z, eR6H, 'class', 94, e, s, gg);
                var bS6H = _n('v');
                _rz(z, bS6H, 'class', 95, e, s, gg);
                var oT6H = _oz(z, 96, e, s, gg);
                _(bS6H, oT6H);
                _(eR6H, bS6H);
                var xU6H = _mz(
                    z,
                    'f3',
                    [
                        'focus',
                        -1,
                        'bindblur',
                        97,
                        'bindinput',
                        1,
                        'data-type',
                        2,
                        'initValue',
                        3,
                        'inputType',
                        4,
                        'inputareaClass',
                        5,
                        'placeholder',
                        6,
                        'placeholderStyle',
                        7,
                        'switchType',
                        8
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(eR6H, xU6H);
                _(tC6H, eR6H);
                var oV6H = _n('v');
                _rz(z, oV6H, 'class', 106, e, s, gg);
                var fW6H = _n('v');
                _rz(z, fW6H, 'class', 107, e, s, gg);
                var cX6H = _oz(z, 108, e, s, gg);
                _(fW6H, cX6H);
                _(oV6H, fW6H);
                var hY6H = _mz(
                    z,
                    'f3',
                    [
                        'focus',
                        -1,
                        'bindblur',
                        109,
                        'bindinput',
                        1,
                        'data-type',
                        2,
                        'initValue',
                        3,
                        'inputType',
                        4,
                        'inputareaClass',
                        5,
                        'placeholder',
                        6,
                        'placeholderStyle',
                        7,
                        'switchType',
                        8,
                        'type',
                        9
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(oV6H, hY6H);
                _(tC6H, oV6H);
                var oZ6H = _n('v');
                _rz(z, oZ6H, 'class', 119, e, s, gg);
                var c16H = _n('v');
                _rz(z, c16H, 'class', 120, e, s, gg);
                var o26H = _oz(z, 121, e, s, gg);
                _(c16H, o26H);
                var l36H = _n('text');
                var a46H = _oz(z, 122, e, s, gg);
                _(l36H, a46H);
                _(c16H, l36H);
                _(oZ6H, c16H);
                var t56H = _n('v');
                _rz(z, t56H, 'class', 123, e, s, gg);
                var e66H = _mz(
                    z,
                    'cr',
                    ['isRect', -1, 'noProcessUrl', -1, 'addTitle', 124, 'bind:onImgChange', 1, 'data', 2, 'data-type', 3, 'itemHeight', 4, 'itemWidth', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(t56H, e66H);
                _(oZ6H, t56H);
                _(tC6H, oZ6H);
                _(hE5H, tC6H);
            }
            var b76H = _mz(z, 'v', ['bind:tap', 130, 'class', 1], [], e, s, gg);
            var o86H = _oz(z, 132, e, s, gg);
            _(b76H, o86H);
            _(fC5H, b76H);
            var x96H = _n('t');
            _(fC5H, x96H);
            cD5H.wxXCkey = 1;
            cD5H.wxXCkey = 3;
            hE5H.wxXCkey = 1;
            hE5H.wxXCkey = 3;
            _(r, fC5H);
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
                g = '$gwx8_XC_93';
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
    $gwx8_XC_93();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/phoneNumberAuthentication/phoneNumberAuthentication.wxml'] = [
        $gwx8_XC_93,
        './packageCenter/pages/phoneNumberAuthentication/phoneNumberAuthentication.wxml'
    ];
} else {
    __wxAppCode__['packageCenter/pages/phoneNumberAuthentication/phoneNumberAuthentication.wxml'] = $gwx8_XC_93(
        './packageCenter/pages/phoneNumberAuthentication/phoneNumberAuthentication.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/phoneNumberAuthentication/phoneNumberAuthentication.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'v1{background:#fff9e4;color:#ff6722;font-family:PingFangSC-Regular;font-size:',
            [0, 26],
            ';font-weight:400;line-height:',
            [0, 34],
            ';padding:',
            [0, 18],
            ' ',
            [0, 24],
            ';width:',
            [0, 750],
            '}\n.',
            [1],
            'crv{margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'crw{background:#fff;border-bottom:1px solid rgba(0,0,0,.03);height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'crw,.',
            [1],
            'crw .',
            [1],
            'cry{align-items:center;display:flex}\n.',
            [1],
            'crw .',
            [1],
            'cry{color:#151516;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'crw .',
            [1],
            'ash,.',
            [1],
            'crw .',
            [1],
            'c-8{color:#58595b;font-size:',
            [0, 30],
            ';height:',
            [0, 96],
            ';line-height:',
            [0, 96],
            ';overflow:hidden;white-space:nowrap;width:',
            [0, 526],
            '}\n.',
            [1],
            'crw .',
            [1],
            'c-9{background:rgba(7,193,96,.08);color:#07c160}\n.',
            [1],
            'crw .',
            [1],
            'c-9,.',
            [1],
            'crw .',
            [1],
            'c-_{align-items:center;border-radius:',
            [0, 200],
            ';display:flex;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 60],
            ';justify-content:center;line-height:',
            [0, 28],
            ';position:absolute;right:',
            [0, 32],
            ';text-align:center;width:',
            [0, 158],
            '}\n.',
            [1],
            'crw .',
            [1],
            'c-_{background:rgba(255,103,34,.12);color:#ff6722}\n.',
            [1],
            'c--{align-items:center;background:#fff;display:flex;padding:',
            [0, 28],
            ' ',
            [0, 32],
            ' ',
            [0, 20],
            ';width:',
            [0, 750],
            '}\n.',
            [1],
            'c-- .',
            [1],
            'daa{height:',
            [0, 38],
            ';margin-right:',
            [0, 4],
            ';width:',
            [0, 38],
            '}\n.',
            [1],
            'c-- .',
            [1],
            'dab{color:#151516;font-family:PingFangSC-Medium;font-size:',
            [0, 30],
            ';font-weight:500;line-height:',
            [0, 30],
            '}\n.',
            [1],
            'azh{background:#fff;padding:',
            [0, 36],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'azh .',
            [1],
            'cr4{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'azh .',
            [1],
            'cr4 wx-text{color:#9c9c9c;font-family:PingFangSC-Regular;font-size:',
            [0, 24],
            ';font-weight:400;line-height:',
            [0, 24],
            '}\n.',
            [1],
            'azh .',
            [1],
            'e9{justify-content:space-between}\n.',
            [1],
            'a4p,.',
            [1],
            'azh .',
            [1],
            'e9{align-items:center;display:flex}\n.',
            [1],
            'a4p{background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;font-family:PingFangSC-Regular;font-size:',
            [0, 34],
            ';font-weight:400;height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 46],
            ';margin-left:',
            [0, 32],
            ';margin-right:',
            [0, 32],
            ';margin-top:',
            [0, 48],
            ';text-align:center;width:',
            [0, 686],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/phoneNumberAuthentication/phoneNumberAuthentication.wxss:1:1253)',
        {
            path: './packageCenter/pages/phoneNumberAuthentication/phoneNumberAuthentication.wxss'
        }
    );
}
