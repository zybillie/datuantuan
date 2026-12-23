$gwx15_XC_37 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_37 || [];
        function gz$gwx15_XC_37_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_37_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_37_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_37_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'fnz']);
                Z([3, '编辑快捷回复']);
                Z([3, 'c_a']);
                Z([a, [3, '当前分组：'], [[6], [[7], [3, 'currentGroup']], [3, 'groupName']]]);
                Z([3, 'etk']);
                Z([1, false]);
                Z([3, 'handleTextareaInput']);
                Z([[7], [3, 'maxDescribeCount']]);
                Z([3, '亲，您好，很高兴为您服务，请问有什么可以为您效劳的呢？']);
                Z([3, 'min-height: 140rpx']);
                Z([[7], [3, 'describe']]);
                Z([3, 'etl']);
                Z([a, [[6], [[7], [3, 'describe']], [3, 'length']], [3, '/'], [[7], [3, 'maxDescribeCount']]]);
                Z([3, 'fn0']);
                Z([3, 'deleteEdit']);
                Z([3, 'a-i']);
                Z([3, ' 删除 ']);
                Z([3, 'addNewMsg']);
                Z([
                    a,
                    [3, 'a-i lz '],
                    [
                        [2, '?:'],
                        [[7], [3, 'describe']],
                        [1, ''],
                        [1, 'fn1']
                    ]
                ]);
                Z([3, ' 保存 ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_37_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_37_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_37 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_37 = true;
        var x = ['./packageOther/pages/replyDetailPage/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_37_1();
            var bATC = _n('r');
            _rz(z, bATC, 'style', 0, e, s, gg);
            var oBTC = _n('v');
            _rz(z, oBTC, 'class', 1, e, s, gg);
            var xCTC = _mz(z, 'el', ['usePlace', -1, 'title', 2], [], e, s, gg);
            _(oBTC, xCTC);
            var oDTC = _n('v');
            _rz(z, oDTC, 'class', 3, e, s, gg);
            var fETC = _oz(z, 4, e, s, gg);
            _(oDTC, fETC);
            _(oBTC, oDTC);
            var cFTC = _n('v');
            _rz(z, cFTC, 'class', 5, e, s, gg);
            var hGTC = _mz(z, 'textarea', ['disableDefaultPadding', -1, 'autoHeight', 6, 'bindinput', 1, 'maxlength', 2, 'placeholder', 3, 'style', 4, 'value', 5], [], e, s, gg);
            _(cFTC, hGTC);
            var oHTC = _n('text');
            _rz(z, oHTC, 'class', 12, e, s, gg);
            var cITC = _oz(z, 13, e, s, gg);
            _(oHTC, cITC);
            _(cFTC, oHTC);
            _(oBTC, cFTC);
            var oJTC = _n('v');
            _rz(z, oJTC, 'class', 14, e, s, gg);
            var lKTC = _mz(z, 'v', ['bindtap', 15, 'class', 1], [], e, s, gg);
            var aLTC = _oz(z, 17, e, s, gg);
            _(lKTC, aLTC);
            _(oJTC, lKTC);
            var tMTC = _mz(z, 'v', ['bindtap', 18, 'class', 1], [], e, s, gg);
            var eNTC = _oz(z, 20, e, s, gg);
            _(tMTC, eNTC);
            _(oJTC, tMTC);
            _(oBTC, oJTC);
            _(bATC, oBTC);
            _(r, bATC);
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
                g = '$gwx15_XC_37';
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
    $gwx15_XC_37();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/replyDetailPage/index.wxml'] = [$gwx15_XC_37, './packageOther/pages/replyDetailPage/index.wxml'];
} else {
    __wxAppCode__['packageOther/pages/replyDetailPage/index.wxml'] = $gwx15_XC_37('./packageOther/pages/replyDetailPage/index.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/replyDetailPage/index.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'fnz{background:#fff;height:100vh;width:100%}\n.',
            [1],
            'fnz .',
            [1],
            'c_a{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'fnz .',
            [1],
            'etk{background:rgba(0,0,0,.02);border-radius:',
            [0, 12],
            ';margin:0 ',
            [0, 32],
            ' ',
            [0, 32],
            ';min-height:',
            [0, 300],
            ';padding:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'fnz .',
            [1],
            'etk > wx-textarea{font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-bottom:',
            [0, 40],
            ';width:100%}\n.',
            [1],
            'fnz .',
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
            'fnz .',
            [1],
            'fn0{align-items:center;display:flex;flex-direction:row;margin-left:',
            [0, 32],
            '}\n.',
            [1],
            'fnz .',
            [1],
            'a-i{background:#fff;border:',
            [0, 2],
            ' solid #07c160;border-radius:',
            [0, 8],
            ';color:var(--theme-color-green,#07c160);font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';margin:',
            [0, 20],
            ' ',
            [0, 20],
            ' 0 0;text-align:center;width:',
            [0, 328],
            '}\n.',
            [1],
            'fnz .',
            [1],
            'a-i.',
            [1],
            'lz{background:var(--theme-color-green,#07c160);color:#fff}\n.',
            [1],
            'fnz .',
            [1],
            'fn1{opacity:.5}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageOther/pages/replyDetailPage/index.wxss:1:258)',
        {
            path: './packageOther/pages/replyDetailPage/index.wxss'
        }
    );
}
