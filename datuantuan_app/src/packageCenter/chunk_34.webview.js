$gwx8_XC_38 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_38 || [];
        function gz$gwx8_XC_38_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [[7], [3, 'isGatAuth']],
                        [[7], [3, 'isCreateNew']]
                    ],
                    [1, '实名认证'],
                    [1, '更改实名认证']
                ]);
                Z([3, 'cxq']);
                Z([[7], [3, 'isGatAuth']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'entryAuditStatus']],
                    [[6], [[7], [3, 'RESULT_STATUS']], [3, 'WAIT']]
                ]);
                Z([3, 'wx/d69b.png']);
                Z([3, 'cxr']);
                Z([3, 'cpn']);
                Z([3, '认证审核中']);
                Z([3, 'cxs']);
                Z([3, '审核将在3个工作日内完成，请耐心等待']);
                Z([
                    [2, '==='],
                    [[7], [3, 'entryAuditStatus']],
                    [[6], [[7], [3, 'RESULT_STATUS']], [3, 'PASS']]
                ]);
                Z([3, 'wx/ea7b.png']);
                Z(z[6]);
                Z(z[7]);
                Z([3, '实名认证成功']);
                Z(z[9]);
                Z([3, '您可以直接返回，继续认证前的操作']);
                Z([
                    [2, '==='],
                    [[7], [3, 'entryAuditStatus']],
                    [[6], [[7], [3, 'RESULT_STATUS']], [3, 'REJECT']]
                ]);
                Z([3, 'wx/19cb.png']);
                Z(z[6]);
                Z(z[7]);
                Z([3, '认证失败']);
                Z([[7], [3, 'isEdit']]);
                Z([3, 'cxt']);
                Z([3, 't']);
                Z([3, '提交成功，主体信息修改审核中']);
                Z(z[24]);
                Z(z[25]);
                Z([
                    a,
                    [3, '提交成功，'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isCreateNew']],
                        [1, '实名认证'],
                        [1, '实名变更']
                    ],
                    [3, '信息审核中']
                ]);
                Z([[7], [3, 'isCreateNew']]);
                Z([3, 'ba7']);
                Z([3, 'cxu']);
                Z([3, '温馨提示']);
                Z([3, 'cxv']);
                Z([3, '1. 如您售卖食品，请上传食品经营许可证（水果生鲜等初级农产品除外）']);
                Z(z[34]);
                Z([3, '2. 如您售卖图书，请上传出版物经营许可证']);
                Z(z[34]);
                Z([3, '3. 其他依法应取得经营许可或备案的类目，请上传有效资质']);
                Z([3, 'cxv a4t']);
                Z([3, '实名与资质同步提交，审核进度不等待，助您抢先一步开团']);
                Z(z[30]);
                Z([3, 'handleAddLicense']);
                Z([3, 'ck4']);
                Z([3, '继续添加经营许可证']);
                Z([3, 'handleBack']);
                Z(z[44]);
                Z([3, '返回']);
                Z([3, 'ct3']);
                Z([3, '如有疑问，请']);
                Z([3, 'openContact']);
                Z([3, '联系客服']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_38 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_38 = true;
        var x = ['./packageCenter/pages/authRealNameResult/authRealNameResult.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_38_1();
            var oVJF = _n('r');
            _rz(z, oVJF, 'style', 0, e, s, gg);
            var cWJF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oVJF, cWJF);
            var oXJF = _n('v');
            _rz(z, oXJF, 'class', 2, e, s, gg);
            var lYJF = _v();
            _(oXJF, lYJF);
            if (_oz(z, 3, e, s, gg)) {
                lYJF.wxVkey = 1;
                var e2JF = _v();
                _(lYJF, e2JF);
                if (_oz(z, 4, e, s, gg)) {
                    e2JF.wxVkey = 1;
                    var b3JF = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
                    _(e2JF, b3JF);
                    var o4JF = _n('v');
                    _rz(z, o4JF, 'class', 7, e, s, gg);
                    var x5JF = _oz(z, 8, e, s, gg);
                    _(o4JF, x5JF);
                    _(e2JF, o4JF);
                    var o6JF = _n('v');
                    _rz(z, o6JF, 'class', 9, e, s, gg);
                    var f7JF = _oz(z, 10, e, s, gg);
                    _(o6JF, f7JF);
                    _(e2JF, o6JF);
                } else if (_oz(z, 11, e, s, gg)) {
                    e2JF.wxVkey = 2;
                    var c8JF = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
                    _(e2JF, c8JF);
                    var h9JF = _n('v');
                    _rz(z, h9JF, 'class', 14, e, s, gg);
                    var o0JF = _oz(z, 15, e, s, gg);
                    _(h9JF, o0JF);
                    _(e2JF, h9JF);
                    var cAKF = _n('v');
                    _rz(z, cAKF, 'class', 16, e, s, gg);
                    var oBKF = _oz(z, 17, e, s, gg);
                    _(cAKF, oBKF);
                    _(e2JF, cAKF);
                } else if (_oz(z, 18, e, s, gg)) {
                    e2JF.wxVkey = 3;
                    var lCKF = _mz(z, 'a', ['src', 19, 'vClass', 1], [], e, s, gg);
                    _(e2JF, lCKF);
                    var aDKF = _n('v');
                    _rz(z, aDKF, 'class', 21, e, s, gg);
                    var tEKF = _oz(z, 22, e, s, gg);
                    _(aDKF, tEKF);
                    _(e2JF, aDKF);
                }
                e2JF.wxXCkey = 1;
                e2JF.wxXCkey = 3;
                e2JF.wxXCkey = 3;
                e2JF.wxXCkey = 3;
            } else if (_oz(z, 23, e, s, gg)) {
                lYJF.wxVkey = 2;
                var eFKF = _n('v');
                _rz(z, eFKF, 'class', 24, e, s, gg);
                _(lYJF, eFKF);
                var bGKF = _n('v');
                _rz(z, bGKF, 'class', 25, e, s, gg);
                var oHKF = _oz(z, 26, e, s, gg);
                _(bGKF, oHKF);
                _(lYJF, bGKF);
            } else {
                lYJF.wxVkey = 3;
                var xIKF = _n('v');
                _rz(z, xIKF, 'class', 27, e, s, gg);
                _(lYJF, xIKF);
                var oJKF = _n('v');
                _rz(z, oJKF, 'class', 28, e, s, gg);
                var fKKF = _oz(z, 29, e, s, gg);
                _(oJKF, fKKF);
                _(lYJF, oJKF);
            }
            var aZJF = _v();
            _(oXJF, aZJF);
            if (_oz(z, 30, e, s, gg)) {
                aZJF.wxVkey = 1;
                var cLKF = _n('v');
                _rz(z, cLKF, 'class', 31, e, s, gg);
                var hMKF = _n('v');
                _rz(z, hMKF, 'class', 32, e, s, gg);
                var oNKF = _oz(z, 33, e, s, gg);
                _(hMKF, oNKF);
                _(cLKF, hMKF);
                var cOKF = _n('v');
                _rz(z, cOKF, 'class', 34, e, s, gg);
                var oPKF = _oz(z, 35, e, s, gg);
                _(cOKF, oPKF);
                _(cLKF, cOKF);
                var lQKF = _n('v');
                _rz(z, lQKF, 'class', 36, e, s, gg);
                var aRKF = _oz(z, 37, e, s, gg);
                _(lQKF, aRKF);
                _(cLKF, lQKF);
                var tSKF = _n('v');
                _rz(z, tSKF, 'class', 38, e, s, gg);
                var eTKF = _oz(z, 39, e, s, gg);
                _(tSKF, eTKF);
                _(cLKF, tSKF);
                var bUKF = _n('v');
                _rz(z, bUKF, 'class', 40, e, s, gg);
                var oVKF = _oz(z, 41, e, s, gg);
                _(bUKF, oVKF);
                _(cLKF, bUKF);
                _(aZJF, cLKF);
            }
            var t1JF = _v();
            _(oXJF, t1JF);
            if (_oz(z, 42, e, s, gg)) {
                t1JF.wxVkey = 1;
                var xWKF = _mz(z, 'v', ['bindtap', 43, 'class', 1], [], e, s, gg);
                var oXKF = _oz(z, 45, e, s, gg);
                _(xWKF, oXKF);
                _(t1JF, xWKF);
            } else {
                t1JF.wxVkey = 2;
                var fYKF = _mz(z, 'v', ['bindtap', 46, 'class', 1], [], e, s, gg);
                var cZKF = _oz(z, 48, e, s, gg);
                _(fYKF, cZKF);
                _(t1JF, fYKF);
            }
            var h1KF = _n('v');
            _rz(z, h1KF, 'class', 49, e, s, gg);
            var o2KF = _oz(z, 50, e, s, gg);
            _(h1KF, o2KF);
            var c3KF = _n('v');
            _rz(z, c3KF, 'bindtap', 51, e, s, gg);
            var o4KF = _oz(z, 52, e, s, gg);
            _(c3KF, o4KF);
            _(h1KF, c3KF);
            _(oXJF, h1KF);
            lYJF.wxXCkey = 1;
            lYJF.wxXCkey = 3;
            aZJF.wxXCkey = 1;
            t1JF.wxXCkey = 1;
            _(oVJF, oXJF);
            _(r, oVJF);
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
                g = '$gwx8_XC_38';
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
    $gwx8_XC_38();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/authRealNameResult/authRealNameResult.wxml'] = [$gwx8_XC_38, './packageCenter/pages/authRealNameResult/authRealNameResult.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/authRealNameResult/authRealNameResult.wxml'] = $gwx8_XC_38('./packageCenter/pages/authRealNameResult/authRealNameResult.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/authRealNameResult/authRealNameResult.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'cxq,body{background:#fff}\n.',
            [1],
            'cxq{align-items:center;display:flex;flex-direction:column;padding-top:',
            [0, 80],
            '}\n.',
            [1],
            'cxq .',
            [1],
            'cxr{height:',
            [0, 104],
            ';width:',
            [0, 104],
            '}\n.',
            [1],
            'cxq .',
            [1],
            'cpn{color:#333;font-size:',
            [0, 36],
            ';line-height:',
            [0, 40],
            ';margin:',
            [0, 54],
            ' 0 ',
            [0, 20],
            '}\n.',
            [1],
            'cxq .',
            [1],
            'cxs{color:#9c9c9c;font-size:',
            [0, 28],
            ';line-height:',
            [0, 42],
            '}\n.',
            [1],
            'cxq .',
            [1],
            'cxt{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/8471.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 92],
            ';width:',
            [0, 92],
            '}\n.',
            [1],
            'cxq .',
            [1],
            't{color:#151516;font-size:',
            [0, 38],
            ';font-weight:700;line-height:',
            [0, 40],
            ';margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'cxq .',
            [1],
            'ba7{padding:',
            [0, 72],
            ' ',
            [0, 32],
            ' ',
            [0, 10],
            ';width:',
            [0, 750],
            '}\n.',
            [1],
            'cxq .',
            [1],
            'ba7 .',
            [1],
            'cxu{color:#151516;font-size:',
            [0, 26],
            ';margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'cxq .',
            [1],
            'ba7 .',
            [1],
            'cxv{color:#58595b;font-size:',
            [0, 26],
            ';line-height:',
            [0, 36],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'cxq .',
            [1],
            'ba7 .',
            [1],
            'a4t{color:#ff6722}\n.',
            [1],
            'cxq .',
            [1],
            'ck4{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;margin-top:',
            [0, 62],
            ';width:',
            [0, 702],
            '}\n.',
            [1],
            'cxq .',
            [1],
            'ck4,.',
            [1],
            'cxq .',
            [1],
            'ct3{align-items:center;display:flex}\n.',
            [1],
            'cxq .',
            [1],
            'ct3{color:#9c9c9c;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 48],
            '}\n.',
            [1],
            'cxq .',
            [1],
            'ct3 wx-v,.',
            [1],
            'cxq .',
            [1],
            'ct3 wx-view{color:var(--theme-color-green,#07c160)}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/authRealNameResult/authRealNameResult.wxss:1:1066)',
        {
            path: './packageCenter/pages/authRealNameResult/authRealNameResult.wxss'
        }
    );
}
