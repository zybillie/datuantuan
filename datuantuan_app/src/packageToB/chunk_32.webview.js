$gwx7_XC_40 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_40 || [];
        function gz$gwx7_XC_40_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '上传账单对账']);
                Z([3, 'apx']);
                Z([3, 't']);
                Z([3, '需对账的团购']);
                Z([3, 'ghm']);
                Z([3, 'handleChangeActivity']);
                Z([3, 'jv']);
                Z([[6], [[6], [[7], [3, 'activityDetail']], [3, 'goodsPicList']], [1, 0]]);
                Z([3, 'ghn']);
                Z([3, 'aspectFill']);
                Z([[6], [[6], [[6], [[7], [3, 'activityDetail']], [3, 'goodsPicList']], [1, 0]], [3, 'picUrl']]);
                Z([3, 'a1q']);
                Z([a, [[6], [[7], [3, 'activityDetail']], [3, 'activityTitle']]]);
                Z([3, 'd']);
                Z([a, [3, '团购时间：'], [[6], [[7], [3, 'activityDetail']], [3, 'time']]]);
                Z([3, 'gho']);
                Z(z[3]);
                Z([3, '上传账单']);
                Z([3, 'handleChooseFile']);
                Z([3, 'ghp']);
                Z([3, '9889435']);
                Z([3, 'gu']);
                Z([3, '从微信选择文件']);
                Z([3, '账单格式支持csv']);
                Z([3, 'lq']);
                Z([3, '微信账单下载方式：【微信】APP右下角“我的”-服务-钱包-账单-右上角“客服中心”-下载账单。']);
                Z(z[25]);
                Z([3, '支付宝账单下载方式：【支付宝】APP右下角“我的”-账单-右上角“···”选择“开具交易流水证明”。']);
                Z([3, 'handleToWechatGuide']);
                Z([3, 'ghq ghr']);
                Z([3, '微信账单导出办法']);
                Z([3, 'handleToZFBGuide']);
                Z([3, 'ghq ghs']);
                Z([3, '支付宝账单导出办法']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_40 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_40 = true;
        var x = ['./packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_40_1();
            var h54D = _n('r');
            _rz(z, h54D, 'style', 0, e, s, gg);
            var o64D = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(h54D, o64D);
            var c74D = _n('v');
            _rz(z, c74D, 'class', 2, e, s, gg);
            var o84D = _n('v');
            _rz(z, o84D, 'class', 3, e, s, gg);
            var l94D = _oz(z, 4, e, s, gg);
            _(o84D, l94D);
            _(c74D, o84D);
            var a04D = _n('v');
            _rz(z, a04D, 'class', 5, e, s, gg);
            var tA5D = _mz(z, 'v', ['bindtap', 6, 'class', 1], [], e, s, gg);
            var eB5D = _v();
            _(tA5D, eB5D);
            if (_oz(z, 8, e, s, gg)) {
                eB5D.wxVkey = 1;
                var bC5D = _mz(z, 'g', ['externalClass', 9, 'mode', 1, 'src', 2], [], e, s, gg);
                _(eB5D, bC5D);
            }
            var oD5D = _n('v');
            _rz(z, oD5D, 'class', 12, e, s, gg);
            var xE5D = _oz(z, 13, e, s, gg);
            _(oD5D, xE5D);
            _(tA5D, oD5D);
            var oF5D = _n('v');
            _rz(z, oF5D, 'class', 14, e, s, gg);
            _(tA5D, oF5D);
            eB5D.wxXCkey = 1;
            eB5D.wxXCkey = 3;
            _(a04D, tA5D);
            var fG5D = _n('v');
            var cH5D = _oz(z, 15, e, s, gg);
            _(fG5D, cH5D);
            _(a04D, fG5D);
            _(c74D, a04D);
            _(h54D, c74D);
            var hI5D = _n('v');
            _rz(z, hI5D, 'class', 16, e, s, gg);
            var oJ5D = _n('v');
            _rz(z, oJ5D, 'class', 17, e, s, gg);
            var cK5D = _oz(z, 18, e, s, gg);
            _(oJ5D, cK5D);
            _(hI5D, oJ5D);
            var oL5D = _mz(z, 'v', ['bindtap', 19, 'class', 1, 'data-log', 2], [], e, s, gg);
            var lM5D = _n('v');
            _rz(z, lM5D, 'class', 22, e, s, gg);
            var aN5D = _oz(z, 23, e, s, gg);
            _(lM5D, aN5D);
            _(oL5D, lM5D);
            var tO5D = _n('v');
            var eP5D = _oz(z, 24, e, s, gg);
            _(tO5D, eP5D);
            _(oL5D, tO5D);
            _(hI5D, oL5D);
            var bQ5D = _n('v');
            _rz(z, bQ5D, 'class', 25, e, s, gg);
            var oR5D = _oz(z, 26, e, s, gg);
            _(bQ5D, oR5D);
            _(hI5D, bQ5D);
            var xS5D = _n('v');
            _rz(z, xS5D, 'class', 27, e, s, gg);
            var oT5D = _oz(z, 28, e, s, gg);
            _(xS5D, oT5D);
            _(hI5D, xS5D);
            var fU5D = _mz(z, 'v', ['bindtap', 29, 'class', 1], [], e, s, gg);
            var cV5D = _oz(z, 31, e, s, gg);
            _(fU5D, cV5D);
            _(hI5D, fU5D);
            var hW5D = _mz(z, 'v', ['bindtap', 32, 'class', 1], [], e, s, gg);
            var oX5D = _oz(z, 34, e, s, gg);
            _(hW5D, oX5D);
            _(hI5D, hW5D);
            _(h54D, hI5D);
            var cY5D = _n('an');
            _rz(z, cY5D, 'id', 35, e, s, gg);
            _(h54D, cY5D);
            _(r, h54D);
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
                g = '$gwx7_XC_40';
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
    $gwx7_XC_40();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxml'] = [$gwx7_XC_40, './packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxml'];
} else {
    __wxAppCode__['packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxml'] = $gwx7_XC_40('./packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxss'] = setCssToHead(
        [
            'body{background-color:#fff}\n.',
            [1],
            'apx{border-bottom:1px solid rgba(0,0,0,.03);color:#151516;display:flex;font-size:',
            [0, 30],
            ';justify-content:space-between;line-height:',
            [0, 48],
            ';padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'apx .',
            [1],
            't{flex-shrink:0;font-weight:500}\n.',
            [1],
            'apx .',
            [1],
            'ghm{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'apx .',
            [1],
            'ghm .',
            [1],
            'jv{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 48],
            ';justify-content:flex-end;margin-bottom:',
            [0, 4],
            ';max-width:',
            [0, 482],
            '}\n.',
            [1],
            'apx .',
            [1],
            'ghm .',
            [1],
            'jv .',
            [1],
            'ghn{border-radius:',
            [0, 8],
            ';flex-shrink:0;height:',
            [0, 48],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'apx .',
            [1],
            'ghm .',
            [1],
            'jv .',
            [1],
            'a1q{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'apx .',
            [1],
            'ghm .',
            [1],
            'jv .',
            [1],
            'd{flex-shrink:0}\n.',
            [1],
            'gho{padding:',
            [0, 32],
            '}\n.',
            [1],
            'gho .',
            [1],
            't{color:#151516;font-size:',
            [0, 30],
            ';font-weight:500;line-height:',
            [0, 30],
            ';margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'gho .',
            [1],
            'ghp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/69c1.png.slim.png");background-repeat:no-repeat;background-size:contain;color:#9c9c9c;display:flex;flex-direction:column;font-size:',
            [0, 24],
            ';height:',
            [0, 132],
            ';justify-content:center;line-height:1;margin:auto auto ',
            [0, 32],
            ';padding-left:',
            [0, 248],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'gho .',
            [1],
            'ghp .',
            [1],
            'gu{color:#07c160;font-size:',
            [0, 32],
            ';font-weight:500;margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'gho .',
            [1],
            'lq{color:#58595b;font-size:',
            [0, 24],
            ';line-height:',
            [0, 36],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'gho .',
            [1],
            'ghq{align-items:center;border:',
            [0, 2],
            ' solid rgba(0,0,0,.08);border-radius:',
            [0, 16],
            ';color:#151516;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 92],
            ';margin-bottom:',
            [0, 16],
            ';padding-left:',
            [0, 192],
            '}\n.',
            [1],
            'gho .',
            [1],
            'ghq::before{background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 40],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'gho .',
            [1],
            'ghr{margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'gho .',
            [1],
            'ghr::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d0fa.png.slim.png")}\n.',
            [1],
            'gho .',
            [1],
            'ghs::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/3540.png.slim.png")}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxss:1:1)',
        {
            path: './packageToB/pages/acgOrderBillUpload/acgOrderBillUpload.wxss'
        }
    );
}
