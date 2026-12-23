$gwx19_XC_47 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_47 || [];
        function gz$gwx19_XC_47_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_47_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_47_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_47_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '投诉与建议']);
                Z([3, 'help-seller-batch-apply-report']);
                Z([3, 'ciu']);
                Z([3, 'bs7']);
                Z([3, '投诉类型']);
                Z([3, 'onChangeReportType']);
                Z([[7], [3, 'REPORT_TYPE']]);
                Z([3, 'name']);
                Z([[7], [3, 'selectedReportIndex']]);
                Z([3, 'eti']);
                Z([a, [3, ' '], [[6], [[6], [[7], [3, 'REPORT_TYPE']], [[7], [3, 'selectedReportIndex']]], [3, 'name']], [3, ' ']]);
                Z([3, 'd']);
                Z(z[3]);
                Z(z[4]);
                Z([3, ' 图片证据 ']);
                Z([3, '请添加你是群主与对方滥发广告的截图证据']);
                Z([3, 'etj']);
                Z([3, 'handleGalleryUrlChange']);
                Z([[7], [3, 'imageUrls']]);
                Z([1, 24]);
                Z([3, 'doe']);
                Z([3, 'img-item-class']);
                Z([1, 8]);
                Z([1, 212]);
                Z(z[24]);
                Z(z[3]);
                Z(z[4]);
                Z([3, '投诉内容']);
                Z([3, 'etk']);
                Z([3, 'handleTextareaInput']);
                Z([[7], [3, 'maxDescribeCount']]);
                Z([3, '请输入投诉内容描述']);
                Z([[7], [3, 'describe']]);
                Z([3, 'etl']);
                Z([a, [[6], [[7], [3, 'describe']], [3, 'length']], [3, '/'], [[7], [3, 'maxDescribeCount']]]);
                Z([1, 138]);
                Z([3, 's-']);
                Z([3, 'submit']);
                Z([3, 'awb']);
                Z([3, '提交']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_47_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_47_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_47 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_47 = true;
        var x = ['./packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_47_1();
            var oDQD = _n('r');
            _rz(z, oDQD, 'style', 0, e, s, gg);
            var xEQD = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oDQD, xEQD);
            var oFQD = _n('v');
            _rz(z, oFQD, 'class', 2, e, s, gg);
            var fGQD = _n('v');
            _rz(z, fGQD, 'class', 3, e, s, gg);
            var cHQD = _n('v');
            _rz(z, cHQD, 'class', 4, e, s, gg);
            var hIQD = _n('v');
            var oJQD = _oz(z, 5, e, s, gg);
            _(hIQD, oJQD);
            _(cHQD, hIQD);
            var cKQD = _mz(z, 'picker', ['bindchange', 6, 'range', 1, 'rangeKey', 2, 'value', 3], [], e, s, gg);
            var oLQD = _n('v');
            _rz(z, oLQD, 'class', 10, e, s, gg);
            var lMQD = _oz(z, 11, e, s, gg);
            _(oLQD, lMQD);
            var aNQD = _n('v');
            _rz(z, aNQD, 'class', 12, e, s, gg);
            _(oLQD, aNQD);
            _(cKQD, oLQD);
            _(cHQD, cKQD);
            _(fGQD, cHQD);
            _(oFQD, fGQD);
            var tOQD = _n('v');
            _rz(z, tOQD, 'class', 13, e, s, gg);
            var ePQD = _n('v');
            _rz(z, ePQD, 'class', 14, e, s, gg);
            var bQQD = _n('v');
            var oRQD = _oz(z, 15, e, s, gg);
            _(bQQD, oRQD);
            var xSQD = _n('text');
            var oTQD = _oz(z, 16, e, s, gg);
            _(xSQD, oTQD);
            _(bQQD, xSQD);
            _(ePQD, bQQD);
            var fUQD = _n('v');
            _(ePQD, fUQD);
            _(tOQD, ePQD);
            var cVQD = _n('v');
            _rz(z, cVQD, 'class', 17, e, s, gg);
            var hWQD = _mz(
                z,
                'ee',
                [
                    'useDefaultUpload',
                    -1,
                    'bind:onGalleryUrlChange',
                    18,
                    'galleryUrl',
                    1,
                    'grap',
                    2,
                    'imgClass',
                    3,
                    'itemClass',
                    4,
                    'itemBorderRadius',
                    5,
                    'itemHeight',
                    6,
                    'itemWidth',
                    7
                ],
                [],
                e,
                s,
                gg
            );
            _(cVQD, hWQD);
            _(tOQD, cVQD);
            _(oFQD, tOQD);
            var oXQD = _n('v');
            _rz(z, oXQD, 'class', 26, e, s, gg);
            var cYQD = _n('v');
            _rz(z, cYQD, 'class', 27, e, s, gg);
            var oZQD = _n('v');
            var l1QD = _oz(z, 28, e, s, gg);
            _(oZQD, l1QD);
            _(cYQD, oZQD);
            var a2QD = _n('v');
            _(cYQD, a2QD);
            _(oXQD, cYQD);
            var t3QD = _n('v');
            _rz(z, t3QD, 'class', 29, e, s, gg);
            var e4QD = _mz(z, 'textarea', ['autoHeight', -1, 'disableDefaultPadding', -1, 'bindinput', 30, 'maxlength', 1, 'placeholder', 2, 'value', 3], [], e, s, gg);
            _(t3QD, e4QD);
            var b5QD = _n('text');
            _rz(z, b5QD, 'class', 34, e, s, gg);
            var o6QD = _oz(z, 35, e, s, gg);
            _(b5QD, o6QD);
            _(t3QD, b5QD);
            _(oXQD, t3QD);
            _(oFQD, oXQD);
            _(oDQD, oFQD);
            var x7QD = _n('t');
            _rz(z, x7QD, 'deltaHeight', 36, e, s, gg);
            _(oDQD, x7QD);
            var o8QD = _n('v');
            _rz(z, o8QD, 'class', 37, e, s, gg);
            var f9QD = _mz(z, 'v', ['bind:tap', 38, 'class', 1], [], e, s, gg);
            var c0QD = _oz(z, 40, e, s, gg);
            _(f9QD, c0QD);
            _(o8QD, f9QD);
            var hARD = _n('t');
            _(o8QD, hARD);
            _(oDQD, o8QD);
            _(r, oDQD);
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
                g = '$gwx19_XC_47';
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
    $gwx19_XC_47();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxml'] = [
        $gwx19_XC_47,
        './packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxml'] = $gwx19_XC_47(
        './packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ciu{background-color:#fff;margin-bottom:',
            [0, 24],
            ';padding:',
            [0, 34],
            ' ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'bs7{align-items:flex-start;color:#151516;display:flex;font-size:',
            [0, 30],
            ';justify-content:space-between}\n.',
            [1],
            'bs7 wx-text{color:#9c9c9c;font-size:',
            [0, 24],
            ';margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'eti{color:#58595b;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'etj,.',
            [1],
            'etk{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'etk{background:rgba(0,0,0,.03);border-radius:',
            [0, 12],
            ';min-height:',
            [0, 204],
            ';padding:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'etk > wx-textarea{font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-bottom:',
            [0, 40],
            ';min-height:',
            [0, 120],
            ';width:100%}\n.',
            [1],
            'etk .',
            [1],
            'etl{bottom:',
            [0, 16],
            ';color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 34],
            ';position:absolute;right:',
            [0, 24],
            '}\n.',
            [1],
            's-{background-color:#fff;bottom:0;position:fixed;width:100%}\n.',
            [1],
            's- .',
            [1],
            'awb{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin:',
            [0, 24],
            ';text-align:center;width:',
            [0, 702],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxss:1:408)',
        {
            path: './packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxss'
        }
    );
}
