$gwx8_XC_39 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_39 || [];
        function gz$gwx8_XC_39_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_39_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_39_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_39_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([3, 'hj0']);
                Z([3, 'cj']);
                Z([3, '该类目需要资质']);
                Z([3, 'eml']);
                Z([3, '个人主体无法提供类目资质，后续开团可能受限；更换为个体工商户或企业需重新提交审核，预计等待7-15个工作日。']);
                Z(z[0]);
                Z([3, 'lm']);
                Z([3, '去选个体工商户/企业']);
                Z([3, 'continuePersonalAuth']);
                Z([3, 'co4']);
                Z([3, '仍以个人身份入驻']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_39_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_39_1;
        }
        function gz$gwx8_XC_39_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_39_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_39_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_39_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团长入驻']);
                Z([[7], [3, 'canAuthByGray']]);
                Z([3, 'crv']);
                Z([3, 'gr']);
                Z([3, '填写经营地址，完成实名入驻后即可开团']);
                Z([3, 'cxw']);
                Z([3, 'a_5']);
                Z([3, 't']);
                Z([3, '填写经营地址']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, '$gray']], [3, 'setRegionWhite']]
                ]);
                Z(z[7]);
                Z([3, 'cxx']);
                Z([3, '所在地区']);
                Z([3, 'cxy']);
                Z([3, 'bindRegionChange']);
                Z([[7], [3, 'deliveryAddress']]);
                Z([
                    [2, '?:'],
                    [
                        [2, '!'],
                        [[7], [3, 'deliveryAddressFormatValue']]
                    ],
                    [1, 'cx0'],
                    [1, 'cxz']
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '!'],
                            [[7], [3, 'deliveryAddressFormatValue']]
                        ],
                        [1, '请选择省市区'],
                        [[7], [3, 'deliveryAddressFormatValue']]
                    ]
                ]);
                Z([3, 'ev']);
                Z(z[7]);
                Z(z[12]);
                Z([3, '详情地址']);
                Z([3, 'changeValue']);
                Z(z[23]);
                Z([3, 'cx1']);
                Z([3, '60']);
                Z([3, '请填写位置信息']);
                Z([3, 'color: #9c9c9c']);
                Z([[7], [3, 'position']]);
                Z([3, 'getLocation']);
                Z([3, 'aoi']);
                Z([3, 'cx2']);
                Z([3, '以上地址将作为经营者相关争议解决的有效送达地址，请认真填写']);
                Z([[7], [3, 'showMainCategory']]);
                Z([3, 'cx3']);
                Z([3, 'cx4']);
                Z([3, '主营类目']);
                Z([3, 'cx5']);
                Z([a, [[7], [3, 'mainCategorySubtitle']]]);
                Z([3, 'cx6']);
                Z([[7], [3, 'mainCategoryList']]);
                Z([3, 'id']);
                Z([3, 'toggleMainCategory']);
                Z([
                    a,
                    [3, 'cx7 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'selectedCategoryMp']], [[6], [[7], [3, 'item']], [3, 'id']]],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'id']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([[7], [3, 'showQualificationTip']]);
                Z([3, 'cx8']);
                Z([3, 'c8506696-8ce3-4e7c-be8a-163ee56e9d7a']);
                Z([3, 'cx9']);
                Z([3, 'cx_']);
                Z([3, '所选类目需提供资质，建议使用个体工商户或企业主体入驻']);
                Z([3, 'b0c']);
                Z(z[8]);
                Z([3, '入驻主体类型']);
                Z([3, 'ar5']);
                Z([[7], [3, 'AUTH_SELECT_LIST']]);
                Z([3, 'index']);
                Z([3, 'changeAuthType']);
                Z([3, 'arl']);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'authType']],
                    [[6], [[7], [3, 'item']], [3, 'type']]
                ]);
                Z([a, z[46][1]]);
                Z([
                    [2, '==='],
                    [[7], [3, 'authType']],
                    [[6], [[7], [3, 'AUTH_SELECT_TYPE']], [3, 'BUSINESS']]
                ]);
                Z([3, 'cx-']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/9c49.png.slim.png']);
                Z([
                    [2, '==='],
                    [[7], [3, 'authType']],
                    [[6], [[7], [3, 'AUTH_SELECT_TYPE']], [3, 'COMPANY']]
                ]);
                Z([3, 'cya']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/1714.png.slim.png']);
                Z([
                    [2, '==='],
                    [[7], [3, 'authType']],
                    [[6], [[7], [3, 'AUTH_SELECT_TYPE']], [3, 'LAND']]
                ]);
                Z([3, 'cyb']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/169a.png.slim.png']);
                Z([
                    [2, '==='],
                    [[7], [3, 'authType']],
                    [[6], [[7], [3, 'AUTH_SELECT_TYPE']], [3, 'OUTSIDE']]
                ]);
                Z([3, 'cyc']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/b222.png.slim.png']);
                Z([3, 'navToAuth']);
                Z([3, '去入驻']);
                Z([3, 'confirm']);
                Z([[7], [3, 'showQualificationDialog']]);
                Z([3, 'closeQualificationDialog']);
                Z([3, 'continuePersonalAuth']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_39_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_39_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_39 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_39 = true;
        var x = ['./packageCenter/pages/authRealNameSelect/a/a.wxml', './packageCenter/pages/authRealNameSelect/authRealNameSelect.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_39_1();
            var a6KF = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 0, 'closeType', 1], [], e, s, gg);
            var t7KF = _n('v');
            _rz(z, t7KF, 'class', 2, e, s, gg);
            var e8KF = _n('v');
            _rz(z, e8KF, 'class', 3, e, s, gg);
            var b9KF = _oz(z, 4, e, s, gg);
            _(e8KF, b9KF);
            _(t7KF, e8KF);
            var o0KF = _n('v');
            _rz(z, o0KF, 'class', 5, e, s, gg);
            var xALF = _oz(z, 6, e, s, gg);
            _(o0KF, xALF);
            _(t7KF, o0KF);
            var oBLF = _mz(z, 'v', ['bind:tap', 7, 'class', 1], [], e, s, gg);
            var fCLF = _oz(z, 9, e, s, gg);
            _(oBLF, fCLF);
            _(t7KF, oBLF);
            var cDLF = _mz(z, 'v', ['bind:tap', 10, 'class', 1], [], e, s, gg);
            var hELF = _oz(z, 12, e, s, gg);
            _(cDLF, hELF);
            _(t7KF, cDLF);
            _(a6KF, t7KF);
            _(r, a6KF);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_39_2();
            var cGLF = _n('r');
            _rz(z, cGLF, 'style', 0, e, s, gg);
            var aJLF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cGLF, aJLF);
            var oHLF = _v();
            _(cGLF, oHLF);
            if (_oz(z, 2, e, s, gg)) {
                oHLF.wxVkey = 1;
                var tKLF = _n('v');
                _rz(z, tKLF, 'class', 3, e, s, gg);
                var oNLF = _n('v');
                _rz(z, oNLF, 'class', 4, e, s, gg);
                var xOLF = _oz(z, 5, e, s, gg);
                _(oNLF, xOLF);
                _(tKLF, oNLF);
                var oPLF = _n('v');
                _rz(z, oPLF, 'class', 6, e, s, gg);
                var cRLF = _n('v');
                _rz(z, cRLF, 'class', 7, e, s, gg);
                var hSLF = _n('v');
                _rz(z, hSLF, 'class', 8, e, s, gg);
                var oTLF = _oz(z, 9, e, s, gg);
                _(hSLF, oTLF);
                _(cRLF, hSLF);
                _(oPLF, cRLF);
                var fQLF = _v();
                _(oPLF, fQLF);
                if (_oz(z, 10, e, s, gg)) {
                    fQLF.wxVkey = 1;
                    var cULF = _n('v');
                    _rz(z, cULF, 'class', 11, e, s, gg);
                    var oVLF = _n('v');
                    _rz(z, oVLF, 'class', 12, e, s, gg);
                    var lWLF = _oz(z, 13, e, s, gg);
                    _(oVLF, lWLF);
                    _(cULF, oVLF);
                    var aXLF = _n('v');
                    _rz(z, aXLF, 'class', 14, e, s, gg);
                    var tYLF = _mz(z, 'hu', ['bindchange', 15, 'value', 1], [], e, s, gg);
                    var eZLF = _n('v');
                    _rz(z, eZLF, 'class', 17, e, s, gg);
                    var b1LF = _oz(z, 18, e, s, gg);
                    _(eZLF, b1LF);
                    _(tYLF, eZLF);
                    _(aXLF, tYLF);
                    _(cULF, aXLF);
                    var o2LF = _n('v');
                    _rz(z, o2LF, 'class', 19, e, s, gg);
                    _(cULF, o2LF);
                    _(fQLF, cULF);
                }
                var x3LF = _n('v');
                _rz(z, x3LF, 'class', 20, e, s, gg);
                var o4LF = _n('v');
                _rz(z, o4LF, 'class', 21, e, s, gg);
                var f5LF = _oz(z, 22, e, s, gg);
                _(o4LF, f5LF);
                _(x3LF, o4LF);
                var c6LF = _mz(
                    z,
                    'textarea',
                    [
                        'autoHeight',
                        -1,
                        'disableDefaultPadding',
                        -1,
                        'bindblur',
                        23,
                        'bindinput',
                        1,
                        'class',
                        2,
                        'maxlength',
                        3,
                        'placeholder',
                        4,
                        'placeholderStyle',
                        5,
                        'value',
                        6
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(x3LF, c6LF);
                var h7LF = _mz(z, 'v', ['bindtap', 30, 'class', 1], [], e, s, gg);
                _(x3LF, h7LF);
                _(oPLF, x3LF);
                var o8LF = _n('v');
                _rz(z, o8LF, 'class', 32, e, s, gg);
                var c9LF = _oz(z, 33, e, s, gg);
                _(o8LF, c9LF);
                _(oPLF, o8LF);
                fQLF.wxXCkey = 1;
                fQLF.wxXCkey = 3;
                _(tKLF, oPLF);
                var eLLF = _v();
                _(tKLF, eLLF);
                if (_oz(z, 34, e, s, gg)) {
                    eLLF.wxVkey = 1;
                    var o0LF = _n('v');
                    _rz(z, o0LF, 'class', 35, e, s, gg);
                    var aBMF = _n('v');
                    _rz(z, aBMF, 'class', 36, e, s, gg);
                    var tCMF = _oz(z, 37, e, s, gg);
                    _(aBMF, tCMF);
                    _(o0LF, aBMF);
                    var eDMF = _n('v');
                    _rz(z, eDMF, 'class', 38, e, s, gg);
                    var bEMF = _oz(z, 39, e, s, gg);
                    _(eDMF, bEMF);
                    _(o0LF, eDMF);
                    var oFMF = _n('v');
                    _rz(z, oFMF, 'class', 40, e, s, gg);
                    var xGMF = _v();
                    _(oFMF, xGMF);
                    var oHMF = function (cJMF, fIMF, hKMF, gg) {
                        var cMMF = _mz(z, 'v', ['bindtap', 43, 'class', 1, 'data-id', 2], [], cJMF, fIMF, gg);
                        var oNMF = _n('text');
                        var lOMF = _oz(z, 46, cJMF, fIMF, gg);
                        _(oNMF, lOMF);
                        _(cMMF, oNMF);
                        _(hKMF, cMMF);
                        return hKMF;
                    };
                    xGMF.wxXCkey = 2;
                    _2z(z, 41, oHMF, e, s, gg, xGMF, 'item', 'index', 'id');
                    _(o0LF, oFMF);
                    var lAMF = _v();
                    _(o0LF, lAMF);
                    if (_oz(z, 47, e, s, gg)) {
                        lAMF.wxVkey = 1;
                        var aPMF = _n('v');
                        _rz(z, aPMF, 'class', 48, e, s, gg);
                        var tQMF = _mz(z, 'a', ['src', 49, 'vClass', 1], [], e, s, gg);
                        _(aPMF, tQMF);
                        var eRMF = _n('v');
                        _rz(z, eRMF, 'class', 51, e, s, gg);
                        var bSMF = _oz(z, 52, e, s, gg);
                        _(eRMF, bSMF);
                        _(aPMF, eRMF);
                        _(lAMF, aPMF);
                    }
                    lAMF.wxXCkey = 1;
                    lAMF.wxXCkey = 3;
                    _(eLLF, o0LF);
                }
                var oTMF = _n('v');
                _rz(z, oTMF, 'class', 53, e, s, gg);
                var xUMF = _n('v');
                _rz(z, xUMF, 'class', 54, e, s, gg);
                var oVMF = _oz(z, 55, e, s, gg);
                _(xUMF, oVMF);
                _(oTMF, xUMF);
                var fWMF = _n('v');
                _rz(z, fWMF, 'class', 56, e, s, gg);
                var cXMF = _v();
                _(fWMF, cXMF);
                var hYMF = function (c1MF, oZMF, o2MF, gg) {
                    var a4MF = _mz(z, 'v', ['bindtap', 59, 'class', 1, 'data-type', 2], [], c1MF, oZMF, gg);
                    var t5MF = _n('m');
                    _rz(z, t5MF, 'select', 62, c1MF, oZMF, gg);
                    _(a4MF, t5MF);
                    var e6MF = _n('text');
                    var b7MF = _oz(z, 63, c1MF, oZMF, gg);
                    _(e6MF, b7MF);
                    _(a4MF, e6MF);
                    _(o2MF, a4MF);
                    return o2MF;
                };
                cXMF.wxXCkey = 4;
                _2z(z, 57, hYMF, e, s, gg, cXMF, 'item', 'index', 'index');
                _(oTMF, fWMF);
                _(tKLF, oTMF);
                var bMLF = _v();
                _(tKLF, bMLF);
                if (_oz(z, 64, e, s, gg)) {
                    bMLF.wxVkey = 1;
                    var o8MF = _mz(z, 'g', ['externalClass', 65, 'src', 1], [], e, s, gg);
                    _(bMLF, o8MF);
                } else if (_oz(z, 67, e, s, gg)) {
                    bMLF.wxVkey = 2;
                    var x9MF = _mz(z, 'g', ['externalClass', 68, 'src', 1], [], e, s, gg);
                    _(bMLF, x9MF);
                } else if (_oz(z, 70, e, s, gg)) {
                    bMLF.wxVkey = 3;
                    var o0MF = _mz(z, 'g', ['externalClass', 71, 'src', 1], [], e, s, gg);
                    _(bMLF, o0MF);
                } else if (_oz(z, 73, e, s, gg)) {
                    bMLF.wxVkey = 4;
                    var fANF = _mz(z, 'g', ['externalClass', 74, 'src', 1], [], e, s, gg);
                    _(bMLF, fANF);
                }
                var cBNF = _mz(z, 'hw', ['bindconfirm', 76, 'okText', 1, 'type', 2], [], e, s, gg);
                _(tKLF, cBNF);
                eLLF.wxXCkey = 1;
                eLLF.wxXCkey = 3;
                bMLF.wxXCkey = 1;
                bMLF.wxXCkey = 3;
                bMLF.wxXCkey = 3;
                bMLF.wxXCkey = 3;
                bMLF.wxXCkey = 3;
                _(oHLF, tKLF);
            }
            var lILF = _v();
            _(cGLF, lILF);
            if (_oz(z, 79, e, s, gg)) {
                lILF.wxVkey = 1;
                var hCNF = _mz(z, 'jj', ['bind:close', 80, 'bind:continuePersonalAuth', 1], [], e, s, gg);
                _(lILF, hCNF);
            }
            oHLF.wxXCkey = 1;
            oHLF.wxXCkey = 3;
            lILF.wxXCkey = 1;
            lILF.wxXCkey = 3;
            _(r, cGLF);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx8_XC_39';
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
    $gwx8_XC_39();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/authRealNameSelect/a/a.wxml'] = [$gwx8_XC_39, './packageCenter/pages/authRealNameSelect/a/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/authRealNameSelect/a/a.wxml'] = $gwx8_XC_39('./packageCenter/pages/authRealNameSelect/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/authRealNameSelect/authRealNameSelect.wxml'] = [$gwx8_XC_39, './packageCenter/pages/authRealNameSelect/authRealNameSelect.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/authRealNameSelect/authRealNameSelect.wxml'] = $gwx8_XC_39('./packageCenter/pages/authRealNameSelect/authRealNameSelect.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/authRealNameSelect/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'hj0{padding:',
            [0, 40],
            '}\n.',
            [1],
            'hj0 .',
            [1],
            'cj{color:#151516;font-size:',
            [0, 34],
            ';font-weight:500;line-height:',
            [0, 46],
            ';text-align:center}\n.',
            [1],
            'hj0 .',
            [1],
            'eml{color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'hj0 .',
            [1],
            'eml,.',
            [1],
            'hj0 .',
            [1],
            'lm{font-weight:400;text-align:center}\n.',
            [1],
            'hj0 .',
            [1],
            'lm{align-items:center;background:#07c160;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 46],
            ';margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'hj0 .',
            [1],
            'co4{color:#07c160;font-size:',
            [0, 30],
            ';font-weight:400;line-height:',
            [0, 42],
            ';margin-top:',
            [0, 32],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/authRealNameSelect/a/a.wxss'
        }
    );
    __wxAppCode__['packageCenter/pages/authRealNameSelect/authRealNameSelect.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gr{align-items:center;background:#fff9e4;color:#ff6722;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 70],
            ';padding:0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'gr,.',
            [1],
            't{line-height:1}\n.',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'cxw{background:#fff;width:100%}\n.',
            [1],
            'cxw .',
            [1],
            'a_5{align-items:flex-start;border-bottom:1px solid rgba(0,0,0,.03);display:flex;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'cxw .',
            [1],
            'a_5 .',
            [1],
            'cxx{color:#151516;flex-shrink:0;width:',
            [0, 160],
            '}\n.',
            [1],
            'cxw .',
            [1],
            'a_5 .',
            [1],
            'cxy{flex-grow:1}\n.',
            [1],
            'cxw .',
            [1],
            'a_5 .',
            [1],
            'cxz{color:#58595b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:',
            [0, 500],
            '}\n.',
            [1],
            'cxw .',
            [1],
            'a_5 .',
            [1],
            'cx0{color:#9c9c9c}\n.',
            [1],
            'cxw .',
            [1],
            'a_5 .',
            [1],
            'cx1{color:#58595b;flex-grow:1;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            '}\n.',
            [1],
            'cxw .',
            [1],
            'a_5 .',
            [1],
            'aoi{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3a19ca.png.slim.png");height:',
            [0, 40],
            ';margin-left:',
            [0, 24],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'cxw .',
            [1],
            'a_5 .',
            [1],
            'aoi,.',
            [1],
            'cxw .',
            [1],
            'a_5 .',
            [1],
            'ev{background-position:50%;background-repeat:no-repeat;background-size:contain}\n.',
            [1],
            'cxw .',
            [1],
            'a_5 .',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0818.png");flex-shrink:0;height:',
            [0, 24],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'cxw .',
            [1],
            'cx2{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 36],
            ';padding:',
            [0, 16],
            ' ',
            [0, 32],
            ' ',
            [0, 24],
            '}\n.',
            [1],
            'cx3{background:#fff;margin-top:',
            [0, 16],
            ';padding:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'cx3 .',
            [1],
            'cx4{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:',
            [0, 32],
            '}\n.',
            [1],
            'cx3 .',
            [1],
            'cx5{color:#9c9c9c;font-size:',
            [0, 26],
            ';font-weight:400;line-height:',
            [0, 34],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'cx3 .',
            [1],
            'cx6{display:flex;flex-wrap:wrap;gap:',
            [0, 16],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'cx3 .',
            [1],
            'cx7{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';justify-content:center;line-height:',
            [0, 28],
            ';width:',
            [0, 144],
            '}\n.',
            [1],
            'cx3 .',
            [1],
            'cx7.',
            [1],
            'lz{background:rgba(7,193,96,.12);color:#07c160}\n.',
            [1],
            'cx3 .',
            [1],
            'cx8{align-items:center;background:#fff9e4;display:flex;margin-top:',
            [0, 16],
            ';padding:',
            [0, 16],
            '}\n.',
            [1],
            'cx3 .',
            [1],
            'cx8 .',
            [1],
            'cx9{flex-shrink:0;height:',
            [0, 32],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'cx3 .',
            [1],
            'cx8 .',
            [1],
            'cx_{color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            '}\n.',
            [1],
            'b0c{background:#fff;margin-top:',
            [0, 16],
            ';padding:',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'b0c .',
            [1],
            'ar5{display:flex;flex-wrap:wrap;margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'b0c .',
            [1],
            'arl{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 36],
            ';line-height:1;width:',
            [0, 250],
            '}\n.',
            [1],
            'b0c .',
            [1],
            'arl:nth-child(n+3){margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'b0c .',
            [1],
            'arl wx-text{margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'cx-{height:',
            [0, 706],
            '}\n.',
            [1],
            'cx-,.',
            [1],
            'cya{margin-top:',
            [0, 16],
            ';width:100%}\n.',
            [1],
            'cya{height:',
            [0, 1004],
            '}\n.',
            [1],
            'cyb{height:',
            [0, 350],
            '}\n.',
            [1],
            'cyb,.',
            [1],
            'cyc{margin-top:',
            [0, 16],
            ';width:100%}\n.',
            [1],
            'cyc{height:',
            [0, 298],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/authRealNameSelect/authRealNameSelect.wxss:1:2177)',
        {
            path: './packageCenter/pages/authRealNameSelect/authRealNameSelect.wxss'
        }
    );
}
